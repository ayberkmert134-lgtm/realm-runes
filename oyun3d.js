var Oyun3D=(()=>{var ql=Object.defineProperty;var wp=Object.getOwnPropertyDescriptor;var Sp=Object.getOwnPropertyNames;var Tp=Object.prototype.hasOwnProperty;var Ap=(n,t)=>{for(var e in t)ql(n,e,{get:t[e],enumerable:!0})},Ep=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Sp(t))!Tp.call(n,s)&&s!==e&&ql(n,s,{get:()=>t[s],enumerable:!(i=wp(t,s))||i.enumerable});return n};var Cp=n=>Ep(ql({},"__esModule",{value:!0}),n);var ev={};Ap(ev,{Ses:()=>Jn});var gf=0,Ah=1,xf=2;var Mr=1,vf=2,ca=3,ir=0,li=1,Ke=2,br=0,sr=1,to=2,Eh=3,Ch=4,rr=5;var Di=100,yf=101,_f=102,Mf=103,bf=104,ar=200,vs=201,wf=202,Sf=203,Rh=204,eo=205,Tf=206,Af=207,Ef=208,Cf=209,Rf=210,If=211,Pf=212,Lf=213,kf=214,ac=0,oc=1,cc=2,Qr=3,lc=4,hc=5,uc=6,fc=7,Dc=0,Df=1,Uf=2,ys=0,Ih=1,Ph=2,Lh=3,kh=4,Dh=5,Uh=6,no=7;var Nh=300,Ns=301,or=302,io=303,so=304,hs=1e3,cs=1001,dc=1002,Rn=1003,Uc=1004;var Fh=1005;var vn=1006,Nf=1007;var Un=1008;var Ai=1009,Oh=1010,zh=1011,la=1012,Nc=1013,ts=1014,Ui=1015,hi=1016,Fc=1017,Oc=1018,wr=1020,Bh=35902,Gh=35899,Vh=1021,Hh=1022,ri=1023,us=1026,_s=1027,ha=1028,zc=1029,cr=1030,Bc=1031;var Gc=1033,ro=33776,ao=33777,oo=33778,co=33779,Vc=35840,Hc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Kc=37496,jc=37488,Zc=37489,lo=37490,$c=37491,Jc=37808,Qc=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,cl=37818,ll=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,ho=36285,xl=36286;var Fa=2300,pc=2301,sc=2302,xh=2303,vh=2400,yh=2401,_h=2402;var Ff=3200,ua=3201;var uo=0,Of=1,ai="",ni="srgb",Oa="srgb-linear",za="linear",on="srgb";var rc=7680;var zf=519,Bf=512,Gf=513,Vf=514,Wh=515,Hf=516,Wf=517,Xh=518,qh=519,Xf=35044,Sr=35048;var Yh="300 es",zi=2e3,ta=2001;function Rp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function Pp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){let n=Ba("canvas");return n.style.display="block",n}var zu={},ea=null;function Kh(...n){let t="THREE."+n.shift();ea?ea("log",t,...n):console.log(t,...n)}function Yf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ke(...n){n=Yf(n);let t="THREE."+n.shift();if(ea)ea("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Pe(...n){n=Yf(n);let t="THREE."+n.shift();if(ea)ea("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ls(...n){let t=n.join(" ");t in zu||(zu[t]=!0,ke(...n))}function Kf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jf={[ac]:ac,[cc]:uc,[lc]:lc,[Qr]:hc,[oc]:oc,[uc]:cc,[fc]:fc,[hc]:Qr},fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yl=Math.PI/180,mc=180/Math.PI;function fo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function Lp(n,t){return(n%t+t)%t}function Kl(n,t,e){return(1-e)*n+e*t}function vl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==h||l!==d||f!==p){let m=c*h+l*d+f*p+u*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o}else{c=c*g+h*o,l=l*g+d*o,f=f*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=y,l*=y,f*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],u=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+c*d-l*h,t[e+1]=c*p+f*h+l*u-o*d,t[e+2]=l*p+f*d+o*h-c*u,t[e+3]=f*p-o*u-c*h-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),u=o(r/2),h=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*f,this.y=i+c*f+o*l-r*u,this.z=s+c*u+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return jl.copy(this).projectOnVector(t),this.sub(jl)}reflect(t){return this.sub(jl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jl=new nt,Bu=new gn,De=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],b=s[2],w=s[5],v=s[8];return r[0]=a*x+o*y+c*b,r[3]=a*m+o*M+c*w,r[6]=a*g+o*_+c*v,r[1]=l*x+f*y+u*b,r[4]=l*m+f*M+u*w,r[7]=l*g+f*_+u*v,r[2]=h*x+d*y+p*b,r[5]=h*m+d*M+p*w,r[8]=h*g+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,h=o*c-f*r,d=l*r-a*c,p=e*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new De,Gu=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===on&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===on&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:t,whitePoint:i,transfer:za,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:on,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var Ye=Up();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Or,gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Or===void 0&&(Or=Ba("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Or}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ba("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=fo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($l(s[a].image)):r.push($l(s[a]))}else r=$l(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var Fp=0,Jl=new nt,jn=class n extends fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=cs,s=cs,r=vn,a=Un,o=ri,c=Ai,l=n.DEFAULT_ANISOTROPY,f=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=fo(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ke(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case cs:t.x=t.x<0?0:1;break;case dc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case cs:t.y=t.y<0?0:1;break;case dc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Nh;jn.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],u=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,b=(g+1)/2,w=(f+h)/4,v=(u+x)/4,S=(p+m)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=v/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(h-f)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ji=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends jn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m)}set(t,e,i,s,r,a,o,c,l,f,u,h,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),a=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=c*f,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=h-x*l,e[9]=-o*c,e[2]=x-h*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*f,d=c*u,p=l*f,x=l*u;e[0]=h+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*f,d=c*u,p=l*f,x=l*u;e[0]=h-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*f,d=a*u,p=o*f,x=o*u;e[0]=c*f,e[4]=p*l-d,e[8]=h*l+x,e[1]=c*u,e[5]=x*l+h,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*f,e[4]=x-h*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*u+p,e[10]=h-x*u}else if(t.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*f,e[4]=-u,e[8]=l*f,e[1]=h*u+x,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=x*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,zp)}lookAt(t,e,i){let s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Ks.crossVectors(i,Ii),Ks.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Ks.crossVectors(i,Ii)),Ks.normalize(),Lo.crossVectors(Ii,Ks),s[0]=Ks.x,s[4]=Lo.x,s[8]=Ii.x,s[1]=Ks.y,s[5]=Lo.y,s[9]=Ii.y,s[2]=Ks.z,s[6]=Lo.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],b=i[15],w=s[0],v=s[4],S=s[8],I=s[12],P=s[1],N=s[5],B=s[9],O=s[13],V=s[2],K=s[6],ft=s[10],U=s[14],ot=s[3],at=s[7],gt=s[11],H=s[15];return r[0]=a*w+o*P+c*V+l*ot,r[4]=a*v+o*N+c*K+l*at,r[8]=a*S+o*B+c*ft+l*gt,r[12]=a*I+o*O+c*U+l*H,r[1]=f*w+u*P+h*V+d*ot,r[5]=f*v+u*N+h*K+d*at,r[9]=f*S+u*B+h*ft+d*gt,r[13]=f*I+u*O+h*U+d*H,r[2]=p*w+x*P+m*V+g*ot,r[6]=p*v+x*N+m*K+g*at,r[10]=p*S+x*B+m*ft+g*gt,r[14]=p*I+x*O+m*U+g*H,r[3]=y*w+M*P+_*V+b*ot,r[7]=y*v+M*N+_*K+b*at,r[11]=y*S+M*B+_*ft+b*gt,r[15]=y*I+M*O+_*U+b*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],h=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=c*d-l*h,M=o*d-l*u,_=o*h-c*u,b=a*d-l*f,w=a*h-c*f,v=a*u-o*f;return e*(x*y-m*M+g*_)-i*(p*y-m*b+g*w)+s*(p*M-x*b+g*v)-r*(p*_-x*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],h=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,M=e*c-s*a,_=e*l-r*a,b=i*c-s*o,w=i*l-r*o,v=s*l-r*c,S=f*x-u*p,I=f*m-h*p,P=f*g-d*p,N=u*m-h*x,B=u*g-d*x,O=h*g-d*m,V=y*O-M*B+_*N+b*P-w*I+v*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return t[0]=(o*O-c*B+l*N)*K,t[1]=(s*B-i*O-r*N)*K,t[2]=(x*v-m*w+g*b)*K,t[3]=(h*w-u*v-d*b)*K,t[4]=(c*P-a*O-l*I)*K,t[5]=(e*O-s*P+r*I)*K,t[6]=(m*_-p*v-g*M)*K,t[7]=(f*v-h*_+d*M)*K,t[8]=(a*B-o*P+l*S)*K,t[9]=(i*P-e*B-r*S)*K,t[10]=(p*w-x*_+g*y)*K,t[11]=(u*_-f*w-d*y)*K,t[12]=(o*I-a*N-c*S)*K,t[13]=(e*N-i*I+s*S)*K,t[14]=(x*M-p*b-m*y)*K,t[15]=(f*b-u*M+h*y)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,u=o+o,h=r*l,d=r*f,p=r*u,x=a*f,m=a*u,g=o*u,y=c*l,M=c*f,_=c*u,b=i.x,w=i.y,v=i.z;return s[0]=(1-(x+g))*b,s[1]=(d+_)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(h+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),c=zr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let l=1/a,f=1/o,u=1/c;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=f,Yi.elements[5]*=f,Yi.elements[6]*=f,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=zi,c=!1){let l=this.elements,f=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===zi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ta)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=zi,c=!1){let l=this.elements,f=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===zi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ta)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new nt,Yi=new Ne,Op=new nt(0,0,0),zp=new nt(1,1,1),Ks=new nt,Lo=new nt,Ii=new nt,Hu=new Ne,Wu=new gn,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ia=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Xu=new nt,Br=new gn,As=new Ne,ko=new nt,Pa=new nt,Gp=new nt,Vp=new gn,qu=new nt(1,0,0),Yu=new nt(0,1,0),Ku=new nt(0,0,1),ju={type:"added"},Hp={type:"removed"},Gr={type:"childadded",child:null},Ql={type:"childremoved",child:null},th=!0,eh=!0,ii=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Li,i=new gn,s=new nt(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new De}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Yu,t)}rotateZ(t){return this.rotateOnAxis(Ku,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Yu,t)}translateZ(t){return this.translateOnAxis(Ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Pa,ko,this.up):As.lookAt(ko,Pa,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(As),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ju),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hp),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ju),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ls('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=t}};ii.DEFAULT_UP=new nt(0,1,0);var zn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},pr={h:0,s:0,l:0};function nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ht=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ye.workingColorSpace){if(t=Lp(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=nh(a,r,t+1/3),this.g=nh(a,r,t),this.b=nh(a,r,t-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(t,e=ni){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ke("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ke("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ke("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return Ye.workingToColorSpace(di.copy(this),t),Math.round(qe(di.r*255,0,255))*65536+Math.round(qe(di.g*255,0,255))*256+Math.round(qe(di.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=ni){Ye.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(pr),Ki.s===0&&(Ki.h=pr.h),pr.s===0&&(pr.h=Ki.h);let i=Kl(Ki.h,pr.h,e),s=Kl(Ki.s,pr.s,e),r=Kl(Ki.l,pr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Ht;Ht.NAMES=Zf;var ds=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mi=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new nt,Es=new nt,ih=new nt,Cs=new nt,Vr=new nt,Hr=new nt,Zu=new nt,sh=new nt,rh=new nt,ah=new nt,oh=new sn,ch=new sn,lh=new sn,Ga=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ji.subVectors(s,e),Es.subVectors(i,e),ih.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Es),c=ji.dot(ih),l=Es.dot(Es),f=Es.dot(ih),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(l*c-o*f)*h,p=(a*f-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Cs.x),c.addScaledVector(a,Cs.y),c.addScaledVector(o,Cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return oh.setScalar(0),ch.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(t,e),ch.fromBufferAttribute(t,i),lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(t,e,i,s){return ji.subVectors(i,e),Es.subVectors(t,e),ji.cross(Es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),ji.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Vr.subVectors(s,i),Hr.subVectors(r,i),sh.subVectors(t,i);let c=Vr.dot(sh),l=Hr.dot(sh);if(c<=0&&l<=0)return e.copy(i);rh.subVectors(t,s);let f=Vr.dot(rh),u=Hr.dot(rh);if(f>=0&&u<=f)return e.copy(s);let h=c*u-f*l;if(h<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(i).addScaledVector(Vr,a);ah.subVectors(t,r);let d=Vr.dot(ah),p=Hr.dot(ah);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(Hr,o);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Zu.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(Zu,o);let g=1/(m+x+h);return a=x*g,o=h*g,e.copy(i).addScaledVector(Vr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Do.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(t.matrixWorld),this.union(Do)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(La),Uo.subVectors(this.max,La),Wr.subVectors(t.a,La),Xr.subVectors(t.b,La),qr.subVectors(t.c,La),!hh(Xp,Wr,Xr,qr,Uo)))return!1;js.subVectors(Xr,Wr),Zs.subVectors(qr,Xr),mr.subVectors(Wr,qr);let e=[0,-js.z,js.y,0,-Zs.z,Zs.y,0,-mr.z,mr.y,js.z,0,-js.x,Zs.z,0,-Zs.x,mr.z,0,-mr.x,-js.y,js.x,0,-Zs.y,Zs.x,0,-mr.y,mr.x,0];return hh(e,Wr,Xr,qr,Uo)?(No.crossVectors(js,Zs),e=[No.x,No.y,No.z],hh(e,Wr,Xr,qr,Uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Zi=new nt,Do=new Bi,Wr=new nt,Xr=new nt,qr=new nt,js=new nt,Zs=new nt,mr=new nt,La=new nt,Uo=new nt,No=new nt,gr=new nt,Xp=[1,0,0,0,1,0,0,0,1];function hh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gr.fromArray(n,r);let o=s.x*Math.abs(gr.x)+s.y*Math.abs(gr.y)+s.z*Math.abs(gr.z),c=t.dot(gr),l=e.dot(gr),f=i.dot(gr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Gn=new nt,Fo=new Le,qp=0,pn=class extends fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xf,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix4(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyNormalMatrix(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.transformDirection(t),this.setXYZ(e,Gn.x,Gn.y,Gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var Va=class extends pn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ha=class extends pn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var en=class extends pn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=new Bi,ka=new nt,uh=new nt,ps=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ka.subVectors(t,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ka,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ka.copy(t.center).add(uh)),this.expandByPoint(ka.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,Oi=new Ne,fh=new ii,Yr=new nt,Pi=new Bi,Da=new Bi,as=new nt,Oo=new nt,zo=new nt,Bn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?Ha:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new De().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,e,i){return Oi.makeTranslation(t,e,i),this.applyMatrix4(Oi),this}scale(t,e,i){return Oi.makeScale(t,e,i),this.applyMatrix4(Oi),this}lookAt(t){return fh.lookAt(t),fh.updateMatrix(),this.applyMatrix4(fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Oo.addVectors(this.boundingBox.min,Pi.min),zo.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(Oo),this.boundingBox.expandByPoint(zo)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(Oo.addVectors(Pi.min,Da.min),zo.addVectors(Pi.max,Da.max),Pi.expandByPoint(Oo),Pi.expandByPoint(zo)):(Pi.expandByPoint(Da.min),Pi.expandByPoint(Da.max))}Pi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)as.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(as));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)as.fromBufferAttribute(o,l),c&&(Yr.fromBufferAttribute(t,l),as.add(Yr)),s=Math.max(s,i.distanceToSquared(as))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new nt,c[I]=new nt;let f=new nt,u=new nt,h=new nt,d=new Le,p=new Le,x=new Le,m=new nt,g=new nt;function y(I,P,N){l[I]=l[P]=l[N]=1,f.fromBufferAttribute(i,I),u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,N),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,N),u.sub(f),h.sub(f),p.sub(d),x.sub(d);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),o[I].add(m),o[P].add(m),o[N].add(m),c[I].add(g),c[P].add(g),c[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,P=M.length;I<P;++I){let N=M[I],B=N.start,O=N.count;for(let V=B,K=Math.min(t.count,B+O);V<K;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new nt,b=new nt,w=new nt,v=new nt;function S(I){w.fromBufferAttribute(s,I),v.copy(w);let P=o[I];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),b.crossVectors(v,P);let B=b.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,P=i.count;I<P;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,c=new nt,l=new nt,f=new nt,u=new nt;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)as.fromBufferAttribute(t,e),as.normalize(),t.setXYZ(e,as.x,as.y,as.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,u=o.normalized,h=new l.constructor(c.length*f),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let g=0;g<f;g++)h[p++]=l[d++]}return new pn(h,f,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=t(h,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],u=r[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new nt,jp=new nt,Zp=new De,$i=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dh.subVectors(i,e).cross(jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zp.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,ks=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=sr,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=eo,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ke(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ke(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new $i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Is=new nt,ph=new nt,Bo=new nt,Go=new nt,Wa=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ph.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Bo),o=Go.dot(this.direction),c=-Go.dot(Bo),l=Go.lengthSq(),f=Math.abs(1-a*a),u,h,d,p;if(f>0)if(u=a*c-o,h=a*o-c,p=r*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+a*h+2*o)+h*(a*u+h+2*c)+l}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;else h<=-p?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l):h<=p?(u=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+h*(h+2*c)+l);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(Bo,h),d}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(i=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(c),b=Math.abs(l),w=Math.abs(f),v,S,I,P,N,B,O,V,K,ft,U,ot;if(_>=b&&_>=w?(I=c,B=u,K=p,ot=g,c>=0?(v=l,S=f,P=h,N=d,O=x,V=m,ft=y,U=M):(v=f,S=l,P=d,N=h,O=m,V=x,ft=M,U=y)):b>=w?(I=l,B=h,K=x,ot=y,l>=0?(v=f,S=c,P=d,N=u,O=m,V=p,ft=M,U=g):(v=c,S=f,P=u,N=d,O=p,V=m,ft=g,U=M)):(I=f,B=d,K=m,ot=M,f>=0?(v=c,S=l,P=u,N=h,O=p,V=x,ft=g,U=y):(v=l,S=c,P=h,N=u,O=x,V=p,ft=y,U=g)),I===0)return null;let at=v/I,gt=S/I,H=1/I,k=P-at*B,tt=N-gt*B,L=O-at*K,et=V-gt*K,Q=ft-at*ot,mt=U-gt*ot,yt=Q*et-mt*L,A=k*mt-tt*Q,ht=L*tt-et*k;if(s){if(yt<0||A<0||ht<0)return null}else if((yt<0||A<0||ht<0)&&(yt>0||A>0||ht>0))return null;let $=yt+A+ht;if($===0)return null;let W=H*(yt*B+A*K+ht*ot);return($>0?W<0:W>0)?null:this.at(W/$,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$u=new Ne,xr=new Wa,Vo=new ps,Ju=new nt,Ho=new nt,Wo=new nt,Xo=new nt,Qu=new nt,tf=new nt,ef=new nt,qo=new Le,Yo=new Le,Ko=new Le,mh=new sn,jo=new sn,nf=new nt,Zo=new nt,Ce=class extends ii{constructor(t=new Bn,e=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){jo.setScalar(0);for(let l=0,f=a.length;l<f;l++){let u=c[l];u!==0&&(mh.fromBufferAttribute(a[l],e),o?jo.addScaledVector(mh,u):jo.addScaledVector(mh.sub(i),u))}i.add(jo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),xr.copy(t.ray).recast(t.near),!(Vo.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Vo,Ju)===null||xr.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&($u.copy(r).invert(),xr.copy(t.ray).applyMatrix4($u),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=o.getX(_),v=o.getX(_+1),S=o.getX(_+2);s=$o(this,g,t,i,l,f,u,w,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=$o(this,a,t,i,l,f,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=_,v=_+1,S=_+2;s=$o(this,g,t,i,l,f,u,w,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;s=$o(this,a,t,i,l,f,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Jp(n,t,e,i,s,r,a,o){let c;if(t.side===li?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ir,o),c===null)return null;Zo.copy(o),Zo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Zo);return l<e.near||l>e.far?null:{distance:l,point:Zo.clone(),object:n}}function $o(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Ho),n.getVertexAttribute("position",c,Wo),n.getVertexAttribute("position",l,Xo);let f=Jp(n,t,e,i,Ho,Wo,Xo,nf);if(f){let u=new nt;Ga.getBarycoord(nf,Ho,Wo,Xo,u),s&&(n.getVertexAttribute("uv",o,qo),n.getVertexAttribute("uv",c,Yo),n.getVertexAttribute("uv",l,Ko),f.uv=new Le().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Ko,u.z)),r&&(n.getVertexAttribute("uv1",o,qo),n.getVertexAttribute("uv1",c,Yo),n.getVertexAttribute("uv1",l,Ko),f.uv1=new Le().addScaledVector(qo,u.x).addScaledVector(Yo,u.y).addScaledVector(Ko,u.z)),a&&(n.getVertexAttribute("normal",o,Qu),n.getVertexAttribute("normal",c,tf),n.getVertexAttribute("normal",l,ef),f.normal=new nt().addScaledVector(Qu,u.x).addScaledVector(tf,u.y).addScaledVector(ef,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new nt,materialIndex:0};Ga.getNormal(Ho,Wo,Xo,h.normal),f.face=h,f.barycoord=u}return f}var Qi=class extends jn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Rn,f=Rn,u,h){super(null,a,o,c,l,f,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class extends pn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new Ne,sf=new Ne,Jo=[],rf=new Bi,Qp=new Ne,Ua=new Ce,Na=new ps,Vn=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),rf.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),Na.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),sf.multiplyMatrices(i,Kr),Ua.matrixWorld=sf,Ua.raycast(t,Jo);for(let a=0,o=Jo.length;a<o;a++){let c=Jo[a];c.instanceId=r,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,ha,Ui));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vr=new ps,t0=new Le(.5,.5),Qo=new nt,ms=class{constructor(t=new $i,e=new $i,i=new $i,s=new $i,r=new $i,a=new $i){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],u=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-a,d-f,g-p,b-y).normalize(),s[1].setComponents(l+a,d+f,g+p,b+y).normalize(),s[2].setComponents(l+o,d+u,g+x,b+M).normalize(),s[3].setComponents(l-o,d-u,g-x,b-M).normalize(),i)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,d-h,g-m,b-_).normalize();else if(s[4].setComponents(l-c,d-h,g-m,b-_).normalize(),e===zi)s[5].setComponents(l+c,d+h,g+m,b+_).normalize();else if(e===ta)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=t0.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qo.x=s.normal.x>0?t.max.x:t.min.x,Qo.y=s.normal.y>0?t.max.y:t.min.y,Qo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new Ne,yc=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ms),i[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ms),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xa=class extends jn{constructor(t=[],e=Ns,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},gs=class extends jn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends jn{constructor(t,e,i=ts,s,r,a,o=Rn,c=Rn,l,f=us,u=1){if(f!==us&&f!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends Ds{constructor(t,e=ts,i=Ns,s,r,a=Rn,o=Rn,c,l=us){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Js=class n extends Bn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(f,3)),this.setAttribute("uv",new en(u,2));function p(x,m,g,y,M,_,b,w,v,S,I){let P=_/v,N=b/S,B=_/2,O=b/2,V=w/2,K=v+1,ft=S+1,U=0,ot=0,at=new nt;for(let gt=0;gt<ft;gt++){let H=gt*N-O;for(let k=0;k<K;k++){let tt=k*P-B;at[x]=tt*y,at[m]=H*M,at[g]=V,l.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[g]=w>0?1:-1,f.push(at.x,at.y,at.z),u.push(k/v),u.push(1-gt/S),U+=1}}for(let gt=0;gt<S;gt++)for(let H=0;H<v;H++){let k=h+H+K*gt,tt=h+H+K*(gt+1),L=h+(H+1)+K*(gt+1),et=h+(H+1)+K*gt;c.push(k,tt,et),c.push(tt,L,et),ot+=6}o.addGroup(d,ot,I),d+=ot,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ka=class n extends Bn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new en(u,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(d,2));function y(){let _=new nt,b=new nt,w=0,v=(e-t)/i;for(let S=0;S<=r;S++){let I=[],P=S/r,N=P*(e-t)+t;for(let B=0;B<=s;B++){let O=B/s,V=O*c+o,K=Math.sin(V),ft=Math.cos(V);b.x=N*K,b.y=-P*i+m,b.z=N*ft,u.push(b.x,b.y,b.z),_.set(K,v,ft).normalize(),h.push(_.x,_.y,_.z),d.push(O,1-P),I.push(p++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let P=x[I][S],N=x[I+1][S],B=x[I+1][S+1],O=x[I][S+1];(t>0||I!==0)&&(f.push(P,N,O),w+=3),(e>0||I!==r-1)&&(f.push(N,B,O),w+=3)}l.addGroup(g,w,0),g+=w}function M(_){let b=p,w=new Le,v=new nt,S=0,I=_===!0?t:e,P=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),p++;let N=p;for(let B=0;B<=s;B++){let V=B/s*c+o,K=Math.cos(V),ft=Math.sin(V);v.x=I*ft,v.y=m*P,v.z=I*K,u.push(v.x,v.y,v.z),h.push(0,P,0),w.x=K*.5+.5,w.y=ft*.5*P+.5,d.push(w.x,w.y),p++}for(let B=0;B<s;B++){let O=b+B,V=N+B;_===!0?f.push(V,V+1,O):f.push(V+1,V,O),S+=3}l.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _c=class n extends Bn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new en(r,3)),this.setAttribute("normal",new en(r.slice(),3)),this.setAttribute("uv",new en(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new nt,_=new nt,b=new nt;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],b),c(M,_,b,y)}function c(y,M,_,b){let w=b+1,v=[];for(let S=0;S<=w;S++){v[S]=[];let I=y.clone().lerp(_,S/w),P=M.clone().lerp(_,S/w),N=w-S;for(let B=0;B<=N;B++)B===0&&S===w?v[S][B]=I:v[S][B]=I.clone().lerp(P,B/N)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let P=Math.floor(I/2);I%2===0?(h(v[S][P+1]),h(v[S+1][P]),h(v[S][P])):(h(v[S][P+1]),h(v[S+1][P+1]),h(v[S+1][P]))}}function l(y){let M=new nt;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function f(){let y=new nt;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;a.push(_,1-b)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],b=a[y+4],w=Math.max(M,_,b),v=Math.min(M,_,b);w>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new nt,M=new nt,_=new nt,b=new nt,w=new Le,v=new Le,S=new Le;for(let I=0,P=0;I<r.length;I+=9,P+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),b.copy(y).add(M).add(_).divideScalar(3);let N=m(b);x(w,P+0,y,N),x(v,P+2,M,N),x(S,P+4,_,N)}}function x(y,M,_,b){b<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var yr=class n extends _c{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var In=class n extends Bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,u=t/o,h=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let y=g*h-a;for(let M=0;M<l;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let M=y+l*g,_=y+l*(g+1),b=y+1+l*(g+1),w=y+1+l*g;d.push(M,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new en(p,3)),this.setAttribute("normal",new en(x,3)),this.setAttribute("uv",new en(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Tr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(of(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(of(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function mi(n){let t={};for(let e=0;e<n.length;e++){let i=Tr(n[e]);for(let s in i)t[s]=i[s]}return t}function of(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var $f={clone:Tr,merge:mi},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new De().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mc=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qs=class extends ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ln=class extends ks{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uo,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Us=class extends ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bc=class extends ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wc=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yh:r=t,o=2*e-i;break;case _h:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yh:a=t,c=2*i-e;break;case _h:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==o;++b)r[b]=g*a[f+b]+y*a[l+b]+M*a[c+b]+_*a[u+b];return r}},Sc=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-e)/(s-e),u=1-f;for(let h=0;h!==o;++h)r[h]=a[l+h]*u+a[c+h]*f;return r}},Tc=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ac=class extends tr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*h+p*2,y=u[g],M=u[g+1],_=t*h+p*2,b=f[_],w=f[_+1],v=r0(i,e,y,b,s);r[p]=Jf(v,x,M,w,m)}return r}};function Jf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function s0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function r0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Jf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=s0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ki=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),tc(t.settings)&&(i.settings={inTangents:jr(t.settings.inTangents,Array),outTangents:jr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ac(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fa:e=this.InterpolantFactoryMethodDiscrete;break;case pc:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return pc;case this.InterpolantFactoryMethodSmooth:return sc;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;tc(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;tc(this.settings)&&(lf(this.settings.inTangents,t),lf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Pe("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Pe("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Pp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Pe("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[h+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=pc;var er=class extends ki{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Fa;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Ec.prototype.ValueTypeName="color";var Cc=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="number";var Rc=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ja=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends ki{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Fa;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Pc,Lc=class{constructor(t){this.manager=t!==void 0?t:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var aa=class extends ii{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gi=class extends aa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gh=new Ne,hf=new nt,uf=new nt,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ec=new nt,nc=new gn,os=new nt,$a=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ec,nc,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,os.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ec,nc,os),os.x===1&&os.y===1&&os.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,nc,os.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$s=new nt,ff=new Le,df=new Le,Cn=class extends $a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mc*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,ff,df),e.subVectors(df,ff)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mh=class extends Za{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends aa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_r=class extends $a{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends Za{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends aa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bi=class extends Bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zr=-90,$r=1,oa=class extends ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Zr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Zr,$r,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Zr,$r,t,e);a.layers=this.layers,this.add(a);let o=new Cn(Zr,$r,t,e);o.layers=this.layers,this.add(o);let c=new Cn(Zr,$r,t,e);c.layers=this.layers,this.add(c);let l=new Cn(Zr,$r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,h,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},kc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $h="\\[\\]\\.:\\/",a0=new RegExp("["+$h+"]","g"),Jh="[^"+$h+"]",o0="[^"+$h.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Jh),l0=/(WCOD+)?/.source.replace("WCOD",o0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),f0=new RegExp("^"+c0+l0+h0+u0+"$"),d0=["material","materials","bones","map"],ic=["__proto__","constructor","prototype"],wh=class{constructor(t,e,i){let s=i||bn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},bn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);d0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(ic.includes(i)||ic.includes(e.objectIndex)||ic.includes(s)||ic.includes(r)){Pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Pe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=wh;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iv=new Float32Array(1);var pf=new Ne,Ja=class{constructor(t,e,i=0,s=1/0){this.ray=new Wa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pf),this}intersectObject(t,e=!0,i=[]){return Sh(t,this,i,e),i.sort(mf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,i,e);return i.sort(mf),i}};function mf(n,t){return n.distance-t.distance}function Sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Sh(r[a],t,e,!0)}}var Th=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Ps=p0();function p0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function m0(n){Math.abs(n)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),Ps.floatView[0]=n;let t=Ps.uint32View[0],e=t>>23&511;return Ps.baseTable[e]+((t&8388607)>>Ps.shiftTable[e])}function g0(n){let t=n>>10;return Ps.uint32View[0]=Ps.mantissaTable[Ps.offsetTable[t]+(n&1023)]+Ps.exponentTable[t],Ps.floatView[0]}var Qa=class{static toHalfFloat(t){return m0(t)}static fromHalfFloat(t){return g0(t)}};function Qh(n,t,e,i){let s=x0(i);switch(e){case Vh:return n*t;case ha:return n*t/s.components*s.byteLength;case zc:return n*t/s.components*s.byteLength;case cr:return n*t*2/s.components*s.byteLength;case Bc:return n*t*2/s.components*s.byteLength;case Hh:return n*t*3/s.components*s.byteLength;case ri:return n*t*4/s.components*s.byteLength;case Gc:return n*t*4/s.components*s.byteLength;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:case Xc:return Math.max(n,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(n,8)*Math.max(t,8)/2;case qc:case Yc:case jc:case Zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case lo:case $c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case fl:case dl:case pl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ho:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x0(n){switch(n){case Ai:case Oh:return{byteLength:1,components:1};case la:case zh:case hi:return{byteLength:2,components:1};case Fc:case Oc:return{byteLength:2,components:4};case ts:case Nc:case Ui:return{byteLength:4,components:1};case Bh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Md(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function y0(n){let t=new WeakMap;function e(c,l){let f=c.array,u=c.usage,h=f.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,f,u),c.onUploadCallback();let p;if(f instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=n.HALF_FLOAT;else if(f instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=n.SHORT;else if(f instanceof Uint32Array)p=n.UNSIGNED_INT;else if(f instanceof Int32Array)p=n.INT;else if(f instanceof Int8Array)p=n.BYTE;else if(f instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,f){let u=l.array,h=l.updateRanges;if(n.bindBuffer(f,c),h.length===0)n.bufferSubData(f,0,u);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let x=h[d],m=h[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,h[d]=m)}h.length=d+1;for(let p=0,x=h.length;p<x;p++){let m=h[p];n.bufferSubData(f,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,um=`#ifdef USE_ANISOTROPY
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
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
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vm=`#ifdef USE_NORMALMAP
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
#endif`,Hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s1=`float getShadowMask() {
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
}`,r1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c1=`#ifdef USE_SKINNING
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
#endif`,l1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_1=`uniform sampler2D t2D;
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b1=`uniform float backgroundBlurriness;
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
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
}`,A1=`#if DEPTH_PACKING == 3200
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
}`,E1=`#define DISTANCE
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
}`,C1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,L1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,z1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,G1=`#define PHONG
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
}`,V1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,W1=`#define STANDARD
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
}`,X1=`#define TOON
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
}`,q1=`#define TOON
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
}`,Y1=`uniform float size;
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Z1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:_0,alphahash_pars_fragment:M0,alphamap_fragment:b0,alphamap_pars_fragment:w0,alphatest_fragment:S0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:E0,batching_pars_vertex:C0,batching_vertex:R0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:k0,bumpmap_pars_fragment:D0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:F0,clipping_planes_vertex:O0,color_fragment:z0,color_pars_fragment:B0,color_pars_vertex:G0,color_vertex:V0,common:H0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:K0,colorspace_fragment:j0,colorspace_pars_fragment:Z0,envmap_fragment:$0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:tm,envmap_physical_pars_fragment:um,envmap_vertex:em,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:sm,fog_pars_fragment:rm,gradientmap_pars_fragment:am,lightmap_pars_fragment:om,lights_lambert_fragment:cm,lights_lambert_pars_fragment:lm,lights_pars_begin:hm,lights_toon_fragment:fm,lights_toon_pars_fragment:dm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:ym,lights_fragment_end:_m,lightprobes_pars_fragment:Mm,logdepthbuf_fragment:bm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Em,map_particle_fragment:Cm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Pm,morphinstance_vertex:Lm,morphcolor_vertex:km,morphnormal_vertex:Dm,morphtarget_pars_vertex:Um,morphtarget_vertex:Nm,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:zm,normal_pars_vertex:Bm,normal_vertex:Gm,normalmap_pars_fragment:Vm,clearcoat_normal_fragment_begin:Hm,clearcoat_normal_fragment_maps:Wm,clearcoat_pars_fragment:Xm,iridescence_pars_fragment:qm,opaque_fragment:Ym,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Zm,dithering_fragment:$m,dithering_pars_fragment:Jm,roughnessmap_fragment:Qm,roughnessmap_pars_fragment:t1,shadowmap_pars_fragment:e1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:s1,skinbase_vertex:r1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:c1,specularmap_fragment:l1,specularmap_pars_fragment:h1,tonemapping_fragment:u1,tonemapping_pars_fragment:f1,transmission_fragment:d1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:g1,uv_vertex:x1,worldpos_vertex:v1,background_vert:y1,background_frag:_1,backgroundCube_vert:M1,backgroundCube_frag:b1,cube_vert:w1,cube_frag:S1,depth_vert:T1,depth_frag:A1,distance_vert:E1,distance_frag:C1,equirect_vert:R1,equirect_frag:I1,linedashed_vert:P1,linedashed_frag:L1,meshbasic_vert:k1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:z1,meshnormal_frag:B1,meshphong_vert:G1,meshphong_frag:V1,meshphysical_vert:H1,meshphysical_frag:W1,meshtoon_vert:X1,meshtoon_frag:q1,points_vert:Y1,points_frag:K1,shadow_vert:j1,shadow_frag:Z1,sprite_vert:$1,sprite_frag:J1},go=class extends _i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Js(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:br});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===Un&&(e.minFilter=vn),new oa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ml=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new oa(1,10,null),this._boxMesh=new Ce(new Js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ns||t.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bl(n,t,e){return new go(n,{minFilter:Un,generateMipmaps:t,type:hi,colorSpace:Oa,depthBuffer:e})}function pa(n,t,e){return new si({name:n,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:li,blending:br,depthTest:!1,depthWrite:!1})}function td(n){return pa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(n){return pa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q1=256,nd=256,tg=512,nu=class{constructor(t){this._cubeMapGenerator=new Ml(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vl(6/r),16),Q1),o=Math.min(2*a,nd),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=bl(a,!1,!1),i.texture.minFilter=vn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=eg());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ns||t.mapping===or?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(vl(s),nd),tg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function eg(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pe={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},bs={basic:{uniforms:mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:mi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:mi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:mi([pe.points,pe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:mi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:mi([pe.common,pe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:mi([pe.sprite,pe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:mi([pe.common,pe.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:mi([pe.lights,pe.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};bs.physical={uniforms:mi([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var yl={r:0,b:0,g:0},ng=new Ne,bd=new De;bd.set(-1,0,0,0,1,0,0,0,1);function ig(n,t,e,i,s,r){let a=new Ht(0),o=s===!0?0:1,c,l,f=null,u=0,h=null,d=new WeakMap,p=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Ns||v===or||v===io||v===so)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let S=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new nu(n)),v.renderTarget=p.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(b){let w=!1,v=x(b);v===null?M(a,o):v&&v.isColor&&(M(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,w){let v=x(w);v&&v.isCubeTexture?(l===void 0&&(l=new Ce(new Js(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Tr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==on,(f!==v||u!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ce(new In(2,2),new si({name:"BackgroundMaterial",uniforms:Tr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==on,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function M(b,w){b.getRGB(yl,Zh(n)),e.buffers.color.setClear(yl.r,yl.g,yl.b,w,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:g,addToRenderList:y,dispose:_}}function sg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(N,B,O,V,K){let ft=!1,U=u(N,V,O,B);r!==U&&(r=U,l(r.object)),ft=d(N,V,O,K),ft&&p(N,V,O,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(ft||a)&&(a=!1,_(N,B,O,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function f(N){return n.deleteVertexArray(N)}function u(N,B,O,V){let K=V.wireframe===!0,ft=i[B.id];ft===void 0&&(ft={},i[B.id]=ft);let U=N.isInstancedMesh===!0?N.id:0,ot=ft[U];ot===void 0&&(ot={},ft[U]=ot);let at=ot[O.id];at===void 0&&(at={},ot[O.id]=at);let gt=at[K];return gt===void 0&&(gt=h(c()),at[K]=gt),gt}function h(N){let B=[],O=[],V=[];for(let K=0;K<e;K++)B[K]=0,O[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:O,attributeDivisors:V,object:N,attributes:{},index:null}}function d(N,B,O,V){let K=r.attributes,ft=B.attributes,U=0,ot=O.getAttributes();for(let at in ot)if(ot[at].location>=0){let H=K[at],k=ft[at];if(k===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),H===void 0||H.attribute!==k||k&&H.data!==k.data)return!0;U++}return r.attributesNum!==U||r.index!==V}function p(N,B,O,V){let K={},ft=B.attributes,U=0,ot=O.getAttributes();for(let at in ot)if(ot[at].location>=0){let H=ft[at];H===void 0&&(at==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),at==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let k={};k.attribute=H,H&&H.data&&(k.data=H.data),K[at]=k,U++}r.attributes=K,r.attributesNum=U,r.index=V}function x(){let N=r.newAttributes;for(let B=0,O=N.length;B<O;B++)N[B]=0}function m(N){g(N,0)}function g(N,B){let O=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;O[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),K[N]!==B&&(n.vertexAttribDivisor(N,B),K[N]=B)}function y(){let N=r.newAttributes,B=r.enabledAttributes;for(let O=0,V=B.length;O<V;O++)B[O]!==N[O]&&(n.disableVertexAttribArray(O),B[O]=0)}function M(N,B,O,V,K,ft,U){U===!0?n.vertexAttribIPointer(N,B,O,K,ft):n.vertexAttribPointer(N,B,O,V,K,ft)}function _(N,B,O,V){x();let K=V.attributes,ft=O.getAttributes(),U=B.defaultAttributeValues;for(let ot in ft){let at=ft[ot];if(at.location>=0){let gt=K[ot];if(gt===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(gt=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(gt=N.instanceColor)),gt!==void 0){let H=gt.normalized,k=gt.itemSize,tt=t.get(gt);if(tt===void 0)continue;let L=tt.buffer,et=tt.type,Q=tt.bytesPerElement,mt=et===n.INT||et===n.UNSIGNED_INT||gt.gpuType===Nc;if(gt.isInterleavedBufferAttribute){let yt=gt.data,A=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ht=gt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let $=0;$<at.locationSize;$++)g(at.location+$,yt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let $=0;$<at.locationSize;$++)m(at.location+$);n.bindBuffer(n.ARRAY_BUFFER,L);for(let $=0;$<at.locationSize;$++)M(at.location+$,k/at.locationSize,et,H,A*Q,(ht+k/at.locationSize*$)*Q,mt)}else{if(gt.isInstancedBufferAttribute){for(let yt=0;yt<at.locationSize;yt++)g(at.location+yt,gt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let yt=0;yt<at.locationSize;yt++)m(at.location+yt);n.bindBuffer(n.ARRAY_BUFFER,L);for(let yt=0;yt<at.locationSize;yt++)M(at.location+yt,k/at.locationSize,et,H,k*Q,k/at.locationSize*yt*Q,mt)}}else if(U!==void 0){let H=U[ot];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(at.location,H);break;case 3:n.vertexAttrib3fv(at.location,H);break;case 4:n.vertexAttrib4fv(at.location,H);break;default:n.vertexAttrib1fv(at.location,H)}}}}y()}function b(){I();for(let N in i){let B=i[N];for(let O in B){let V=B[O];for(let K in V){let ft=V[K];for(let U in ft)f(ft[U].object),delete ft[U];delete V[K]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let O in B){let V=B[O];for(let K in V){let ft=V[K];for(let U in ft)f(ft[U].object),delete ft[U];delete V[K]}}delete i[N.id]}function v(N){for(let B in i){let O=i[B];for(let V in O){let K=O[V];if(K[N.id]===void 0)continue;let ft=K[N.id];for(let U in ft)f(ft[U].object),delete ft[U];delete K[N.id]}}}function S(N){for(let B in i){let O=i[B],V=N.isInstancedMesh===!0?N.id:0,K=O[V];if(K!==void 0){for(let ft in K){let U=K[ft];for(let ot in U)f(U[ot].object),delete U[ot];delete K[ft]}delete O[V],Object.keys(O).length===0&&delete i[B]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function rg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let h=0;for(let d=0;d<f;d++)h+=l[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ag(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ri&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ai&&v!==Ui&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(ke("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function og(n){let t=this,e=null,i=0,s=!1,r=!1,a=new $i,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?f(null):l();else{let y=r?0:i,M=y*4,_=g.clippingState||null;c.value=_,_=f(p,h,M,d);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var id=256,cg=3,lg=20,wd=256,Sd=16,hg=3,ug=new nt,fg=new Ht,da=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ml(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ug}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(fg));let m=new oa(i,s,f);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(id,vl(t))}_fromTexture(t,e){t.mapping===Ns||t.mapping===or?this._setSize(t.image.length===0?id:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bl(t,!1,!1),i=Math.log2(t)-cg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=pg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-hg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(wd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function dg(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wd}u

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
	`)}function pg(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function mg(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function gg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===io||d===so)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new go(p.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===io||d===so,x=d===Ns||d===or;if(p||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new da(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new da(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function o(h,d){return d===io?h.mapping=Ns:d===so&&(h.mapping=or),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function xg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ls("WebGLRenderer: "+i+" extension not supported."),s}}}function vg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,M=m.count>=65535?Ha:Va,_=new M(Math.ceil(y/3)*6,1),b=_.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,I=0;S<y;S+=3){let P=v[S+0],N=v[S+1],B=v[S+2];b[I++]=P,b[I++]=N,b[I++]=N,b[I++]=B,b[I++]=B,b[I++]=P}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){let I=v+0,P=v+1,N=v+2;b[S++]=I,b[S++]=P,b[S++]=P,b[S++]=N,b[S++]=N,b[S++]=I}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:h,dispose:d}}function yg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function l(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function f(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function _g(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mg(n,t,e){let i=new WeakMap,s=new sn;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),v=new Ji(w,_,b,u);v.type=Ui,v.needsUpdate=!0;let S=M*4;for(let P=0;P<u;P++){let N=m[P],B=g[P],O=y[P],V=_*b*4*P;for(let K=0;K<N.count;K++){let ft=K*S;d===!0&&(s.fromBufferAttribute(N,K),w[V+ft+0]=s.x,w[V+ft+1]=s.y,w[V+ft+2]=s.z,w[V+ft+3]=0),p===!0&&(s.fromBufferAttribute(B,K),w[V+ft+4]=s.x,w[V+ft+5]=s.y,w[V+ft+6]=s.z,w[V+ft+7]=0),x===!0&&(s.fromBufferAttribute(O,K),w[V+ft+8]=s.x,w[V+ft+9]=s.y,w[V+ft+10]=s.z,w[V+ft+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:v,size:new Le(_,b)},i.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function bg(n,t,e,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,u=l.geometry,h=t.get(l,u);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return h}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var wg={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[kh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[no]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Sg(n,t,e,i,s,r){let a=new _i(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Bn;f.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new en([0,2,0,0,2,0],2));let u=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ce(f,u),d=new _r(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],_=!1,b=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),c!==null&&c.setSize(w,v);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(w,v)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let v=a.width,S=a.height;M.length>0&&o===null&&(o=new _i(v,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new _i(v,S,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ds(v,S),r===!0&&(l.format=_s,l.type=wr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<M.length;P++){let N=M[P];N.setSize&&N.setSize(v,S),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(w,v){if(m||w.toneMapping===ys&&M.length===0)return!1;if(y=v,v!==null){let S=v.width,I=v.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ys,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let v=performance.now(),S=(v-b)/1e3;b=v;let I=a,P=o;for(let N=0;N<M.length;N++){let B=M[N];B.enabled!==!1&&(B.render(w,P,I,S),B.needsSwap!==!1&&(I=P,P=P===o?c:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Ye.getTransfer(p)===on&&(u.defines.SRGB_TRANSFER="");let N=wg[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),u.dispose()}}var Td=new jn,Ad=new Ds(1,1),Ed=new qa(1),Cd=new Ji,Rd=new vc,Id=new Xa,sd=[],rd=[],ad=new Float32Array(16),od=new Float32Array(9),cd=new Float32Array(4);function ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Sl(n,t){let e=rd[t];e===void 0&&(e=new Int32Array(t),rd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2fv(this.addr,t),$n(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Zn(e,t))return;n.uniform3fv(this.addr,t),$n(e,t)}}function Cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4fv(this.addr,t),$n(e,t)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Zn(e,i))return;cd.set(i),n.uniformMatrix2fv(this.addr,!1,cd),$n(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Zn(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),$n(e,i)}}function Pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Zn(e,i))return;ad.set(i),n.uniformMatrix4fv(this.addr,!1,ad),$n(e,i)}}function Lg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2iv(this.addr,t),$n(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3iv(this.addr,t),$n(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4iv(this.addr,t),$n(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Zn(e,t))return;n.uniform2uiv(this.addr,t),$n(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Zn(e,t))return;n.uniform3uiv(this.addr,t),$n(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Zn(e,t))return;n.uniform4uiv(this.addr,t),$n(e,t)}}function Tl(n){return n.version===0&&(n.compareFunction=qh,n.needsUpdate=!0),n}function Bg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Tl(Ad):r=Td,e.setTexture2D(t||r,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Rd,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Tl(Ed):r=Id,e.setTextureCube(t||r,s)}function Hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Cd,s)}function Wg(n){switch(n){case 5126:return Tg;case 35664:return Ag;case 35665:return Eg;case 35666:return Cg;case 35674:return Rg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return kg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Xg(n,t){n.uniform1fv(this.addr,t)}function qg(n,t){let e=ma(t,this.size,2);n.uniform2fv(this.addr,e)}function Yg(n,t){let e=ma(t,this.size,3);n.uniform3fv(this.addr,e)}function Kg(n,t){let e=ma(t,this.size,4);n.uniform4fv(this.addr,e)}function jg(n,t){let e=ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zg(n,t){let e=ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $g(n,t){let e=ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Jg(n,t){n.uniform1iv(this.addr,t)}function Qg(n,t){n.uniform2iv(this.addr,t)}function t2(n,t){n.uniform3iv(this.addr,t)}function e2(n,t){n.uniform4iv(this.addr,t)}function n2(n,t){n.uniform1uiv(this.addr,t)}function i2(n,t){n.uniform2uiv(this.addr,t)}function s2(n,t){n.uniform3uiv(this.addr,t)}function r2(n,t){n.uniform4uiv(this.addr,t)}function a2(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Tl(Ad):a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function o2(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Rd,r[a])}function c2(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Tl(Ed):a=Id;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function l2(n,t,e){let i=this.cache,s=t.length,r=Sl(e,s);Zn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function h2(n){switch(n){case 5126:return Xg;case 35664:return qg;case 35665:return Yg;case 35666:return Kg;case 35674:return jg;case 35675:return Zg;case 35676:return $g;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t2;case 35669:case 35673:return e2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return a2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return c2;case 36289:case 36303:case 36311:case 36292:return l2}}var iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}},su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h2(e.type)}},ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},tu=/(\w+)(\])?(\[|\.)?/g;function ld(n,t){n.seq.push(t),n.map[t.id]=t}function u2(n,t,e){let i=n.name,s=i.length;for(tu.lastIndex=0;;){let r=tu.exec(i),a=tu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ld(e,l===void 0?new iu(o,n,t):new su(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new ru(o),ld(e,u)),e=u}}}var fa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);u2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function hd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f2=37297,d2=0;function p2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ud=new De;function m2(n){Ye._getMatrix(ud,Ye.workingColorSpace,n);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(n)){case za:return[t,"LinearTransferOETF"];case on:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function fd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+p2(n.getShaderSource(t),o)}else return r}function g2(n,t){let e=m2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x2={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[kh]:"ACESFilmic",[Uh]:"AgX",[no]:"Neutral",[Dh]:"Custom"};function v2(n,t){let e=x2[t];return e===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _l=new nt;function y2(){Ye.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function M2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function mo(n){return n!==""}function dd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function au(n){return n.replace(w2,S2)}function S2(n,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return au(e)}var T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(n){return n.replace(T2,A2)}function A2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var E2={[Mr]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};function C2(n){return E2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R2={[or]:"ENVMAP_MODE_REFRACTION"};function I2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":R2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P2={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Uf]:"ENVMAP_BLENDING_ADD"};function L2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":P2[n.combine]||"ENVMAP_BLENDING_NONE"}function k2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=C2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=I2(e),u=L2(e),h=_2(e),d=M2(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(mo).join(`
`),m.length>0&&(m+=`
`)):(x=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),m=[gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?Be.tonemapping_pars_fragment:"",e.toneMapping!==ys?v2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,g2("linearToOutputTexel",e.outputColorSpace),y2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),a=au(a),a=dd(a,e),a=pd(a,e),o=au(o),o=dd(o,e),o=pd(o,e),a=md(a),o=md(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,_=hd(s,s.VERTEX_SHADER,y),b=hd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(_)||"",O=s.getShaderInfoLog(b)||"",V=N.trim(),K=B.trim(),ft=O.trim(),U=!0,ot=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,b);else{let at=fd(s,_,"vertex"),gt=fd(s,b,"fragment");Pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+at+`
`+gt)}else V!==""?ke("WebGLProgram: Program Info Log:",V):(K===""||ft==="")&&(ot=!1);ot&&(P.diagnostics={runnable:U,programLog:V,vertexShader:{log:K,prefix:x},fragmentShader:{log:ft,prefix:m}})}s.deleteShader(_),s.deleteShader(b),v=new fa(s,p),S=b2(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,f2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}var D2=0,ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new cu(t),e.set(t,i)),i}},cu=class{constructor(t){this.id=D2++,this.code=t,this.usedTimes=0}};function U2(n){return n===cr||n===lo||n===ho}function N2(n,t,e,i,s,r){let a=new ia,o=new ou,c=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,I,P,N,B){let O=P.fog,V=N.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,ft=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||K,ft),ot=h[v.type],at=i.precision;v.precision!==null&&(at=i.getMaxPrecision(v.precision),at!==v.precision&&ke("WebGLProgram.getParameters:",v.precision,"not supported, using",at,"instead."));let gt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,H=gt!==void 0?gt.length:0,k=0;V.morphAttributes.position!==void 0&&(k=1),V.morphAttributes.normal!==void 0&&(k=2),V.morphAttributes.color!==void 0&&(k=3);let tt,L,et,Q;if(ot){let Ft=bs[ot];tt=Ft.vertexShader,L=Ft.fragmentShader}else{tt=v.vertexShader,L=v.fragmentShader;let Ft=o.getVertexShaderStage(v),ne=o.getFragmentShaderStage(v);o.update(v,Ft,ne),et=Ft.id,Q=ne.id}let mt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),A=N.isInstancedMesh===!0,ht=N.isBatchedMesh===!0,$=!!v.map,W=!!v.matcap,J=!!U,dt=J&&U.isPMREMTexture===!0,Bt=!!v.aoMap,Wt=!!v.lightMap,re=!!v.bumpMap&&v.wireframe===!1,le=!!v.normalMap,$t=!!v.displacementMap,j=!!v.emissiveMap,Nt=!!v.metalnessMap,Lt=!!v.roughnessMap,wt=v.anisotropy>0,R=v.clearcoat>0,ut=v.diffuseRoughness>0,it=v.dispersion>0,It=v.retroreflectivity>0,Et=v.iridescence>0,fe=v.sheen>0,zt=v.transmission>0,Vt=wt&&!!v.anisotropyMap,C=R&&!!v.clearcoatMap,T=R&&!!v.clearcoatNormalMap,Y=R&&!!v.clearcoatRoughnessMap,Dt=ut&&!!v.diffuseRoughnessMap,Pt=Et&&!!v.iridescenceMap,Yt=Et&&!!v.iridescenceThicknessMap,Qt=fe&&!!v.sheenColorMap,Ct=fe&&!!v.sheenRoughnessMap,F=!!v.specularMap,lt=!!v.specularColorMap,Tt=!!v.specularIntensityMap,D=zt&&!!v.transmissionMap,G=zt&&!!v.thicknessMap,pt=!!v.gradientMap,z=!!v.alphaMap,rt=v.alphaTest>0,kt=!!v.alphaHash,te=!!v.extensions,At=ys;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(At=n.toneMapping);let ee=dt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Xt={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:L,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:at,batching:ht,batchingColor:ht&&N._colorsTexture!==null,instancing:A,instancingColor:A&&N.instanceColor!==null,instancingMorph:A&&N.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:$,matcap:W,envMap:J,envMapMode:J&&U.mapping,envMapPMREM:dt,envMapMaxLod:dt?ee.length-1:null,envMapSize:dt?ee[0].width:null,aoMap:Bt,lightMap:Wt,bumpMap:re,normalMap:le,displacementMap:$t,emissiveMap:j,normalMapObjectSpace:le&&v.normalMapType===Of,normalMapTangentSpace:le&&v.normalMapType===uo,packedNormalMap:le&&v.normalMapType===uo&&U2(v.normalMap.format),metalnessMap:Nt,roughnessMap:Lt,anisotropy:wt,anisotropyMap:Vt,clearcoat:R,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:ut,diffuseRoughnessMap:Dt,dispersion:it,retroreflection:It,iridescence:Et,iridescenceMap:Pt,iridescenceThicknessMap:Yt,sheen:fe,sheenColorMap:Qt,sheenRoughnessMap:Ct,specularMap:F,specularColorMap:lt,specularIntensityMap:Tt,transmission:zt,transmissionMap:D,thicknessMap:G,gradientMap:pt,opaque:v.transparent===!1&&v.blending===sr&&v.alphaToCoverage===!1,alphaMap:z,alphaTest:rt,alphaHash:kt,combine:v.combine,mapUv:$&&d(v.map.channel),aoMapUv:Bt&&d(v.aoMap.channel),lightMapUv:Wt&&d(v.lightMap.channel),bumpMapUv:re&&d(v.bumpMap.channel),normalMapUv:le&&d(v.normalMap.channel),displacementMapUv:$t&&d(v.displacementMap.channel),emissiveMapUv:j&&d(v.emissiveMap.channel),metalnessMapUv:Nt&&d(v.metalnessMap.channel),roughnessMapUv:Lt&&d(v.roughnessMap.channel),anisotropyMapUv:Vt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Pt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&d(v.sheenRoughnessMap.channel),specularMapUv:F&&d(v.specularMap.channel),specularColorMapUv:lt&&d(v.specularColorMap.channel),specularIntensityMapUv:Tt&&d(v.specularIntensityMap.channel),transmissionMapUv:D&&d(v.transmissionMap.channel),thicknessMapUv:G&&d(v.thicknessMap.channel),alphaMapUv:z&&d(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(le||wt),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&($||z),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&le===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:yt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:k,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:$&&v.map.isVideoTexture===!0&&Ye.getTransfer(v.map.colorSpace)===on,decodeVideoTextureEmissive:j&&v.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(v.emissiveMap.colorSpace)===on,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ke,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=h[v.type],I;if(S){let P=bs[S];I=$f.clone(P.uniforms)}else I=v.uniforms;return I}function M(v,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new k2(n,S,v,s),l.push(I),f.set(S,I)),I}function _(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:w}}function F2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function O2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function xd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function vd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function c(h,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(h,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(h,d,p,x,m,g){let y=o(h,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function f(h,d){e.length>1&&e.sort(h||O2),i.length>1&&i.sort(d||xd),s.length>1&&s.sort(d||xd)}function u(){for(let h=t,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:f}}function z2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new vd,n.set(i,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function B2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new Ht};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function G2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var V2=0;function H2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function W2(n){let t=new B2,e=G2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new nt,r=new Ne,a=new Ne;function o(l){let f=0,u=0,h=0,d=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,b=0,w=0,v=0,S=0,I=0;l.sort(H2);for(let N=0,B=l.length;N<B;N++){let O=l[N],V=O.color,K=O.intensity,ft=O.distance,U=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===cr?U=O.shadow.map.texture:U=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=V.r*K,u+=V.g*K,h+=V.b*K;else if(O.isSunLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let at=O.shadow,gt=e.get(O);gt.shadowIntensity=at.intensity,gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize.copy(at.mapSize).multiply(at.getFrameExtents()),i.sunShadow[p]=gt,i.sunShadowMap[p]=U;let H=at.getViewportCount();for(let k=0;k<H;k++)i.sunShadowMatrix[x+k]=at.getMatrix(k),i.sunShadowCascade[x+k]=at._cascadeData[k];x+=H,p++}i.sun[d]=ot,d++}else if(O.isDirectionalLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let at=O.shadow,gt=e.get(O);gt.shadowIntensity=at.intensity,gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,i.directionalShadow[m]=gt,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=O.shadow.matrix,b++}i.directional[m]=ot,m++}else if(O.isSpotLight){let ot=t.get(O);ot.position.setFromMatrixPosition(O.matrixWorld),ot.color.copy(V).multiplyScalar(K),ot.distance=ft,ot.coneCos=Math.cos(O.angle),ot.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ot.decay=O.decay,i.spot[y]=ot;let at=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,at.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[y]=at.matrix,O.castShadow){let gt=e.get(O);gt.shadowIntensity=at.intensity,gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,i.spotShadow[y]=gt,i.spotShadowMap[y]=U,v++}y++}else if(O.isRectAreaLight){let ot=t.get(O);ot.color.copy(V).multiplyScalar(K),ot.halfWidth.set(O.width*.5,0,0),ot.halfHeight.set(0,O.height*.5,0),i.rectArea[M]=ot,M++}else if(O.isPointLight){let ot=t.get(O);if(ot.color.copy(O.color).multiplyScalar(O.intensity),ot.distance=O.distance,ot.decay=O.decay,O.castShadow){let at=O.shadow,gt=e.get(O);gt.shadowIntensity=at.intensity,gt.shadowBias=at.bias,gt.shadowNormalBias=at.normalBias,gt.shadowRadius=at.radius,gt.shadowMapSize=at.mapSize,gt.shadowCameraNear=at.camera.near,gt.shadowCameraFar=at.camera.far,i.pointShadow[g]=gt,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=O.shadow.matrix,w++}i.point[g]=ot,g++}else if(O.isHemisphereLight){let ot=t.get(O);ot.skyColor.copy(O.color).multiplyScalar(K),ot.groundColor.copy(O.groundColor).multiplyScalar(K),i.hemi[_]=ot,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=S,i.version=V2++)}function c(l,f){let u=0,h=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let _=l[y];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),h++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function yd(n){let t=new W2(n),e=[],i=[],s=[];function r(u){f.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){t.setupView(e,u)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function X2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yd(n),t.set(s,[o])):r>=a.length?(o=new yd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y2=`uniform sampler2D shadow_pass;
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
}`,K2=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],j2=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],_d=new Ne,po=new nt,eu=new nt;function Z2(n,t,e){let i=new ms,s=new Le,r=new Le,a=new sn,o=new Us,c=new bc,l={},f=e.maxTextureSize,u={[ir]:li,[li]:ir,[Ke]:Ke},h=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:q2,fragmentShader:Y2}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Bn;p.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===vf&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let I=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(br),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=g!==this.type;O&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=w.length;V<K;V++){let ft=w[V],U=ft.shadow;if(U===void 0){ke("WebGLShadowMap:",ft,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let ot=U.getFrameExtents();s.multiply(ot),r.copy(U.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ot.x),s.x=r.x*ot.x,U.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ot.y),s.y=r.y*ot.y,U.mapSize.y=r.y));let at=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=at,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ca){if(ft.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new _i(s.x,s.y,{format:cr,type:hi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),U.map.texture.name=ft.name+".shadowMap",U.map.depthTexture=new Ds(s.x,s.y,Ui),U.map.depthTexture.name=ft.name+".shadowMapDepth",U.map.depthTexture.format=us,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Rn,U.map.depthTexture.magFilter=Rn}else ft.isPointLight?(U.map=new go(s.x),U.map.depthTexture=new qa(s.x,ts)):(U.map=new _i(s.x,s.y),U.map.depthTexture=new Ds(s.x,s.y,ts)),U.map.depthTexture.name=ft.name+".shadowMap",U.map.depthTexture.format=us,this.type===Mr?(U.map.depthTexture.compareFunction=at?Xh:Wh,U.map.depthTexture.minFilter=vn,U.map.depthTexture.magFilter=vn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Rn,U.map.depthTexture.magFilter=Rn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let gt=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();ft.isPointLight!==!0&&U.updateMatrices(ft,S);let H=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let k=0;k<gt;k++){let tt=U.getCamera(k);if(ft.isPointLight){let L=U.camera,et=U.matrix,Q=ft.distance||L.far;Q!==L.far&&(L.far=Q,L.updateProjectionMatrix()),po.setFromMatrixPosition(ft.matrixWorld),L.position.copy(po),eu.copy(L.position),eu.add(K2[k]),L.up.copy(j2[k]),L.lookAt(eu),L.updateMatrixWorld(),et.makeTranslation(-po.x,-po.y,-po.z),_d.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),U._frustum.setFromProjectionMatrix(_d,L.coordinateSystem,L.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,k),n.clear();else{k===0&&(n.setRenderTarget(U.map),n.clear());let L=U.getViewport(k);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),B.viewport(a)}i=U.getFrustum(k),_(v,S,tt,ft,H,this.type)}U.isPointLightShadow!==!0&&this.type===ca&&y(U,S),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,P,N)};function y(w,v){let S=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new _i(s.x,s.y,{format:cr,type:hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,h,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function M(w,v,S,I){let P=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)P=N;else if(P=S.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=P.uuid,O=v.uuid,V=l[B];V===void 0&&(V={},l[B]=V);let K=V[O];K===void 0&&(K=P.clone(),V[O]=K,v.addEventListener("dispose",b)),P=K}if(P.visible=v.visible,P.wireframe=v.wireframe,I===ca?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=S}return P}function _(w,v,S,I,P,N){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===ca)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let V=t.update(w),K=w.material;if(Array.isArray(K)){let ft=V.groups;for(let U=0,ot=ft.length;U<ot;U++){let at=ft[U],gt=K[at.materialIndex];if(gt&&gt.visible){let H=M(w,gt,I,N);w.onBeforeShadow(n,w,v,S,V,H,at),n.renderBufferDirect(S,null,V,H,w,at),w.onAfterShadow(n,w,v,S,V,H,at)}}}else if(K.visible){let ft=M(w,K,I,N);w.onBeforeShadow(n,w,v,S,V,ft,null),n.renderBufferDirect(S,null,V,ft,w,null),w.onAfterShadow(n,w,v,S,V,ft,null)}}let O=w.children;for(let V=0,K=O.length;V<K;V++)_(O[V],v,S,I,P,N)}function b(w){w.target.removeEventListener("dispose",b);for(let S in l){let I=l[S],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function $2(n,t){function e(){let D=!1,G=new sn,pt=null,z=new sn(0,0,0,0);return{setMask:function(rt){pt!==rt&&!D&&(n.colorMask(rt,rt,rt,rt),pt=rt)},setLocked:function(rt){D=rt},setClear:function(rt,kt,te,At,ee){ee===!0&&(rt*=At,kt*=At,te*=At),G.set(rt,kt,te,At),z.equals(G)===!1&&(n.clearColor(rt,kt,te,At),z.copy(G))},reset:function(){D=!1,pt=null,z.set(-1,0,0,0)}}}function i(){let D=!1,G=!1,pt=null,z=null,rt=null;return{setReversed:function(kt){if(G!==kt){let te=t.get("EXT_clip_control");kt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),G=kt;let At=rt;rt=null,this.setClear(At)}},getReversed:function(){return G},setTest:function(kt){kt?yt(n.DEPTH_TEST):A(n.DEPTH_TEST)},setMask:function(kt){pt!==kt&&!D&&(n.depthMask(kt),pt=kt)},setFunc:function(kt){if(G&&(kt=jf[kt]),z!==kt){switch(kt){case ac:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case uc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}z=kt}},setLocked:function(kt){D=kt},setClear:function(kt){rt!==kt&&(rt=kt,G&&(kt=1-kt),n.clearDepth(kt))},reset:function(){D=!1,pt=null,z=null,rt=null,G=!1}}}function s(){let D=!1,G=null,pt=null,z=null,rt=null,kt=null,te=null,At=null,ee=null;return{setTest:function(Xt){D||(Xt?yt(n.STENCIL_TEST):A(n.STENCIL_TEST))},setMask:function(Xt){G!==Xt&&!D&&(n.stencilMask(Xt),G=Xt)},setFunc:function(Xt,Ft,ne){(pt!==Xt||z!==Ft||rt!==ne)&&(n.stencilFunc(Xt,Ft,ne),pt=Xt,z=Ft,rt=ne)},setOp:function(Xt,Ft,ne){(kt!==Xt||te!==Ft||At!==ne)&&(n.stencilOp(Xt,Ft,ne),kt=Xt,te=Ft,At=ne)},setLocked:function(Xt){D=Xt},setClear:function(Xt){ee!==Xt&&(n.clearStencil(Xt),ee=Xt)},reset:function(){D=!1,G=null,pt=null,z=null,rt=null,kt=null,te=null,At=null,ee=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,S=new Ht(0,0,0),I=0,P=!1,N=null,B=null,O=null,V=null,K=null,ft=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,ot=0,at=n.getParameter(n.VERSION);at.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(at)[1]),U=ot>=1):at.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),U=ot>=2);let gt=null,H={},k=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),L=new sn().fromArray(k),et=new sn().fromArray(tt);function Q(D,G,pt,z){let rt=new Uint8Array(4),kt=n.createTexture();n.bindTexture(D,kt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<pt;te++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,z,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(G+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return kt}let mt={};mt[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Qr),le(!1),$t(Ah),yt(n.CULL_FACE),Wt(br);function yt(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function A(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function ht(D,G){return D===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===G&&h[n.READ_FRAMEBUFFER]===G?!1:(n.bindFramebuffer(n.FRAMEBUFFER,G),h[n.DRAW_FRAMEBUFFER]=G,h[n.READ_FRAMEBUFFER]=G,!0):h[D]===G?!1:(n.bindFramebuffer(D,G),h[D]=G,!0)}function $(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),h[D]||null}function W(D,G){let pt=p,z=!1;if(D){pt=d.get(G),pt===void 0&&(pt=[],d.set(G,pt));let rt=D.textures;if(pt.length!==rt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,te=rt.length;kt<te;kt++)pt[kt]=n.COLOR_ATTACHMENT0+kt;pt.length=rt.length,z=!0}}else pt[0]!==n.BACK&&(pt[0]=n.BACK,z=!0);z&&n.drawBuffers(pt)}function J(D){return x!==D?(n.useProgram(D),x=D,!0):!1}let dt={[Di]:n.FUNC_ADD,[yf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};dt[Mf]=n.MIN,dt[bf]=n.MAX;let Bt={[ar]:n.ZERO,[vs]:n.ONE,[wf]:n.SRC_COLOR,[Rh]:n.SRC_ALPHA,[Rf]:n.SRC_ALPHA_SATURATE,[Ef]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[Sf]:n.ONE_MINUS_SRC_COLOR,[eo]:n.ONE_MINUS_SRC_ALPHA,[Cf]:n.ONE_MINUS_DST_COLOR,[Af]:n.ONE_MINUS_DST_ALPHA,[If]:n.CONSTANT_COLOR,[Pf]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[kf]:n.ONE_MINUS_CONSTANT_ALPHA};function Wt(D,G,pt,z,rt,kt,te,At,ee,Xt){if(D===br){m===!0&&(A(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),D!==rr){if(D!==g||Xt!==P){if((y!==Di||b!==Di)&&(n.blendEquation(n.FUNC_ADD),y=Di,b=Di),Xt)switch(D){case sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFunc(n.ONE,n.ONE);break;case Eh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pe("WebGLState: Invalid blending: ",D);break}else switch(D){case sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eh:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",D);break}M=null,_=null,w=null,v=null,S.set(0,0,0),I=0,g=D,P=Xt}return}rt=rt||G,kt=kt||pt,te=te||z,(G!==y||rt!==b)&&(n.blendEquationSeparate(dt[G],dt[rt]),y=G,b=rt),(pt!==M||z!==_||kt!==w||te!==v)&&(n.blendFuncSeparate(Bt[pt],Bt[z],Bt[kt],Bt[te]),M=pt,_=z,w=kt,v=te),(At.equals(S)===!1||ee!==I)&&(n.blendColor(At.r,At.g,At.b,ee),S.copy(At),I=ee),g=D,P=!1}function re(D,G){D.side===Ke?A(n.CULL_FACE):yt(n.CULL_FACE);let pt=D.side===li;G&&(pt=!pt),le(pt),D.blending===sr&&D.transparent===!1?Wt(br):Wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let z=D.stencilWrite;o.setTest(z),z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Nt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):A(n.SAMPLE_ALPHA_TO_COVERAGE)}function le(D){N!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),N=D)}function $t(D){D!==gf?(yt(n.CULL_FACE),D!==B&&(D===Ah?n.cullFace(n.BACK):D===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):A(n.CULL_FACE),B=D}function j(D){D!==O&&(U&&n.lineWidth(D),O=D)}function Nt(D,G,pt){D?(yt(n.POLYGON_OFFSET_FILL),(V!==G||K!==pt)&&(V=G,K=pt,a.getReversed()&&(G=-G,pt=-pt),n.polygonOffset(G,pt))):A(n.POLYGON_OFFSET_FILL)}function Lt(D){D?yt(n.SCISSOR_TEST):A(n.SCISSOR_TEST)}function wt(D){D===void 0&&(D=n.TEXTURE0+ft-1),gt!==D&&(n.activeTexture(D),gt=D)}function R(D,G,pt){pt===void 0&&(gt===null?pt=n.TEXTURE0+ft-1:pt=gt);let z=H[pt];z===void 0&&(z={type:void 0,texture:void 0},H[pt]=z),(z.type!==D||z.texture!==G)&&(gt!==pt&&(n.activeTexture(pt),gt=pt),n.bindTexture(D,G||mt[D]),z.type=D,z.texture=G)}function ut(){let D=H[gt];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function it(){try{n.compressedTexImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function It(){try{n.compressedTexImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Et(){try{n.texSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function fe(){try{n.texSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Vt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function C(){try{n.texStorage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Y(){try{n.texImage2D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Dt(){try{n.texImage3D(...arguments)}catch(D){Pe("WebGLState:",D)}}function Pt(D){return u[D]!==void 0?u[D]:n.getParameter(D)}function Yt(D,G){u[D]!==G&&(n.pixelStorei(D,G),u[D]=G)}function Qt(D){L.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),L.copy(D))}function Ct(D){et.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),et.copy(D))}function F(D,G){let pt=l.get(G);pt===void 0&&(pt=new WeakMap,l.set(G,pt));let z=pt.get(D);z===void 0&&(z=n.getUniformBlockIndex(G,D.name),n.uniformBlockBinding(G,z,z),pt.set(D,z))}function lt(D,G,pt){let rt=l.get(G).get(D);c[rt]!==pt&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,pt),c[rt]=pt)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},gt=null,H={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,S=new Ht(0,0,0),I=0,P=!1,N=null,B=null,O=null,V=null,K=null,L.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:A,bindFramebuffer:ht,getBoundFramebuffer:$,drawBuffers:W,useProgram:J,setBlending:Wt,setMaterial:re,setFlipSided:le,setCullFace:$t,setLineWidth:j,setPolygonOffset:Nt,setScissorTest:Lt,activeTexture:wt,bindTexture:R,unbindTexture:ut,compressedTexImage2D:it,compressedTexImage3D:It,texImage2D:Y,texImage3D:Dt,pixelStorei:Yt,getParameter:Pt,updateUBOMapping:F,uniformBlockBinding:lt,texStorage2D:C,texStorage3D:T,texSubImage2D:Et,texSubImage3D:fe,compressedTexSubImage2D:zt,compressedTexSubImage3D:Vt,scissor:Qt,viewport:Ct,reset:Tt}}function J2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return m?new OffscreenCanvas(C,T):Ba("canvas")}function y(C,T,Y){let Dt=1,Pt=Vt(C);if((Pt.width>Y||Pt.height>Y)&&(Dt=Y/Math.max(Pt.width,Pt.height)),Dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Yt=Math.floor(Dt*Pt.width),Qt=Math.floor(Dt*Pt.height);h===void 0&&(h=g(Yt,Qt));let Ct=T?g(Yt,Qt):h;return Ct.width=Yt,Ct.height=Qt,Ct.getContext("2d").drawImage(C,0,0,Yt,Qt),ke("WebGLRenderer: Texture has been resized from ("+Pt.width+"x"+Pt.height+") to ("+Yt+"x"+Qt+")."),Ct}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+Pt.width+"x"+Pt.height+")."),C;return C}function M(C){return C.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function _(C){n.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,T,Y,Dt,Pt,Yt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Qt;Dt&&(Qt=t.get("EXT_texture_norm16"),Qt||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=T;if(T===n.RED&&(Y===n.FLOAT&&(Ct=n.R32F),Y===n.HALF_FLOAT&&(Ct=n.R16F),Y===n.UNSIGNED_BYTE&&(Ct=n.R8),Y===n.UNSIGNED_SHORT&&Qt&&(Ct=Qt.R16_EXT),Y===n.SHORT&&Qt&&(Ct=Qt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Ct=n.R8UI),Y===n.UNSIGNED_SHORT&&(Ct=n.R16UI),Y===n.UNSIGNED_INT&&(Ct=n.R32UI),Y===n.BYTE&&(Ct=n.R8I),Y===n.SHORT&&(Ct=n.R16I),Y===n.INT&&(Ct=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(Ct=n.RG32F),Y===n.HALF_FLOAT&&(Ct=n.RG16F),Y===n.UNSIGNED_BYTE&&(Ct=n.RG8),Y===n.UNSIGNED_SHORT&&Qt&&(Ct=Qt.RG16_EXT),Y===n.SHORT&&Qt&&(Ct=Qt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Ct=n.RG8UI),Y===n.UNSIGNED_SHORT&&(Ct=n.RG16UI),Y===n.UNSIGNED_INT&&(Ct=n.RG32UI),Y===n.BYTE&&(Ct=n.RG8I),Y===n.SHORT&&(Ct=n.RG16I),Y===n.INT&&(Ct=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Ct=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(Ct=n.RGB16UI),Y===n.UNSIGNED_INT&&(Ct=n.RGB32UI),Y===n.BYTE&&(Ct=n.RGB8I),Y===n.SHORT&&(Ct=n.RGB16I),Y===n.INT&&(Ct=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(Ct=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(Ct=n.RGBA16UI),Y===n.UNSIGNED_INT&&(Ct=n.RGBA32UI),Y===n.BYTE&&(Ct=n.RGBA8I),Y===n.SHORT&&(Ct=n.RGBA16I),Y===n.INT&&(Ct=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&Qt&&(Ct=Qt.RGB16_EXT),Y===n.SHORT&&Qt&&(Ct=Qt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(Ct=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=n.R11F_G11F_B10F)),T===n.RGBA){let F=Yt?za:Ye.getTransfer(Pt);Y===n.FLOAT&&(Ct=n.RGBA32F),Y===n.HALF_FLOAT&&(Ct=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(Ct=F===on?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Qt&&(Ct=Qt.RGBA16_EXT),Y===n.SHORT&&Qt&&(Ct=Qt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(Ct=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(Ct=n.RGB5_A1)}return(Ct===n.R16F||Ct===n.R32F||Ct===n.RG16F||Ct===n.RG32F||Ct===n.RGBA16F||Ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function v(C,T){let Y;return C?T===null||T===ts||T===wr?Y=n.DEPTH24_STENCIL8:T===Ui?Y=n.DEPTH32F_STENCIL8:T===la&&(Y=n.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===wr?Y=n.DEPTH_COMPONENT24:T===Ui?Y=n.DEPTH_COMPONENT32F:T===la&&(Y=n.DEPTH_COMPONENT16),Y}function S(C,T){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rn&&C.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);i.get(C).__ref=T,p.add(T),x.register(C,T,T)}function P(C){let T=i.get(C).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function N(C){O(C.target)}function B(C){V(C.target)}function O(C){C.removeEventListener("dispose",N),P(C),ft(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&u.delete(C)}function V(C){C.removeEventListener("dispose",B),P(C),ot(C)}function K(){for(let C of p){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):O(T))}p.clear(),u.clear()}function ft(C){let T=i.get(C);if(T.__webglInit===void 0)return;let Y=C.source,Dt=d.get(Y);if(Dt){let Pt=Dt[T.__cacheKey];Pt.usedTimes--,Pt.usedTimes===0&&U(C),Object.keys(Dt).length===0&&d.delete(Y)}i.remove(C)}function U(C){let T=i.get(C);n.deleteTexture(T.__webglTexture);let Y=C.source,Dt=d.get(Y);delete Dt[T.__cacheKey],a.memory.textures--}function ot(C){let T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&O(Y),C.isWebGLCubeRenderTarget)for(let Pt=0;Pt<6;Pt++){if(Array.isArray(T.__webglFramebuffer[Pt]))for(let Yt=0;Yt<T.__webglFramebuffer[Pt].length;Yt++)n.deleteFramebuffer(T.__webglFramebuffer[Pt][Yt]);else n.deleteFramebuffer(T.__webglFramebuffer[Pt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Pt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Pt=0;Pt<T.__webglFramebuffer.length;Pt++)n.deleteFramebuffer(T.__webglFramebuffer[Pt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Pt=0;Pt<T.__webglColorRenderbuffer.length;Pt++)T.__webglColorRenderbuffer[Pt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Pt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Dt=C.textures;for(let Pt=0,Yt=Dt.length;Pt<Yt;Pt++){let Qt=i.get(Dt[Pt]);Qt.__webglTexture&&(n.deleteTexture(Qt.__webglTexture),a.memory.textures--),i.remove(Dt[Pt])}i.remove(C)}let at=0;function gt(){at=0}function H(){return at}function k(C){at=C}function tt(){let C=at;return C>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,C}function L(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function et(C,T){let Y=i.get(C);if(C.isVideoTexture&&fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let Dt=C.image;if(Dt===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(Y,C,T);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function Q(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Wt(Y,C,T);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function mt(C,T){let Y=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Wt(Y,C,T);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function yt(C,T){let Y=i.get(C);if(C.version>0&&Y.__version!==C.version){re(Y,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let A={[hs]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[dc]:n.MIRRORED_REPEAT},ht={[Rn]:n.NEAREST,[Uc]:n.NEAREST_MIPMAP_NEAREST,[Fh]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Nf]:n.LINEAR_MIPMAP_NEAREST,[Un]:n.LINEAR_MIPMAP_LINEAR},$={[Bf]:n.NEVER,[qh]:n.ALWAYS,[Gf]:n.LESS,[Wh]:n.LEQUAL,[Vf]:n.EQUAL,[Xh]:n.GEQUAL,[Hf]:n.GREATER,[Wf]:n.NOTEQUAL};function W(C,T){let Y=T.magFilter,Dt=T.minFilter;if(T.type===Ui&&T.format!==us&&T.format!==_s&&t.has("OES_texture_float_linear")===!1&&((Y!==Rn||Dt!==Rn&&Dt!==Uc)&&ls("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Rn,Dt=Dt!==Rn&&Dt!==vn&&T.mipmaps.length>0?Uc:Rn),n.texParameteri(C,n.TEXTURE_WRAP_S,A[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,A[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,A[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ht[Y]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ht[Dt]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==Fh&&T.minFilter!==Un||T.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Pt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Pt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function J(C,T){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),I(T));let Dt=T.source,Pt=d.get(Dt);Pt===void 0&&(Pt={},d.set(Dt,Pt));let Yt=L(T);if(Yt!==C.__cacheKey){Pt[Yt]===void 0&&(Pt[Yt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),Pt[Yt].usedTimes++;let Qt=Pt[C.__cacheKey];Qt!==void 0&&(Pt[C.__cacheKey].usedTimes--,Qt.usedTimes===0&&U(T)),C.__cacheKey=Yt,C.__webglTexture=Pt[Yt].texture}return Y}function dt(C,T,Y){return Math.floor(Math.floor(C/Y)/T)}function Bt(C,T,Y,Dt){let Yt=C.updateRanges;if(Yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,Dt,T.data);else{Yt.sort((Tt,D)=>Tt.start-D.start);let Qt=0;for(let Tt=1;Tt<Yt.length;Tt++){let D=Yt[Qt],G=Yt[Tt],pt=D.start+D.count,z=dt(G.start,T.width,4),rt=dt(D.start,T.width,4);G.start<=pt+1&&z===rt&&dt(G.start+G.count-1,T.width,4)===z?D.count=Math.max(D.count,G.start+G.count-D.start):(++Qt,Yt[Qt]=G)}Yt.length=Qt+1;let Ct=e.getParameter(n.UNPACK_ROW_LENGTH),F=e.getParameter(n.UNPACK_SKIP_PIXELS),lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Tt=0,D=Yt.length;Tt<D;Tt++){let G=Yt[Tt],pt=Math.floor(G.start/4),z=Math.ceil(G.count/4),rt=pt%T.width,kt=Math.floor(pt/T.width),te=z,At=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,rt,kt,te,At,Y,Dt,T.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,F),e.pixelStorei(n.UNPACK_SKIP_ROWS,lt)}}function Wt(C,T,Y){let Dt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Dt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Dt=n.TEXTURE_3D);let Pt=J(C,T),Yt=T.source;e.bindTexture(Dt,C.__webglTexture,n.TEXTURE0+Y);let Qt=i.get(Yt);if(Yt.version!==Qt.__version||Pt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let At=Ye.getPrimaries(Ye.workingColorSpace),ee=T.colorSpace===ai?null:Ye.getPrimaries(T.colorSpace),Xt=T.colorSpace===ai||At===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let F=y(T.image,!1,s.maxTextureSize);F=zt(T,F);let lt=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type),D=w(T.internalFormat,lt,Tt,T.normalized,T.colorSpace,T.isVideoTexture);W(Dt,T);let G,pt=T.mipmaps,z=T.isVideoTexture!==!0,rt=Qt.__version===void 0||Pt===!0,kt=Yt.dataReady,te=S(T,F);if(T.isDepthTexture)D=v(T.format===_s,T.type),rt&&(z?e.texStorage2D(n.TEXTURE_2D,1,D,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,D,F.width,F.height,0,lt,Tt,null));else if(T.isDataTexture)if(pt.length>0){z&&rt&&e.texStorage2D(n.TEXTURE_2D,te,D,pt[0].width,pt[0].height);for(let At=0,ee=pt.length;At<ee;At++)G=pt[At],z?kt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,G.width,G.height,lt,Tt,G.data):e.texImage2D(n.TEXTURE_2D,At,D,G.width,G.height,0,lt,Tt,G.data);T.generateMipmaps=!1}else z?(rt&&e.texStorage2D(n.TEXTURE_2D,te,D,F.width,F.height),kt&&Bt(T,F,lt,Tt)):e.texImage2D(n.TEXTURE_2D,0,D,F.width,F.height,0,lt,Tt,F.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,D,pt[0].width,pt[0].height,F.depth);for(let At=0,ee=pt.length;At<ee;At++)if(G=pt[At],T.format!==ri)if(lt!==null)if(z){if(kt)if(T.layerUpdates.size>0){let Xt=Qh(G.width,G.height,T.format,T.type);for(let Ft of T.layerUpdates){let ne=G.data.subarray(Ft*Xt/G.data.BYTES_PER_ELEMENT,(Ft+1)*Xt/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,Ft,G.width,G.height,1,lt,ne)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,G.width,G.height,F.depth,lt,G.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,At,D,G.width,G.height,F.depth,0,G.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,At,0,0,0,G.width,G.height,F.depth,lt,Tt,G.data):e.texImage3D(n.TEXTURE_2D_ARRAY,At,D,G.width,G.height,F.depth,0,lt,Tt,G.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{z&&rt&&e.texStorage2D(n.TEXTURE_2D,te,D,pt[0].width,pt[0].height);for(let At=0,ee=pt.length;At<ee;At++)G=pt[At],T.format!==ri?lt!==null?z?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,At,0,0,G.width,G.height,lt,G.data):e.compressedTexImage2D(n.TEXTURE_2D,At,D,G.width,G.height,0,G.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?kt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,G.width,G.height,lt,Tt,G.data):e.texImage2D(n.TEXTURE_2D,At,D,G.width,G.height,0,lt,Tt,G.data)}else if(T.isDataArrayTexture)if(z){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,te,D,F.width,F.height,F.depth),kt)if(T.layerUpdates.size>0){let At=Qh(F.width,F.height,T.format,T.type);for(let ee of T.layerUpdates){let Xt=F.data.subarray(ee*At/F.data.BYTES_PER_ELEMENT,(ee+1)*At/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,F.width,F.height,1,lt,Tt,Xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,lt,Tt,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,F.width,F.height,F.depth,0,lt,Tt,F.data);else if(T.isData3DTexture)z?(rt&&e.texStorage3D(n.TEXTURE_3D,te,D,F.width,F.height,F.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,lt,Tt,F.data)):e.texImage3D(n.TEXTURE_3D,0,D,F.width,F.height,F.depth,0,lt,Tt,F.data);else if(T.isFramebufferTexture){if(rt)if(z)e.texStorage2D(n.TEXTURE_2D,te,D,F.width,F.height);else{let At=F.width,ee=F.height;for(let Xt=0;Xt<te;Xt++)e.texImage2D(n.TEXTURE_2D,Xt,D,At,ee,0,lt,Tt,null),At>>=1,ee>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let At=n.canvas;if(At.getAttribute("content")!=="drawable"&&At.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==At){At.appendChild(F),u.add(T),At.onpaint=ne=>{let Ee=ne.changedElements;for(let Ot of u)Ee.includes(Ot.image)&&(Ot.needsUpdate=!0)},At.requestPaint();return}let ee;try{ee=At.getElementImageDefaultSize(F)}catch(ne){if(ne.name!=="InvalidStateError")throw ne;At.requestPaint();return}let Xt=Math.ceil(ee.width),Ft=Math.ceil(ee.height);if(Xt===0||Ft===0)return;(rt||C.__width!==Xt||C.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Xt,C.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:Xt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pt.length>0){if(z&&rt){let At=Vt(pt[0]);e.texStorage2D(n.TEXTURE_2D,te,D,At.width,At.height)}for(let At=0,ee=pt.length;At<ee;At++)G=pt[At],z?kt&&e.texSubImage2D(n.TEXTURE_2D,At,0,0,lt,Tt,G):e.texImage2D(n.TEXTURE_2D,At,D,lt,Tt,G);T.generateMipmaps=!1}else if(z){if(rt){let At=Vt(F);e.texStorage2D(n.TEXTURE_2D,te,D,At.width,At.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,Tt,F)}else e.texImage2D(n.TEXTURE_2D,0,D,lt,Tt,F);M(T)&&T.mipmapsAutoUpdate===!0&&_(Dt),Qt.__version=Yt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function re(C,T,Y){if(T.image.length!==6)return;let Dt=J(C,T),Pt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Y);let Yt=i.get(Pt);if(Pt.version!==Yt.__version||Dt===!0){e.activeTexture(n.TEXTURE0+Y);let Qt=Ye.getPrimaries(Ye.workingColorSpace),Ct=T.colorSpace===ai?null:Ye.getPrimaries(T.colorSpace),F=T.colorSpace===ai||Qt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let lt=T.isCompressedTexture||T.image[0].isCompressedTexture,Tt=T.image[0]&&T.image[0].isDataTexture,D=[];for(let Ft=0;Ft<6;Ft++)!lt&&!Tt?D[Ft]=y(T.image[Ft],!0,s.maxCubemapSize):D[Ft]=Tt?T.image[Ft].image:T.image[Ft],D[Ft]=zt(T,D[Ft]);let G=D[0],pt=r.convert(T.format,T.colorSpace),z=r.convert(T.type),rt=w(T.internalFormat,pt,z,T.normalized,T.colorSpace),kt=T.isVideoTexture!==!0,te=Yt.__version===void 0||Dt===!0,At=Pt.dataReady,ee=S(T,G);W(n.TEXTURE_CUBE_MAP,T);let Xt;if(T.isDepthTexture){if(rt=v(T.format===_s,T.type),te)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,rt,G.width,G.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,rt,G.width,G.height,0,pt,z,null)}else if(lt){kt&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,rt,G.width,G.height);for(let Ft=0;Ft<6;Ft++){Xt=D[Ft].mipmaps;for(let ne=0;ne<Xt.length;ne++){let Ee=Xt[ne];T.format!==ri?pt!==null?kt?At&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne,0,0,Ee.width,Ee.height,pt,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne,rt,Ee.width,Ee.height,0,Ee.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne,0,0,Ee.width,Ee.height,pt,z,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne,rt,Ee.width,Ee.height,0,pt,z,Ee.data)}}}else{if(Xt=T.mipmaps,kt&&te){Xt.length>0&&ee++;let Ft=Vt(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,rt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Tt){kt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,D[Ft].width,D[Ft].height,pt,z,D[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,rt,D[Ft].width,D[Ft].height,0,pt,z,D[Ft].data);for(let ne=0;ne<Xt.length;ne++){let Ot=Xt[ne].image[Ft].image;kt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne+1,0,0,Ot.width,Ot.height,pt,z,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne+1,rt,Ot.width,Ot.height,0,pt,z,Ot.data)}}else{kt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,pt,z,D[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,rt,pt,z,D[Ft]);for(let ne=0;ne<Xt.length;ne++){let Ee=Xt[ne];kt?At&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne+1,0,0,pt,z,Ee.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,ne+1,rt,pt,z,Ee.image[Ft])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Yt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function le(C,T,Y,Dt,Pt,Yt){let Qt=r.convert(Y.format,Y.colorSpace),Ct=r.convert(Y.type),F=w(Y.internalFormat,Qt,Ct,Y.normalized,Y.colorSpace),lt=i.get(T),Tt=i.get(Y);if(Tt.__renderTarget=T,!lt.__hasExternalTextures){let D=Math.max(1,T.width>>Yt),G=Math.max(1,T.height>>Yt);Pt===n.TEXTURE_3D||Pt===n.TEXTURE_2D_ARRAY?e.texImage3D(Pt,Yt,F,D,G,T.depth,0,Qt,Ct,null):e.texImage2D(Pt,Yt,F,D,G,0,Qt,Ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Et(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,Pt,Tt.__webglTexture,0,It(T)):(Pt===n.TEXTURE_2D||Pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Dt,Pt,Tt.__webglTexture,Yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(C,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){let Dt=T.depthTexture,Pt=Dt&&Dt.isDepthTexture?Dt.type:null,Yt=v(T.stencilBuffer,Pt),Qt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Et(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(T),Yt,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(T),Yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Qt,n.RENDERBUFFER,C)}else{let Dt=T.textures;for(let Pt=0;Pt<Dt.length;Pt++){let Yt=Dt[Pt],Qt=r.convert(Yt.format,Yt.colorSpace),Ct=r.convert(Yt.type),F=w(Yt.internalFormat,Qt,Ct,Yt.normalized,Yt.colorSpace);Et(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It(T),F,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,It(T),F,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,F,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(C,T,Y){let Dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Pt=i.get(T.depthTexture);Pt.__renderTarget=T;let Yt=Dt?T.depthTexture.image[0]:T.depthTexture.image;(!Pt.__webglTexture||Yt.width!==T.width||Yt.height!==T.height)&&(Yt.width=T.width,Yt.height=T.height,T.depthTexture.needsUpdate=!0),Dt?yt(T.depthTexture,0):et(T.depthTexture,0);let Qt=Pt.__webglTexture,Ct=It(T),F=Dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,lt=T.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===us)Et(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,F,Qt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,lt,F,Qt,0);else if(T.depthTexture.format===_s)Et(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,lt,F,Qt,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,lt,F,Qt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Nt(C){let T=i.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let Dt=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Dt){let Pt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Dt.removeEventListener("dispose",Pt)};Dt.addEventListener("dispose",Pt),T.__depthDisposeCallback=Pt}T.__boundDepthTexture=Dt}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let Dt=0;Dt<6;Dt++)j(T.__webglFramebuffer[Dt],C,Dt);else C.texture.mipmaps.length>0?j(T.__webglFramebuffer[0],C,0):j(T.__webglFramebuffer,C,0);else if(Y){T.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Dt]),T.__webglDepthbuffer[Dt]===void 0)T.__webglDepthbuffer[Dt]=n.createRenderbuffer(),$t(T.__webglDepthbuffer[Dt],C,!1);else{let Pt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=T.__webglDepthbuffer[Dt];n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,Yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),$t(T.__webglDepthbuffer,C,!1);else{let Pt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,Yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(C,T,Y){let Dt=i.get(C);T!==void 0&&le(Dt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Nt(C)}function wt(C){let T=C.texture,Y=i.get(C),Dt=i.get(T);C.addEventListener("dispose",B),I(C);let Pt=C.textures,Yt=C.isWebGLCubeRenderTarget===!0,Qt=Pt.length>1;if(Qt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture()),Dt.__version=T.version,a.memory.textures++),Yt){Y.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps.length>0){Y.__webglFramebuffer[Ct]=[];for(let F=0;F<T.mipmaps.length;F++)Y.__webglFramebuffer[Ct][F]=n.createFramebuffer()}else Y.__webglFramebuffer[Ct]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)Y.__webglFramebuffer[Ct]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Qt)for(let Ct=0,F=Pt.length;Ct<F;Ct++){let lt=i.get(Pt[Ct]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Et(C)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Pt.length;Ct++){let F=Pt[Ct];Y.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ct]);let lt=r.convert(F.format,F.colorSpace),Tt=r.convert(F.type),D=w(F.internalFormat,lt,Tt,F.normalized,F.colorSpace,C.isXRRenderTarget===!0),G=It(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,D,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Y.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Yt){e.bindTexture(n.TEXTURE_CUBE_MAP,Dt.__webglTexture),W(n.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)le(Y.__webglFramebuffer[Ct][F],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,F);else le(Y.__webglFramebuffer[Ct],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);M(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Qt){for(let Ct=0,F=Pt.length;Ct<F;Ct++){let lt=Pt[Ct],Tt=i.get(lt),D=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,Tt.__webglTexture),W(D,lt),le(Y.__webglFramebuffer,C,lt,n.COLOR_ATTACHMENT0+Ct,D,0),M(lt)&&_(D)}e.unbindTexture()}else{let Ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Dt.__webglTexture),W(Ct,T),T.mipmaps.length>0)for(let F=0;F<T.mipmaps.length;F++)le(Y.__webglFramebuffer[F],C,T,n.COLOR_ATTACHMENT0,Ct,F);else le(Y.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,Ct,0);M(T)?_(Ct):T.mipmaps.length>0&&n.texParameteri(Ct,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Nt(C)}function R(C){let T=C.textures;for(let Y=0,Dt=T.length;Y<Dt;Y++){let Pt=T[Y];if(M(Pt)&&Pt.mipmapsAutoUpdate===!0){let Yt=b(C),Qt=i.get(Pt).__webglTexture;e.bindTexture(Yt,Qt),_(Yt),e.unbindTexture()}}}let ut=[];function it(C){if(C.samples>0){if(Et(C)===!1){let T=C.textures,Y=C.width,Dt=C.height,Pt=n.COLOR_BUFFER_BIT,Yt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Qt=i.get(C),Ct=T.length>1;if(Ct)for(let lt=0;lt<T.length;lt++)e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let lt=0;lt<T.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Pt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Pt|=n.STENCIL_BUFFER_BIT)),Ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[lt]);let Tt=i.get(T[lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,Y,Dt,0,0,Y,Dt,Pt,n.NEAREST),c===!0&&(ut.length=0,ut.push(n.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ut.push(Yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let lt=0;lt<T.length;lt++){e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,Qt.__webglColorRenderbuffer[lt]);let Tt=i.get(T[lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Qt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function It(C){return Math.min(s.maxSamples,C.samples)}function Et(C){let T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(C){let T=a.render.frame;f.get(C)!==T&&(f.set(C,T),C.update())}function zt(C,T){let Y=C.colorSpace,Dt=C.format,Pt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Oa&&Y!==ai&&(Ye.getTransfer(Y)===on?(Dt!==ri||Pt!==Ai)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",Y)),T}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=gt,this.getTextureUnits=H,this.setTextureUnits=k,this.setTexture2D=et,this.setTexture2DArray=Q,this.setTexture3D=mt,this.setTextureCube=yt,this.rebindTextures=Lt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Et,this.dispose=K}function Q2(n,t){function e(i,s=ai){let r,a=Ye.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===Fc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Bh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Oh)return n.BYTE;if(i===zh)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===Nc)return n.INT;if(i===ts)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===Vh)return n.ALPHA;if(i===Hh)return n.RGB;if(i===ri)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===ha)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===cr)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===ro||i===ao||i===oo||i===co)if(a===on)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Hc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qc||i===Yc||i===Kc||i===jc||i===Zc||i===lo||i===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qc||i===Yc)return a===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return r.COMPRESSED_R11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return r.COMPRESSED_RG11_EAC;if(i===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jc||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===cl||i===ll||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===ho||i===xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new si({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends fs{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,u=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new lu,g={},y=e.getContextAttributes(),M=null,_=null,b=[],w=[],v=new Le,S=null,I=null,P=new Cn;P.viewport=new sn;let N=new Cn;N.viewport=new sn;let B=[P,N],O=new kc,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let et=b[L];return et===void 0&&(et=new sa,b[L]=et),et.getTargetRaySpace()},this.getControllerGrip=function(L){let et=b[L];return et===void 0&&(et=new sa,b[L]=et),et.getGripSpace()},this.getHand=function(L){let et=b[L];return et===void 0&&(et=new sa,b[L]=et),et.getHandSpace()};function ft(L){let et=w.indexOf(L.inputSource);if(et===-1)return;let Q=b[et];Q!==void 0&&(Q.update(L.inputSource,L.frame,l||a),Q.dispatchEvent({type:L.type,data:L.inputSource}))}function U(){s.removeEventListener("select",ft),s.removeEventListener("selectstart",ft),s.removeEventListener("selectend",ft),s.removeEventListener("squeeze",ft),s.removeEventListener("squeezestart",ft),s.removeEventListener("squeezeend",ft),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",ot);for(let L=0;L<b.length;L++){let et=w[L];et!==null&&(w[L]=null,b[L].disconnect(et))}V=null,K=null,m.reset();for(let L in g)delete g[L];if(t.setRenderTarget(M),d=null,h=null,u=null,s=null,_=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let L=I.camera;L.fov=I.fov,L.zoom=I.zoom,L.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){o=L,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",ft),s.addEventListener("selectstart",ft),s.addEventListener("selectend",ft),s.addEventListener("squeeze",ft),s.addEventListener("squeezestart",ft),s.addEventListener("squeezeend",ft),s.addEventListener("end",U),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,mt=null,yt=null;y.depth&&(yt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=y.stencil?_s:us,mt=y.stencil?wr:ts);let A={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(A),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new _i(h.textureWidth,h.textureHeight,{format:ri,type:Ai,depthTexture:new Ds(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new _i(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(L){for(let et=0;et<L.removed.length;et++){let Q=L.removed[et],mt=w.indexOf(Q);mt>=0&&(w[mt]=null,b[mt].disconnect(Q))}for(let et=0;et<L.added.length;et++){let Q=L.added[et],mt=w.indexOf(Q);if(mt===-1){for(let A=0;A<b.length;A++)if(A>=w.length){w.push(Q),mt=A;break}else if(w[A]===null){w[A]=Q,mt=A;break}if(mt===-1)break}let yt=b[mt];yt&&yt.connect(Q)}}function at(L,et){et===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(et.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let et=L.near,Q=L.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),O.near=N.near=P.near=et,O.far=N.far=P.far=Q,(V!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,K=O.far),O.layers.mask=L.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let mt=L.parent,yt=O.cameras;at(O,mt);for(let A=0;A<yt.length;A++)at(yt[A],mt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&L.isPerspectiveCamera&&(I={camera:L,fov:L.fov,zoom:L.zoom}),gt(L,O,mt)};function gt(L,et,Q){Q===null?L.matrix.copy(et.matrixWorld):(L.matrix.copy(Q.matrixWorld),L.matrix.invert(),L.matrix.multiply(et.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(et.projectionMatrix),L.projectionMatrixInverse.copy(et.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=mc*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(L){c=L,h!==null&&(h.fixedFoveation=L),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=L)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(L){return g[L]};let H=null;function k(L,et){if(f=et.getViewerPose(l||a),p=et,f!==null){let Q=f.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;Q.length!==O.cameras.length&&(O.cameras.length=0,mt=!0);for(let $=0;$<Q.length;$++){let W=Q[$],J=null;if(d!==null)J=d.getViewport(W);else{let Bt=u.getViewSubImage(h,W);J=Bt.viewport,$===0&&(t.setRenderTargetTextures(_,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(_))}let dt=B[$];dt===void 0&&(dt=new Cn,dt.layers.enable($),dt.viewport=new sn,B[$]=dt),dt.matrix.fromArray(W.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(W.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(J.x,J.y,J.width,J.height),$===0&&(O.matrix.copy(dt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),mt===!0&&O.cameras.push(dt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let $=u.getDepthInformation(Q[0]);$&&$.isValid&&$.texture&&m.init($,s.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let $=0;$<Q.length;$++){let W=Q[$].camera;if(W){let J=g[W];J||(J=new Ya,g[W]=J);let dt=u.getCameraImage(W);J.sourceTexture=dt}}}}for(let Q=0;Q<b.length;Q++){let mt=w[Q],yt=b[Q];mt!==null&&yt!==void 0&&yt.update(mt,et,l||a)}H&&H(L,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let tt=new Md;tt.setAnimationLoop(k),this.setAnimationLoop=function(L){H=L},this.dispose=function(){}}},nx=new Ne,Pd=new De;Pd.set(-1,0,0,0,1,0,0,0,1);function ix(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Zh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===li&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===li&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===li&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function sx(n,t,e,i){let s={},r={};function a(y,M){let _=M.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,M){let _=s[y.id];_===void 0&&(p(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let M=n.createBuffer(),_=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,v=_.length;w<v;w++){let S=_[w];if(Array.isArray(S))for(let I=0,P=S.length;I<P;I++)f(S[I],w,I,b);else f(S,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,M,_,b){if(h(y,M,_,b)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let P=v[I],N=x(P,!0);u(P,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function h(y,M,_,b){let w=y.value,v=M+"_"+_;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);let S=b[v],I=!1;for(let P=0;P<w.length;P++)d(w[P],S,P)===!0&&(I=!0);return I}return d(w,b,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let b=M[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,b=16;for(let v=0,S=M.length;v<S;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let P=0,N=I.length;P<N;P++){let B=I[P],O=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(M[v])||Array.isArray(B.value),K=_;for(let U=0,ot=O.length;U<ot;U++){let at=O[U],gt=x(at,V),H=_%b,k=H%gt.boundary,tt=H+k;_+=k,tt!==0&&b-tt<gt.storage&&(_+=b-tt),U===0&&(K=_),_+=gt.storage}let ft=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ft((_-K)/Float32Array.BYTES_PER_ELEMENT),B.__offset=K}}let w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function ax(){return Ms===null&&(Ms=new Qi(rx,16,16,cr,hi),Ms.name="DFG_LUT",Ms.minFilter=vn,Ms.magFilter=vn,Ms.wrapS=cs,Ms.wrapT=cs,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var wl=class{constructor(t={}){let{canvas:e=qf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Gc,Bc,zc]),g=new Set([Ai,ts,la,wr,Fc,Oc]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,B=null,O=null,V=null,K=null;this._outputColorSpace=ni;let ft=0,U=0,ot=null,at=-1,gt=null,H=new sn,k=new sn,tt=null,L=new Ht(0),et=0,Q=e.width,mt=e.height,yt=1,A=null,ht=null,$=new sn(0,0,Q,mt),W=new sn(0,0,Q,mt),J=!1,dt=new ms,Bt=new yc,Wt=!1,re=!1,le=new Ne,$t=new nt,j=new sn,Nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function wt(){return ot===null?yt:1}let R=i;function ut(E,Z){return e.getContext(E,Z)}let it,It,Et,fe,zt,Vt,C,T,Y,Dt,Pt,Yt,Qt,Ct,F,lt,Tt,D,G,pt,z,rt,kt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",Xt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),R===null){let Z="webgl2";if(R=ut(Z,E),R===null)throw ut(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(E){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Pe("WebGLRenderer: "+E.message),E}function te(){it=new xg(R),it.init(),z=new Q2(R,it),It=new ag(R,it,t,z),Et=new $2(R,it),It.reversedDepthBuffer&&h&&Et.buffers.depth.setReversed(!0),O=R.createFramebuffer(),V=R.createFramebuffer(),K=R.createFramebuffer(),fe=new _g(R),zt=new F2,Vt=new J2(R,it,Et,zt,It,z,fe),C=new gg(P),T=new y0(R),rt=new sg(R,T),Y=new vg(R,T,fe,rt),Dt=new bg(R,Y,T,rt,fe),D=new Mg(R,It,Vt),F=new og(zt),Pt=new N2(P,C,it,It,rt,F),Yt=new ix(P,zt),Qt=new z2,Ct=new X2(it),Tt=new ig(P,C,Et,Dt,p,c),lt=new Z2(P,Dt,It),kt=new sx(R,fe,It,Et),G=new rg(R,it,fe),pt=new yg(R,it,fe),fe.programs=Pt.programs,P.capabilities=It,P.extensions=it,P.properties=zt,P.renderLists=Qt,P.shadowMap=lt,P.state=Et,P.info=fe}x!==Ai&&(I=new Sg(x,e.width,e.height,o,s,r));let At=new hu(P,R);this.xr=At,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(E){E===void 0||E===yt||(yt=E,this.setSize(Q,mt,!1))},this.getSize=function(E){return E.set(Q,mt)},this.setSize=function(E,Z,St=!0){if(At.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=E,mt=Z,e.width=Math.floor(E*yt),e.height=Math.floor(Z*yt),St===!0&&(e.style.width=E+"px",e.style.height=Z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.getDrawingBufferSize=function(E){return E.set(Q*yt,mt*yt).floor()},this.setDrawingBufferSize=function(E,Z,St){Q=E,mt=Z,yt=St,e.width=Math.floor(E*St),e.height=Math.floor(Z*St),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,Z)},this.setEffects=function(E){if(x===Ai){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Z=0;Z<E.length;Z++)if(E[Z].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy($)},this.setViewport=function(E,Z,St,xt){E.isVector4?$.set(E.x,E.y,E.z,E.w):$.set(E,Z,St,xt),Et.viewport(H.copy($).multiplyScalar(wt()).round())},this.getScissor=function(E){return E.copy(W)},this.setScissor=function(E,Z,St,xt){E.isVector4?W.set(E.x,E.y,E.z,E.w):W.set(E,Z,St,xt),Et.scissor(k.copy(W).multiplyScalar(wt()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(E){Et.setScissorTest(J=E)},this.setOpaqueSort=function(E){A=E},this.setTransparentSort=function(E){ht=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(E=!0,Z=!0,St=!0){let xt=0;if(E){let Mt=!1;if(ot!==null){let ae=ot.texture.format;Mt=m.has(ae)}if(Mt){let ae=ot.texture.type,ye=g.has(ae),oe=Tt.getClearColor(),he=Tt.getClearAlpha(),Te=oe.r,Ie=oe.g,Oe=oe.b;ye?(y[0]=Te,y[1]=Ie,y[2]=Oe,y[3]=he,R.clearBufferuiv(R.COLOR,0,y)):(M[0]=Te,M[1]=Ie,M[2]=Oe,M[3]=he,R.clearBufferiv(R.COLOR,0,M))}else xt|=R.COLOR_BUFFER_BIT}Z&&(xt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),St&&(xt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),xt!==0&&R.clear(xt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",Xt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),I!==null&&I.dispose(),Tt.dispose(),Qt.dispose(),Ct.dispose(),Vt.dispose(),zt.dispose(),C.dispose(),Dt.dispose(),Y.dispose(),rt.dispose(),kt.dispose(),Pt.dispose(),At.dispose(),At.removeEventListener("sessionstart",de),At.removeEventListener("sessionend",Jt),Qe.stop()};function ee(E){E.preventDefault(),Kh("WebGLRenderer: Context Lost."),N=!0}function Xt(){Kh("WebGLRenderer: Context Restored."),N=!1;let E=fe.autoReset,Z=lt.enabled,St=lt.autoUpdate,xt=lt.needsUpdate,Mt=lt.type;te(),fe.autoReset=E,lt.enabled=Z,lt.autoUpdate=St,lt.needsUpdate=xt,lt.type=Mt}function Ft(E){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let Z=E.target;Z.removeEventListener("dispose",ne),Ee(Z)}function Ee(E){Ot(E),zt.remove(E)}function Ot(E){let Z=zt.get(E).programs;Z!==void 0&&(Z.forEach(function(St){Pt.releaseProgram(St)}),(E.isShaderMaterial||E.isNodeMaterial)&&Pt.releaseShaderCache(E))}this.renderBufferDirect=function(E,Z,St,xt,Mt,ae){Z===null&&(Z=Nt);let ye=Mt.isMesh&&Mt.matrixWorld.determinantAffine()<0,oe=ci(E,Z,St,xt,Mt);Et.setMaterial(xt,ye);let he=St.index,Te=1;if(xt.wireframe===!0){if(he=Y.getWireframeAttribute(St),he===void 0)return;Te=2}let Ie=St.drawRange,Oe=St.attributes.position,we=Ie.start*Te,ze=(Ie.start+Ie.count)*Te;ae!==null&&(we=Math.max(we,ae.start*Te),ze=Math.min(ze,(ae.start+ae.count)*Te)),he!==null?(we=Math.max(we,0),ze=Math.min(ze,he.count)):Oe!=null&&(we=Math.max(we,0),ze=Math.min(ze,Oe.count));let Sn=ze-we;if(Sn<0||Sn===1/0)return;rt.setup(Mt,xt,oe,St,he);let dn,cn=G;if(he!==null&&(dn=T.get(he),cn=pt,cn.setIndex(dn)),Mt.isMesh)xt.wireframe===!0?(Et.setLineWidth(xt.wireframeLinewidth*wt()),cn.setMode(R.LINES)):cn.setMode(R.TRIANGLES);else if(Mt.isLine){let ti=xt.linewidth;ti===void 0&&(ti=1),Et.setLineWidth(ti*wt()),Mt.isLineSegments?cn.setMode(R.LINES):Mt.isLineLoop?cn.setMode(R.LINE_LOOP):cn.setMode(R.LINE_STRIP)}else Mt.isPoints?cn.setMode(R.POINTS):Mt.isSprite&&cn.setMode(R.TRIANGLES);if(Mt.isBatchedMesh)if(it.get("WEBGL_multi_draw"))cn.renderMultiDraw(Mt._multiDrawStarts,Mt._multiDrawCounts,Mt._multiDrawCount);else{let ti=Mt._multiDrawStarts,Me=Mt._multiDrawCounts,Yn=Mt._multiDrawCount,tn=he?T.get(he).bytesPerElement:1,rs=zt.get(xt).currentProgram.getUniforms();for(let Kn=0;Kn<Yn;Kn++)rs.setValue(R,"_gl_DrawID",Kn),cn.render(ti[Kn]/tn,Me[Kn])}else if(Mt.isInstancedMesh)cn.renderInstances(we,Sn,Mt.count);else if(St.isInstancedBufferGeometry){let ti=St._maxInstanceCount!==void 0?St._maxInstanceCount:1/0,Me=Math.min(St.instanceCount,ti);cn.renderInstances(we,Sn,Me)}else cn.render(we,Sn)};function se(E,Z,St,xt){B!==null&&E.isNodeMaterial&&B.setObject(xt,E),Wt===!0&&F.setState(E,St,!1),E.transparent===!0&&E.side===Ke&&E.forceSinglePass===!1?(E.side=li,E.needsUpdate=!0,xn(E,Z,xt),E.side=ir,E.needsUpdate=!0,xn(E,Z,xt),E.side=Ke):xn(E,Z,xt)}this.compile=function(E,Z,St=null){St===null&&(St=E),B!==null&&B.renderStart(E,Z,St),w=Ct.get(St),w.init(Z),S.push(w),St.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Z.layers)&&(w.pushLight(Mt),Mt.castShadow&&w.pushShadow(Mt))}),E!==St&&E.traverseVisible(function(Mt){Mt.isLight&&Mt.layers.test(Z.layers)&&(w.pushLight(Mt),Mt.castShadow&&w.pushShadow(Mt))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),re=this.localClippingEnabled,Wt=F.init(this.clippingPlanes,re),Wt===!0&&F.setGlobalState(this.clippingPlanes,Z),B!==null&&lt.render(w.state.shadowsArray,St,Z);let xt=new Set;return E.traverse(function(Mt){if(!(Mt.isMesh||Mt.isPoints||Mt.isLine||Mt.isSprite))return;let ae=Mt.material;if(ae)if(Array.isArray(ae))for(let ye=0;ye<ae.length;ye++){let oe=ae[ye];se(oe,St,Z,Mt),xt.add(oe)}else se(ae,St,Z,Mt),xt.add(ae)}),w=S.pop(),B!==null&&B.renderEnd(),xt},this.compileAsync=function(E,Z,St=null){let xt=this.compile(E,Z,St);return new Promise(Mt=>{function ae(){if(xt.forEach(function(ye){let he=zt.get(ye).currentProgram;(he===void 0||he.isReady())&&xt.delete(ye)}),xt.size===0){Mt(E);return}setTimeout(ae,10)}it.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ie=null;function _e(E){ie&&ie(E)}function de(){Qe.stop()}function Jt(){Qe.start()}let Qe=new Md;Qe.setAnimationLoop(_e),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(E){ie=E,At.setAnimationLoop(E),E===null?Qe.stop():Qe.start()},At.addEventListener("sessionstart",de),At.addEventListener("sessionend",Jt),this.render=function(E,Z){if(Z!==void 0&&Z.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(E,Z);let St=At.enabled===!0&&At.isPresenting===!0,xt=I!==null&&(ot===null||St)&&I.begin(P,ot);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(Z),Z=At.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,Z,ot),w=Ct.get(E,S.length),w.init(Z),w.state.textureUnits=Vt.getTextureUnits(),S.push(w),le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?Bt.setFromArrayCamera(Z):dt.setFromProjectionMatrix(le,zi,Z.reversedDepth),re=this.localClippingEnabled,Wt=F.init(this.clippingPlanes,re),b=Qt.get(E,v.length),b.init(),v.push(b),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let ye=P.xr.getDepthSensingMesh();ye!==null&&fn(ye,Z,-1/0,P.sortObjects)}fn(E,Z,0,P.sortObjects),b.finish(),B!==null&&B.updateLights(w.state.lightsArray),P.sortObjects===!0&&b.sort(A,ht),Lt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Lt&&Tt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&F.beginShadows();let Mt=w.state.shadowsArray;if(lt.render(Mt,E,Z),Wt===!0&&F.endShadows(),(xt&&I.hasRenderPass())===!1){let ye=b.opaque,oe=b.transmissive;if(w.setupLights(),Z.isArrayCamera){let he=Z.cameras;if(oe.length>0)for(let Te=0,Ie=he.length;Te<Ie;Te++){let Oe=he[Te];Wn(ye,oe,E,Oe)}Lt&&Tt.render(E);for(let Te=0,Ie=he.length;Te<Ie;Te++){let Oe=he[Te];Ut(b,E,Oe,Oe.viewport)}}else oe.length>0&&Wn(ye,oe,E,Z),Lt&&Tt.render(E),Ut(b,E,Z)}ot!==null&&U===0&&(Vt.updateMultisampleRenderTarget(ot),Vt.updateRenderTargetMipmap(ot)),xt&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,Z),rt.resetDefaultState(),at=-1,gt=null,S.pop(),S.length>0?(w=S[S.length-1],Vt.setTextureUnits(w.state.textureUnits),Wt===!0&&F.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,B!==null&&B.renderEnd()};function fn(E,Z,St,xt){if(E.visible===!1)return;if(E.layers.test(Z.layers)){if(E.isGroup)St=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let ye=Z.isArrayCamera?Bt:dt;if(!E.frustumCulled||E.intersectsFrustum(ye)){xt&&j.setFromMatrixPosition(E.matrixWorld).applyMatrix4(le);let oe=Dt.update(E),he=E.material;he.visible&&b.push(E,oe,he,St,j.z,null,Z)}}else if(E.isMesh||E.isLine||E.isPoints){let ye=Z.isArrayCamera?Bt:dt;if(!E.frustumCulled||E.intersectsFrustum(ye)){let oe=Dt.update(E),he=E.material;if(xt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),j.copy(E.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),j.copy(oe.boundingSphere.center)),j.applyMatrix4(E.matrixWorld).applyMatrix4(le)),Array.isArray(he)){let Te=oe.groups;for(let Ie=0,Oe=Te.length;Ie<Oe;Ie++){let we=Te[Ie],ze=he[we.materialIndex];ze&&ze.visible&&b.push(E,oe,ze,St,j.z,we,Z)}}else he.visible&&b.push(E,oe,he,St,j.z,null,Z)}}}let ae=E.children;for(let ye=0,oe=ae.length;ye<oe;ye++)fn(ae[ye],Z,St,xt)}function Ut(E,Z,St,xt){let{opaque:Mt,transmissive:ae,transparent:ye}=E;w.setupLightsView(St),Wt===!0&&F.setGlobalState(P.clippingPlanes,St),xt&&Et.viewport(H.copy(xt)),Mt.length>0&&Ti(Mt,Z,St),ae.length>0&&Ti(ae,Z,St),ye.length>0&&Ti(ye,Z,St),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Wn(E,Z,St,xt){if((St.isScene===!0?St.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[xt.id]===void 0){let we=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[xt.id]=new _i(1,1,{generateMipmaps:!0,type:we?hi:Ai,minFilter:Un,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let ae=w.state.transmissionRenderTarget[xt.id],ye=xt.viewport||H;ae.setSize(ye.z*P.transmissionResolutionScale,ye.w*P.transmissionResolutionScale);let oe=P.getRenderTarget(),he=P.getActiveCubeFace(),Te=P.getActiveMipmapLevel();P.setRenderTarget(ae),P.getClearColor(L),et=P.getClearAlpha(),et<1&&P.setClearColor(16777215,.5),P.clear(),Lt&&Tt.render(St);let Ie=P.toneMapping;P.toneMapping=ys;let Oe=xt.viewport;if(xt.viewport!==void 0&&(xt.viewport=void 0),w.setupLightsView(xt),Wt===!0&&F.setGlobalState(P.clippingPlanes,xt),Ti(E,St,xt),Vt.updateMultisampleRenderTarget(ae),Vt.updateRenderTargetMipmap(ae),it.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ze=0,Sn=Z.length;ze<Sn;ze++){let dn=Z[ze],{object:cn,geometry:ti,material:Me,group:Yn}=dn;if(Me.side===Ke&&cn.layers.test(xt.layers)){let tn=Me.side;Me.side=li,Me.needsUpdate=!0,Xn(cn,St,xt,ti,Me,Yn),Me.side=tn,Me.needsUpdate=!0,we=!0}}we===!0&&(Vt.updateMultisampleRenderTarget(ae),Vt.updateRenderTargetMipmap(ae))}P.setRenderTarget(oe,he,Te),P.setClearColor(L,et),Oe!==void 0&&(xt.viewport=Oe),P.toneMapping=Ie}function Ti(E,Z,St){let xt=Z.isScene===!0?Z.overrideMaterial:null;for(let Mt=0,ae=E.length;Mt<ae;Mt++){let ye=E[Mt],{object:oe,geometry:he,group:Te}=ye,Ie=ye.material;Ie.allowOverride===!0&&xt!==null&&(Ie=xt),oe.layers.test(St.layers)&&Xn(oe,Z,St,he,Ie,Te)}}function Xn(E,Z,St,xt,Mt,ae){B!==null&&Mt.isNodeMaterial&&B.setObject(E,Mt),E.onBeforeRender(P,Z,St,xt,Mt,ae),E.modelViewMatrix.multiplyMatrices(St.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Mt.onBeforeRender(P,Z,St,xt,E,ae),Mt.transparent===!0&&Mt.side===Ke&&Mt.forceSinglePass===!1?(Mt.side=li,Mt.needsUpdate=!0,P.renderBufferDirect(St,Z,xt,Mt,E,ae),Mt.side=ir,Mt.needsUpdate=!0,P.renderBufferDirect(St,Z,xt,Mt,E,ae),Mt.side=Ke):P.renderBufferDirect(St,Z,xt,Mt,E,ae),E.onAfterRender(P,Z,St,xt,Mt,ae)}function Ve(E){let Z=0;for(let St of E)St.texture!==null&&Z++;return Z}function xn(E,Z,St){Z.isScene!==!0&&(Z=Nt);let xt=zt.get(E),Mt=w.state.lights,ae=w.state.shadowsArray,ye=Mt.state.version,oe=Pt.getParameters(E,Mt.state,ae,Z,St,w.state.lightProbeGridArray),he=Pt.getProgramCacheKey(oe),Te=xt.programs;xt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Z.environment:null,xt.fog=Z.fog;let Ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;xt.envMap=C.get(E.envMap||xt.environment,Ie),xt.envMapRotation=xt.environment!==null&&E.envMap===null?Z.environmentRotation:E.envMapRotation,Te===void 0&&(E.addEventListener("dispose",ne),Te=new Map,xt.programs=Te,xt.programVariants=new Map);let Oe=Te.get(he);if(Oe!==void 0){if(xt.currentProgram===Oe&&xt.lightsStateVersion===ye)return qn(E,oe),Oe}else oe.uniforms=Pt.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,St,oe),E.onBeforeCompile(oe,P),Oe=Pt.acquireProgram(oe,he),Te.set(he,Oe),xt.uniforms=oe.uniforms;let we=xt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=F.uniform),qn(E,oe),xt.needsLights=yi(E),xt.lightsStateVersion=ye,xt.needsLights&&(we.ambientLightColor.value=Mt.state.ambient,we.sunLights.value=Mt.state.sun,we.sunLightShadows.value=Mt.state.sunShadow,we.directionalLights.value=Mt.state.directional,we.directionalLightShadows.value=Mt.state.directionalShadow,we.spotLights.value=Mt.state.spot,we.spotLightShadows.value=Mt.state.spotShadow,we.rectAreaLights.value=Mt.state.rectArea,we.ltc_1.value=Mt.state.rectAreaLTC1,we.ltc_2.value=Mt.state.rectAreaLTC2,we.pointLights.value=Mt.state.point,we.pointLightShadows.value=Mt.state.pointShadow,we.hemisphereLights.value=Mt.state.hemi,we.sunShadowMatrix.value=Mt.state.sunShadowMatrix,we.sunShadowCascade.value=Mt.state.sunShadowCascade,we.directionalShadowMatrix.value=Mt.state.directionalShadowMatrix,we.spotLightMatrix.value=Mt.state.spotLightMatrix,we.spotLightMap.value=Mt.state.spotLightMap,we.pointShadowMatrix.value=Mt.state.pointShadowMatrix),xt.numLightProbeGrids=Ve(w.state.lightProbeGridArray),xt.currentProgram=Oe,xt.uniformsList=null,Oe}function Qn(E,Z,St,xt,Mt){let ae=zt.get(E),ye=ae.currentProgram.id+","+xt+","+Mt,oe=ae.programVariants.get(ye);return oe===void 0?(oe=xn(E,Z,St),ae.programVariants.set(ye,oe)):(ae.currentProgram=oe,ae.uniformsList=null,ae.outputColorSpace=xt,ae.toneMapping=Mt),oe}function On(E){if(E.uniformsList===null){let Z=E.currentProgram.getUniforms();E.uniformsList=fa.seqWithValue(Z.seq,E.uniforms)}return E.uniformsList}function qn(E,Z){let St=zt.get(E);St.outputColorSpace=Z.outputColorSpace,St.batching=Z.batching,St.batchingColor=Z.batchingColor,St.instancing=Z.instancing,St.instancingColor=Z.instancingColor,St.instancingMorph=Z.instancingMorph,St.skinning=Z.skinning,St.morphTargets=Z.morphTargets,St.morphNormals=Z.morphNormals,St.morphColors=Z.morphColors,St.morphTargetsCount=Z.morphTargetsCount,St.numClippingPlanes=Z.numClippingPlanes,St.numIntersection=Z.numClipIntersection,St.vertexAlphas=Z.vertexAlphas,St.vertexTangents=Z.vertexTangents,St.toneMapping=Z.toneMapping}function ci(E,Z,St,xt,Mt){Z.isScene!==!0&&(Z=Nt),Vt.resetTextureUnits();let ae=Z.fog,ye=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial?Z.environment:null,oe=ot===null?P.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ye.workingColorSpace,he=xt.isMeshStandardMaterial||xt.isMeshLambertMaterial&&!xt.envMap||xt.isMeshPhongMaterial&&!xt.envMap,Te=C.get(xt.envMap||ye,he),Ie=xt.vertexColors===!0&&!!St.attributes.color&&St.attributes.color.itemSize===4,Oe=!!St.attributes.tangent&&(!!xt.normalMap||xt.anisotropy>0),we=!!St.morphAttributes.position,ze=!!St.morphAttributes.normal,Sn=!!St.morphAttributes.color,dn=ys;xt.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(dn=P.toneMapping);let cn=St.morphAttributes.position||St.morphAttributes.normal||St.morphAttributes.color,ti=cn!==void 0?cn.length:0,Me=zt.get(xt),Yn=w.state.lights;if(Wt===!0&&(re===!0||E!==gt)){let Rt=E===gt&&xt.id===at;F.setState(xt,E,Rt)}let tn=!1,rs=!1;xt.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Yn.state.version||Mt.isBatchedMesh&&Me.batching===!1||!Mt.isBatchedMesh&&Me.batching===!0||Mt.isBatchedMesh&&Me.batchingColor===!0&&Mt._colorsTexture===null||Mt.isBatchedMesh&&Me.batchingColor===!1&&Mt._colorsTexture!==null||Mt.isInstancedMesh&&Me.instancing===!1||!Mt.isInstancedMesh&&Me.instancing===!0||Mt.isSkinnedMesh&&Me.skinning===!1||!Mt.isSkinnedMesh&&Me.skinning===!0||Mt.isInstancedMesh&&Me.instancingColor===!0&&Mt.instanceColor===null||Mt.isInstancedMesh&&Me.instancingColor===!1&&Mt.instanceColor!==null||Mt.isInstancedMesh&&Me.instancingMorph===!0&&Mt.morphTexture===null||Mt.isInstancedMesh&&Me.instancingMorph===!1&&Mt.morphTexture!==null||Me.envMap!==Te||xt.fog===!0&&Me.fog!==ae||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==F.numPlanes||Me.numIntersection!==F.numIntersection)||Me.vertexAlphas!==Ie||Me.vertexTangents!==Oe||Me.morphTargets!==we||Me.morphNormals!==ze||Me.morphColors!==Sn||Me.morphTargetsCount!==ti||Me.numLightProbeGrids!==Ve(w.state.lightProbeGridArray)?tn=!0:(Me.outputColorSpace!==oe||Me.toneMapping!==dn)&&(rs=!0):(tn=!0,Me.__version=xt.version);let Kn=Me.currentProgram;(tn===!0||rs===!0)&&(Kn=rs===!0?Qn(xt,Z,Mt,oe,dn):xn(xt,Z,Mt),B&&xt.isNodeMaterial&&B.onUpdateProgram(xt,Kn,Me));let q=!1,st=!1,bt=!1,ct=Kn.getUniforms(),vt=Me.uniforms;if(Et.useProgram(Kn.program)&&(q=!0,st=!0,bt=!0),xt.id!==at&&(at=xt.id,st=!0),q||gt!==E){Et.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue(R,"projectionMatrix",E.projectionMatrix),ct.setValue(R,"viewMatrix",E.matrixWorldInverse);let Gt=ct.map.cameraPosition;Gt!==void 0&&Gt.setValue(R,$t.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&ct.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(xt.isMeshPhongMaterial||xt.isMeshToonMaterial||xt.isMeshLambertMaterial||xt.isMeshBasicMaterial||xt.isMeshStandardMaterial||xt.isShaderMaterial)&&ct.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),gt!==E&&(gt=E,st=!0,bt=!0)}if(Me.needsLights&&(Yn.state.sunShadowMap.length>0&&ct.setValue(R,"sunShadowMap",Yn.state.sunShadowMap,Vt),Yn.state.directionalShadowMap.length>0&&ct.setValue(R,"directionalShadowMap",Yn.state.directionalShadowMap,Vt),Yn.state.spotShadowMap.length>0&&ct.setValue(R,"spotShadowMap",Yn.state.spotShadowMap,Vt),Yn.state.pointShadowMap.length>0&&ct.setValue(R,"pointShadowMap",Yn.state.pointShadowMap,Vt)),Mt.isSkinnedMesh){ct.setOptional(R,Mt,"bindMatrix"),ct.setOptional(R,Mt,"bindMatrixInverse");let Rt=Mt.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),ct.setValue(R,"boneTexture",Rt.boneTexture,Vt))}Mt.isBatchedMesh&&(ct.setOptional(R,Mt,"batchingTexture"),ct.setValue(R,"batchingTexture",Mt._matricesTexture,Vt),ct.setOptional(R,Mt,"batchingIdTexture"),ct.setValue(R,"batchingIdTexture",Mt._indirectTexture,Vt),ct.setOptional(R,Mt,"batchingColorTexture"),Mt._colorsTexture!==null&&ct.setValue(R,"batchingColorTexture",Mt._colorsTexture,Vt));let _t=St.morphAttributes;if((_t.position!==void 0||_t.normal!==void 0||_t.color!==void 0)&&D.update(Mt,St,Kn),(st||Me.receiveShadow!==Mt.receiveShadow)&&(Me.receiveShadow=Mt.receiveShadow,ct.setValue(R,"receiveShadow",Mt.receiveShadow)),(xt.isMeshStandardMaterial||xt.isMeshLambertMaterial||xt.isMeshPhongMaterial)&&xt.envMap===null&&Z.environment!==null&&(vt.envMapIntensity.value=Z.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=ax()),st){if(ct.setValue(R,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&Ra(vt,bt),ae&&xt.fog===!0&&Yt.refreshFogUniforms(vt,ae),Yt.refreshMaterialUniforms(vt,xt,yt,mt,w.state.transmissionRenderTarget[E.id]),Me.needsLights&&Me.numLightProbeGrids>0){let Rt=_,Gt=0;for(let jt of w.state.lightProbeGridArray)jt.texture!==null&&(Rt.textures[Gt]=jt.texture,Rt.min[Gt]=jt.boundingBox.min,Rt.max[Gt]=jt.boundingBox.max,Rt.resolution[Gt]=jt.resolution,Rt.intensity[Gt]=jt.intensity,Gt++);for(let jt in Rt)Rt[jt].length=Gt;vt.probesSH.value=Rt.textures,vt.probesMin.value=Rt.min,vt.probesMax.value=Rt.max,vt.probesResolution.value=Rt.resolution,vt.probesIntensity.value=Rt.intensity}fa.upload(R,On(Me),vt,Vt)}if(xt.isShaderMaterial&&xt.uniformsNeedUpdate===!0&&(fa.upload(R,On(Me),vt,Vt),xt.uniformsNeedUpdate=!1),xt.isSpriteMaterial&&ct.setValue(R,"center",Mt.center),ct.setValue(R,"modelViewMatrix",Mt.modelViewMatrix),ct.setValue(R,"normalMatrix",Mt.normalMatrix),ct.setValue(R,"modelMatrix",Mt.matrixWorld),xt.uniformsGroups!==void 0){let Rt=xt.uniformsGroups;for(let Gt=0,jt=Rt.length;Gt<jt;Gt++){let be=Rt[Gt];kt.update(be,Kn),kt.bind(be,Kn)}}return Kn}function Ra(E,Z){E.ambientLightColor.needsUpdate=Z,E.sunLights.needsUpdate=Z,E.sunLightShadows.needsUpdate=Z,E.directionalLights.needsUpdate=Z,E.directionalLightShadows.needsUpdate=Z,E.pointLights.needsUpdate=Z,E.pointLightShadows.needsUpdate=Z,E.spotLights.needsUpdate=Z,E.spotLightShadows.needsUpdate=Z,E.rectAreaLights.needsUpdate=Z,E.hemisphereLights.needsUpdate=Z}function yi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ft},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(E,Z,St){let xt=zt.get(E);xt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,xt.__autoAllocateDepthBuffer===!1&&(xt.__useRenderToTexture=!1),zt.get(E.texture).__webglTexture=Z,zt.get(E.depthTexture).__webglTexture=xt.__autoAllocateDepthBuffer?void 0:St,xt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Z){let St=zt.get(E);St.__webglFramebuffer=Z,St.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(E,Z=0,St=0){ot=E,ft=Z,U=St;let xt=null,Mt=!1,ae=!1;if(E){let oe=zt.get(E);if(oe.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(R.FRAMEBUFFER,oe.__webglFramebuffer),H.copy(E.viewport),k.copy(E.scissor),tt=E.scissorTest,Et.viewport(H),Et.scissor(k),Et.setScissorTest(tt),at=-1;return}else if(oe.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(oe.__hasExternalTextures)Vt.rebindTextures(E,zt.get(E.texture).__webglTexture,zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ie=E.depthTexture;if(oe.__boundDepthTexture!==Ie){if(Ie!==null&&zt.has(Ie)&&(E.width!==Ie.image.width||E.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let he=E.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(ae=!0);let Te=zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Te[Z])?xt=Te[Z][St]:xt=Te[Z],Mt=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?xt=zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Te)?xt=Te[St]:xt=Te,H.copy(E.viewport),k.copy(E.scissor),tt=E.scissorTest}else H.copy($).multiplyScalar(yt).round(),k.copy(W).multiplyScalar(yt).round(),tt=J;if(St!==0&&(xt=O),Et.bindFramebuffer(R.FRAMEBUFFER,xt)&&Et.drawBuffers(E,xt),Et.viewport(H),Et.scissor(k),Et.setScissorTest(tt),Mt){let oe=zt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Z,oe.__webglTexture,St)}else if(ae){let oe=Z;for(let he=0;he<E.textures.length;he++){let Te=zt.get(E.textures[he]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+he,Te.__webglTexture,St,oe)}}else if(E!==null&&St!==0){let oe=zt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,oe.__webglTexture,St)}at=-1};function Ia(E){let Z=zt.get(E);return(Z.__readFormat!==E.format||Z.__readType!==E.type)&&(Z.__readFormat=E.format,Z.__readType=E.type,Z.__formatReadable=It.textureFormatReadable(E.format),Z.__typeReadable=It.textureTypeReadable(E.type)),Z}this.readRenderTargetPixels=function(E,Z,St,xt,Mt,ae,ye,oe=0){if(!(E&&E.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(he=he[ye]),Array.isArray(he)&&(he=he[0]),he){let Te=Et.getBoundFramebuffer(R.READ_FRAMEBUFFER);Et.bindFramebuffer(R.READ_FRAMEBUFFER,he);try{let Ie=E.textures[oe],Oe=Ie.format,we=Ie.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+oe);let ze=Ia(Ie);if(ze.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=E.width-xt&&St>=0&&St<=E.height-Mt&&R.readPixels(Z,St,xt,Mt,z.convert(Oe),z.convert(we),ae)}finally{Et.bindFramebuffer(R.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,Z,St,xt,Mt,ae,ye,oe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(he=he[ye]),Array.isArray(he)&&(he=he[0]),he)if(Z>=0&&Z<=E.width-xt&&St>=0&&St<=E.height-Mt){let Te=Et.getBoundFramebuffer(R.READ_FRAMEBUFFER);Et.bindFramebuffer(R.READ_FRAMEBUFFER,he);let Ie=E.textures[oe],Oe=Ie.format,we=Ie.type;E.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+oe);let ze=Ia(Ie);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Sn=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Sn),R.bufferData(R.PIXEL_PACK_BUFFER,ae.byteLength,R.STREAM_READ),R.readPixels(Z,St,xt,Mt,z.convert(Oe),z.convert(we),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(R.READ_FRAMEBUFFER,Te);let dn=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Kf(R,dn,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Sn),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ae),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Sn),R.deleteSync(dn),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Z=null,St=0){let xt=Math.pow(2,-St),Mt=Math.floor(E.image.width*xt),ae=Math.floor(E.image.height*xt),ye=Z!==null?Z.x:0,oe=Z!==null?Z.y:0;Vt.setTexture2D(E,0),Et.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,St,0,0,ye,oe,Mt,ae),Et.unbindTexture()},this.copyTextureToTexture=function(E,Z,St=null,xt=null,Mt=0,ae=0){let ye,oe,he,Te,Ie,Oe,we,ze,Sn,dn=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(St!==null)ye=St.max.x-St.min.x,oe=St.max.y-St.min.y,he=St.isBox3?St.max.z-St.min.z:1,Te=St.min.x,Ie=St.min.y,Oe=St.isBox3?St.min.z:0;else{let ct=Math.pow(2,-Mt);ye=Math.floor(E.width*ct),oe=Math.floor(E.height*ct),E.isDataArrayTexture?he=dn.depth:E.isData3DTexture?he=Math.floor(dn.depth*ct):he=1,Te=0,Ie=0,Oe=0}xt!==null?(we=xt.x,ze=xt.y,Sn=xt.z):(we=0,ze=0,Sn=0);let cn=z.convert(Z.format),ti=z.convert(Z.type),Me;Z.isData3DTexture?(Vt.setTexture3D(Z,0),Me=R.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Vt.setTexture2DArray(Z,0),Me=R.TEXTURE_2D_ARRAY):(Vt.setTexture2D(Z,0),Me=R.TEXTURE_2D),Et.activeTexture(R.TEXTURE0),Et.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Z.flipY),Et.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Et.pixelStorei(R.UNPACK_ALIGNMENT,Z.unpackAlignment);let Yn=Et.getParameter(R.UNPACK_ROW_LENGTH),tn=Et.getParameter(R.UNPACK_IMAGE_HEIGHT),rs=Et.getParameter(R.UNPACK_SKIP_PIXELS),Kn=Et.getParameter(R.UNPACK_SKIP_ROWS),q=Et.getParameter(R.UNPACK_SKIP_IMAGES);Et.pixelStorei(R.UNPACK_ROW_LENGTH,dn.width),Et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dn.height),Et.pixelStorei(R.UNPACK_SKIP_PIXELS,Te),Et.pixelStorei(R.UNPACK_SKIP_ROWS,Ie),Et.pixelStorei(R.UNPACK_SKIP_IMAGES,Oe);let st=E.isDataArrayTexture||E.isData3DTexture,bt=Z.isDataArrayTexture||Z.isData3DTexture;if(E.isDepthTexture){let ct=zt.get(E),vt=zt.get(Z),_t=zt.get(ct.__renderTarget),Rt=zt.get(vt.__renderTarget);Et.bindFramebuffer(R.READ_FRAMEBUFFER,_t.__webglFramebuffer),Et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Gt=0;Gt<he;Gt++)st&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.get(E).__webglTexture,Mt,Oe+Gt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.get(Z).__webglTexture,ae,Sn+Gt)),R.blitFramebuffer(Te,Ie,Te+ye,Ie+oe,we,ze,we+ye,ze+oe,R.DEPTH_BUFFER_BIT,R.NEAREST);Et.bindFramebuffer(R.READ_FRAMEBUFFER,null),Et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Mt!==0||E.isRenderTargetTexture||zt.has(E)){let ct=zt.get(E),vt=zt.get(Z);Et.bindFramebuffer(R.READ_FRAMEBUFFER,V),Et.bindFramebuffer(R.DRAW_FRAMEBUFFER,K);for(let _t=0;_t<he;_t++)st?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.__webglTexture,Mt,Oe+_t):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ct.__webglTexture,Mt),bt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vt.__webglTexture,ae,Sn+_t):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vt.__webglTexture,ae),Mt!==0?R.blitFramebuffer(Te,Ie,Te+ye,Ie+oe,we,ze,we+ye,ze+oe,R.COLOR_BUFFER_BIT,R.NEAREST):bt?R.copyTexSubImage3D(Me,ae,we,ze,Sn+_t,Te,Ie,ye,oe):R.copyTexSubImage2D(Me,ae,we,ze,Te,Ie,ye,oe);Et.bindFramebuffer(R.READ_FRAMEBUFFER,null),Et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else bt?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Me,ae,we,ze,Sn,ye,oe,he,cn,ti,dn.data):Z.isCompressedArrayTexture?R.compressedTexSubImage3D(Me,ae,we,ze,Sn,dn.width,dn.height,he,cn,dn.data):R.texSubImage3D(Me,ae,we,ze,Sn,ye,oe,he,cn,ti,dn):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ae,we,ze,ye,oe,cn,ti,dn.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ae,we,ze,dn.width,dn.height,cn,dn.data):R.texSubImage2D(R.TEXTURE_2D,ae,we,ze,ye,oe,cn,ti,dn);Et.pixelStorei(R.UNPACK_ROW_LENGTH,Yn),Et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,tn),Et.pixelStorei(R.UNPACK_SKIP_PIXELS,rs),Et.pixelStorei(R.UNPACK_SKIP_ROWS,Kn),Et.pixelStorei(R.UNPACK_SKIP_IMAGES,q),ae===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&R.generateMipmap(Me),Et.unbindTexture()},this.initRenderTarget=function(E){zt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),Et.unbindTexture()},this.resetState=function(){ft=0,U=0,ot=null,Et.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var Ar=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Al=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var je=Object.fromEntries(Ar.map((n,t)=>[n,Ar.indexOf(n)])),ox={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},xo=Ar.map(n=>ox[n]||1),hn=(n,t=1)=>{let e=Al[je[n]].map(i=>i*t);return e.m=je[n],e},uu=new Set([je.ahsap,je.kalas,je.kabuk]),El=new Set([je.turkuaz,je.toprakis]),Ud=new Map,oi=(n,...t)=>t.forEach(e=>Ud.set(e.toLowerCase(),je[n])),cx=n=>{let t={h:0,s:0,l:0},e=new Ht(n),[i,s,r]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?je.ahsap:0},wi=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Ld=new Map,Cl=new Ht,Ze=n=>{if(Array.isArray(n))return n;let t=Ld.get(n);return t||(Cl.set(n),Ld.set(n,t=[Cl.r,Cl.g,Cl.b]),t.m=Ud.get(n.toLowerCase())??(n.length===7?cx(n):0)),t},Rl=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},Fe=(n,t,e)=>{n=Ze(n),t=Ze(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},Hn=(n,t,e)=>new nt(n,t,e),kd=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Dd={},lx=n=>Dd[n]||(Dd[n]=(()=>{let t=new yr(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Ni={};async function Nd(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)Ni[a]=s[a].map(([o,c,l,f,u])=>{let h=new Int16Array(e,r+u,c*3),d=new Int16Array(e,r+u+c*6,c*2),p=new Int8Array(e,r+u+c*10,c*3);return{ly:o,c,p:Float32Array.from(h,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*f),n:Float32Array.from(p,x=>x/127)}})}var Nn=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=Ni[t];if(!l)return;this.push(e,i,s,r,a);let f=this.m.elements,u=new De().getNormalMatrix(this.m).elements,h=1+(this.r()-.5)*.1;for(let d of l){let p=d.ly==="cam",x=p?0:je[d.ly],m=p?Ze("#54381f"):o&&o[d.ly]||hn(d.ly),g=d.ly==="kkiremit"?1:this.kind;if(!(p&&c.cam===0))for(let y=0;y<d.c;y++){let M=y*3,_=d.p[M],b=d.p[M+1],w=d.p[M+2],v=d.n[M],S=d.n[M+1],I=d.n[M+2],P=f[1]*_+f[5]*b+f[9]*w+f[13],N=u[0]*v+u[3]*S+u[6]*I,B=u[1]*v+u[4]*S+u[7]*I,O=u[2]*v+u[5]*S+u[8]*I,V=Math.hypot(N,B,O)||1;B/=V;let K=h*(this.ao&&B<.75?.66+.34*kd(-.1,1.5,P):1);this.p.push(f[0]*_+f[4]*b+f[8]*w+f[12],P,f[2]*_+f[6]*b+f[10]*w+f[14]),this.n.push(N/V,B,O/V),this.c.push(m[0]*K,m[1]*K,m[2]*K),this.a.push(p?1:0,0,g),this.uv.push(d.u[y*2],d.u[y*2+1],x),P>this.top&&(this.top=P)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=wi(t),this.m=new Ne,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=wi(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?je[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new Ne().compose(Hn(t,e,i),new gn().setFromEuler(new Li(a,s,o,"YXZ")),Array.isArray(r)?Hn(...r):Hn(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return Hn(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=Ze(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>Hn(d[0],d[1],d[2]).applyMatrix4(this.m)),f;if(r){let d=new De().getNormalMatrix(this.m);f=[r,a,o].map(p=>Hn(p[0],p[1],p[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),f=[d,d,d]}let u=this.mat??s.m??s[0].m??0,h=xo[u];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],u);else if(this.cy){let[d,p,x,m,g]=this.cy,y=this.sc(),M=[t,e,i].map(w=>Math.atan2(w[0]-d,w[2]-p)),_=Math.atan2(M.reduce((w,v)=>w+Math.sin(v),0),M.reduce((w,v)=>w+Math.cos(v),0)),b=Math.max(1,Math.round(6.2832*x*y/(g?g*y:h)));[t,e,i].forEach((w,v)=>{let S=M[v]-_;S=Math.atan2(Math.sin(S),Math.cos(S)),Math.hypot(w[0]-d,w[2]-p)<1e-4&&(S=0);let I=(_+S)/6.2832*b;Math.abs(f[v].y)>.9&&!g?this.uv.push(l[v].x/h,l[v].z/h,u):this.uv.push(I+this.o[0],g?(w[1]-m)/g:(w[1]-m)*y/h+this.o[1],u)})}else{let d=f[0],p,x;if(this.gr&&uu.has(u)){let g=this.m.elements,y=this.gr,M=Hn(g[0]*y[0]+g[4]*y[1]+g[8]*y[2],g[1]*y[0]+g[5]*y[1]+g[9]*y[2],g[2]*y[0]+g[6]*y[1]+g[10]*y[2]).normalize();x=M.addScaledVector(d,-M.dot(d)),x.length()>.3?(x.normalize(),p=x.clone().cross(d)):p=null}p||(Math.abs(d.y)>.97?(p=Hn(1,0,0),x=Hn(0,0,-1)):(p=Hn(d.z,0,-d.x).normalize(),x=d.clone().cross(p)));let m=this.bd&&El.has(u)&&Math.abs(d.y)<.6;for(let g of l)m?this.uv.push(g.dot(p)/this.bd[1],(g.y-this.bd[0])/this.bd[1],u):this.uv.push(g.dot(p)/h+this.o[0],g.dot(x)/h+this.o[1],u)}for(let d=0;d<3;d++){let p=l[d],x=p.y,m=this.ao&&f[d].y<.75?.6+.4*kd(-.1,1.5,x):1,g=Array.isArray(s[0])?s[d]:s;this.p.push(p.x,p.y,p.z),this.n.push(f[d].x,f[d].y,f[d].z),this.c.push(g[0]*m,g[1]*m,g[2]*m),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=Ze(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),f=this.gr,u=this.o,h=this.bd,d=this.mat??l.m;if(uu.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),El.has(d)){let M=this.m.elements,_=Math.hypot(M[4],M[5],M[6]);this.bd=[Hn(t,e,i).applyMatrix4(this.m).y,r*_]}let p=c.tp??1,x=c.tz??p,m=s/2,g=a/2,y=[[t-m,e,i-g],[t+m,e,i-g],[t+m,e,i+g],[t-m,e,i+g],[t-m*p,e+r,i-g*x],[t+m*p,e+r,i-g*x],[t+m*p,e+r,i+g*x],[t-m*p,e+r,i+g*x]];this.quad(y[3],y[2],y[6],y[7],l),this.quad(y[1],y[0],y[4],y[5],l),this.quad(y[2],y[1],y[5],y[6],l),this.quad(y[0],y[3],y[7],y[4],l),this.quad(y[7],y[6],y[5],y[4],c.top?Ze(c.top):l),c.bot&&this.quad(y[0],y[1],y[2],y[3],l),this.gr=f,this.o=u,this.bd=h,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=Hn(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new Ne().compose(Hn(...t),new gn().setFromUnitVectors(Hn(0,1,0),a.normalize()),Hn(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=Ze(c);let f=this.cy,u=this.o,h=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,El.has(h)?a:0],uu.has(h)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,p=l.rot||0,x=(s-r)/(a||1),m=(g,y,M)=>{let _=g/o*6.2832+p;return[t+Math.sin(_)*y,M,i+Math.cos(_)*y]};for(let g=0;g<o;g++){let y=l.j?this.j(c,l.j):c,M=m(g,s,e),_=m(g+1,s,e),b=m(g+1,r,e+a),w=m(g,r,e+a);if(d){let v=g/o*6.2832+p,S=(g+1)/o*6.2832+p,I=[Math.sin(v),x,Math.cos(v)],P=[Math.sin(S),x,Math.cos(S)];this.tri(M,_,b,y,I,P,P),r&&this.tri(M,b,w,y,I,P,I)}else this.tri(M,_,b,y),r&&this.tri(M,b,w,y);l.cap&&r&&this.tri(m(g,r,e+a),m(g+1,r,e+a),[t,e+a,i],l.top?Ze(l.top):c),l.bot&&this.tri(m(g+1,s,e),m(g,s,e),[t,e,i],c)}this.cy=f,this.o=u}ball(t,e,i,s,r,a={}){let o=lx(a.d??1),c=a.rough??0,l=a.sy??1,f=this.r()*99,u=d=>1+c*(Math.sin(d[0]*3.1+f)*Math.cos(d[1]*2.7+f*1.3)+Math.sin(d[2]*3.7-f));r=Ze(r);let h=a.c2?Ze(a.c2):null;for(let d=0;d<o.length;d+=3){let p=[0,1,2].map(m=>{let g=o[d+m],y=s*u(g);return[t+g[0]*y,e+g[1]*y*l,i+g[2]*y]}),x=h?[0,1,2].map(m=>Fe(r,h,(o[d+m][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(p[0],p[1],p[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(p[0],p[1],p[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,f=0){let u=this.mat,h=this.kind;this.mat=je.yaprak,this.kind=5;for(let d=0;d<o;d++){let p=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,m=Math.sqrt(Math.max(0,1-p*p)),g=[Math.sin(x)*m,p,Math.cos(x)*m],y=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,i+g[2]*s*1.02],M=this.q()*6.283,_=Hn(Math.cos(M),.25,Math.sin(M)).cross(Hn(...g)).normalize(),b=Hn(...g).cross(_),w=.55+this.q()*.5,v=c*(.7+this.q()*.6),S=Fe(r,a,Math.min(1,(p+1)/2+.12)),I=Rl(S,.78),P=[y[0]+(_.x+g[0]*w)*v,y[1]+(_.y+g[1]*w)*v-v*.1,y[2]+(_.z+g[2]*w)*v],N=[y[0]+b.x*v*.5,y[1]+b.y*v*.5,y[2]+b.z*v*.5],B=[y[0]-b.x*v*.5,y[1]-b.y*v*.5,y[2]-b.z*v*.5],O=[f,f,f];this.tri(B,N,P,[I,I,S],g,g,g,O),this.tri(N,B,P,[I,I,S],g,g,g,O)}this.mat=u,this.kind=h}lathe(t,e,i,s,r,a,o={}){a=Ze(a);let c=this.mat??a.m??0,l=this.sc()/xo[c],f=Math.max(...s.map(x=>x[0])),u=Math.max(1,Math.round(6.2832*f*l)),h=0,d=s.map((x,m)=>h+=m?Math.hypot(x[0]-s[m-1][0],x[1]-s[m-1][1])*l:0),p=this.UV;for(let x=0;x<s.length-1;x++){let[m,g]=s[x],[y,M]=s[x+1],_=v=>{let S=s[Math.max(0,v-1)],I=s[Math.min(s.length-1,v+1)],P=Math.hypot(I[0]-S[0],I[1]-S[1])||1;return[(I[1]-S[1])/P,-(I[0]-S[0])/P]},b=_(x),w=_(x+1);for(let v=0;v<r;v++){let S=v/r*6.2832,I=(v+1)/r*6.2832,P=(U,ot,at)=>[t+Math.sin(U)*ot,e+at,i+Math.cos(U)*ot],N=(U,ot)=>[Math.sin(U)*ot[0],ot[1],Math.cos(U)*ot[0]],B=o.rib&&v%2?Rl(a,.93):a,O=v/r*u,V=(v+1)/r*u,K=d[x],ft=d[x+1];this.UV=[[O,K],[V,K],[V,ft]],m&&this.tri(P(S,m,g),P(I,m,g),P(I,y,M),B,N(S,b),N(I,b),N(I,w)),this.UV=[[O,K],[V,ft],[O,ft]],y&&this.tri(P(S,m,g),P(I,y,M),P(S,y,M),B,N(S,b),N(I,w),N(S,w))}}this.UV=p}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let N=(V,K,ft)=>[V[0]+(K[0]-V[0])*ft,V[1]+(K[1]-V[1])*ft,V[2]+(K[2]-V[2])*ft],B=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),O=Math.max(2,Math.round(B/.72));for(let V=0;V<=O;V++)this.beam(N(t,e,V/O),N(s,i,V/O),.13,"#8c6844");for(let V of[.04,.5])this.beam(N(t,s,V),N(e,i,V),.12,"#7a5a3c");return}o=Ze(o);let l=(N,B,O)=>[N[0]+(B[0]-N[0])*O,N[1]+(B[1]-N[1])*O,N[2]+(B[2]-N[2])*O],f=c.sag||0,u=Hn(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(Hn(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),h=(N,B)=>[N[0]+u.x*B,N[1]+u.y*B,N[2]+u.z*B],d=this.mat??o.m??0,p=d===je.saz,x=this.sc(),m=xo[d]/x,g=(c.th||(p?.17:.075))/Math.sqrt(x),y=(N,B)=>{let O=l(l(t,e,N),l(s,i,N),B);return h(O,-f*Math.sin(B*Math.PI))},M=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),_=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),b=Math.max(2,Math.round(M/(m*.25))),w=Math.max(1,Math.round(_/1.1)),v=this.kind,S=Math.floor(this.q()*4)*.25,I=this.q()*5,P=p?.05:.014;this.kind=c.kind??(p?3:1);for(let N=0;N<b;N++){let B=N/b,O=Math.min(1,(N+1.06)/b),V=Array.from({length:w+1},()=>(this.q()-.5)*2*P/M),K=S+N*.25;for(let ft=0;ft<w;ft++){let U=ft/w,ot=(ft+1)/w,at=h(y(U,Math.max(0,B+V[ft])),g),gt=h(y(ot,Math.max(0,B+V[ft+1])),g),H=h(y(ot,O),.005),k=h(y(U,O),.005),tt=I+U*_/m,L=I+ot*_/m;this.quad(at,gt,H,k,o,0,[[tt,K],[L,K],[L,K+.265],[tt,K+.265]]);let et=h(at,-g-.05),Q=h(gt,-g-.05);this.quad(et,Q,gt,at,Rl(o,p?.62:.5),0,[[tt,K-.05],[L,K-.05],[L,K+.02],[tt,K+.02]])}}if(c.ice!==0&&_>1.2){let N=Math.round(_/.42);this.kind=6,this.with(je.duz,()=>{for(let B=0;B<N;B++){if(this.q()<.4)continue;let O=(B+this.q())/N,V=h(y(Math.min(.98,O),0),g*.3),K=(.22+this.q()*.5)/x,ft=.055/x,U=Ze("#cfe6f2"),ot=[0,2.1,4.2].map(gt=>[V[0]+Math.cos(gt)*ft,V[1]-.02,V[2]+Math.sin(gt)*ft]),at=[V[0],V[1]-K,V[2]];for(let gt=0;gt<3;gt++)this.tri(ot[gt],ot[(gt+1)%3],at,U)}})}this.kind=v,this.with(je.ahsap,()=>this.quad(h(s,-.04),h(i,-.04),h(e,-.04),h(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,f=s/2+(c.ex??l),u=r/2+l,h=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(u,a)/.42)),p=e+a,x=c.tw||.42,m=c.lift||0;this.push(t,0,i),this.slope([-f,h,u],[f,h,u],[f,p,0],[-f,p,0],d,x,o,c),this.slope([f,h,-u],[-f,h,-u],[-f,p,0],[f,p,0],d,x,o,c);let g=Ze(c.trim||"#5b3a1e");El.has(g.m)&&(g=Ze("#8a6544"));for(let y of[-1,1])for(let M of[-1,1])this.beam([y*(f+.03),h-.06,M*(u+.03)],[y*(f+.03),p+.08,0],.16,g,{d:.2});if(this.beam([-f-.08,p+.1,0],[f+.08,p+.1,0],.24,g),c.bat){let y=Math.max(2,Math.round(s/2));for(let M=1;M<y;M++)for(let _ of[-1,1])this.beam([-s/2+M*s/y,h+.12,_*(u+.02)],[-s/2+M*s/y,p+.13,0],.13,g,{d:.16})}if(Ze(o).m===je.saz&&c.pole!==0){let y=Math.max(2,Math.round(s/1.3));for(let M=0;M<y;M++){let _=-s/2+(M+.5)*s/y;for(let b of[-1,1])this.beam([_-.1*b,p+.42,-.26*b],[_+.1*b,p-a*.34,b*u*.36+.1*b],.09,g,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=Ze(o),this.push(t,e,i);let l=9,f=(x,m=0)=>{let g=Math.PI*(1-x/l);return[Math.cos(g)*(r/2+m),Math.pow(Math.sin(g),.8)*(a+m)]},u=s/2+.35,h=xo[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let m=0;for(let g=0;g<l;g++){let[y,M]=f(g),[_,b]=f(g+1),w=Math.hypot(_-y,b-M)/h;for(let v=0;v<d;v++){let S=-u+v/d*2*u,I=-u+(v+1)/d*2*u;g<l/2?this.quad([S,M,y],[S,b,_],[I,b,_],[I,M,y].slice(),o,0,[[S/h,m],[S/h,m+w],[I/h,m+w],[I/h,m]]):this.quad([S,M,y],[S,b,_],[I,b,_],[I,M,y],o,0,[[S/h,m+w],[S/h,m],[I/h,m],[I/h,m+w]])}m+=w}this.kind=x}let p=Math.max(2,Math.round(s/1.5));for(let x=0;x<=p;x++){let m=-u+x/p*2*u;for(let g=0;g<l;g++){let y=f(g,.06),M=f(g+1,.06);this.beam([m,y[1],y[0]],[m,M[1],M[0]],x%p?.15:.24,c,{d:.2,e:.03})}}this.beam([-u-.3,a+.16,0],[u+.3,a+.16,0],.22,c),this.beam([u+.25,a+.16,0],[u+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let m=f(x,.07);this.beam([-u,m[1],m[0]],[u,m[1],m[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=Ze(a);let l=f=>{let u=Math.PI*(1-f/9);return[t,e+Math.pow(Math.sin(u),.8)*r,i+Math.cos(u)*s/2]};for(let f=0;f<9;f++){let u=l(f),h=l(f+1);this.tri([t,e,i],h,u,a),this.tri([t,e,i],u,h,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],f=[t,e+r,i];o>0?this.tri(l,c,f,Ze(a)):this.tri(c,l,f,Ze(a))}croof(t,e,i,s,r,a,o,c={}){if(o=Ze(o),this.skel){r*=o.m===je.saz?1.05:1.45;let b=c.n||10,w=c.rot||0,v=Math.max(.05,c.r1||0),S=(I,P)=>[t+Math.sin(I)*(s+(v-s)*P),e+r*P,i+Math.cos(I)*(s+(v-s)*P)];for(let I=0;I<b;I++){let P=I/b*6.2832+w,N=(I+1)/b*6.2832+w;this.beam(S(P,0),S(P,1),.13,"#8c6844");for(let B of[0,.5])this.beam(S(P,B),S(N,B),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,f=l===je.saz,u=this.sc(),h=xo[l]/u;r*=f?1.05:1.45;let d=c.r1||0,p=Math.max(2,Math.round(Math.hypot(s-d,r)/(h*.25))),x=this.kind,m=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,y=f?.16:.07,M=f?.05:.01;this.kind=f?3:1;let _=b=>d+(s-d)*(c.bell?Math.pow(1-b,f?1.25:1.12):1-b);for(let b=0;b<p;b++){let w=b/p,v=Math.min(1,(b+1.05)/p),S=_(w)+y,I=_(v),P=Math.max(1,Math.round(6.2832*(S+I)/2/h*2)/2),N=Array.from({length:m},()=>(this.q()-.5)*2*M),B=b%4*.25,O=this.q();for(let V=0;V<m;V++){let K=V/m*6.2832+g,ft=(V+1)/m*6.2832+g,U=(L,et,Q)=>[t+Math.sin(L)*et,Q,i+Math.cos(L)*et],ot=N[V],at=N[(V+1)%m],gt=U(K,S+ot,e+r*w+y*.5),H=U(ft,S+at,e+r*w+y*.5),k=O+V/m*P,tt=O+(V+1)/m*P;this.quad(gt,H,U(ft,I,e+r*v+.01),U(K,I,e+r*v+.01),o,0,[[k,B],[tt,B],[tt,B+.262],[k,B+.262]]),this.quad(U(K,S-.1,e+r*w-.07),U(ft,S-.1,e+r*w-.07),H,gt,Rl(o,f?.62:.5),0,[[k,B-.05],[tt,B-.05],[tt,B+.02],[k,B+.02]])}}this.kind=x}done(){let t=new Bn;return t.setAttribute("position",new en(this.p,3)),t.setAttribute("normal",new en(this.n,3)),t.setAttribute("color",new en(this.c,3)),t.setAttribute("fx",new en(this.a,3)),t.setAttribute("uvm",new en(this.uv,3)),t.computeBoundingSphere(),t}};var fu=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var du=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var vo={},ga={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Er={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},xa={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Er.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Er.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Er.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Er.kart=[["kar0","kar1"],["#ffffff"]];function Cr(n,t,e,i,s,r,a){let o=[],c=(l,f,u,h,d)=>{for(let p=0;p<f;p++){let x=p*2.4+r()*1.2,m=u*s*Math.sqrt((p+.15)/f),g=t+Math.cos(x)*m,y=i+Math.sin(x)*m,M=s*h*(1-.5*p/f)*(.85+r()*.3);o.push([l,g,(a?a(g,y):e)-M*d,y,M,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var Il=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],pu={};function yo(n,t){let e=n+(t?"c":"");if(pu[e])return pu[e];let i=vo[Il[n][0]].clone();return i.scale(Il[n][1],Il[n][1],Il[n][1]),t&&i.attributes.kat.array.fill(15),pu[e]=i}var _o={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Fd=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,Od=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,zd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",mu=n=>{let t=new ln({color:"#fff",side:Ke,alphaTest:.5,alphaToCoverage:!0,blending:rr,blendEquation:Di,blendSrc:vs,blendDst:ar,blendSrcAlpha:ar,blendDstAlpha:vs});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ga,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Fd).replace("#include <begin_vertex>",Od).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+zd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},gu=mu(),va=mu({value:1}),ya=mu({value:0}),lr=new Us({depthPacking:ua,side:Ke});lr.onBeforeCompile=n=>{Object.assign(n.uniforms,ga),n.vertexShader=n.vertexShader.replace("#include <common>",Fd).replace("#include <begin_vertex>",Od),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+zd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};lr.customProgramCacheKey=()=>"dogad";var hx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),ux=null;function Bd(n,t,e,i=1){return ux||=(async()=>{ga.uT=e.time,ga.uS=e.snow,ga.uN=e.night;let[s,r]=await Promise.all([hx(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(u=>u.arrayBuffer())]);{let u=i?512:256,h=document.createElement("canvas"),d=h.getContext("2d",{willReadFrequently:!0}),p=s.naturalWidth/8,x=new Uint8Array(u*u*4*16);h.width=h.height=u;for(let g=0;g<16;g++){let y=Math.floor(g/4)*p,M=g%4*p;d.drawImage(s,M+4*p,y,p,p,0,0,u,u);let _=d.getImageData(0,0,u,u).data;d.drawImage(s,M,y,p,p,0,0,u,u);let b=d.getImageData(0,0,u,u).data;for(let w=0;w<u*u*4;w+=4)b[w+3]=_[w];x.set(b,g*u*u*4)}let m=new Ji(x,u,u,16);m.format=ri,m.colorSpace=ni,m.wrapS=m.wrapT=hs,m.minFilter=Un,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,ga.tD.value=m}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),f=4+c;for(let u in l){let[h,d]=l[u],p=new Float32Array(h*3),x=new Float32Array(h*3),m=new Float32Array(h),g=new Float32Array(h),y=new Float32Array(h*2);for(let b=0;b<h;b++,f+=16){for(let w=0;w<3;w++)p[b*3+w]=o.getInt16(f+w*2,!0)/16e3,x[b*3+w]=o.getInt8(f+8+w)/127;g[b]=o.getInt16(f+6,!0),m[b]=a[f+11]/255,y[b*2]=o.getInt16(f+12,!0)/2700,y[b*2+1]=o.getInt16(f+14,!0)/2700}let M=new Uint16Array(d);for(let b=0;b<d;b++,f+=2)M[b]=o.getUint16(f,!0);d*2%4&&(f+=2);let _=new Bn;_.setAttribute("position",new pn(p,3)),_.setAttribute("normal",new pn(x,3)),_.setAttribute("uv",new pn(y,2)),_.setAttribute("kat",new pn(g,1)),_.setAttribute("ao",new pn(m,1)),_.setIndex(new pn(M,1)),vo[u]=_}for(let[u,h]of[["buz0","kaya1"],["buz1","sivri1"]])(vo[u]=vo[h].clone()).attributes.kat.array.fill(14)})()}function ws(n,t,e=!0,i=gu){let s={},r=[],a=new Ne,o=new gn,c=new nt(0,1,0),l=new Ht;for(let f of n){let u=Er[f[0]];u&&(s[u[0][Math.floor(t()*u[0].length)]]||=[]).push([f,u[1][Math.floor(t()*u[1].length)]])}for(let f in s){let u=new Vn(vo[f],i,s[f].length);s[f].forEach(([h,d],p)=>{let x=h[4],m=.92+t()*.18;u.setMatrixAt(p,a.compose(new nt(h[1],h[2],h[3]),o.setFromAxisAngle(c,t()*6.283),new nt(x*m,x,x*m))),u.setColorAt(p,l.set(d).multiplyScalar((h[6]??1)*1.15))}),u.customDepthMaterial=lr,u.castShadow=e,u.receiveShadow=!0,u.frustumCulled=!1,u.userData.ortak=1,r.push(u)}return r}oi("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");oi("tas","#949b9f","#7b8287","#949a8e","#7a8073");oi("arduvaz","#5a6a80","#6d747b");oi("padavra","#7d6246","#b9714f","#a9684a","#c07a57");oi("saz","#b0955f","#9c8656","#a78c55");oi("kumtasi","#e0c49c","#dbbd92","#bf7a60");oi("siva","#ddd3b6","#d9cdae");oi("turkuaz","#3f9f9d");oi("toprakis","#c98467");oi("saz","#c2a158","#c4a55c");oi("arduvaz","#3b8a8c");oi("siva","#c98a6c");oi("kumtasi","#a2614a");oi("kaya","#ab6a50","#9c644c","#94604a","#93604a");oi("altin","#d6a748","#b97f4e");oi("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");oi("kabuk","#6e5539");var gi=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Zt=Math.PI;var Rr=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Vi=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,X={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,f=r-s/2,u=[];for(let d=0;d<=l;d++){let p=Zt-d/l*Zt;u.push([Math.cos(p)*s/2,f+Math.sin(p)*s/2*(c.pt||1),0])}let h=n.em;n.em=c.em||0,o=Ze(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,f,0],[-s/2,f,0],o);for(let d=0;d<l;d++)n.tri([0,f,0],u[d+1],u[d],o);if(n.em=h,c.fr){let d=Ze(c.fr),p=c.fw||.1;for(let x=0;x<l;x++)n.beam([u[x][0]*1.08,f+(u[x][1]-f)*1.08,0],[u[x+1][0]*1.08,f+(u[x+1][1]-f)*1.08,0],p,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,f,0],p,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&Ni.Window_Wide_Round1){let f=o/1.2,u=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[f,u,.6])}if(e===0&&Ni.Window_Wide_Flat1){let f=o/1.25,u=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[f,u,.5])}if(e===1)return X.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){X.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let f="#3fae52",u=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,f),n.beam([0,c*.8,.03],[u,c*.55,.03],.04,f),n.beam([0,c*.55,.03],[-u,c*.3,.03],.04,f),n.beam([0,c*.55,.03],[-u,c*.8,.03],.04,f),n.beam([0,c*.3,.03],[u,c*.12,.03],.04,f),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let f of[-1,1])n.box(f*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&Ni.Door_1_Round){let l=o/1.12,f=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,f,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,f,.6]),n.pop();return}if(e===1){X.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),X.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let f=0;f<5;f++){let u=f/5,h=(f+1)/5,d=u*.5,p=h*.5,x=s/2,m=e-u*r,g=e-h*r,y=(_,b,w,v,S=g,I=g)=>{n.quad([t+_,S,i+v],[t+b,I,i+v],[t+b,m,i+v],[t+_,m,i+v],w,[p,p,d,d]),n.quad([t+b,I,i-v-.01],[t+_,S,i-v-.01],[t+_,m,i-v-.01],[t+b,m,i-v-.01],w,[p,p,d,d])},M=f===4;y(-x,0,a,.01,M?g+r*.12:g,M?g-r*.1:g),y(0,x,a,.01,M?g-r*.1:g,M?g+r*.12:g),o&&(y(-x,-x+s*.12,o,.02,M?g+r*.12:g,M?g+r*.07:g),y(x-s*.12,x,o,.02,M?g+r*.07:g,M?g+r*.12:g),(f===1||f===2)&&y(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let f=l/c,u=(l+1)/c,h=x=>r/2*(1-x*.85),d=f*.6,p=u*.6;for(let x of[1,-1]){let m=[f*s,-h(f),x*.008],g=[u*s,-h(u),x*.008],y=[u*s,h(u),x*.008],M=[f*s,h(f),x*.008];x>0?n.quad(m,g,y,M,a,[d,p,p,d]):n.quad(g,m,M,y,a,[p,d,d,p])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=Fe(a,"#3a2413",.45);for(let l of[-1,1]){for(let f of[-1,1])n.box(l*o,0,f*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,Fe(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,f=0;for(;l>0;){for(let u=0;u<l;u++){let h=(u-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(h,c,-s/2+d,0,1,Zt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++f>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let f=l/c,u=r[0]+(a[0]-r[0])*f,h=r[1]+(a[1]-r[1])*f;(l<c||s===t.length-2)&&n.box(u,0,h,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,Fe(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,f=a*(.5+n.r());n.ball(t+Math.sin(c)*l,f*.25,e+Math.cos(c)*l,f,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=je.kaya,r=Fe(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,f=n.r()-.5,u=.26+n.r()*.3,h=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-h);l<2?n.box(f*(t-u),d,(l?1:-1)*i/2,u,h,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,f*(i-u),.09,h,u,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=je.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,f=r+n.r()*(e-.2),u=t+(a-t)*(f-r)/e;n.box(Math.sin(l)*u,f,Math.cos(l)*u,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Zt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=Fe(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])X.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)X.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")X.crate(n,-.2,-.4,.5,.1,.6),X.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Zt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let f=Math.max(2,Math.round(o/(r+a)));for(let u=0;u<=f;u++){if(l&&(u===0||u===f))continue;let h=-o/2+u*o/f;for(let d of[-1,1])l?n.box(d*c/2,i,h,.2,.3,r,s,{j:.05}):n.box(h,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let f=0;f<=9;f++){let u=f/9,h=s*Math.cos(u*Zt/2)*(1+.1*Math.sin(u*Zt)*(a.on??1));c.push([f===9?0:h,l*Math.sin(u*Zt/2)+(u>.7?(u-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,f,u]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+f)*o,c[l][1]+u,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let p of[-1,1])n.beam([p*(s/2-.06),0,r/2],[p*(s/2-.06),a,r/2],.1,t.dark,{n:5});let f=n.kind;n.kind=4;let u=6,h=4,d=p=>a+.55*(1-p)-.22*Math.sin(p*Zt);for(let p=0;p<u;p++)for(let x=0;x<h;x++){let m=-s/2+p*s/u,g=m+s/u,y=x/h,M=(x+1)/h,_=-r/2+y*r*1.06,b=-r/2+M*r*1.06,w=p%2?c:l;n.quad([m,d(M),b],[g,d(M),b],[g,d(y),_],[m,d(y),_],w),n.quad([g,d(M)-.03,b],[m,d(M)-.03,b],[m,d(y)-.03,_],[g,d(y)-.03,_],Fe(w,"#2a1c10",.5))}n.kind=f,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Zt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let f=0;f<l;f++)n.box(r[0]+(a[0]-r[0])*(f+.5)/l,i-.04,r[1]+(a[1]-r[1])*(f+.5)/l,.54,.16+n.r()*.1,.58,Fe(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let f=0;f<l;f++){let u=f/l*6.283,h=(f+1)/l*6.283,d=(p,x,m)=>[Math.sin(p)*x,m,Math.cos(p)*x];f!==l-1&&n.quad(d(u,s*1.05,0),d(h,s*1.05,0),d(h,s*.92,r*.55),d(u,s*.92,r*.55),f%2?a:Fe(a,"#c9b58a",.25)),n.quad(d(u,s*1.12,r*.52),d(h,s*1.12,r*.52),d(h,s*.3,r*.88),d(u,s*.3,r*.88),f%2?a:Fe(a,"#c9b58a",.25)),n.tri(d(u,s*.3,r*.88),d(h,s*.3,r*.88),[0,r*1.15,0],Ze(a)),n.quad(d(u,s*1.13,r*.42),d(h,s*1.13,r*.42),d(h,s*1.13,r*.54),d(u,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}X.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Zt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},Pl=(n,t)=>{let e=[...n];return e.m=je[t],e},vu=n=>n<2?Pl([.2,.115,.062],"kkiremit"):n<3?Pl([.235,.1,.062],"kkiremit"):Pl([.098,.142,.205],"kkiremit"),fx={4:3.42,6:4.62,8:5.66},_a;function Ll(n,t,e,i,s,r,a,o,c,l={}){let f=n;_a&&(n={kit:(x,m,g,y,M,_)=>f.kit(x,m,g,y,M,_,_a)});let u=t/a/2,h=i/3.06,d=Math.min(u,.75),p=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let m=(x+.5)*t/a-t/2,g=o(x),y=[u,h,d];if(g==="kapi"){n.kit("Wall_"+p+"_Door_Flat",m,e,s,0,y);let M=[Math.min(u*1.15,.62),h,d];n.kit("DoorFrame_Flat_WoodDark",m,e,s,0,M),n.kit("Door_1_Flat",m-.51*M[0],e,s+.02,0,M)}else g==="pen"?(n.kit("Wall_"+p+"_Window_Wide_Flat",m,e,s,0,y),n.kit("Window_Wide_Flat1",m,e,s,0,y),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",m,e,s-.1*d,0,[u*.78,h,d])):g==="kemer"?(n.kit("Wall_"+p+"_Window_Wide_Round",m,e,s,0,y),n.kit("Window_Wide_Round1",m,e,s,0,y)):g==="kemerkapi"?(n.kit("Wall_"+p+"_Door_Round",m,e,s,0,y),n.kit("DoorFrame_Round_WoodDark",m,e,s,0,y),n.kit("Door_1_Round",m-.51*u,e,s+.02,0,y)):n.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+p+"_Straight",m,e,s,0,y)}}function dx(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((u,h)=>Math.abs(h-o*e/i)<Math.abs(u-o*e/i)?h:u),f=s/fx[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Zt/2,[i/o,f,e/l],{kkiremit:vu(r)});for(let u of[-1,1])n.kit("Roof_Front_Brick"+o,u*(e/2-.02),t,0,u*Zt/2,[i/o,f,.6])}function px(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),f=r/l,u=Math.max(1,Math.round(i/1.45)),h=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,hn("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let g of[-1,1])n.box(0,o-.1,g*(s/2+.06),i+.36,.12,.2,hn("kpervaz",1.05),{j:.03}),n.box(g*(i/2+.06),o-.1,0,.2,.12,s+.36,hn("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:mx(Math.round(((a.dx||0)+i/2)/i*u-.5),u);for(let g=0;g<l;g++){let y=a.tas??(g===0&&e>2&&(l>1||r>1.9)),M=o+g*f,_=g&&!a.duz?.1:0,b=i+_*2,w=s+_*2;for(let[S,I,P,N,B]of[[b,u,w/2,0,1],[b,u,w/2,Zt,0],[w,h,b/2,Zt/2,0],[w,h,b/2,-Zt/2,2]]){let O=(I-1)/2,V=c()*9|0;n.push(0,0,0,N),Ll(n,S,M,f,P,y,I,K=>g===0&&B===1&&K===d?"kapi":g===0&&B===2&&a.gd?Math.abs(K-O)<.6?"kemerkapi":"duz":a.win===0?I>2&&K===0?"L":I>2&&K===I-1?"R":"izgara":I>2&&(K===0||K===I-1)?g||I>3&&(K+V)%2?K?"R":"L":"pen":I<3?I===1||(K+V)%2?"pen":"izgara":Math.abs(K-O)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&B===1}),n.pop()}let v=Math.min(1,f/2.2);for(let S of[-1,1])for(let I of[-1,1])n.kit("Corner_ExteriorWide_Wood",S*b/2,M,I*w/2,0,[.85*v,f/3,.85*v]);_&&n.with("kahsap",()=>{for(let S of[-1,1]){n.box(0,M-.1,S*w/2,b+.16,.16,.18,hn("kahsap",.9),{j:.04}),n.box(S*b/2,M-.1,0,.18,.16,w+.16,hn("kahsap",.9),{j:.04});let I=Math.max(2,u);for(let P=0;P<=I;P++)n.beam([(P/I-.5)*i,M-.42,S*(s/2+.02)],[(P/I-.5)*i,M-.08,S*(w/2+.04)],.1,hn("kahsap",.8))}})}let p=o+r,x=l>1&&!a.duz?.2:0,m=(a.rh??s*.62)*1.12;if(!a.noroof){if(dx(n,p,i+x,s+x,m,e,a),e>2&&!a.nofin)for(let g of[-1,1])X.finial(n,g*(i/2+.32),p+m+.02,0,g,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let g of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",g*i,p+m*.2,s*.3,-Zt/2,[s*.2,s*.2,s*.2],{kkiremit:vu(e)})}o>.3&&d>=0&&X.steps(n,(d+.5)*i/u-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+m*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+m*.98,-s*.22).toArray()))}var mx=(n,t)=>Math.max(0,Math.min(t-1,n));function gx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,hn("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,hn("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let p of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,p*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,hn("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let p=0;p<c;p++)(d+p)%2===0&&!(r.door&&d===0&&p===0)&&(n.push(0,0,0,d*Zt/2),X.win(n,t,0,0,.7+(p+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,f=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Zt/2);for(let p of[-.42,0,.42])n.beam([p*a,o-.5,a/2*.95],[p*l,o+.04,l/2],.13,hn("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,hn("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,f,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Zt/2),Ll(n,l,o+.12,f,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let p of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,p*l/2,0,[.7,f/3,.7]);let u=o+.12+f,h=l/4.1;n.skel?n.croof(0,u,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Zt/4}):n.kit("Roof_Tower_RoundTiles",0,u+.02,0,0,[h,h*.8,h],{kkiremit:vu(e)}),n.beam([0,u+5*h,0],[0,u+5.4*h+.9,0],.07,t.dark),X.flag(n,0,u+5.4*h+.65,0,1,.5,t.ban,.4),X.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+f*.5,0).toArray(),1.1])}var Gd={get kmoloz(){return Pl([.3,.29,.245],"kmoloz")}};function Mo(n,t,e,i,s,r,a,o={}){_a=Gd;let c=2*t*Math.tan(Zt/s)*1.01;for(let l=0;l<s;l++){let f=l/s*2*Zt;if(n.push(0,0,0,f),Ll(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let u=f+Zt/s,h=t/Math.cos(Zt/s);n.with("kahsap",()=>n.box(Math.sin(u)*h,e-.02,Math.cos(u)*h,o.dk||.22,i+.04,o.dk||.22,hn("kahsap",.72),{ry:u,j:.05}))}}_a=null}function xx(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),f=s/(2*c),u=r*.9,h=a.base??.4,d=c>3,p=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,f]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,h,18,hn("kmoloz",.88),{cap:1,j:.04})),Mo(n,c*.985,h,u,p,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let m=Math.min(x,p-x);return m===(d?2:1)+(p<10,0)||m===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,h+u-.1,0,c+.2,c+.2,.2,p,hn("kahsap",.8),{rot:Zt/p});for(let x=0;x<p*2;x++){let m=(x+.5)/p*Zt,g=c+.5;n.beam([Math.sin(m)*c*.9,h+u+.02,Math.cos(m)*c*.9],[Math.sin(m)*g,h+u-.12,Math.cos(m)*g],.11,hn("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,h+u+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+u-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,h+u+x-.1,0,c*.25,c*.2,.32,9,hn("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,h+u+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let m of[-1,1])n.beam([m*.16,h+u*.84,x+.02],[0,h+u*.96,x+.02],.045,"#3fae52");n.em=0,h>.3&&X.steps(n,0,x+.02,1.3,2,t.stone)}}function vx(n,t,e,i,s,r,a,o){_a=Gd;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,f=c+l,u=Math.max(1,Math.round(i/1.4)),h=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,p=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,hn("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,c-.1,m*(s/2+.08),i+.4,.12,.2,hn("kpervaz",1),{j:.03}),n.box(m*(i/2+.08),c-.1,0,.2,.12,s+.4,hn("kpervaz",1),{j:.03})}),!a.open){let m=a.door===0?-1:Math.max(0,Math.min(u-1,Math.round((a.dx||0)/i*u+(u-1)/2))),g=l*(d>1?.5:1);for(let y=0;y<d;y++)for(let[M,_,b,w,v]of[[i,u,s/2,0,1],[i,u,s/2,Zt,0],[s,h,i/2,Zt/2,2],[s,h,i/2,-Zt/2,2]]){let S=(_-1)/2;n.push(0,0,0,w),Ll(n,M,c+y*g,g,b,y?0:1,_,I=>!y&&v===1&&I===m?"kemerkapi":a.win===0?"duz":y?(I+v)%2?"kemer":"izgara":v===2?Math.abs(I-S)<.6?"kemer":"duz":(I-Math.max(m,0))%2?"kemer":"duz",0,{}),n.pop()}if(m>=0){let y=(m+.5)*i/u-i/2;n.em=1.5;for(let M of[-1,1])n.beam([y+M*.16,c+g*.86,s/2+.12],[y,c+g*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&X.steps(n,y,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let m=hn("kahsap",.74);for(let g of[-1,1])for(let y of[-1,1])n.box(g*i/2,c,y*s/2,.3,l,.3,m,{j:.05});for(let g of[-1,1]){n.box(0,f-.14,g*s/2,i+.3,.2,.24,m,{j:.04}),n.box(g*i/2,f-.14,0,.24,.2,s+.3,m,{j:.04});for(let M=1;M<u;M++)a.open||n.box(-i/2+M*i/u,c,g*(s/2+.02),.17,l,.16,m,{j:.06});let y=Math.max(3,u*2);for(let M=0;M<=y;M++)n.beam([(M/y-.5)*i,f+.08,g*s*.4],[(M/y-.5)*i,f-.12,g*(s/2+.42)],.1,m)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let m of[-1,1])n.with("ksiva",()=>n.gfill(m*(i/2-.03),f,0,s,x,hn("ksiva",.98),m)),n.with("kahsap",()=>{let g=hn("kahsap",.74);for(let y of[-1,1])n.beam([m*(i/2+.02),f,y*s*.27],[m*(i/2+.02),f+x*.8,0],.14,g),n.beam([m*(i/2+.02),f+x*.36,y*s*.3],[m*(i/2+.02),f+x*.36,0],.13,g);n.box(m*(i/2+.02),f,0,.16,x,.16,g)});n.gable(0,f,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&X.antler(n,i/2+.5,f+x+.05,0,.66,Zt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,f+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,f+(a.rh??s*.5)*.3+2,-s*.16).toArray()),_a=null}function yn(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&Ni.Wall_Plaster_Straight){px(n,t,l.t??i,a,o,c,l),n.pop();return}let f=Vi(t,l.t??i),u=l.base??.4;if(e===2&&Ni.Wall_Plaster_Straight){(l.long??a/o>1.18?vx:xx)(n,t,l.t??i,a,o,c,l,f),n.pop();return}if(e===0){u&&(n.box(0,0,0,a+.24,u,o+.24,t.stone2,{j:.04}),X.stones(n,a+.24,u,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),m=c/x,g=Ze("#2a1a0f");if(n.box(0,u,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let _=0;_<x;_++){let b=Fe(t.wood,t.wood2,n.r()),w=u+_*m;for(let v of[-1,1])n.box(0,w+.015,v*(o/2-.06),a+(_%2?.3:0),m-.03,.16,b,{j:.09}),n.box(v*(a/2-.06),w+.015,0,.16,m-.03,o+(_%2?0:.3),b,{j:.09})}for(let _ of[-1,1])for(let b of[-1,1])n.box(_*a/2,u,b*o/2,.26,c+.05,.26,t.dark,{j:.1});let y=l.rh??o*.62,M=u+c;if(!l.noroof){for(let _ of[-1,1]){n.gfill(_*(a/2-.02),M,0,o,y,t.wood2,_);for(let b=0;b<4;b++){let w=(b-1.5)*o/5;n.box(_*(a/2+.02),M,w,.06,Math.max(.1,y*(1-Math.abs(w)/(o/2))-.08),.07,t.dark)}n.box(_*(a/2+.02),M-.06,0,.14,.16,o,t.dark)}if(n.gable(0,M,0,a,o,y,f,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let _ of[-1,1])X.finial(n,_*(a/2+.4),M+y+.1,0,_,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,u,o+.22,t.stone2,{j:.04}),n.box(0,u,0,a,c,o,x,{tp:.96,j:.03});for(let g=0;g<0;g++){let y=n.r()*4|0,M=n.r()-.5,_=.3+n.r()*.3,b=u+n.r()*(c-.3),w=1-.04*(b-u)/c;y<2?n.box(M*(a-_)*w,b,(y?1:-1)*o/2*w,_,.17,.05,x,{j:.14}):n.box((y===2?1:-1)*a/2*w,b,M*(o-_)*w,.05,.17,_,x,{j:.14})}let m=u+c;if(!l.open){let g=Math.round(a/.8);for(let y=0;y<g;y++)for(let M of[1])n.beam([(y-(g-1)/2)*.8,m-.5,M*o/2*.9],[(y-(g-1)/2)*.8,m-.5,M*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,m-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,m-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,u,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,m+.02,0,a*.96,.1,o*.96,Fe(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[g,y,M,_]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(g*(a*.48-.1),m,y*(o*.48-.1),M,.32,_,x,{j:.04});i>1&&!l.nocren&&X.crenel(n,a*.96-.2,o*.96-.2,m+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(u,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),X.stones(n,a+.2,x,o+.2,30,t.stone);let m=u+c-x;l.open||n.box(0,x,0,a-.06,m,o-.06,t.wall,{j:.02});let g=t.dark,y=x,M=x+m;for(let w of[-1,1])for(let v of[-1,1])n.box(w*a/2,y,v*o/2,.24,m,.24,g);let _=Math.max(2,Math.round(a/1.5));for(let w of[-1,1]){for(let v of[y,M-.16,y+m*.5])v!==y+m*.5&&(n.box(0,v,w*o/2,a+.12,.17,.16,g),n.box(w*a/2,v,0,.16,.17,o+.12,g));for(let v=1;v<_;v++)n.box(-a/2+v*a/_,y,w*o/2,.15,m,.13,g);for(let v of[-1,1])n.beam([v*(a/2-.1),y+.1,w*o/2],[v*(a/2-a/_+.1),M-.1,w*o/2],.12,g),n.beam([w*a/2,y+.1,v*(o/2-.1)],[w*a/2,M-.1,v*.2],.12,g)}let b=(l.rh??o*.5)*1.25;if(!l.noroof){for(let w of[-1,1]){n.gfill(w*(a/2-.03),M,0,o,b,t.wall,w);for(let v of[-1,1])n.beam([w*a/2,M,v*o*.25],[w*a/2,M+b*.75,0],.12,g);n.box(w*a/2,M,0,.14,b,.14,g),n.box(w*(a/2+.01),M-.05,0,.17,.18,o+.1,g)}n.gable(0,M,0,a,o,b,f,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&X.antler(n,a/2+.45,M+b+.05,0,.62,Zt/2)}}else{let x=(a+o)/4,m=a/(2*x),g=o/(2*x);n.push(0,0,0,0,[m,1,g]);let y=c*.9;n.cyl(0,0,0,x+.12,x,u+y,16,t.stone,{j:.1}),l.open||X.rstones(n,x+.06,u+y,x*24|0,t.stone,0,x);for(let M=0;M<12;M++){let _=(M+.5)/12*6.283;n.box(Math.sin(_)*(x+.02),u*.3,Math.cos(_)*(x+.02),.2,u*.7+y,.2,t.dark,{ry:_,j:.1})}if(n.cyl(0,u+y-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let M=l.rh??x*.82;n.croof(0,u+y+.02,0,x+.62,M,Math.round(x*9),f,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+y-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,u+y+M-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,u+y+M+.3,0).toArray())}n.pop()}let h=e===2&&(l.long??a/o>1.18),d=h?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,p=u;if(l.door!==0&&!l.open&&(X.door(n,t,e,l.dx||0,e===2&&!h?.1:p,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),u>.3&&e!==2&&X.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=p+c*.42,m=Math.min(.55,c*.3);if(e===2&&!h)for(let g of[-.95,.95,-1.75,1.75])X.win(n,t,e,Math.sin(g)*(a/2+.08),x,Math.cos(g)*(o/2+.08),g,m,m*1.1);else{let g=Math.floor((a-1.4)/1.5),y=l.fl||1;for(let M=0;M<y;M++)for(let _=0;_<g;_++){let b=_%2?1:-1,w=b*(1.1+(_>>1)*1.45);Math.abs(w)<a/2-.3&&X.win(n,t,e,w,p+c/y*(M+.4),d,0,m,m*1.15)}for(let M of[-1,1])for(let _=0;_<y;_++)o>2&&X.win(n,t,e,M*(a/2+.03)*(e===1?.985:1),p+c/y*(_+.4),0,M*Zt/2,m,m*1.15)}}l.chim&&(e!==2||h)&&X.chim(n,a*.28,u+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function Ss(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&Ni.Wall_Plaster_Straight){gx(n,t,i,a,o,c),c.door&&X.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),X.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,f=o*.2;for(let u of[-1,1])for(let h of[-1,1])n.beam([u*l,f,h*l],[u*l*.82,o,h*l*.82],.2,t.dark);for(let u=0;u<3;u++){let h=f+(o-f)*u/3,d=f+(o-f)*(u+1)/3,p=1-.18*u/3,x=1-.18*(u+1)/3;for(let[m,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let y=(M,_,b)=>m?[g*l*b,_,M*l*b]:[M*l*b,_,g*l*b];n.beam(y(-1,h,p),y(1,d,x),.1,t.wood2),n.beam(y(1,h,p),y(-1,d,x),.1,t.wood2),n.beam(y(-1,d,x),y(1,d,x),.13,t.wood)}}n.box(0,f,0,l*1.86,o-f,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let u of[-1,1])for(let h of[-1,1])n.box(u*a*1.05,o,h*a*1.05,.14,1.55,.14,t.dark);for(let u of[-1,1])n.box(0,o+.12,u*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(u*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Vi(t,i),{n:4,rot:Zt/4});for(let u=0;u<4;u++){let h=Zt/4+u*Zt/2;n.beam([Math.sin(h)*a*2.28,o+1.52,Math.cos(h)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),X.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),X.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&X.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),f=a*1.25;n.box(0,0,0,f*2.1,.45,f*2.1,t.stone2,{j:.03}),n.box(0,.3,0,f*2,l,f*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,f*2.06,.12,f*2.06,t.wall),X.crenel(n,f*1.85,f*1.85,l+.4,t.wall,.3,.22);for(let h=0;h<4;h++)X.win(n,t,e,Math.sin(h*Zt/2)*f*1,l*.62,Math.cos(h*Zt/2)*f*1,h*Zt/2,.34,.45);let u=a*.78;n.cyl(0,l+.3,0,u,u*.82,o-l,8,t.wall,{rot:Zt/8});for(let h=0;h<4;h++)X.win(n,t,e,Math.sin(h*Zt/2)*u*.86,o*.74,Math.cos(h*Zt/2)*u*.86,h*Zt/2,.3,.42);n.cyl(0,o+.16,0,u*.85,u*1.35,.22,8,t.wall,{cap:1,rot:Zt/8});for(let h=0;h<16;h++){let d=h/16*6.283;n.cyl(Math.sin(d)*u*1.22,o+.38,Math.cos(d)*u*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,u*1.3,u*1.3,.08,8,t.wall,{cap:1,rot:Zt/8,bot:1});for(let h=0;h<8;h++){let d=h/8*6.283;n.cyl(Math.sin(d)*u*.8,o+.7,Math.cos(d)*u*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,u*.98,u*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,u*.92,u*.9,.22,12,t.wall,{smooth:1}),X.dome(n,0,o+2.02,0,u*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,f=t.dark;if(Ni.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,hn("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,hn("kmoloz",.9),{cap:1,j:.04})});let h=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<h;d++)Mo(n,a*1.02,.3+d*(l-.3)/h,(l-.3)/h,8,1,p=>p===0&&!d&&c.door?"kemerkapi":(p+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),X.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let h=0;h<4;h++){let d=Zt/4+h*Zt/2,p=Math.sin(d),x=Math.cos(d);n.beam([p*a*1.75,-.1,x*a*1.75],[p*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([p*a*1.32,o*.43,x*a*1.32],[p*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let m=d+Zt/2;n.beam([p*a*1.34,o*.5,x*a*1.34],[Math.sin(m)*a*1.38,o*.92,Math.cos(m)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(m)*a*1.34,o*.5,Math.cos(m)*a*1.34],[p*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let u=a*1.08;n.box(0,o,0,u*2.3,.16,u*2.3,t.wood2);for(let h of[-1,1]){n.box(0,o+.14,h*u*1.1,u*2.3,.5,.1,t.wood),n.box(h*u*1.1,o+.14,0,.1,.5,u*2.3,t.wood),n.box(0,o+.62,h*u*1.1,u*2.4,.1,.16,f),n.box(h*u*1.1,o+.62,0,.16,.1,u*2.4,f);for(let d of[-1,1])n.box(h*u,o,d*u,.16,1.75,.16,f)}c.fire!==0&&X.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,u*1.95,u*1.35,4,Vi(t,i),{n:4,rot:Zt/4}),i>1&&X.antler(n,0,o+1.65+u*1.35,0,.85)}c.door&&!(e===2&&Ni.Wall_Plaster_Straight)&&X.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var yx={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(yn(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Zt/2),yn(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),X.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,hn("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,hn("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Zt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])X.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Zt/2),yn(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])Ss(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(u,h,d,p,x)=>{for(let m=0;m<p;m++){let g=(m-(p-1)/2)*x;n.push(u,.5,h,d),X.arch(n,g,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let y of[-1,1])n.cyl(g+y*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(u,h,d,p)=>{n.push(u,d,h,0,p),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)X.arch(n,Math.sin(x*Zt/2)*.5,.15,Math.cos(x*Zt/2)*.5,.3,.6,x*Zt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),X.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[u,h,d,p]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(u,2.86,h,d,.22,p,t.wall);let l=i>2?3:2;for(let u of[-1,1])o(u*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(u*r/2,0,u*Zt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),X.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),X.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),X.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let f=4.4;n.cyl(0,f,-.2,1.98,1.95,.75,20,t.wall);for(let u=0;u<10;u++)X.arch(n,Math.sin(u*.6283)*1.98,f+.14,-.2+Math.cos(u*.6283)*1.98,.34,.52,u*.6283,"#3b2a1d",{em:.3});if(X.dome(n,0,f+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let u of[-1,1])c(u*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let u of[-1,1])c(u*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(u*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),X.dome(n,u*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let u of[-1,1])for(let h of[-2,1.6])c(u*2.1,h,4.38,.85);if(i>4)for(let u of[-1,1])Ss(n,t,1,i,u*5.3,-4,.95,6,{gold:1});for(let u of[-1,1])X.palmPot(n,u*2,a/2+1.1),X.palmPot(n,u*4.2,a/2+.8)}else{yn(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Zt/2,4.1,0],[-Zt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Zt/2),n.gable(0,2,0,2.6,2.7,1.5,Vi(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,X.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,X.steps(n,0,1.2,2,3,t.stone),i>1&&X.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,X.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)X.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])Ss(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])X.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&X.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&X.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){yn(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),Ss(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Zt/2),yn(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){yn(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),X.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),X.steps(n,0,2.8,2.2,3,t.stone),X.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),X.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else yn(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Ss(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&yn(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])X.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])X.lamp(n,t,r*3.4,3.2,r<0?0:Zt)},tower(n,t,e,i){Ss(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),X.barrel(n,1.7,.8),X.crate(n,-1.7,.7,.6,.3),i>2&&X.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),X.push,n.push(2.7,0,-.4),X.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&Ni.Wall_Plaster_Straight?(Mo(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),Mo(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):X.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)X.win(n,t,e,2.7+Math.sin(c*Zt/2+.3)*1.2,r*.62,-.4+Math.cos(c*Zt/2+.3)*1.2,c*Zt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,f,u)=>{a.push(0,0,0,0,1,l,f);for(let h=0;h<18;h++){let d=h/18*6.283,p=(h+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(p)*c,0,Math.cos(p)*c],.08,u)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Zt/2,0,"#c9912f"),o(.82,.5,Zt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),X.lamp(n,t,1.4,2.9,0),i>2&&X.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Vi(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),X.flag(n,c,3,l,1.15,.75,r[a%6],.25)}X.lamp(n,t,-1.6,3,Zt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),yn(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let h of[-1,1])for(let d of[-1,1])n.box(h*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let f=n.kind;n.kind=4;for(let h=0;h<6;h++){let d=-.95+h*.3167,p=d+.3167;n.quad([d,1.42,.95],[p,1.42,.95],[p,2.05,-.6],[d,2.05,-.6],l[h%2]),n.quad([p,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[p,2.01,-.6],Fe(l[h%2],"#000",.4)),n.quad([d,1.2,.97],[p,1.2,.97],[p,1.42,.95],[d,1.42,.95],l[h%2])}n.kind=f;let u=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let h=0;h<14;h++)n.ball(-.6+h%7*.2,.79,.32+(h/7|0)*.22,.09,u,{d:0,j:.2});n.pop()}X.crate(n,-1,1.1,.55,.4),X.barrel(n,.9,1.2,.9),X.sack(n,.2,1.6,.36),X.sack(n,-.25,1.3,.32),i>1&&X.cart(n,.1,3.2,.7,"#c07a35"),X.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),X.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),X.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),X.awning(n,t,3.1,-1,1.7,1.9,1.7,Zt/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])X.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),X.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),X.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(X.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Vi(t,i)),n.pop(),e===0)X.shield(n,3.3,1.2,.5),X.shield(n,3.6,.4,.8,"#a8432f");else{X.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),X.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Zt,1]),X.barrel(n,2.7,2,.95),e!==1&&X.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&X.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&yn(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?X.crate(n,c,l,.62,n.r()):X.barrel(n,c,l),a>5&&X.crate(n,c-o*.1,l,.5,n.r(),.62)}X.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(X.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),X.pot(n,-2.9,2.2,1.1)),i>1&&X.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,f=a?1.9:2.5+i*.16;n.push(o,0,c);for(let u=0;u<6;u++){let h=u/6*6.283;n.beam([Math.sin(h)*l*.8,0,Math.cos(h)*l*.8],[Math.sin(h)*l*.8,.6,Math.cos(h)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let u=0;u<14;u++){let h=u/14*6.283;n.box(Math.sin(h)*l,.69,Math.cos(h)*l,l*.46,f,.14,t.wood2,{ry:h,j:.16})}n.cyl(0,.69,0,l,l,f,12,t.dark);for(let u of[.3,.72])n.cyl(0,.69+f*u,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),f,14,e===1?t.wall:t.stone,{j:.05}),e===2&&Ni.Wall_Plaster_Straight?Mo(n,l*1.02,.69,f,8,1,()=>"duz",{dk:.16}):e===2?X.rstones(n,l+.02,f,34,t.stone,.69):n.cyl(0,.69+f*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?X.dome(n,0,.69+f,0,l*.95,t.wall,{n:14}):n.croof(0,.66+f,0,l+.5,l*1.15,16,Vi(t,i),{bell:1,kind:e===2?3:1}),X.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let u=1;u<5;u++){let h=u/5;n.beam([-.22,.72*(1-h),l+.1+.85*h],[.22,.72*(1-h),l+.1+.85*h],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)X.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&X.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(u,h,d,p)=>{n.push(u,0,h,p),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let m=0;m<x;m++)n.box(-d/2+(m+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},f=(u,h,d,p)=>{n.push(u,0,h),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,p,d*2,t.wall,{tp:.97,j:.02}),n.box(0,p+.4,0,d*2+.12,.14,d*2+.12,t.wall),X.crenel(n,d*1.9,d*1.9,p+.5,t.wall,.32,.24);for(let x=0;x<4;x++)X.win(n,t,1,Math.sin(x*Zt/2)*d*.99,p*.62,Math.cos(x*Zt/2)*d*.99,x*Zt/2,.38,.5);n.pop()};l(0,a,2*r,Zt),l(-r,(a+o)/2,o-a,-Zt/2),l(r,(a+o)/2,o-a,Zt/2);for(let u of[-1,1])l(u*(r/2+.65),o,r-1.3,0);f(-1.6,-3,1.5,i>2?4.3:3);for(let u of[-1,1])f(u*r,o,.85,c+.8),f(u*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),X.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),X.crenel(n,2.6,.9,c+1.45,t.wall),X.tent(n,t,1.9,-.9,1.35,1.9);for(let u of[-1,1])X.cloth(n,u*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");X.dummy(n,-2.6,1.2,.3),X.target(n,3.4,1.7,-.6),X.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),X.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Zt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);X.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),X.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Zt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])X.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),X.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),X.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),X.target(n,3.5,.1,-.55),X.target(n,3.6,1.3,-.7),i>1&&X.target(n,3.5,2.5,-.9),X.dummy(n,-2.6,2.4,.3),X.rack(n,t,-.9,1.3,.1),X.banner(n,t,-1.2,4.7,2.9,.9),i>1&&X.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&Ss(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),yn(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Zt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Zt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&Ss(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])X.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),X.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),X.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),X.dummy(n,-2.9,1.7,.3),X.dummy(n,-1.7,2.6,-.2),X.target(n,3.2,1,-.5),i>1&&X.target(n,2,.9,-.2),X.rack(n,t,.3,.9,0),i>2&&X.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),X.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])X.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&X.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Vi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),X.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),X.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&X.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&X.hay(n,3,.6,.95),X.bale(n,-3.1,.5,.4),X.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Vi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);X.wheel(n,-.4,.95,-.5,.3),X.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])X.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),X.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Zt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])X.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,X.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),X.push,n.push(0,0,1.2),X.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),X.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),X.barrel(n,1.7,1.4,.8),X.lamp(n,t,-1.6,1.7,Zt,1.6),i>2&&X.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?yn(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(yn(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),X.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):yn(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?X.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Vi(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])X.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Fe(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Zt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Zt+(r-(s-1)/2)*.52;X.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+Zt);let l=n.kind;n.kind=4;let f=r%2?"#e8dcc0":t.ban,u=.95,h=1.15,d=1.5;for(let p of[-1,1]){let x=[p*u,0,h],m=[p*u,0,-h],g=[0,d,-h],y=[0,d,h];n.quad(x,m,g,y,n.j(f,.03)),n.quad(y,g,m,x,n.j(f,.03))}n.tri([u,0,-h],[0,d,-h],[-u,0,-h],Fe(f,"#000",.2)),n.tri([-u,0,h],[-.18,0,h],[0,d,h],Ze(f)),n.tri([.18,0,h],[u,0,h],[0,d,h],Ze(f)),n.tri([-.18,0,h-.02],[.18,0,h-.02],[0,d,h-.02],Ze("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),yn(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,f=1.55;r.beam([a,Math.sin(c)*f,Math.cos(c)*f],[a,Math.sin(l)*f,Math.cos(l)*f],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*f,Math.cos(c)*f],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),X.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&X.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Zt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),yn(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Zt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),X.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&X.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Zt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();X.lamp(n,t,-5.6,1.1,Zt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),X.rstones(n,1.55,.8,30,"#ab6a50"),X.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let f=0;f<c;f++)for(let u=0;u<4;u++)for(let h=0;h<2;h++)n.box((u-1.5)*.34,f*.19,(h-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Vi(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),X.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Zt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,f=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,f,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,X.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Fe(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,Fe(s,"#fff",.2)),X.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Zt,1],[.9,1.8,2.6,1]),i>2&&X.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){xu(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){xu(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){xu(n,t,e,i,4.4,3.2,2)}};X.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function xu(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",f=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let u=9,h=.55+i*.09;for(let p=0;p<u;p++){let x=-c+.95+p*(c*2-1.3)/(u-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let m=Math.round(o*2/.26*h);for(let g=0;g<m;g++){let y=-o+.25+(g+n.r()*.7)*(o*2-.5)/m;if(a===0&&y<-o+3&&x<-c+3||a===1&&y>-1.7&&y<3.6&&x<-c+3.2)continue;let M=(.55+i*.06)*(.8+n.r()*.4),_=n.r()*3,b=Math.cos(_)*.13,w=Math.sin(_)*.13,v=Fe(f[0],f[1],n.r()),S=Fe(v,l,.5);for(let[I,P]of[[b,w],[-w,b]]){let N=[y-I,.1,x-P],B=[y+I,.1,x+P],O=[y+I*1.25,.1+M,x+P*1.25],V=[y-I*1.25,.1+M,x-P*1.25],K=[0,1,.25],ft=n.ao,U=n.kind;n.ao=0,n.kind=2,n.tri(N,B,O,[S,S,v],K,K,K,[0,0,.28]),n.tri(N,O,V,[S,v,v],K,K,K,[0,.28,.28]),n.tri(B,N,V,[S,S,v],K,K,K,[0,0,.28]),n.tri(B,V,O,[S,v,v],K,K,K,[0,.28,.28]),n.ao=ft,n.kind=U}}}if(X.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),X.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),yn(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),X.hay(n,o-.8,-c+.5,1);else if(a===1){let p=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,p,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,p,12,t.wall,{j:.04}),e===2&&X.rstones(n,1.28,p,40,t.stone,0,.9)),X.door(n,t,e,0,0,1.22,0,.7,1.15),X.win(n,t,e,0,p*.6,1.05,0,.36,.45),e===1?X.dome(n,0,p,0,.95,t.trim,{n:12}):n.croof(0,p-.05,0,1.2,1.2,12,Vi(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,p*.97,1.35],[0,0,1],.7);for(let m=0;m<4;m++){x.push(0,0,0,0,1,0,m*Zt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let y=0;y<6;y++)x.box(.24,.55+y*.3,.02,.5,.05,.04,t.wood);let g=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=g,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,p*.97,.6],[0,p*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let m=0;m<12;m++){let g=m/12*6.283;n.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let m of[.5,1.5])n.cyl(0,m,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),X.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let m=0;m<4;m++){let g=m*1.571+.8;n.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let p=0;p<2+(i>>1);p++)X.hay(n,o-.9-p*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&X.sack(n,1.5,c+.9,.36)}function _x(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),X.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),X.crate(n,e*.4,-.2,.45,.3)}function Fs(n,t,e,i,s){let r=gi[t],a=new Nn(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,f,u)=>{let h=new Nn(5);return h.ao=0,a.subs.push({g:h,p:a.at(...l),ax:f,sp:u,m:a.m.clone()}),h};let o=Rr(e),c=Hd(n);return a.t=o,c&&(bx(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(_x(a,r,i*.62),a.workers=[]):(a.skel=!!s,yx[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],X.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var Vd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},Mx=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],Hd=n=>n==="main"?.34:Vd[n]?.2:0;function bx(n,t,e,i,s){let r=Mx[e][Vd[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=Hd(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,f=hn(r,e===1?.94:1),u=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let h=0;h<c;h++)for(let d=0;d<c;d++){let p=-o+h*2*o/c,x=p+2*o/c,m=-o+d*2*o/c,g=m+2*o/c,y=Math.max(1,Math.round(2*o/4.6)),M=h/c*y,_=(h+1)/c*y,b=(1-d/c)*y,w=(1-(d+1)/c)*y;n.quad([p,a,g],[x,a,g],[x,a,m],[p,a,m],f,0,[[M,w],[_,w],[_,b],[M,b]])}n.kind=0;for(let[h,d,p]of[[0,o,0],[o,0,Zt/2],[0,-o,Zt],[-o,0,-Zt/2]]){n.push(h,0,d,p);let x=Math.round(2*o/1.05);for(let m=0;m<x;m++){let g=2*o/x;n.with(e===1?r==="z1a"&&m%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(m+.5)*g,-.1,-.04,g-.04,a+.08+n.r()*.05,.3,u,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[h,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let p=0;p<4;p++){let x=p*1.571+.4;n.box(h*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let h=0;h<3;h++)n.box(0,0,o+.55-h*.25,1.7,.08+h*.07,.28,t.stone);else X.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let h=0;h<9;h++){let d=h*.7+.3,p=o*(1+n.r()*.15);n.ball(Math.sin(d)*p,.1,Math.cos(d)*p,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function Wd(n,t,e,i){let s=gi[n],r=new Nn(77+n),a=Rr(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),f=120,u=e.gate,h=[];for(let x=0;x<=f;x++){let m=u+e.gap+(6.28318-2*e.gap)*x/f,g=l(m);h.push([g[0],c(g[0],g[1]),g[1],m])}let d=[.9,2.1,2.5,3,3.4,3.8][a],p=a<3&&n!==1||!a;for(let x=0;x<f;x++){let m=h[x],g=h[x+1],y=g[0]-m[0],M=g[2]-m[2],_=Math.hypot(y,M),b=Math.atan2(-M,y),w=Math.min(m[1],g[1])-.3;if(r.push((m[0]+g[0])/2,w,(m[2]+g[2])/2,b),a)if(p){let v=Math.round(_/.42);for(let S=0;S<v;S++){let I=-_/2+(S+.5)*_/v,P=d+.3+r.r()*.25;r.cyl(I,0,0,.23,.2,P,6,r.j(s.wood,.16)),r.cyl(I,P,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,_,.14,.1,s.dark),r.box(0,d*.85,-.2,_,.14,.1,s.dark),r.box(0,d*.45,.22,_,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,_+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,S=2.1;r.box(0,0,0,_+.12,d+.3,S,v,{j:.05,tz:.86,tp:1});for(let P=0;P<(n===1?5:11);P++){let N=(r.r()-.5)*(_-.3),B=.2+r.r()*(d-.3);for(let O of[1,-1])r.r()<.7&&r.box(N,B,O*S/2*(1-.14*B/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,_+.1,.16,S*.96,s.trim),r.box(0,d+.28,0,_+.1,.12,S*.95,n===1?s.stone:s.stone2);let I=Math.max(1,Math.round(_/.8));for(let P=0;P<I;P++){let N=-_/2+(P+.5)*_/I;n===0?(r.cyl(N-.2,d+.3,S*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(N-.2,d+1.15,S*.38,.13,0,.25,5,s.wood2),r.cyl(N+.18,d+.3,S*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(N+.18,d+1.05,S*.38,.13,0,.25,5,s.wood2)):n===1?r.box(N,d+.36,S*.38,.44,.5,.26,v,{tp:.7}):r.box(N,d+.36,S*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-S*.4,_,.3,.1,n===1?v:s.wood,{})}else if(r.box(-_/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,_,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let m of x){let g=m/8*6.28318,y=l(g),M=c(y[0],y[1])-.3;if(r.push(y[0],M,y[1],0),p)Ss(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),X.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let _=0;_<8;_++){let b=_/8*6.283;r.box(Math.sin(b)*1.35,d+1.4,Math.cos(b)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),X.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else Ss(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(u),m=c(x[0],x[1])-.3,g=2.2;r.push(x[0],m,x[1]);let y=p?s.wood:n===1?s.wall:s.stone,M=d+1.6;for(let _ of[-1,1]){if(r.push(_*(g+.5),0,0),n===2&&!p)r.cyl(0,0,0,1.45,1.25,M,14,y,{j:.08}),X.rstones(r,1.42,M,60,y,0,1.25),r.cyl(0,M,0,1.5,1.5,.25,14,s.wood2,{cap:1}),X.brazier(r,0,0,.5,1.5,M+.2);else{if(r.box(0,0,0,2.2,M,2.3,y,{j:.04,tp:.94}),p)for(let b=0;b<6;b++)for(let w of[-1.12,1.12])r.box(-.95+b*.38,0,w,.3,M,.14,s.wood2,{j:.14});else X.stones(r,2.2,M,2.3,n===1?26:60,y);if(n===1&&!p)r.box(0,M-.7,0,2.24,.2,2.34,s.trim),X.crenel(r,2,2.1,M,y),X.dome(r,0,M,0,.72,s.gold,{n:14});else{r.box(0,M,0,2.5,.16,2.6,s.wood2);for(let b of[-1,1])for(let w of[-1,1])r.box(b*1.05,M,w*1.1,.16,1.2,.16,s.dark);for(let b of[-1.2,1.2])r.box(0,M+.1,b,2.4,.5,.1,s.wood);r.croof(0,M+1.2,0,1.95,1.5,16,p?s.low:s.roof,{bell:1,kind:1})}}X.cloth(r,0,M-.5,1.32,1,2,s.ban,s.trim),r.pop(),X.brazier(r,_*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,g*2-.8,M-2.9,1.5,y,{bot:1,j:.03}),n===0||p?r.gable(0,M-.3,0,g*2-1,2,1.1,p?s.low:s.roof,{trim:s.trim,e:.25}):X.crenel(r,g*2-1,1.4,M-.3,y);for(let _ of[-1,1]){r.push(_*(g-.75),.3,-.7,_*-1.25);for(let b=0;b<4;b++)r.box(-_*(.2+b*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-_*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-_*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let _=0;_<6;_++)r.beam([-1.25+_*.5,2.2,.3],[-1.25+_*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var wx=["#e8b48a","#c98c5c","#dfa87c"],yu=class extends Nn{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function Sx(n,t){let e=new yu(3+t),i=gi[t],s=i.ban,r=wx[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=je.duz;let c=(p,x)=>{for(let[m,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(m*.11,.1,0,.15,.44,.17,p,{j:0}),e.box(m*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(p,x,m)=>{for(let[g,y,M]of[[-1,3,x],[1,4,m]])e.part(y,()=>{e.box(g*.3,.62,0,.13,.38,.15,p,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),M&&M(g*.3)})},f=(p=1.3)=>{e.ball(0,p,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,p-.03,.19,.05,.06,.05,Fe(r,"#a05a30",.3),{j:0})},u=(p,x=o)=>{e.box(0,.5,0,.42,.56,.28,p,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},h=(p=1.36)=>{if(t===0)e.cyl(0,p,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,p-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,p-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,p-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,p+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,p,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,p+.06,0],[x*.36,p+.16,0],.08,"#efe6cf"),e.beam([x*.36,p+.16,0],[x*.38,p+.34,0],.06,"#efe6cf",{tp:.3})}},d=p=>{e.push(p-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.56,.05],[p,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(p,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),f(),h(),e.box(0,.62,-.19,.4,.5,.04,Fe(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),u(Fe(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.1,.12],[p,1.95,.12],.05,"#8a5c34"),e.box(p,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(p,1.7,.12,.02,.2,.02,s,{j:0})}),f(),h();else if(n==="arc"){c("#7d6a4c","#5b3f28"),u(Fe(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",p=>{for(let m=0;m<6;m++){let g=(m/6-.5)*2.4,y=((m+1)/6-.5)*2.4;e.beam([p,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[p,.62+Math.sin(y)*.55,.1+Math.cos(y)*.24],.05,"#7a4a24")}e.beam([p,.11,.18],[p,1.13,.18],.015,"#efe6cf")}),f(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let p=0;p<3;p++)e.beam([-.1+p*.04,1.1,-.22],[-.16+p*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let p=["#8a5a34","#c9b190","#5a3a26"][t],x=Fe(p,"#1c120a",.55);for(let[m,g,y]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(y,()=>{e.beam([m,.78,g],[m,.1,g],.15,p,{tp:.7}),e.box(m,0,g+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,p,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,p,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,p,{d:.27,tp:.7});for(let m of[-1,1])e.box(m*.07,1.78,.92,.05,.14,.05,p,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let m of[-1,1])e.box(m*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),f(),h(),e.pop()}else if(n==="sheep"){for(let[p,x,m]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(m,()=>e.box(p,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let p=+n[1];e.kind=9,p===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),p===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,p===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,f(),p===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function Tx(n,t,e,i,s){let r=new Vn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new Dn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Sr),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var Xd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},qd={},Ax=n=>qd[n]||(qd[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Ht(n)));function Yd(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=wi(5+t),f=[],u=new Ne,h=new gn,d=new nt(0,1,0),p=new nt,x=new nt,m={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let U in g){let ot=Sx(U,t);U[0],m[U]=Tx(n,ot,e,g[U]),m[U].list=[]}let y=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],M=new Ht,_=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],b=U=>{let ot=[],at=0;for(let gt=0;gt<U.length;gt++){let H=U[gt],k=U[(gt+1)%U.length],tt=Math.hypot(k[0]-H[0],k[1]-H[1]);ot.push([H,k,tt,at]),at+=tt}return{o:ot,s:at}},w=_.map(b),v=(U,ot)=>{ot=(ot%U.s+U.s)%U.s;for(let[at,gt,H,k]of U.o)if(ot<=k+H){let tt=(ot-k)/H;return[at[0]+(gt[0]-at[0])*tt,at[1]+(gt[1]-at[1])*tt,Math.atan2(gt[0]-at[0],gt[1]-at[1])]}return[U.o[0][0][0],U.o[0][0][1],0]},S=(U,ot)=>(m[U].list.push(ot),f.push(ot),ot.k=U,ot.ph=l()*6.28,ot.s=ot.s||1,ot),I=1.12;for(let U=0;U<34;U++){let ot=w[U%w.length];S(["v0","v1","v0"][U%3],{lp:ot,d:l()*ot.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:I*(.94+l()*.1),c:y[U%5]})}for(let U=0;U<16;U++){let ot=U>>1,at=U%2?.62:-.62;S(U<4?"cav":U<10?"inf":"spr",{lp:w[0],d:-(ot*(U<4?2.3:1.35))-(U>=4?1.9:0)+20,v:1.55,off:at,s:U<4?1.2:1.25,sync:1})}for(let U=0;U<20;U++)S(U<12?"inf":"arc",{x:-20+U%4*1.35-(U<12,0),z:28.4+(U>>2)*1.25,ry:0,drill:U<12?1:0,s:1.22,sync:1});for(let U=0;U<9;U++)S("cav",{x:-31.4+U%3*1.9,z:28.6+(U/3|0)*2.5,ry:0,s:1.15});for(let U=0;U<12;U++)S("spr",{x:15.6+U%4*1.35,z:28.6+(U>>2)*1.35,ry:0,s:1.22,sync:1});for(let U=0;U<18;U++){let ot=(U+.5)/18*6.283,at=a.at(ot);Math.abs(at[0])<6&&at[1]>30||S(U%3?"spr":"arc",{wall:ot,v:.0022*(U%2?1:-1),s:1.15})}for(let U of[-1,1])S("spr",{x:U*2.1,z:40.4,ry:0,s:1.25}),S("inf",{x:U*3.3,z:7.9,ry:0,s:1.25});for(let U=0;U<8;U++)S("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let P=0,N=[],B=300,O=new Float32Array(B*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new Dn(O,4));let V=new Ce(i,s);V.frustumCulled=!1,V.renderOrder=2,n.add(V);let K=0;return{workers(U){m.v2.list=m.v2.list.filter(ot=>!ot.wk),f.splice(0,f.length,...f.filter(ot=>!ot.wk)),U.forEach(([ot,at,gt,H],k)=>S("v2",{x:ot,z:at,ry:gt,y:H,wk:1,s:I,c:y[k%5]}))},wallH(U){K=U},tick(U,ot){let at=0;for(let gt in m){let H=m[gt],k=H.list,tt=Xd[gt]&&c?c(Xd[gt]):null;if(H.m.count=tt?0:k.length,tt&&tt.bas(),k.forEach((L,et)=>{let Q=L.x,mt=L.z,yt=L.ry||0,A=L.y||0,ht=0,$=0,W=0;if(L.lp){L.d+=L.v*ot;let dt=v(L.lp,L.d),Bt=L.v<0?Math.PI:0;L.a==null&&(L.a=dt[2]+Bt);let Wt=dt[2]+Bt-L.a;Wt=Math.atan2(Math.sin(Wt),Math.cos(Wt)),L.a+=Wt*Math.min(1,ot*5),yt=L.a,Q=dt[0]+Math.cos(dt[2])*L.off,mt=dt[1]-Math.sin(dt[2])*L.off,ht=.55,W=Math.abs(L.v)*(gt==="cav"?4.6:5.6)}else if(L.wall!=null){L.wall+=L.v*ot;let dt=a.at(L.wall),Bt=a.at(L.wall+.002*Math.sign(L.v));Math.abs(dt[0])<6&&dt[1]>30&&(L.v=-L.v),Q=dt[0],mt=dt[1],yt=Math.atan2(Bt[0]-dt[0],Bt[1]-dt[1]),A=K,ht=.4,W=5}else L.wk?$=1:L.drill?$=.7:L.gr&&(ht=0);if(A+=L.wk||L.drill||L.lp?0:Math.abs(Math.sin(U*1.6+L.ph))*.02,tt){let dt=L.ph*.4,Bt=L.wk?0:L.drill||gt==="arc"&&!L.lp&&L.wall==null?(U+(L.drill?0:(et>>2)*.35))%2.5:9;tt.ekle(Q,(L.y||0)+(L.wall!=null?K:0)+.04,mt,yt,L.s*.86,L.wk?"sal":L.lp||L.wall!=null?"yur":Bt<1.35?"sal":L.drill?"haz":"dur",L.lp||L.wall!=null?U*Math.max(.75,Math.abs(L.v)*.62)+(L.sync?0:dt):L.wk?U+L.ph:Bt<1.35?Bt:U+dt,L.c?Ax(L.c):null)}else H.m.setMatrixAt(et,u.compose(p.set(Q,A+.04,mt),h.setFromAxisAngle(d,yt),x.setScalar(L.s)));let J=L.sync?0:L.ph;H.an[et*4]=J,H.an[et*4+1]=W,H.an[et*4+2]=ht,H.an[et*4+3]=$,L.c&&!L.cs&&H.m.setColorAt(et,M.set(L.c)),at<B&&A<1&&(O[at*4+3]=A+.1,O[at*4]=Q+.12,O[at*4+1]=mt-.06,O[at*4+2]=(gt==="cav"?2.1:1.05)*L.s,at++)}),tt){tt.son();continue}H.m.instanceMatrix.needsUpdate=!0,H.attr.needsUpdate=!0,H.m.instanceColor&&(H.m.instanceColor.needsUpdate=!0)}i.instanceCount=at,i.attributes.ip.needsUpdate=!0},dispose(){for(let U in m)n.remove(m[U].m),m[U].m.geometry.dispose(),m[U].m.dispose();n.remove(V)}}}var Os={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var Fn=null,Ma=null,Ir=null,ba=!0,_u=0,Kd="",Mu={},bu={},wu={},Ex={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Jn={kur(n,t){Kd=n,ba=t;let e=()=>{ba&&Jn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{Fn&&(document.hidden?Fn.suspend():ba&&Fn.resume())})},uyan(){try{if(!Fn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Fn=new n,Ir=Fn.createGain();let t=Fn.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Ir.gain.value=.85,Ir.connect(t),t.connect(Fn.destination)}Fn.state==="suspended"&&Fn.resume(),_u||(_u=1,fetch(Kd).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>Fn.decodeAudioData(n,t,e))).then(n=>{Ma=n;for(let t in wu)Jn.dongu(t,wu[t])}).catch(n=>{console.error(n),setTimeout(()=>_u=0,5e3)}))}catch(n){console.error(n)}},acik:()=>ba,ayar(n){ba=n,n&&Jn.uyan(),Ir&&Ir.gain.setTargetAtTime(n?.85:0,Fn.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!Ma||!ba||!Os[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=Fn.currentTime;if(Mu[s]&&r-Mu[s]<(Ex[s]||.03))return;Mu[s]=r;let a=Fn.createBufferSource(),o=Fn.createGain();a.buffer=Ma,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;Fn.createStereoPanner&&e&&(c=Fn.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Ir),a.start(0,Os[n][0],Os[n][1]+.05)},dongu(n,t){if(wu[n]=t,!Ma)return;let e=bu[n];if(!e){if(t<.01)return;let i=Fn.createBufferSource(),s=Fn.createGain();i.buffer=Ma,i.loop=!0,i.loopStart=Os[n][0],i.loopEnd=Os[n][0]+Os[n][1],s.gain.value=0,i.connect(s),s.connect(Ir),i.start(0,Os[n][0]+Math.random()*Os[n][1]),e=bu[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,Fn.currentTime,.5))},durum:()=>({ac:Fn&&Fn.state,buf:!!Ma,d:Object.fromEntries(Object.entries(bu).map(([n,t])=>[n,t.v]))})};var mn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new nt(0,1,0)}};async function zs(n){if(mn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new Ji(r,e,e,12);a.format=ri,a.wrapS=a.wrapT=hs,a.minFilter=Un,a.magFilter=vn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,mn.tC.value=a}async function Hi(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Cx(e)}function Cx(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(f,u)=>{let[h,d]=i.off[f];return new u(n.slice(s+h,s+h+d*u.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)};if(i.uv&&(a.uv=r("uv",Uint16Array)),!i.fr)return{H:i,g:a};let o=r("an",Uint16Array),c=i.nb*3,l=new Qi(o,c,i.fr,ri,hi);return l.minFilter=l.magFilter=vn,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var Su=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,Tu="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",jd={v:n=>n.replace("#include <common>",`#include <common>
`+Su).replace("#include <beginnormal_vertex>",Tu+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},Zd=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function Rx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new sn(...n.H.lo,n.H.s)},uW:{value:new Le(n.H.nb*3,n.H.fr)},uGl:{value:new Ht(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new ln({shadowSide:Ke});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,mn),c.vertexShader=jd.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+Zd).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new Us({depthPacking:ua,side:Ke});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+Su).replace("#include <begin_vertex>",Tu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}function Ix(n,{tU:t=null,gl:e="#ffb347",kb:i=.01,ts:s}={}){let r={tB:{value:n.tb},uQ:{value:new sn(...n.H.lo,n.H.s)},uW:{value:new Le(n.nb*3,n.fr)},uGl:{value:new Ht(e)},uTs:{value:s||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:{value:t}},a=!!n.H.uv,o=new Qs({shadowSide:Ke,alphaToCoverage:!!t,side:Ke,roughness:.8,metalness:0});o.onBeforeCompile=l=>{Object.assign(l.uniforms,r,mn),l.vertexShader=jd.v(l.vertexShader),a&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU; varying vec2 vUg; float gR,gMt;
`+Zd).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${a?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?normalize(vNormal):kab(-vViewPosition,normal,gTx.g,gM>9.5?${(i*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(i*.5).toFixed(4)}:${(i*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); } if(gM>11.5&&gM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;")},o.customProgramCacheKey=()=>"canliG"+(a?1:0)+i;let c=new Us({depthPacking:ua,side:Ke});return c.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+Su).replace("#include <begin_vertex>",Tu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},c.customProgramCacheKey=()=>"canliD",{m:o,d:c}}var Si=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new bi,s=t.g,r=(c,l,f)=>new pn(c,l,f);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,i.setAttribute("normal",i.attributes.rn),this.a=["iA","iB","iC"].map(c=>{let l=new Dn(new Float32Array(this.max*4),4);return l.setUsage(Sr),i.setAttribute(c,l),l}),i.instanceCount=0,s.uv&&i.setAttribute("ru",r(s.uv,2,!0)),e.ar&&i.setDrawRange(e.ar[0],e.ar[1]);let{m:a,d:o}=e.g?Ix(t,e):Rx(t,e);this.mesh=new Ce(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,f,u,h=0){if(this.n>=this.max)return;let d=this.n++*4,[p,x,m]=this.a;p.array[d]=t,p.array[d+1]=e,p.array[d+2]=i,p.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=f>0?this.kare(c,l):0,x.array[d+3]=f||0,m.array[d]=u?u[0]:1,m.array[d+1]=u?u[1]:1,m.array[d+2]=u?u[2]:1,m.array[d+3]=h}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},ns=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var Pn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Wi="50892e7",wo=38,bo=6,$e=(n,t,e)=>Math.max(t,Math.min(e,n)),_n=(n,t,e)=>(e=$e((e-n)/(t-n),0,1),e*e*(3-2*e)),$d=(()=>{let n=wo-bo,t=Math.PI*bo/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=wo;else{let f=(o-2*n)/bo;c=n+Math.sin(f)*bo,l=n+Math.cos(f)*bo}for(let f=0;f<a;f++)[c,l]=[l,-c];return[c,l]}}})(),Xi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Ts=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Xi(e,i)*(1-a)+Xi(e+1,i)*a)*(1-o)+(Xi(e,i+1)*(1-a)+Xi(e+1,i+1)*a)*o},hr=(n,t)=>Ts(n,t)*.55+Ts(n*2.1+9,t*2.1)*.3+Ts(n*4.3,t*4.3+5)*.15,ui=[-23.6,-14.4,5.4,8],kl=[-66,44,21,26],Gs=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},Dl=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Bs=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=_n(43,62,e),r=s*((hr(n*.05+3,t*.05)-.42)*9)+_n(78,135,i)*(hr(n*.035,t*.035+8)*40-4)+(hr(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=_n(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=_n(.45,-.35,c);r=r*(1-_n(1.1,.2,c))-l*2.4};return o(Gs(n,t,ui)),o(Gs(n,t,kl)),o(Dl(n,t)),r};var Jd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Ul=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new Ji(a,e,e,i);return o.format=ri,o.colorSpace=ni,o.wrapS=o.wrapT=hs,o.minFilter=Un,o.magFilter=vn,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},So=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),wn={tA:{value:null},tG:{value:null},mA:{value:Al.map(n=>new nt(...n))},mG:{value:fu.map(n=>new nt(...n))},uSD:{value:new nt(0,1,0)}};async function tp(n="",t=1){if(wn.tA.value)return;let[e,i,s]=await Promise.all([So(n+"doku.webp?v="+Wi),So(n+"zemin.webp?v="+Wi),So(n+"agac.webp?v="+Wi),Nd(n+"kit.bin?v="+Wi),Bd(n,Wi,ve,t)]),r=xi.tT.value=new jn(s);r.colorSpace=ni,r.generateMipmaps=!0,r.minFilter=Un,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,wn.tA.value=Ul(e,5,t?512:256,Ar.length),wn.tG.value=Ul(i,2,t?1024:512,fu.length)}var ve={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Ei=(n,t,e=ve.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:ve.time,uN:ve.night,uS:e,tA:wn.tA,mA:wn.mA,uSD:wn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${Ar.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${je.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${je.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${je.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),Au={std:Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std"),inst:Ei(new ln({vertexColors:!0}),"inst"),char:Ei(new ln({vertexColors:!0}),"char")},xi={uF:{value:new Le(170,460)},uB:{value:1},tT:{value:null},ag:{value:du.map(n=>new sn(...n))},uT:ve.time,uN:ve.night,uS:ve.snow,fg:{value:new Ht}},Vs={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},Lx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},ep=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${du.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,kx=new si({uniforms:xi,side:Ke,alphaToCoverage:!0,blending:rr,blendEquation:Di,blendSrc:vs,blendDst:ar,blendSrcAlpha:ar,blendDstAlpha:vs,vertexShader:ep.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Dx=new si({uniforms:xi,side:Ke,vertexShader:ep.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function ur(n){let t=new bi,e=new In(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,f,u,h,d,p],x)=>{let m=Lx[o],g=Xi(c,f);m&&g>.45&&(o=m[Math.floor((g-.45)/.5501*m.length)]),s.set([c,l,f,u],x*4),r.set([Vs[o][p?1:0],Vs[o][1],h,d],x*4)}),t.setAttribute("it",new Dn(s,4)),t.setAttribute("iu",new Dn(r,4)),t.instanceCount=i;let a=new Ce(t,kx);return a.customDepthMaterial=Dx,a.castShadow=!0,a.frustumCulled=!1,a}var Qd={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function Ux(n,t){let e=new Nn(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=je.yaprak,e.ball(s,r,a,o,Fe(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Fe(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Qd[n]){let s=Qd[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=je.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=Fe("#33583a","#6b8f4f",a*.8),f=9,u=e.r();for(let h=0;h<f;h++){let d=(h+u)/f*6.283,p=(h+1+u)/f*6.283,x=(d+p)/2,m=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[Fe(l,"#1d3a24",.35),Fe(l,"#1d3a24",.3),l],0,0,0,[m,m,m+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(p)*o*.84,c+.12,Math.cos(p)*o*.84],[0,c+1.3,0],[Fe(l,"#1d3a24",.3),Fe(l,"#1d3a24",.35),Fe(l,"#ffffff",.05)],0,0,0,[m,m,m+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let f=s+o*l*.13,u=r+.56;e.beam([s,r,0],[f,u,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=f,r=u}let c=10;for(let l=0;l<c;l++){let f=l/c*6.283+t,u=l%2?.45:.15,h=Fe("#4b7a35","#8fae4e",e.r()),d=[s,r,0],p=.1;for(let x=1;x<=5;x++){let m=x/5,g=m*2.1,y=r+u*Math.sin(m*2.2)*1.2-m*m*1.25,M=[s+Math.sin(f)*g,y,Math.cos(f)*g],_=x===5?.02:.34*Math.sin(m*2.4+.4),b=Math.cos(f),w=-Math.sin(f),v=1.1+m*.9;for(let S of[-1,1]){let I=d,P=M,N=[M[0]+b*_*S,M[1]-.14,M[2]+w*_*S],B=[d[0]+b*p*S,d[1]-.06,d[2]+w*p*S],O=S>0?h:Fe(h,"#2a5a20",.25);e.quad(I,P,N,B,O,[v,v,v,v]),e.quad(B,N,P,I,Fe(O,"#1f4a1a",.35),[v,v,v,v])}d=M,p=_}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=je.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=je.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,f=.5*Math.sin(c*2.3),u=.2*(1-c*.8),h=Math.sin(r)*l,d=Math.cos(r)*l,p=Fe("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let m=[h+Math.cos(r)*u*x+Math.sin(r)*.07,f-.03,d-Math.sin(r)*u*x+Math.cos(r)*.07],g=[h-Math.sin(r)*.06,f,d-Math.cos(r)*.06],y=[h+Math.sin(r)*.07,f+.02,d+Math.cos(r)*.07],M=[0,1,.1];e.tri(g,m,y,p,M,M,M,[.3,.3,.3]),e.tri(y,m,g,p,M,M,M,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,f=Math.sin(r)*.25,u=Math.cos(r)*.25,h=[0,1,0],d=Ze("#4f6a2c"),p=Ze("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+f,l,c+u],[d,d,p],h,h,h,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=je.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=je.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,f=Math.sin(r)*.16,u=Math.cos(r)*.16,h=.045,d=[0,1,0],p=Ze("#4f6e2a"),x=Ze("#9db458");for(let m of[1,-1]){let g=[o-Math.cos(r)*h*m,0,c+Math.sin(r)*h*m],y=[o+Math.cos(r)*h*m,0,c-Math.sin(r)*h*m];e.tri(g,y,[o+f,l,c+u],[p,p,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var np=100,wa=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function Nx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/np,a=wi(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,f,u,h,d)=>{let p=s.createRadialGradient(l,f,0,l,f,u),x=m=>`rgb(${[0,1,2].map(g=>g===h?Math.round(m*255):0).join()})`;p.addColorStop(0,x(d)),p.addColorStop(.55,x(d*.72)),p.addColorStop(1,x(0)),s.fillStyle=p,s.fillRect(l-u,f-u,2*u,2*u)};s.fillStyle="#f00";for(let[l,f,u,h]of wa)s.fillRect(l,f,u-l,h-f);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[f,u,h]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let p=0;p<12;p++)o(f+(a()-.5)*h*1.5,u+(a()-.5)*h*1.5,h*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let p=0;p<34;p++){let x=a()*4|0,m=(a()-.5)*2*h;o(f+(x<2?m:x===2?h:-h),u+(x<2?x?h:-h:m),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,f,u,h]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(u-l),f+a()*(h-f),1.3+a()*1.5,2,.4);for(let[l,f,u,h]of wa)for(let d=0;d<(u-l+h-f)*.8;d++){let p=a()*4|0;o(p<2?l+a()*(u-l):p===2?l:u,p<2?p?h:f:f+a()*(h-f),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let f=-3*Math.sin((l-40)*.06);o(f+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(f+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let f=l/90*6.283,u=1;for(let h=.8;h<1.5;h+=.01)if(Gs(ui[0]+Math.cos(f)*h*ui[2],ui[1]+Math.sin(f)*h*ui[3],ui)>.06){u=h;break}o(ui[0]+Math.cos(f)*u*ui[2],ui[1]+Math.sin(f)*u*ui[3],1+a()*.5,2,.8)}let c=new gs(i);return c.colorSpace=ai,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=Un,c}function Fx(n){let t=new Nn(8+n),e=gi[n];t.ao=0;let i=(r,a,o)=>wa.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));wa.forEach(([r,a,o,c],l)=>{for(let[f,u,h,d,p]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(h-f,d-u),m=0;for(;m<x-.2;){let g=Math.min(x-m,.62+t.r()*.6),y=(m+g/2)/x,M=f+(h-f)*y,_=u+(d-u)*y;!i(M,_,l)&&t.r()>.03&&s(M,_,p,g-.06),m+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;wa.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function ip(n,t={}){let e=t.q??1,i=new wl({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=Mr,i.shadowMap.autoUpdate=!1,i.toneMapping=no,i.toneMappingExposure=1.08;let s=new Mi,r=new Cn(28,1,4,700);s.fog=new ds("#c5dfeb",170,460),s.background=new Ht("#a9d3ee");let a=new pi("#fff0d0",3.1),o=new Gi("#cfe6ff","#a08c5c",1.75),c=new pi("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let f=new xs("#ff9a3c",0,26,1.6),u=new xs("#ffb860",0,30,1.6);f.position.set(0,2.4,19),u.position.set(0,4,8),s.add(f,u);let h=ve.tr.value=t.tr??0,d=t.lv||(()=>1),p={},x=null,m=null,g=0,y=!0,M=()=>{let F={...Pn};return h!==2&&delete F.trap,F},_=(F,lt,Tt,D={})=>new si({vertexShader:F,fragmentShader:lt,uniforms:Tt,transparent:!0,depthWrite:!1,...D}),b={tMap:{value:null},c0:{value:new Ht},c1:{value:new Ht},c2:{value:new Ht},rk:{value:new Ht},hi:{value:new Ht},sh:{value:new Ht("#d8c391")}},w=new ln({color:"#fff"});w.onBeforeCompile=F=>{Object.assign(F.uniforms,b,{uS:ve.snow,uT:ve.time,tG:wn.tG,mG:wn.mG,uTr:ve.tr}),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${np.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,S=new In(300,300,v,v).rotateX(-Math.PI/2),I=S.attributes.position,P=F=>{let lt=Math.sign(F),Tt=Math.abs(F)/150;return lt*150*(Tt*.55+Tt*Tt*.45)};for(let F=0;F<I.count;F++){let lt=P(I.getX(F)),Tt=P(I.getZ(F));I.setXYZ(F,lt,Bs(lt,Tt),Tt)}S.computeVertexNormals();let N=new Ce(S,w);N.receiveShadow=!0,N.frustumCulled=!1,s.add(N);let B={uT:ve.time,w0:{value:new Ht},w1:{value:new Ht},uN:ve.night,fg:{value:new Ht},uS:ve.snow},O=_("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,B),V=(F,lt,Tt,D,G,pt)=>{let z=new In(Tt-F,D-lt,G,pt).rotateX(-Math.PI/2).translate((F+Tt)/2,-.42,(lt+D)/2),rt=z.attributes.position,kt=new Float32Array(rt.count);for(let At=0;At<rt.count;At++)kt[At]=-.42-Bs(rt.getX(At),rt.getZ(At));z.setAttribute("dp",new pn(kt,1));let te=new Ce(z,O);te.renderOrder=1,s.add(te)};V(-31,-25,-16.5,-4,48,64),V(-94,10,-40,78,60,70),V(42,-150,74,150,32,200);let K=new In(1,1),ft=(F,lt,Tt)=>{let D=new bi;D.index=K.index,D.setAttribute("position",K.attributes.position),D.setAttribute("uv",K.attributes.uv),D.instanceCount=0;let G=new Ce(D,_(F,lt,{uT:ve.time,uN:ve.night},{blending:Tt?to:sr}));return G.frustumCulled=!1,G.renderOrder=3,s.add(G),{g:D,m:G,set(pt){let z=new Float32Array(pt.flat());D.setAttribute("ip",new Dn(z,4)),D.instanceCount=pt.length}}},U="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",at=ft(U+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),gt=ft(U+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),H=ft(U+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),k=ft("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),tt={value:new nt},L=ft(U.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);L.m.material.uniforms.uS=ve.snow,L.m.material.uniforms.uC=tt,L.m.material.uniforms.tT=xi.tT;{let F=wi(4);L.set(Array.from({length:e?900:420},()=>[F(),F(),F(),F()]))}let et=ft(U+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),Q=new bi,mt=_("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),yt=(F,lt)=>{let Tt=new Ce(F.done(),Au.std);return Tt.castShadow=Tt.receiveShadow=!0,lt&&Tt.position.set(...lt),Tt},A={};function ht(F){let lt=p[F];lt&&(s.remove(lt.grp),lt.grp.traverse(ee=>ee.geometry&&!ee.userData.ortak&&ee.geometry.dispose()));let[Tt,D,G,pt]=Pn[F],z=d(F),rt=new zn,kt;F==="wall"?kt=Wd(h,z,$d,()=>0):(kt=Fs(F,h,z,G,A[F]),rt.position.set(Tt,.02,D),rt.rotation.y=pt),rt.add(yt(kt));let te=[];for(let ee of kt.subs){let Xt=yt(ee.g);Xt.position.copy(ee.p);let Ft=new gn,ne=new nt,Ee=new nt;ee.m.decompose(ne,Ft,Ee),Xt.scale.copy(Ee),Xt.quaternion.copy(Ft),Xt.receiveShadow=!1,rt.add(Xt),te.push([Xt,new nt(...ee.ax),ee.sp])}if(kt.oak)for(let ee of ws([["ulu",kt.oak[0],kt.oak[1]+.1,kt.oak[2],kt.oak[3]*.92,1,1]],()=>.1))rt.add(ee);s.add(rt);let At=ee=>[ee[0]+(F==="wall"?0:Tt),ee[1],ee[2]+(F==="wall"?0:D),ee[3]];p[F]={grp:rt,spin:te,l:z,top:F==="wall"?6:kt.top,fires:kt.fires.map(At),smokes:kt.smokes.map(At),lamps:kt.lamps.map(At),workers:kt.workers.map(ee=>[ee[0]+Tt,ee[1]+D,ee[2]+pt,ee[3]||0]),born:0}}function $(){let F=[],lt=[],Tt=[],D=[];for(let G in p){for(let pt of p[G].fires)F.push(pt),Tt.push([pt[0],pt[1]+pt[3]*.6,pt[2],pt[3]*1.5]),pt[1]<4&&D.push([pt[0],0,pt[2],5+pt[3]*5]);p[G].smokes.forEach((pt,z)=>{for(let rt=0;rt<7;rt++)lt.push([pt[0],pt[1],pt[2],(rt/7+Xi(pt[0],pt[2]+z))%1])});for(let pt of p[G].lamps)Tt.push([pt[0],pt[1],pt[2],pt[3]*.9]),pt[1]<4&&D.push([pt[0],0,pt[2],7*pt[3]]);G!=="wall"&&p[G].l&&G!=="rally"&&D.push([Pn[G][0]+1,0,Pn[G][1]+Pn[G][2]*.7,Pn[G][2]*2.1])}at.set(F.length?F:[[0,-50,0,0]]),gt.set(lt.length?lt:[[0,-50,0,0]]),H.set(Tt),k.set(D),m&&m.wallH(p.wall?[0,1.6,1.9,3.15,3.55,3.95][Rr(p.wall.l)]:0),m&&m.workers(Object.values(p).flatMap(G=>G.workers)),i.shadowMap.needsUpdate=!0}let W=[],J=null;function dt(){W.forEach(Ot=>{s.remove(Ot),Ot.userData.ortak||Ot.geometry.dispose(),Ot.dispose&&Ot.dispose()});let F=[],lt=[],Tt=[[],[],[],[],[]];W=[];let D=Jd[h],G=wi(99+h),pt={},z=(Ot,se,ie,_e,de)=>{if(xa[Ot]){lt.push(...Cr(Ot,se,de??Bs(se,ie),ie,_e*xa[Ot],G,Bs));return}if(Vs[Ot]){F.push([Ot,se,de??Bs(se,ie)-.04,ie,_e*Vs[Ot][2]*(.92+G()*.16),G()<.5?1:-1,.9+G()*.16]);return}if(_o[Ot]){lt.push([Ot,se,de??Bs(se,ie)-.03,ie,_e*_o[Ot]*(.85+G()*.3),1,.9+G()*.2]);return}if(Ot==="rock"||Ot==="dikili"){let fn=Ot==="dikili"?4:[0,1,2,3,1,0][Math.floor(G()*6)];Tt[fn].push([se,de??Bs(se,ie)-.05,ie,_e*(Ot==="rock"?1.9:1.55),G()*6.28]);return}let Jt=G()<.5?0:1,Qe=Ot+Jt;(pt[Qe]=pt[Qe]||[]).push([se,de??Bs(se,ie)-.04,ie,_e,G()*6.28])},rt=M(),kt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],te=(Ot,se,ie)=>{if(kt.some(_e=>Ot>_e[0]-ie*.3&&Ot<_e[2]+ie*.3&&se>_e[1]-ie*.3&&se<_e[3]+ie*.3))return!1;for(let _e in rt){let[de,Jt,Qe]=rt[_e];if(_e!=="wall"&&Math.abs(Ot-de)<Qe+ie&&Math.abs(se-Jt)<Qe+ie)return!1}return!0},At=(Ot,se,ie)=>[...wa,[-5.6,13.4,5.6,24.6]].some(de=>Ot>de[0]-ie&&Ot<de[2]+ie&&se>de[1]-ie&&se<de[3]+ie);for(let Ot=0;Ot<7;Ot++){let se=Ot/7*6.283+.2,ie=28.4+Math.sin(se)*3.1,_e=27.8+Math.cos(se)*3.1;Tt[Ot%2?4:3].push([ie,0,_e,Ot%2?1.35:1.8,se+Math.PI])}Tt[0].push([28.4,0,27.8,3.4,.4]);for(let Ot=0;Ot<22;Ot++){let se=G()*6.283,ie=48+G()*55,_e=Math.cos(se)*ie,de=Math.sin(se)*ie;if(!(Math.max(Math.abs(_e),Math.abs(de))<45||Dl(_e,de)<.5||Gs(_e,de,kl)<.2||de>36&&Math.abs(_e)<6)){z("dikili",_e,de,1+G()*1.1);for(let Jt=0;Jt<3;Jt++)z("rock",_e+(G()-.5)*5,de+(G()-.5)*5,.7+G()*.8)}}for(let[Ot,se]of[[4.6,40.6],[-4.6,40.6]])z("dikili",Ot,se,.95);{let Ot=(se,ie,_e,de,Jt)=>{for(let Qe=0,fn=0;Qe<se*14&&fn<se;Qe++){let Ut=G()*6.283,Wn=_e+G()*(de-_e),Ti=de<50,Xn=Ti?(G()-.5)*68:Math.cos(Ut)*Wn,Ve=Ti?(G()-.5)*68:Math.sin(Ut)*Wn;(Ti?!te(Xn,Ve,1.1)||At(Xn,Ve,.8)||Gs(Xn,Ve,ui)<.25:Math.max(Math.abs(Xn),Math.abs(Ve))<45||Dl(Xn,Ve)<.5||Gs(Xn,Ve,kl)<.2||Ve>36&&Math.abs(Xn)<6)||(z(ie[Math.floor(G()*ie.length)],Xn,Ve,Jt*(.8+G()*.4)),fn++)}};Ot(9,["kayalar","kutukler"],0,1,.8),Ot(h===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Ot(26,["kayalar","kayalar","kutukler"],48,110,1.1),h!==1&&Ot(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),h===0&&(z("magara",-52,-30,1.6),z("magara",48,34,1.4),z("buz",-29.2,-21.5,.62),z("buz",-18.6,-5.6,.55))}let ee=wo-2.9;for(let Ot=-ee+2;Ot<=ee-2;Ot+=2.7){let se=()=>(G()-.5)*.5,ie=D.row[Math.floor((Ot+60)/9.5)%3];z(ie,Ot+se(),-ee+se(),.6+G()*.14),z(ie,-ee+se(),Ot+se(),.6+G()*.14),Math.abs(Ot)>5&&z(G()<.35?D.row[2]:"bush",Ot+se(),ee+se()-.2,G()<.5?.5:.6),z(G()<.35?D.row[1]:"bush",ee+se()-.2,Ot+se(),.52)}for(let[Ot,se,ie]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let _e=se;_e<ie;_e+=2.6)for(let de of[-1,1]){let Jt=Ot?de*3.1:_e,Qe=Ot?_e:de*3.1;te(Jt,Qe,-.4)&&z("bush",Jt,Qe,.8)}for(let Ot=0;Ot<260;Ot++){let se=(G()-.5)*70,ie=(G()-.5)*70;!te(se,ie,.9)||At(se,ie,1)||Gs(se,ie,ui)<.3||hr(se*.16+5,ie*.16)>.52&&z(G()<.7?D.trees[Math.floor(G()*8)]:"bush",se,ie,.6+G()*.22)}for(let Ot=0;Ot<(e?1500:600);Ot++){let se=(G()-.5)*90,ie=(G()-.5)*90;if(!te(se,ie,.12)||At(se,ie,.1)||Gs(se,ie,ui)<.12||Math.abs(Math.max(Math.abs(se),Math.abs(ie))-wo)<1.9)continue;let _e=G();_e<.82?z("grass",se,ie,.8+G()*.6):_e<.92?z(h===1?"grass":"flower",se,ie,.7+G()*.4):_e<.965?z("rock",se,ie,.4+G()*.5):h===1?z("rock",se,ie,.6+G()*.4):z("fern",se,ie,.8+G()*.5)}if(h!==1)for(let[Ot,se]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])te(Ot,se,.3)&&z("stump",Ot,se,.95);for(let Ot=0;Ot<26;Ot++){let se=G()*6.283,ie=ui[0]+Math.cos(se)*ui[2]*1.16,_e=ui[1]+Math.sin(se)*ui[3]*1.12;if(te(ie,_e,-.6)){let de=G();z(de<.4?"rock":de<.8?"reed":"bush",ie,_e,de<.4||de>=.8?.4+G()*.4:.8+G()*.4)}}for(let Ot=0;Ot<(e?1500:800);Ot++){let se=G()*6.283,ie=47+Math.pow(G(),.8)*95,_e=Math.cos(se)*ie*1.02,de=Math.sin(se)*ie;if(Math.max(Math.abs(_e),Math.abs(de))<45||Dl(_e,de)<.5||Gs(_e,de,kl)<.2||de>36&&Math.abs(_e+3*Math.sin((de-40)*.06))<5||hr(_e*.06,de*.06+20)<.43&&G()<.85)continue;let Qe=Bs(_e,de);Qe>17||z(G()<.9?D.trees[Math.floor(G()*8)]:G()<.5?"rock":"bush",_e,de,.85+G()*.5,Qe-.1)}let Xt=new Ne,Ft=new gn,ne=new nt(0,1,0),Ee=new Ht;{let Ot=e?60:44,se=F.filter(de=>Er[de[0]]&&Math.hypot(de[1],de[3])<Ot),ie=F.filter(de=>!se.includes(de)),_e=ur(ie);for(let de of[...ws(se,G),...ws(lt.filter(Jt=>Jt[0]==="bush"||!_o[Jt[0]]),G),...ws(lt.filter(Jt=>Jt[0]!=="bush"&&_o[Jt[0]]),G,!1)])s.add(de),W.push(de);s.add(_e),W.push(_e),et.set(h===2?F.filter(de=>de[0]==="kiraz"&&Math.abs(de[1])<40&&Math.abs(de[3])<40).flatMap(de=>[0,1,2,3].map(Jt=>[de[1]+(Xi(Jt,de[1])-.5)*3,Xi(de[3],Jt),de[3]+(Xi(de[1],Jt)-.5)*3,3+Jt*.4])):[[0,0,0,-50]])}Tt.forEach((Ot,se)=>{if(!Ot.length)return;let ie=new Vn(yo(se,h===1),gu,Ot.length),_e=new Ht(h===1?"#fff0d8":h===2?"#e8efdf":"#e6edf5");ie.customDepthMaterial=lr,ie.userData.ortak=1,Ot.forEach(([de,Jt,Qe,fn,Ut],Wn)=>{ie.setMatrixAt(Wn,Xt.compose(new nt(de,Jt,Qe),Ft.setFromAxisAngle(ne,Ut),new nt(fn,fn*(.9+G()*.25),fn))),ie.setColorAt(Wn,Ee.copy(_e).multiplyScalar(.95+G()*.3))}),ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),W.push(ie)});for(let Ot in pt){let se=Ot.slice(0,-1),ie=new Vn(Ux(se,+Ot.slice(-1)),Au.inst,pt[Ot].length);pt[Ot].forEach(([_e,de,Jt,Qe,fn],Ut)=>{ie.setMatrixAt(Ut,Xt.compose(new nt(_e,de,Jt),Ft.setFromAxisAngle(ne,fn),new nt(Qe,Qe*(.92+G()*.2),Qe)));let Wn=.86+G()*.26;ie.setColorAt(Ut,se==="grass"||se==="reed"?Ee.set((Fe(D.g1,"#ffffff",.25).map,"#fff")).setRGB(h===1?1.25:Wn,h===1?1:Wn,h===1?.7:Wn):se==="rock"?Ee.set(D.rock).multiplyScalar(1.9):Ee.setRGB(Wn,Wn,Wn*.95))}),ie.castShadow=!["grass","flower","fern","reed"].includes(se),ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),W.push(ie)}}function Bt(){let F=Jd[h],lt=ve.night.value;b.c0.value.set(F.g0),b.c1.value.set(F.g1),b.c2.value.set(F.g2),b.rk.value.set(F.rock),b.hi.value.set(F.hi),B.w0.value.set(F.w0),B.w1.value.set(F.w1);let Tt=new Ht(F.sky).lerp(new Ht("#0e1a35"),lt),D=new Ht(F.fog).lerp(new Ht("#142240"),lt);s.background.copy(Tt.lerp(D,.6)),s.fog.color.copy(D),B.fg.value.copy(D),xi.fg.value.copy(D),a.color.set("#fff0d2").lerp(new Ht("#7fa4ff"),lt),a.intensity=3.1*(1-lt)+.95*lt,o.intensity=1.75*(1-lt)+.62*lt,o.color.set("#d2e8ff").lerp(new Ht("#5a76c8"),lt),o.groundColor.set(h===1?"#c09a5c":"#9a9a5c").lerp(new Ht("#28305a"),lt),c.intensity=.5*(1-lt)+.06*lt,f.intensity=26*(.25+lt*2.2),u.intensity=60*lt}let Wt=0,re={},le=F=>{let lt="u"+h+F;return re[lt]?re[lt].mesh?re[lt]:null:(re[lt]={},Promise.all([Hi(lt+".bin?v="+Wi),zs("canli.webp?v="+Wi)]).then(([Tt])=>{let D=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+lt[1]],G=new Si(Tt,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),pt=G.ekle;G.ekle=(z,rt,kt,te,At,ee,Xt,Ft)=>pt.call(G,z,rt,kt,te,At,ee,Xt,0,0,0,Ft||D,0),s.add(G.mesh),re[lt]=G}).catch(Tt=>{console.error(Tt)}),null)};function $t(){for(let F in re)re[F].mesh&&(re[F].mesh.visible=!1);b.tMap.value&&b.tMap.value.dispose(),b.tMap.value=Nx(h,M(),e?2048:1024),J&&(s.remove(J),J.geometry.dispose()),J=yt(Fx(h)),s.add(J);for(let F in p)F in M()||(s.remove(p[F].grp),delete p[F]);for(let F in M())ht(F);dt(),m&&m.dispose(),m=Yd(s,h,Au.char,{blobG:Q,blobM:mt,quad:K,WALL:$d,HS:wo,asker:le}),$(),Bt()}let j={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},Nt=()=>{j.td=$e(j.td,34,210),j.tx=$e(j.tx,-36,36),j.tz=$e(j.tz,-36,40),j.tp=$e(j.tp,.42,1.2)},Lt=()=>{let F=Math.cos(j.p)*j.d;r.position.set(j.x+Math.sin(j.a)*F,Math.sin(j.p)*j.d,j.z+Math.cos(j.a)*F),r.lookAt(j.x,1,j.z)},wt=new Map,R=0,ut=0,it=0,It=0,Et=(F,lt)=>{let Tt=2*Math.tan(r.fov*Math.PI/360)*j.d/n.clientHeight,D=-F*Tt,G=-lt*Tt/Math.sin(j.p),pt=Math.sin(j.a),z=Math.cos(j.a);return[D*z+G*pt,-D*pt+G*z]},fe=null;n.addEventListener("pointerdown",F=>{if(!fe){try{n.setPointerCapture(F.pointerId)}catch{}wt.set(F.pointerId,[F.clientX,F.clientY]),wt.size===1&&(R=0),ut=it=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",F=>{let lt=wt.get(F.pointerId);if(!lt)return;let Tt=[F.clientX,F.clientY];if(wt.size===1){let D=Tt[0]-lt[0],G=Tt[1]-lt[1];if(R+=Math.abs(D)+Math.abs(G),R<7)return;if(F.buttons===2||F.shiftKey)j.ta-=D*.006,j.tp+=G*.004;else{let[pt,z]=Et(D,G);j.tx+=pt,j.tz+=z,j.x+=pt,j.z+=z,ut=pt,it=z}}else{R=99;let D=[...wt.entries()].find(([ee])=>ee!==F.pointerId)[1],G=Math.hypot(lt[0]-D[0],lt[1]-D[1]),pt=Math.hypot(Tt[0]-D[0],Tt[1]-D[1]),z=Math.atan2(lt[1]-D[1],lt[0]-D[0]),rt=Math.atan2(Tt[1]-D[1],Tt[0]-D[0]);G>8&&pt>8&&(j.td*=G/pt);let kt=rt-z;kt>3&&(kt-=6.283),kt<-3&&(kt+=6.283),j.ta+=kt;let[te,At]=Et((Tt[0]-lt[0])/2,(Tt[1]-lt[1])/2);j.tx+=te,j.tz+=At}wt.set(F.pointerId,Tt),Nt()});let zt=F=>{if(wt.has(F.pointerId)){if(wt.delete(F.pointerId),F.type==="pointerup"&&R<7&&!wt.size){let lt=n.getBoundingClientRect(),Tt=T(F.clientX-lt.left,F.clientY-lt.top);t.tap&&t.tap(Tt)}wt.size&&(R=99)}};n.addEventListener("pointerup",zt),n.addEventListener("pointercancel",zt),n.addEventListener("contextmenu",F=>F.preventDefault()),n.addEventListener("wheel",F=>{F.preventDefault(),!fe&&(j.td*=Math.exp(F.deltaY*.0012),Nt())},{passive:!1});let Vt=new nt,C=(F,lt,Tt)=>(Vt.set(F,lt,Tt).project(r),[(Vt.x*.5+.5)*n.clientWidth,(-Vt.y*.5+.5)*n.clientHeight,Vt.z]);function T(F,lt){let Tt=null,D=1;for(let G in p){let[pt,z,rt]=Pn[G],kt=Math.min(p[G].top,9),te=C(pt,kt*.4,z),At=C(pt+Math.cos(j.a)*rt,kt*.4,z-Math.sin(j.a)*rt),ee=Math.hypot(At[0]-te[0],At[1]-te[1]),Xt=Math.hypot((F-te[0])/ee,(lt-te[1])/(ee*.9));Xt<D&&(D=Xt,Tt=G)}return Tt}let Y=()=>{let F=n.clientWidth,lt=n.clientHeight;!F||!lt||(i.setSize(F,lt,!1),r.aspect=F/lt,r.updateProjectionMatrix())};new ResizeObserver(Y).observe(n),Y(),$t(),Lt();let Dt=performance.now(),Pt=0,Yt=0,Qt=0;function Ct(F){if(t.elle||(g=requestAnimationFrame(Ct)),!y)return;let lt=Math.min(.1,(F-It)/1e3||.016);It=F;let Tt=ve.time.value=(F-Dt)/1e3;if(Qt++,fe){fe.kare(lt,F,Tt);return}if(wn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(Wt-=lt)<0){Wt=.3+Math.random()*.4;let G=ve.night.value,pt=ve.snow.value;if(Jn.dongu("d_ruzgar",.08+pt*.24),Jn.dongu("d_kus",(1-pt)*(1-G)*.34),Jn.dongu("d_gece",(1-pt)*G*.3),G<.5&&Math.random()<.5){let z=Pn.smith;if(z){let rt=Math.hypot(z[0]-j.x,z[1]-j.z);Jn.cal("cekic",.22*Math.max(0,1-rt/(j.d*.6+10)),0,1)}}}mn.uT.value=Tt,mn.uN.value=ve.night.value,mn.uSD.value.copy(wn.uSD.value),wt.size||(j.tx+=ut,j.tz+=it,ut*=.92,it*=.92,Nt());let D=1-Math.exp(-lt*11);for(let G of["x","z","d","a","p"])j[G]+=(j["t"+G]-j[G])*D;if(Lt(),Math.abs(Pt-ve.night.value)>.002&&(ve.night.value+=(Pt-ve.night.value)*Math.min(1,lt*2.2),Bt()),Math.abs(Yt-ve.snow.value)>.002){let G=ve.snow.value;ve.snow.value+=(Yt-G)*Math.min(1,lt*1.6),G>.5!=ve.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let G in p){let pt=p[G];for(let[z,rt,kt]of pt.spin)z.rotateOnAxis(rt,kt*lt);if(pt.born){let z=(F-pt.born)/620;if(z<1){let rt=1+.16*Math.sin(z*Math.PI)*(1-z)-Math.pow(1-z,4)*.5;pt.grp.scale.set(2-rt,rt,2-rt)}else pt.grp.scale.set(1,1,1),pt.born=0}}f.intensity=26*(.25+ve.night.value*2.2)*(1+.14*Math.sin(Tt*11)*Math.sin(Tt*7.3)),tt.value.set(j.x+Math.sin(j.a)*8,0,j.z+Math.cos(j.a)*8),L.m.visible=ve.snow.value>.02,m&&m.tick(Tt,lt),i.render(s,r),t.frame&&t.frame(C,F)}return t.elle||(g=requestAnimationFrame(Ct)),{kare:Ct,sc:s,yeni(F){h=F,ve.tr.value=F;for(let lt in A)delete A[lt];$t()},ic:{wm:O,WU:B,smat:_,look:Bt},alt(F){fe=F,wt.clear(),ut=it=0,F||(Bt(),Y(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:Y,C:j,S:p,re:i,SLOT:Pn,scr:C,pick:T,stage:Rr,lim:Nt,set(F){if(F.lv&&(d=F.lv),F.tr!=null&&F.tr!==h)h=F.tr,ve.tr.value=h,$t();else if(F.lv){let lt=0;for(let Tt in M())(!p[Tt]||p[Tt].l!==d(Tt))&&((p[Tt]?Rr(p[Tt].l):-1)!==Rr(d(Tt))&&!A[Tt]?(ht(Tt),p[Tt].born=performance.now(),lt=1):p[Tt].l=d(Tt));lt&&$()}F.night!=null&&(Pt=+F.night),F.snow!=null&&(Yt=F.snow?1:0)},insa(F,lt){["wall","rally","trap"].includes(F)||!p[F]||!!A[F]==!!lt||(A[F]=lt?1:0,ht(F),p[F].born=performance.now(),$())},focus(F,lt){let[Tt,D,G]=Pn[F];j.tx=Tt+.5,j.tz=D+.5,j.td=lt||Math.max(46,G*11),ut=it=0,Nt()},live(F){y=F},frames:()=>Qt,info:()=>i.info.render}}var Eu=[[.1192,.1609,.0346],[.0676,.0696,.0214],[.2025,.1899,.1227],[.2468,.2321,.203],[.6221,.4162,.1964],[.3949,.1732,.0664],[.6831,.7427,.8219],[.2437,.1731,.1041]];function Cu(n){let{F:t,FW:e,FH:i,RX:s,RZ:r,TX:a,N:o,Y:c,tur:l}=n,f=2*c/o,u=o*o,h=(k,tt,L)=>k<tt?tt:k>L?L:k,d=(k,tt,L)=>(L=h((L-k)/(tt-k),0,1),L*L*(3-2*L)),p=(k,tt)=>{let L=Math.imul(k,374761393)+Math.imul(tt,668265263)|0;return L=Math.imul(L^L>>>13,1274126177),((L^L>>>16)>>>0)/4294967296},x=(k,tt)=>{let L=Math.floor(k),et=Math.floor(tt),Q=k-L,mt=tt-et,yt=Q*Q*Q*(Q*(Q*6-15)+10),A=mt*mt*mt*(mt*(mt*6-15)+10);return(p(L,et)*(1-yt)+p(L+1,et)*yt)*(1-A)+(p(L,et+1)*(1-yt)+p(L+1,et+1)*yt)*A},m=(k,tt)=>x(k,tt)*.53+x(k*2.03+9,tt*2.03+3)*.27+x(k*4.1+5,tt*4.1+7)*.13+x(k*8.2,tt*8.2)*.07,g=new Float32Array(u),y=new Float32Array(u),M=new Float32Array(u),_=new Float32Array(u),b=new Float32Array(8);for(let k=0;k<o;k++)for(let tt=0;tt<o;tt++){let L=k*o+tt,et=-c+tt*f,Q=-c+k*f,mt=et+(x(et*.07,Q*.07)-.5)*9+(x(et*.24+8,Q*.24)-.5)*3,yt=Q+(x(et*.07+40,Q*.07+9)-.5)*9+(x(et*.24,Q*.24+31)-.5)*3;if(Math.abs(et)>s||Math.abs(Q)>r){M[L]=-3,_[L]=1;continue}let A=(j,Nt)=>{let Lt=h((j+s)/a-.5,0,e-1.001),wt=h((Nt+r)/a-.5,0,i-1.001),R=Lt|0,ut=wt|0,it=Lt-R,It=wt-ut,Et=(ut*e+R)*8,fe=Et+e*8,zt=(1-it)*(1-It),Vt=it*(1-It),C=(1-it)*It,T=it*It;for(let Y=0;Y<8;Y++)b[Y]=t[Et+Y]*zt+t[Et+8+Y]*Vt+t[fe+Y]*C+t[fe+8+Y]*T};A(et,Q);let ht=1-d(.22,.55,b[7]),$=b[2],W=b[3],J=b[0];A(mt,yt);let dt=d(.36,.66,b[2]*.65+$*.35)*ht,Bt=d(.34,.8,b[3]*.6+W*.4)*ht,Wt=b[0]*.55+J*.45+(m(et*.2+5,Q*.2)-.5)*.1,re=d(.44,.66,Wt),le=1-d(.28,.46,Wt);_[L]=re,M[L]=Math.max(0,(m(et*.035+3,Q*.035)-.42)*2.6)*ht*le-re*3-d(.4,.47,Wt)*.3,b[5]>.4&&(M[L]+=d(.4,.8,b[5])*ht*le*(1-dt)*.7*Math.pow(1-Math.abs(2*x(et*.085+Q*.03,Q*.05)-1),2.2));let $t=Math.max(dt,Bt*.3)*le;$t>.02&&(y[L]=$t*(.75+.5*m(et*.05+70,Q*.05)))}let w=[];for(let k=o+1;k<u-o-1;k++)y[k]>0&&k%o&&k%o<o-1&&w.push(k);let v=w.length,S=new Int32Array(u).fill(-1),I=new Float32Array(u).fill(1e9),P=[[1,1],[-1,1],[o,1],[-o,1],[o+1,1.414],[o-1,1.414],[1-o,1.414],[-1-o,1.414]],N=new Int32Array(v);{let k=[],tt=[],L=(A,ht)=>{let $=k.length;for(k.push(A),tt.push(ht);$;){let W=$-1>>1;if(k[W]<=A)break;k[$]=k[W],tt[$]=tt[W],$=W}k[$]=A,tt[$]=ht},et=()=>{let A=tt[0],ht=k.pop(),$=tt.pop(),W=k.length;if(W){let J=0;for(;;){let dt=2*J+1;if(dt>=W||(dt+1<W&&k[dt+1]<k[dt]&&dt++,k[dt]>=ht))break;k[J]=k[dt],tt[J]=tt[dt],J=dt}k[J]=ht,tt[J]=$}return A},Q=A=>.3+1.9*x(A%o*.13,(A/o|0)*.13)+.9*p(A%o,A/o|0);for(let A of w)for(let[ht,$]of P)if(y[A+ht]<=0){let W=$*Q(A);W<I[A]&&(I[A]=W,S[A]=A+ht)}for(let A of w)S[A]>=0&&L(I[A],A);let mt=new Uint8Array(u),yt=0;for(;k.length;){let A=et();if(!mt[A]){mt[A]=1,N[yt++]=A;for(let[ht,$]of P){let W=A+ht;if(y[W]<=0||mt[W])continue;let J=I[A]+$*Q(W);J<I[W]&&(I[W]=J,S[W]=A,L(J,W))}}}N=N.subarray(0,yt)}let B=N.length,O=new Float32Array(u),V=new Int32Array(65537),K=new Int32Array(B);for(let k=0;k<l;k++){for(let et=0;et<B;et++)O[N[et]]=1;for(let et=B-1;et>=0;et--){let Q=N[et],mt=S[Q];y[mt]>0&&(O[mt]+=O[Q])}let tt=0;for(let et=0;et<B;et++){let Q=N[et],mt=S[Q],yt=Math.abs(Q-mt),A=(yt===1||yt===o?1:1.414)*f,ht=h(1.75*Math.pow(O[Q]*f*f,-.29),.18,1.45);g[Q]=(y[mt]>0?g[mt]:0)+A*ht*y[Q],g[Q]>tt&&(tt=g[Q])}if(k===l-1)break;for(let et=0;et<B;et++){let Q=N[et],mt=0,yt=S[Q];for(let[A,ht]of P){let $=Q+A,W=(g[Q]-(y[$]>0?g[$]:0))/ht*(.86+.28*p(Q+A,k+7));W>mt&&(mt=W,yt=$)}S[Q]=yt}V.fill(0);let L=65535/tt;for(let et=0;et<B;et++)V[(g[N[et]]*L|0)+1]++;for(let et=1;et<65537;et++)V[et]+=V[et-1];for(let et=0;et<B;et++){let Q=N[et];K[V[g[Q]*L|0]++]=Q}N.set(K)}let ft=new Float32Array(u),U=[4,2,2,2,2,1,1,1,1];for(let k of w){let tt=g[k]*4;for(let L=0;L<8;L++)tt+=g[k+P[L][0]]*(L<4?2:1);ft[k]=tt/16}for(let k of w){let tt=k%o*f,L=(k/o|0)*f,et=g[k]*.35+ft[k]*.65;g[k]=21*Math.tanh(et/21)+y[k]*(m(tt*.45,L*.45)-.5)*1.5*d(.5,3,et)}for(let k=0;k<u;k++)g[k]=M[k]+(y[k]>0?g[k]:0);let ot=(k,tt)=>{let L=new Float32Array(u),et=new Float32Array(u),Q=1/(2*tt+1);for(let mt=0;mt<o;mt++){let yt=0,A=mt*o;for(let ht=-tt;ht<=tt;ht++)yt+=k[A+h(ht,0,o-1)];for(let ht=0;ht<o;ht++)L[A+ht]=yt*Q,yt+=k[A+h(ht+tt+1,0,o-1)]-k[A+h(ht-tt,0,o-1)]}for(let mt=0;mt<o;mt++){let yt=0;for(let A=-tt;A<=tt;A++)yt+=L[h(A,0,o-1)*o+mt];for(let A=0;A<o;A++)et[A*o+mt]=yt*Q,yt+=L[h(A+tt+1,0,o-1)*o+mt]-L[h(A-tt,0,o-1)*o+mt]}return et},at=ot(g,2),gt=ot(g,9),H=new Uint8Array(u*4);for(let k=0;k<o;k++)for(let tt=0;tt<o;tt++){let L=k*o+tt,et=(g[k*o+Math.min(tt+1,o-1)]-g[k*o+Math.max(tt-1,0)])/(2*f),Q=(g[Math.min(k+1,o-1)*o+tt]-g[Math.max(k-1,0)*o+tt])/(2*f),mt=1/Math.hypot(et,1,Q);H[L*4]=h(127.5-et*mt*127.5,0,255),H[L*4+1]=h(127.5-Q*mt*127.5,0,255),H[L*4+2]=h(128+(g[L]-at[L])*90+(g[L]-gt[L])*22,0,255),H[L*4+3]=y[L]>0?h(Math.log2(1+O[L])*22,0,255):0}return{H:g,R:H}}var sp=n=>new Promise((t,e)=>{let i;try{i=new Worker(URL.createObjectURL(new Blob([`const f=${Cu.toString()};onmessage=e=>{const r=f(e.data);postMessage(r,[r.H.buffer,r.R.buffer]);}`],{type:"text/javascript"}))),i.onmessage=s=>{t(s.data),i.terminate()},i.onerror=s=>{i.terminate();try{t(Cu(n))}catch(r){e(r)}},i.postMessage(n)}catch{try{t(Cu(n))}catch(r){e(r)}}});var Nl=-.42,rp={tA:{value:null},mA2:{value:Eu.map(n=>new nt(...n))}},Ox=null,ap=(n,t,e)=>Ox||=So(n+"arazi.webp?v="+t).then(i=>{rp.tA.value=Ul(i,2,e?1024:512,Eu.length)});async function op({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,q:a,yolT:o,Yb:c}){let f=a?1024:768,u=2*480/f,{H:h,R:d}=await sp({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,N:f,Y:480,tur:7}),p=new Uint16Array(f*f);for(let Q=0;Q<f*f;Q++)p[Q]=Qa.toHalfFloat(h[Q]);let x=new Qi(p,f,f,ha,hi);x.minFilter=x.magFilter=vn,x.needsUpdate=!0;let m=new Qi(d,f,f);m.minFilter=Un,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0;let g=512,y=new Uint8Array(g*g*4),M=new Qi(y,g,g);M.minFilter=Un,M.magFilter=vn,M.generateMipmaps=!0;{let Q=960/g;for(let mt=0;mt<g;mt++)for(let yt=0;yt<g;yt++){let A=-480+(yt+.5)*Q,ht=-480+(mt+.5)*Q,$=$e((A+i)/r-.5,0,t-1.001),W=$e((ht+s)/r-.5,0,e-1.001),J=$|0,dt=W|0,Bt=$-J,Wt=W-dt,re=(dt*t+J)*8,le=re+t*8,$t=(mt*g+yt)*4;[4,5,6].forEach((j,Nt)=>{y[$t+Nt]=255*((n[re+j]*(1-Bt)+n[re+8+j]*Bt)*(1-Wt)+(n[le+j]*(1-Bt)+n[le+8+j]*Bt)*Wt)})}}let _=new Float32Array(g*g),b=(Q,mt,yt,A)=>{let ht=960/g,$=(Q+480)/ht-.5,W=(mt+480)/ht-.5,J=yt/ht;for(let dt=Math.max(0,Math.ceil(W-J));dt<=Math.min(g-1,W+J);dt++)for(let Bt=Math.max(0,Math.ceil($-J));Bt<=Math.min(g-1,$+J);Bt++){let Wt=Math.hypot(Bt-$,dt-W)/J;Wt<1&&(_[dt*g+Bt]+=A*(1-Wt*Wt))}},w=()=>{for(let Q=0;Q<g*g;Q++)y[Q*4+3]=255*(1-Math.exp(-_[Q]));M.needsUpdate=!0},v=(Q,mt)=>{let yt=$e((Q+480)/u,0,f-1.001),A=$e((mt+480)/u,0,f-1.001),ht=yt|0,$=A|0,W=yt-ht,J=A-$,dt=$*f+ht;return(h[dt]*(1-W)+h[dt+1]*W)*(1-J)+(h[dt+f]*(1-W)+h[dt+f+1]*W)*J},S=(Q,mt)=>Math.max(v(Q,mt),-.5),I=16,P=a?84:62,N=420,B=new bi,O=new In(1,1,I,I).rotateX(-Math.PI/2).translate(.5,0,.5);B.index=O.index,B.setAttribute("position",O.attributes.position),B.setAttribute("normal",O.attributes.normal);let V=new Dn(new Float32Array(N*4),4);V.setUsage(Sr),B.setAttribute("nd",V),B.instanceCount=0;let K={...rp,hT:{value:x},nT:{value:m},kT:{value:M},tMap:{value:o},tC:mn.tC,tG:wn.tG,mG:wn.mG,uT:ve.time,uN:ve.night,uK:{value:new nt},uGn:{value:new nt(-.4,.76,.53)}},ft=new ln({color:"#fff"});ft.onBeforeCompile=Q=>{Object.assign(Q.uniforms,K),Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 nd; uniform sampler2D hT; uniform vec3 uK; varying vec3 vWp; float hh(vec2 p){ return textureLod(hT,(p+${480 .toFixed(1)})/${(2*480).toFixed(1)}+${(.5/f).toFixed(7)},0.).r; }`).replace("#include <begin_vertex>",`vec2 g=position.xz*${I.toFixed(1)}; float ce=nd.z/${I.toFixed(1)}; vec2 p2=nd.xy+g*ce; float h0=max(hh(p2),${Nl}); float dd=distance(uK,vec3(p2.x,h0,p2.y)); float mo=smoothstep(.62,.97,dd/(${P.toFixed(1)}*exp2(nd.w))); g-=fract(g*.5)*2.*mo; p2=nd.xy+g*ce; vec3 transformed=vec3(p2.x,max(hh(p2),${Nl}),p2.y); vWp=transformed;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D tMap,hT,nT,kT; uniform sampler2DArray tG,tC,tA; uniform vec3 mG[8],mA2[8],uK,uGn; uniform float uT,uN; float gLv,gKy,gSu,gSp; vec3 gN;
vec3 A(vec2 p,int l){return texture(tA,vec3(p,float(l))).rgb/mA2[l];} vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float lu(vec3 c){return dot(c,vec3(.3,.55,.15));} float yk(float m,float a,float b){return smoothstep(-.22,.22,m-.5+(b-a)*.35);}
float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 su(vec2 w,float dp,float bz,float uz){ float yk1=1.-smoothstep(60.,260.,uz); vec2 e=vec2(.35,0.); mat2 m=mat2(.8,-.6,.6,.8);
#define DL(p) (n2((p)*.55+vec2(uT*.28,uT*.17))*.55+n2(m*(p)*1.25-vec2(uT*.33,-uT*.21))*.3+n2((p)*2.9+vec2(-uT*.5,uT*.4))*.15)
float a=DL(w); vec3 n=normalize(vec3((a-DL(w+e))*1.5*yk1,1.,(a-DL(w+e.yx))*1.5*yk1)); gN=mix(n,vec3(0.,1.,0.),bz); float b=n2(w*.05+uT*.01)*.6+n2(w*.13+7.)*.4; vec3 v=normalize(uK-vWp); float fr=pow(1.-max(dot(n,v),0.),4.);
vec3 k=mix(vec3(.17,.42,.40),vec3(.035,.175,.235),smoothstep(.1,1.5,dp)); k=mix(k,vec3(.016,.082,.14),smoothstep(1.2,2.9,dp+b*.5)); k*=.86+.3*b; k=mix(k,vec3(.42,.60,.74),fr*.55*(1.-bz)); vec3 hv=normalize(v+uGn); gSp=pow(max(dot(n,hv),0.),140.)*1.5*yk1*(1.-bz);
float kp=smoothstep(.46,.0,dp+.16*sin(uT*1.1+n2(w*.4)*9.)+(a-.5)*.5); k=mix(k,vec3(.80,.88,.90),kp*.62*(.35+.65*yk1)); vec3 bu=mix(vec3(.50,.66,.75),vec3(.80,.89,.95),n2(w*.22)*.6+n2(w*1.1)*.4); float ct=smoothstep(.035,.0,abs(n2(w*.19+3.)-.5))+smoothstep(.02,.0,abs(n2(w*.43+13.)-.5))*.6; bu=mix(bu,vec3(.93,.97,1.),ct*.6+kp*.8); return mix(k,bu*.86,bz); }`).replace("#include <color_fragment>",`vec2 w=vWp.xz, uv=(w+${480 .toFixed(1)})/${(2*480).toFixed(1)}; vec2 ut=uv+${(.5/f).toFixed(7)}; float uz=distance(uK,vWp), ic=step(max(abs(w.x),abs(w.y)),${479 .toFixed(1)}); vec4 nn=texture2D(nT,ut), kl=texture2D(kT,uv)*ic; float hY=ic>.5?texture2D(hT,ut).r:-3.; gN=vec3(nn.x*2.-1.,0.,nn.y*2.-1.); gN.y=sqrt(max(.05,1.-dot(gN.xz,gN.xz))); if(ic<.5)gN=vec3(0.,1.,0.);
float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*1.9)*.5+n2(w*5.3)*.5, bu=n2(w*.017+3.)*.6+n2(w*.041+11.)*.4; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.4+(a-.5)*.55; float sn=smoothstep(.36,.64,kl.x+e*step(.01,kl.x)), ds=smoothstep(.36,.64,kl.y+e*step(.01,kl.y)), gz=kl.z, or=kl.w; float dp=${Nl}-hY+(b-.5)*.1; gSu=smoothstep(-.03,.03,dp); gSp=0.; gLv=0.; gKy=0.; float mx=smoothstep(.3,.7,n2(w*.17+9.)); vec3 bs;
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
#include <opaque_fragment>`)};let U=new Ce(B,ft);U.frustumCulled=!1,U.receiveShadow=!0,U.renderOrder=-1;let ot=new ms,at=new Ne,gt=new Bi,H=[15,30,60,120,240,480,960],k=0,tt=(Q,mt,yt,A)=>{let ht=Math.max(Q-A.x,0,A.x-Q-yt),$=Math.max(mt-A.z,0,A.z-mt-yt),W=Math.max(0,A.y-15);return ht*ht+$*$+W*W},L=(Q,mt,yt,A)=>{let ht=H[yt];if(gt.min.set(Q,Nl-.1,mt),gt.max.set(Q+ht,18,mt+ht),!!ot.intersectsBox(gt)){if(yt>0&&tt(Q,mt,ht,A)<(P*2**(yt-1))**2){let $=ht/2;L(Q,mt,yt-1,A),L(Q+$,mt,yt-1,A),L(Q,mt+$,yt-1,A),L(Q+$,mt+$,yt-1,A);return}if(k<N){let $=V.array,W=k++*4;$[W]=Q,$[W+1]=mt,$[W+2]=ht,$[W+3]=yt}}};return{mesh:U,kare:Q=>{ot.setFromProjectionMatrix(at.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse)),k=0,K.uK.value.copy(Q.position);for(let mt=-5;mt<5;mt++)for(let yt=-5;yt<5;yt++)L(mt*960+480-960,yt*960+480-960,6,Q.position);V.needsUpdate=!0,B.instanceCount=k},yer:v,zem:S,golge:b,golgeBit:w,H:h,R:d,N:f,Y:480,C:u,GU:K,say:()=>k}}var zx=150,To=6.28318;var Sa=(n,t,e)=>n+(t-n)*e;var Bx=121,xb=2*zx/(Bx-1);var Fl=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[Sa(a[0],o[0],r),Sa(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function Ao(n,t){let e=Fs("main",n,t,7.4),i=gi[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let u=0;u<a;u++){let h=.62+u/(a-1)*(To-1.24),d=10.1;yn(e,i,n,Math.max(1,s-1),Math.sin(h)*d,Math.cos(h)*d,2.5,2.1,1.35,{ry:h+Math.PI,rh:n===1?.8:1.3})}let l=34,f=.2;for(let u=0;u<l;u++){let h=f+(To-2*f)*(u+.5)/l,d=To*r/l*.96;e.push(Math.sin(h)*r,0,Math.cos(h)*r,h),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let p of[-1,1])e.box(p*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let u=0;u<8;u++){let h=u<2?(u?1:-1)*f*1.05:f+(To-2*f)*(u-1)/7,d=Math.sin(h)*r,p=Math.cos(h)*r;e.push(d,0,p,h),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?X.dome(e,0,c+1.2,0,.85,u<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),u<2&&X.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function Eo(n){let t=new Nn(31),e=gi[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*To+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return X.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),X.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var fr=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new bi,r=new In(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Dn(new Float32Array(i*4),4),this.c=new Dn(new Float32Array(i*4),4),this.e=new Dn(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Ce(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:rr,blendEquation:Di,blendSrc:vs,blendDst:eo}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,f,u,h=0,d=0,p=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:u,ek:h,g:d,sr:p,o:0,d:Math.random()*6}),x.c=f}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,Sa(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,Sa(o.r,c.r,s),Sa(o.g,c.g,s),Sa(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},Je=n=>new Ht(n),Ge={ates:[Je("#ff9a2e"),Je("#c81e04")],duman:[Je("#5a4a44"),Je("#2a2526")],toz:[Je("#cbb48c"),Je("#a8946c")],buz:[Je("#d4f1ff"),Je("#74bfe6")],kaya:[Je("#8f8d80"),Je("#6b6a60")],yesil:[Je("#b8ffcf"),Je("#2fdc7c")],zehir:[Je("#ffe28a"),Je("#e08a1c")],su:[Je("#ffffff"),Je("#9fdfe0")],sudk:[Je("#5fd8c0"),Je("#2b8f98")],kan:[Je("#ffd8b0"),Je("#c8583a")],altin:[Je("#fff3b0"),Je("#ffc23a")],kar:[Je("#ffffff"),Je("#dbe8f4")]};function cp(n,t){let e={tMap:{value:n},tC:mn.tC,uT:ve.time,tG:wn.tG,mG:wn.mG,uN:ve.night},i=new ln({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var vb=["#6fa3e0","#35c2b8","#8cc45c"].map(Je),lp=Je("#a03028"),Hs=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var vi=15,Ws=vi*.8660254,Ln=(n,t)=>vi*(n+.5*(t&1)),kn=n=>-n*Ws,Pr=6.28318,qi=(n,t,e)=>new nt(n,t,e),is=(n,t,e)=>n+(t-n)*e,Fi=(n=1)=>(Math.random()-.5)*2*n,Ru=qi(-46,88,62).normalize();var Ta=["#5b93d8","#2fb8ae","#7fbf50"].map(Je),Gx={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function Co(n){let t=new Nn(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let c of r)X.wheel(t,o*.8,a,c,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else X.cart(t,0,0,0,n==="yuk"?"g":void 0),X.sack(t,.2,.2,.3,.62),X.sack(t,-.25,-.2,.32,.62),X.crate(t,0,-.45,.42,.2,.62);return t.done()}function Vx(){let n=new Nn(77),t=gi[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*Pr;e!==3&&X.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function Hx(n){let t=Eo(n),e=gi[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*Pr;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function hp(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:c}){let{re:l,ic:f}=n,u=l.domElement,h=new Mi,d=new Cn(30,1,3,5200),p=e.W.seed,x=t.RAD,m=6;h.fog=new ds("#c5dfeb",150,400),h.background=new Ht("#a9d3ee"),await Promise.all([zs("canli.webp?v="+r),ap("",r,s)]);let g=new pi("#fff0d0",3.1),y=new Gi("#cfe6ff","#a08c5c",1.75),M=new pi("#ffe0b8",.45),_=s?2048:1024;g.castShadow=!0,g.shadow.mapSize.set(_,_),g.shadow.bias=-7e-4,g.shadow.normalBias=.08,g.shadow.radius=2,M.position.set(60,40,10),h.add(g,g.target,y,M);let b=2.5,w=(x+m)*vi,v=(x+m)*Ws,S=Math.ceil(2*w/b),I=Math.ceil(2*v/b),P=new Float32Array(S*I*8),N=(q,st)=>t.inW(q,st)?t.tile(q,st,p):{k:"lake"};{let q=new Float32Array(S*I),st=Math.ceil(vi*1.15/b),bt=(vi*.46)**2;for(let ct=-x-m;ct<=x+m;ct++)for(let vt=-x-m;vt<=x+m;vt++){let _t=N(vt,ct),Rt=i(vt,ct,p),Gt=[_t.k==="lake"?1:0,_t.k==="wood"?1:0,_t.k==="mount"?1:0,_t.k==="hill"?1:0,Rt[0],Rt[1],Rt[2],_t.k==="npc"||_t.k==="oasis"?1:0],jt=(Ln(vt,ct)+w)/b,be=(kn(ct)+v)/b;for(let Ae=Math.max(0,Math.floor(be-st));Ae<=Math.min(I-1,be+st);Ae++)for(let Se=Math.max(0,Math.floor(jt-st));Se<=Math.min(S-1,jt+st);Se++){let ge=(Se+.5-jt)*b,xe=(Ae+.5-be)*b,ue=Math.exp(-(ge*ge+xe*xe)/bt);if(ue<.004)continue;let me=Ae*S+Se;q[me]+=ue;for(let ce=0;ce<8;ce++)Gt[ce]&&(P[me*8+ce]+=Gt[ce]*ue)}}for(let ct=0;ct<S*I;ct++)for(let vt=0;vt<8;vt++)P[ct*8+vt]=q[ct]<.01?vt?0:1:P[ct*8+vt]/q[ct]}let B=new Float32Array(8),O=(q,st)=>{let bt=$e((q+w)/b-.5,0,S-1.001),ct=$e((st+v)/b-.5,0,I-1.001),vt=bt|0,_t=ct|0,Rt=bt-vt,Gt=ct-_t,jt=(_t*S+vt)*8,be=jt+8,Ae=jt+S*8,Se=Ae+8,ge=(1-Rt)*(1-Gt),xe=Rt*(1-Gt),ue=(1-Rt)*Gt,me=Rt*Gt;for(let ce=0;ce<8;ce++)B[ce]=P[jt+ce]*ge+P[be+ce]*xe+P[Ae+ce]*ue+P[Se+ce]*me;return B},V=480,K=s?1536:1024,ft=document.createElement("canvas");ft.width=ft.height=K;let U=ft.getContext("2d"),ot=K/(2*V),at=new gs(ft);at.colorSpace=ai,at.generateMipmaps=!0,at.minFilter=Un,at.anisotropy=4;let gt=(q,st,bt,ct,vt)=>{let _t=(q+V)*ot,Rt=(st+V)*ot,Gt=U.createRadialGradient(_t,Rt,0,_t,Rt,bt*ot);Gt.addColorStop(0,`rgba(${ct},${vt})`),Gt.addColorStop(.72,`rgba(${ct},${vt})`),Gt.addColorStop(1,`rgba(${ct},0)`),U.fillStyle=Gt,U.beginPath(),U.arc(_t,Rt,bt*ot,0,Pr),U.fill()},H="";function k(){let q=Object.keys(e.V).filter(st=>e.V[st].kind==="v").sort().join();if(q!==H){H=q,U.globalCompositeOperation="source-over",U.fillStyle="#000",U.fillRect(0,0,K,K),U.globalCompositeOperation="lighter";for(let st=-x;st<=x;st++)for(let bt=-x;bt<=x;bt++){let ct=N(bt,st);ct.k==="npc"?gt(Ln(bt,st),kn(st),6.2,"255,0,0",.75):ct.k==="oasis"&&gt(Ln(bt,st),kn(st),5,"255,0,0",.5)}for(let st in e.V)if(e.V[st].kind==="v"){let[bt,ct]=t.xy(st);gt(Ln(bt,ct),kn(ct),8.6,"255,0,0",.8),gt(Ln(bt,ct),kn(ct),6.6,"0,0,255",1)}at.needsUpdate=!0}}k();let tt=await op({F:P,FW:S,FH:I,RX:w,RZ:v,TX:b,q:s,yolT:at,Yb:V}),{yer:L,zem:et}=tt,Q=(q,st)=>Math.hypot(L(q+.9,st)-L(q-.9,st),L(q,st+.9)-L(q,st-.9))/1.8;h.add(tt.mesh);let mt=60,yt=s?26:20,A=new Map,ht=["cam","cam","ikiz","hus","cam","egri","kuru"],$=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],W=["hurma","palm","akasya","yuka","ilgin","hurma"],J=["uvez","uvez","akhus","hus","uvez","mese"],dt=.62;function Bt(q,st){let bt=q*mt,ct=st*mt,vt=new zn,_t=wi(q*311+st*97+9001),Rt={0:{},1:{},2:{}},Gt=[[],[]];for(let ge=0;ge<90;ge++){let xe=bt+_t()*mt,ue=ct+_t()*mt,me=O(xe,ue),ce=_t(),Re=_t(),Ue=_t();if(me[7]>.3)continue;let Xe=_n(.35,.7,me[2]),An=_n(.4,.8,me[3]);if(ce>Xe*.55+An*.16+.02||me[0]>.5||Q(xe,ue)>1.05)continue;let ei=me[5]>.5?0:me[4]>.5?2:1,an=L(xe,ue),qt=Xe>.4?1.3+Re*2.6:.5+Re*.8;(Rt[ei][Ue*3|0]||=[]).push([xe,an-qt*.06,ue,qt,Re*Pr])}let jt=new Ne,be=new gn,Ae=qi(0,1,0),Se=new Ht;for(let ge in Rt)for(let xe in Rt[ge]){let ue=Rt[ge][xe],me=new Vn(yo([0,1,3][xe],ge==="0"),ge==="2"?va:ya,ue.length);me.customDepthMaterial=lr,ue.forEach(([ce,Re,Ue,Xe,An],ei)=>{me.setMatrixAt(ei,jt.compose(qi(ce,Re,Ue),be.setFromAxisAngle(Ae,An),qi(Xe,Xe,Xe))),me.setColorAt(ei,Se.set(["#fff0d8","#e6e9df","#e6edf5"][ge]).multiplyScalar(.95+An%1*.3))}),me.castShadow=me.receiveShadow=!0,me.computeBoundingSphere(),vt.add(me)}for(let ge=0;ge<5;ge++){let xe=bt+_t()*mt,ue=ct+_t()*mt,me=O(xe,ue),ce=me[4]>.5;if(me[0]>.35||me[7]>.2||me[2]>.4||re(xe,ue)){_t();continue}let Re=ce?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Ue=Re[Math.floor(_t()*3)];Gt[ce?1:0].push(...Cr(Ue,xe,0,ue,xa[Ue]*.55,_t,L))}for(let ge of[0,1])if(Gt[ge].length)for(let xe of ws(Gt[ge],_t,!0,ge?va:ya))xe.computeBoundingSphere(),xe.frustumCulled=!0,vt.add(xe);return h.add(vt),{grp:vt,x:bt+mt/2,z:ct+mt/2}}let Wt=q=>{h.remove(q.grp),q.grp.traverse(st=>{st.isInstancedMesh?st.dispose():st.geometry&&st.geometry.dispose()})},re=(q,st)=>{let[bt,ct]=le(q,st),vt=t.id(bt,ct),_t=e.V[vt];return(_t&&_t.kind==="v"||e.bossAt&&e.bossAt(vt))&&Math.hypot(Ln(bt,ct)-q,kn(ct)-st)<7.8};function le(q,st){let bt=Math.round(-st/Ws),ct=1e9,vt=[0,0];for(let _t=bt-1;_t<=bt+1;_t++){let Rt=Math.round(q/vi-.5*(_t&1));for(let Gt=Rt-1;Gt<=Rt+1;Gt++){let jt=Math.hypot(q-Ln(Gt,_t),st-kn(_t));jt<ct&&(ct=jt,vt=[Gt,_t])}}return vt}let $t=[];{for(let st=-4;st<4;st++)for(let bt=-4;bt<4;bt++){let ct=st*120,vt=bt*120,_t=wi(st*311+bt*97+9001),Rt=[];for(let jt=0;jt<(s?3400:1900);jt++){let be=ct+_t()*120,Ae=vt+_t()*120,Se=_t(),ge=_t(),xe=_t(),ue=_t();if(Math.abs(be)>w||Math.abs(Ae)>v)continue;let me=O(be,Ae);if(me[0]>.42||me[7]>.3)continue;let ce=_n(.2,.5,me[1]+(Ts(be*.11,Ae*.11)-.5)*.3),Re=_n(.25,.55,me[2]),Ue=_n(.64,.82,Ts(be*.055+20,Ae*.055))*.2;if(Se>Math.max(ce,Re*.4,_n(.3,.7,me[3])*.16,Ue,.014))continue;let Xe=L(be,Ae);if(Xe>8.5||Xe<-.05||Q(be,Ae)>.85||re(be,Ae))continue;let An=me[4]>.5,ei=me[5]>.5,an=me[6]>.5,qt=An?ht:ei?W:an?J:Xe>3.2?["cam","ikiz","cam","hus"]:$;if(ei&&ce>.3&&xe>.62)continue;let He=qt[Math.floor(ge*qt.length)];if(He==="kiraz"&&xe>.35)continue;let nn=Vs[He][2]*(.7+xe*.42)*dt;Rt.push([He,be,Xe-.08,Ae,nn,ue<.5?1:-1,.86+ue*.24,An?1:0]),tt.golge(be,Ae,2.5,.55)}if(!Rt.length)continue;let Gt=ur(Rt);Gt.geometry.boundingSphere=new ps(qi(ct+60,4,vt+60),92),Gt.frustumCulled=!0,Gt.castShadow=!1,h.add(Gt),$t.push({m:Gt,n:Rt.length,x:ct+60,z:vt+60})}tt.golgeBit()}let j=0;function Nt(q){if(!q&&Ut.d>210)return 0;let st=$e(Ut.d*.95+46,80,170),bt=[],ct=Math.floor((Ut.x-st)/mt),vt=Math.floor((Ut.x+st)/mt),_t=Math.floor((Ut.z-st)/mt),Rt=Math.floor((Ut.z+st)/mt),Gt=Math.ceil(w/mt),jt=Math.ceil(v/mt);for(let Se=ct;Se<=vt;Se++)for(let ge=_t;ge<=Rt;ge++){if(Se<-Gt||Se>=Gt||ge<-jt||ge>=jt)continue;let xe=(Se+.5)*mt,ue=(ge+.5)*mt,me=Math.hypot(xe-Ut.x+Math.sin(Ut.a)*Ut.d*.22,ue-Ut.z+Math.cos(Ut.a)*Ut.d*.22);me<st+mt*.5&&bt.push([me,Se,ge])}bt.sort((Se,ge)=>Se[0]-ge[0]);let be=0,Ae=new Set;for(let[Se,ge,xe]of bt){let ue=ge+"_"+xe;if(Ae.add(ue),!A.has(ue)&&(q||be<2)&&(A.set(ue,Bt(ge,xe)),be++,q&&be>q))break}if(A.size>(s?64:44)){for(let[Se,ge]of A)if(!Ae.has(Se)&&(Wt(ge),A.delete(Se),A.size<=(s?56:38)))break}return be}let Lt=Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std",{value:0}),wt=Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std",{value:1}),R={},ut=[],it=(q,st)=>R[q]||=(()=>{let bt=st();return{g:bt.done(),sub:(bt.subs||[]).map(ct=>({g:ct.g.done(),p:ct.p,m:ct.m,ax:qi(...ct.ax),sp:ct.sp})),ates:(bt.fires||[]).map(ct=>ct.slice())}})(),It=new Map;function Et(q,st,bt,ct,vt,_t,Rt){let Gt=new zn,jt=Rt?wt:Lt,be=new Ce(ct.g,jt),Ae=[];be.castShadow=be.receiveShadow=!0,Gt.add(be);for(let xe of ct.sub){let ue=new Ce(xe.g,jt);ue.position.copy(xe.p);let me=qi(0,0,0),ce=new gn,Re=qi(1,1,1);xe.m.decompose(me,ce,Re),ue.scale.copy(Re),ue.quaternion.copy(ce),ue.castShadow=!0,Gt.add(ue),Ae.push([ue,xe.ax,xe.sp])}let Se=Ln(st,bt),ge=kn(bt);return Gt.position.set(Se,Math.max(0,L(Se,ge))+.03,ge),Gt.rotation.y=_t,Gt.scale.setScalar(vt),h.add(Gt),{g:Gt,sp:Ae,X:Se,Z:ge,y:Gt.position.y,s:vt,ates:ct.ates}}let fe=q=>{let st=t.lv(q,"main")||1;return st<5?4:st<10?9:st<15?13:st<18?17:20},zt=(q,st)=>{let bt=t.id(q,st),ct=e.V[bt],vt=N(q,st),_t,Rt,Gt=1,jt=0,be=i(q,st,p),Ae=be[0]>.5,Se=Ae?0:be[1]>.5?1:2;if(ct&&ct.kind==="v"){let ue=fe(ct),me=ct.tr<3?ct.tr:0;_t="koy"+me+ue,Rt=()=>Ao(me,ue),Gt=.47+ue*.003}else if(vt.k==="npc"){let ue=vt.L;if(ue<4)_t="kamp"+(Se===1?1:0),Rt=()=>Eo(Se===1?1:0),Gt=.78;else if(ue<7)_t="burc"+(Se===1?1:0),Rt=()=>Hx(Se===1?1:0),Gt=.82;else{let me=Se===1?1:0,ce=ue>8?17:9;_t="kale"+me+ce,Rt=()=>Ao(me,ce),Gt=.44}jt=(Xi(q,st)-.5)*.8}else if(vt.k==="oasis"){let ue=vt.o;if(ue===4)_t="harabe",Rt=Vx,Gt=.95;else{let me=["f0","f2","f4","f6"][ue];_t=me+Se,Rt=()=>Fs(me,Se,9,4.2),Gt=.95}jt=(Xi(q,st)-.5)*.5}else return null;let ge=Ln(q,st),xe=kn(st);return{k:bt,x:q,y:st,X:ge,Z:xe,Y:Math.max(0,L(ge,xe))+.03,id:_t,f:Rt,s:Gt,ry:jt,kr:Ae,npc:vt.k==="npc"?vt.L:0}},Vt=new Map,C=[];for(let q=-x;q<=x;q++)for(let st=-x;st<=x;st++){let bt=N(st,q);(bt.k==="npc"||bt.k==="oasis")&&C.push([st,q])}let T=()=>{Vt.clear();for(let[q,st]of C){let bt=zt(q,st);bt&&Vt.set(bt.k,bt)}for(let q in e.V)if(e.V[q].kind==="v"){let st=zt(...t.xy(q));st&&Vt.set(q,st)}},Y=(()=>{let st=s?176:128,bt=new _i(6*st,6*st,{type:hi,generateMipmaps:!0,minFilter:Un}),ct=new Mi,vt=9.6,_t=new _r(-vt,vt,vt,-vt,1,120),Rt=g.clone(),Gt=y.clone(),jt=M.clone();Rt.castShadow=!1,ct.add(Rt,Rt.target,Gt,jt);let be={},Ae={},Se=[],ge=new Ce(new Bn,Lt);ct.add(ge);let xe=9,ue=9,me=9,ce=0,Re=new bi,Ue=new In(2,2);Re.index=Ue.index,Re.setAttribute("position",Ue.attributes.position);let Xe=900,An=new Dn(new Float32Array(Xe*4),4);Re.setAttribute("ip",An),Re.instanceCount=0;let ei=new Ce(Re,new si({uniforms:{tU:{value:bt.texture},uF:xi.uF,fg:xi.fg},alphaToCoverage:!0,vertexShader:`attribute vec4 ip; varying vec2 vU; varying float vF; void main(){ vec2 c=vec2(mod(ip.w,6.),floor(ip.w/6.)); vU=(c+position.xy*.5+.5)/6.; vec4 p=viewMatrix*vec4(ip.xyz,1.); p.xy+=position.xy*${vt.toFixed(2)}; p.y+=${(vt*.12).toFixed(2)}; vF=-p.z; p.xyz*=1.-7./max(20.,vF); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D tU; uniform vec2 uF; uniform vec3 fg; varying vec2 vU; varying float vF; void main(){ vec4 t=texture2D(tU,vU); if(t.a<.3)discard; vec3 c=t.rgb/max(t.a,.01); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,smoothstep(.25,.7,t.a));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ei.frustumCulled=!1,h.add(ei);let an=qt=>{let He=it(qt.id,qt.f),nn=be[qt.id+(qt.kr?"k":"")],En=nn%6,Ri=Math.floor(nn/6);ge.geometry=He.g,ge.material=qt.kr?wt:Lt,ge.scale.setScalar(qt.s),_t.position.set(Math.sin(xe)*Math.cos(ue),Math.sin(ue),Math.cos(xe)*Math.cos(ue)).multiplyScalar(60),_t.lookAt(0,0,0),_t.translateY(vt*.12),_t.updateMatrixWorld();for(let[Nr,Fr]of[[Rt,g],[Gt,y],[jt,M]])Nr.color.copy(Fr.color),Nr.intensity=Fr.intensity;Gt.groundColor.copy(y.groundColor),Rt.position.copy(Ru).multiplyScalar(50);let Mn=l.shadowMap.autoUpdate,Dr=l.autoClear,Ys=new Ht,Ur=l.getClearAlpha();l.getClearColor(Ys),l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),l.setRenderTarget(bt),bt.viewport.set(En*st,Ri*st,st,st),bt.scissor.copy(bt.viewport),bt.scissorTest=!0,l.setRenderTarget(bt),l.clear(),l.render(ct,_t),l.setRenderTarget(null),bt.scissorTest=!1,l.setClearColor(Ys,Ur),l.shadowMap.autoUpdate=Mn};return{m:ei,kare(qt,He,nn){if(!Re.instanceCount)return;let En=Math.atan2(Math.sin(qt-xe),Math.cos(qt-xe));if(Math.abs(En)>.14||Math.abs(He-ue)>.1||Math.abs(nn-me)>.12){xe=qt,ue=He,me=nn,Se.length=0;for(let Ri of Object.values(Ae))Se.push(Ri)}for(let Ri=0;Ri<(ce?3:40)&&Se.length;Ri++)an(Se.pop());ce=1},diz(){let qt=0,He=An.array;for(let nn of Vt.values()){if(It.has(nn.k)||qt>=Xe)continue;let En=nn.id+(nn.kr?"k":"");if(!(En in be)){let Ri=Object.keys(be).length;if(Ri>=36)continue;be[En]=Ri,Ae[En]=nn,Se.push(nn)}He.set([nn.X,nn.Y,nn.Z,be[En]],qt++*4)}Re.instanceCount=qt,An.needsUpdate=!0}}})();function Dt(){T();let q=Ut.d<150?$e(Ut.d*.9+24,60,140):140*(1-_n(150,215,Ut.d)),st=new Set,bt=0;for(let vt of Vt.values()){if(Math.hypot(vt.X-Ut.x,vt.Z-Ut.z)>q)continue;let _t=It.get(vt.k);if(_t&&_t.id===vt.id&&_t.kr===vt.kr){st.add(vt.k);continue}!R[vt.id]&&bt>2&&_t===void 0||(R[vt.id]||bt++,st.add(vt.k),_t&&h.remove(_t.g),It.set(vt.k,Object.assign(Et(vt.k,vt.x,vt.y,it(vt.id,vt.f),vt.s,vt.ry,vt.kr),{id:vt.id,kr:vt.kr})))}for(let[vt,_t]of It)st.has(vt)||(h.remove(_t.g),It.delete(vt));Y.diz();let ct=Ut.d<190;for(let vt of $t)vt.m.castShadow=ct&&Math.hypot(vt.x-Ut.x,vt.z-Ut.z)<85+Ut.d*.62}let Pt=[],Yt=q=>{let st=q&1;return[[1,0],[st,-1],[st-1,-1],[-1,0],[st-1,1],[st,1]]},Qt=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map(q=>q.map(st=>[Math.cos(st*Math.PI/180)*vi/1.7320508,Math.sin(st*Math.PI/180)*vi/1.7320508])),Ct="";function F(){let q={};for(let ct in e.V){let vt=e.V[ct];if(vt.o==="npc"||!vt.o)continue;let[_t,Rt]=t.xy(ct),Gt=vt.kind==="v"?[[_t,Rt],...Yt(Rt).map(([be,Ae])=>[_t+be,Rt+Ae])]:[[_t,Rt]],jt=e.rel(vt.o);for(let be of Gt){let Ae=t.id(...be);(!q[Ae]||be[0]===_t&&be[1]===Rt)&&(q[Ae]=[vt.o,jt])}}let st=Object.entries(q).map(ct=>ct[0]+ct[1][1]+ct[1][0].slice(0,4)).sort().join();if(st===Ct)return;Ct=st;for(let ct of Pt.splice(0))h.remove(ct),ct.geometry.dispose(),ct.material.dispose();let bt={};for(let ct in q){let[vt,_t]=t.xy(ct),[Rt,Gt]=q[ct],jt=bt[Gt]||={p:[],u:[],i:[]},be=Ln(vt,_t),Ae=kn(_t);Yt(_t).forEach(([Se,ge],xe)=>{let ue=q[t.id(vt+Se,_t+ge)];if(ue&&ue[0]===Rt)return;let[me,ce]=Qt[xe],Re=6;for(let Ue=0;Ue<=Re;Ue++){let Xe=Ue/Re,An=is(me[0],ce[0],Xe),ei=is(me[1],ce[1],Xe);for(let an of[.985,.84]){let qt=be+An*an,He=Ae+ei*an;jt.p.push(qt,et(qt,He)+.2,He),jt.u.push(an>.9?1:0,Xe*vi*.577)}if(Ue){let an=jt.p.length/3-4;jt.i.push(an,an+1,an+2,an+1,an+3,an+2)}}})}for(let ct in bt){let vt=new Bn,_t=bt[ct];vt.setAttribute("position",new en(_t.p,3)),vt.setAttribute("uv",new en(_t.u,2)),vt.setIndex(_t.i);let Rt=new Ce(vt,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:ve.time,uC:{value:new Ht(Gx[ct])}},{side:Ke,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Rt.renderOrder=2,Rt.frustumCulled=!1,h.add(Rt),Pt.push(Rt)}}let lt=(()=>{let q=new Bn,st=[],bt=[],ct=[],vt=48;for(let Rt=0;Rt<=vt;Rt++)for(let Gt of[0,1])if(st.push(0,0,0),bt.push(Gt,Rt/vt),Rt&&Gt){let jt=Rt*2;ct.push(jt-2,jt-1,jt,jt-1,jt+1,jt)}q.setAttribute("position",new en(st,3)),q.setAttribute("uv",new en(bt,2)),q.setIndex(ct);let _t=new Ce(q,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:ve.time},{side:Ke,depthTest:!1}));return _t.renderOrder=3,_t.frustumCulled=!1,_t.visible=!1,h.add(_t),_t})(),Tt=null,D=q=>{if(q===Tt||(Tt=q,lt.visible=!!q,!q))return;let[st,bt]=t.xy(q),ct=Ln(st,bt),vt=kn(bt),_t=lt.geometry.attributes.position;for(let Rt=0;Rt<=48;Rt++){let Gt=Math.min(5,Rt/8|0),jt=Rt/8-Gt,[be,Ae]=Qt[Gt],Se=is(be[0],Ae[0],jt),ge=is(be[1],Ae[1],jt);[.78,.97].forEach((xe,ue)=>_t.setXYZ(Rt*2+ue,ct+Se*xe,et(ct+Se*xe,vt+ge*xe)+.25,vt+ge*xe))}_t.needsUpdate=!0},G={},pt=(q,st)=>{let bt=q+">"+st;if(G[bt])return G[bt];let[ct,vt]=t.xy(q),[_t,Rt]=t.xy(st),Gt=(ce,Re)=>{if(!t.inW(ce,Re))return 99;let Ue=t.id(ce,Re);if(Ue===q||Ue===st)return 1;let Xe=N(ce,Re);return(Xe.k==="lake"?14:Xe.k==="mount"?5:Xe.k==="npc"||Xe.k==="oasis"?4:Xe.k==="wood"?1.5:1)+(e.V[Ue]&&e.V[Ue].kind==="v"?5:0)},jt={[q]:0},be={},Ae=[[0,ct,vt]],Se=(ce,Re)=>Math.hypot(Ln(ce,Re)-Ln(_t,Rt),kn(Re)-kn(Rt))/vi*.98,ge=0;for(;Ae.length&&ge++<2600;){let ce=0;for(let An=1;An<Ae.length;An++)Ae[An][0]<Ae[ce][0]&&(ce=An);let[,Re,Ue]=Ae.splice(ce,1)[0],Xe=t.id(Re,Ue);if(Xe===st)break;for(let[An,ei]of Yt(Ue)){let an=Re+An,qt=Ue+ei,He=t.id(an,qt),nn=jt[Xe]+Gt(an,qt);nn<(jt[He]??1e9)&&(jt[He]=nn,be[He]=Xe,Ae.push([nn+Se(an,qt),an,qt]))}}let xe=[];for(let ce=st;ce;ce=be[ce]){let[Re,Ue]=t.xy(ce);if(xe.push([Ln(Re,Ue),kn(Ue)]),ce===q)break}xe.reverse(),xe.length<2&&(xe=[[Ln(ct,vt),kn(vt)],[Ln(_t,Rt),kn(Rt)]]);let ue=[];for(let ce=0;ce<xe.length-1;ce++)for(let Re=0;Re<6;Re++)ue.push([is(xe[ce][0],xe[ce+1][0],Re/6),is(xe[ce][1],xe[ce+1][1],Re/6)]);ue.push(xe[xe.length-1]);for(let ce=0;ce<14;ce++)ue=ue.map((Re,Ue)=>Ue&&Ue<ue.length-1?[(ue[Ue-1][0]+2*Re[0]+ue[Ue+1][0])/4,(ue[Ue-1][1]+2*Re[1]+ue[Ue+1][1])/4]:Re);let me=new Fl(ue);return me.bas=5.4,me.son=me.u-6.2,me.son<me.bas+1&&(me.bas=me.u*.3,me.son=me.u*.7),G[bt]=me},z={},rt={},kt=(q,st)=>{let bt="u"+q+st;return z[bt]?z[bt]:(rt[bt]||(rt[bt]=Hi(bt+".bin?v="+r).then(ct=>{let vt=z[bt]=new Si(ct,{max:140,boya:1,kb:.012,ts:Hs});h.add(vt.mesh)}).catch(ct=>{console.error(ct),setTimeout(()=>delete rt[bt],4e3)})),null)},te={},At=q=>te[q]||=(()=>{let st=new Vn(Co(q),Lt,40),bt=st.geometry.getAttribute("fx");return st.count=0,st.castShadow=!0,st.receiveShadow=!0,st.frustumCulled=!1,h.add(st),st})(),ee=Ei(new ln({vertexColors:!0}),"inst",{value:0}),Xt=new Map,Ft=.92;function ne(q){let st=q.tr>2?0:q.tr||0,bt=q.o!==e.uid&&e.rel(q.o)!=="ally",ct=q.o===e.uid?Ta[st]:bt?lp:Je("#4fae5a"),vt=[],_t=q.u||[],Rt=t.sum(_t),Gt=0,jt=(ge,xe,ue,me,ce={})=>{for(let Re=0;Re<xe;Re+=ue){let Ue=Math.min(ue,xe-Re);for(let Xe=0;Xe<Ue;Xe++)vt.push({tp:ge,w:(Xe-(Ue-1)/2)*(ce.ar||1.02),b:Gt,tr:st,c:ct,t:Math.random()*2,s:Ft*(.96+Math.random()*.08)*(ce.s||1),a:null,...ce.ek});Gt+=me}};if(q.k==="trd"){for(let ge=0;ge<Math.min(4,q.mc||1);ge++)jt("koy",2,2,1.7,{ar:1.7}),jt("*yuk",1,1,2.6);return vt}if(bt)return q.k==="sco"?jt("cav",1,1,2):(jt("cav",1,1,2,{s:1.1}),jt("inf",9,3,1.15)),vt;let be=Rt>=12&&q.k!=="sco"&&q.k!=="set";(q.h||be)&&jt("cav",1,1,2.1,{s:1.16});let Ae=1+2.4*Math.log2(1+Rt/5),Se=ge=>_t[ge]?Math.max(1,Math.round(Ae*Math.sqrt(_t[ge]/Rt))):0;return _t[2]&&jt("cav",Math.min(9,Se(2)),3,2,{ar:1.35}),_t[3]&&jt("eli",Math.min(9,Se(3)),3,1.15),_t[0]&&jt("inf",Math.min(12,Se(0)),4,1.05),_t[1]&&jt("arc",Math.min(12,Se(1)),4,1.05),_t[4]&&jt("cav",Math.min(2,Se(4)),1,1.9,{s:.92}),_t[7]&&jt("eli",Math.min(2,_t[7]),1,1.3,{s:1.15}),_t[8]&&(jt("kad",Math.min(3,_t[8]),3,1.1),jt("koy",Math.min(3,_t[8]),3,1.2),jt("*yuk",1,1,2.6)),_t[5]&&jt("*ram",Math.min(3,Math.ceil(_t[5]/8)),1,3.2),_t[6]&&jt("*cat",Math.min(3,Math.ceil(_t[6]/8)),1,3.2),q.k==="ret"&&q.r&&t.sum(q.r)>0&&(Gt+=.6,jt("*yuk",t.sum(q.r)>1500?2:1,1,2.6)),vt.length||jt("cav",1,1,1),vt}let Ee={value:0},Ot=(q,st)=>{let bt=new Bn,ct=[],vt=[],_t=[],Rt=[],Gt=Math.ceil((q.son-q.bas)/1.1);for(let be=0;be<=Gt;be++){let Ae=q.bas+(q.son-q.bas)*be/Gt,[Se,ge,xe]=q.at(Ae),ue=Math.cos(xe)*.5,me=-Math.sin(xe)*.5;for(let ce of[-1,1]){let Re=Se+ue*ce,Ue=ge+me*ce;ct.push(Re,et(Re,Ue)+.22,Ue),vt.push(ce*.5+.5,Ae),_t.push(ue*ce,0,me*ce)}if(be){let ce=be*2;Rt.push(ce-2,ce-1,ce,ce-1,ce+1,ce)}}bt.setAttribute("position",new en(ct,3)),bt.setAttribute("yn",new en(_t,3)),bt.setAttribute("uv",new en(vt,2)),bt.setIndex(Rt);let jt=new Ce(bt,f.smat("attribute vec3 yn; uniform float uW; varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+yn*uW,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:ve.time,uC:{value:new Ht(st)},uB:{value:0},uW:Ee},{side:Ke,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return jt.renderOrder=2,jt.frustumCulled=!1,h.add(jt),jt},se=(q,st)=>"atk raid sco boss".includes(q.k)?st?"#ff9b3d":"#ff3b2a":q.k==="trd"?"#7be04a":q.k==="ret"?"#ffe27a":q.k==="set"?"#e9f3ff":"#6fc6ff";function ie(){let q=Date.now(),st=new Set;for(let bt of e.moves()){let ct=e.V[bt.to],vt=bt.o===e.uid,_t=ct&&ct.o===e.uid;if(!vt&&!_t&&e.rel(bt.o)!=="ally")continue;st.add(bt.id);let Rt=Xt.get(bt.id);if(!Rt){let Gt=pt(bt.from,bt.to);Rt={m:bt,y:Gt,L:ne(bt),ser:Ot(Gt,se(bt,vt)),me:vt},Xt.set(bt.id,Rt)}Rt.m=bt}for(let[bt,ct]of Xt)st.has(bt)||(h.remove(ct.ser),ct.ser.geometry.dispose(),ct.ser.material.dispose(),Xt.delete(bt),"atk raid boss".includes(ct.m.k)&&q-ct.m.arr<9e3&&de(ct.m.to))}let _e=[],de=q=>{let[st,bt]=t.xy(q);_e.push({x:Ln(st,bt),z:kn(bt),t:0})},Jt=null;function Qe(){let q=e.boss&&e.boss(),st=q&&!q.dead?q.k:null;if(Jt&&(Jt.key!==st||Jt.ty!==q.ty)&&(Jt.K&&(h.remove(Jt.K.mesh),Jt.K.mesh.geometry.dispose()),Jt=null),st&&!Jt){let[bt,ct]=t.xy(st),vt=Ln(bt,ct),_t=kn(ct);Jt={key:st,ty:q.ty,x:vt,z:_t,y:Math.max(0,L(vt,_t)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let Rt=Jt;Hi("bos"+q.ty+".bin?v="+r).then(Gt=>{Jt===Rt&&(Rt.K=new Si(Gt,{max:1,...ns[q.ty]}),h.add(Rt.K.mesh))}).catch(Gt=>console.error(Gt))}}let fn=new fr(h,f.smat,s?520:300),Ut={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},Wn=x*vi+4,Ti=x*Ws+4,Xn=()=>{Ut.td=$e(Ut.td,26,1050);let q=1-.55*_n(300,1050,Ut.td);Ut.tx=$e(Ut.tx,-Wn*q,Wn*q),Ut.tz=$e(Ut.tz,-Ti*q,Ti*q),Ut.tp=$e(Ut.tp,.55,1.3)},Ve=()=>is(Math.min(Ut.p,1.3),Math.max(Math.min(Ut.p,1.3),1.12),_n(150,700,Ut.d)),xn=0,Qn=0,On=0,qn=0,ci=null,Ra=0,yi=new Map,Ia=(q,st)=>{let bt=2*Math.tan(d.fov*Math.PI/360)*Ut.d/u.clientHeight,ct=-q*bt,vt=-st*bt/Math.sin(Ve()),_t=Math.sin(Ut.a),Rt=Math.cos(Ut.a);return[ct*Rt+vt*_t,-ct*_t+vt*Rt]};u.addEventListener("pointerdown",q=>{if(xn){try{u.setPointerCapture(q.pointerId)}catch{}yi.set(q.pointerId,[q.clientX,q.clientY]),yi.size===1&&(Qn=0),On=qn=0,ci=null}}),u.addEventListener("pointermove",q=>{let st=yi.get(q.pointerId);if(!st||!xn)return;let bt=[q.clientX,q.clientY];if(yi.size===1){let ct=bt[0]-st[0],vt=bt[1]-st[1];if(Qn+=Math.abs(ct)+Math.abs(vt),Qn<7)return;if(Ra||(Ra=1,o&&o("moved")),q.buttons===2||q.shiftKey)Ut.ta-=ct*.006,Ut.tp+=vt*.004;else{let[_t,Rt]=Ia(ct,vt);Ut.tx+=_t,Ut.tz+=Rt,Ut.x+=_t,Ut.z+=Rt,On=_t,qn=Rt}}else{Qn=99;let ct=[...yi.entries()].find(([Se])=>Se!==q.pointerId)[1],vt=Math.hypot(st[0]-ct[0],st[1]-ct[1]),_t=Math.hypot(bt[0]-ct[0],bt[1]-ct[1]),Rt=Math.atan2(st[1]-ct[1],st[0]-ct[0]),Gt=Math.atan2(bt[1]-ct[1],bt[0]-ct[0]);vt>8&&_t>8&&(Ut.td*=vt/_t);let jt=Gt-Rt;jt>3&&(jt-=Pr),jt<-3&&(jt+=Pr),Ut.ta+=jt;let[be,Ae]=Ia((bt[0]-st[0])/2,(bt[1]-st[1])/2);Ut.tx+=be,Ut.tz+=Ae}yi.set(q.pointerId,bt),Xn()});let E=qi(0,0,0),Z=(q,st,bt)=>(E.set(q,st,bt).project(d),[(E.x*.5+.5)*u.clientWidth,(-E.y*.5+.5)*u.clientHeight,E.z]),St=new Ja,xt=new Le,Mt=(q,st)=>{xt.set(q/u.clientWidth*2-1,1-st/u.clientHeight*2),St.setFromCamera(xt,d);let bt=St.ray.origin,ct=St.ray.direction;if(ct.y>-.02)return null;let vt=0,_t=0;for(let Rt=0;Rt<4;Rt++)_t=(vt-bt.y)/ct.y,vt=Math.max(0,et(bt.x+ct.x*_t,bt.z+ct.z*_t));return[bt.x+ct.x*_t,bt.z+ct.z*_t]},ae=q=>{if(yi.has(q.pointerId)){if(yi.delete(q.pointerId),yi.size||(Ra=0),xn&&q.type==="pointerup"&&Qn<7&&!yi.size){let st=u.getBoundingClientRect(),bt=q.clientX-st.left,ct=q.clientY-st.top,vt=null;if(Jt){let _t=Z(Jt.x,Jt.y+3.5,Jt.z),Rt=Z(Jt.x+4*Math.cos(Ut.a),Jt.y+3.5,Jt.z-4*Math.sin(Ut.a));Math.hypot(bt-_t[0],(ct-_t[1])*.8)<Math.max(26,Math.hypot(Rt[0]-_t[0],Rt[1]-_t[1]))&&(vt=Jt.key)}if(!vt){let _t=Mt(bt,ct);if(_t){let[Rt,Gt]=le(..._t);t.inW(Rt,Gt)&&(vt=t.id(Rt,Gt))}}vt&&a(vt)}yi.size&&(Qn=99)}};u.addEventListener("pointerup",ae),u.addEventListener("pointercancel",ae),u.addEventListener("wheel",q=>{xn&&(Ut.td*=Math.exp(q.deltaY*.0012),Xn())},{passive:!0});let ye=()=>{let q=u.clientWidth,st=u.clientHeight;!q||!st||(d.aspect=q/st,d.fov=q<st?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>xn&&ye()).observe(u),ye();let oe=()=>{let q=ve.night.value,st=new Ht("#c9dde6").lerp(new Ht("#142240"),q);h.background.copy(st),h.fog.color.copy(st),xi.fg.value.copy(st),f.WU.fg.value.copy(st),f.WU.w0.value.set("#1f7a9c"),f.WU.w1.value.set("#5cc0c8"),g.color.set("#fff0d2").lerp(new Ht("#a3b8ee"),q),g.intensity=3.1*(1-q)+1.7*q,y.intensity=1.75*(1-q)+1.35*q,y.color.set("#d2e8ff").lerp(new Ht("#5a76c8"),q),y.groundColor.set("#a09a62").lerp(new Ht("#28305a"),q),M.intensity=.45*(1-q)+.05*q},he=-1,Te=0,Ie=0,Oe=0,we=0,ze=0,Sn=new Ne,dn=new gn,cn=qi(0,1,0),ti=qi(1,1,1),Me=qi(0,0,0),Yn=(q,st)=>{let bt=Math.hypot(q-Ut.x,st-Ut.z),ct=Ut.d*.75+12;return bt>ct?0:(1-(bt/ct)**2)*$e(1.25-Ut.d/170,.25,1)};function tn(q,st,bt){let ct=c?c():0;if(Math.abs(ct-ve.night.value)>.002&&(ve.night.value+=(ct-ve.night.value)*Math.min(1,q*2.2)),Math.abs(he-ve.night.value)>.004&&(he=ve.night.value,oe()),mn.uT.value=bt,mn.uN.value=ve.night.value,ci){ci.t+=q/ci.s;let qt=Math.min(1,ci.t),He=qt*qt*(3-2*qt);Ut.tx=Ut.x=is(ci.x0,ci.x1,He),Ut.tz=Ut.z=is(ci.z0,ci.z1,He),qt>=1&&(ci=null)}else yi.size||(Ut.tx+=On,Ut.tz+=qn,On*=.92,qn*=.92);Xn();let vt=1-Math.exp(-q*10);for(let qt of["x","z","d","a","p"])Ut[qt]+=(Ut["t"+qt]-Ut[qt])*vt;let _t=is(1.12,.78,_n(120,30,Ut.d)),Rt=Ve(),Gt=Math.cos(Rt)*Ut.d,jt=Math.max(0,et(Ut.x,Ut.z))*.5+.6;d.position.set(Ut.x+Math.sin(Ut.a)*Gt,jt+Math.sin(Rt)*Ut.d,Ut.z+Math.cos(Ut.a)*Gt),d.lookAt(Ut.x,jt,Ut.z);let be=Math.max(2.5,Ut.d*.12);Math.abs(d.near/be-1)>.05&&(d.near=be,d.updateProjectionMatrix()),d.updateMatrixWorld(),h.fog.near=90+Ut.d*1.55,h.fog.far=520+Ut.d*3.6,xi.uF.value.set(h.fog.near,h.fog.far),tt.kare(d);let Ae=_n(170,700,Ut.d);xi.uB.value=1+.3*Ae;for(let qt of $t)qt.m.geometry.instanceCount=Math.ceil(qt.n*(1-.5*Ae));let Se=Math.min(3,Math.max(0,Ut.d-90)*.006);for(let qt of Pt)qt.position.y=Se;lt.position.y=Se;for(let qt of Xt.values())qt.ser.position.y=Se;Ee.value=Math.max(0,Ut.d/130-.8),g.shadow.intensity=1-_n(150,205,Ut.d),Y.kare(Ut.a,Rt,ve.night.value),(Te-=q)<0&&(Te=.35,Dt(),ie(),Qe(),F(),k()),Nt(0);for(let qt in z)z[qt].bas();let ge={},xe=Date.now(),ue=0;for(let qt of Xt.values()){let He=$e((xe-qt.m.dep)/Math.max(1,qt.m.arr-qt.m.dep),0,1),nn=is(qt.y.bas,qt.y.son,He);qt.ser.material.uniforms.uB.value=nn;let En=qt.y.at(nn);if(qt.px=En[0],qt.pz=En[1],!(Math.abs(En[0]-Ut.x)+Math.abs(En[1]-Ut.z)>Ut.d*1.3+30||Ut.d>340)){ue=Math.max(ue,Yn(En[0],En[1])*(qt.me?.5:.35));for(let Mn of qt.L){let[Dr,Ys,Ur]=qt.y.at(nn-Mn.b),Nr=Dr+Math.cos(Ur)*Mn.w,Fr=Ys-Math.sin(Ur)*Mn.w,Uu=et(Nr,Fr);Mn.a==null&&(Mn.a=Ur);let Io=Ur-Mn.a;if(Io=Math.atan2(Math.sin(Io),Math.cos(Io)),Mn.a+=Io*Math.min(1,q*5),Mn.t+=q,Mn.tp[0]==="*"){let Po=Mn.tp.slice(1),Fu=At(Po);Fu.material=ee;let Ou=ge[Po]=ge[Po]||0;Ou<40&&(Fu.setMatrixAt(Ou,Sn.compose(Me.set(Nr,Uu,Fr),dn.setFromAxisAngle(cn,Mn.a),ti.setScalar(.8))),ge[Po]++);continue}let Nu=kt(Mn.tr,Mn.tp);Nu&&Nu.ekle(Nr,Uu,Fr,Mn.a,Mn.s,"yur",Mn.t*1.1,"yur",0,0,[Mn.c.r,Mn.c.g,Mn.c.b],0)}if(Math.random()<q*5){let Mn=qt.L[Math.random()*qt.L.length|0],[Dr,Ys]=qt.y.at(nn-Mn.b);fn.at(Dr+Fi(.6),et(Dr,Ys)+.2,Ys+Fi(.6),Fi(.4),.5,Fi(.4),.4,1.4,1.3,O(Dr,Ys)[4]>.5?Ge.kar:Ge.toz,.28,0,0,1)}}}for(let qt in te)te[qt].count=ge[qt]||0,ge[qt]&&(te[qt].instanceMatrix.needsUpdate=!0);for(let qt in z)z[qt].son();for(let qt=_e.length-1;qt>=0;qt--){let He=_e[qt];if(He.t+=q,He.t>4){_e.splice(qt,1);continue}if(Math.random()<q*40){let nn=Math.random()*Pr,En=4+Math.random()*3;fn.at(He.x+Math.sin(nn)*En,.8,He.z+Math.cos(nn)*En,Fi(2),1.5,Fi(2),.8,2.6,1,Math.random()<.3?Ge.ates:Ge.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<q*5&&Jn.cal("kilic"+(Math.random()*3|0),Yn(He.x,He.z)*.5)}if(Jt&&Jt.K){let qt=Jt.K,He=qt.sure(Jt.k),nn=Jt.t/He;Jt.t+=q,Jt.t0+=q,Jt.bl=Math.max(0,Jt.bl-q/.28);let En=Jt.t/He;Jt.k==="ulu"&&En>.12&&nn<=.12&&Jn.cal("kuk"+Jt.ty,Yn(Jt.x,Jt.z)*.8);let Ri=Mn=>{Jt.k0=Jt.k,Jt.t0=Jt.t,Jt.bl=1,Jt.k=Mn,Jt.t=0};Jt.k!=="dur"&&En>=1&&Ri("dur"),Jt.k==="dur"&&(Jt.next-=q)<0&&(Ri(Math.random()<.55?"ulu":"sal"),Jt.next=7+Math.random()*8),qt.bas(),qt.ekle(Jt.x,Jt.y-(Jt.ty===4?.2:0),Jt.z,Jt.a,1.02,Jt.k,Jt.t,Jt.k0,Jt.t0,Jt.bl,null,0),qt.son()}for(let qt of It.values())for(let[He,nn,En]of qt.sp)He.rotateOnAxis(nn,En*q);if((Ie-=q)<0){Ie=.07;for(let qt of It.values())if(qt.ates.length&&Math.abs(qt.X-Ut.x)+Math.abs(qt.Z-Ut.z)<Ut.d*.9)for(let He of qt.ates.slice(0,3))fn.at(qt.X+He[0]*qt.s+Fi(.1),qt.y+He[1]*qt.s,qt.Z+He[2]*qt.s+Fi(.1),Fi(.2),1.3,Fi(.2),.4*(He[3]||1),.1,.5,Ge.ates,.8,.85,-.5,.5)}let me=O(Ut.x,Ut.z),ce=me[4],Re=me[5];for(Oe+=q*(ce>.5&&Ut.d<200?26:0);Oe>1;){Oe--;let qt=Ut.d*.42;fn.at(Ut.x+Fi(qt),7+Math.random()*7,Ut.z+Fi(qt),1.2+Fi(.6),-3,.6,.18,.18,4,Ge.kar,.95,0,0,0)}if(fn.kare(q),(we-=q)<0){we=.25;let qt=ve.night.value;Jn.dongu("d_ordu",ue),Jn.dongu("d_ruzgar",$e(.1+ce*.35+Re*.18+(Ut.d-90)*.002,.05,.5)),Jn.dongu("d_kus",(1-ce)*(1-Re*.7)*(1-qt)*.3),Jn.dongu("d_gece",(1-ce)*qt*.3)}let Ue=$e(Ut.d*.62,24,100),Xe=Ue*2/_*4,An=Math.round(Ut.x/Xe)*Xe,ei=Math.round(Ut.z/Xe)*Xe,an=g.shadow.camera;Math.abs(an.right-Ue)>2&&(an.left=-Ue,an.right=Ue,an.top=Ue,an.bottom=-Ue,an.near=10,an.far=260,an.updateProjectionMatrix()),g.target.position.set(An,0,ei),g.position.set(An,0,ei).addScaledVector(Ru,130),wn.uSD.value.copy(Ru).transformDirection(d.matrixWorldInverse),mn.uSD.value.copy(wn.uSD.value),l.render(h,d),ze=st}let rs=0,Kn={TUM:Vt,AZ:tt,egim:Ve,kare:tn,C:Ut,scr:Z,lim:Xn,secim:D,altigen:le,yer:L,zem:et,MV:Xt,YP:It,sc:h,cam:d,isik:oe,toz:fn,merkez:()=>le(Ut.x,Ut.z),bosss:()=>Jt,git(q,st,bt=1){let[ct,vt]=t.xy(q);if(On=qn=0,ci=null,Ut.tx=Ln(ct,vt),Ut.tz=kn(vt)+1,st&&(Ut.td=st),Xn(),bt)for(let _t of["x","z","d"])Ut[_t]=Ut["t"+_t]},suz(q,st){ci={x0:Ut.x,z0:Ut.z,x1:q,z1:st,t:0,s:.75}},goster(q){xn=q,yi.clear(),On=qn=0,q?(rs=ve.snow.value,ve.snow.value=0,l.shadowMap.autoUpdate=!0,he=-1,Te=0,ye(),n.alt(Kn)):(ve.snow.value=rs,xi.uF.value.set(170,460),xi.uB.value=1,Jn.dongu("d_ordu",0),n.alt(null))},hazirla(q){return Nt(q)}};return Kn}var Ol=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Js;t.deleteAttribute("uv");let e=new Qs({side:li}),i=new Qs,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vn(t,i,6),o=new ii;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Ce(t,Aa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ce(t,Aa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new Ce(t,Aa(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new Ce(t,Aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new Ce(t,Aa(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ce(t,Aa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Aa(n){return new ln({color:0,emissive:16777215,emissiveIntensity:n})}var up={},Iu=(n,t)=>up[n]||=Hi(n+".bin?v="+t).catch(e=>{throw delete up[n],e}),fp={},dp=(n,t)=>fp[n]||=new Promise((e,i)=>{let s=new Image;s.onload=()=>{let r=new jn(s);r.colorSpace=ai,r.flipY=!1,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,e(r)},s.onerror=()=>{delete fp[n],i(new Error("doku "+n))},s.src=n+".webp?v="+t}),Wx=null,zl=n=>Wx||=new da(n).fromScene(new Ol,.03).texture,Pu=["#33456f","#1f8f88","#3f7f34","#b5371a","#4f9cc4","#b8892a","#8c2a20","#5c49b8","#6a9f22","#5c2a86"].map(n=>new Ht(n)),Xx=["#7fb4ff","#58ffe6","#8dff6a","#ff7a2a","#9fe6ff","#ffd257","#ff5a3a","#b79cff","#c8ff4a","#d07aff"],Ea=class{constructor(t,e,i){this.sc=t,this.v=e,this.ad=i,this.P={},this.hazir=0,this.kl="dur",this.t=0,this.b=0,this.key=null,this.R=new zn,t.add(this.R),this.cag=0}parca(t,e,i){let s={...t,tb:e.tb,nb:e.H.nb,fr:e.H.fr,H:{...t.H,clip:e.H.clip}},r=new Si(s,{max:1,g:1,...i});return this.R.add(r.mesh),r}async giy(t){let e=t||[],i=e.slice(0,7).join();if(i===this.key)return;this.key=i;let s=++this.cag,r=this.v,a=this.ad,o=_=>e[_]?+e[_][1]-1:-1,c=_=>e[_]&&e[_][2]!=null?+e[_][2]:-1,l=e[0]&&e[0][0]==="y",f=o(3)>=0&&!l,u="gan"+(l?"y":f?"i":"n"),h=[["g"+a,"g"]];e[0]&&h.push(["g"+e[0][0]+o(0),0]),o(1)>=0&&h.push(["gh"+a+o(1),1]),o(2)>=0&&h.push(["ga"+a+o(2),2]),f&&h.push(["gs"+o(3),3]),o(4)>=0&&h.push(["gt"+a+o(4),4]),o(5)>=0&&h.push(["gm"+a+o(5),5]);let d=o(6)>=0?Iu("ec"+[2,0,0,0][o(6)],r):null,[p,x,...m]=await Promise.all([Iu(u,r),dp("g"+a,r),...h.map(([_])=>Iu(_,r).catch(b=>(console.warn(_,b),null)))]),g=d&&await d.catch(()=>null),y={};if(await Promise.all(m.map(async(_,b)=>{_&&_.H.tx&&(y[b]=await dp(_.H.tx,r))})),s!==this.cag)return;let M=[];m.forEach((_,b)=>{if(!_)return;let[w,v]=h[b];if(v==="g"){let S=_.H.gr,I=o(1)>=0;for(let P in S){if(P==="sac"&&I||P==="sacm"&&!I||P==="ciz"&&o(4)>=0)continue;let N=this.parca(_,p,{tU:x,ar:S[P]});N.set=Math.max(c(2),-1),M.push(N)}}else{let S=this.parca(_,p,{tU:y[b]||(v===4?x:null),gl:c(v)<0?"#ffb347":Xx[c(v)]});S.set=c(v),M.push(S)}});for(let _ of this.L||[])this.R.remove(_.mesh),_.mesh.geometry.dispose(),_.mesh.material.dispose();this.L=M,this.at&&(this.R.remove(this.at.mesh),this.at=null),g&&(this.at=new Si(g,{max:1,boya:1,kb:.012,ts:Hs}),this.at.set=c(6),this.R.add(this.at.mesh)),this.H=p.H,this.hazir=1}oyna(t){!this.H||!this.H.clip[t]||(this.k0=this.kl,this.t0=this.t,this.kl=t,this.t=0,this.b=1)}sure(t){return this.H.clip[t][2]}ciz(t,e,i,s,r,a,o,c=0){if(!this.hazir)return!1;this.t+=t,this.kl!=="dur"&&!this.H.clip[this.kl][3]&&this.kl!=="ol"&&this.t>this.sure(this.kl)&&this.oyna("dur"),this.b=Math.max(0,this.b-t/.22);for(let l of this.L){let f=l.set>=0?Pu[l.set]:o;l.bas(),l.ekle(e,i,s,r,a,this.kl,this.t,this.k0||"dur",this.t0||0,this.b,[f.r,f.g,f.b],c),l.son()}if(this.at){let l=this.at.set>=0?Pu[this.at.set]:o;this.at.bas(),this.at.ekle(e+this.ax*a,i,s+this.az*a,r+(this.aa||0),a*.86,"dur",this.t+1,"dur",0,0,[l.r,l.g,l.b],0),this.at.son()}return!0}cizA(t,e,i,s,r,a,o,c,l,f,u){if(!this.hazir)return!1;let h=this.H.clip;h[a]||(a="dur"),h[c]||(c=a);for(let d of this.L){let p=d.set>=0?Pu[d.set]:u;d.bas(),d.ekle(t,e,i,s,r,a,o,c,l,f,[p.r,p.g,p.b],0),d.son()}return this.at&&(this.at.mesh.visible=!1),!0}sakla(){for(let t of this.L||[])t.mesh.visible=!1;this.at&&(this.at.mesh.visible=!1)}ax=.72;az=-.95;aa=.5;goster(t){this.R.visible=t}},Lu={"0m":["b20","h20","a30","s20","t20","m10"],"0f":["k20",null,"a20","s30","t30","m20"],"1m":["k35",null,"a35",null,"t35","m15"],"1f":["y31",null,"a21",null,"t21","m31"],"2m":["b22",null,"a12","s22","t12","m22"],"2f":["y22",null,"a32",null,"t22","m32"]},Bl=n=>{let t=window.G,e=t&&t.hero&&t.hero(),i=e&&t.P&&t.P[t.uid];return e&&i&&n===i.tr+"mf"[e.g]?e.eq||[]:Lu[n]};var gp=(n,t,e)=>new nt(n,t,e),ku=6.28318,Xs=(n,t,e)=>n+(t-n)*e,Lr=n=>(n=$e(n,0,1),n*n*(3-2*n)),We=(n=1)=>(Math.random()-.5)*2*n,pp=gp(-40,78,46).normalize(),qx=Je("#b03226"),mp=[{a:[1,0,0,0],t:["cam","cam","hus","ikiz"],k:1,f:"#cfe0ec"},{a:[0,1,0,0],t:["hurma","palm","akasya","yuka"],k:0,f:"#ecd9b0"},{a:[0,0,0,.6],t:["mese","cam","akhus","ulu"],k:0,f:"#c5dfe0"},{a:[0,0,0,.9],t:["uvez","mese","kuru","uvez"],k:0,f:"#d8c8b0"},{a:[0,0,1,0],t:["kuru","kuru"],k:0,f:"#6a4a40"},{a:[0,0,0,1],t:["ulu","mese","sogut","cam"],k:0,f:"#a9c8a8"},{a:[1,0,0,0],t:["kuru","cam","hus"],k:1,f:"#bcd8ee"},{a:[0,1,0,0],t:["akasya","kuru","yuka"],k:0,f:"#eccf96"},{a:[0,.75,0,.3],t:["palm","hurma","palm"],k:0,f:"#a8d4dc",su:1}];async function xp(n,{E:t,q:e=1,v:i="0"}){await zs("canli.webp?v="+i);let{re:s,ic:r}=n,a=new Mi,o=new Cn(34,.5,1,260);a.background=new Ht("#a9d3ee"),a.fog=new ds("#c5dfeb",60,170);let c=new pi("#fff0d0",3.1),l=new Gi("#cfe6ff","#a08c5c",1.7),f=new pi("#ffd9a8",.7),u=new xs("#ff8a3a",0,26,1.6);c.castShadow=!0,c.shadow.mapSize.set(e?2048:1024,e?2048:1024),Object.assign(c.shadow.camera,{left:-17,right:17,top:24,bottom:-24,near:10,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,c.position.copy(pp).multiplyScalar(80),f.position.set(30,26,-50),a.add(c,c.target,l,f,u);let h=document.createElement("canvas");h.width=h.height=256;let d=h.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,256,256);let p=80,x=(j,Nt,Lt,wt,R)=>{d.save(),d.translate((j+p)*1.6,(Nt+p)*1.6),d.scale(Lt*1.6,wt*1.6);let ut=d.createRadialGradient(0,0,0,0,0,1);ut.addColorStop(0,`rgba(255,0,0,${R})`),ut.addColorStop(.6,`rgba(255,0,0,${R*.8})`),ut.addColorStop(1,"rgba(255,0,0,0)"),d.fillStyle=ut,d.beginPath(),d.arc(0,0,1,0,ku),d.fill(),d.restore()};x(0,1,10,13,.75),x(0,26,5,26,.6),x(0,-20,5,20,.6);let m=new gs(h);m.colorSpace=ai;let g=cp(m,p),y=(j,Nt)=>{let Lt=Math.hypot(j/11,(Nt-2)/22);return _n(.9,1.7,Lt)*((hr(j*.07+3,Nt*.07)-.25)*7+_n(1.5,3.2,Lt)*7*Ts(j*.04,Nt*.04+7))},M=Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std",{value:0}),_=Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std",{value:1}),b=new fr(a,r.smat,e?520:260),w={},v=null;function S(j){if(v&&a.remove(v.g),w[j]){v=w[j],a.add(v.g);return}let Nt=mp[j]||mp[2],Lt=new zn,wt=new In(150,170,90,100).rotateX(-Math.PI/2).translate(0,0,-14),R=wt.attributes.position,ut=new Float32Array(R.count*4);for(let zt=0;zt<R.count;zt++){let Vt=R.getX(zt),C=R.getZ(zt),T=y(Vt,C);Nt.su&&(T-=_n(-17,-23,C)*5),R.setY(zt,T);let Y=j===4?_n(.35,.6,Ts(Vt*.09+5,C*.09))*_n(.8,1.2,Math.hypot(Vt/9,(C-2)/18)):0;ut.set(j===4?[0,0,.2+Y*.8,0]:Nt.a,zt*4)}wt.setAttribute("aw",new pn(ut,4)),wt.computeVertexNormals();let it=new Ce(wt,g);if(it.receiveShadow=!0,Lt.add(it),Nt.su){let zt=new In(150,80,40,24).rotateX(-Math.PI/2).translate(0,-.42,-58),Vt=zt.attributes.position,C=new Float32Array(Vt.count);for(let Y=0;Y<Vt.count;Y++)C[Y]=-.42-(y(Vt.getX(Y),Vt.getZ(Y))-_n(-17,-23,Vt.getZ(Y))*5);zt.setAttribute("dp",new pn(C,1));let T=new Ce(zt,r.wm);T.renderOrder=1,Lt.add(T)}let It=wi(j*77+5),Et=[],fe=[];for(let zt=0;zt<260;zt++){let Vt=(It()-.5)*110,C=-72+It()*104,T=Nt.t[Math.floor(It()*Nt.t.length)],Y=It(),Dt=It();Math.hypot(Vt/11.5,(C-2)/23)<1.02||Math.abs(Vt)<6&&C<0||It()>(Nt.a[1]>.5?.25:.62)||Nt.su&&C<-14||C>22&&Math.abs(Vt)<20||Et.push([T,Vt,y(Vt,C)-.1,C,Vs[T][2]*(.75+Y*.4),Dt<.5?1:-1,.85+Dt*.2,Nt.k])}Et.length&&Lt.add(ur(Et));for(let zt=0;zt<9;zt++){let Vt=It()<.5?-1:1,C=Vt*(10+It()*9),T=-24+It()*44;Nt.su&&T<-15||fe.push(...Cr(Nt.k?["yigin","buz","kayalar"][zt%3]:["kayalar","kutukler","kayalar"][zt%3],C,0,T,.9+It()*.7,It,y))}for(let zt of ws(fe,It,!0,Nt.k?va:ya))Lt.add(zt);v=w[j]={g:Lt,Y:Nt,n:j},a.add(Lt)}let I=[];a.environment=zl(s),a.environmentIntensity=.5;let P={},N=null,B=(j,Nt,Lt,wt)=>{if(N&&(a.remove(N),N=null),!Nt&&!wt)return;let R=wt?"k"+j:j+"_"+Nt,ut=P[R]||=(()=>{let fe=wt?Eo(j===1?1:0):Ao(j,Nt);return{d:fe.done(),s:(fe.subs||[]).map(Vt=>[Vt.g.done(),Vt.m])}})(),it=new zn,It=new Ce(ut.d,Lt?_:M);It.castShadow=It.receiveShadow=!0,it.add(It);for(let[fe,zt]of ut.s){let Vt=new Ce(fe,Lt?_:M);Vt.applyMatrix4(zt),Vt.castShadow=!0,it.add(Vt)}let Et=wt?1.9:1.75;it.scale.setScalar(Et),it.position.set(0,0,wt?-26:-37.5),a.add(it),N=it},O={},V={},K={},ft=(j,Nt)=>O[j]?O[j]:(V[j]||(V[j]=Hi(j+".bin?v="+i).then(Lt=>{let wt=O[j]=new Si(Lt,{max:90,boya:1,kb:.012,ts:Hs,...Nt});a.add(wt.mesh)}).catch(Lt=>{console.error(Lt),setTimeout(()=>delete V[j],4e3)})),null),U=r.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float r=length(vU); float a=smoothstep(.98,.9,r)*smoothstep(.66,.88,r); float b=smoothstep(.95,.2,r)*.25; float k=.7+.3*sin(atan(vU.y,vU.x)*8.+uT*2.); gl_FragColor=vec4(1.,.82,.36,a*k*.95+b);
#include <colorspace_fragment>
}`,{uT:ve.time},{depthWrite:!1}),ot=[0,1].map(()=>{let j=new Ce(new In(3.4,3.4).rotateX(-Math.PI/2),U);return j.renderOrder=3,j.visible=!1,a.add(j),j}),at=new Ka(.025,.025,.95,5).rotateX(Math.PI/2),gt=new Vn(at,new ra({color:"#e9d6a8"}),90);gt.frustumCulled=!1,gt.count=0,a.add(gt);let H=new Vn(new yr(.42,1),new ln({color:"#7a7670"}),12);H.castShadow=!0,H.frustumCulled=!1,H.count=0,a.add(H);let k=[],tt=[],L=new ii,et={},Q=j=>et[j]||=(()=>{let Nt=new Vn(Co(j),Ei(new ln({vertexColors:!0}),"inst",{value:0}),6);return Nt.castShadow=!0,Nt.frustumCulled=!1,Nt.count=0,a.add(Nt),Nt})(),mt=["inf","arc","cav","eli","cav","ram","cat","eli","koy"],yt=["hyaban","hkurt","hayi","bos1"],A=null;function ht(j){let Nt=j.bs,Lt=wi(Math.floor(j.r.t%99991)+3);S(Nt?4+Nt.ty:Math.min(3,j.sc));let wt=!Nt&&!j.oasis&&j.r.k!=="adv";B(j.R.d&&j.R.d.tr<3?j.R.d.tr:0,wt&&j.wall?j.wall<6?6:j.wall<12?11:17:0,v.Y.k,wt&&!j.wall),A={B:j,U:[],bt:0,bk:"dur",bk0:"dur",bt0:0,bbl:0,son:0,cz:0};for(let R of[0,1]){let ut=j.U.filter(C=>C.side===R),it=C=>C.hero?0:C.i===3?1:C.i===0?2:C.i===7?3:C.i===2?4:5,It=ut.filter(C=>![1,5,6].includes(C.i)).sort((C,T)=>it(C)-it(T)),Et=ut.filter(C=>C.i===1),fe=ut.filter(C=>C.i===5||C.i===6),zt=R?-1:1,Vt=[0,-2.5,2.5,-4.9,4.9];It.forEach((C,T)=>{let Y=Math.floor(T/5),Dt=T%5;C.X=Nt?[0,-2.7,2.7,-5,5][Dt]*(Y?.9:1)+(Y?1.1:0):Vt[Dt]+(Y%2?1.2:0),C.Z=Nt?(Y?6.4:[3.4,2.9,2.9,.7,.7][Dt])+(Y>1?3:0):zt*(2+Y*2.7)}),Et.forEach((C,T)=>{let Y=T%5;C.X=Vt[Y]*.92,C.Z=(Nt?9.4:zt*7.6)+(R?-1:1)*Math.floor(T/5)*2}),fe.forEach((C,T)=>{C.X=C.i===5?T%2?1.6:-1.6:(T%2?1:-1)*(3+Math.floor(T/2)*2),C.Z=C.i===5&&!R?4.5:Nt?12.6:zt*11.2});for(let C of ut){let T=C.hero||C.i>4?1:C.tr>2?C.i>1?1:2:C.i===2||C.i===4?2:e?4:3;for(let Y=0;Y<T;Y++){let Dt=T===1?0:T===2?(Y?.75:-.75)*(C.i===2?1:.8):(Y%2-.5)*1.15,Pt=T<3?0:((Y>>1)-.5)*1.2*zt;A.U.push({u:C,dx:Dt+(Lt()-.5)*.22,dz:Pt+(Lt()-.5)*.22,f:Lt(),td:C.td?C.td+Lt()*.9:0,h:Lt(),a:R?0:Math.PI,s:(C.hero?1.22:.96+Lt()*.08)*1.02,n:Y})}}}A.isi=j.L?j.L.n:0,k.length=tt.length=0}let $=gp(0,0,0),W=(j,Nt,Lt,wt,R)=>($.set(j,Nt,Lt).project(o),[($.x*.5+.5)*wt,(-$.y*.5+.5)*R]);function J(j,Nt,Lt){let wt=new Ht(Nt.f).lerp(new Ht("#142240"),j);a.background.copy(wt),a.fog.color.copy(wt),xi.fg.value.copy(wt),r.WU.fg.value.copy(wt),c.color.set(Lt?"#ffc79a":"#fff0d2").lerp(new Ht("#7fa4ff"),j),c.intensity=3.1*(1-j)+1.6*j,l.intensity=1.7*(1-j)+1.3*j,l.color.set("#d2e8ff").lerp(new Ht("#5a76c8"),j),l.groundColor.set(Lt?"#c0522a":"#a09a62").lerp(new Ht("#28305a"),j),ve.night.value=j,mn.uN.value=j}let dt=null,Bt=0,Wt=(j,Nt,Lt)=>{if(!dt||!A)return;let{B:wt,W:R,H:ut}=dt,it=wt.T,It=wt.tC,Et=wt.tE,fe=wt.bs;j=it<Bt?0:Math.min(.1,it-Bt),Bt=it,mn.uT.value=Lt,Math.abs((A.nn??-1)-A.isi)>.001&&(A.nn=A.isi,J(A.isi,v.Y,v.n===4));let zt=R/ut,Vt=Lr(it/2.8),C=(fe?41:39)*(zt<.62?.56/Math.max(.42,zt):1)*(zt>.9?.74:1),T=Xs(C*1.5,C,Vt),Y=Xs(.5,0,Vt)+.16*Math.sin(it*.21),Dt=Xs(.42,fe?.62:.74,Vt),Pt=fe?1.2:.4,Yt=fe?2.6:.6,Qt=wt.shake*.022;o.aspect=zt,o.updateProjectionMatrix(),o.position.set(Math.sin(Y)*Math.cos(Dt)*T+We(Qt),Yt+Math.sin(Dt)*T+We(Qt),Pt+Math.cos(Y)*Math.cos(Dt)*T),o.lookAt(We(Qt)*.5,Yt,Pt),o.updateMatrixWorld(),wn.uSD.value.copy(pp).transformDirection(o.matrixWorldInverse),mn.uSD.value.copy(wn.uSD.value);for(let z in O)O[z].bas();let Ct={ram:0,cat:0},F=0,lt={};for(let z of A.U){let rt=z.u,kt=rt.side?-1:1,te=.15+(rt.d0||0)*.7,At=$e((it-te)/(It-.3-te),0,1),ee=fe?!!fe.dead:rt.side===(wt.R.win?0:1),Xt=rt.side?wt.oasis?9:17:21,Ft=rt.X+z.dx,ne=rt.Z+z.dz+kt*Xt*(1-(At*(2-At)*.4+At*.6)),Ee=At<1?At<.75?"kos":"yur":"haz",Ot=it+z.f*3,se=rt.side?0:Math.PI,ie=0;if(fe&&At>=1&&(se=Math.atan2(-Ft,-5.5-ne)),it>=It-.15&&it<Et&&!(z.td&&it>z.td)){let Ve=it-It;if(wt.none)ne-=kt*Lr(Ve/wt.len)*14,Ee="yur";else if(rt.i===1){let Qn=(Ve+z.f*1.7+1.2)/1.7,On=Math.floor(Qn);Ee="sal",Ot=(Qn-On)*1.7,On!==z.j&&Qn-On>.62&&(z.j=On,re(rt,z,Ft,ne))}else if(rt.i===5||rt.i===6)Ee="dur";else{let xn=Lr(Ve/.8),Qn=Math.abs(rt.Z)<3||fe?0:Lr((Ve-1.2-z.f)/2);ne-=kt*(fe?.35:1.05*xn+Qn*1.9);let On=rt.i===2?1.9:1.55,qn=(Ve+z.f*On)/On,ci=qn-Math.floor(qn);Ee="sal",Ot=ci*On,ne-=kt*.28*Math.sin(ci*ku)*.5,Math.random()<j*.55&&b.at(Ft+We(.4),1+Math.random()*.7,ne-kt*.6,We(2),2+Math.random()*2,We(2),.12,.03,.35,Ge.altin,.95,.9,9,.5),Math.random()<j*.5&&b.at(Ft+We(.5),.2,ne,We(.6),.7,We(.6),.3,1.3,1,v.Y.k?Ge.kar:Ge.toz,.35,0,0,1)}}if(it>=Et&&!(z.td&&it>z.td)){let Ve=it-Et;if(ee){if(Ee=rt.i===5||rt.i===6?"dur":Math.floor(Ve/1.5+z.f*2)%2?"haz":"sal",Ot=Ve+z.f,ne=z.z??ne,Ft=z.x??Ft,!rt.side&&wt.R.win&&!fe&&Ve>.8){let xn=Lr((Ve-.8)/4);ne-=xn*9,Ee="kos",Ot=it+z.f}}else{let xn=Math.max(0,Ve-z.f*.4);ne=(z.z??ne)+kt*xn*6,Ft=z.x??Ft,se=rt.side?Math.PI:0,Ee="kos",Ot=it+z.f}}else z.td&&it>z.td||(z.x=Ft,z.z=ne);if(z.td&&it>z.td){let Ve=it-z.td;if(Ft=z.x??Ft,ne=z.z??ne,Ee="ol",Ot=Ve,ie=-Math.max(0,Ve-3.2)*.5,!z.du){z.du=1;for(let xn=0;xn<4;xn++)b.at(Ft+We(.5),.2,ne+We(.5),We(1.2),.8,We(1.2),.4,1.5,.9,v.Y.k?Ge.kar:Ge.toz,.4,0,0,1.4)}if(ie<-.9)continue}if(it<te)continue;let _e=se-z.a;_e=Math.atan2(Math.sin(_e),Math.cos(_e)),z.a+=_e*Math.min(1,j*7);let de=y(Ft,ne)+ie;if(z.n===0){rt.px=0;let Ve=W(Ft-z.dx,de,ne-z.dz,R,ut);rt.px=Ve[0],rt.py=Ve[1],rt.tag=rt.hero&&!(rt.td&&it>rt.td)?(([xn,Qn])=>[xn,Qn])(W(Ft,de+2.7,ne,R,ut)):null}if(rt.i===5||rt.i===6){let Ve=rt.i===5?"ram":"cat",xn=Q(Ve),Qn=wt.st.some(qn=>qn.u===rt&&it>qn.t-.1&&it<qn.t+.35)?.12:0;if(z.td&&it>z.td)continue;let On=Ct[Ve]++;if(On<6){let qn=ne;rt.i===5&&it>It&&it<Et&&(qn=4.5-Lr((it-It)/1.5)*1+.5*Math.sin(it*4)),L.position.set(Ft,de+.05,qn),L.rotation.set(-Qn,rt.side?0:Math.PI,0),L.scale.setScalar(1.15),L.updateMatrix(),xn.setMatrixAt(On,L.matrix)}continue}At<1&&Math.random()<j*1.6&&b.at(Ft+We(.4),de+.15,ne,We(.5),.5,kt*.8,.3,1.4,1.1,v.Y.k?Ge.kar:Ge.toz,.32,0,0,1);let Jt,Qe=null,fn;rt.hero?Jt=null:rt.tr>2?(Jt=yt[rt.i],rt.i===3&&(Qe={...ns[1],boya:0})):Jt="u"+rt.tr+mt[rt.i];let Ut=rt.hero?I[rt.side]:ft(Jt,Qe);if(!Ut||rt.hero&&!Ut.hazir)continue;let Wn=rt.side===(wt.mine||0);fn=rt.tr>2?null:rt.side===0&&wt.mine===0||rt.side===1&&wt.mine===1?Ta[rt.tr]:qx;let Ti=rt.hero?Ut.H.clip:Ut.M.H.clip;Ti[Ee]||(Ee="dur"),z.kl&&!Ti[z.kl]&&(z.kl=Ee);let Xn=(rt.i===1&&Ee==="sal",1);if(z.kl!==Ee&&(z.k0=z.kl,z.t0=z.tt,z.bl=z.kl?1:0,z.kl=Ee),z.tt=Ot,z.bl=Math.max(0,(z.bl||0)-j/.16),rt.hero?Ut.cizA(Ft,de,ne,z.a,z.s,Ee,Ot,z.k0||Ee,z.t0||0,z.bl,fn):Ut.ekle(Ft,de,ne,z.a,z.s*(Jt==="bos1"?.3:1),Ee,Ot*Xn,z.k0||Ee,z.t0||0,z.bl,fn?[fn.r,fn.g,fn.b]:null,0),rt.hero&&F<2&&!(z.td&&it>z.td)){let Ve=ot[F++];Ve.visible=!0,Ve.position.set(Ft,de+.06,ne)}}for(let z=F;z<2;z++)ot[z].visible=!1;for(let z in et)et[z].count=Math.min(6,Ct[z]||0),et[z].instanceMatrix.needsUpdate=!0;let Tt=0;if(fe){let z=ft("bos"+fe.ty,{max:1,boya:0,...ns[fe.ty]}),rt=-5.5,kt=Lr((it-.2)/1.9);if(z){let te=ne=>z.sure(ne),At=ne=>{z.M.H.clip[ne]||(ne=ne==="ol"?"vur":"dur"),A.bk0=A.bk,A.bt0=A.bt,A.bbl=1,A.bk=ne,A.bt=0};if(A.bt+=j,A.bt0+=j,A.bbl=Math.max(0,A.bbl-j/.25),A.bt===0&&!A.g&&At("yur"),!A.g&&it>.1&&(A.g=1,At("yur")),A.g===1&&it>1.9&&(A.g=2,At("ulu")),wt.lt&&A.lt!==wt.lt&&(A.lt=wt.lt,At("sal"),A.vz=it+.55),A.vz&&it>A.vz){A.vz=0;for(let ne=0;ne<34;ne++){let Ee=Math.random()*ku,Ot=1+Math.random()*3;b.at(Math.sin(Ee)*Ot,.3,rt+6+Math.cos(Ee)*Ot,Math.sin(Ee)*7,2+Math.random()*3,Math.cos(Ee)*7,.7,2.4,.9,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][fe.ty],.7,fe.ty===3?.2:.75,3,2.4)}}fe.dead&&it>Et-.5&&!A.ol&&(A.ol=1,At("ol")),!A.ol&&["sal","ulu","vur"].includes(A.bk)&&A.bt>te(A.bk)&&At("dur"),!A.ol&&it>Et+.3&&!A.s&&(A.s=1,At("ulu")),A.bk==="yur"&&it>2.1&&At("dur");let ee=rt-16*(1-kt);z.ekle(0,y(0,ee),ee,0,1.12,A.bk,A.bt,A.bk0,A.bt0,A.bbl,null,wt.hf?wt.hf*.13:0);let Xt=W(0,0,ee,R,ut),Ft=W(0,9.5,ee,R,ut);wt.bx=Xt[0]/R,wt.bh=Xt[1]-Ft[1],Tt=Xt[1]}}for(let z in O)O[z].son();if(wt.wd&&it>wt.wd){for(let z of[-3.2,0,3.2])Math.random()<j*16&&(b.at(z+We(1),1+Math.random()*4,-15.5+We(.8),We(.4),2.6,We(.4),1.5,.3,.8,Ge.ates,.85,.9,-.5,.4),b.at(z+We(1),4,-15.5,We(.6)+.5,2.4,We(.4),1.2,3.4,2.2,Ge.duman,.45,0,0,.3));u.position.set(0,4,-14),u.intensity=60+20*Math.sin(Lt*13)}else u.position.set(0,3,0),u.intensity=A.isi*26;if(A.isi>.4&&Math.random()<j*6)for(let z of[-7.6,7.6])b.at(z,1.5,2+We(9),We(.2),1.4,We(.2),.5,.1,.7,Ge.ates,.8,.9,0,.4);v.Y.k&&Math.random()<j*40&&b.at(We(14),9+Math.random()*6,We(20),1.2,-3,.5,.16,.16,4,Ge.kar,.95,0,0,0),v.n===4&&Math.random()<j*22&&b.at(We(14),.3,We(18),We(.6),1.8,We(.6),.12,.03,2.6,Ge.ates,.95,.95,0,.2);let D=0;for(let z=k.length-1;z>=0;z--){let rt=k[z];if(rt.t+=j/.62,rt.t>=1||j===0&&it<.2){k.splice(z,1);continue}let kt=te=>[Xs(rt.a[0],rt.b[0],te),Xs(rt.a[1],rt.b[1],te)+Math.sin(te*Math.PI)*3.6,Xs(rt.a[2],rt.b[2],te)];D<90&&(L.position.set(...kt(rt.t)),L.scale.setScalar(1),L.lookAt(...kt(Math.min(1,rt.t+.04))),L.updateMatrix(),gt.setMatrixAt(D++,L.matrix),A.isi>.5&&Math.random()<j*40&&b.at(...kt(rt.t),0,.3,0,.2,.05,.3,Ge.ates,.9,.95,0,0))}gt.count=D,gt.instanceMatrix.needsUpdate=!0,D=0;for(let z of wt.st){if(!z.go||z.bit)continue;if(!z.v3){let Xt=z.u,Ft=A.U.filter(Ot=>Ot.u.side!==Xt.side&&!(Ot.td&&it>Ot.td)),ne=Ft[Math.floor(Math.random()*Ft.length)];z.v3={a:[Xt.X,1.8,Xt.Z],b:fe?[We(1.5),4,-5.5]:Xt.side||!wt.wall||Math.random()<.5?[ne?ne.x||ne.u.X:0,.3,ne?ne.z||ne.u.Z:0]:[We(5),3,-15.5]};let Ee=W(...z.v3.b,R,ut);z.x=Ee[0]/R}let rt=$e(it-z.t,0,1),kt=z.v3,te=Xs(kt.a[0],kt.b[0],rt),At=Xs(kt.a[1],kt.b[1],rt)+Math.sin(rt*Math.PI)*8,ee=Xs(kt.a[2],kt.b[2],rt);if(rt>=1){z.bit=1;for(let Xt=0;Xt<16;Xt++)b.at(te+We(.8),At+.2,ee+We(.8),We(4),1.5+Math.random()*3,We(4),.5,2,.9,Xt%3?Ge.duman:Ge.ates,.6,Xt%3?0:.8,2,1.8);continue}D<12&&(L.position.set(te,At,ee),L.rotation.set(it*7,it*3,0),L.scale.setScalar(1),L.updateMatrix(),H.setMatrixAt(D++,L.matrix),b.at(te,At,ee,0,.2,0,.35,.1,.4,A.isi>.5?Ge.ates:Ge.duman,.4,A.isi>.5?.8:0,0,0))}H.count=D,H.instanceMatrix.needsUpdate=!0,b.kare(j);let G=W(0,0,1,R,ut),pt=W(0,1.75,1,R,ut);wt.sz=Math.max(20,G[1]-pt[1]),wt.cx=.5,A.yb=Tt,A.ye=W(0,1,-5,R,ut)[1],A.ya=W(0,1,5.5,R,ut)[1],s.render(a,o)};function re(j,Nt,Lt,wt){let R=A.B,ut=R.bs&&!j.side?null:A.U.filter(It=>It.u.side!==j.side&&!(It.td&&R.T>It.td));if(ut&&!ut.length)return;let it=ut&&ut[Math.floor(Math.random()*ut.length)];k.length<90&&k.push({t:0,a:[Lt,1.5,wt],b:it?[it.x??it.u.X,1,it.z??it.u.Z]:[We(1.6),2+Math.random()*4,-5.2]})}let le=0,$t=null;return{kare:Wt,sc:a,cam:o,get S(){return A},hazir:1,yukle(j){let Nt=new Set(j.U.map(wt=>wt.hero?null:wt.tr>2?yt[wt.i]:wt.i<5?"u"+wt.tr+mt[wt.i]:null));Nt.delete(null),Nt.forEach(wt=>ft(wt,wt==="bos1"?{...ns[1],boya:0}:null)),j.bs&&ft("bos"+j.bs.ty,{max:1,boya:0,...ns[j.bs.ty]});let Lt=[0,1].map(wt=>{let R=j.U.find(It=>It.hero&&It.side===wt),ut=R&&R.tr+"mf"[R.hero.g];if(I[wt]&&I[wt].ad!==ut&&(a.remove(I[wt].R),I[wt]=null),!R)return;let it=I[wt]||=new Ea(a,i,ut);return it.giy(R.hero.eq||(wt===(j.mine||0)?Bl(ut):Lu[ut])).then(()=>it.L.forEach((It,Et)=>{It.mesh.castShadow=Et<2})).catch(It=>console.warn(It))});return Promise.all([...Object.values(V),...Lt])},ac(j,Nt){le=1,$t={n:ve.night.value,s:ve.snow.value},ve.snow.value=0,j.insertBefore(s.domElement,Nt),s.shadowMap.autoUpdate=!0,A=null,n.size(),n.alt(this)},kapa(j){le&&(le=0,dt=null,A=null,j.insertBefore(s.domElement,j.firstChild),ve.night.value=$t.n,ve.snow.value=$t.s,n.alt(null),n.size())},ciz(j){let{B:Nt,W:Lt,H:wt,d:R,g:ut}=j;(!A||A.B!==Nt)&&(ht(Nt),Bt=0),dt=j,n.kare(performance.now()),ut.setTransform(1,0,0,1,0,0),ut.clearRect(0,0,ut.canvas.width,ut.canvas.height),ut.setTransform(R,0,0,R,0,0);for(let it of Nt.fx)if(it.k==="num"&&!it._){it._=1;let It=it.x>Lt/2?1:0;it.x=Lt*(.5+(Math.random()-.5)*.5),it.y=Nt.bs?It?A.yb-Nt.bh*.5:A.ya:It?A.ye:A.ya}Nt.fx=Nt.fx.filter(it=>it.k==="num"),Nt.ar.length=0,ut.textAlign="center",ut.lineJoin="round";for(let it of Nt.fx){let It=it.t/it.l;ut.globalAlpha=1-It*It,ut.font='700 21px "Roboto Condensed",sans-serif',ut.lineWidth=4,ut.strokeStyle="rgba(20,10,5,.85)",ut.strokeText(it.s,it.x,it.y-It*46),ut.fillStyle=it.c,ut.fillText(it.s,it.x,it.y-It*46)}ut.globalAlpha=1;for(let it of Nt.U)if(it.tag&&Nt.T<Nt.tC+1.6){let It=it.hero.n.split(" ")[0];ut.globalAlpha=$e(Nt.tC+1.6-Nt.T,0,1),ut.font='700 15px "Roboto Condensed",sans-serif',ut.textAlign="center",ut.lineWidth=4,ut.lineJoin="round",ut.strokeStyle="rgba(20,10,5,.85)",ut.strokeText(It,it.tag[0],it.tag[1]),ut.fillStyle="#ffe08a",ut.fillText(It,it.tag[0],it.tag[1]),ut.globalAlpha=1}}}}var Yx=[{w:"#6b4526",w2:"#8a5c34",y:["#e9e2d0","#35659c"],a:"#c9a04a"},{w:"#8a5a30",w2:"#b98a50",y:["#f3ead2","#2f9a96"],a:"#d8b25a"},{w:"#5d4a30",w2:"#7d6a44",y:["#e4ead0","#5f8a45"],a:"#a5814f"}];function vp(n,t){let e=new Nn(n*7+t+5),i=Yx[n],s=[2.5,4.3,6.4][t],r=[.72,1.15,1.65][t],a=[.5,.85,1.25][t],o=14,c=5;e.ao=0;let l=p=>{let x=p/o*2-1,m=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.6)),.62),g=a*(.42+.95*Math.pow(Math.abs(x),2.6)*(x>0?1.25:1)),y=[];for(let M=0;M<=c;M++){let _=M/c,b=r*m*Math.pow(Math.sin(_*1.5708),.7),w=-a*.55*(1-.75*x*x*x*x)+(g+a*.55*(1-.75*x*x*x*x))*(1-Math.cos(_*1.5708));y.push([b,w,x*s])}return y},f=[];for(let p=0;p<=o;p++)f.push(l(p));e.with("ahsap",()=>{for(let p=0;p<o;p++)for(let x=0;x<c;x++){let m=x===c-1?i.a:x%2?i.w:i.w2,g=f[p][x],y=f[p+1][x],M=f[p+1][x+1],_=f[p][x+1],b=v=>[-v[0],v[1],v[2]],w="#3c2a1a";e.quad(g,_,M,y,e.j(m,.06)),e.quad(b(g),b(y),b(M),b(_),e.j(m,.06)),e.quad(g,y,M,_,w),e.quad(b(g),b(_),b(M),b(y),w)}for(let p=1;p<o-1;p++){let x=f[p][c-2],m=f[p+1][c-2],g=a*.22,y=x[0]*.92,M=m[0]*.92;e.quad([y,g,x[2]],[-y,g,x[2]],[-M,g,m[2]],[M,g,m[2]],e.j(i.w2,.08))}});let u=p=>f[Math.round((p/s+1)/2*o)][c][1];if(t)for(let p of[-1,1])for(let x=0;x<(t===1?4:7);x++){let m=(x-(t===1?1.5:3))*s*.19,g=f[Math.round((m/s+1)/2*o)][c];e.push(p*(g[0]+.04),g[1]-.04,m,p*Math.PI/2,1),e.cyl(0,0,0,.001,.001,.001,3,i.a),e.pop(),e.push(p*(g[0]+.05),g[1]-.06,m,0,1,0,-p*Math.PI/2),e.cyl(0,0,0,.27,.25,.05,12,x%2?i.y[1]:i.a,{cap:1}),e.cyl(0,.05,0,.09,.05,.05,8,"#c8ccd0",{cap:1}),e.pop()}let h=p=>{let x=f[p>0?o:0][c],m=Math.sign(p),g=[.6,1.1,1.7][t],y=[0,x[1]-.1,x[2]-m*.05],M=[.12,.17,.24][t];for(let _=1;_<=6;_++){let b=_/6,w=[0,x[1]-.1+g*Math.sin(b*1.9)*1.02,x[2]+m*g*(.5*b-.62*b*b*(m>0?.3:1.2))];e.beam(y,w,M*2*(1-b*.45),i.w,{n:7}),y=w}if(m>0&&n===0){e.box(0,y[1]-.1,y[2]+M*1.3,M*1.7,M*1.5,M*3.2,i.w2);for(let _ of[-1,1])e.beam([_*M*.6,y[1]+M,y[2]],[_*M*1.2,y[1]+M*3,y[2]-M*1.6],M*.5,i.a,{n:5}),e.ball(_*M*.9,y[1]+M*.7,y[2]+M*1.6,M*.28,"#ffb03a",{d:0})}else m>0&&e.ball(0,y[1]+M*.6,y[2],M*1.5,i.a,{d:1,sy:1.1})};h(1),h(-1);let d=(p,x,m)=>{e.cyl(0,-.1,p,.06+t*.02,.045+t*.01,x,8,i.w),e.beam([-m,x*.9,p+.05],[m,x*.9,p+.05],.09,i.w2,{n:6}),n!==1&&e.beam([-m*.95,x*.24,p+.1],[m*.95,x*.24,p+.1],.06,i.w2,{n:6}),e.with("kumas",()=>{let M=(_,b)=>{let w=_/8*2-1,v=b/6,S=n===1?m*(1-v*.92):m*(.95+.05*v),I=(n===1?.55:.8)*(1-w*w)*Math.sin(Math.min(1,v*1.05)*Math.PI*.92)*m*.42;return[w*S+(n===1?v*m*.5:0),x*.9-v*x*.66,p+.1+I]};for(let _=0;_<8;_++)for(let b=0;b<6;b++){let w=n===1?b===2?i.y[1]:i.y[0]:i.y[_%2],v=M(_,b),S=M(_+1,b),I=M(_+1,b+1),P=M(_,b+1),N=[0,0,0,0];e.quad(P,I,S,v,w),e.quad(v,S,I,P,w)}}),e.with("kumas",()=>{e.quad([0,x*1.06,p],[0,x*1.06,p-.75],[0,x*.96,p-.6],[0,x*.94,p],i.y[1],[0,1,1,0]),e.quad([0,x*.94,p],[0,x*.96,p-.6],[0,x*1.06,p-.75],[0,x*1.06,p],i.y[1],[0,1,1,0])});for(let g of[-1,1])e.beam([0,x*.92,p],[g*r*.8,a*.4,p-s*.34],.025,"#3a2a1c"),e.beam([0,x*.92,p],[g*r*.8,a*.4,p+s*.3],.025,"#3a2a1c")};return t===0?d(.1,2.6,1.05):t===1?d(.1,4.4,1.9):(d(.9,6.4,2.6),d(-2.7,4.8,1.8),X.crate(e,.4,-.6,.5,.1,a*.22),X.barrel(e,-.5,-.9,.26,.55,void 0,a*.22)),e}function yp(n){let t=new Nn(91+n),e=gi[n];return t.ao=0,t.with("kalas",()=>{for(let i=0;i<26;i++)t.box(0,.42,-9+i*.7,2.5,.13,.64,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(-6+i*.7-.2,.42,6.2,.64,.13,2.1,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(2+i*.7-.2,.42,1.4,.64,.13,2,t.j("#8a6238",.12));for(let i of[-8,-4.6,-1.2,2.2,5.6,8.6])for(let s of[-1,1])t.cyl(s*1.28,-2.2,i,.17,.15,3.3,8,"#5c3f24"),t.cyl(s*1.28,1.08,i,.2,.2,.06,8,"#c9b07a",{cap:1});for(let i of[-6,-3.9])t.cyl(i,-2.2,7.1,.15,.14,3,8,"#5c3f24");for(let i of[4.2,6.2])t.cyl(i,-2.2,.5,.15,.14,3,8,"#5c3f24")}),X.crate(t,.6,-3,.72,.3,.55),X.crate(t,.75,-2.1,.55,-.2,.55),X.barrel(t,-.8,-5.4,.34,.74,void 0,.55),X.barrel(t,-.6,-4.6,.3,.66,void 0,.55),X.sack(t,.8,3.4,.36,.55),X.sack(t,.4,3.8,.32,.55),X.crate(t,-5.2,6.2,.6,.4,.55),t}var _p=["kmoloz","kumtasi","tas"],Vl=(n,t,e)=>new nt(n,t,e),Gl=Vl(-3,5,6).normalize(),Ci=(n=1)=>(Math.random()-.5)*2*n,Kx=[["#5b7088","#1c2632"],["#8a6a48","#2a1c12"],["#5c7a56","#18241a"]],jx=[["#6c7a86","#1b2229"],["#6c7a86","#1b2229"],["#4f93ab","#12232c"],["#c08a38","#33200c"],["#93403a","#22090e"]],Zx=[["#8a4a30","#22100c"],["#4f7a4c","#122016"],["#6f9fc4","#14283c"],["#b98d50","#33220f"],["#3f8f94","#0c2629"]],$x=[[-3.9,9.6,1.45],[5.1,-.9,1.62],[-4.1,-1.2,-.05]],Jx={k:[0,0,2,3],b:[0,1,1,3],y:[0,0,2,2],a:[0,1,2,3],m:[0,1,2,2],s:[0,1,2,3],h:[0,1,2,3],t:[0,1,2,3],c:[2,0,0,0]},Qx=["#3c4a70","#25a9a0","#4f9a3a","#e0501c","#7fc8ee","#d8a12e","#a8362c","#7a68e0","#8fd02e","#7a3aa8"].map(Je),tv=Je("#9a8a70");async function Mp(n,{q:t=1,v:e="0",S3:i}){await zs("canli.webp?v="+e);let{re:s,ic:r}=n,a=new Mi,o=new Cn(26,1,.1,200),c=new pi("#fff0d8",3.3),l=new Gi("#dfeaff","#8a7355",1.5),f=new pi("#9fc6ff",1.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-8e-4,c.shadow.normalBias=.03,a.add(c,c.target,l,f),a.environment=zl(s),a.environmentIntensity=.55;let u={},h=H=>u[H]||=new Ea(a,e,H),d=new Ce(new In(2,2),new si({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new Ht},b:{value:new Ht},t:ve.time},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t; void main(){ vec2 p=v-vec2(.5,.56); float r=length(p*vec2(1.1,1.)); float an=atan(p.y,p.x); float is=.5+.5*sin(an*9.+t*.25); is*=.5+.5*sin(an*5.-t*.18); vec3 c=mix(a*1.15,b,smoothstep(.0,.72,r)); c+=a*is*.22*smoothstep(.62,.05,r); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));d.renderOrder=-10,d.frustumCulled=!1,a.add(d);let p=Ei(new ln({vertexColors:!0,shadowSide:Ke}),"std",{value:0}),x=new fr(a,r.smat,160),m=[0,1,2].map(H=>{let k=new Nn(31+H),tt=gi[H],L=H===1?"#c9a874":H===2?"#8b9080":"#8d959b";k.ao=0,k.with(_p[H],()=>{k.cyl(0,-.62,0,1.55,1.42,.3,28,L,{cap:1}),k.cyl(0,-.32,0,1.3,1.22,.32,28,L,{cap:1})}),k.em=1.4,k.cyl(0,-.012,0,1.12,1.12,.012,36,H===1?"#ffcf5a":H===2?"#7dff9a":"#6fdcff",{cap:1}),k.em=0,k.with(_p[H],()=>k.cyl(0,-.008,0,1.04,1.04,.02,36,L,{cap:1}));let et=new Ce(k.done(),p);return et.receiveShadow=!0,et.castShadow=!0,et.visible=!1,a.add(et),et}),g={},y={},M=(H,k)=>g[H]?g[H]:(y[H]||(y[H]=Hi(H+".bin?v="+e).then(tt=>{let L=new Si(tt,{max:1,boya:1,kb:.012,ts:Hs,...k});a.add(L.mesh),L.mesh.visible=!1;let et=L.M.g.p,Q=L.M.H;L.boy=1,g[H]=L}).catch(tt=>{console.error(tt),setTimeout(()=>delete y[H],5e3)})),null),_={},b=(H,k,tt)=>_[H+k+tt]||=(()=>{let L=Fs(H,k,tt,(Pn[H]||[0,0,5])[2]),et=new zn,Q=new Ce(L.done(),p);Q.castShadow=Q.receiveShadow=!0,et.add(Q);let mt=[];for(let A of L.subs||[]){let ht=new Ce(A.g.done(),p),$=Vl(1,1,1),W=Vl(0,0,0),J=new gn;A.m.decompose(W,J,$),ht.position.copy(A.p),ht.quaternion.copy(J),ht.scale.copy($),ht.castShadow=!0,et.add(ht),mt.push([ht,Vl(...A.ax),A.sp])}Q.geometry.computeBoundingBox();let yt=Q.geometry.boundingBox;return et.visible=!1,a.add(et),{G:et,sp:mt,h:yt.max.y,r:Math.max(yt.max.x,-yt.min.x,yt.max.z,-yt.min.z),at:L.fires||[]}})(),w={},v=[1.2,1.6,2.4,1.6,3,2.4,3,1.6,4,2.2,2.6,4],S=(H,k)=>{let tt;if(tt=H.match(/^h(\d)([mf])$/))return{t:"K",id:tt[1]+tt[2],tr:+tt[1],h:2};if(tt=H.match(/^u(\d)lord/))return tt[1]<3?{t:"K",id:tt[1]+"m",tr:+tt[1],h:2}:null;if(tt=H.match(/^u3(inf|arc|cav|eli)/)){let L=["inf","arc","cav","eli"].indexOf(tt[1]);return{t:"h",id:["hyaban","hkurt","hayi","bos1"][L],tr:2,h:[1.35,1.5,2,9][L],o:L===3?{...ns[1],boya:0}:{boya:0},s:L===3?.24:1.1}}if(tt=H.match(/^u([0-2])(inf|arc|cav|eli|sco|set)(?:_(\d))?/))return{t:"a",id:"u"+tt[1]+({sco:"cav",set:"koy"}[tt[2]]||tt[2]),tr:+tt[1],h:tt[2]==="cav"||tt[2]==="sco"?2.75:2.1,sv:+tt[3]||1};if(H==="ram"||H==="cat")return{t:"m",id:H,tr:+k.dataset.tr||0,h:2.2};if(tt=H.match(/^b(\d)(main|tower|trap)/))return tt[1]<3?{t:"b",id:tt[2],tr:+tt[1],l:[1,1,5,10,15,20][+k.dataset.st||3]||10}:null;if(tt=H.match(/^d_(.+)/)){let L=tt[1]==="f7"||tt[1]==="f8"?"f6":tt[1];return Pn[L]?{t:"b",id:L,tr:+k.dataset.tr||0,l:[1,1,5,10,15,20][+k.dataset.st||3]||10}:null}return(tt=H.match(/^e([kbyhastmc])(\d)$/)||H.match(/^it([abchkmsty])$/))?{t:"e",id:tt[1],set:tt[2]==null?-1:+tt[2]}:null},I={},P={},N=(H,k)=>P[H+"_"+k]||=vp(H,k).done(),B=H=>I[H]||=(()=>{let k=new zn,tt=(J,dt,Bt,Wt,re=0,le=1)=>{let $t=new Ce(J,p);return $t.position.set(dt,Bt,Wt),$t.rotation.y=re,$t.scale.setScalar(le),$t.castShadow=$t.receiveShadow=!0,k.add($t),$t},L=new In(120,110,60,50).rotateX(-Math.PI/2).translate(0,0,-8),et=L.attributes.position,Q=new Float32Array(et.count),mt=(J,dt)=>-13.5+2.2*Math.sin(J*.21)+1.1*Math.sin(J*.5+1);for(let J=0;J<et.count;J++)Q[J]=$e((et.getZ(J)-mt(et.getX(J),0))*.34,-1,5);L.setAttribute("dp",new pn(Q,1));let yt=new Ce(L,r.wm);yt.renderOrder=1,k.add(yt);let A=new Nn(H+71),ht=H===0?"#e8eef4":H===1?"#e0c48a":"#7f9a4e";A.ao=0,A.with(H===1?"kumtasi":"duz",()=>{for(let J=0;J<40;J++){let dt=-40+J*2,Bt=mt(dt),Wt=mt(dt+2);A.quad([dt,-.5,Bt+1.4],[dt+2,-.5,Wt+1.4],[dt+2,.9,Wt-1.6],[dt,.9,Bt-1.6],H===0?"#cfd8de":"#d8c08c"),A.quad([dt,.9,Bt-1.6],[dt+2,.9,Wt-1.6],[dt+2,1.6,-60],[dt,1.6,-60],ht)}}),tt(A.done(),0,0,0),tt(yp(H).done(),0,0,0);for(let[J,dt,Bt,Wt,re,le]of[["ware",11,-9.5,-19.5,.25,1],["market",9,8.8,-19.8,-.2,.95],["tower",12,17.5,-21,0,1],["work",9,-19.5,-23,.3,1],["main",9,1,-31,0,1.25]])tt(Fs(J,H,dt,(Pn[J]||[0,0,5])[2]).done(),Bt,.95,Wt,re,le);let $=H===0?["cam","ikiz"]:H===1?["palm","hurma"]:["mese","cam","ulu"],W=[];for(let J=0;J<26;J++){let dt=-34+J*2.7+Ci(.8),Bt=-26-Math.abs(Ci(16));W.push([$[J%$.length],dt,1.1,Bt,5+Math.random()*3,1,1,H===0?1:0])}return k.add(ur(W)),k.visible=!1,a.add(k),{G:k,g:[0,1,2].map(J=>{let dt=tt(N(H,J),0,0,0);return dt.visible=!1,dt})}})(),O=new WeakMap,V=[],K=0,ft=()=>{for(let H of V)H.visible=!1;V=[]},U=H=>{H.visible=!0,V.push(H)};function ot(H,k,tt,L,et,Q,mt,yt){ft();let A=yt.closest(".t1,.t2,.t3,.t4"),ht=A?+A.className.match(/\bt([1-4])\b/)[1]:0,$=H.t==="x"?Zx[H.ty]:H.t==="e"?jx[ht]:Kx[H.tr];d.material.uniforms.a.value.set($[0]),d.material.uniforms.b.value.set($[1]);let W=H.h||2,J=1.5,dt=k.yaw,Bt=0,Wt=.16+(k.pit||0);if(H.t==="K"){let R=h(H.id),ut=Bl(H.id);if(R.giy(ut),!R.hazir)return 0;k.key!==R.key&&(k.key!=null&&R.oyna("haz"),k.key=R.key),k.vur&&(k.vur=0,R.oyna("sal"));let it=Ta[H.tr],It=mt&&!!R.at,Et=!!(ut[0]||ut[3]);mt&&(U(m[H.tr]),m[H.tr].scale.set(It?1.5:1,1,It?1.5:1)),R.R.visible=!0,V.push(R.R),R.at&&(R.at.mesh.visible=mt);let fe=It?-.32:0;R.ciz(L,fe*Math.cos(dt),0,-fe*Math.sin(dt),dt+.2,1,it),R.at&&!mt&&(R.at.mesh.visible=!1),W=mt?ut[1]&&ut[1][1]>"3"?2.2:2.02:1.98,J=mt?It?2.35:Et?1.75:1.4:1.3}else if("kah".includes(H.t)){let R=M(H.id,H.o);if(!R)return 0;mt&&(U(m[H.tr]),m[H.tr].scale.set(1,1,1));let ut=k.kl||"dur",it=R.sure(ut);k.kt=(k.kt||0)+L,ut!=="dur"&&k.kt>it&&(k.k0=ut,k.t0=k.kt,k.kl="dur",k.kt=0,k.bl=1),k.vur&&(k.vur=0,k.k0=ut,k.t0=k.kt,k.kl="sal",k.kt=0,k.bl=1),k.bl=Math.max(0,(k.bl||0)-L/.22);let It=k.kl||"dur",Et=Ta[H.tr];R.bas(),R.ekle(0,0,0,dt+(H.t==="k"?.22:H.t==="h"?.6:.15),(H.s||1)*(H.t==="a"&&H.sv>1,1),R.M.H.clip[It]?It:"dur",k.kt,k.k0&&R.M.H.clip[k.k0]?k.k0:"dur",k.t0||0,k.bl,H.t==="h"?null:[Et.r,Et.g,Et.b],0),R.son(),V.push(R.mesh),W=H.h*(H.id==="bos1"?.24:1),J=H.t==="h"?2:H.id.endsWith("cav")?2.6:1.75,mt&&H.t==="k"&&(W*=1.02)}else if(H.t==="x"){let R=M("bos"+H.ty,{boya:0,...ns[H.ty]});if(!R)return 0;k.kt=(k.kt||0)+L;let ut=k.kl||"ulu";H.olu?(R.bas(),R.ekle(0,0,0,dt+.35,1,"ol",99,"ol",99,0,null,0)):(k.kt>R.sure(ut)*(ut==="dur"?1.4:1)&&(k.k0=ut,k.t0=k.kt,k.kl=ut==="dur"?Math.random()<.55?"ulu":"sal":"dur",k.kt=0,k.bl=1),k.bl=Math.max(0,(k.bl||0)-L/.3),R.bas(),R.ekle(0,0,0,dt+.35,1,k.kl||"ulu",k.kt,k.k0||"dur",k.t0||0,k.bl,null,0)),R.son(),V.push(R.mesh),W=10,J=13,Wt=.2+(k.pit||0),Math.random()<L*9&&x.at(Ci(6),.2,Ci(4),Ci(.4),1.6,Ci(.3),.16,.04,3,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][H.ty],.9,.9,0,.2)}else if(H.t==="b"){let R=b(H.id,H.tr,H.l);U(R.G),R.G.rotation.y=dt;for(let[ut,it,It]of R.sp)ut.rotateOnAxis(it,It*L);W=R.h*1,J=R.r*2.5,Wt=.46+(k.pit||0);for(let ut of R.at.slice(0,3))if(Math.random()<L*14){let it=Math.cos(dt),It=Math.sin(dt);x.at(ut[0]*it+ut[2]*It,ut[1],-ut[0]*It+ut[2]*it,Ci(.2),1.3,Ci(.2),.4,.1,.5,Ge.ates,.8,.85,-.5,.5)}}else if(H.t==="m"){let R=w[H.id]||=(()=>{let ut=new Ce(Co(H.id),p);return ut.castShadow=!0,a.add(ut),ut})();mt&&U(m[H.tr]),U(R),R.rotation.y=dt,J=2.6}else if(H.t==="e"){let R=Math.max(0,ht-1),ut=M("e"+H.id+Jx[H.id][R],{ts:H.id==="c"?Hs:v,boya:1,kb:H.id==="c"?.012:.006});if(!ut)return 0;let it=H.set<0?tv:Qx[H.set],It=H.id==="c",Et=It?0:.1+.04*Math.sin(tt*1.6);k.kt=(k.kt||0)+L,It&&k.vur&&(k.vur=0,k.kl="sal",k.kt=0),It&&k.kl&&k.kt>ut.sure(k.kl)&&(k.kl=null,k.kt=0),ut.bas(),ut.ekle(0,Et,0,It?dt+.7:k.ty==null?dt*2:dt,1,It&&k.kl||"dur",k.kt,"dur",0,0,[it.r,it.g,it.b],0),ut.son(),V.push(ut.mesh),W=It?2.35:ut.M.H.h||1.9,J=It?2.7:1.9,Math.random()<L*(3+ht*5)&&x.at(Ci(1),.1,Ci(.8),Ci(.1),.55,Ci(.1),.055,.015,1.9,ht>3?Ge.ates:Ge.altin,.95,.9,0,.2),U(m[[0,0,2,1,1][ht]||0])}else if(H.t==="l"){let R=B(H.tr);U(R.G),k.px=(k.px||0)+((k.tx||0)-(k.px||0))*.15,R.g.forEach((fe,zt)=>{let Vt=H.sh[zt],[C,T,Y]=$x[zt];fe.visible=Vt>0;let Dt=$e((tt-(k.g0||=tt))/4-(2-zt)*.2,0,1),Pt=1-(1-Dt)**3;fe.position.set(C+(1-Pt)*26*(zt===1?1:-1),.12+.07*Math.sin(tt*1.3+zt*2),T+(1-Pt)*6),fe.rotation.set(.018*Math.sin(tt*1.1+zt),Y*1+0,.035*Math.sin(tt*.9+zt*1.7))});let ut=H.gece;d.material.uniforms.a.value.set("#bfe0f2").lerp(new Ht("#24365e"),ut),d.material.uniforms.b.value.set("#7fb6d8").lerp(new Ht("#0d1730"),ut),H.tr===0&&Math.random()<L*30&&x.at(Ci(14),9,Ci(14),.8,-2.4,.4,.13,.13,5,Ge.kar,.9,0,0,0);let it=et/Q,It=it>1?27:32;o.aspect=it,o.near=1,o.far=140,o.updateProjectionMatrix(),o.position.set(k.px+Math.sin(.32)*It,9.6,3.5+Math.cos(.32)*It),o.lookAt(k.px,1.9,-3.5),o.updateMatrixWorld();let Et=c.shadow.camera;return Object.assign(Et,{left:-24,right:24,top:24,bottom:-24,near:.1,far:160}),Et.updateProjectionMatrix(),c.position.copy(Gl).multiplyScalar(70),c.target.position.set(0,0,-6),f.position.set(30,20,-40),mn.uSD.value.copy(Gl).transformDirection(o.matrixWorldInverse),wn.uSD.value.copy(mn.uSD.value),r.WU.fg.value.set("#bfe0f2"),1}let re=et/Q,le=Math.tan(o.fov*Math.PI/360),$t=mt?H.t==="e"?.62:.34:.1,j=Math.max((W+$t)/2/le*1.08,J/2/le/re*1.02)+J*.3;o.aspect=re,o.near=j*.1,o.far=j*4,o.updateProjectionMatrix();let Nt=W*.5-(mt?H.t==="e"?.06:.1:.02)*Math.min(W,3);o.position.set(0,Nt+Math.sin(Wt)*j,Math.cos(Wt)*j),o.lookAt(0,Nt,0),o.updateMatrixWorld();let Lt=Math.max(J,W)*.75,wt=c.shadow.camera;return Object.assign(wt,{left:-Lt,right:Lt,top:Lt,bottom:-Lt,near:.1,far:Lt*8}),wt.updateProjectionMatrix(),c.position.copy(Gl).multiplyScalar(Lt*4),f.position.set(Lt*3,Lt*2,-Lt*4),mn.uSD.value.copy(Gl).transformDirection(o.matrixWorldInverse),wn.uSD.value.copy(mn.uSD.value),c.target.position.set(0,Nt,0),1}let at=0;return{coz:S,hazir:1,kare(H,k){let tt=Math.min(.1,(k-at)/1e3||.016),L=k/1e3;at=k;let et=s.domElement,Q=s.getPixelRatio(),mt=ve.night.value,yt=ve.snow.value,A=0,ht=document.getElementById("sh"),$=et.getBoundingClientRect(),W=ht&&!ht.hidden?ht.getBoundingClientRect():null,J=W?Math.max(0,W.left-$.left+8):0,dt=W?Math.max(0,$.bottom-W.bottom+8):0,Bt=W?W.width-16:$.width,Wt=W?W.height-16:$.height;for(let{c:re,o:le}of H){let $t=O.get(re);$t||($t={yaw:0,ph:Math.random()*6},O.set(re,$t),gt(re,$t));let j=re.clientWidth,Nt=re.clientHeight,Lt=!!re.dataset.big||le.t==="x"||le.t==="l";if(!j||!Nt||!Lt&&$t.cizildi&&k-$t.cizildi<90)continue;let wt=Math.min(1,Bt/j,Wt/Nt),R=Math.floor(j*wt),ut=Math.floor(Nt*wt);if($t.ty==null?$t.yaw+=((Lt?.38:.2)*Math.sin(L*.55+$t.ph)-$t.yaw)*.04:$t.yaw+=($t.ty-$t.yaw)*.35,$t.pit=($t.pit||0)+(($t.tp||0)-($t.pit||0))*.2,A++||(ve.night.value=0,ve.snow.value=0,mn.uN.value=0,mn.uT.value=L,x.kare(tt)),!ot(le,$t,L,Lt?tt:Math.min(.15,(k-($t.cizildi||k))/1e3),R,ut,Lt,re))continue;$t.cizildi=k,x.m.visible=Lt,s.setScissorTest(!0),s.setViewport(J,dt,R,ut),s.setScissor(J,dt,R,ut);let It=s.shadowMap.autoUpdate;s.shadowMap.needsUpdate=!0,s.render(a,o),s.shadowMap.autoUpdate=It;let Et=Math.min(Q,2),fe=Math.round(j*Et),zt=Math.round(Nt*Et);(re.width!==fe||re.height!==zt)&&(re.width=fe,re.height=zt);let Vt=re.getContext("2d");Vt.setTransform(1,0,0,1,0,0),Vt.globalAlpha=1,Vt.globalCompositeOperation="source-over",Vt.drawImage(et,J*Q,et.height-(dt+ut)*Q,R*Q,ut*Q,0,0,fe,zt)}return A&&(ft(),s.setScissorTest(!1),s.setViewport(0,0,et.clientWidth,et.clientHeight),ve.night.value=mt,ve.snow.value=yt,mn.uN.value=mt),A}};function gt(H,k){let tt=null,L=0,et=0,Q=0;H.addEventListener("pointerdown",yt=>{if(k.vur=1,!(!H.dataset.big&&H.id!=="bsc"&&H.id!=="pcv")){tt=yt.clientX,L=yt.clientY,et=k.yaw,Q=k.pit||0,k.ty=k.yaw,k.tp=Q;try{H.setPointerCapture(yt.pointerId)}catch{}}}),H.addEventListener("pointermove",yt=>{if(tt!=null){if(H.id==="pcv"){k.tx=$e((k.tx||0)-(yt.clientX-tt)*.045,-8,8),tt=yt.clientX;return}k.ty=et+(yt.clientX-tt)/90,k.tp=$e(Q+(yt.clientY-L)/300,-.12,.5)}});let mt=()=>{tt=null,k.ph=0,setTimeout(()=>{tt==null&&(k.yaw=Math.atan2(Math.sin(k.yaw),Math.cos(k.yaw)),k.ty=null,k.tp=0)},1600)};H.addEventListener("pointerup",mt),H.addEventListener("pointercancel",mt)}}var ss=window.E,un=window.G,rn=window.VillageView,Tn=window.MapView,kr=window.Anim,dr=window.MapGL,Ro={vi:rn.init,mi:Tn.init,gi:dr.init},Ca=kr.gs==="d"||kr.q>1?0:1,Wl=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),qs=document.getElementById("app"),Hl=n=>document.getElementById(n);qs.insertBefore(Wl,qs.firstChild);var Du=document.createElement("style");Du.textContent='#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}#bt .bf.bek3::after{content:"";position:absolute;inset:0;z-index:5;background:#22313a url(art/logo.webp) 50% 42%/62% no-repeat}canvas.an3{display:block;touch-action:pan-y}#bt #g3{pointer-events:none}@keyframes yk3{to{transform:rotate(1turn)}}';document.head.append(Du);var Xl=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)Xl=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{Xl=!1}var Kt=window.R3={K:null,D:null,hata:null,q:Ca,ek:[],canvas:Wl,VER:Wi},bp=Xl?tp("",Ca):Promise.reject(new Error("webgl2 yok"));bp.catch(n=>{Kt.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(Xl){dr.init=()=>{dr.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>"+(window.RR_D==="en"?"Building the world\u2026":"D\xFCnya kuruluyor\u2026")+"</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=A=>{let ht=kr.dpr([2.5,1.5,2][kr.q]||2),$=A.clientWidth,W=A.clientHeight,J=Math.round($*ht),dt=Math.round(W*ht);(A.width!==J||A.height!==dt)&&(A.width=J,A.height=dt);let Bt=A.getContext("2d");return Bt.setTransform(ht,0,0,ht,0,0),Bt.clearRect(0,0,$,W),[$,W,Bt]},i=()=>un.V[un.cur],s=A=>{let ht=i();return ht&&ss.lv(ht,A)||0},r=()=>window.Day.now().n,a=30,o=0,c=0,l=1;kr.pace=()=>{};let f=()=>{let A=performance.now(),ht=A-c;if(c=A,!(ht>300||ht<5)&&(a+=(ht-a)*.06,++o>70&&a>48&&l>.5)){l=l>.8?.75:.5,o=0,a=34;let $=Kt.K.re;$.setPixelRatio(Math.max(.75,$.getPixelRatio()*.75)),Kt.K.size(),l<=.5&&($.shadowMap.enabled=!1)}},u=null,h=null,d=null,p=0,x=-1,m=-1,g={},y=0;Object.assign(rn,{burst:{},ub:{},bq:{},hs:{}}),Tn.gl={},Tn.bst={},rn.init=function(A,ht){u=A,h=ht,qs.append(n);let $;rn.cam={get z(){return Kt.K?95/Kt.K.C.td:1},set z(W){Kt.K&&(Kt.K.C.td=95/W,Kt.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},bp.then(()=>{Kt.K=ip(Wl,{q:Ca,tr:i()?i().tr:0,lv:s,elle:1,tap:W=>{W&&(d=W,p=performance.now(),h(W))}}),m=un.cur,x=i()?i().tr:0,Kt.K.C.d=150;for(let W of Kt.ek)W(Kt.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(W=>{Kt.hata=W,t(),console.error(W),M()})};let M=()=>{Du.remove(),Wl.remove(),rn.init=Ro.vi,Tn.init=Ro.mi,dr.init=Ro.gi,rn.draw=Tn.draw=()=>{},Ro.vi(Hl("cv"),h),Ro.mi(Hl("cm"),I),dr.init(Hl("cmg"))};rn.focus=A=>{Kt.K&&Pn[A]&&(Kt.K.focus(A,A==="main"?60:48),d=A,p=performance.now())},rn.reset=()=>{if(Kt.K){let A=Kt.K.C;A.tx=1,A.tz=7,A.td=95,Kt.K.lim()}};let _=A=>{let[ht,$,W]=Pn[A],J=Kt.K.C;return[ht+Math.sin(J.a)*W*.82,.3,$+Math.cos(J.a)*W*.82]};rn.screen=A=>{if(!Kt.K||!Kt.K.S[A])return[qs.clientWidth/2,qs.clientHeight/2];if(A==="wall")return Kt.K.scr(0,4,38);let[ht,$]=Pn[A];return Kt.K.scr(ht,Math.min(Kt.K.S[A].top,8)*.4,$)};let b=(A,ht,$,W,J,dt,Bt,Wt)=>{let re=12.5*Wt;A.save(),A.translate(ht,$),A.beginPath(),A.arc(0,0,re+1.8,0,7),A.fillStyle="#2a1a10",A.fill(),A.beginPath(),A.arc(0,0,re,0,7),A.fillStyle=J?"#4b7a34":"#5b4028",A.fill(),A.lineWidth=1.6,A.strokeStyle=J?"#d9ec9a":"#c9a066",A.stroke(),dt&&(A.beginPath(),A.arc(0,0,re+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-dt.b)/(dt.e-dt.b))),A.strokeStyle="#ffd257",A.lineWidth=3,A.stroke()),A.fillStyle="#fff4d8",A.font=`700 ${13*Wt}px "Roboto Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(W||"+",0,.8),A.restore()},w=A=>{let ht=Math.max(0,Math.ceil(A/1e3)),$=ht/3600|0,W=ht%3600/60|0;return ht%=60,($?$+":"+String(W).padStart(2,"0"):W)+":"+String(ht).padStart(2,"0")},v=(A,ht,$,W,J,dt="#fff4d8")=>{A.font=`700 ${J}px "Roboto Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle",A.lineJoin="round",A.lineWidth=J*.3,A.strokeStyle="rgba(24,12,4,.85)",A.strokeText(ht,$,W),A.fillStyle=dt,A.fillText(ht,$,W)};rn.draw=function(A){let[ht,$,W]=e(u),J=Kt.K,dt=i();if(!J||!dt)return;if(Kt.D&&Kt.acik==="map"&&Kt.D.goster(0),Kt.acik="koy",rn.done||(rn.done=1,rn.reset()),m!==un.cur||x!==dt.tr){m=un.cur,x=dt.tr;for(let R in g)J.insa(R,0);g={},J.yeni(dt.tr),J.C.d=140}let Bt=r(),[Wt,re]=ss.xy(un.cur),le=dr.bio(Wt,re,un.W.seed);J.set({lv:s,night:Bt,snow:le[0]>.5?1:0});let $t={},j=Date.now();(dt.q||[]).forEach(R=>$t[R.s]=$t[R.s]||R);for(let R in J.S){let ut=!!($t[R]&&$t[R].b<=j);ut!==!!g[R]&&(g[R]=ut,J.insa(R,ut))}f(),J.kare(performance.now());let Nt=A/1e3,Lt=performance.now();for(let R in rn.bq)rn.burst[R]=Lt,delete rn.bq[R];for(let R in rn.ub)Lt-rn.ub[R]<1500?rn.burst.barr=rn.ub[R]:delete rn.ub[R];let wt=Math.max(.86,Math.min(1.2,62/J.C.d+.32));for(let R in rn.burst){let ut=(Lt-rn.burst[R])/1900;if(ut<0)continue;if(ut>1||!J.S[R]){delete rn.burst[R];continue}let it=rn.screen(R),It=900/J.C.d*(Pn[R]?Pn[R][2]:6)*.22,Et=1-ut;W.save(),W.globalCompositeOperation="lighter";let fe=W.createRadialGradient(it[0],it[1],0,it[0],it[1],It*2);fe.addColorStop(0,`rgba(255,220,120,${.6*Et})`),fe.addColorStop(1,"rgba(255,170,50,0)"),W.fillStyle=fe,W.fillRect(it[0]-It*2,it[1]-It*2,It*4,It*4);for(let zt=0;zt<18;zt++){let Vt=zt*2.4,C=Math.min(1,ut*1.25),T=it[0]+Math.cos(Vt)*It*(.4+C*1.2),Y=it[1]+Math.sin(Vt)*It*.5-Math.sin(C*2.6)*It*(1+zt%4*.25),Dt=4.5*(1-C);W.fillStyle=`rgba(255,${210+zt%3*18},130,${1-C})`,W.beginPath(),W.moveTo(T,Y-Dt*1.7),W.lineTo(T+Dt*.6,Y),W.lineTo(T,Y+Dt*1.7),W.lineTo(T-Dt*.6,Y),W.fill()}W.restore()}for(let R in J.S){if(!Pn[R]&&R!=="wall")continue;let ut=R==="wall"?J.scr(0,5.4,38):J.scr(..._(R));if(ut[2]>1||ut[0]<-30||ut[1]<40||ut[0]>ht+30||ut[1]>$)continue;let it=s(R),It=rn.can&&rn.can[R],Et=$t[R];b(W,ut[0],ut[1],it,It,Et&&Et.b<=j?Et:null,Nt,wt),Et&&Et.b<=j&&v(W,w(Et.e-j),ut[0],ut[1]+21*wt,13.5*wt,"#ffe08a")}if(d&&Lt-p<420&&J.S[d]){let R=rn.screen(d),ut=(Lt-p)/420;W.strokeStyle=`rgba(255,236,160,${1-ut})`,W.lineWidth=3,W.beginPath(),W.ellipse(R[0],R[1],26+ut*26,14+ut*15,0,0,7),W.stroke()}if(rn.hint&&J.S[rn.hint]){let R=rn.hint,ut=R==="wall"?J.scr(0,8,38):J.scr(Pn[R][0],Math.min(J.S[R].top,11)+1,Pn[R][1]),it=ut[1]-8+Math.sin(Nt*5)*5;W.fillStyle="#ffd257",W.strokeStyle="#2a1a10",W.lineWidth=2,W.beginPath(),W.moveTo(ut[0],it+14),W.lineTo(ut[0]-12,it),W.lineTo(ut[0]-5,it),W.lineTo(ut[0]-5,it-14),W.lineTo(ut[0]+5,it-14),W.lineTo(ut[0]+5,it),W.lineTo(ut[0]+12,it),W.closePath(),W.fill(),W.stroke()}};let S=null,I=null,P=null,N=Math.sqrt(3)*40,B=48,O=132,V=A=>O/A;Tn.init=function(A,ht){S=A,I=ht,Tn.cam={get x(){return Kt.D?Kt.D.C.x/vi*N:0},get y(){return Kt.D?Kt.D.C.z/Ws*B:0},set x($){Kt.D&&(Kt.D.C.tx=Kt.D.C.x=$/N*vi)},set y($){Kt.D&&(Kt.D.C.tz=Kt.D.C.z=$/B*Ws)},get z(){return Kt.D?O/Kt.D.C.td:1.1},set z($){Kt.D&&(Kt.D.C.td=O/$,Kt.D.lim())},min:()=>.126,max:5,fix(){},glide(){}}};let K=()=>{Kt.dp||!Kt.K||(Kt.dp=1,qs.append(n),n.classList.remove("g"),setTimeout(()=>hp(Kt.K,{E:ss,G:un,q:Ca,v:Wi,bio:dr.bio,gun:r,sec:A=>{Tn.sel=A,I(A)},isaret:()=>{Tn.sel=null}}).then(A=>{Kt.D=A;let ht=P||[un.cur,1.25];A.git(ht[0],V(ht[1]||1.25));for(let $=0;$<30&&A.hazirla(6);$++);P=null,t()}).catch(A=>{console.error(A),Kt.hata=A,Kt.dp=0,t()}),30))};Tn.go=(A,ht)=>{Tn.done=1,Kt.D?Kt.D.git(A,ht?V(ht):0):P=[A,ht||1.25],Tn.sel=A},Tn.glide=(A,ht)=>{if(!Kt.D){P=[A,1.2];return}let[$,W]=ss.xy(A),[J,dt]=ss.xy(ht),Bt=Ln($,W),Wt=kn(W),re=Ln(J,dt)-Bt,le=kn(dt)-Wt,$t=Math.hypot(re,le)||1,j=Math.min(.5,14/$t);Kt.D.suz(Bt+re*j,Wt+le*j)},Tn.screen=A=>{if(!Kt.D)return[qs.clientWidth/2,qs.clientHeight/2];let[ht,$]=ss.xy(A);return Kt.D.scr(Ln(ht,$),1.5,kn($))},Tn.center=()=>Kt.D?Kt.D.merkez():[0,0],Tn.pick=(A,ht)=>Kt.D?Kt.D.altigen(A/N*vi,ht/B*Ws):[0,0];let ft={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},U=ss.RAD,ot=null;Tn.mini=A=>{let ht=2*U+1,$=4,W=un.W.seed;A.width!==ht*$&&(A.width=A.height=ht*$);let J=A.getContext("2d");if(!ot){ot=document.createElement("canvas"),ot.width=ot.height=ht*$;let Wt=ot.getContext("2d");Wt.fillStyle="#2f8fae",Wt.fillRect(0,0,ht*$,ht*$);for(let re=U;re>=-U;re--)for(let le=-U;le<=U;le++){let $t=ss.tile(le,re,W).k,j=dr.kind(le,re,W),Nt=(le+U+.5*(re&1))*$,Lt=(U-re)*$;Wt.fillStyle=$t==="lake"?"#2f8fae":$t==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[j]:$t==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[j]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[j],Wt.fillRect(Nt,Lt,$+.5,$+.5),($t==="npc"||$t==="oasis")&&(Wt.fillStyle=$t==="npc"?"#7a2a1a":"#fff3a6",Wt.fillRect(Nt+1,Lt+1,2,2))}}J.drawImage(ot,0,0);let dt=(Wt,re,le,$t)=>{for(let[j,Nt]of[[le+1.5,"#1c120b"],[le,$t]])J.beginPath(),J.arc(Wt,re,j,0,7),J.fillStyle=Nt,J.fill()};for(let Wt in un.V){let re=un.V[Wt];if(re.o==="npc"||re.kind!=="v")continue;let[le,$t]=ss.xy(Wt);dt((le+U+.5)*$,(U-$t+.5)*$,4,ft[un.rel(re.o)])}let Bt=un.boss&&un.boss();if(Bt&&!Bt.dead){let[Wt,re]=ss.xy(Bt.k);dt((Wt+U+.5)*$,(U-re+.5)*$,4,"#ff9b3d")}if(Kt.D){let Wt=Kt.D.C,re=$/vi,le=$/Ws,$t=Wt.x*re+(U+.5)*$,j=Wt.z*le+(U+.5)*$,Nt=Wt.d*.56*S.clientWidth/S.clientHeight*re,Lt=Wt.d*.62*le;J.save(),J.translate($t,j),J.rotate(-Wt.a);for(let[wt,R]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])J.strokeStyle=R,J.lineWidth=wt,J.beginPath(),J.moveTo(-Nt*1.3,-Lt),J.lineTo(Nt*1.3,-Lt),J.lineTo(Nt*.85,Lt*.75),J.lineTo(-Nt*.85,Lt*.75),J.closePath(),J.stroke();J.restore()}};let at={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},gt=(A,ht,$,W,J,dt)=>{let[Bt,Wt,re]=at[J];A.font=`700 ${dt}px "Roboto Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle";let le=A.measureText(ht).width+dt*1.3,$t=dt*1.55,j=dt*.5;A.beginPath(),A.moveTo($-le/2-j,W-$t/2),A.lineTo($+le/2+j,W-$t/2),A.lineTo($+le/2,W),A.lineTo($+le/2+j,W+$t/2),A.lineTo($-le/2-j,W+$t/2),A.lineTo($-le/2,W),A.closePath();let Nt=A.createLinearGradient(0,W-$t/2,0,W+$t/2);return Nt.addColorStop(0,Bt),Nt.addColorStop(1,Wt),A.lineJoin="round",A.lineWidth=dt*.34,A.strokeStyle="rgba(20,10,4,.55)",A.stroke(),A.fillStyle=Nt,A.fill(),A.lineWidth=dt*.1,A.strokeStyle="#e8c27a",A.stroke(),A.fillStyle=re,A.fillText(ht,$,W+dt*.06),le},H=(A,ht,$,W,J)=>{let dt=ht<4?["#7fb53c","#3f6f1c"]:ht<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];A.beginPath(),A.moveTo($-J,W-J*.95),A.quadraticCurveTo($,W-J*1.35,$+J,W-J*.95),A.lineTo($+J,W+J*.15),A.quadraticCurveTo($+J*.8,W+J*.95,$,W+J*1.35),A.quadraticCurveTo($-J*.8,W+J*.95,$-J,W+J*.15),A.closePath(),A.lineWidth=J*.5,A.strokeStyle="rgba(20,10,4,.6)",A.stroke();let Bt=A.createLinearGradient(0,W-J,0,W+J);Bt.addColorStop(0,dt[0]),Bt.addColorStop(1,dt[1]),A.fillStyle=Bt,A.fill(),A.lineWidth=J*.2,A.strokeStyle="#ffe3a6",A.stroke(),A.fillStyle="#fff",A.font=`700 ${J*1.45}px "Roboto Condensed",sans-serif`,A.textAlign="center",A.textBaseline="middle",A.fillText(ht,$,W+J*.08)};Tn.draw=function(A){let[ht,$,W]=e(S);if(!Kt.K)return;if(!Kt.D)return K();let J=Kt.D;Kt.acik!=="map"&&(J.goster(1),Kt.acik="map"),Tn.done||(Tn.done=1,un.cur&&Tn.go(un.cur,1.25),Tn.sel=null),J.secim(Tn.sel||null),f(),Kt.K.kare(performance.now());let dt=J.C.d,Bt=Math.max(.72,Math.min(1.15,78/dt+.1)),Wt=[],re=Math.max(.62,Bt),le=(Lt,wt,R,ut)=>{Lt.beginPath(),Lt.moveTo(wt[0],wt[1]-6*ut),Lt.lineTo(wt[0]+5*ut,wt[1]),Lt.lineTo(wt[0],wt[1]+6*ut),Lt.lineTo(wt[0]-5*ut,wt[1]),Lt.closePath(),Lt.lineWidth=3*ut,Lt.strokeStyle="rgba(20,10,4,.7)",Lt.stroke(),Lt.fillStyle=R,Lt.fill(),Lt.lineWidth=1.2,Lt.strokeStyle="#ffe3a6",Lt.stroke()};for(let[Lt,wt]of J.TUM){let R=wt.id[0],ut=un.V[Lt];if(dt>260&&wt.npc||dt>460&&(R==="h"||R==="f"))continue;let it=J.scr(wt.X,wt.Y,wt.Z+6.6);if(it[2]>1||it[0]<-80||it[0]>ht+80||it[1]<30||it[1]>$+20)continue;let It=un.V[Lt];if(It&&It.kind==="v"){let Et=un.rel(It.o),fe=Et==="foe"&&un.warFoe&&un.warFoe(It.o);if(dt>430&&Lt!==un.cur&&Lt!==Tn.sel){Wt.push([it[1]+(Et==="me"?5e3:0),()=>le(W,J.scr(wt.X,wt.Y+3,wt.Z),fe?"#ff2d1a":{me:"#35c5e0",ally:"#55d062",foe:"#e5533f",npc:"#b98a55"}[Et],Et==="me"?1.25:.95)]);continue}Wt.push([it[1],()=>gt(W,It.n,it[0],it[1],Et==="foe"&&un.warFoe&&un.warFoe(It.o)?"war":Et,13*Bt)])}else wt.id[0]==="h"||wt.id[0]==="f"?It&&It.o&&It.o!=="npc"&&Wt.push([it[1],()=>{let Et=un.rel(It.o);W.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[Et],W.strokeStyle="#ffe3a6",W.lineWidth=1.5,W.beginPath(),W.moveTo(it[0],it[1]-22*Bt),W.lineTo(it[0]+17*Bt,it[1]-16*Bt),W.lineTo(it[0],it[1]-10*Bt),W.closePath(),W.fill(),W.stroke(),W.beginPath(),W.moveTo(it[0],it[1]-24*Bt),W.lineTo(it[0],it[1]),W.strokeStyle="#3a2616",W.lineWidth=2.4,W.stroke()}]):wt.npc&&Wt.push([it[1],()=>H(W,wt.npc,it[0],it[1],9*re*Math.min(1,190/dt))])}let $t=un.boss&&un.boss(),j=J.bosss();if($t&&j&&!$t.dead){let Lt=J.scr(j.x,j.y+9.4,j.z);Lt[2]<1&&Wt.push([1e4,()=>{let wt=84*Bt,R=window.E.boss.N[$t.ty].n;gt(W,R,Lt[0],Lt[1],"boss",14*Bt),W.fillStyle="#1c0f08d9",W.fillRect(Lt[0]-wt/2-2,Lt[1]+13*Bt,wt+4,8*Bt),W.fillStyle="#d8432f",W.fillRect(Lt[0]-wt/2,Lt[1]+14.5*Bt,wt*Math.max(0,$t.hp/$t.mx),5*Bt)}])}let Nt=Date.now();for(let Lt of J.MV.values()){if(Lt.px==null)continue;let wt=J.scr(Lt.px,J.zem(Lt.px,Lt.pz)+3.6,Lt.pz);if(wt[2]>1||wt[0]<-20||wt[0]>ht+20||wt[1]<40||wt[1]>$)continue;let R=Lt.m,ut=!Lt.me&&un.rel(R.o)!=="ally";Wt.push([2e4,()=>v(W,(ut?"\u2694 ":"")+w(R.arr-Nt),wt[0],wt[1],13*Bt,ut?"#ff9a86":R.k==="ret"?"#ffe59a":R.k==="trd"?"#c6f0a6":"#ffffff")])}Wt.sort((Lt,wt)=>Lt[0]-wt[0]).forEach(Lt=>Lt[1]())};let k=null,tt=()=>k||=xp(Kt.K,{E:ss,q:Ca,v:Wi}).then(A=>{Kt.SV=A}).catch(A=>{console.error(A),Kt.hata=A});Kt.savasAc=async(A,ht,$)=>!Kt.K||(await tt(),!Kt.SV)?!1:(await Promise.race([Kt.SV.yukle(A),new Promise(W=>setTimeout(W,6e3))]),!0),Kt.savasGir=(A,ht)=>{Kt.D&&Kt.acik==="map"&&Kt.D.goster(0),Kt.acik="savas",Kt.SV.ac(A,ht)},Kt.savasCik=()=>{Kt.SV&&Kt.SV.kapa(qs),Kt.acik=null};let L=kr.dom,et=null;kr.dom=A=>{let ht=[],$=document.querySelectorAll("canvas.an, canvas.an3, #bsc, #pcv");if(Kt.K&&$.length&&!et&&(et=Mp(Kt.K,{q:Ca,v:Wi}).then(W=>{Kt.VT=W}).catch(W=>{console.error(W),Kt.hata=W})),Kt.VT){let W=innerHeight;for(let J of $){let dt=J.id==="pcv"?mt(J):J.id==="bsc"?{t:"x",ty:+J.dataset.ty,olu:J.dataset.dead==="1"}:Kt.VT.coz(J.dataset.an||"",J);if(!dt)continue;J.classList.contains("an")&&J.classList.replace("an","an3");let Bt=J.getBoundingClientRect();!Bt.width||Bt.bottom<0||Bt.top>W||ht.push({c:J,o:dt})}if(ht.length){let J=ht.filter(Bt=>Bt.c.dataset.big||Bt.o.t==="x"||Bt.o.t==="l"),dt=ht.filter(Bt=>!J.includes(Bt));Q=(Q+1)%Math.max(1,dt.length),Kt.VT.kare([...J,...dt.slice(Q,Q+2)],performance.now())}}L(A)};let Q=0,mt=A=>{let ht=i();if(!ht)return null;let $=ht.sh||[0,0,0];return{t:"l",tr:ht.tr,sh:$,gece:r()}},yt=()=>{if(window.BossUI&&!BossUI._3){let A=BossUI.frame;BossUI._3=1,BossUI.frame=ht=>{Kt.VT||A(ht)}}if(window.Sea&&!Sea._3){let A=Sea.frame;Sea._3=1,Sea.frame=ht=>{let $=Hl("pcv");$&&Kt.VT&&($.id="_pcv"),A(ht),$&&($.id="pcv")}}};setTimeout(yt,0),addEventListener("load",yt)}return Cp(ev);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
