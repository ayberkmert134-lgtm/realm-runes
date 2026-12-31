var Oyun3D=(()=>{var Bl=Object.defineProperty;var lp=Object.getOwnPropertyDescriptor;var hp=Object.getOwnPropertyNames;var up=Object.prototype.hasOwnProperty;var fp=(n,t)=>{for(var e in t)Bl(n,e,{get:t[e],enumerable:!0})},dp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of hp(t))!up.call(n,s)&&s!==e&&Bl(n,s,{get:()=>t[s],enumerable:!(i=lp(t,s))||i.enumerable});return n};var pp=n=>dp(Bl({},"__esModule",{value:!0}),n);var Bx={};fp(Bx,{Ses:()=>jn});var rf=0,_h=1,af=2;var vr=1,of=2,oa=3,tr=0,yi=1,nn=2,yr=0,er=1,Ka=2,Mh=3,bh=4,nr=5;var Ii=100,cf=101,lf=102,hf=103,uf=104,ir=200,ps=201,ff=202,df=203,wh=204,ja=205,pf=206,mf=207,gf=208,xf=209,vf=210,yf=211,_f=212,Mf=213,bf=214,ec=0,nc=1,ic=2,$r=3,sc=4,rc=5,ac=6,oc=7,Rc=0,wf=1,Sf=2,ms=0,Sh=1,Th=2,Ah=3,Eh=4,Ch=5,Rh=6,Za=7;var Ih=300,Ds=301,sr=302,$a=303,Ja=304,os=1e3,rs=1001,cc=1002,Pn=1003,Ic=1004;var Ph=1005;var vn=1006,Tf=1007;var Fn=1008;var bi=1009,Lh=1010,Dh=1011,ca=1012,Pc=1013,Ji=1014,Pi=1015,ri=1016,Lc=1017,Dc=1018,_r=1020,kh=35902,Uh=35899,Nh=1021,Fh=1022,ni=1023,cs=1026,gs=1027,la=1028,kc=1029,rr=1030,Uc=1031;var Nc=1033,Qa=33776,to=33777,eo=33778,no=33779,Fc=35840,Oc=35841,zc=35842,Bc=35843,Gc=36196,Vc=37492,Hc=37496,Wc=37488,Xc=37489,io=37490,qc=37491,Yc=37808,Kc=37809,jc=37810,Zc=37811,$c=37812,Jc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,cl=36494,ll=36495,hl=36283,ul=36284,so=36285,fl=36286;var Pa=2300,lc=2301,Qo=2302,uh=2303,fh=2400,dh=2401,ph=2402;var Af=3200,ro=3201;var dl=0,Ef=1,ui="",Qn="srgb",La="srgb-linear",Da="linear",on="srgb";var tc=7680;var Cf=519,Rf=512,If=513,Pf=514,Oh=515,Lf=516,Df=517,zh=518,Bh=519,kf=35044,Mr=35048;var Gh="300 es",Ni=2e3,Jr=2001;function mp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gp.Float16Array=Float16Array);function xp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){let n=ka("canvas");return n.style.display="block",n}var Cu={},Qr=null;function Vh(...n){let t="THREE."+n.shift();Qr?Qr("log",t,...n):console.log(t,...n)}function Nf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ie(...n){n=Nf(n);let t="THREE."+n.shift();if(Qr)Qr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Re(...n){n=Nf(n);let t="THREE."+n.shift();if(Qr)Qr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function as(...n){let t=n.join(" ");t in Cu||(Cu[t]=!0,Ie(...n))}function Ff(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Of={[ec]:ec,[ic]:ac,[sc]:sc,[$r]:rc,[nc]:nc,[ac]:ic,[oc]:oc,[rc]:$r},ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,hc=180/Math.PI;function ao(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function Xe(n,t,e){return Math.max(t,Math.min(e,n))}function vp(n,t){return(n%t+t)%t}function Vl(n,t,e){return(1-e)*n+e*t}function pl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _p(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var De=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==u||l!==d||f!==g){let m=c*u+l*d+f*g+h*x;m<0&&(u=-u,d=-d,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);p=Math.sin(p*y)/_,o=Math.sin(o*y)/_,c=c*p+u*o,l=l*p+d*o,f=f*p+g*o,h=h*p+x*o}else{c=c*p+u*o,l=l*p+d*o,f=f*p+g*o,h=h*p+x*o;let y=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=y,l*=y,f*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+f*h+c*d-l*u,t[e+1]=c*g+f*u+l*h-o*d,t[e+2]=l*g+f*d+o*u-c*h,t[e+3]=f*g-o*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),h=o(r/2),u=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h+u*d*g;break;case"YZX":this._x=u*f*h+l*d*g,this._y=l*d*h+u*f*g,this._z=l*f*g-u*d*h,this._w=l*f*h-u*d*g;break;case"XZY":this._x=u*f*h-l*d*g,this._y=l*d*h-u*f*g,this._z=l*f*g+u*d*h,this._w=l*f*h+u*d*g;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,f=e._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,e=Math.sin(e*l)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*f,this.y=i+c*f+o*l-r*h,this.z=s+c*h+r*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new et,Ru=new pn,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*y+c*w,r[3]=a*m+o*_+c*b,r[6]=a*p+o*M+c*v,r[1]=l*x+f*y+h*w,r[4]=l*m+f*_+h*b,r[7]=l*p+f*M+h*v,r[2]=u*x+d*y+g*w,r[5]=u*m+d*_+g*b,r[8]=u*p+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return e*a*f-e*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=f*a-o*l,u=o*c-f*r,d=l*r-a*c,g=e*h+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(f*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return as("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return as("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return as("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Pe,Iu=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let n={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===on&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===on&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?Da:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[La]:{primaries:t,whitePoint:i,transfer:Da,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:i,transfer:on,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),n}var Ye=Mp();function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=ka("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ps(e[i]/255)*255):e[i]=Ps(e[i]);return{data:e,width:t.width,height:t.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var wp=0,ql=new et,si=class n extends ls{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=rs,s=rs,r=vn,a=Fn,o=ni,c=bi,l=n.DEFAULT_ANISOTROPY,f=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ao(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=Ih;si.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,M=(d+1)/2,w=(p+1)/2,b=(f+u)/4,v=(h+x)/4,S=(g+m)/4;return _>M&&_>w?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=b/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(u-f)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xe(this.x,t.x,e.x),this.y=Xe(this.y,t.y,e.y),this.z=Xe(this.z,t.z,e.z),this.w=Xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xe(this.x,t,e),this.y=Xe(this.y,t,e),this.z=Xe(this.z,t,e),this.w=Xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends ls{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new si({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zi=class extends si{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends si{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,f,h,u,d,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,f,h,u,d,g,x,m)}set(t,e,i,s,r,a,o,c,l,f,h,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),a=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,g=o*f,x=o*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*f,d=c*h,g=l*f,x=l*h;e[0]=u+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*f,d=c*h,g=l*f,x=l*h;e[0]=u-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*f,d=a*h,g=o*f,x=o*h;e[0]=c*f,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*h,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*f,e[4]=x-u*h,e[8]=g*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-l*f,e[6]=d*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+x,e[5]=a*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Tp)}lookAt(t,e,i){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),Ws.crossVectors(i,Ai),Ws.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),Ws.crossVectors(i,Ai)),Ws.normalize(),Eo.crossVectors(Ai,Ws),s[0]=Ws.x,s[4]=Eo.x,s[8]=Ai.x,s[1]=Ws.y,s[5]=Eo.y,s[9]=Ai.y,s[2]=Ws.z,s[6]=Eo.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],_=i[7],M=i[11],w=i[15],b=s[0],v=s[4],S=s[8],I=s[12],E=s[1],F=s[5],B=s[9],G=s[13],X=s[2],Y=s[6],pt=s[10],N=s[14],it=s[3],L=s[7],U=s[11],ot=s[15];return r[0]=a*b+o*E+c*X+l*it,r[4]=a*v+o*F+c*Y+l*L,r[8]=a*S+o*B+c*pt+l*U,r[12]=a*I+o*G+c*N+l*ot,r[1]=f*b+h*E+u*X+d*it,r[5]=f*v+h*F+u*Y+d*L,r[9]=f*S+h*B+u*pt+d*U,r[13]=f*I+h*G+u*N+d*ot,r[2]=g*b+x*E+m*X+p*it,r[6]=g*v+x*F+m*Y+p*L,r[10]=g*S+x*B+m*pt+p*U,r[14]=g*I+x*G+m*N+p*ot,r[3]=y*b+_*E+M*X+w*it,r[7]=y*v+_*F+M*Y+w*L,r[11]=y*S+_*B+M*pt+w*U,r[15]=y*I+_*G+M*N+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15],y=c*d-l*u,_=o*d-l*h,M=o*u-c*h,w=a*d-l*f,b=a*u-c*f,v=a*h-o*f;return e*(x*y-m*_+p*M)-i*(g*y-m*w+p*b)+s*(g*_-x*w+p*v)-r*(g*M-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],f=t[10];return e*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=e*o-i*a,_=e*c-s*a,M=e*l-r*a,w=i*c-s*o,b=i*l-r*o,v=s*l-r*c,S=f*x-h*g,I=f*m-u*g,E=f*p-d*g,F=h*m-u*x,B=h*p-d*x,G=u*p-d*m,X=y*G-_*B+M*F+w*E-b*I+v*S;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/X;return t[0]=(o*G-c*B+l*F)*Y,t[1]=(s*B-i*G-r*F)*Y,t[2]=(x*v-m*b+p*w)*Y,t[3]=(u*b-h*v-d*w)*Y,t[4]=(c*E-a*G-l*I)*Y,t[5]=(e*G-s*E+r*I)*Y,t[6]=(m*M-g*v-p*_)*Y,t[7]=(f*v-u*M+d*_)*Y,t[8]=(a*B-o*E+l*S)*Y,t[9]=(i*E-e*B-r*S)*Y,t[10]=(g*b-x*M+p*y)*Y,t[11]=(h*M-f*b-d*y)*Y,t[12]=(o*I-a*F-c*S)*Y,t[13]=(e*F-i*I+s*S)*Y,t[14]=(x*_-g*w-m*y)*Y,t[15]=(f*w-h*_+u*y)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,f=a+a,h=o+o,u=r*l,d=r*f,g=r*h,x=a*f,m=a*h,p=o*h,y=c*l,_=c*f,M=c*h,w=i.x,b=i.y,v=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+M)*w,s[2]=(g-_)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+p))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(g+_)*v,s[9]=(m-y)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Fr.set(s[0],s[1],s[2]).length(),o=Fr.set(s[4],s[5],s[6]).length(),c=Fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let l=1/a,f=1/o,h=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=f,Xi.elements[5]*=f,Xi.elements[6]*=f,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Ni,c=!1){let l=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Ni)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Jr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ni,c=!1){let l=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Ni)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Jr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fr=new et,Xi=new Ne,Sp=new et(0,0,0),Tp=new et(1,1,1),Ws=new et,Eo=new et,Ai=new et,Lu=new Ne,Du=new pn,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Du.setFromEuler(this),this.setFromQuaternion(Du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,ku=new et,Or=new pn,Ts=new Ne,Co=new et,Ta=new et,Ep=new et,Cp=new pn,Uu=new et(1,0,0),Nu=new et(0,1,0),Fu=new et(0,0,1),Ou={type:"added"},Rp={type:"removed"},zr={type:"childadded",child:null},Yl={type:"childremoved",child:null},Kl=!0,jl=!0,li=class n extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Fi,i=new pn,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Pe}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Kl,this.matrixWorldAutoUpdate=jl,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Uu,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uu,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ts.lookAt(Ta,Co,this.up):Ts.lookAt(Co,Ta,this.up),this.quaternion.setFromRotationMatrix(Ts),s&&(Ts.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(Ts),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),zr.child=t,this.dispatchEvent(zr),zr.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rp),Yl.child=t,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Kl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){as('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),jl=t}};li.DEFAULT_UP=new et(0,1,0);var qn=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ye.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ye.workingColorSpace){if(t=vp(t,1),e=Xe(e,0,1),i=Xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Qn){function i(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){let i=zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return Ye.workingToColorSpace(ci.copy(this),t),Math.round(Xe(ci.r*255,0,255))*65536+Math.round(Xe(ci.g*255,0,255))*256+Math.round(Xe(ci.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=f<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Qn){Ye.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qi),this.setHSL(qi.h+t,qi.s+e,qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qi),t.getHSL(ur),qi.s===0&&(qi.h=ur.h),ur.s===0&&(ur.h=qi.h);let i=Vl(qi.h,ur.h,e),s=Vl(qi.s,ur.s,e),r=Vl(qi.l,ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Jt;Jt.NAMES=zf;var hs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yi=new et,As=new et,$l=new et,Es=new et,Br=new et,Gr=new et,zu=new et,Jl=new et,Ql=new et,th=new et,eh=new cn,nh=new cn,ih=new cn,Ua=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yi.subVectors(t,e),s.cross(Yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yi.subVectors(s,e),As.subVectors(i,e),$l.subVectors(t,e);let a=Yi.dot(Yi),o=Yi.dot(As),c=Yi.dot($l),l=As.dot(As),f=As.dot($l),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(l*c-o*f)*u,g=(a*f-o*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Es.x),c.addScaledVector(a,Es.y),c.addScaledVector(o,Es.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,i,s){return Yi.subVectors(i,e),As.subVectors(t,e),Yi.cross(As).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yi.subVectors(this.c,this.b),As.subVectors(this.a,this.b),Yi.cross(As).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),Gr.subVectors(r,i),Jl.subVectors(t,i);let c=Br.dot(Jl),l=Gr.dot(Jl);if(c<=0&&l<=0)return e.copy(i);Ql.subVectors(t,s);let f=Br.dot(Ql),h=Gr.dot(Ql);if(f>=0&&h<=f)return e.copy(s);let u=c*h-f*l;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),e.copy(i).addScaledVector(Br,a);th.subVectors(t,r);let d=Br.dot(th),g=Gr.dot(th);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Gr,o);let m=f*g-d*h;if(m<=0&&h-f>=0&&d-g>=0)return zu.subVectors(r,s),o=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(zu,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(i).addScaledVector(Br,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ki):Ki.fromBufferAttribute(r,a),Ki.applyMatrix4(t.matrixWorld),this.expandByPoint(Ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ro.copy(i.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ki),Ki.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),Io.subVectors(this.max,Aa),Vr.subVectors(t.a,Aa),Hr.subVectors(t.b,Aa),Wr.subVectors(t.c,Aa),!sh(Pp,Vr,Hr,Wr,Io)))return!1;Xs.subVectors(Hr,Vr),qs.subVectors(Wr,Hr),fr.subVectors(Vr,Wr);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-fr.z,fr.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,fr.z,0,-fr.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-fr.y,fr.x,0];return sh(e,Vr,Hr,Wr,Io)?(Po.crossVectors(Xs,qs),e=[Po.x,Po.y,Po.z],sh(e,Vr,Hr,Wr,Io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cs=[new et,new et,new et,new et,new et,new et,new et,new et],Ki=new et,Ro=new Oi,Vr=new et,Hr=new et,Wr=new et,Xs=new et,qs=new et,fr=new et,Aa=new et,Io=new et,Po=new et,dr=new et,Pp=[1,0,0,0,1,0,0,0,1];function sh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){dr.fromArray(n,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=t.dot(dr),l=e.dot(dr),f=i.dot(dr);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Vn=new et,Lo=new De,Lp=0,dn=class extends ls{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kf,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix3(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_p(t,this.array)}};var Na=class extends dn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends dn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var tn=class extends dn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dp=new Oi,Ea=new et,rh=new et,us=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ea,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(rh)),this.expandByPoint(Ea.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kp=0,Ui=new Ne,ah=new li,Xr=new et,Ei=new Oi,Ca=new Oi,is=new et,Do=new et,ko=new et,Bn=class n extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mp(t)?Fa:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Do.addVectors(this.boundingBox.min,Ei.min),ko.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Do),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Do.addVectors(Ei.min,Ca.min),ko.addVectors(Ei.max,Ca.max),Ei.expandByPoint(Do),Ei.expandByPoint(ko)):(Ei.expandByPoint(Ca.min),Ei.expandByPoint(Ca.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)is.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(is));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)is.fromBufferAttribute(o,l),c&&(Xr.fromBufferAttribute(t,l),is.add(Xr)),s=Math.max(s,i.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new et,c[I]=new et;let f=new et,h=new et,u=new et,d=new De,g=new De,x=new De,m=new et,p=new et;function y(I,E,F){l[I]=l[E]=l[F]=1,f.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,F),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,E),x.fromBufferAttribute(r,F),h.sub(f),u.sub(f),g.sub(d),x.sub(d);let B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(B),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(B),o[I].add(m),o[E].add(m),o[F].add(m),c[I].add(p),c[E].add(p),c[F].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,E=_.length;I<E;++I){let F=_[I],B=F.start,G=F.count;for(let X=B,Y=Math.min(t.count,B+G);X<Y;X+=3)y(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let M=new et,w=new et,b=new et,v=new et;function S(I){b.fromBufferAttribute(s,I),v.copy(b);let E=o[I];M.copy(E),M.sub(b.multiplyScalar(b.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,E);let B=w.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,E=i.count;I<E;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new et,r=new et,a=new et,o=new et,c=new et,l=new et,f=new et,h=new et;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(f),c.add(f),l.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)is.fromBufferAttribute(t,e),is.normalize(),t.setXYZ(e,is.x,is.y,is.z)}toNonIndexed(){function t(o,c){let l=o.array,f=o.itemSize,h=o.normalized,u=new l.constructor(c.length*f),d=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*f;for(let p=0;p<f;p++)u[g++]=l[d++]}return new dn(u,f,h)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,h=l.length;f<h;f++){let u=l[f],d=t(u,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(e))}let r=t.morphAttributes;for(let l in r){let f=[],h=r[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,f=a.length;l<f;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new et,Up=new et,Np=new Pe,ji=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=oh.subVectors(i,e).cross(Up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Np.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,Ks=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=er,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=ja,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tc,this.stencilZFail=tc,this.stencilZPass=tc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Rs=new et,ch=new et,Uo=new et,No=new et,Oa=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),No.copy(this.origin).sub(ch);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=No.dot(this.direction),c=-No.dot(Uo),l=No.lengthSq(),f=Math.abs(1-a*a),h,u,d,g;if(f>0)if(h=a*c-o,u=a*o-c,g=r*f,h>=0)if(u>=-g)if(u<=g){let x=1/f;h*=x,u*=x,d=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ch).addScaledVector(Uo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let i=Rs.dot(this.direction),s=Rs.dot(Rs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,m=e.z-a.z,p=i.x-a.x,y=i.y-a.y,_=i.z-a.z,M=Math.abs(c),w=Math.abs(l),b=Math.abs(f),v,S,I,E,F,B,G,X,Y,pt,N,it;if(M>=w&&M>=b?(I=c,B=h,Y=g,it=p,c>=0?(v=l,S=f,E=u,F=d,G=x,X=m,pt=y,N=_):(v=f,S=l,E=d,F=u,G=m,X=x,pt=_,N=y)):w>=b?(I=l,B=u,Y=x,it=y,l>=0?(v=f,S=c,E=d,F=h,G=m,X=g,pt=_,N=p):(v=c,S=f,E=h,F=d,G=g,X=m,pt=p,N=_)):(I=f,B=d,Y=m,it=_,f>=0?(v=c,S=l,E=h,F=u,G=g,X=x,pt=p,N=y):(v=l,S=c,E=u,F=h,G=x,X=g,pt=y,N=p)),I===0)return null;let L=v/I,U=S/I,ot=1/I,Z=E-L*B,ut=F-U*B,D=G-L*Y,lt=X-U*Y,tt=pt-L*it,xt=N-U*it,K=tt*lt-xt*D,P=Z*xt-ut*tt,rt=D*ut-lt*Z;if(s){if(K<0||P<0||rt<0)return null}else if((K<0||P<0||rt<0)&&(K>0||P>0||rt>0))return null;let W=K+P+rt;if(W===0)return null;let H=ot*(K*B+P*Y+rt*it);return(W>0?H<0:H>0)?null:this.at(H/W,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ia=class extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new Ne,pr=new Oa,Fo=new us,Gu=new et,Oo=new et,zo=new et,Bo=new et,Vu=new et,Hu=new et,Wu=new et,Go=new De,Vo=new De,Ho=new De,lh=new cn,Wo=new cn,Xu=new et,Xo=new et,ke=class extends li{constructor(t=new Bn,e=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Wo.setScalar(0);for(let l=0,f=a.length;l<f;l++){let h=c[l];h!==0&&(lh.fromBufferAttribute(a[l],e),o?Wo.addScaledVector(lh,h):Wo.addScaledVector(lh.sub(i),h))}i.add(Wo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(Fo.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Fo,Gu)===null||pr.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),pr.copy(t.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&pr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=_;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=qo(this,p,t,i,l,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=qo(this,a,t,i,l,f,h,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,w=_;M<w;M+=3){let b=M,v=M+1,S=M+2;s=qo(this,p,t,i,l,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,M=m+2;s=qo(this,a,t,i,l,f,h,y,_,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Op(n,t,e,i,s,r,a,o){let c;if(t.side===yi?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===tr,o),c===null)return null;Xo.copy(o),Xo.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Xo);return l<e.near||l>e.far?null:{distance:l,point:Xo.clone(),object:n}}function qo(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Oo),n.getVertexAttribute("position",c,zo),n.getVertexAttribute("position",l,Bo);let f=Op(n,t,e,i,Oo,zo,Bo,Xu);if(f){let h=new et;Ua.getBarycoord(Xu,Oo,zo,Bo,h),s&&(n.getVertexAttribute("uv",o,Go),n.getVertexAttribute("uv",c,Vo),n.getVertexAttribute("uv",l,Ho),f.uv=new De().addScaledVector(Go,h.x).addScaledVector(Vo,h.y).addScaledVector(Ho,h.z)),r&&(n.getVertexAttribute("uv1",o,Go),n.getVertexAttribute("uv1",c,Vo),n.getVertexAttribute("uv1",l,Ho),f.uv1=new De().addScaledVector(Go,h.x).addScaledVector(Vo,h.y).addScaledVector(Ho,h.z)),a&&(n.getVertexAttribute("normal",o,Vu),n.getVertexAttribute("normal",c,Hu),n.getVertexAttribute("normal",l,Wu),f.normal=new et().addScaledVector(Vu,h.x).addScaledVector(Hu,h.y).addScaledVector(Wu,h.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new et,materialIndex:0};Ua.getNormal(Oo,zo,Bo,u.normal),f.face=u,f.barycoord=h}return f}var $i=class extends si{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Pn,f=Pn,h,u){super(null,a,o,c,l,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class extends dn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qr=new Ne,qu=new Ne,Yo=[],Yu=new Oi,zp=new Ne,Ra=new ke,Ia=new us,ti=class extends ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),Yu.copy(t.boundingBox).applyMatrix4(qr),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qr),Ia.copy(t.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ra.geometry=this.geometry,Ra.material=this.material,Ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),qu.multiplyMatrices(i,qr),Ra.matrixWorld=qu,Ra.raycast(t,Yo);for(let a=0,o=Yo.length;a<o;a++){let c=Yo[a];c.instanceId=r,c.object=this,e.push(c)}Yo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(s*this.count),s,this.count,la,Pi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new us,Bp=new De(.5,.5),Ko=new et,fs=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,a=new ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],h=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],_=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,d-f,p-g,w-y).normalize(),s[1].setComponents(l+a,d+f,p+g,w+y).normalize(),s[2].setComponents(l+o,d+h,p+x,w+_).normalize(),s[3].setComponents(l-o,d-h,p-x,w-_).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,d-u,p-m,w-M).normalize();else if(s[4].setComponents(l-c,d-u,p-m,w-M).normalize(),e===Ni)s[5].setComponents(l+c,d+u,p+m,w+M).normalize();else if(e===Jr)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=Bp.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ko.x=s.normal.x>0?t.max.x:t.min.x,Ko.y=s.normal.y>0?t.max.y:t.min.y,Ko.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Ne,pc=class n{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var za=class extends si{constructor(t=[],e=Ds,i,s,r,a,o,c,l,f){super(t,e,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ds=class extends si{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends si{constructor(t,e,i=Ji,s,r,a,o=Pn,c=Pn,l,f=cs,h=1){if(f!==cs&&f!==gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends Ls{constructor(t,e=Ji,i=Ds,s,r,a=Pn,o=Pn,c,l=cs){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends si{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sa=class n extends Bn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(h,2));function g(x,m,p,y,_,M,w,b,v,S,I){let E=M/v,F=w/S,B=M/2,G=w/2,X=b/2,Y=v+1,pt=S+1,N=0,it=0,L=new et;for(let U=0;U<pt;U++){let ot=U*F-G;for(let Z=0;Z<Y;Z++){let ut=Z*E-B;L[x]=ut*y,L[m]=ot*_,L[p]=X,l.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[p]=b>0?1:-1,f.push(L.x,L.y,L.z),h.push(Z/v),h.push(1-U/S),N+=1}}for(let U=0;U<S;U++)for(let ot=0;ot<v;ot++){let Z=u+ot+Y*U,ut=u+ot+Y*(U+1),D=u+(ot+1)+Y*(U+1),lt=u+(ot+1)+Y*U;c.push(Z,ut,lt),c.push(ut,D,lt),it+=6}o.addGroup(d,it,I),d+=it,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Va=class n extends Bn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],g=0,x=[],m=i/2,p=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new tn(h,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(d,2));function y(){let M=new et,w=new et,b=0,v=(e-t)/i;for(let S=0;S<=r;S++){let I=[],E=S/r,F=E*(e-t)+t;for(let B=0;B<=s;B++){let G=B/s,X=G*c+o,Y=Math.sin(X),pt=Math.cos(X);w.x=F*Y,w.y=-E*i+m,w.z=F*pt,h.push(w.x,w.y,w.z),M.set(Y,v,pt).normalize(),u.push(M.x,M.y,M.z),d.push(G,1-E),I.push(g++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let E=x[I][S],F=x[I+1][S],B=x[I+1][S+1],G=x[I][S+1];(t>0||I!==0)&&(f.push(E,F,G),b+=3),(e>0||I!==r-1)&&(f.push(F,B,G),b+=3)}l.addGroup(p,b,0),p+=b}function _(M){let w=g,b=new De,v=new et,S=0,I=M===!0?t:e,E=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let X=B/s*c+o,Y=Math.cos(X),pt=Math.sin(X);v.x=I*pt,v.y=m*E,v.z=I*Y,h.push(v.x,v.y,v.z),u.push(0,E,0),b.x=Y*.5+.5,b.y=pt*.5*E+.5,d.push(b.x,b.y),g++}for(let B=0;B<s;B++){let G=w+B,X=F+B;M===!0?f.push(X,X+1,G):f.push(X+1,X,G),S+=3}l.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mc=class n extends Bn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),f(),this.setAttribute("position",new tn(r,3)),this.setAttribute("normal",new tn(r.slice(),3)),this.setAttribute("uv",new tn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new et,M=new et,w=new et;for(let b=0;b<e.length;b+=3)d(e[b+0],_),d(e[b+1],M),d(e[b+2],w),c(_,M,w,y)}function c(y,_,M,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let I=y.clone().lerp(M,S/b),E=_.clone().lerp(M,S/b),F=b-S;for(let B=0;B<=F;B++)B===0&&S===b?v[S][B]=I:v[S][B]=I.clone().lerp(E,B/F)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let E=Math.floor(I/2);I%2===0?(u(v[S][E+1]),u(v[S+1][E]),u(v[S][E])):(u(v[S][E+1]),u(v[S+1][E+1]),u(v[S+1][E]))}}function l(y){let _=new et;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(y),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function f(){let y=new et;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let M=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;a.push(M,1-w)}g(),h()}function h(){for(let y=0;y<a.length;y+=6){let _=a[y+0],M=a[y+2],w=a[y+4],b=Math.max(_,M,w),v=Math.min(_,M,w);b>.9&&v<.1&&(_<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,_){let M=y*3;_.x=t[M+0],_.y=t[M+1],_.z=t[M+2]}function g(){let y=new et,_=new et,M=new et,w=new et,b=new De,v=new De,S=new De;for(let I=0,E=0;I<r.length;I+=9,E+=6){y.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(a[E+0],a[E+1]),v.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(y).add(_).add(M).divideScalar(3);let F=m(w);x(b,E+0,y,F),x(v,E+2,_,F),x(S,E+4,M,F)}}function x(y,_,M,w){w<0&&y.x===1&&(a[_]=y.x-1),M.x===0&&M.z===0&&(a[_]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var gr=class n extends mc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Ln=class n extends Bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,h=t/o,u=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<f;p++){let y=p*u-a;for(let _=0;_<l;_++){let M=_*h-r;g.push(M,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let _=y+l*p,M=y+l*(p+1),w=y+1+l*(p+1),b=y+1+l*p;d.push(_,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function br(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ju(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fi(n){let t={};for(let e=0;e<n.length;e++){let i=br(n[e]);for(let s in i)t[s]=i[s]}return t}function ju(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Gp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var Bf={clone:br,merge:fi},Vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=br(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new et().fromArray(s.value);break;case"v4":this.uniforms[i].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gc=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var mn=class extends Ks{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},js=class extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Yr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=t,o=2*e-i;break;case ph:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,c=2*i-e;break;case ph:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,f=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,M=d*m-d*x;for(let w=0;w!==o;++w)r[w]=p*a[f+w]+y*a[l+w]+_*a[c+w]+M*a[h+w];return r}},yc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*f;return r}},_c=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mc=class extends Zs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let g=(i-e)/(s-e),x=1-g;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[l+g],m=a[c+g],p=d*u+g*2,y=h[p],_=h[p+1],M=t*u+g*2,w=f[M],b=f[M+1],v=Xp(i,e,y,w,s);r[g]=Gf(v,x,_,b,m)}return r}};function Gf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Wp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Xp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Gf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Wp(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),jo(t.settings)&&(i.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case lc:e=this.InterpolantFactoryMethodLinear;break;case Qo:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return lc;case this.InterpolantFactoryMethodSmooth:return Qo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;jo(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;jo(this.settings)&&($u(this.settings.inTangents,t),$u(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Re("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Re("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&xp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Re("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,u=h-i,d=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $u(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=lc;var $s=class extends Ri{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="bool";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Pa;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};bc.prototype.ValueTypeName="color";var wc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};wc.prototype.ValueTypeName="number";var Sc=class extends Zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let f=l+o;l!==f;l+=4)pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ha=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Js=class extends Ri{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Pa;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends Ri{constructor(t,e,i,s){super(t,e,i,s)}};Tc.prototype.ValueTypeName="vector";var Ac=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){let h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new Ac,Ec=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=class extends li{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zi=class extends ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new Ne,Ju=new et,Qu=new et,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Jr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new et,$o=new pn,ss=new et,Xa=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,$o,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Zo,$o,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,$o,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ys=new et,tf=new De,ef=new De,In=class extends Xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hc*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z),Ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ys.x,Ys.y).multiplyScalar(-t/Ys.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mh=class extends Wa{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends ra{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xr=class extends Xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends Wa{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hi=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(li.DEFAULT_UP),this.updateMatrix(),this.target=new li,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var vi=class extends Bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Kr=-90,jr=1,aa=class extends li{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new In(Kr,jr,t,e);r.layers=this.layers,this.add(r);let a=new In(Kr,jr,t,e);a.layers=this.layers,this.add(a);let o=new In(Kr,jr,t,e);o.layers=this.layers,this.add(o);let c=new In(Kr,jr,t,e);c.layers=this.layers,this.add(c);let l=new In(Kr,jr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",qp=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",Yp="[^"+Xh.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",qh),jp=/(WCOD+)?/.source.replace("WCOD",Yp),Zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Jp=new RegExp("^"+Kp+jp+Zp+$p+"$"),Qp=["material","materials","bones","map"],Jo=["__proto__","constructor","prototype"],xh=class{constructor(t,e,i){let s=i||wn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},wn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qp,"")}static parseTrackName(t){let e=Jp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Qp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jo.includes(i)||Jo.includes(e.objectIndex)||Jo.includes(s)||Jo.includes(r)){Re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Re("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wn.Composite=xh;wn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wn.prototype.GetterByBindingType=[wn.prototype._getValue_direct,wn.prototype._getValue_array,wn.prototype._getValue_arrayElement,wn.prototype._getValue_toArray];wn.prototype.SetterByBindingTypeAndVersioning=[[wn.prototype._setValue_direct,wn.prototype._setValue_direct_setNeedsUpdate,wn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_array,wn.prototype._setValue_array_setNeedsUpdate,wn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_arrayElement,wn.prototype._setValue_arrayElement_setNeedsUpdate,wn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wn.prototype._setValue_fromArray,wn.prototype._setValue_fromArray_setNeedsUpdate,wn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);var nf=new Ne,qa=class{constructor(t,e,i=0,s=1/0){this.ray=new Oa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ea,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nf),this}intersectObject(t,e=!0,i=[]){return vh(t,this,i,e),i.sort(sf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,i,e);return i.sort(sf),i}};function sf(n,t){return n.distance-t.distance}function vh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)vh(r[a],t,e,!0)}}var yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Is=t0();function t0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function e0(n){Math.abs(n)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),n=Xe(n,-65504,65504),Is.floatView[0]=n;let t=Is.uint32View[0],e=t>>23&511;return Is.baseTable[e]+((t&8388607)>>Is.shiftTable[e])}function n0(n){let t=n>>10;return Is.uint32View[0]=Is.mantissaTable[Is.offsetTable[t]+(n&1023)]+Is.exponentTable[t],Is.floatView[0]}var Ya=class{static toHalfFloat(t){return e0(t)}static fromHalfFloat(t){return n0(t)}};function Yh(n,t,e,i){let s=i0(i);switch(e){case Nh:return n*t;case la:return n*t/s.components*s.byteLength;case kc:return n*t/s.components*s.byteLength;case rr:return n*t*2/s.components*s.byteLength;case Uc:return n*t*2/s.components*s.byteLength;case Fh:return n*t*3/s.components*s.byteLength;case ni:return n*t*4/s.components*s.byteLength;case Nc:return n*t*4/s.components*s.byteLength;case Qa:case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eo:case no:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oc:case Bc:return Math.max(n,16)*Math.max(t,8)/4;case Fc:case zc:return Math.max(n,8)*Math.max(t,8)/2;case Gc:case Vc:case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hc:case io:case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ol:case cl:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case so:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(n){switch(n){case bi:case Lh:return{byteLength:1,components:1};case ca:case Dh:case ri:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case Ji:case Pc:case Pi:return{byteLength:4,components:1};case kh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function r0(n){let t=new WeakMap;function e(c,l){let f=c.array,h=c.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,f,h),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,l,f){let h=l.array,u=l.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let x=u[d],m=u[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let g=0,x=u.length;g<x;g++){let m=u[g];n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=t.get(c);if(f===void 0)t.set(c,e(c,l));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,l),f.version=c.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c1=`uniform float backgroundBlurriness;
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,O1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:c0,alphamap_pars_fragment:l0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:d0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:_0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:S0,color_fragment:T0,color_pars_fragment:A0,color_pars_vertex:E0,color_vertex:C0,common:R0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:D0,emissivemap_pars_fragment:k0,colorspace_fragment:U0,colorspace_pars_fragment:N0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:z0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:$0,envmap_vertex:G0,fog_vertex:V0,fog_pars_vertex:H0,fog_fragment:W0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:j0,lights_pars_begin:Z0,lights_toon_fragment:J0,lights_toon_pars_fragment:Q0,lights_phong_fragment:tm,lights_phong_pars_fragment:em,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:dm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:_m,morphtarget_pars_vertex:Mm,morphtarget_vertex:bm,normal_fragment_begin:wm,normal_fragment_maps:Sm,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Em,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Lm,opaque_fragment:Dm,packing:km,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Km,specularmap_fragment:jm,specularmap_pars_fragment:Zm,tonemapping_fragment:$m,tonemapping_pars_fragment:Jm,transmission_fragment:Qm,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:a1,backgroundCube_vert:o1,backgroundCube_frag:c1,cube_vert:l1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:v1,meshbasic_vert:y1,meshbasic_frag:_1,meshlambert_vert:M1,meshlambert_frag:b1,meshmatcap_vert:w1,meshmatcap_frag:S1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:E1,meshphong_frag:C1,meshphysical_vert:R1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:L1,points_vert:D1,points_frag:k1,shadow_vert:U1,shadow_frag:N1,sprite_vert:F1,sprite_frag:O1},lo=class extends xi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sa(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:yr});r.uniforms.tEquirect.value=e;let a=new ke(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=vn),new aa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new aa(1,10,null),this._boxMesh=new ke(new sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ds||t.mapping===sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function vl(n,t,e){return new lo(n,{minFilter:Fn,generateMipmaps:t,type:ri,colorSpace:La,depthBuffer:e})}function ua(n,t,e){return new ei({name:n,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:yi,blending:yr,depthTest:!1,depthWrite:!1})}function Hf(n){return ua(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(n){return ua(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var z1=256,Xf=256,B1=512,Zh=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(pl(6/r),16),z1),o=Math.min(2*a,Xf),c=2/o,l=2/a,f=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=vl(a,!1,!1),i.texture.minFilter=vn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=G1());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ds||t.mapping===sr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(s),Xf),B1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function G1(){return ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var fe={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},vs={basic:{uniforms:fi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:fi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:fi([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:fi([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:fi([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Jt(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:fi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:fi([fe.points,fe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:fi([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:fi([fe.common,fe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:fi([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:fi([fe.sprite,fe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:fi([fe.common,fe.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:fi([fe.lights,fe.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};vs.physical={uniforms:fi([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var ml={r:0,b:0,g:0},V1=new Ne,ud=new Pe;ud.set(-1,0,0,0,1,0,0,0,1);function H1(n,t,e,i,s,r){let a=new Jt(0),o=s===!0?0:1,c,l,f=null,h=0,u=null,d=new WeakMap,g=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ds||v===sr||v===$a||v===Ja)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Zh(n)),v.renderTarget=g.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function p(w){let b=!1,v=x(w);v===null?_(a,o):v&&v.isColor&&(_(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,b){let v=x(b);v&&v.isCubeTexture?(l===void 0&&(l=new ke(new sa(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:br(vs.backgroundCube.uniforms),vertexShader:vs.backgroundCube.vertexShader,fragmentShader:vs.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=Ye.getTransfer(v.colorSpace)!==on,(f!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ke(new Ln(2,2),new ei({name:"BackgroundMaterial",uniforms:br(vs.background.uniforms),vertexShader:vs.background.vertexShader,fragmentShader:vs.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ye.getTransfer(v.colorSpace)!==on,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function _(w,b){w.getRGB(ml,Wh(n)),e.buffers.color.setClear(ml.r,ml.g,ml.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:p,addToRenderList:y,dispose:M}}function W1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,B,G,X,Y){let pt=!1,N=h(F,X,G,B);r!==N&&(r=N,l(r.object)),pt=d(F,X,G,Y),pt&&g(F,X,G,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(pt||a)&&(a=!1,M(F,B,G,X),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return n.createVertexArray()}function l(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function h(F,B,G,X){let Y=X.wireframe===!0,pt=i[B.id];pt===void 0&&(pt={},i[B.id]=pt);let N=F.isInstancedMesh===!0?F.id:0,it=pt[N];it===void 0&&(it={},pt[N]=it);let L=it[G.id];L===void 0&&(L={},it[G.id]=L);let U=L[Y];return U===void 0&&(U=u(c()),L[Y]=U),U}function u(F){let B=[],G=[],X=[];for(let Y=0;Y<e;Y++)B[Y]=0,G[Y]=0,X[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:G,attributeDivisors:X,object:F,attributes:{},index:null}}function d(F,B,G,X){let Y=r.attributes,pt=B.attributes,N=0,it=G.getAttributes();for(let L in it)if(it[L].location>=0){let ot=Y[L],Z=pt[L];if(Z===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),ot===void 0||ot.attribute!==Z||Z&&ot.data!==Z.data)return!0;N++}return r.attributesNum!==N||r.index!==X}function g(F,B,G,X){let Y={},pt=B.attributes,N=0,it=G.getAttributes();for(let L in it)if(it[L].location>=0){let ot=pt[L];ot===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor));let Z={};Z.attribute=ot,ot&&ot.data&&(Z.data=ot.data),Y[L]=Z,N++}r.attributes=Y,r.attributesNum=N,r.index=X}function x(){let F=r.newAttributes;for(let B=0,G=F.length;B<G;B++)F[B]=0}function m(F){p(F,0)}function p(F,B){let G=r.newAttributes,X=r.enabledAttributes,Y=r.attributeDivisors;G[F]=1,X[F]===0&&(n.enableVertexAttribArray(F),X[F]=1),Y[F]!==B&&(n.vertexAttribDivisor(F,B),Y[F]=B)}function y(){let F=r.newAttributes,B=r.enabledAttributes;for(let G=0,X=B.length;G<X;G++)B[G]!==F[G]&&(n.disableVertexAttribArray(G),B[G]=0)}function _(F,B,G,X,Y,pt,N){N===!0?n.vertexAttribIPointer(F,B,G,Y,pt):n.vertexAttribPointer(F,B,G,X,Y,pt)}function M(F,B,G,X){x();let Y=X.attributes,pt=G.getAttributes(),N=B.defaultAttributeValues;for(let it in pt){let L=pt[it];if(L.location>=0){let U=Y[it];if(U===void 0&&(it==="instanceMatrix"&&F.instanceMatrix&&(U=F.instanceMatrix),it==="instanceColor"&&F.instanceColor&&(U=F.instanceColor)),U!==void 0){let ot=U.normalized,Z=U.itemSize,ut=t.get(U);if(ut===void 0)continue;let D=ut.buffer,lt=ut.type,tt=ut.bytesPerElement,xt=lt===n.INT||lt===n.UNSIGNED_INT||U.gpuType===Pc;if(U.isInterleavedBufferAttribute){let K=U.data,P=K.isInterleavedBuffer===!0?K.stride:K.itemSize,rt=U.offset;if(K.isInstancedInterleavedBuffer||K.isInstancedBufferAttribute){for(let W=0;W<L.locationSize;W++)p(L.location+W,K.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<L.locationSize;W++)m(L.location+W);n.bindBuffer(n.ARRAY_BUFFER,D);for(let W=0;W<L.locationSize;W++)_(L.location+W,Z/L.locationSize,lt,ot,P*tt,(rt+Z/L.locationSize*W)*tt,xt)}else{if(U.isInstancedBufferAttribute){for(let K=0;K<L.locationSize;K++)p(L.location+K,U.meshPerAttribute);F.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let K=0;K<L.locationSize;K++)m(L.location+K);n.bindBuffer(n.ARRAY_BUFFER,D);for(let K=0;K<L.locationSize;K++)_(L.location+K,Z/L.locationSize,lt,ot,Z*tt,Z/L.locationSize*K*tt,xt)}}else if(N!==void 0){let ot=N[it];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(L.location,ot);break;case 3:n.vertexAttrib3fv(L.location,ot);break;case 4:n.vertexAttrib4fv(L.location,ot);break;default:n.vertexAttrib1fv(L.location,ot)}}}}y()}function w(){I();for(let F in i){let B=i[F];for(let G in B){let X=B[G];for(let Y in X){let pt=X[Y];for(let N in pt)f(pt[N].object),delete pt[N];delete X[Y]}}delete i[F]}}function b(F){if(i[F.id]===void 0)return;let B=i[F.id];for(let G in B){let X=B[G];for(let Y in X){let pt=X[Y];for(let N in pt)f(pt[N].object),delete pt[N];delete X[Y]}}delete i[F.id]}function v(F){for(let B in i){let G=i[B];for(let X in G){let Y=G[X];if(Y[F.id]===void 0)continue;let pt=Y[F.id];for(let N in pt)f(pt[N].object),delete pt[N];delete Y[F.id]}}}function S(F){for(let B in i){let G=i[B],X=F.isInstancedMesh===!0?F.id:0,Y=G[X];if(Y!==void 0){for(let pt in Y){let N=Y[pt];for(let it in N)f(N[it].object),delete N[it];delete Y[pt]}delete G[X],Object.keys(G).length===0&&delete i[B]}}}function I(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function X1(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),e.update(l,i,f))}function o(c,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let d=0;d<f;d++)u+=l[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ni&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==bi&&v!==Pi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",f=c(l);f!==l&&(Ie("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:M,maxSamples:w,samples:b}}function Y1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ji,o=new Pe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?f(null):l();else{let y=r?0:i,_=y*4,M=p.clippingState||null;c.value=M,M=f(g,u,_,d);for(let w=0;w!==_;++w)M[w]=e[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,M=d;_!==x;++_,M+=4)a.copy(h[_]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var qf=256,K1=3,j1=20,fd=256,dd=16,Z1=3,$1=new et,J1=new Jt,yl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=$1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(J1));let m=new aa(i,s,f);return m.position.copy(o),m.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=g,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qf,pl(t))}_fromTexture(t,e){t.mapping===Ds||t.mapping===sr?this._setSize(t.image.length===0?qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=vl(t,!1,!1),i=Math.log2(t)-K1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=tg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Z1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=eg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Q1(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function tg(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function eg(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j1}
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
	`)}function ng(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===$a||d===Ja)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new lo(g.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===$a||d===Ja,x=d===Ds||d===sr;if(g||x){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new yl(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return g&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new yl(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,d){return d===$a?u.mapping=Ds:d===Ja&&(u.mapping=sr),u}function c(u){let d=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&d++;return d===g}function l(u){let d=u.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&as("WebGLRenderer: "+i+" extension not supported."),s}}}function sg(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(g){let x=g.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function h(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,_=m.count>=65535?Fa:Na,M=new _(Math.ceil(y/3)*6,1),w=M.array;if(x!==null){let v=x.array;p=x.version;for(let S=0,I=0;S<y;S+=3){let E=v[S+0],F=v[S+1],B=v[S+2];w[I++]=E,w[I++]=F,w[I++]=F,w[I++]=B,w[I++]=B,w[I++]=E}}else{p=m.version;for(let v=0,S=0;v<y;v+=3){let I=v+0,E=v+1,F=v+2;w[S++]=I,w[S++]=E,w[S++]=E,w[S++]=F,w[S++]=F,w[S++]=I}}M.version=p;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function u(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:f,getWireframeAttribute:u,dispose:d}}function rg(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function l(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*a,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function ag(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function og(n,t,e){let i=new WeakMap,s=new cn;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*h),v=new Zi(b,M,w,h);v.type=Pi,v.needsUpdate=!0;let S=_*4;for(let E=0;E<h;E++){let F=m[E],B=p[E],G=y[E],X=M*w*4*E;for(let Y=0;Y<F.count;Y++){let pt=Y*S;d===!0&&(s.fromBufferAttribute(F,Y),b[X+pt+0]=s.x,b[X+pt+1]=s.y,b[X+pt+2]=s.z,b[X+pt+3]=0),g===!0&&(s.fromBufferAttribute(B,Y),b[X+pt+4]=s.x,b[X+pt+5]=s.y,b[X+pt+6]=s.z,b[X+pt+7]=0),x===!0&&(s.fromBufferAttribute(G,Y),b[X+pt+8]=s.x,b[X+pt+9]=s.y,b[X+pt+10]=s.z,b[X+pt+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:v,size:new De(M,w)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function cg(n,t,e,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var lg={[Sh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Za]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function hg(n,t,e,i,s,r){let a=new xi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,f=new Bn;f.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new tn([0,2,0,0,2,0],2));let h=new gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ke(f,h),d=new xr(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,_=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),c!==null&&c.setSize(b,v);for(let S=0;S<_.length;S++){let I=_[S];I.setSize&&I.setSize(b,v)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let v=a.width,S=a.height;_.length>0&&o===null&&(o=new xi(v,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new xi(v,S,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&_.some(E=>E.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Ls(v,S),r===!0&&(l.format=gs,l.type=_r)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let E=0;E<_.length;E++){let F=_[E];F.setSize&&F.setSize(v,S),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(b,v){if(m||b.toneMapping===ms&&_.length===0)return!1;if(y=v,v!==null){let S=v.width,I=v.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=ms,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=p,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let I=a,E=o;for(let F=0;F<_.length;F++){let B=_[F];B.enabled!==!1&&(B.render(b,E,I,S),B.needsSwap!==!1&&(I=E,E=E===o?c:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,h.defines={},Ye.getTransfer(g)===on&&(h.defines.SRGB_TRANSFER="");let F=lg[x];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var pd=new si,md=new Ls(1,1),gd=new Ba(1),xd=new Zi,vd=new dc,yd=new za,Yf=[],Kf=[],jf=new Float32Array(16),Zf=new Float32Array(9),$f=new Float32Array(4);function fa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Kn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=Kf[t];e===void 0&&(e=new Int32Array(t),Kf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2fv(this.addr,t),Kn(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Yn(e,t))return;n.uniform3fv(this.addr,t),Kn(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4fv(this.addr,t),Kn(e,t)}}function mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Kn(e,t)}else{if(Yn(e,i))return;$f.set(i),n.uniformMatrix2fv(this.addr,!1,$f),Kn(e,i)}}function gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Kn(e,t)}else{if(Yn(e,i))return;Zf.set(i),n.uniformMatrix3fv(this.addr,!1,Zf),Kn(e,i)}}function xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Kn(e,t)}else{if(Yn(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),Kn(e,i)}}function vg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2iv(this.addr,t),Kn(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3iv(this.addr,t),Kn(e,t)}}function Mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4iv(this.addr,t),Kn(e,t)}}function bg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Yn(e,t))return;n.uniform2uiv(this.addr,t),Kn(e,t)}}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Yn(e,t))return;n.uniform3uiv(this.addr,t),Kn(e,t)}}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Yn(e,t))return;n.uniform4uiv(this.addr,t),Kn(e,t)}}function bl(n){return n.version===0&&(n.compareFunction=Bh,n.needsUpdate=!0),n}function Ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=bl(md):r=pd,e.setTexture2D(t||r,s)}function Eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vd,s)}function Cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=bl(gd):r=yd,e.setTextureCube(t||r,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xd,s)}function Ig(n){switch(n){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return wg;case 36295:return Sg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(n,t){n.uniform1fv(this.addr,t)}function Lg(n,t){let e=fa(t,this.size,2);n.uniform2fv(this.addr,e)}function Dg(n,t){let e=fa(t,this.size,3);n.uniform3fv(this.addr,e)}function kg(n,t){let e=fa(t,this.size,4);n.uniform4fv(this.addr,e)}function Ug(n,t){let e=fa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ng(n,t){let e=fa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Fg(n,t){let e=fa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Og(n,t){n.uniform1iv(this.addr,t)}function zg(n,t){n.uniform2iv(this.addr,t)}function Bg(n,t){n.uniform3iv(this.addr,t)}function Gg(n,t){n.uniform4iv(this.addr,t)}function Vg(n,t){n.uniform1uiv(this.addr,t)}function Hg(n,t){n.uniform2uiv(this.addr,t)}function Wg(n,t){n.uniform3uiv(this.addr,t)}function Xg(n,t){n.uniform4uiv(this.addr,t)}function qg(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=bl(md):a=pd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Yg(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Kn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vd,r[a])}function Kg(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=bl(gd):a=yd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jg(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Yn(i,r)||(n.uniform1iv(this.addr,r),Kn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xd,r[a])}function Zg(n){switch(n){case 5126:return Pg;case 35664:return Lg;case 35665:return Dg;case 35666:return kg;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return zg;case 35668:case 35672:return Bg;case 35669:case 35673:return Gg;case 5125:return Vg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return jg}}var $h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}},Jh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zg(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Jf(n,t){n.seq.push(t),n.map[t.id]=t}function $g(n,t,e){let i=n.name,s=i.length;for(Kh.lastIndex=0;;){let r=Kh.exec(i),a=Kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Jf(e,l===void 0?new $h(o,n,t):new Jh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Qh(o),Jf(e,h)),e=h}}}var ha=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);$g(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jg=37297,Qg=0;function t2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var td=new Pe;function e2(n){Ye._getMatrix(td,Ye.workingColorSpace,n);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(n)){case Da:return[t,"LinearTransferOETF"];case on:return[t,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ed(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+t2(n.getShaderSource(t),o)}else return r}function n2(n,t){let e=e2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i2={[Sh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Eh]:"ACESFilmic",[Rh]:"AgX",[Za]:"Neutral",[Ch]:"Custom"};function s2(n,t){let e=i2[t];return e===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new et;function r2(){Ye.getLuminanceCoefficients(gl);let n=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function o2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function co(n){return n!==""}function nd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l2=/^[ \t]*#include +<([\w\d./]+)>/gm;function tu(n){return n.replace(l2,h2)}function h2(n,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return tu(e)}var u2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(n){return n.replace(u2,f2)}function f2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var d2={[vr]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function p2(n){return d2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var m2={[sr]:"ENVMAP_MODE_REFRACTION"};function g2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":m2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x2={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Sf]:"ENVMAP_BLENDING_ADD"};function v2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":x2[n.combine]||"ENVMAP_BLENDING_NONE"}function y2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=p2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=g2(e),h=v2(e),u=a2(e),d=o2(r),g=s.createProgram(),x,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(co).join(`
`),m.length>0&&(m+=`
`)):(x=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),m=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?Be.tonemapping_pars_fragment:"",e.toneMapping!==ms?s2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,n2("linearToOutputTexel",e.outputColorSpace),r2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),a=tu(a),a=nd(a,e),a=id(a,e),o=tu(o),o=nd(o,e),o=id(o,e),a=sd(a),o=sd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+a,_=p+m+o,M=Qf(s,s.VERTEX_SHADER,y),w=Qf(s,s.FRAGMENT_SHADER,_);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(E){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(w)||"",X=F.trim(),Y=B.trim(),pt=G.trim(),N=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,w);else{let L=ed(s,M,"vertex"),U=ed(s,w,"fragment");Re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+X+`
`+L+`
`+U)}else X!==""?Ie("WebGLProgram: Program Info Log:",X):(Y===""||pt==="")&&(it=!1);it&&(E.diagnostics={runnable:N,programLog:X,vertexShader:{log:Y,prefix:x},fragmentShader:{log:pt,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new ha(s,g),S=c2(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Jg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var _2=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nu(t),e.set(t,i)),i}},nu=class{constructor(t){this.id=_2++,this.code=t,this.usedTimes=0}};function M2(n){return n===rr||n===io||n===so}function b2(n,t,e,i,s,r){let a=new ea,o=new eu,c=new Set,l=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,E,F,B){let G=E.fog,X=F.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?E.environment:null,pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||Y,pt),it=u[v.type],L=i.precision;v.precision!==null&&(L=i.getMaxPrecision(v.precision),L!==v.precision&&Ie("WebGLProgram.getParameters:",v.precision,"not supported, using",L,"instead."));let U=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ot=U!==void 0?U.length:0,Z=0;X.morphAttributes.position!==void 0&&(Z=1),X.morphAttributes.normal!==void 0&&(Z=2),X.morphAttributes.color!==void 0&&(Z=3);let ut,D,lt,tt;if(it){let Dt=vs[it];ut=Dt.vertexShader,D=Dt.fragmentShader}else{ut=v.vertexShader,D=v.fragmentShader;let Dt=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,Dt,me),lt=Dt.id,tt=me.id}let xt=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),P=F.isInstancedMesh===!0,rt=F.isBatchedMesh===!0,W=!!v.map,H=!!v.matcap,ht=!!N,At=ht&&N.isPMREMTexture===!0,Ot=!!v.aoMap,Zt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,mt=!!v.displacementMap,at=!!v.emissiveMap,Gt=!!v.metalnessMap,dt=!!v.roughnessMap,wt=v.anisotropy>0,C=v.clearcoat>0,ft=v.diffuseRoughness>0,Pt=v.dispersion>0,ie=v.retroreflectivity>0,St=v.iridescence>0,le=v.sheen>0,Xt=v.transmission>0,Ut=wt&&!!v.anisotropyMap,R=C&&!!v.clearcoatMap,T=C&&!!v.clearcoatNormalMap,Q=C&&!!v.clearcoatRoughnessMap,Ft=ft&&!!v.diffuseRoughnessMap,Lt=St&&!!v.iridescenceMap,Yt=St&&!!v.iridescenceThicknessMap,te=le&&!!v.sheenColorMap,Ct=le&&!!v.sheenRoughnessMap,O=!!v.specularMap,ct=!!v.specularColorMap,bt=!!v.specularIntensityMap,k=Xt&&!!v.transmissionMap,V=Xt&&!!v.thicknessMap,z=!!v.gradientMap,j=!!v.alphaMap,Et=v.alphaTest>0,kt=!!v.alphaHash,qt=!!v.extensions,It=ms;v.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(It=n.toneMapping);let Kt=At?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,zt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:D,defines:v.defines,customVertexShaderID:lt,customFragmentShaderID:tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:L,batching:rt,batchingColor:rt&&F._colorsTexture!==null,instancing:P,instancingColor:P&&F.instanceColor!==null,instancingMorph:P&&F.morphTexture!==null,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:W,matcap:H,envMap:ht,envMapMode:ht&&N.mapping,envMapPMREM:At,envMapMaxLod:At?Kt.length-1:null,envMapSize:At?Kt[0].width:null,aoMap:Ot,lightMap:Zt,bumpMap:Wt,normalMap:ce,displacementMap:mt,emissiveMap:at,normalMapObjectSpace:ce&&v.normalMapType===Ef,normalMapTangentSpace:ce&&v.normalMapType===dl,packedNormalMap:ce&&v.normalMapType===dl&&M2(v.normalMap.format),metalnessMap:Gt,roughnessMap:dt,anisotropy:wt,anisotropyMap:Ut,clearcoat:C,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:ft,diffuseRoughnessMap:Ft,dispersion:Pt,retroreflection:ie,iridescence:St,iridescenceMap:Lt,iridescenceThicknessMap:Yt,sheen:le,sheenColorMap:te,sheenRoughnessMap:Ct,specularMap:O,specularColorMap:ct,specularIntensityMap:bt,transmission:Xt,transmissionMap:k,thicknessMap:V,gradientMap:z,opaque:v.transparent===!1&&v.blending===er&&v.alphaToCoverage===!1,alphaMap:j,alphaTest:Et,alphaHash:kt,combine:v.combine,mapUv:W&&d(v.map.channel),aoMapUv:Ot&&d(v.aoMap.channel),lightMapUv:Zt&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:ce&&d(v.normalMap.channel),displacementMapUv:mt&&d(v.displacementMap.channel),emissiveMapUv:at&&d(v.emissiveMap.channel),metalnessMapUv:Gt&&d(v.metalnessMap.channel),roughnessMapUv:dt&&d(v.roughnessMap.channel),anisotropyMapUv:Ut&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ft&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Lt&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:te&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&d(v.sheenRoughnessMap.channel),specularMapUv:O&&d(v.specularMap.channel),specularColorMapUv:ct&&d(v.specularColorMap.channel),specularIntensityMapUv:bt&&d(v.specularIntensityMap.channel),transmissionMapUv:k&&d(v.transmissionMap.channel),thicknessMapUv:V&&d(v.thicknessMap.channel),alphaMapUv:j&&d(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ce||wt),vertexNormals:!!X.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(W||j),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||X.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Z,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:It,decodeVideoTexture:W&&v.map.isVideoTexture===!0&&Ye.getTransfer(v.map.colorSpace)===on,decodeVideoTextureEmissive:at&&v.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(v.emissiveMap.colorSpace)===on,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===yi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),p(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=u[v.type],I;if(S){let E=vs[S];I=Bf.clone(E.uniforms)}else I=v.uniforms;return I}function _(v,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new y2(n,S,v,s),l.push(I),f.set(S,I)),I}function M(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:b}}function w2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ad(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function od(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,x,m,p){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},n[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=g,y.materialVariant=a(u),y.groupOrder=x,y.renderOrder=u.renderOrder,y.z=m,y.group=p),t++,y}function c(u,d,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let _=o(u,d,g,x,m,p);g.transmission>0?i.push(_):g.transparent===!0?s.push(_):e.push(_)}function l(u,d,g,x,m,p){let y=o(u,d,g,x,m,p);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function f(u,d){e.length>1&&e.sort(u||S2),i.length>1&&i.sort(d||ad),s.length>1&&s.sort(d||ad)}function h(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:f}}function T2(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new od,n.set(i,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function A2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new Jt};break;case"SpotLight":e={position:new et,direction:new et,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function E2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C2=0;function R2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I2(n){let t=new A2,e=E2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new et,r=new Ne,a=new Ne;function o(l){let f=0,h=0,u=0,d=0,g=0,x=0,m=0,p=0,y=0,_=0,M=0,w=0,b=0,v=0,S=0,I=0;l.sort(R2);for(let F=0,B=l.length;F<B;F++){let G=l[F],X=G.color,Y=G.intensity,pt=G.distance,N=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===rr?N=G.shadow.map.texture:N=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=X.r*Y,h+=X.g*Y,u+=X.b*Y;else if(G.isSunLight){let it=t.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let L=G.shadow,U=e.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[g]=U,i.sunShadowMap[g]=N;let ot=L.getViewportCount();for(let Z=0;Z<ot;Z++)i.sunShadowMatrix[x+Z]=L.getMatrix(Z),i.sunShadowCascade[x+Z]=L._cascadeData[Z];x+=ot,g++}i.sun[d]=it,d++}else if(G.isDirectionalLight){let it=t.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let L=G.shadow,U=e.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=G.shadow.matrix,w++}i.directional[m]=it,m++}else if(G.isSpotLight){let it=t.get(G);it.position.setFromMatrixPosition(G.matrixWorld),it.color.copy(X).multiplyScalar(Y),it.distance=pt,it.coneCos=Math.cos(G.angle),it.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),it.decay=G.decay,i.spot[y]=it;let L=G.shadow;if(G.map&&(i.spotLightMap[S]=G.map,S++,L.updateMatrices(G),G.castShadow&&I++),i.spotLightMatrix[y]=L.matrix,G.castShadow){let U=e.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,i.spotShadow[y]=U,i.spotShadowMap[y]=N,v++}y++}else if(G.isRectAreaLight){let it=t.get(G);it.color.copy(X).multiplyScalar(Y),it.halfWidth.set(G.width*.5,0,0),it.halfHeight.set(0,G.height*.5,0),i.rectArea[_]=it,_++}else if(G.isPointLight){let it=t.get(G);if(it.color.copy(G.color).multiplyScalar(G.intensity),it.distance=G.distance,it.decay=G.decay,G.castShadow){let L=G.shadow,U=e.get(G);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,i.pointShadow[p]=U,i.pointShadowMap[p]=N,i.pointShadowMatrix[p]=G.shadow.matrix,b++}i.point[p]=it,p++}else if(G.isHemisphereLight){let it=t.get(G);it.skyColor.copy(G.color).multiplyScalar(Y),it.groundColor.copy(G.groundColor).multiplyScalar(Y),i.hemi[M]=it,M++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let E=i.hash;(E.sunLength!==d||E.directionalLength!==m||E.pointLength!==p||E.spotLength!==y||E.rectAreaLength!==_||E.hemiLength!==M||E.numSunShadows!==g||E.numDirectionalShadows!==w||E.numPointShadows!==b||E.numSpotShadows!==v||E.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=_,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,E.sunLength=d,E.directionalLength=m,E.pointLength=p,E.spotLength=y,E.rectAreaLength=_,E.hemiLength=M,E.numSunShadows=g,E.numDirectionalShadows=w,E.numPointShadows=b,E.numSpotShadows=v,E.numSpotMaps=S,i.version=C2++)}function c(l,f){let h=0,u=0,d=0,g=0,x=0,m=0,p=f.matrixWorldInverse;for(let y=0,_=l.length;y<_;y++){let M=l[y];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),u++}else if(M.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function cd(n){let t=new I2(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function P2(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cd(n),t.set(s,[o])):r>=a.length?(o=new cd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var L2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D2=`uniform sampler2D shadow_pass;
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
}`,k2=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],U2=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],ld=new Ne,oo=new et,jh=new et;function N2(n,t,e){let i=new fs,s=new De,r=new De,a=new cn,o=new js,c=new xc,l={},f=e.maxTextureSize,h={[tr]:yi,[yi]:tr,[nn]:nn},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:L2,fragmentShader:D2}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Bn;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let p=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===of&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let I=n.getRenderTarget(),E=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),B=n.state;B.setBlending(yr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let G=p!==this.type;G&&v.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Y=>Y.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Y=b.length;X<Y;X++){let pt=b[X],N=pt.shadow;if(N===void 0){Ie("WebGLShadowMap:",pt,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let it=N.getFrameExtents();s.multiply(it),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/it.x),s.x=r.x*it.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/it.y),s.y=r.y*it.y,N.mapSize.y=r.y));let L=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=L,N.map===null||G===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===oa){if(pt.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new xi(s.x,s.y,{format:rr,type:ri,minFilter:vn,magFilter:vn,generateMipmaps:!1}),N.map.texture.name=pt.name+".shadowMap",N.map.depthTexture=new Ls(s.x,s.y,Pi),N.map.depthTexture.name=pt.name+".shadowMapDepth",N.map.depthTexture.format=cs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn}else pt.isPointLight?(N.map=new lo(s.x),N.map.depthTexture=new Ba(s.x,Ji)):(N.map=new xi(s.x,s.y),N.map.depthTexture=new Ls(s.x,s.y,Ji)),N.map.depthTexture.name=pt.name+".shadowMap",N.map.depthTexture.format=cs,this.type===vr?(N.map.depthTexture.compareFunction=L?zh:Oh,N.map.depthTexture.minFilter=vn,N.map.depthTexture.magFilter=vn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pn,N.map.depthTexture.magFilter=Pn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let U=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();pt.isPointLight!==!0&&N.updateMatrices(pt,S);let ot=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let Z=0;Z<U;Z++){let ut=N.getCamera(Z);if(pt.isPointLight){let D=N.camera,lt=N.matrix,tt=pt.distance||D.far;tt!==D.far&&(D.far=tt,D.updateProjectionMatrix()),oo.setFromMatrixPosition(pt.matrixWorld),D.position.copy(oo),jh.copy(D.position),jh.add(k2[Z]),D.up.copy(U2[Z]),D.lookAt(jh),D.updateMatrixWorld(),lt.makeTranslation(-oo.x,-oo.y,-oo.z),ld.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),N._frustum.setFromProjectionMatrix(ld,D.coordinateSystem,D.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(N.map),n.clear());let D=N.getViewport(Z);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),B.viewport(a)}i=N.getFrustum(Z),M(v,S,ut,pt,ot,this.type)}N.isPointLightShadow!==!0&&this.type===oa&&y(N,S),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(I,E,F)};function y(b,v){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new xi(s.x,s.y,{format:rr,type:ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function _(b,v,S,I){let E=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)E=F;else if(E=S.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=E.uuid,G=v.uuid,X=l[B];X===void 0&&(X={},l[B]=X);let Y=X[G];Y===void 0&&(Y=E.clone(),X[G]=Y,v.addEventListener("dispose",w)),E=Y}if(E.visible=v.visible,E.wireframe=v.wireframe,I===oa?E.side=v.shadowSide!==null?v.shadowSide:v.side:E.side=v.shadowSide!==null?v.shadowSide:h[v.side],E.alphaMap=v.alphaMap,E.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,E.map=v.map,E.clipShadows=v.clipShadows,E.clippingPlanes=v.clippingPlanes,E.clipIntersection=v.clipIntersection,E.displacementMap=v.displacementMap,E.displacementScale=v.displacementScale,E.displacementBias=v.displacementBias,E.wireframeLinewidth=v.wireframeLinewidth,E.linewidth=v.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=n.properties.get(E);B.light=S}return E}function M(b,v,S,I,E,F){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===oa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let X=t.update(b),Y=b.material;if(Array.isArray(Y)){let pt=X.groups;for(let N=0,it=pt.length;N<it;N++){let L=pt[N],U=Y[L.materialIndex];if(U&&U.visible){let ot=_(b,U,I,F);b.onBeforeShadow(n,b,v,S,X,ot,L),n.renderBufferDirect(S,null,X,ot,b,L),b.onAfterShadow(n,b,v,S,X,ot,L)}}}else if(Y.visible){let pt=_(b,Y,I,F);b.onBeforeShadow(n,b,v,S,X,pt,null),n.renderBufferDirect(S,null,X,pt,b,null),b.onAfterShadow(n,b,v,S,X,pt,null)}}let G=b.children;for(let X=0,Y=G.length;X<Y;X++)M(G[X],v,S,I,E,F)}function w(b){b.target.removeEventListener("dispose",w);for(let S in l){let I=l[S],E=b.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function F2(n,t){function e(){let k=!1,V=new cn,z=null,j=new cn(0,0,0,0);return{setMask:function(Et){z!==Et&&!k&&(n.colorMask(Et,Et,Et,Et),z=Et)},setLocked:function(Et){k=Et},setClear:function(Et,kt,qt,It,Kt){Kt===!0&&(Et*=It,kt*=It,qt*=It),V.set(Et,kt,qt,It),j.equals(V)===!1&&(n.clearColor(Et,kt,qt,It),j.copy(V))},reset:function(){k=!1,z=null,j.set(-1,0,0,0)}}}function i(){let k=!1,V=!1,z=null,j=null,Et=null;return{setReversed:function(kt){if(V!==kt){let qt=t.get("EXT_clip_control");kt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),V=kt;let It=Et;Et=null,this.setClear(It)}},getReversed:function(){return V},setTest:function(kt){kt?K(n.DEPTH_TEST):P(n.DEPTH_TEST)},setMask:function(kt){z!==kt&&!k&&(n.depthMask(kt),z=kt)},setFunc:function(kt){if(V&&(kt=Of[kt]),j!==kt){switch(kt){case ec:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=kt}},setLocked:function(kt){k=kt},setClear:function(kt){Et!==kt&&(Et=kt,V&&(kt=1-kt),n.clearDepth(kt))},reset:function(){k=!1,z=null,j=null,Et=null,V=!1}}}function s(){let k=!1,V=null,z=null,j=null,Et=null,kt=null,qt=null,It=null,Kt=null;return{setTest:function(zt){k||(zt?K(n.STENCIL_TEST):P(n.STENCIL_TEST))},setMask:function(zt){V!==zt&&!k&&(n.stencilMask(zt),V=zt)},setFunc:function(zt,Dt,me){(z!==zt||j!==Dt||Et!==me)&&(n.stencilFunc(zt,Dt,me),z=zt,j=Dt,Et=me)},setOp:function(zt,Dt,me){(kt!==zt||qt!==Dt||It!==me)&&(n.stencilOp(zt,Dt,me),kt=zt,qt=Dt,It=me)},setLocked:function(zt){k=zt},setClear:function(zt){Kt!==zt&&(n.clearStencil(zt),Kt=zt)},reset:function(){k=!1,V=null,z=null,j=null,Et=null,kt=null,qt=null,It=null,Kt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,f={},h={},u={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,_=null,M=null,w=null,b=null,v=null,S=new Jt(0,0,0),I=0,E=!1,F=null,B=null,G=null,X=null,Y=null,pt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,it=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(L)[1]),N=it>=1):L.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),N=it>=2);let U=null,ot={},Z=n.getParameter(n.SCISSOR_BOX),ut=n.getParameter(n.VIEWPORT),D=new cn().fromArray(Z),lt=new cn().fromArray(ut);function tt(k,V,z,j){let Et=new Uint8Array(4),kt=n.createTexture();n.bindTexture(k,kt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<z;qt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(V,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,Et):n.texImage2D(V+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Et);return kt}let xt={};xt[n.TEXTURE_2D]=tt(n.TEXTURE_2D,n.TEXTURE_2D,1),xt[n.TEXTURE_CUBE_MAP]=tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[n.TEXTURE_2D_ARRAY]=tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xt[n.TEXTURE_3D]=tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(n.DEPTH_TEST),a.setFunc($r),ce(!1),mt(_h),K(n.CULL_FACE),Zt(yr);function K(k){f[k]!==!0&&(n.enable(k),f[k]=!0)}function P(k){f[k]!==!1&&(n.disable(k),f[k]=!1)}function rt(k,V){return k===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===V&&u[n.READ_FRAMEBUFFER]===V?!1:(n.bindFramebuffer(n.FRAMEBUFFER,V),u[n.DRAW_FRAMEBUFFER]=V,u[n.READ_FRAMEBUFFER]=V,!0):u[k]===V?!1:(n.bindFramebuffer(k,V),u[k]=V,!0)}function W(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),u[k]||null}function H(k,V){let z=g,j=!1;if(k){z=d.get(V),z===void 0&&(z=[],d.set(V,z));let Et=k.textures;if(z.length!==Et.length||z[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,qt=Et.length;kt<qt;kt++)z[kt]=n.COLOR_ATTACHMENT0+kt;z.length=Et.length,j=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,j=!0);j&&n.drawBuffers(z)}function ht(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let At={[Ii]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[lf]:n.FUNC_REVERSE_SUBTRACT};At[hf]=n.MIN,At[uf]=n.MAX;let Ot={[ir]:n.ZERO,[ps]:n.ONE,[ff]:n.SRC_COLOR,[wh]:n.SRC_ALPHA,[vf]:n.SRC_ALPHA_SATURATE,[gf]:n.DST_COLOR,[pf]:n.DST_ALPHA,[df]:n.ONE_MINUS_SRC_COLOR,[ja]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[mf]:n.ONE_MINUS_DST_ALPHA,[yf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[Mf]:n.CONSTANT_ALPHA,[bf]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(k,V,z,j,Et,kt,qt,It,Kt,zt){if(k===yr){m===!0&&(P(n.BLEND),m=!1);return}if(m===!1&&(K(n.BLEND),m=!0),k!==nr){if(k!==p||zt!==E){if((y!==Ii||w!==Ii)&&(n.blendEquation(n.FUNC_ADD),y=Ii,w=Ii),zt)switch(k){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ka:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Re("WebGLState: Invalid blending: ",k);break}else switch(k){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ka:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:Re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:Re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Re("WebGLState: Invalid blending: ",k);break}_=null,M=null,b=null,v=null,S.set(0,0,0),I=0,p=k,E=zt}return}Et=Et||V,kt=kt||z,qt=qt||j,(V!==y||Et!==w)&&(n.blendEquationSeparate(At[V],At[Et]),y=V,w=Et),(z!==_||j!==M||kt!==b||qt!==v)&&(n.blendFuncSeparate(Ot[z],Ot[j],Ot[kt],Ot[qt]),_=z,M=j,b=kt,v=qt),(It.equals(S)===!1||Kt!==I)&&(n.blendColor(It.r,It.g,It.b,Kt),S.copy(It),I=Kt),p=k,E=!1}function Wt(k,V){k.side===nn?P(n.CULL_FACE):K(n.CULL_FACE);let z=k.side===yi;V&&(z=!z),ce(z),k.blending===er&&k.transparent===!1?Zt(yr):Zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let j=k.stencilWrite;o.setTest(j),j&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):P(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(k){F!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),F=k)}function mt(k){k!==rf?(K(n.CULL_FACE),k!==B&&(k===_h?n.cullFace(n.BACK):k===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):P(n.CULL_FACE),B=k}function at(k){k!==G&&(N&&n.lineWidth(k),G=k)}function Gt(k,V,z){k?(K(n.POLYGON_OFFSET_FILL),(X!==V||Y!==z)&&(X=V,Y=z,a.getReversed()&&(V=-V,z=-z),n.polygonOffset(V,z))):P(n.POLYGON_OFFSET_FILL)}function dt(k){k?K(n.SCISSOR_TEST):P(n.SCISSOR_TEST)}function wt(k){k===void 0&&(k=n.TEXTURE0+pt-1),U!==k&&(n.activeTexture(k),U=k)}function C(k,V,z){z===void 0&&(U===null?z=n.TEXTURE0+pt-1:z=U);let j=ot[z];j===void 0&&(j={type:void 0,texture:void 0},ot[z]=j),(j.type!==k||j.texture!==V)&&(U!==z&&(n.activeTexture(z),U=z),n.bindTexture(k,V||xt[k]),j.type=k,j.texture=V)}function ft(){let k=ot[U];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function ie(){try{n.compressedTexImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function St(){try{n.texSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function le(){try{n.texSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function R(){try{n.texStorage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function T(){try{n.texStorage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Q(){try{n.texImage2D(...arguments)}catch(k){Re("WebGLState:",k)}}function Ft(){try{n.texImage3D(...arguments)}catch(k){Re("WebGLState:",k)}}function Lt(k){return h[k]!==void 0?h[k]:n.getParameter(k)}function Yt(k,V){h[k]!==V&&(n.pixelStorei(k,V),h[k]=V)}function te(k){D.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),D.copy(k))}function Ct(k){lt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function O(k,V){let z=l.get(V);z===void 0&&(z=new WeakMap,l.set(V,z));let j=z.get(k);j===void 0&&(j=n.getUniformBlockIndex(V,k.name),n.uniformBlockBinding(V,j,j),z.set(k,j))}function ct(k,V,z){let Et=l.get(V).get(k);c[Et]!==z&&(n.bindBufferBase(n.UNIFORM_BUFFER,Et,z),c[Et]=z)}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},U=null,ot={},u={},c={},d=new WeakMap,g=[],x=null,m=!1,p=null,y=null,_=null,M=null,w=null,b=null,v=null,S=new Jt(0,0,0),I=0,E=!1,F=null,B=null,G=null,X=null,Y=null,D.set(0,0,n.canvas.width,n.canvas.height),lt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:P,bindFramebuffer:rt,getBoundFramebuffer:W,drawBuffers:H,useProgram:ht,setBlending:Zt,setMaterial:Wt,setFlipSided:ce,setCullFace:mt,setLineWidth:at,setPolygonOffset:Gt,setScissorTest:dt,activeTexture:wt,bindTexture:C,unbindTexture:ft,compressedTexImage2D:Pt,compressedTexImage3D:ie,texImage2D:Q,texImage3D:Ft,pixelStorei:Yt,getParameter:Lt,updateUBOMapping:O,uniformBlockBinding:ct,texStorage2D:R,texStorage3D:T,texSubImage2D:St,texSubImage3D:le,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Ut,scissor:te,viewport:Ct,reset:bt}}function O2(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,f=new WeakMap,h=new Set,u,d=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,T){return m?new OffscreenCanvas(R,T):ka("canvas")}function y(R,T,Q){let Ft=1,Lt=Ut(R);if((Lt.width>Q||Lt.height>Q)&&(Ft=Q/Math.max(Lt.width,Lt.height)),Ft<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Yt=Math.floor(Ft*Lt.width),te=Math.floor(Ft*Lt.height);u===void 0&&(u=p(Yt,te));let Ct=T?p(Yt,te):u;return Ct.width=Yt,Ct.height=te,Ct.getContext("2d").drawImage(R,0,0,Yt,te),Ie("WebGLRenderer: Texture has been resized from ("+Lt.width+"x"+Lt.height+") to ("+Yt+"x"+te+")."),Ct}else return"data"in R&&Ie("WebGLRenderer: Image in DataTexture is too big ("+Lt.width+"x"+Lt.height+")."),R;return R}function _(R){return R.type===Pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,T,Q,Ft,Lt,Yt=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let te;Ft&&(te=t.get("EXT_texture_norm16"),te||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=T;if(T===n.RED&&(Q===n.FLOAT&&(Ct=n.R32F),Q===n.HALF_FLOAT&&(Ct=n.R16F),Q===n.UNSIGNED_BYTE&&(Ct=n.R8),Q===n.UNSIGNED_SHORT&&te&&(Ct=te.R16_EXT),Q===n.SHORT&&te&&(Ct=te.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(Ct=n.R8UI),Q===n.UNSIGNED_SHORT&&(Ct=n.R16UI),Q===n.UNSIGNED_INT&&(Ct=n.R32UI),Q===n.BYTE&&(Ct=n.R8I),Q===n.SHORT&&(Ct=n.R16I),Q===n.INT&&(Ct=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(Ct=n.RG32F),Q===n.HALF_FLOAT&&(Ct=n.RG16F),Q===n.UNSIGNED_BYTE&&(Ct=n.RG8),Q===n.UNSIGNED_SHORT&&te&&(Ct=te.RG16_EXT),Q===n.SHORT&&te&&(Ct=te.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(Ct=n.RG8UI),Q===n.UNSIGNED_SHORT&&(Ct=n.RG16UI),Q===n.UNSIGNED_INT&&(Ct=n.RG32UI),Q===n.BYTE&&(Ct=n.RG8I),Q===n.SHORT&&(Ct=n.RG16I),Q===n.INT&&(Ct=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(Ct=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(Ct=n.RGB16UI),Q===n.UNSIGNED_INT&&(Ct=n.RGB32UI),Q===n.BYTE&&(Ct=n.RGB8I),Q===n.SHORT&&(Ct=n.RGB16I),Q===n.INT&&(Ct=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(Ct=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(Ct=n.RGBA16UI),Q===n.UNSIGNED_INT&&(Ct=n.RGBA32UI),Q===n.BYTE&&(Ct=n.RGBA8I),Q===n.SHORT&&(Ct=n.RGBA16I),Q===n.INT&&(Ct=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&te&&(Ct=te.RGB16_EXT),Q===n.SHORT&&te&&(Ct=te.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(Ct=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=n.R11F_G11F_B10F)),T===n.RGBA){let O=Yt?Da:Ye.getTransfer(Lt);Q===n.FLOAT&&(Ct=n.RGBA32F),Q===n.HALF_FLOAT&&(Ct=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(Ct=O===on?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&te&&(Ct=te.RGBA16_EXT),Q===n.SHORT&&te&&(Ct=te.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(Ct=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(Ct=n.RGB5_A1)}return(Ct===n.R16F||Ct===n.R32F||Ct===n.RG16F||Ct===n.RG32F||Ct===n.RGBA16F||Ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function v(R,T){let Q;return R?T===null||T===Ji||T===_r?Q=n.DEPTH24_STENCIL8:T===Pi?Q=n.DEPTH32F_STENCIL8:T===ca&&(Q=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===_r?Q=n.DEPTH_COMPONENT24:T===Pi?Q=n.DEPTH_COMPONENT32F:T===ca&&(Q=n.DEPTH_COMPONENT16),Q}function S(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function I(R){let T=new WeakRef(R);i.get(R).__ref=T,g.add(T),x.register(R,T,T)}function E(R){let T=i.get(R).__ref;T!==void 0&&(g.delete(T),x.unregister(T))}function F(R){G(R.target)}function B(R){X(R.target)}function G(R){R.removeEventListener("dispose",F),E(R),pt(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&h.delete(R)}function X(R){R.removeEventListener("dispose",B),E(R),it(R)}function Y(){for(let R of g){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?X(T):G(T))}g.clear(),h.clear()}function pt(R){let T=i.get(R);if(T.__webglInit===void 0)return;let Q=R.source,Ft=d.get(Q);if(Ft){let Lt=Ft[T.__cacheKey];Lt.usedTimes--,Lt.usedTimes===0&&N(R),Object.keys(Ft).length===0&&d.delete(Q)}i.remove(R)}function N(R){let T=i.get(R);n.deleteTexture(T.__webglTexture);let Q=R.source,Ft=d.get(Q);delete Ft[T.__cacheKey],a.memory.textures--}function it(R){let T=i.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=R.depthTexture;if(Q&&Q.renderTarget===R&&G(Q),R.isWebGLCubeRenderTarget)for(let Lt=0;Lt<6;Lt++){if(Array.isArray(T.__webglFramebuffer[Lt]))for(let Yt=0;Yt<T.__webglFramebuffer[Lt].length;Yt++)n.deleteFramebuffer(T.__webglFramebuffer[Lt][Yt]);else n.deleteFramebuffer(T.__webglFramebuffer[Lt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Lt])}else{if(Array.isArray(T.__webglFramebuffer))for(let Lt=0;Lt<T.__webglFramebuffer.length;Lt++)n.deleteFramebuffer(T.__webglFramebuffer[Lt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Lt=0;Lt<T.__webglColorRenderbuffer.length;Lt++)T.__webglColorRenderbuffer[Lt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Lt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Ft=R.textures;for(let Lt=0,Yt=Ft.length;Lt<Yt;Lt++){let te=i.get(Ft[Lt]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),a.memory.textures--),i.remove(Ft[Lt])}i.remove(R)}let L=0;function U(){L=0}function ot(){return L}function Z(R){L=R}function ut(){let R=L;return R>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function lt(R,T){let Q=i.get(R);if(R.isVideoTexture&&le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Q.__version!==R.version){let Ft=R.image;if(Ft===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Ft.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(Q,R,T);return}}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function tt(R,T){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){Zt(Q,R,T);return}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function xt(R,T){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){Zt(Q,R,T);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function K(R,T){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){Wt(Q,R,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let P={[os]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},rt={[Pn]:n.NEAREST,[Ic]:n.NEAREST_MIPMAP_NEAREST,[Ph]:n.NEAREST_MIPMAP_LINEAR,[vn]:n.LINEAR,[Tf]:n.LINEAR_MIPMAP_NEAREST,[Fn]:n.LINEAR_MIPMAP_LINEAR},W={[Rf]:n.NEVER,[Bh]:n.ALWAYS,[If]:n.LESS,[Oh]:n.LEQUAL,[Pf]:n.EQUAL,[zh]:n.GEQUAL,[Lf]:n.GREATER,[Df]:n.NOTEQUAL};function H(R,T){let Q=T.magFilter,Ft=T.minFilter;if(T.type===Pi&&T.format!==cs&&T.format!==gs&&t.has("OES_texture_float_linear")===!1&&((Q!==Pn||Ft!==Pn&&Ft!==Ic)&&as("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Pn,Ft=Ft!==Pn&&Ft!==vn&&T.mipmaps.length>0?Ic:Pn),n.texParameteri(R,n.TEXTURE_WRAP_S,P[T.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,P[T.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,P[T.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,rt[Q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,rt[Ft]),T.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,W[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==Ph&&T.minFilter!==Fn||T.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,Lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ht(R,T){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",F),I(T));let Ft=T.source,Lt=d.get(Ft);Lt===void 0&&(Lt={},d.set(Ft,Lt));let Yt=D(T);if(Yt!==R.__cacheKey){Lt[Yt]===void 0&&(Lt[Yt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),Lt[Yt].usedTimes++;let te=Lt[R.__cacheKey];te!==void 0&&(Lt[R.__cacheKey].usedTimes--,te.usedTimes===0&&N(T)),R.__cacheKey=Yt,R.__webglTexture=Lt[Yt].texture}return Q}function At(R,T,Q){return Math.floor(Math.floor(R/Q)/T)}function Ot(R,T,Q,Ft){let Yt=R.updateRanges;if(Yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,Ft,T.data);else{Yt.sort((bt,k)=>bt.start-k.start);let te=0;for(let bt=1;bt<Yt.length;bt++){let k=Yt[te],V=Yt[bt],z=k.start+k.count,j=At(V.start,T.width,4),Et=At(k.start,T.width,4);V.start<=z+1&&j===Et&&At(V.start+V.count-1,T.width,4)===j?k.count=Math.max(k.count,V.start+V.count-k.start):(++te,Yt[te]=V)}Yt.length=te+1;let Ct=e.getParameter(n.UNPACK_ROW_LENGTH),O=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let bt=0,k=Yt.length;bt<k;bt++){let V=Yt[bt],z=Math.floor(V.start/4),j=Math.ceil(V.count/4),Et=z%T.width,kt=Math.floor(z/T.width),qt=j,It=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,Et,kt,qt,It,Q,Ft,T.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,O),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Zt(R,T,Q){let Ft=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Ft=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Ft=n.TEXTURE_3D);let Lt=ht(R,T),Yt=T.source;e.bindTexture(Ft,R.__webglTexture,n.TEXTURE0+Q);let te=i.get(Yt);if(Yt.version!==te.__version||Lt===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let It=Ye.getPrimaries(Ye.workingColorSpace),Kt=T.colorSpace===ui?null:Ye.getPrimaries(T.colorSpace),zt=T.colorSpace===ui||It===Kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let O=y(T.image,!1,s.maxTextureSize);O=Xt(T,O);let ct=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),k=b(T.internalFormat,ct,bt,T.normalized,T.colorSpace,T.isVideoTexture);H(Ft,T);let V,z=T.mipmaps,j=T.isVideoTexture!==!0,Et=te.__version===void 0||Lt===!0,kt=Yt.dataReady,qt=S(T,O);if(T.isDepthTexture)k=v(T.format===gs,T.type),Et&&(j?e.texStorage2D(n.TEXTURE_2D,1,k,O.width,O.height):e.texImage2D(n.TEXTURE_2D,0,k,O.width,O.height,0,ct,bt,null));else if(T.isDataTexture)if(z.length>0){j&&Et&&e.texStorage2D(n.TEXTURE_2D,qt,k,z[0].width,z[0].height);for(let It=0,Kt=z.length;It<Kt;It++)V=z[It],j?kt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,V.width,V.height,ct,bt,V.data):e.texImage2D(n.TEXTURE_2D,It,k,V.width,V.height,0,ct,bt,V.data);T.generateMipmaps=!1}else j?(Et&&e.texStorage2D(n.TEXTURE_2D,qt,k,O.width,O.height),kt&&Ot(T,O,ct,bt)):e.texImage2D(n.TEXTURE_2D,0,k,O.width,O.height,0,ct,bt,O.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){j&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,k,z[0].width,z[0].height,O.depth);for(let It=0,Kt=z.length;It<Kt;It++)if(V=z[It],T.format!==ni)if(ct!==null)if(j){if(kt)if(T.layerUpdates.size>0){let zt=Yh(V.width,V.height,T.format,T.type);for(let Dt of T.layerUpdates){let me=V.data.subarray(Dt*zt/V.data.BYTES_PER_ELEMENT,(Dt+1)*zt/V.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,Dt,V.width,V.height,1,ct,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,V.width,V.height,O.depth,ct,V.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,It,k,V.width,V.height,O.depth,0,V.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,It,0,0,0,V.width,V.height,O.depth,ct,bt,V.data):e.texImage3D(n.TEXTURE_2D_ARRAY,It,k,V.width,V.height,O.depth,0,ct,bt,V.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{j&&Et&&e.texStorage2D(n.TEXTURE_2D,qt,k,z[0].width,z[0].height);for(let It=0,Kt=z.length;It<Kt;It++)V=z[It],T.format!==ni?ct!==null?j?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,It,0,0,V.width,V.height,ct,V.data):e.compressedTexImage2D(n.TEXTURE_2D,It,k,V.width,V.height,0,V.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?kt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,V.width,V.height,ct,bt,V.data):e.texImage2D(n.TEXTURE_2D,It,k,V.width,V.height,0,ct,bt,V.data)}else if(T.isDataArrayTexture)if(j){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,qt,k,O.width,O.height,O.depth),kt)if(T.layerUpdates.size>0){let It=Yh(O.width,O.height,T.format,T.type);for(let Kt of T.layerUpdates){let zt=O.data.subarray(Kt*It/O.data.BYTES_PER_ELEMENT,(Kt+1)*It/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Kt,O.width,O.height,1,ct,bt,zt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ct,bt,O.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,O.width,O.height,O.depth,0,ct,bt,O.data);else if(T.isData3DTexture)j?(Et&&e.texStorage3D(n.TEXTURE_3D,qt,k,O.width,O.height,O.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ct,bt,O.data)):e.texImage3D(n.TEXTURE_3D,0,k,O.width,O.height,O.depth,0,ct,bt,O.data);else if(T.isFramebufferTexture){if(Et)if(j)e.texStorage2D(n.TEXTURE_2D,qt,k,O.width,O.height);else{let It=O.width,Kt=O.height;for(let zt=0;zt<qt;zt++)e.texImage2D(n.TEXTURE_2D,zt,k,It,Kt,0,ct,bt,null),It>>=1,Kt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let It=n.canvas;if(It.getAttribute("content")!=="drawable"&&It.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==It){It.appendChild(O),h.add(T),It.onpaint=me=>{let Ue=me.changedElements;for(let Vt of h)Ue.includes(Vt.image)&&(Vt.needsUpdate=!0)},It.requestPaint();return}let Kt;try{Kt=It.getElementImageDefaultSize(O)}catch(me){if(me.name!=="InvalidStateError")throw me;It.requestPaint();return}let zt=Math.ceil(Kt.width),Dt=Math.ceil(Kt.height);if(zt===0||Dt===0)return;(Et||R.__width!==zt||R.__height!==Dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,zt,Dt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=zt,R.__height=Dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,O,{width:zt,height:Dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(z.length>0){if(j&&Et){let It=Ut(z[0]);e.texStorage2D(n.TEXTURE_2D,qt,k,It.width,It.height)}for(let It=0,Kt=z.length;It<Kt;It++)V=z[It],j?kt&&e.texSubImage2D(n.TEXTURE_2D,It,0,0,ct,bt,V):e.texImage2D(n.TEXTURE_2D,It,k,ct,bt,V);T.generateMipmaps=!1}else if(j){if(Et){let It=Ut(O);e.texStorage2D(n.TEXTURE_2D,qt,k,It.width,It.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,bt,O)}else e.texImage2D(n.TEXTURE_2D,0,k,ct,bt,O);_(T)&&T.mipmapsAutoUpdate===!0&&M(Ft),te.__version=Yt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function Wt(R,T,Q){if(T.image.length!==6)return;let Ft=ht(R,T),Lt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);let Yt=i.get(Lt);if(Lt.version!==Yt.__version||Ft===!0){e.activeTexture(n.TEXTURE0+Q);let te=Ye.getPrimaries(Ye.workingColorSpace),Ct=T.colorSpace===ui?null:Ye.getPrimaries(T.colorSpace),O=T.colorSpace===ui||te===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ct=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,k=[];for(let Dt=0;Dt<6;Dt++)!ct&&!bt?k[Dt]=y(T.image[Dt],!0,s.maxCubemapSize):k[Dt]=bt?T.image[Dt].image:T.image[Dt],k[Dt]=Xt(T,k[Dt]);let V=k[0],z=r.convert(T.format,T.colorSpace),j=r.convert(T.type),Et=b(T.internalFormat,z,j,T.normalized,T.colorSpace),kt=T.isVideoTexture!==!0,qt=Yt.__version===void 0||Ft===!0,It=Lt.dataReady,Kt=S(T,V);H(n.TEXTURE_CUBE_MAP,T);let zt;if(T.isDepthTexture){if(Et=v(T.format===gs,T.type),qt)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Et,V.width,V.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,V.width,V.height,0,z,j,null)}else if(ct){kt&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Et,V.width,V.height);for(let Dt=0;Dt<6;Dt++){zt=k[Dt].mipmaps;for(let me=0;me<zt.length;me++){let Ue=zt[me];T.format!==ni?z!==null?kt?It&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,Ue.width,Ue.height,z,Ue.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Et,Ue.width,Ue.height,0,Ue.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,0,0,Ue.width,Ue.height,z,j,Ue.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me,Et,Ue.width,Ue.height,0,z,j,Ue.data)}}}else{if(zt=T.mipmaps,kt&&qt){zt.length>0&&Kt++;let Dt=Ut(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,Et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(bt){kt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,k[Dt].width,k[Dt].height,z,j,k[Dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,k[Dt].width,k[Dt].height,0,z,j,k[Dt].data);for(let me=0;me<zt.length;me++){let Vt=zt[me].image[Dt].image;kt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,Vt.width,Vt.height,z,j,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Et,Vt.width,Vt.height,0,z,j,Vt.data)}}else{kt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,z,j,k[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,z,j,k[Dt]);for(let me=0;me<zt.length;me++){let Ue=zt[me];kt?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,0,0,z,j,Ue.image[Dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,me+1,Et,z,j,Ue.image[Dt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),Yt.__version=Lt.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ce(R,T,Q,Ft,Lt,Yt){let te=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),O=b(Q.internalFormat,te,Ct,Q.normalized,Q.colorSpace),ct=i.get(T),bt=i.get(Q);if(bt.__renderTarget=T,!ct.__hasExternalTextures){let k=Math.max(1,T.width>>Yt),V=Math.max(1,T.height>>Yt);Lt===n.TEXTURE_3D||Lt===n.TEXTURE_2D_ARRAY?e.texImage3D(Lt,Yt,O,k,V,T.depth,0,te,Ct,null):e.texImage2D(Lt,Yt,O,k,V,0,te,Ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ft,Lt,bt.__webglTexture,0,ie(T)):(Lt===n.TEXTURE_2D||Lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ft,Lt,bt.__webglTexture,Yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(R,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),T.depthBuffer){let Ft=T.depthTexture,Lt=Ft&&Ft.isDepthTexture?Ft.type:null,Yt=v(T.stencilBuffer,Lt),te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(T),Yt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(T),Yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Yt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,R)}else{let Ft=T.textures;for(let Lt=0;Lt<Ft.length;Lt++){let Yt=Ft[Lt],te=r.convert(Yt.format,Yt.colorSpace),Ct=r.convert(Yt.type),O=b(Yt.internalFormat,te,Ct,Yt.normalized,Yt.colorSpace);St(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ie(T),O,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ie(T),O,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,O,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function at(R,T,Q){let Ft=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Lt=i.get(T.depthTexture);Lt.__renderTarget=T;let Yt=Ft?T.depthTexture.image[0]:T.depthTexture.image;(!Lt.__webglTexture||Yt.width!==T.width||Yt.height!==T.height)&&(Yt.width=T.width,Yt.height=T.height,T.depthTexture.needsUpdate=!0),Ft?K(T.depthTexture,0):lt(T.depthTexture,0);let te=Lt.__webglTexture,Ct=ie(T),O=Ft?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ct=T.depthTexture.format===gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,O,te,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,ct,O,te,0);else if(T.depthTexture.format===gs)St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,O,te,0,Ct):n.framebufferTexture2D(n.FRAMEBUFFER,ct,O,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(R){let T=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let Ft=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Ft){let Lt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Ft.removeEventListener("dispose",Lt)};Ft.addEventListener("dispose",Lt),T.__depthDisposeCallback=Lt}T.__boundDepthTexture=Ft}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let Ft=0;Ft<6;Ft++)at(T.__webglFramebuffer[Ft],R,Ft);else R.texture.mipmaps.length>0?at(T.__webglFramebuffer[0],R,0):at(T.__webglFramebuffer,R,0);else if(Q){T.__webglDepthbuffer=[];for(let Ft=0;Ft<6;Ft++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Ft]),T.__webglDepthbuffer[Ft]===void 0)T.__webglDepthbuffer[Ft]=n.createRenderbuffer(),mt(T.__webglDepthbuffer[Ft],R,!1);else{let Lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=T.__webglDepthbuffer[Ft];n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,Yt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),mt(T.__webglDepthbuffer,R,!1);else{let Lt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,Yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function dt(R,T,Q){let Ft=i.get(R);T!==void 0&&ce(Ft.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Gt(R)}function wt(R){let T=R.texture,Q=i.get(R),Ft=i.get(T);R.addEventListener("dispose",B),I(R);let Lt=R.textures,Yt=R.isWebGLCubeRenderTarget===!0,te=Lt.length>1;if(te||(Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture()),Ft.__version=T.version,a.memory.textures++),Yt){Q.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps.length>0){Q.__webglFramebuffer[Ct]=[];for(let O=0;O<T.mipmaps.length;O++)Q.__webglFramebuffer[Ct][O]=n.createFramebuffer()}else Q.__webglFramebuffer[Ct]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)Q.__webglFramebuffer[Ct]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(te)for(let Ct=0,O=Lt.length;Ct<O;Ct++){let ct=i.get(Lt[Ct]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&St(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Lt.length;Ct++){let O=Lt[Ct];Q.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ct]);let ct=r.convert(O.format,O.colorSpace),bt=r.convert(O.type),k=b(O.internalFormat,ct,bt,O.normalized,O.colorSpace,R.isXRRenderTarget===!0),V=ie(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,V,k,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Yt){e.bindTexture(n.TEXTURE_CUBE_MAP,Ft.__webglTexture),H(n.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)ce(Q.__webglFramebuffer[Ct][O],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,O);else ce(Q.__webglFramebuffer[Ct],R,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);_(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(te){for(let Ct=0,O=Lt.length;Ct<O;Ct++){let ct=Lt[Ct],bt=i.get(ct),k=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(k=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,bt.__webglTexture),H(k,ct),ce(Q.__webglFramebuffer,R,ct,n.COLOR_ATTACHMENT0+Ct,k,0),_(ct)&&M(k)}e.unbindTexture()}else{let Ct=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Ct=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,Ft.__webglTexture),H(Ct,T),T.mipmaps.length>0)for(let O=0;O<T.mipmaps.length;O++)ce(Q.__webglFramebuffer[O],R,T,n.COLOR_ATTACHMENT0,Ct,O);else ce(Q.__webglFramebuffer,R,T,n.COLOR_ATTACHMENT0,Ct,0);_(T)?M(Ct):T.mipmaps.length>0&&n.texParameteri(Ct,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Gt(R)}function C(R){let T=R.textures;for(let Q=0,Ft=T.length;Q<Ft;Q++){let Lt=T[Q];if(_(Lt)&&Lt.mipmapsAutoUpdate===!0){let Yt=w(R),te=i.get(Lt).__webglTexture;e.bindTexture(Yt,te),M(Yt),e.unbindTexture()}}}let ft=[];function Pt(R){if(R.samples>0){if(St(R)===!1){let T=R.textures,Q=R.width,Ft=R.height,Lt=n.COLOR_BUFFER_BIT,Yt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=i.get(R),Ct=T.length>1;if(Ct)for(let ct=0;ct<T.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ct=0;ct<T.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Lt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Lt|=n.STENCIL_BUFFER_BIT)),Ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,te.__webglColorRenderbuffer[ct]);let bt=i.get(T[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,bt,0)}n.blitFramebuffer(0,0,Q,Ft,0,0,Q,Ft,Lt,n.NEAREST),c===!0&&(ft.length=0,ft.push(n.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ft.push(Yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let ct=0;ct<T.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,te.__webglColorRenderbuffer[ct]);let bt=i.get(T[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let T=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ie(R){return Math.min(s.maxSamples,R.samples)}function St(R){let T=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(R){let T=a.render.frame;f.get(R)!==T&&(f.set(R,T),R.update())}function Xt(R,T){let Q=R.colorSpace,Ft=R.format,Lt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==La&&Q!==ui&&(Ye.getTransfer(Q)===on?(Ft!==ni||Lt!==bi)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Re("WebGLTextures: Unsupported texture color space:",Q)),T}function Ut(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ut,this.resetTextureUnits=U,this.getTextureUnits=ot,this.setTextureUnits=Z,this.setTexture2D=lt,this.setTexture2DArray=tt,this.setTexture3D=xt,this.setTextureCube=K,this.rebindTextures=dt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=St,this.dispose=Y}function z2(n,t){function e(i,s=ui){let r,a=Ye.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===Lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===ca)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===ri)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Fh)return n.RGB;if(i===ni)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===gs)return n.DEPTH_STENCIL;if(i===la)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===rr)return n.RG;if(i===Uc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Qa||i===to||i===eo||i===no)if(a===on)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fc||i===Oc||i===zc||i===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gc||i===Vc||i===Hc||i===Wc||i===Xc||i===io||i===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Gc||i===Vc)return a===on?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wc)return r.COMPRESSED_R11_EAC;if(i===Xc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===io)return r.COMPRESSED_RG11_EAC;if(i===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Yc||i===Kc||i===jc||i===Zc||i===$c||i===Jc||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===on?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===cl||i===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return a===on?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===so||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var B2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G2=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ei({vertexShader:B2,fragmentShader:G2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new Ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends ls{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,p={},y=e.getContextAttributes(),_=null,M=null,w=[],b=[],v=new De,S=null,I=null,E=new In;E.viewport=new cn;let F=new In;F.viewport=new cn;let B=[E,F],G=new Cc,X=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let lt=w[D];return lt===void 0&&(lt=new na,w[D]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(D){let lt=w[D];return lt===void 0&&(lt=new na,w[D]=lt),lt.getGripSpace()},this.getHand=function(D){let lt=w[D];return lt===void 0&&(lt=new na,w[D]=lt),lt.getHandSpace()};function pt(D){let lt=b.indexOf(D.inputSource);if(lt===-1)return;let tt=w[lt];tt!==void 0&&(tt.update(D.inputSource,D.frame,l||a),tt.dispatchEvent({type:D.type,data:D.inputSource}))}function N(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",it);for(let D=0;D<w.length;D++){let lt=b[D];lt!==null&&(b[D]=null,w[D].disconnect(lt))}X=null,Y=null,m.reset();for(let D in p)delete p[D];if(t.setRenderTarget(_),d=null,u=null,h=null,s=null,M=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let D=I.camera;D.fov=I.fov,D.zoom=I.zoom,D.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",N),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,xt=null,K=null;y.depth&&(K=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?gs:cs,xt=y.stencil?_r:Ji);let P={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(P),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new xi(u.textureWidth,u.textureHeight,{format:ni,type:bi,depthTexture:new Ls(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new xi(d.framebufferWidth,d.framebufferHeight,{format:ni,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(D){for(let lt=0;lt<D.removed.length;lt++){let tt=D.removed[lt],xt=b.indexOf(tt);xt>=0&&(b[xt]=null,w[xt].disconnect(tt))}for(let lt=0;lt<D.added.length;lt++){let tt=D.added[lt],xt=b.indexOf(tt);if(xt===-1){for(let P=0;P<w.length;P++)if(P>=b.length){b.push(tt),xt=P;break}else if(b[P]===null){b[P]=tt,xt=P;break}if(xt===-1)break}let K=w[xt];K&&K.connect(tt)}}function L(D,lt){lt===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(lt.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let lt=D.near,tt=D.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(tt=m.depthFar)),G.near=F.near=E.near=lt,G.far=F.far=E.far=tt,(X!==G.near||Y!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),X=G.near,Y=G.far),G.layers.mask=D.layers.mask|6,E.layers.mask=G.layers.mask&-5,F.layers.mask=G.layers.mask&-3;let xt=D.parent,K=G.cameras;L(G,xt);for(let P=0;P<K.length;P++)L(K[P],xt);G.projectionMatrix.copy(E.projectionMatrix),G.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&D.isPerspectiveCamera&&(I={camera:D,fov:D.fov,zoom:D.zoom}),U(D,G,xt)};function U(D,lt,tt){tt===null?D.matrix.copy(lt.matrixWorld):(D.matrix.copy(tt.matrixWorld),D.matrix.invert(),D.matrix.multiply(lt.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(lt.projectionMatrix),D.projectionMatrixInverse.copy(lt.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=hc*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(D){c=D,u!==null&&(u.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(D){return p[D]};let ot=null;function Z(D,lt){if(f=lt.getViewerPose(l||a),g=lt,f!==null){let tt=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let xt=!1;tt.length!==G.cameras.length&&(G.cameras.length=0,xt=!0);for(let W=0;W<tt.length;W++){let H=tt[W],ht=null;if(d!==null)ht=d.getViewport(H);else{let Ot=h.getViewSubImage(u,H);ht=Ot.viewport,W===0&&(t.setRenderTargetTextures(M,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(M))}let At=B[W];At===void 0&&(At=new In,At.layers.enable(W),At.viewport=new cn,B[W]=At),At.matrix.fromArray(H.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(H.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(ht.x,ht.y,ht.width,ht.height),W===0&&(G.matrix.copy(At.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),xt===!0&&G.cameras.push(At)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let W=h.getDepthInformation(tt[0]);W&&W.isValid&&W.texture&&m.init(W,s.renderState)}if(K&&K.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let W=0;W<tt.length;W++){let H=tt[W].camera;if(H){let ht=p[H];ht||(ht=new Ga,p[H]=ht);let At=h.getCameraImage(H);ht.sourceTexture=At}}}}for(let tt=0;tt<w.length;tt++){let xt=b[tt],K=w[tt];xt!==null&&K!==void 0&&K.update(xt,lt,l||a)}ot&&ot(D,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),g=null}let ut=new hd;ut.setAnimationLoop(Z),this.setAnimationLoop=function(D){ot=D},this.dispose=function(){}}},V2=new Ne,_d=new Pe;_d.set(-1,0,0,0,1,0,0,0,1);function H2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),f(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,M=y.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(V2.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W2(n,t,e,i){let s={},r={};function a(y,_){let M=_.program;i.uniformBlockBinding(y,M,s[y.id])}function o(y,_){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function c(y){let _=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function l(y){let _=s[y.id],M=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let I=0,E=S.length;I<E;I++)f(S[I],b,I,w);else f(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,_,M,w){if(u(y,_,M,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let E=v[I],F=x(E,!0);h(E,y.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function h(y,_,M){typeof y=="number"||typeof y=="boolean"?_[M]=y:y.isMatrix3?(_[M]=y.elements[0],_[M+1]=y.elements[1],_[M+2]=y.elements[2],_[M+3]=0,_[M+4]=y.elements[3],_[M+5]=y.elements[4],_[M+6]=y.elements[5],_[M+7]=0,_[M+8]=y.elements[6],_[M+9]=y.elements[7],_[M+10]=y.elements[8],_[M+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-M),M):y.toArray(_,M)}function u(y,_,M,w){let b=y.value,v=_+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],I=!1;for(let E=0;E<b.length;E++)d(b[E],S,E)===!0&&(I=!0);return I}return d(b,w,v)}function d(y,_,M){if(_[M]===void 0)return typeof y=="number"||typeof y=="boolean"?_[M]=y:ArrayBuffer.isView(y)?_[M]=y.slice():_[M]=y.clone(),!0;{let w=_[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let _=y.uniforms,M=0,w=16;for(let v=0,S=_.length;v<S;v++){let I=Array.isArray(_[v])?_[v]:[_[v]];for(let E=0,F=I.length;E<F;E++){let B=I[E],G=Array.isArray(B.value)?B.value:[B.value],X=Array.isArray(_[v])||Array.isArray(B.value),Y=M;for(let N=0,it=G.length;N<it;N++){let L=G[N],U=x(L,X),ot=M%w,Z=ot%U.boundary,ut=ot+Z;M+=Z,ut!==0&&w-ut<U.storage&&(M+=w-ut),N===0&&(Y=M),M+=U.storage}let pt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new pt((M-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let b=M%w;return b>0&&(M+=w-b),y.__size=M,y.__cache={},this}function x(y,_){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let _=y.target;_.removeEventListener("dispose",m),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var X2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xs=null;function q2(){return xs===null&&(xs=new $i(X2,16,16,rr,ri),xs.name="DFG_LUT",xs.minFilter=vn,xs.magFilter=vn,xs.wrapS=rs,xs.wrapT=rs,xs.generateMipmaps=!1,xs.needsUpdate=!0),xs}var _l=class{constructor(t={}){let{canvas:e=Uf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=bi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=d,m=new Set([Nc,Uc,kc]),p=new Set([bi,Ji,ca,_r,Lc,Dc]),y=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,B=null,G=null,X=null,Y=null;this._outputColorSpace=Qn;let pt=0,N=0,it=null,L=-1,U=null,ot=new cn,Z=new cn,ut=null,D=new Jt(0),lt=0,tt=e.width,xt=e.height,K=1,P=null,rt=null,W=new cn(0,0,tt,xt),H=new cn(0,0,tt,xt),ht=!1,At=new fs,Ot=new pc,Zt=!1,Wt=!1,ce=new Ne,mt=new et,at=new cn,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function wt(){return it===null?K:1}let C=i;function ft(A,J){return e.getContext(A,J)}let Pt,ie,St,le,Xt,Ut,R,T,Q,Ft,Lt,Yt,te,Ct,O,ct,bt,k,V,z,j,Et,kt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),C===null){let J="webgl2";if(C=ft(J,A),C===null)throw ft(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qt()}catch(A){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Re("WebGLRenderer: "+A.message),A}function qt(){Pt=new ig(C),Pt.init(),j=new z2(C,Pt),ie=new q1(C,Pt,t,j),St=new F2(C,Pt),ie.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),G=C.createFramebuffer(),X=C.createFramebuffer(),Y=C.createFramebuffer(),le=new ag(C),Xt=new w2,Ut=new O2(C,Pt,St,Xt,ie,j,le),R=new ng(E),T=new r0(C),Et=new W1(C,T),Q=new sg(C,T,le,Et),Ft=new cg(C,Q,T,Et,le),k=new og(C,ie,Ut),O=new Y1(Xt),Lt=new b2(E,R,Pt,ie,Et,O),Yt=new H2(E,Xt),te=new T2,Ct=new P2(Pt),bt=new H1(E,R,St,Ft,g,c),ct=new N2(E,Ft,ie),kt=new W2(C,le,ie,St),V=new X1(C,Pt,le),z=new rg(C,Pt,le),le.programs=Lt.programs,E.capabilities=ie,E.extensions=Pt,E.properties=Xt,E.renderLists=te,E.shadowMap=ct,E.state=St,E.info=le}x!==bi&&(I=new hg(x,e.width,e.height,o,s,r));let It=new su(E,C);this.xr=It,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let A=Pt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Pt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A===void 0||A===K||(K=A,this.setSize(tt,xt,!1))},this.getSize=function(A){return A.set(tt,xt)},this.setSize=function(A,J,Tt=!0){if(It.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=A,xt=J,e.width=Math.floor(A*K),e.height=Math.floor(J*K),Tt===!0&&(e.style.width=A+"px",e.style.height=J+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,J)},this.getDrawingBufferSize=function(A){return A.set(tt*K,xt*K).floor()},this.setDrawingBufferSize=function(A,J,Tt){tt=A,xt=J,K=Tt,e.width=Math.floor(A*Tt),e.height=Math.floor(J*Tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,J)},this.setEffects=function(A){if(x===bi){Re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let J=0;J<A.length;J++)if(A[J].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ot)},this.getViewport=function(A){return A.copy(W)},this.setViewport=function(A,J,Tt,gt){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,J,Tt,gt),St.viewport(ot.copy(W).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy(H)},this.setScissor=function(A,J,Tt,gt){A.isVector4?H.set(A.x,A.y,A.z,A.w):H.set(A,J,Tt,gt),St.scissor(Z.copy(H).multiplyScalar(wt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){St.setScissorTest(ht=A)},this.setOpaqueSort=function(A){P=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,J=!0,Tt=!0){let gt=0;if(A){let _t=!1;if(it!==null){let re=it.texture.format;_t=m.has(re)}if(_t){let re=it.texture.type,_e=p.has(re),ae=bt.getClearColor(),he=bt.getClearAlpha(),Te=ae.r,Ce=ae.g,Oe=ae.b;_e?(y[0]=Te,y[1]=Ce,y[2]=Oe,y[3]=he,C.clearBufferuiv(C.COLOR,0,y)):(_[0]=Te,_[1]=Ce,_[2]=Oe,_[3]=he,C.clearBufferiv(C.COLOR,0,_))}else gt|=C.COLOR_BUFFER_BIT}J&&(gt|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Tt&&(gt|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&C.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),I!==null&&I.dispose(),bt.dispose(),te.dispose(),Ct.dispose(),Ut.dispose(),Xt.dispose(),R.dispose(),Ft.dispose(),Q.dispose(),Et.dispose(),kt.dispose(),Lt.dispose(),It.dispose(),It.removeEventListener("sessionstart",de),It.removeEventListener("sessionend",ee),qe.stop()};function Kt(A){A.preventDefault(),Vh("WebGLRenderer: Context Lost."),F=!0}function zt(){Vh("WebGLRenderer: Context Restored."),F=!1;let A=le.autoReset,J=ct.enabled,Tt=ct.autoUpdate,gt=ct.needsUpdate,_t=ct.type;qt(),le.autoReset=A,ct.enabled=J,ct.autoUpdate=Tt,ct.needsUpdate=gt,ct.type=_t}function Dt(A){Re("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let J=A.target;J.removeEventListener("dispose",me),Ue(J)}function Ue(A){Vt(A),Xt.remove(A)}function Vt(A){let J=Xt.get(A).programs;J!==void 0&&(J.forEach(function(Tt){Lt.releaseProgram(Tt)}),(A.isShaderMaterial||A.isNodeMaterial)&&Lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,J,Tt,gt,_t,re){J===null&&(J=Gt);let _e=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,ae=Mi(A,J,Tt,gt,_t);St.setMaterial(gt,_e);let he=Tt.index,Te=1;if(gt.wireframe===!0){if(he=Q.getWireframeAttribute(Tt),he===void 0)return;Te=2}let Ce=Tt.drawRange,Oe=Tt.attributes.position,we=Ce.start*Te,ze=(Ce.start+Ce.count)*Te;re!==null&&(we=Math.max(we,re.start*Te),ze=Math.min(ze,(re.start+re.count)*Te)),he!==null?(we=Math.max(we,0),ze=Math.min(ze,he.count)):Oe!=null&&(we=Math.max(we,0),ze=Math.min(ze,Oe.count));let An=ze-we;if(An<0||An===1/0)return;Et.setup(_t,gt,ae,Tt,he);let fn,ln=V;if(he!==null&&(fn=T.get(he),ln=z,ln.setIndex(fn)),_t.isMesh)gt.wireframe===!0?(St.setLineWidth(gt.wireframeLinewidth*wt()),ln.setMode(C.LINES)):ln.setMode(C.TRIANGLES);else if(_t.isLine){let $n=gt.linewidth;$n===void 0&&($n=1),St.setLineWidth($n*wt()),_t.isLineSegments?ln.setMode(C.LINES):_t.isLineLoop?ln.setMode(C.LINE_LOOP):ln.setMode(C.LINE_STRIP)}else _t.isPoints?ln.setMode(C.POINTS):_t.isSprite&&ln.setMode(C.TRIANGLES);if(_t.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))ln.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let $n=_t._multiDrawStarts,Me=_t._multiDrawCounts,Wn=_t._multiDrawCount,Qe=he?T.get(he).bytesPerElement:1,ns=Xt.get(gt).currentProgram.getUniforms();for(let Xn=0;Xn<Wn;Xn++)ns.setValue(C,"_gl_DrawID",Xn),ln.render($n[Xn]/Qe,Me[Xn])}else if(_t.isInstancedMesh)ln.renderInstances(we,An,_t.count);else if(Tt.isInstancedBufferGeometry){let $n=Tt._maxInstanceCount!==void 0?Tt._maxInstanceCount:1/0,Me=Math.min(Tt.instanceCount,$n);ln.renderInstances(we,An,Me)}else ln.render(we,An)};function se(A,J,Tt,gt){B!==null&&A.isNodeMaterial&&B.setObject(gt,A),Zt===!0&&O.setState(A,Tt,!1),A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=yi,A.needsUpdate=!0,Tn(A,J,gt),A.side=tr,A.needsUpdate=!0,Tn(A,J,gt),A.side=nn):Tn(A,J,gt)}this.compile=function(A,J,Tt=null){Tt===null&&(Tt=A),B!==null&&B.renderStart(A,J,Tt),b=Ct.get(Tt),b.init(J),S.push(b),Tt.traverseVisible(function(_t){_t.isLight&&_t.layers.test(J.layers)&&(b.pushLight(_t),_t.castShadow&&b.pushShadow(_t))}),A!==Tt&&A.traverseVisible(function(_t){_t.isLight&&_t.layers.test(J.layers)&&(b.pushLight(_t),_t.castShadow&&b.pushShadow(_t))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Wt=this.localClippingEnabled,Zt=O.init(this.clippingPlanes,Wt),Zt===!0&&O.setGlobalState(this.clippingPlanes,J),B!==null&&ct.render(b.state.shadowsArray,Tt,J);let gt=new Set;return A.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let re=_t.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){let ae=re[_e];se(ae,Tt,J,_t),gt.add(ae)}else se(re,Tt,J,_t),gt.add(re)}),b=S.pop(),B!==null&&B.renderEnd(),gt},this.compileAsync=function(A,J,Tt=null){let gt=this.compile(A,J,Tt);return new Promise(_t=>{function re(){if(gt.forEach(function(_e){let he=Xt.get(_e).currentProgram;(he===void 0||he.isReady())&&gt.delete(_e)}),gt.size===0){_t(A);return}setTimeout(re,10)}Pt.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let ne=null;function ye(A){ne&&ne(A)}function de(){qe.stop()}function ee(){qe.start()}let qe=new hd;qe.setAnimationLoop(ye),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(A){ne=A,It.setAnimationLoop(A),A===null?qe.stop():qe.start()},It.addEventListener("sessionstart",de),It.addEventListener("sessionend",ee),this.render=function(A,J){if(J!==void 0&&J.isCamera!==!0){Re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(A,J);let Tt=It.enabled===!0&&It.isPresenting===!0,gt=I!==null&&(it===null||Tt)&&I.begin(E,it);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(It.cameraAutoUpdate===!0&&It.updateCamera(J),J=It.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,J,it),b=Ct.get(A,S.length),b.init(J),b.state.textureUnits=Ut.getTextureUnits(),S.push(b),ce.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Ot.setFromArrayCamera(J):At.setFromProjectionMatrix(ce,Ni,J.reversedDepth),Wt=this.localClippingEnabled,Zt=O.init(this.clippingPlanes,Wt),w=te.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let _e=E.xr.getDepthSensingMesh();_e!==null&&xn(_e,J,-1/0,E.sortObjects)}xn(A,J,0,E.sortObjects),w.finish(),B!==null&&B.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(P,rt),dt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,dt&&bt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&O.beginShadows();let _t=b.state.shadowsArray;if(ct.render(_t,A,J),Zt===!0&&O.endShadows(),(gt&&I.hasRenderPass())===!1){let _e=w.opaque,ae=w.transmissive;if(b.setupLights(),J.isArrayCamera){let he=J.cameras;if(ae.length>0)for(let Te=0,Ce=he.length;Te<Ce;Te++){let Oe=he[Te];Gn(_e,ae,A,Oe)}dt&&bt.render(A);for(let Te=0,Ce=he.length;Te<Ce;Te++){let Oe=he[Te];Nt(w,A,Oe,Oe.viewport)}}else ae.length>0&&Gn(_e,ae,A,J),dt&&bt.render(A),Nt(w,A,J)}it!==null&&N===0&&(Ut.updateMultisampleRenderTarget(it),Ut.updateRenderTargetMipmap(it)),gt&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,J),Et.resetDefaultState(),L=-1,U=null,S.pop(),S.length>0?(b=S[S.length-1],Ut.setTextureUnits(b.state.textureUnits),Zt===!0&&O.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,B!==null&&B.renderEnd()};function xn(A,J,Tt,gt){if(A.visible===!1)return;if(A.layers.test(J.layers)){if(A.isGroup)Tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(J);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let _e=J.isArrayCamera?Ot:At;if(!A.frustumCulled||A.intersectsFrustum(_e)){gt&&at.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ce);let ae=Ft.update(A),he=A.material;he.visible&&w.push(A,ae,he,Tt,at.z,null,J)}}else if(A.isMesh||A.isLine||A.isPoints){let _e=J.isArrayCamera?Ot:At;if(!A.frustumCulled||A.intersectsFrustum(_e)){let ae=Ft.update(A),he=A.material;if(gt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),at.copy(A.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),at.copy(ae.boundingSphere.center)),at.applyMatrix4(A.matrixWorld).applyMatrix4(ce)),Array.isArray(he)){let Te=ae.groups;for(let Ce=0,Oe=Te.length;Ce<Oe;Ce++){let we=Te[Ce],ze=he[we.materialIndex];ze&&ze.visible&&w.push(A,ae,ze,Tt,at.z,we,J)}}else he.visible&&w.push(A,ae,he,Tt,at.z,null,J)}}}let re=A.children;for(let _e=0,ae=re.length;_e<ae;_e++)xn(re[_e],J,Tt,gt)}function Nt(A,J,Tt,gt){let{opaque:_t,transmissive:re,transparent:_e}=A;b.setupLightsView(Tt),Zt===!0&&O.setGlobalState(E.clippingPlanes,Tt),gt&&St.viewport(ot.copy(gt)),_t.length>0&&Ke(_t,J,Tt),re.length>0&&Ke(re,J,Tt),_e.length>0&&Ke(_e,J,Tt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Gn(A,J,Tt,gt){if((Tt.isScene===!0?Tt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[gt.id]===void 0){let we=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[gt.id]=new xi(1,1,{generateMipmaps:!0,type:we?ri:bi,minFilter:Fn,samples:Math.max(4,ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let re=b.state.transmissionRenderTarget[gt.id],_e=gt.viewport||ot;re.setSize(_e.z*E.transmissionResolutionScale,_e.w*E.transmissionResolutionScale);let ae=E.getRenderTarget(),he=E.getActiveCubeFace(),Te=E.getActiveMipmapLevel();E.setRenderTarget(re),E.getClearColor(D),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),dt&&bt.render(Tt);let Ce=E.toneMapping;E.toneMapping=ms;let Oe=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),b.setupLightsView(gt),Zt===!0&&O.setGlobalState(E.clippingPlanes,gt),Ke(A,Tt,gt),Ut.updateMultisampleRenderTarget(re),Ut.updateRenderTargetMipmap(re),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let ze=0,An=J.length;ze<An;ze++){let fn=J[ze],{object:ln,geometry:$n,material:Me,group:Wn}=fn;if(Me.side===nn&&ln.layers.test(gt.layers)){let Qe=Me.side;Me.side=yi,Me.needsUpdate=!0,sn(ln,Tt,gt,$n,Me,Wn),Me.side=Qe,Me.needsUpdate=!0,we=!0}}we===!0&&(Ut.updateMultisampleRenderTarget(re),Ut.updateRenderTargetMipmap(re))}E.setRenderTarget(ae,he,Te),E.setClearColor(D,lt),Oe!==void 0&&(gt.viewport=Oe),E.toneMapping=Ce}function Ke(A,J,Tt){let gt=J.isScene===!0?J.overrideMaterial:null;for(let _t=0,re=A.length;_t<re;_t++){let _e=A[_t],{object:ae,geometry:he,group:Te}=_e,Ce=_e.material;Ce.allowOverride===!0&&gt!==null&&(Ce=gt),ae.layers.test(Tt.layers)&&sn(ae,J,Tt,he,Ce,Te)}}function sn(A,J,Tt,gt,_t,re){B!==null&&_t.isNodeMaterial&&B.setObject(A,_t),A.onBeforeRender(E,J,Tt,gt,_t,re),A.modelViewMatrix.multiplyMatrices(Tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),_t.onBeforeRender(E,J,Tt,gt,A,re),_t.transparent===!0&&_t.side===nn&&_t.forceSinglePass===!1?(_t.side=yi,_t.needsUpdate=!0,E.renderBufferDirect(Tt,J,gt,_t,A,re),_t.side=tr,_t.needsUpdate=!0,E.renderBufferDirect(Tt,J,gt,_t,A,re),_t.side=nn):E.renderBufferDirect(Tt,J,gt,_t,A,re),A.onAfterRender(E,J,Tt,gt,_t,re)}function Mn(A){let J=0;for(let Tt of A)Tt.texture!==null&&J++;return J}function Tn(A,J,Tt){J.isScene!==!0&&(J=Gt);let gt=Xt.get(A),_t=b.state.lights,re=b.state.shadowsArray,_e=_t.state.version,ae=Lt.getParameters(A,_t.state,re,J,Tt,b.state.lightProbeGridArray),he=Lt.getProgramCacheKey(ae),Te=gt.programs;gt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?J.environment:null,gt.fog=J.fog;let Ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;gt.envMap=R.get(A.envMap||gt.environment,Ce),gt.envMapRotation=gt.environment!==null&&A.envMap===null?J.environmentRotation:A.envMapRotation,Te===void 0&&(A.addEventListener("dispose",me),Te=new Map,gt.programs=Te,gt.programVariants=new Map);let Oe=Te.get(he);if(Oe!==void 0){if(gt.currentProgram===Oe&&gt.lightsStateVersion===_e)return Ss(A,ae),Oe}else ae.uniforms=Lt.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Tt,ae),A.onBeforeCompile(ae,E),Oe=Lt.acquireProgram(ae,he),Te.set(he,Oe),gt.uniforms=ae.uniforms;let we=gt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(we.clippingPlanes=O.uniform),Ss(A,ae),gt.needsLights=gi(A),gt.lightsStateVersion=_e,gt.needsLights&&(we.ambientLightColor.value=_t.state.ambient,we.sunLights.value=_t.state.sun,we.sunLightShadows.value=_t.state.sunShadow,we.directionalLights.value=_t.state.directional,we.directionalLightShadows.value=_t.state.directionalShadow,we.spotLights.value=_t.state.spot,we.spotLightShadows.value=_t.state.spotShadow,we.rectAreaLights.value=_t.state.rectArea,we.ltc_1.value=_t.state.rectAreaLTC1,we.ltc_2.value=_t.state.rectAreaLTC2,we.pointLights.value=_t.state.point,we.pointLightShadows.value=_t.state.pointShadow,we.hemisphereLights.value=_t.state.hemi,we.sunShadowMatrix.value=_t.state.sunShadowMatrix,we.sunShadowCascade.value=_t.state.sunShadowCascade,we.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,we.spotLightMatrix.value=_t.state.spotLightMatrix,we.spotLightMap.value=_t.state.spotLightMap,we.pointShadowMatrix.value=_t.state.pointShadowMatrix),gt.numLightProbeGrids=Mn(b.state.lightProbeGridArray),gt.currentProgram=Oe,gt.uniformsList=null,Oe}function Zn(A,J,Tt,gt,_t){let re=Xt.get(A),_e=re.currentProgram.id+","+gt+","+_t,ae=re.programVariants.get(_e);return ae===void 0?(ae=Tn(A,J,Tt),re.programVariants.set(_e,ae)):(re.currentProgram=ae,re.uniformsList=null,re.outputColorSpace=gt,re.toneMapping=_t),ae}function ki(A){if(A.uniformsList===null){let J=A.currentProgram.getUniforms();A.uniformsList=ha.seqWithValue(J.seq,A.uniforms)}return A.uniformsList}function Ss(A,J){let Tt=Xt.get(A);Tt.outputColorSpace=J.outputColorSpace,Tt.batching=J.batching,Tt.batchingColor=J.batchingColor,Tt.instancing=J.instancing,Tt.instancingColor=J.instancingColor,Tt.instancingMorph=J.instancingMorph,Tt.skinning=J.skinning,Tt.morphTargets=J.morphTargets,Tt.morphNormals=J.morphNormals,Tt.morphColors=J.morphColors,Tt.morphTargetsCount=J.morphTargetsCount,Tt.numClippingPlanes=J.numClippingPlanes,Tt.numIntersection=J.numClipIntersection,Tt.vertexAlphas=J.vertexAlphas,Tt.vertexTangents=J.vertexTangents,Tt.toneMapping=J.toneMapping}function Mi(A,J,Tt,gt,_t){J.isScene!==!0&&(J=Gt),Ut.resetTextureUnits();let re=J.fog,_e=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?J.environment:null,ae=it===null?E.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ye.workingColorSpace,he=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,Te=R.get(gt.envMap||_e,he),Ce=gt.vertexColors===!0&&!!Tt.attributes.color&&Tt.attributes.color.itemSize===4,Oe=!!Tt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),we=!!Tt.morphAttributes.position,ze=!!Tt.morphAttributes.normal,An=!!Tt.morphAttributes.color,fn=ms;gt.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(fn=E.toneMapping);let ln=Tt.morphAttributes.position||Tt.morphAttributes.normal||Tt.morphAttributes.color,$n=ln!==void 0?ln.length:0,Me=Xt.get(gt),Wn=b.state.lights;if(Zt===!0&&(Wt===!0||A!==U)){let Rt=A===U&&gt.id===L;O.setState(gt,A,Rt)}let Qe=!1,ns=!1;gt.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Wn.state.version||_t.isBatchedMesh&&Me.batching===!1||!_t.isBatchedMesh&&Me.batching===!0||_t.isBatchedMesh&&Me.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&Me.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&Me.instancing===!1||!_t.isInstancedMesh&&Me.instancing===!0||_t.isSkinnedMesh&&Me.skinning===!1||!_t.isSkinnedMesh&&Me.skinning===!0||_t.isInstancedMesh&&Me.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Me.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Me.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Me.instancingMorph===!1&&_t.morphTexture!==null||Me.envMap!==Te||gt.fog===!0&&Me.fog!==re||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==O.numPlanes||Me.numIntersection!==O.numIntersection)||Me.vertexAlphas!==Ce||Me.vertexTangents!==Oe||Me.morphTargets!==we||Me.morphNormals!==ze||Me.morphColors!==An||Me.morphTargetsCount!==$n||Me.numLightProbeGrids!==Mn(b.state.lightProbeGridArray)?Qe=!0:(Me.outputColorSpace!==ae||Me.toneMapping!==fn)&&(ns=!0):(Qe=!0,Me.__version=gt.version);let Xn=Me.currentProgram;(Qe===!0||ns===!0)&&(Xn=ns===!0?Zn(gt,J,_t,ae,fn):Tn(gt,J,_t),B&&gt.isNodeMaterial&&B.onUpdateProgram(gt,Xn,Me));let $=!1,nt=!1,Mt=!1,st=Xn.getUniforms(),vt=Me.uniforms;if(St.useProgram(Xn.program)&&($=!0,nt=!0,Mt=!0),gt.id!==L&&(L=gt.id,nt=!0),$||U!==A){St.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),st.setValue(C,"projectionMatrix",A.projectionMatrix),st.setValue(C,"viewMatrix",A.matrixWorldInverse);let Bt=st.map.cameraPosition;Bt!==void 0&&Bt.setValue(C,mt.setFromMatrixPosition(A.matrixWorld)),ie.logarithmicDepthBuffer&&st.setValue(C,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&st.setValue(C,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,nt=!0,Mt=!0)}if(Me.needsLights&&(Wn.state.sunShadowMap.length>0&&st.setValue(C,"sunShadowMap",Wn.state.sunShadowMap,Ut),Wn.state.directionalShadowMap.length>0&&st.setValue(C,"directionalShadowMap",Wn.state.directionalShadowMap,Ut),Wn.state.spotShadowMap.length>0&&st.setValue(C,"spotShadowMap",Wn.state.spotShadowMap,Ut),Wn.state.pointShadowMap.length>0&&st.setValue(C,"pointShadowMap",Wn.state.pointShadowMap,Ut)),_t.isSkinnedMesh){st.setOptional(C,_t,"bindMatrix"),st.setOptional(C,_t,"bindMatrixInverse");let Rt=_t.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),st.setValue(C,"boneTexture",Rt.boneTexture,Ut))}_t.isBatchedMesh&&(st.setOptional(C,_t,"batchingTexture"),st.setValue(C,"batchingTexture",_t._matricesTexture,Ut),st.setOptional(C,_t,"batchingIdTexture"),st.setValue(C,"batchingIdTexture",_t._indirectTexture,Ut),st.setOptional(C,_t,"batchingColorTexture"),_t._colorsTexture!==null&&st.setValue(C,"batchingColorTexture",_t._colorsTexture,Ut));let yt=Tt.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0)&&k.update(_t,Tt,Xn),(nt||Me.receiveShadow!==_t.receiveShadow)&&(Me.receiveShadow=_t.receiveShadow,st.setValue(C,"receiveShadow",_t.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&J.environment!==null&&(vt.envMapIntensity.value=J.environmentIntensity),vt.dfgLUT!==void 0&&(vt.dfgLUT.value=q2()),nt){if(st.setValue(C,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&wa(vt,Mt),re&&gt.fog===!0&&Yt.refreshFogUniforms(vt,re),Yt.refreshMaterialUniforms(vt,gt,K,xt,b.state.transmissionRenderTarget[A.id]),Me.needsLights&&Me.numLightProbeGrids>0){let Rt=M,Bt=0;for(let $t of b.state.lightProbeGridArray)$t.texture!==null&&(Rt.textures[Bt]=$t.texture,Rt.min[Bt]=$t.boundingBox.min,Rt.max[Bt]=$t.boundingBox.max,Rt.resolution[Bt]=$t.resolution,Rt.intensity[Bt]=$t.intensity,Bt++);for(let $t in Rt)Rt[$t].length=Bt;vt.probesSH.value=Rt.textures,vt.probesMin.value=Rt.min,vt.probesMax.value=Rt.max,vt.probesResolution.value=Rt.resolution,vt.probesIntensity.value=Rt.intensity}ha.upload(C,ki(Me),vt,Ut)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(ha.upload(C,ki(Me),vt,Ut),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&st.setValue(C,"center",_t.center),st.setValue(C,"modelViewMatrix",_t.modelViewMatrix),st.setValue(C,"normalMatrix",_t.normalMatrix),st.setValue(C,"modelMatrix",_t.matrixWorld),gt.uniformsGroups!==void 0){let Rt=gt.uniformsGroups;for(let Bt=0,$t=Rt.length;Bt<$t;Bt++){let be=Rt[Bt];kt.update(be,Xn),kt.bind(be,Xn)}}return Xn}function wa(A,J){A.ambientLightColor.needsUpdate=J,A.sunLights.needsUpdate=J,A.sunLightShadows.needsUpdate=J,A.directionalLights.needsUpdate=J,A.directionalLightShadows.needsUpdate=J,A.pointLights.needsUpdate=J,A.pointLightShadows.needsUpdate=J,A.spotLights.needsUpdate=J,A.spotLightShadows.needsUpdate=J,A.rectAreaLights.needsUpdate=J,A.hemisphereLights.needsUpdate=J}function gi(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return pt},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(A,J,Tt){let gt=Xt.get(A);gt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=J,Xt.get(A.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:Tt,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,J){let Tt=Xt.get(A);Tt.__webglFramebuffer=J,Tt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(A,J=0,Tt=0){it=A,pt=J,N=Tt;let gt=null,_t=!1,re=!1;if(A){let ae=Xt.get(A);if(ae.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(C.FRAMEBUFFER,ae.__webglFramebuffer),ot.copy(A.viewport),Z.copy(A.scissor),ut=A.scissorTest,St.viewport(ot),St.scissor(Z),St.setScissorTest(ut),L=-1;return}else if(ae.__webglFramebuffer===void 0)Ut.setupRenderTarget(A);else if(ae.__hasExternalTextures)Ut.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(ae.__boundDepthTexture!==Ce){if(Ce!==null&&Xt.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(A)}}let he=A.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(re=!0);let Te=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Te[J])?gt=Te[J][Tt]:gt=Te[J],_t=!0):A.samples>0&&Ut.useMultisampledRTT(A)===!1?gt=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Te)?gt=Te[Tt]:gt=Te,ot.copy(A.viewport),Z.copy(A.scissor),ut=A.scissorTest}else ot.copy(W).multiplyScalar(K).round(),Z.copy(H).multiplyScalar(K).round(),ut=ht;if(Tt!==0&&(gt=G),St.bindFramebuffer(C.FRAMEBUFFER,gt)&&St.drawBuffers(A,gt),St.viewport(ot),St.scissor(Z),St.setScissorTest(ut),_t){let ae=Xt.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+J,ae.__webglTexture,Tt)}else if(re){let ae=J;for(let he=0;he<A.textures.length;he++){let Te=Xt.get(A.textures[he]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+he,Te.__webglTexture,Tt,ae)}}else if(A!==null&&Tt!==0){let ae=Xt.get(A.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ae.__webglTexture,Tt)}L=-1};function Sa(A){let J=Xt.get(A);return(J.__readFormat!==A.format||J.__readType!==A.type)&&(J.__readFormat=A.format,J.__readType=A.type,J.__formatReadable=ie.textureFormatReadable(A.format),J.__typeReadable=ie.textureTypeReadable(A.type)),J}this.readRenderTargetPixels=function(A,J,Tt,gt,_t,re,_e,ae=0){if(!(A&&A.isWebGLRenderTarget)){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let he=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(he=he[_e]),Array.isArray(he)&&(he=he[0]),he){let Te=St.getBoundFramebuffer(C.READ_FRAMEBUFFER);St.bindFramebuffer(C.READ_FRAMEBUFFER,he);try{let Ce=A.textures[ae],Oe=Ce.format,we=Ce.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ae);let ze=Sa(Ce);if(ze.__formatReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=A.width-gt&&Tt>=0&&Tt<=A.height-_t&&C.readPixels(J,Tt,gt,_t,j.convert(Oe),j.convert(we),re)}finally{St.bindFramebuffer(C.READ_FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(A,J,Tt,gt,_t,re,_e,ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let he=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_e!==void 0&&(he=he[_e]),Array.isArray(he)&&(he=he[0]),he)if(J>=0&&J<=A.width-gt&&Tt>=0&&Tt<=A.height-_t){let Te=St.getBoundFramebuffer(C.READ_FRAMEBUFFER);St.bindFramebuffer(C.READ_FRAMEBUFFER,he);let Ce=A.textures[ae],Oe=Ce.format,we=Ce.type;A.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+ae);let ze=Sa(Ce);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let An=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,An),C.bufferData(C.PIXEL_PACK_BUFFER,re.byteLength,C.STREAM_READ),C.readPixels(J,Tt,gt,_t,j.convert(Oe),j.convert(we),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(C.READ_FRAMEBUFFER,Te);let fn=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Ff(C,fn,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,An),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,re),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(An),C.deleteSync(fn),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,J=null,Tt=0){let gt=Math.pow(2,-Tt),_t=Math.floor(A.image.width*gt),re=Math.floor(A.image.height*gt),_e=J!==null?J.x:0,ae=J!==null?J.y:0;Ut.setTexture2D(A,0),St.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Tt,0,0,_e,ae,_t,re),St.unbindTexture()},this.copyTextureToTexture=function(A,J,Tt=null,gt=null,_t=0,re=0){let _e,ae,he,Te,Ce,Oe,we,ze,An,fn=A.isCompressedTexture?A.mipmaps[re]:A.image;if(Tt!==null)_e=Tt.max.x-Tt.min.x,ae=Tt.max.y-Tt.min.y,he=Tt.isBox3?Tt.max.z-Tt.min.z:1,Te=Tt.min.x,Ce=Tt.min.y,Oe=Tt.isBox3?Tt.min.z:0;else{let st=Math.pow(2,-_t);_e=Math.floor(A.width*st),ae=Math.floor(A.height*st),A.isDataArrayTexture?he=fn.depth:A.isData3DTexture?he=Math.floor(fn.depth*st):he=1,Te=0,Ce=0,Oe=0}gt!==null?(we=gt.x,ze=gt.y,An=gt.z):(we=0,ze=0,An=0);let ln=j.convert(J.format),$n=j.convert(J.type),Me;J.isData3DTexture?(Ut.setTexture3D(J,0),Me=C.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ut.setTexture2DArray(J,0),Me=C.TEXTURE_2D_ARRAY):(Ut.setTexture2D(J,0),Me=C.TEXTURE_2D),St.activeTexture(C.TEXTURE0),St.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,J.flipY),St.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),St.pixelStorei(C.UNPACK_ALIGNMENT,J.unpackAlignment);let Wn=St.getParameter(C.UNPACK_ROW_LENGTH),Qe=St.getParameter(C.UNPACK_IMAGE_HEIGHT),ns=St.getParameter(C.UNPACK_SKIP_PIXELS),Xn=St.getParameter(C.UNPACK_SKIP_ROWS),$=St.getParameter(C.UNPACK_SKIP_IMAGES);St.pixelStorei(C.UNPACK_ROW_LENGTH,fn.width),St.pixelStorei(C.UNPACK_IMAGE_HEIGHT,fn.height),St.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),St.pixelStorei(C.UNPACK_SKIP_ROWS,Ce),St.pixelStorei(C.UNPACK_SKIP_IMAGES,Oe);let nt=A.isDataArrayTexture||A.isData3DTexture,Mt=J.isDataArrayTexture||J.isData3DTexture;if(A.isDepthTexture){let st=Xt.get(A),vt=Xt.get(J),yt=Xt.get(st.__renderTarget),Rt=Xt.get(vt.__renderTarget);St.bindFramebuffer(C.READ_FRAMEBUFFER,yt.__webglFramebuffer),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Bt=0;Bt<he;Bt++)nt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,_t,Oe+Bt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(J).__webglTexture,re,An+Bt)),C.blitFramebuffer(Te,Ce,Te+_e,Ce+ae,we,ze,we+_e,ze+ae,C.DEPTH_BUFFER_BIT,C.NEAREST);St.bindFramebuffer(C.READ_FRAMEBUFFER,null),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(_t!==0||A.isRenderTargetTexture||Xt.has(A)){let st=Xt.get(A),vt=Xt.get(J);St.bindFramebuffer(C.READ_FRAMEBUFFER,X),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,Y);for(let yt=0;yt<he;yt++)nt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,st.__webglTexture,_t,Oe+yt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,st.__webglTexture,_t),Mt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,vt.__webglTexture,re,An+yt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,re),_t!==0?C.blitFramebuffer(Te,Ce,Te+_e,Ce+ae,we,ze,we+_e,ze+ae,C.COLOR_BUFFER_BIT,C.NEAREST):Mt?C.copyTexSubImage3D(Me,re,we,ze,An+yt,Te,Ce,_e,ae):C.copyTexSubImage2D(Me,re,we,ze,Te,Ce,_e,ae);St.bindFramebuffer(C.READ_FRAMEBUFFER,null),St.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Mt?A.isDataTexture||A.isData3DTexture?C.texSubImage3D(Me,re,we,ze,An,_e,ae,he,ln,$n,fn.data):J.isCompressedArrayTexture?C.compressedTexSubImage3D(Me,re,we,ze,An,fn.width,fn.height,he,ln,fn.data):C.texSubImage3D(Me,re,we,ze,An,_e,ae,he,ln,$n,fn):A.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,re,we,ze,_e,ae,ln,$n,fn.data):A.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,re,we,ze,fn.width,fn.height,ln,fn.data):C.texSubImage2D(C.TEXTURE_2D,re,we,ze,_e,ae,ln,$n,fn);St.pixelStorei(C.UNPACK_ROW_LENGTH,Wn),St.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Qe),St.pixelStorei(C.UNPACK_SKIP_PIXELS,ns),St.pixelStorei(C.UNPACK_SKIP_ROWS,Xn),St.pixelStorei(C.UNPACK_SKIP_IMAGES,$),re===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&C.generateMipmap(Me),St.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ut.setTextureCube(A,0):A.isData3DTexture?Ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ut.setTexture2DArray(A,0):Ut.setTexture2D(A,0),St.unbindTexture()},this.resetState=function(){pt=0,N=0,it=null,St.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var wr=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],wl=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var je=Object.fromEntries(wr.map((n,t)=>[n,wr.indexOf(n)])),Y2={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},ho=wr.map(n=>Y2[n]||1),hn=(n,t=1)=>{let e=wl[je[n]].map(i=>i*t);return e.m=je[n],e},ru=new Set([je.ahsap,je.kalas,je.kabuk]),Sl=new Set([je.turkuaz,je.toprakis]),Sd=new Map,ii=(n,...t)=>t.forEach(e=>Sd.set(e.toLowerCase(),je[n])),K2=n=>{let t={h:0,s:0,l:0},e=new Jt(n),[i,s,r]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?je.ahsap:0},_i=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Md=new Map,Tl=new Jt,Ze=n=>{if(Array.isArray(n))return n;let t=Md.get(n);return t||(Tl.set(n),Md.set(n,t=[Tl.r,Tl.g,Tl.b]),t.m=Sd.get(n.toLowerCase())??(n.length===7?K2(n):0)),t},Al=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},Fe=(n,t,e)=>{n=Ze(n),t=Ze(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},Hn=(n,t,e)=>new et(n,t,e),bd=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),wd={},j2=n=>wd[n]||(wd[n]=(()=>{let t=new gr(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Li={};async function Td(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)Li[a]=s[a].map(([o,c,l,f,h])=>{let u=new Int16Array(e,r+h,c*3),d=new Int16Array(e,r+h+c*6,c*2),g=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(u,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*f),n:Float32Array.from(g,x=>x/127)}})}var On=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=Li[t];if(!l)return;this.push(e,i,s,r,a);let f=this.m.elements,h=new Pe().getNormalMatrix(this.m).elements,u=1+(this.r()-.5)*.1;for(let d of l){let g=d.ly==="cam",x=g?0:je[d.ly],m=g?Ze("#54381f"):o&&o[d.ly]||hn(d.ly),p=d.ly==="kkiremit"?1:this.kind;if(!(g&&c.cam===0))for(let y=0;y<d.c;y++){let _=y*3,M=d.p[_],w=d.p[_+1],b=d.p[_+2],v=d.n[_],S=d.n[_+1],I=d.n[_+2],E=f[1]*M+f[5]*w+f[9]*b+f[13],F=h[0]*v+h[3]*S+h[6]*I,B=h[1]*v+h[4]*S+h[7]*I,G=h[2]*v+h[5]*S+h[8]*I,X=Math.hypot(F,B,G)||1;B/=X;let Y=u*(this.ao&&B<.75?.66+.34*bd(-.1,1.5,E):1);this.p.push(f[0]*M+f[4]*w+f[8]*b+f[12],E,f[2]*M+f[6]*w+f[10]*b+f[14]),this.n.push(F/X,B,G/X),this.c.push(m[0]*Y,m[1]*Y,m[2]*Y),this.a.push(g?1:0,0,p),this.uv.push(d.u[y*2],d.u[y*2+1],x),E>this.top&&(this.top=E)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=_i(t),this.m=new Ne,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=_i(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?je[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new Ne().compose(Hn(t,e,i),new pn().setFromEuler(new Fi(a,s,o,"YXZ")),Array.isArray(r)?Hn(...r):Hn(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return Hn(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=Ze(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>Hn(d[0],d[1],d[2]).applyMatrix4(this.m)),f;if(r){let d=new Pe().getNormalMatrix(this.m);f=[r,a,o].map(g=>Hn(g[0],g[1],g[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),f=[d,d,d]}let h=this.mat??s.m??s[0].m??0,u=ho[h];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],h);else if(this.cy){let[d,g,x,m,p]=this.cy,y=this.sc(),_=[t,e,i].map(b=>Math.atan2(b[0]-d,b[2]-g)),M=Math.atan2(_.reduce((b,v)=>b+Math.sin(v),0),_.reduce((b,v)=>b+Math.cos(v),0)),w=Math.max(1,Math.round(6.2832*x*y/(p?p*y:u)));[t,e,i].forEach((b,v)=>{let S=_[v]-M;S=Math.atan2(Math.sin(S),Math.cos(S)),Math.hypot(b[0]-d,b[2]-g)<1e-4&&(S=0);let I=(M+S)/6.2832*w;Math.abs(f[v].y)>.9&&!p?this.uv.push(l[v].x/u,l[v].z/u,h):this.uv.push(I+this.o[0],p?(b[1]-m)/p:(b[1]-m)*y/u+this.o[1],h)})}else{let d=f[0],g,x;if(this.gr&&ru.has(h)){let p=this.m.elements,y=this.gr,_=Hn(p[0]*y[0]+p[4]*y[1]+p[8]*y[2],p[1]*y[0]+p[5]*y[1]+p[9]*y[2],p[2]*y[0]+p[6]*y[1]+p[10]*y[2]).normalize();x=_.addScaledVector(d,-_.dot(d)),x.length()>.3?(x.normalize(),g=x.clone().cross(d)):g=null}g||(Math.abs(d.y)>.97?(g=Hn(1,0,0),x=Hn(0,0,-1)):(g=Hn(d.z,0,-d.x).normalize(),x=d.clone().cross(g)));let m=this.bd&&Sl.has(h)&&Math.abs(d.y)<.6;for(let p of l)m?this.uv.push(p.dot(g)/this.bd[1],(p.y-this.bd[0])/this.bd[1],h):this.uv.push(p.dot(g)/u+this.o[0],p.dot(x)/u+this.o[1],h)}for(let d=0;d<3;d++){let g=l[d],x=g.y,m=this.ao&&f[d].y<.75?.6+.4*bd(-.1,1.5,x):1,p=Array.isArray(s[0])?s[d]:s;this.p.push(g.x,g.y,g.z),this.n.push(f[d].x,f[d].y,f[d].z),this.c.push(p[0]*m,p[1]*m,p[2]*m),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=Ze(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),f=this.gr,h=this.o,u=this.bd,d=this.mat??l.m;if(ru.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),Sl.has(d)){let _=this.m.elements,M=Math.hypot(_[4],_[5],_[6]);this.bd=[Hn(t,e,i).applyMatrix4(this.m).y,r*M]}let g=c.tp??1,x=c.tz??g,m=s/2,p=a/2,y=[[t-m,e,i-p],[t+m,e,i-p],[t+m,e,i+p],[t-m,e,i+p],[t-m*g,e+r,i-p*x],[t+m*g,e+r,i-p*x],[t+m*g,e+r,i+p*x],[t-m*g,e+r,i+p*x]];this.quad(y[3],y[2],y[6],y[7],l),this.quad(y[1],y[0],y[4],y[5],l),this.quad(y[2],y[1],y[5],y[6],l),this.quad(y[0],y[3],y[7],y[4],l),this.quad(y[7],y[6],y[5],y[4],c.top?Ze(c.top):l),c.bot&&this.quad(y[0],y[1],y[2],y[3],l),this.gr=f,this.o=h,this.bd=u,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=Hn(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new Ne().compose(Hn(...t),new pn().setFromUnitVectors(Hn(0,1,0),a.normalize()),Hn(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=Ze(c);let f=this.cy,h=this.o,u=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,Sl.has(u)?a:0],ru.has(u)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,g=l.rot||0,x=(s-r)/(a||1),m=(p,y,_)=>{let M=p/o*6.2832+g;return[t+Math.sin(M)*y,_,i+Math.cos(M)*y]};for(let p=0;p<o;p++){let y=l.j?this.j(c,l.j):c,_=m(p,s,e),M=m(p+1,s,e),w=m(p+1,r,e+a),b=m(p,r,e+a);if(d){let v=p/o*6.2832+g,S=(p+1)/o*6.2832+g,I=[Math.sin(v),x,Math.cos(v)],E=[Math.sin(S),x,Math.cos(S)];this.tri(_,M,w,y,I,E,E),r&&this.tri(_,w,b,y,I,E,I)}else this.tri(_,M,w,y),r&&this.tri(_,w,b,y);l.cap&&r&&this.tri(m(p,r,e+a),m(p+1,r,e+a),[t,e+a,i],l.top?Ze(l.top):c),l.bot&&this.tri(m(p+1,s,e),m(p,s,e),[t,e,i],c)}this.cy=f,this.o=h}ball(t,e,i,s,r,a={}){let o=j2(a.d??1),c=a.rough??0,l=a.sy??1,f=this.r()*99,h=d=>1+c*(Math.sin(d[0]*3.1+f)*Math.cos(d[1]*2.7+f*1.3)+Math.sin(d[2]*3.7-f));r=Ze(r);let u=a.c2?Ze(a.c2):null;for(let d=0;d<o.length;d+=3){let g=[0,1,2].map(m=>{let p=o[d+m],y=s*h(p);return[t+p[0]*y,e+p[1]*y*l,i+p[2]*y]}),x=u?[0,1,2].map(m=>Fe(r,u,(o[d+m][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(g[0],g[1],g[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(g[0],g[1],g[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,f=0){let h=this.mat,u=this.kind;this.mat=je.yaprak,this.kind=5;for(let d=0;d<o;d++){let g=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,m=Math.sqrt(Math.max(0,1-g*g)),p=[Math.sin(x)*m,g,Math.cos(x)*m],y=[t+p[0]*s*1.02,e+p[1]*s*l*1.02,i+p[2]*s*1.02],_=this.q()*6.283,M=Hn(Math.cos(_),.25,Math.sin(_)).cross(Hn(...p)).normalize(),w=Hn(...p).cross(M),b=.55+this.q()*.5,v=c*(.7+this.q()*.6),S=Fe(r,a,Math.min(1,(g+1)/2+.12)),I=Al(S,.78),E=[y[0]+(M.x+p[0]*b)*v,y[1]+(M.y+p[1]*b)*v-v*.1,y[2]+(M.z+p[2]*b)*v],F=[y[0]+w.x*v*.5,y[1]+w.y*v*.5,y[2]+w.z*v*.5],B=[y[0]-w.x*v*.5,y[1]-w.y*v*.5,y[2]-w.z*v*.5],G=[f,f,f];this.tri(B,F,E,[I,I,S],p,p,p,G),this.tri(F,B,E,[I,I,S],p,p,p,G)}this.mat=h,this.kind=u}lathe(t,e,i,s,r,a,o={}){a=Ze(a);let c=this.mat??a.m??0,l=this.sc()/ho[c],f=Math.max(...s.map(x=>x[0])),h=Math.max(1,Math.round(6.2832*f*l)),u=0,d=s.map((x,m)=>u+=m?Math.hypot(x[0]-s[m-1][0],x[1]-s[m-1][1])*l:0),g=this.UV;for(let x=0;x<s.length-1;x++){let[m,p]=s[x],[y,_]=s[x+1],M=v=>{let S=s[Math.max(0,v-1)],I=s[Math.min(s.length-1,v+1)],E=Math.hypot(I[0]-S[0],I[1]-S[1])||1;return[(I[1]-S[1])/E,-(I[0]-S[0])/E]},w=M(x),b=M(x+1);for(let v=0;v<r;v++){let S=v/r*6.2832,I=(v+1)/r*6.2832,E=(N,it,L)=>[t+Math.sin(N)*it,e+L,i+Math.cos(N)*it],F=(N,it)=>[Math.sin(N)*it[0],it[1],Math.cos(N)*it[0]],B=o.rib&&v%2?Al(a,.93):a,G=v/r*h,X=(v+1)/r*h,Y=d[x],pt=d[x+1];this.UV=[[G,Y],[X,Y],[X,pt]],m&&this.tri(E(S,m,p),E(I,m,p),E(I,y,_),B,F(S,w),F(I,w),F(I,b)),this.UV=[[G,Y],[X,pt],[G,pt]],y&&this.tri(E(S,m,p),E(I,y,_),E(S,y,_),B,F(S,w),F(I,b),F(S,b))}}this.UV=g}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let F=(X,Y,pt)=>[X[0]+(Y[0]-X[0])*pt,X[1]+(Y[1]-X[1])*pt,X[2]+(Y[2]-X[2])*pt],B=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),G=Math.max(2,Math.round(B/.72));for(let X=0;X<=G;X++)this.beam(F(t,e,X/G),F(s,i,X/G),.13,"#8c6844");for(let X of[.04,.5])this.beam(F(t,s,X),F(e,i,X),.12,"#7a5a3c");return}o=Ze(o);let l=(F,B,G)=>[F[0]+(B[0]-F[0])*G,F[1]+(B[1]-F[1])*G,F[2]+(B[2]-F[2])*G],f=c.sag||0,h=Hn(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(Hn(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(F,B)=>[F[0]+h.x*B,F[1]+h.y*B,F[2]+h.z*B],d=this.mat??o.m??0,g=d===je.saz,x=this.sc(),m=ho[d]/x,p=(c.th||(g?.17:.075))/Math.sqrt(x),y=(F,B)=>{let G=l(l(t,e,F),l(s,i,F),B);return u(G,-f*Math.sin(B*Math.PI))},_=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),M=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),w=Math.max(2,Math.round(_/(m*.25))),b=Math.max(1,Math.round(M/1.1)),v=this.kind,S=Math.floor(this.q()*4)*.25,I=this.q()*5,E=g?.05:.014;this.kind=c.kind??(g?3:1);for(let F=0;F<w;F++){let B=F/w,G=Math.min(1,(F+1.06)/w),X=Array.from({length:b+1},()=>(this.q()-.5)*2*E/_),Y=S+F*.25;for(let pt=0;pt<b;pt++){let N=pt/b,it=(pt+1)/b,L=u(y(N,Math.max(0,B+X[pt])),p),U=u(y(it,Math.max(0,B+X[pt+1])),p),ot=u(y(it,G),.005),Z=u(y(N,G),.005),ut=I+N*M/m,D=I+it*M/m;this.quad(L,U,ot,Z,o,0,[[ut,Y],[D,Y],[D,Y+.265],[ut,Y+.265]]);let lt=u(L,-p-.05),tt=u(U,-p-.05);this.quad(lt,tt,U,L,Al(o,g?.62:.5),0,[[ut,Y-.05],[D,Y-.05],[D,Y+.02],[ut,Y+.02]])}}if(c.ice!==0&&M>1.2){let F=Math.round(M/.42);this.kind=6,this.with(je.duz,()=>{for(let B=0;B<F;B++){if(this.q()<.4)continue;let G=(B+this.q())/F,X=u(y(Math.min(.98,G),0),p*.3),Y=(.22+this.q()*.5)/x,pt=.055/x,N=Ze("#cfe6f2"),it=[0,2.1,4.2].map(U=>[X[0]+Math.cos(U)*pt,X[1]-.02,X[2]+Math.sin(U)*pt]),L=[X[0],X[1]-Y,X[2]];for(let U=0;U<3;U++)this.tri(it[U],it[(U+1)%3],L,N)}})}this.kind=v,this.with(je.ahsap,()=>this.quad(u(s,-.04),u(i,-.04),u(e,-.04),u(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,f=s/2+(c.ex??l),h=r/2+l,u=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),g=e+a,x=c.tw||.42,m=c.lift||0;this.push(t,0,i),this.slope([-f,u,h],[f,u,h],[f,g,0],[-f,g,0],d,x,o,c),this.slope([f,u,-h],[-f,u,-h],[-f,g,0],[f,g,0],d,x,o,c);let p=Ze(c.trim||"#5b3a1e");Sl.has(p.m)&&(p=Ze("#8a6544"));for(let y of[-1,1])for(let _ of[-1,1])this.beam([y*(f+.03),u-.06,_*(h+.03)],[y*(f+.03),g+.08,0],.16,p,{d:.2});if(this.beam([-f-.08,g+.1,0],[f+.08,g+.1,0],.24,p),c.bat){let y=Math.max(2,Math.round(s/2));for(let _=1;_<y;_++)for(let M of[-1,1])this.beam([-s/2+_*s/y,u+.12,M*(h+.02)],[-s/2+_*s/y,g+.13,0],.13,p,{d:.16})}if(Ze(o).m===je.saz&&c.pole!==0){let y=Math.max(2,Math.round(s/1.3));for(let _=0;_<y;_++){let M=-s/2+(_+.5)*s/y;for(let w of[-1,1])this.beam([M-.1*w,g+.42,-.26*w],[M+.1*w,g-a*.34,w*h*.36+.1*w],.09,p,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=Ze(o),this.push(t,e,i);let l=9,f=(x,m=0)=>{let p=Math.PI*(1-x/l);return[Math.cos(p)*(r/2+m),Math.pow(Math.sin(p),.8)*(a+m)]},h=s/2+.35,u=ho[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let m=0;for(let p=0;p<l;p++){let[y,_]=f(p),[M,w]=f(p+1),b=Math.hypot(M-y,w-_)/u;for(let v=0;v<d;v++){let S=-h+v/d*2*h,I=-h+(v+1)/d*2*h;p<l/2?this.quad([S,_,y],[S,w,M],[I,w,M],[I,_,y].slice(),o,0,[[S/u,m],[S/u,m+b],[I/u,m+b],[I/u,m]]):this.quad([S,_,y],[S,w,M],[I,w,M],[I,_,y],o,0,[[S/u,m+b],[S/u,m],[I/u,m],[I/u,m+b]])}m+=b}this.kind=x}let g=Math.max(2,Math.round(s/1.5));for(let x=0;x<=g;x++){let m=-h+x/g*2*h;for(let p=0;p<l;p++){let y=f(p,.06),_=f(p+1,.06);this.beam([m,y[1],y[0]],[m,_[1],_[0]],x%g?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let m=f(x,.07);this.beam([-h,m[1],m[0]],[h,m[1],m[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=Ze(a);let l=f=>{let h=Math.PI*(1-f/9);return[t,e+Math.pow(Math.sin(h),.8)*r,i+Math.cos(h)*s/2]};for(let f=0;f<9;f++){let h=l(f),u=l(f+1);this.tri([t,e,i],u,h,a),this.tri([t,e,i],h,u,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],f=[t,e+r,i];o>0?this.tri(l,c,f,Ze(a)):this.tri(c,l,f,Ze(a))}croof(t,e,i,s,r,a,o,c={}){if(o=Ze(o),this.skel){r*=o.m===je.saz?1.05:1.45;let w=c.n||10,b=c.rot||0,v=Math.max(.05,c.r1||0),S=(I,E)=>[t+Math.sin(I)*(s+(v-s)*E),e+r*E,i+Math.cos(I)*(s+(v-s)*E)];for(let I=0;I<w;I++){let E=I/w*6.2832+b,F=(I+1)/w*6.2832+b;this.beam(S(E,0),S(E,1),.13,"#8c6844");for(let B of[0,.5])this.beam(S(E,B),S(F,B),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,f=l===je.saz,h=this.sc(),u=ho[l]/h;r*=f?1.05:1.45;let d=c.r1||0,g=Math.max(2,Math.round(Math.hypot(s-d,r)/(u*.25))),x=this.kind,m=c.n||Math.max(10,Math.min(28,Math.round(s*9))),p=c.rot||0,y=f?.16:.07,_=f?.05:.01;this.kind=f?3:1;let M=w=>d+(s-d)*(c.bell?Math.pow(1-w,f?1.25:1.12):1-w);for(let w=0;w<g;w++){let b=w/g,v=Math.min(1,(w+1.05)/g),S=M(b)+y,I=M(v),E=Math.max(1,Math.round(6.2832*(S+I)/2/u*2)/2),F=Array.from({length:m},()=>(this.q()-.5)*2*_),B=w%4*.25,G=this.q();for(let X=0;X<m;X++){let Y=X/m*6.2832+p,pt=(X+1)/m*6.2832+p,N=(D,lt,tt)=>[t+Math.sin(D)*lt,tt,i+Math.cos(D)*lt],it=F[X],L=F[(X+1)%m],U=N(Y,S+it,e+r*b+y*.5),ot=N(pt,S+L,e+r*b+y*.5),Z=G+X/m*E,ut=G+(X+1)/m*E;this.quad(U,ot,N(pt,I,e+r*v+.01),N(Y,I,e+r*v+.01),o,0,[[Z,B],[ut,B],[ut,B+.262],[Z,B+.262]]),this.quad(N(Y,S-.1,e+r*b-.07),N(pt,S-.1,e+r*b-.07),ot,U,Al(o,f?.62:.5),0,[[Z,B-.05],[ut,B-.05],[ut,B+.02],[Z,B+.02]])}}this.kind=x}done(){let t=new Bn;return t.setAttribute("position",new tn(this.p,3)),t.setAttribute("normal",new tn(this.n,3)),t.setAttribute("color",new tn(this.c,3)),t.setAttribute("fx",new tn(this.a,3)),t.setAttribute("uvm",new tn(this.uv,3)),t.computeBoundingSphere(),t}};var au=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var ou=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var uo={},da={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Sr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},pa={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Sr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Sr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Sr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Sr.kart=[["kar0","kar1"],["#ffffff"]];function Tr(n,t,e,i,s,r,a){let o=[],c=(l,f,h,u,d)=>{for(let g=0;g<f;g++){let x=g*2.4+r()*1.2,m=h*s*Math.sqrt((g+.15)/f),p=t+Math.cos(x)*m,y=i+Math.sin(x)*m,_=s*u*(1-.5*g/f)*(.85+r()*.3);o.push([l,p,(a?a(p,y):e)-_*d,y,_,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var El=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],cu={};function fo(n,t){let e=n+(t?"c":"");if(cu[e])return cu[e];let i=uo[El[n][0]].clone();return i.scale(El[n][1],El[n][1],El[n][1]),t&&i.attributes.kat.array.fill(15),cu[e]=i}var po={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Ad=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,Ed=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Cd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",lu=n=>{let t=new mn({color:"#fff",side:nn,alphaTest:.5,alphaToCoverage:!0,blending:nr,blendEquation:Ii,blendSrc:ps,blendDst:ir,blendSrcAlpha:ir,blendDstAlpha:ps});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,da,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Ad).replace("#include <begin_vertex>",Ed).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Cd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},hu=lu(),ma=lu({value:1}),ga=lu({value:0}),ar=new js({depthPacking:ro,side:nn});ar.onBeforeCompile=n=>{Object.assign(n.uniforms,da),n.vertexShader=n.vertexShader.replace("#include <common>",Ad).replace("#include <begin_vertex>",Ed),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Cd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};ar.customProgramCacheKey=()=>"dogad";var Z2=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),$2=null;function Rd(n,t,e,i=1){return $2||=(async()=>{da.uT=e.time,da.uS=e.snow,da.uN=e.night;let[s,r]=await Promise.all([Z2(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);{let h=i?512:256,u=document.createElement("canvas"),d=u.getContext("2d",{willReadFrequently:!0}),g=s.naturalWidth/8,x=new Uint8Array(h*h*4*16);u.width=u.height=h;for(let p=0;p<16;p++){let y=Math.floor(p/4)*g,_=p%4*g;d.drawImage(s,_+4*g,y,g,g,0,0,h,h);let M=d.getImageData(0,0,h,h).data;d.drawImage(s,_,y,g,g,0,0,h,h);let w=d.getImageData(0,0,h,h).data;for(let b=0;b<h*h*4;b+=4)w[b+3]=M[b];x.set(w,p*h*h*4)}let m=new Zi(x,h,h,16);m.format=ni,m.colorSpace=Qn,m.wrapS=m.wrapT=os,m.minFilter=Fn,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,da.tD.value=m}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),f=4+c;for(let h in l){let[u,d]=l[h],g=new Float32Array(u*3),x=new Float32Array(u*3),m=new Float32Array(u),p=new Float32Array(u),y=new Float32Array(u*2);for(let w=0;w<u;w++,f+=16){for(let b=0;b<3;b++)g[w*3+b]=o.getInt16(f+b*2,!0)/16e3,x[w*3+b]=o.getInt8(f+8+b)/127;p[w]=o.getInt16(f+6,!0),m[w]=a[f+11]/255,y[w*2]=o.getInt16(f+12,!0)/2700,y[w*2+1]=o.getInt16(f+14,!0)/2700}let _=new Uint16Array(d);for(let w=0;w<d;w++,f+=2)_[w]=o.getUint16(f,!0);d*2%4&&(f+=2);let M=new Bn;M.setAttribute("position",new dn(g,3)),M.setAttribute("normal",new dn(x,3)),M.setAttribute("uv",new dn(y,2)),M.setAttribute("kat",new dn(p,1)),M.setAttribute("ao",new dn(m,1)),M.setIndex(new dn(_,1)),uo[h]=M}for(let[h,u]of[["buz0","kaya1"],["buz1","sivri1"]])(uo[h]=uo[u].clone()).attributes.kat.array.fill(14)})()}function _s(n,t,e=!0,i=hu){let s={},r=[],a=new Ne,o=new pn,c=new et(0,1,0),l=new Jt;for(let f of n){let h=Sr[f[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([f,h[1][Math.floor(t()*h[1].length)]])}for(let f in s){let h=new ti(uo[f],i,s[f].length);s[f].forEach(([u,d],g)=>{let x=u[4],m=.92+t()*.18;h.setMatrixAt(g,a.compose(new et(u[1],u[2],u[3]),o.setFromAxisAngle(c,t()*6.283),new et(x*m,x,x*m))),h.setColorAt(g,l.set(d).multiplyScalar((u[6]??1)*1.15))}),h.customDepthMaterial=ar,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}ii("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");ii("tas","#949b9f","#7b8287","#949a8e","#7a8073");ii("arduvaz","#5a6a80","#6d747b");ii("padavra","#7d6246","#b9714f","#a9684a","#c07a57");ii("saz","#b0955f","#9c8656","#a78c55");ii("kumtasi","#e0c49c","#dbbd92","#bf7a60");ii("siva","#ddd3b6","#d9cdae");ii("turkuaz","#3f9f9d");ii("toprakis","#c98467");ii("saz","#c2a158","#c4a55c");ii("arduvaz","#3b8a8c");ii("siva","#c98a6c");ii("kumtasi","#a2614a");ii("kaya","#ab6a50","#9c644c","#94604a","#93604a");ii("altin","#d6a748","#b97f4e");ii("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");ii("kabuk","#6e5539");var di=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Qt=Math.PI;var Ar=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Bi=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,q={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,f=r-s/2,h=[];for(let d=0;d<=l;d++){let g=Qt-d/l*Qt;h.push([Math.cos(g)*s/2,f+Math.sin(g)*s/2*(c.pt||1),0])}let u=n.em;n.em=c.em||0,o=Ze(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,f,0],[-s/2,f,0],o);for(let d=0;d<l;d++)n.tri([0,f,0],h[d+1],h[d],o);if(n.em=u,c.fr){let d=Ze(c.fr),g=c.fw||.1;for(let x=0;x<l;x++)n.beam([h[x][0]*1.08,f+(h[x][1]-f)*1.08,0],[h[x+1][0]*1.08,f+(h[x+1][1]-f)*1.08,0],g,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,f,0],g,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&Li.Window_Wide_Round1){let f=o/1.2,h=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.6])}if(e===0&&Li.Window_Wide_Flat1){let f=o/1.25,h=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.5])}if(e===1)return q.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){q.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let f="#3fae52",h=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,f),n.beam([0,c*.8,.03],[h,c*.55,.03],.04,f),n.beam([0,c*.55,.03],[-h,c*.3,.03],.04,f),n.beam([0,c*.55,.03],[-h,c*.8,.03],.04,f),n.beam([0,c*.3,.03],[h,c*.12,.03],.04,f),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let f of[-1,1])n.box(f*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&Li.Door_1_Round){let l=o/1.12,f=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,f,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,f,.6]),n.pop();return}if(e===1){q.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),q.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let f=0;f<5;f++){let h=f/5,u=(f+1)/5,d=h*.5,g=u*.5,x=s/2,m=e-h*r,p=e-u*r,y=(M,w,b,v,S=p,I=p)=>{n.quad([t+M,S,i+v],[t+w,I,i+v],[t+w,m,i+v],[t+M,m,i+v],b,[g,g,d,d]),n.quad([t+w,I,i-v-.01],[t+M,S,i-v-.01],[t+M,m,i-v-.01],[t+w,m,i-v-.01],b,[g,g,d,d])},_=f===4;y(-x,0,a,.01,_?p+r*.12:p,_?p-r*.1:p),y(0,x,a,.01,_?p-r*.1:p,_?p+r*.12:p),o&&(y(-x,-x+s*.12,o,.02,_?p+r*.12:p,_?p+r*.07:p),y(x-s*.12,x,o,.02,_?p+r*.07:p,_?p+r*.12:p),(f===1||f===2)&&y(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let f=l/c,h=(l+1)/c,u=x=>r/2*(1-x*.85),d=f*.6,g=h*.6;for(let x of[1,-1]){let m=[f*s,-u(f),x*.008],p=[h*s,-u(h),x*.008],y=[h*s,u(h),x*.008],_=[f*s,u(f),x*.008];x>0?n.quad(m,p,y,_,a,[d,g,g,d]):n.quad(p,m,_,y,a,[g,d,d,g])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=Fe(a,"#3a2413",.45);for(let l of[-1,1]){for(let f of[-1,1])n.box(l*o,0,f*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,Fe(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,f=0;for(;l>0;){for(let h=0;h<l;h++){let u=(h-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(u,c,-s/2+d,0,1,Qt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++f>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let f=l/c,h=r[0]+(a[0]-r[0])*f,u=r[1]+(a[1]-r[1])*f;(l<c||s===t.length-2)&&n.box(h,0,u,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,Fe(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,f=a*(.5+n.r());n.ball(t+Math.sin(c)*l,f*.25,e+Math.cos(c)*l,f,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=je.kaya,r=Fe(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,f=n.r()-.5,h=.26+n.r()*.3,u=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-u);l<2?n.box(f*(t-h),d,(l?1:-1)*i/2,h,u,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,f*(i-h),.09,u,h,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=je.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,f=r+n.r()*(e-.2),h=t+(a-t)*(f-r)/e;n.box(Math.sin(l)*h,f,Math.cos(l)*h,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Qt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=Fe(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])q.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)q.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")q.crate(n,-.2,-.4,.5,.1,.6),q.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Qt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let f=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=f;h++){if(l&&(h===0||h===f))continue;let u=-o/2+h*o/f;for(let d of[-1,1])l?n.box(d*c/2,i,u,.2,.3,r,s,{j:.05}):n.box(u,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let f=0;f<=9;f++){let h=f/9,u=s*Math.cos(h*Qt/2)*(1+.1*Math.sin(h*Qt)*(a.on??1));c.push([f===9?0:u,l*Math.sin(h*Qt/2)+(h>.7?(h-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,f,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+f)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let g of[-1,1])n.beam([g*(s/2-.06),0,r/2],[g*(s/2-.06),a,r/2],.1,t.dark,{n:5});let f=n.kind;n.kind=4;let h=6,u=4,d=g=>a+.55*(1-g)-.22*Math.sin(g*Qt);for(let g=0;g<h;g++)for(let x=0;x<u;x++){let m=-s/2+g*s/h,p=m+s/h,y=x/u,_=(x+1)/u,M=-r/2+y*r*1.06,w=-r/2+_*r*1.06,b=g%2?c:l;n.quad([m,d(_),w],[p,d(_),w],[p,d(y),M],[m,d(y),M],b),n.quad([p,d(_)-.03,w],[m,d(_)-.03,w],[m,d(y)-.03,M],[p,d(y)-.03,M],Fe(b,"#2a1c10",.5))}n.kind=f,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Qt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let f=0;f<l;f++)n.box(r[0]+(a[0]-r[0])*(f+.5)/l,i-.04,r[1]+(a[1]-r[1])*(f+.5)/l,.54,.16+n.r()*.1,.58,Fe(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let f=0;f<l;f++){let h=f/l*6.283,u=(f+1)/l*6.283,d=(g,x,m)=>[Math.sin(g)*x,m,Math.cos(g)*x];f!==l-1&&n.quad(d(h,s*1.05,0),d(u,s*1.05,0),d(u,s*.92,r*.55),d(h,s*.92,r*.55),f%2?a:Fe(a,"#c9b58a",.25)),n.quad(d(h,s*1.12,r*.52),d(u,s*1.12,r*.52),d(u,s*.3,r*.88),d(h,s*.3,r*.88),f%2?a:Fe(a,"#c9b58a",.25)),n.tri(d(h,s*.3,r*.88),d(u,s*.3,r*.88),[0,r*1.15,0],Ze(a)),n.quad(d(h,s*1.13,r*.42),d(u,s*1.13,r*.42),d(u,s*1.13,r*.54),d(h,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}q.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Qt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},Cl=(n,t)=>{let e=[...n];return e.m=je[t],e},fu=n=>n<2?Cl([.2,.115,.062],"kkiremit"):n<3?Cl([.235,.1,.062],"kkiremit"):Cl([.098,.142,.205],"kkiremit"),J2={4:3.42,6:4.62,8:5.66},xa;function Rl(n,t,e,i,s,r,a,o,c,l={}){let f=n;xa&&(n={kit:(x,m,p,y,_,M)=>f.kit(x,m,p,y,_,M,xa)});let h=t/a/2,u=i/3.06,d=Math.min(h,.75),g=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let m=(x+.5)*t/a-t/2,p=o(x),y=[h,u,d];if(p==="kapi"){n.kit("Wall_"+g+"_Door_Flat",m,e,s,0,y);let _=[Math.min(h*1.15,.62),u,d];n.kit("DoorFrame_Flat_WoodDark",m,e,s,0,_),n.kit("Door_1_Flat",m-.51*_[0],e,s+.02,0,_)}else p==="pen"?(n.kit("Wall_"+g+"_Window_Wide_Flat",m,e,s,0,y),n.kit("Window_Wide_Flat1",m,e,s,0,y),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",m,e,s-.1*d,0,[h*.78,u,d])):p==="kemer"?(n.kit("Wall_"+g+"_Window_Wide_Round",m,e,s,0,y),n.kit("Window_Wide_Round1",m,e,s,0,y)):p==="kemerkapi"?(n.kit("Wall_"+g+"_Door_Round",m,e,s,0,y),n.kit("DoorFrame_Round_WoodDark",m,e,s,0,y),n.kit("Door_1_Round",m-.51*h,e,s+.02,0,y)):n.kit(p==="izgara"&&!r?"Wall_Plaster_WoodGrid":p==="L"&&!r?"Wall_Plaster_Straight_L":p==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+g+"_Straight",m,e,s,0,y)}}function Q2(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,u)=>Math.abs(u-o*e/i)<Math.abs(h-o*e/i)?u:h),f=s/J2[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Qt/2,[i/o,f,e/l],{kkiremit:fu(r)});for(let h of[-1,1])n.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*Qt/2,[i/o,f,.6])}function tx(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),f=r/l,h=Math.max(1,Math.round(i/1.45)),u=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,hn("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let p of[-1,1])n.box(0,o-.1,p*(s/2+.06),i+.36,.12,.2,hn("kpervaz",1.05),{j:.03}),n.box(p*(i/2+.06),o-.1,0,.2,.12,s+.36,hn("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:ex(Math.round(((a.dx||0)+i/2)/i*h-.5),h);for(let p=0;p<l;p++){let y=a.tas??(p===0&&e>2&&(l>1||r>1.9)),_=o+p*f,M=p&&!a.duz?.1:0,w=i+M*2,b=s+M*2;for(let[S,I,E,F,B]of[[w,h,b/2,0,1],[w,h,b/2,Qt,0],[b,u,w/2,Qt/2,0],[b,u,w/2,-Qt/2,2]]){let G=(I-1)/2,X=c()*9|0;n.push(0,0,0,F),Rl(n,S,_,f,E,y,I,Y=>p===0&&B===1&&Y===d?"kapi":p===0&&B===2&&a.gd?Math.abs(Y-G)<.6?"kemerkapi":"duz":a.win===0?I>2&&Y===0?"L":I>2&&Y===I-1?"R":"izgara":I>2&&(Y===0||Y===I-1)?p||I>3&&(Y+X)%2?Y?"R":"L":"pen":I<3?I===1||(Y+X)%2?"pen":"izgara":Math.abs(Y-G)%2<.6?"pen":"izgara",0,{kep:e>1&&p===l-1&&B===1}),n.pop()}let v=Math.min(1,f/2.2);for(let S of[-1,1])for(let I of[-1,1])n.kit("Corner_ExteriorWide_Wood",S*w/2,_,I*b/2,0,[.85*v,f/3,.85*v]);M&&n.with("kahsap",()=>{for(let S of[-1,1]){n.box(0,_-.1,S*b/2,w+.16,.16,.18,hn("kahsap",.9),{j:.04}),n.box(S*w/2,_-.1,0,.18,.16,b+.16,hn("kahsap",.9),{j:.04});let I=Math.max(2,h);for(let E=0;E<=I;E++)n.beam([(E/I-.5)*i,_-.42,S*(s/2+.02)],[(E/I-.5)*i,_-.08,S*(b/2+.04)],.1,hn("kahsap",.8))}})}let g=o+r,x=l>1&&!a.duz?.2:0,m=(a.rh??s*.62)*1.12;if(!a.noroof){if(Q2(n,g,i+x,s+x,m,e,a),e>2&&!a.nofin)for(let p of[-1,1])q.finial(n,p*(i/2+.32),g+m+.02,0,p,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let p of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",p*i,g+m*.2,s*.3,-Qt/2,[s*.2,s*.2,s*.2],{kkiremit:fu(e)})}o>.3&&d>=0&&q.steps(n,(d+.5)*i/h-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+m*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+m*.98,-s*.22).toArray()))}var ex=(n,t)=>Math.max(0,Math.min(t-1,n));function nx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,hn("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,hn("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let g of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,g*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,hn("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let g=0;g<c;g++)(d+g)%2===0&&!(r.door&&d===0&&g===0)&&(n.push(0,0,0,d*Qt/2),q.win(n,t,0,0,.7+(g+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,f=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Qt/2);for(let g of[-.42,0,.42])n.beam([g*a,o-.5,a/2*.95],[g*l,o+.04,l/2],.13,hn("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,hn("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,f,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Qt/2),Rl(n,l,o+.12,f,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let g of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,g*l/2,0,[.7,f/3,.7]);let h=o+.12+f,u=l/4.1;n.skel?n.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Qt/4}):n.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[u,u*.8,u],{kkiremit:fu(e)}),n.beam([0,h+5*u,0],[0,h+5.4*u+.9,0],.07,t.dark),q.flag(n,0,h+5.4*u+.65,0,1,.5,t.ban,.4),q.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+f*.5,0).toArray(),1.1])}var Id={get kmoloz(){return Cl([.3,.29,.245],"kmoloz")}};function mo(n,t,e,i,s,r,a,o={}){xa=Id;let c=2*t*Math.tan(Qt/s)*1.01;for(let l=0;l<s;l++){let f=l/s*2*Qt;if(n.push(0,0,0,f),Rl(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let h=f+Qt/s,u=t/Math.cos(Qt/s);n.with("kahsap",()=>n.box(Math.sin(h)*u,e-.02,Math.cos(h)*u,o.dk||.22,i+.04,o.dk||.22,hn("kahsap",.72),{ry:h,j:.05}))}}xa=null}function ix(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),f=s/(2*c),h=r*.9,u=a.base??.4,d=c>3,g=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,f]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,u,18,hn("kmoloz",.88),{cap:1,j:.04})),mo(n,c*.985,u,h,g,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let m=Math.min(x,g-x);return m===(d?2:1)+(g<10,0)||m===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,u+h-.1,0,c+.2,c+.2,.2,g,hn("kahsap",.8),{rot:Qt/g});for(let x=0;x<g*2;x++){let m=(x+.5)/g*Qt,p=c+.5;n.beam([Math.sin(m)*c*.9,u+h+.02,Math.cos(m)*c*.9],[Math.sin(m)*p,u+h-.12,Math.cos(m)*p],.11,hn("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,u+h+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,u+h+x-.1,0,c*.25,c*.2,.32,9,hn("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,u+h+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let m of[-1,1])n.beam([m*.16,u+h*.84,x+.02],[0,u+h*.96,x+.02],.045,"#3fae52");n.em=0,u>.3&&q.steps(n,0,x+.02,1.3,2,t.stone)}}function sx(n,t,e,i,s,r,a,o){xa=Id;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,f=c+l,h=Math.max(1,Math.round(i/1.4)),u=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,g=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,hn("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,c-.1,m*(s/2+.08),i+.4,.12,.2,hn("kpervaz",1),{j:.03}),n.box(m*(i/2+.08),c-.1,0,.2,.12,s+.4,hn("kpervaz",1),{j:.03})}),!a.open){let m=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/i*h+(h-1)/2))),p=l*(d>1?.5:1);for(let y=0;y<d;y++)for(let[_,M,w,b,v]of[[i,h,s/2,0,1],[i,h,s/2,Qt,0],[s,u,i/2,Qt/2,2],[s,u,i/2,-Qt/2,2]]){let S=(M-1)/2;n.push(0,0,0,b),Rl(n,_,c+y*p,p,w,y?0:1,M,I=>!y&&v===1&&I===m?"kemerkapi":a.win===0?"duz":y?(I+v)%2?"kemer":"izgara":v===2?Math.abs(I-S)<.6?"kemer":"duz":(I-Math.max(m,0))%2?"kemer":"duz",0,{}),n.pop()}if(m>=0){let y=(m+.5)*i/h-i/2;n.em=1.5;for(let _ of[-1,1])n.beam([y+_*.16,c+p*.86,s/2+.12],[y,c+p*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&q.steps(n,y,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let m=hn("kahsap",.74);for(let p of[-1,1])for(let y of[-1,1])n.box(p*i/2,c,y*s/2,.3,l,.3,m,{j:.05});for(let p of[-1,1]){n.box(0,f-.14,p*s/2,i+.3,.2,.24,m,{j:.04}),n.box(p*i/2,f-.14,0,.24,.2,s+.3,m,{j:.04});for(let _=1;_<h;_++)a.open||n.box(-i/2+_*i/h,c,p*(s/2+.02),.17,l,.16,m,{j:.06});let y=Math.max(3,h*2);for(let _=0;_<=y;_++)n.beam([(_/y-.5)*i,f+.08,p*s*.4],[(_/y-.5)*i,f-.12,p*(s/2+.42)],.1,m)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let m of[-1,1])n.with("ksiva",()=>n.gfill(m*(i/2-.03),f,0,s,x,hn("ksiva",.98),m)),n.with("kahsap",()=>{let p=hn("kahsap",.74);for(let y of[-1,1])n.beam([m*(i/2+.02),f,y*s*.27],[m*(i/2+.02),f+x*.8,0],.14,p),n.beam([m*(i/2+.02),f+x*.36,y*s*.3],[m*(i/2+.02),f+x*.36,0],.13,p);n.box(m*(i/2+.02),f,0,.16,x,.16,p)});n.gable(0,f,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&q.antler(n,i/2+.5,f+x+.05,0,.66,Qt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,f+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,f+(a.rh??s*.5)*.3+2,-s*.16).toArray()),xa=null}function yn(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&Li.Wall_Plaster_Straight){tx(n,t,l.t??i,a,o,c,l),n.pop();return}let f=Bi(t,l.t??i),h=l.base??.4;if(e===2&&Li.Wall_Plaster_Straight){(l.long??a/o>1.18?sx:ix)(n,t,l.t??i,a,o,c,l,f),n.pop();return}if(e===0){h&&(n.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),q.stones(n,a+.24,h,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),m=c/x,p=Ze("#2a1a0f");if(n.box(0,h,0,a-.1,c,o-.1,p,{j:0}),!l.open)for(let M=0;M<x;M++){let w=Fe(t.wood,t.wood2,n.r()),b=h+M*m;for(let v of[-1,1])n.box(0,b+.015,v*(o/2-.06),a+(M%2?.3:0),m-.03,.16,w,{j:.09}),n.box(v*(a/2-.06),b+.015,0,.16,m-.03,o+(M%2?0:.3),w,{j:.09})}for(let M of[-1,1])for(let w of[-1,1])n.box(M*a/2,h,w*o/2,.26,c+.05,.26,t.dark,{j:.1});let y=l.rh??o*.62,_=h+c;if(!l.noroof){for(let M of[-1,1]){n.gfill(M*(a/2-.02),_,0,o,y,t.wood2,M);for(let w=0;w<4;w++){let b=(w-1.5)*o/5;n.box(M*(a/2+.02),_,b,.06,Math.max(.1,y*(1-Math.abs(b)/(o/2))-.08),.07,t.dark)}n.box(M*(a/2+.02),_-.06,0,.14,.16,o,t.dark)}if(n.gable(0,_,0,a,o,y,f,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let M of[-1,1])q.finial(n,M*(a/2+.4),_+y+.1,0,M,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),n.box(0,h,0,a,c,o,x,{tp:.96,j:.03});for(let p=0;p<0;p++){let y=n.r()*4|0,_=n.r()-.5,M=.3+n.r()*.3,w=h+n.r()*(c-.3),b=1-.04*(w-h)/c;y<2?n.box(_*(a-M)*b,w,(y?1:-1)*o/2*b,M,.17,.05,x,{j:.14}):n.box((y===2?1:-1)*a/2*b,w,_*(o-M)*b,.05,.17,M,x,{j:.14})}let m=h+c;if(!l.open){let p=Math.round(a/.8);for(let y=0;y<p;y++)for(let _ of[1])n.beam([(y-(p-1)/2)*.8,m-.5,_*o/2*.9],[(y-(p-1)/2)*.8,m-.5,_*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,m-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,m-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,m+.02,0,a*.96,.1,o*.96,Fe(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[p,y,_,M]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(p*(a*.48-.1),m,y*(o*.48-.1),_,.32,M,x,{j:.04});i>1&&!l.nocren&&q.crenel(n,a*.96-.2,o*.96-.2,m+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(h,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),q.stones(n,a+.2,x,o+.2,30,t.stone);let m=h+c-x;l.open||n.box(0,x,0,a-.06,m,o-.06,t.wall,{j:.02});let p=t.dark,y=x,_=x+m;for(let b of[-1,1])for(let v of[-1,1])n.box(b*a/2,y,v*o/2,.24,m,.24,p);let M=Math.max(2,Math.round(a/1.5));for(let b of[-1,1]){for(let v of[y,_-.16,y+m*.5])v!==y+m*.5&&(n.box(0,v,b*o/2,a+.12,.17,.16,p),n.box(b*a/2,v,0,.16,.17,o+.12,p));for(let v=1;v<M;v++)n.box(-a/2+v*a/M,y,b*o/2,.15,m,.13,p);for(let v of[-1,1])n.beam([v*(a/2-.1),y+.1,b*o/2],[v*(a/2-a/M+.1),_-.1,b*o/2],.12,p),n.beam([b*a/2,y+.1,v*(o/2-.1)],[b*a/2,_-.1,v*.2],.12,p)}let w=(l.rh??o*.5)*1.25;if(!l.noroof){for(let b of[-1,1]){n.gfill(b*(a/2-.03),_,0,o,w,t.wall,b);for(let v of[-1,1])n.beam([b*a/2,_,v*o*.25],[b*a/2,_+w*.75,0],.12,p);n.box(b*a/2,_,0,.14,w,.14,p),n.box(b*(a/2+.01),_-.05,0,.17,.18,o+.1,p)}n.gable(0,_,0,a,o,w,f,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&q.antler(n,a/2+.45,_+w+.05,0,.62,Qt/2)}}else{let x=(a+o)/4,m=a/(2*x),p=o/(2*x);n.push(0,0,0,0,[m,1,p]);let y=c*.9;n.cyl(0,0,0,x+.12,x,h+y,16,t.stone,{j:.1}),l.open||q.rstones(n,x+.06,h+y,x*24|0,t.stone,0,x);for(let _=0;_<12;_++){let M=(_+.5)/12*6.283;n.box(Math.sin(M)*(x+.02),h*.3,Math.cos(M)*(x+.02),.2,h*.7+y,.2,t.dark,{ry:M,j:.1})}if(n.cyl(0,h+y-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let _=l.rh??x*.82;n.croof(0,h+y+.02,0,x+.62,_,Math.round(x*9),f,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+y-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,h+y+_-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,h+y+_+.3,0).toArray())}n.pop()}let u=e===2&&(l.long??a/o>1.18),d=u?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,g=h;if(l.door!==0&&!l.open&&(q.door(n,t,e,l.dx||0,e===2&&!u?.1:g,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&q.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=g+c*.42,m=Math.min(.55,c*.3);if(e===2&&!u)for(let p of[-.95,.95,-1.75,1.75])q.win(n,t,e,Math.sin(p)*(a/2+.08),x,Math.cos(p)*(o/2+.08),p,m,m*1.1);else{let p=Math.floor((a-1.4)/1.5),y=l.fl||1;for(let _=0;_<y;_++)for(let M=0;M<p;M++){let w=M%2?1:-1,b=w*(1.1+(M>>1)*1.45);Math.abs(b)<a/2-.3&&q.win(n,t,e,b,g+c/y*(_+.4),d,0,m,m*1.15)}for(let _ of[-1,1])for(let M=0;M<y;M++)o>2&&q.win(n,t,e,_*(a/2+.03)*(e===1?.985:1),g+c/y*(M+.4),0,_*Qt/2,m,m*1.15)}}l.chim&&(e!==2||u)&&q.chim(n,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function Ms(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&Li.Wall_Plaster_Straight){nx(n,t,i,a,o,c),c.door&&q.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),q.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,f=o*.2;for(let h of[-1,1])for(let u of[-1,1])n.beam([h*l,f,u*l],[h*l*.82,o,u*l*.82],.2,t.dark);for(let h=0;h<3;h++){let u=f+(o-f)*h/3,d=f+(o-f)*(h+1)/3,g=1-.18*h/3,x=1-.18*(h+1)/3;for(let[m,p]of[[0,1],[0,-1],[1,1],[1,-1]]){let y=(_,M,w)=>m?[p*l*w,M,_*l*w]:[_*l*w,M,p*l*w];n.beam(y(-1,u,g),y(1,d,x),.1,t.wood2),n.beam(y(1,u,g),y(-1,d,x),.1,t.wood2),n.beam(y(-1,d,x),y(1,d,x),.13,t.wood)}}n.box(0,f,0,l*1.86,o-f,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let u of[-1,1])n.box(h*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])n.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Bi(t,i),{n:4,rot:Qt/4});for(let h=0;h<4;h++){let u=Qt/4+h*Qt/2;n.beam([Math.sin(u)*a*2.28,o+1.52,Math.cos(u)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),q.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),q.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&q.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),f=a*1.25;n.box(0,0,0,f*2.1,.45,f*2.1,t.stone2,{j:.03}),n.box(0,.3,0,f*2,l,f*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,f*2.06,.12,f*2.06,t.wall),q.crenel(n,f*1.85,f*1.85,l+.4,t.wall,.3,.22);for(let u=0;u<4;u++)q.win(n,t,e,Math.sin(u*Qt/2)*f*1,l*.62,Math.cos(u*Qt/2)*f*1,u*Qt/2,.34,.45);let h=a*.78;n.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:Qt/8});for(let u=0;u<4;u++)q.win(n,t,e,Math.sin(u*Qt/2)*h*.86,o*.74,Math.cos(u*Qt/2)*h*.86,u*Qt/2,.3,.42);n.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:Qt/8});for(let u=0;u<16;u++){let d=u/16*6.283;n.cyl(Math.sin(d)*h*1.22,o+.38,Math.cos(d)*h*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:Qt/8,bot:1});for(let u=0;u<8;u++){let d=u/8*6.283;n.cyl(Math.sin(d)*h*.8,o+.7,Math.cos(d)*h*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),q.dome(n,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,f=t.dark;if(Li.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,hn("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,hn("kmoloz",.9),{cap:1,j:.04})});let u=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<u;d++)mo(n,a*1.02,.3+d*(l-.3)/u,(l-.3)/u,8,1,g=>g===0&&!d&&c.door?"kemerkapi":(g+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),q.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let u=0;u<4;u++){let d=Qt/4+u*Qt/2,g=Math.sin(d),x=Math.cos(d);n.beam([g*a*1.75,-.1,x*a*1.75],[g*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([g*a*1.32,o*.43,x*a*1.32],[g*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let m=d+Qt/2;n.beam([g*a*1.34,o*.5,x*a*1.34],[Math.sin(m)*a*1.38,o*.92,Math.cos(m)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(m)*a*1.34,o*.5,Math.cos(m)*a*1.34],[g*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;n.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let u of[-1,1]){n.box(0,o+.14,u*h*1.1,h*2.3,.5,.1,t.wood),n.box(u*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),n.box(0,o+.62,u*h*1.1,h*2.4,.1,.16,f),n.box(u*h*1.1,o+.62,0,.16,.1,h*2.4,f);for(let d of[-1,1])n.box(u*h,o,d*h,.16,1.75,.16,f)}c.fire!==0&&q.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,h*1.95,h*1.35,4,Bi(t,i),{n:4,rot:Qt/4}),i>1&&q.antler(n,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&Li.Wall_Plaster_Straight)&&q.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var rx={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(yn(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Qt/2),yn(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),q.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,hn("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,hn("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Qt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])q.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Qt/2),yn(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])Ms(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(h,u,d,g,x)=>{for(let m=0;m<g;m++){let p=(m-(g-1)/2)*x;n.push(h,.5,u,d),q.arch(n,p,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let y of[-1,1])n.cyl(p+y*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(h,u,d,g)=>{n.push(h,d,u,0,g),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)q.arch(n,Math.sin(x*Qt/2)*.5,.15,Math.cos(x*Qt/2)*.5,.3,.6,x*Qt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),q.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,u,d,g]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(h,2.86,u,d,.22,g,t.wall);let l=i>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(h*r/2,0,h*Qt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),q.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),q.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),q.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let f=4.4;n.cyl(0,f,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)q.arch(n,Math.sin(h*.6283)*1.98,f+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(q.dome(n,0,f+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),q.dome(n,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let h of[-1,1])for(let u of[-2,1.6])c(h*2.1,u,4.38,.85);if(i>4)for(let h of[-1,1])Ms(n,t,1,i,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])q.palmPot(n,h*2,a/2+1.1),q.palmPot(n,h*4.2,a/2+.8)}else{yn(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Qt/2,4.1,0],[-Qt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Qt/2),n.gable(0,2,0,2.6,2.7,1.5,Bi(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,q.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,q.steps(n,0,1.2,2,3,t.stone),i>1&&q.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,q.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)q.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])Ms(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])q.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&q.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&q.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){yn(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),Ms(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Qt/2),yn(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){yn(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),q.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),q.steps(n,0,2.8,2.2,3,t.stone),q.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),q.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else yn(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Ms(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&yn(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])q.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])q.lamp(n,t,r*3.4,3.2,r<0?0:Qt)},tower(n,t,e,i){Ms(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),q.barrel(n,1.7,.8),q.crate(n,-1.7,.7,.6,.3),i>2&&q.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),q.push,n.push(2.7,0,-.4),q.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&Li.Wall_Plaster_Straight?(mo(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),mo(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):q.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)q.win(n,t,e,2.7+Math.sin(c*Qt/2+.3)*1.2,r*.62,-.4+Math.cos(c*Qt/2+.3)*1.2,c*Qt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,f,h)=>{a.push(0,0,0,0,1,l,f);for(let u=0;u<18;u++){let d=u/18*6.283,g=(u+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(g)*c,0,Math.cos(g)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Qt/2,0,"#c9912f"),o(.82,.5,Qt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),q.lamp(n,t,1.4,2.9,0),i>2&&q.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Bi(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),q.flag(n,c,3,l,1.15,.75,r[a%6],.25)}q.lamp(n,t,-1.6,3,Qt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),yn(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let u of[-1,1])for(let d of[-1,1])n.box(u*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let f=n.kind;n.kind=4;for(let u=0;u<6;u++){let d=-.95+u*.3167,g=d+.3167;n.quad([d,1.42,.95],[g,1.42,.95],[g,2.05,-.6],[d,2.05,-.6],l[u%2]),n.quad([g,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[g,2.01,-.6],Fe(l[u%2],"#000",.4)),n.quad([d,1.2,.97],[g,1.2,.97],[g,1.42,.95],[d,1.42,.95],l[u%2])}n.kind=f;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)n.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,h,{d:0,j:.2});n.pop()}q.crate(n,-1,1.1,.55,.4),q.barrel(n,.9,1.2,.9),q.sack(n,.2,1.6,.36),q.sack(n,-.25,1.3,.32),i>1&&q.cart(n,.1,3.2,.7,"#c07a35"),q.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),yn(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),q.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),q.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),q.awning(n,t,3.1,-1,1.7,1.9,1.7,Qt/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])q.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),q.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),q.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(q.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Bi(t,i)),n.pop(),e===0)q.shield(n,3.3,1.2,.5),q.shield(n,3.6,.4,.8,"#a8432f");else{q.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),q.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Qt,1]),q.barrel(n,2.7,2,.95),e!==1&&q.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&q.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),yn(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&yn(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?q.crate(n,c,l,.62,n.r()):q.barrel(n,c,l),a>5&&q.crate(n,c-o*.1,l,.5,n.r(),.62)}q.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(q.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),q.pot(n,-2.9,2.2,1.1)),i>1&&q.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,f=a?1.9:2.5+i*.16;n.push(o,0,c);for(let h=0;h<6;h++){let u=h/6*6.283;n.beam([Math.sin(u)*l*.8,0,Math.cos(u)*l*.8],[Math.sin(u)*l*.8,.6,Math.cos(u)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let u=h/14*6.283;n.box(Math.sin(u)*l,.69,Math.cos(u)*l,l*.46,f,.14,t.wood2,{ry:u,j:.16})}n.cyl(0,.69,0,l,l,f,12,t.dark);for(let h of[.3,.72])n.cyl(0,.69+f*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),f,14,e===1?t.wall:t.stone,{j:.05}),e===2&&Li.Wall_Plaster_Straight?mo(n,l*1.02,.69,f,8,1,()=>"duz",{dk:.16}):e===2?q.rstones(n,l+.02,f,34,t.stone,.69):n.cyl(0,.69+f*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?q.dome(n,0,.69+f,0,l*.95,t.wall,{n:14}):n.croof(0,.66+f,0,l+.5,l*1.15,16,Bi(t,i),{bell:1,kind:e===2?3:1}),q.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let u=h/5;n.beam([-.22,.72*(1-u),l+.1+.85*u],[.22,.72*(1-u),l+.1+.85*u],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)q.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&q.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(h,u,d,g)=>{n.push(h,0,u,g),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let m=0;m<x;m++)n.box(-d/2+(m+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},f=(h,u,d,g)=>{n.push(h,0,u),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,g,d*2,t.wall,{tp:.97,j:.02}),n.box(0,g+.4,0,d*2+.12,.14,d*2+.12,t.wall),q.crenel(n,d*1.9,d*1.9,g+.5,t.wall,.32,.24);for(let x=0;x<4;x++)q.win(n,t,1,Math.sin(x*Qt/2)*d*.99,g*.62,Math.cos(x*Qt/2)*d*.99,x*Qt/2,.38,.5);n.pop()};l(0,a,2*r,Qt),l(-r,(a+o)/2,o-a,-Qt/2),l(r,(a+o)/2,o-a,Qt/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);f(-1.6,-3,1.5,i>2?4.3:3);for(let h of[-1,1])f(h*r,o,.85,c+.8),f(h*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),q.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),q.crenel(n,2.6,.9,c+1.45,t.wall),q.tent(n,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])q.cloth(n,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");q.dummy(n,-2.6,1.2,.3),q.target(n,3.4,1.7,-.6),q.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),q.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Qt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);q.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),q.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Qt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])q.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),q.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),q.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),q.target(n,3.5,.1,-.55),q.target(n,3.6,1.3,-.7),i>1&&q.target(n,3.5,2.5,-.9),q.dummy(n,-2.6,2.4,.3),q.rack(n,t,-.9,1.3,.1),q.banner(n,t,-1.2,4.7,2.9,.9),i>1&&q.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&Ms(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),yn(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Qt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Qt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&Ms(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])q.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),q.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),q.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),q.dummy(n,-2.9,1.7,.3),q.dummy(n,-1.7,2.6,-.2),q.target(n,3.2,1,-.5),i>1&&q.target(n,2,.9,-.2),q.rack(n,t,.3,.9,0),i>2&&q.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),q.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])q.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&q.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Bi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),q.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),q.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&q.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&q.hay(n,3,.6,.95),q.bale(n,-3.1,.5,.4),q.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Bi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);q.wheel(n,-.4,.95,-.5,.3),q.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])q.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),q.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Qt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])q.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,q.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),q.push,n.push(0,0,1.2),q.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),q.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),q.barrel(n,1.7,1.4,.8),q.lamp(n,t,-1.6,1.7,Qt,1.6),i>2&&q.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?yn(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(yn(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),q.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):yn(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?q.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Bi(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])q.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Fe(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Qt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Qt+(r-(s-1)/2)*.52;q.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+Qt);let l=n.kind;n.kind=4;let f=r%2?"#e8dcc0":t.ban,h=.95,u=1.15,d=1.5;for(let g of[-1,1]){let x=[g*h,0,u],m=[g*h,0,-u],p=[0,d,-u],y=[0,d,u];n.quad(x,m,p,y,n.j(f,.03)),n.quad(y,p,m,x,n.j(f,.03))}n.tri([h,0,-u],[0,d,-u],[-h,0,-u],Fe(f,"#000",.2)),n.tri([-h,0,u],[-.18,0,u],[0,d,u],Ze(f)),n.tri([.18,0,u],[h,0,u],[0,d,u],Ze(f)),n.tri([-.18,0,u-.02],[.18,0,u-.02],[0,d,u-.02],Ze("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),yn(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,f=1.55;r.beam([a,Math.sin(c)*f,Math.cos(c)*f],[a,Math.sin(l)*f,Math.cos(l)*f],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*f,Math.cos(c)*f],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),q.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&q.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Qt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),yn(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Qt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),q.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&q.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Qt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();q.lamp(n,t,-5.6,1.1,Qt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),q.rstones(n,1.55,.8,30,"#ab6a50"),q.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let f=0;f<c;f++)for(let h=0;h<4;h++)for(let u=0;u<2;u++)n.box((h-1.5)*.34,f*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Bi(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),q.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Qt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),yn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,f=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,f,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,q.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Fe(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,Fe(s,"#fff",.2)),q.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Qt,1],[.9,1.8,2.6,1]),i>2&&q.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){uu(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){uu(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){uu(n,t,e,i,4.4,3.2,2)}};q.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function uu(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",f=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,u=.55+i*.09;for(let g=0;g<h;g++){let x=-c+.95+g*(c*2-1.3)/(h-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let m=Math.round(o*2/.26*u);for(let p=0;p<m;p++){let y=-o+.25+(p+n.r()*.7)*(o*2-.5)/m;if(a===0&&y<-o+3&&x<-c+3||a===1&&y>-1.7&&y<3.6&&x<-c+3.2)continue;let _=(.55+i*.06)*(.8+n.r()*.4),M=n.r()*3,w=Math.cos(M)*.13,b=Math.sin(M)*.13,v=Fe(f[0],f[1],n.r()),S=Fe(v,l,.5);for(let[I,E]of[[w,b],[-b,w]]){let F=[y-I,.1,x-E],B=[y+I,.1,x+E],G=[y+I*1.25,.1+_,x+E*1.25],X=[y-I*1.25,.1+_,x-E*1.25],Y=[0,1,.25],pt=n.ao,N=n.kind;n.ao=0,n.kind=2,n.tri(F,B,G,[S,S,v],Y,Y,Y,[0,0,.28]),n.tri(F,G,X,[S,v,v],Y,Y,Y,[0,.28,.28]),n.tri(B,F,X,[S,S,v],Y,Y,Y,[0,0,.28]),n.tri(B,X,G,[S,v,v],Y,Y,Y,[0,.28,.28]),n.ao=pt,n.kind=N}}}if(q.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),q.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),yn(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),q.hay(n,o-.8,-c+.5,1);else if(a===1){let g=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,g,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,g,12,t.wall,{j:.04}),e===2&&q.rstones(n,1.28,g,40,t.stone,0,.9)),q.door(n,t,e,0,0,1.22,0,.7,1.15),q.win(n,t,e,0,g*.6,1.05,0,.36,.45),e===1?q.dome(n,0,g,0,.95,t.trim,{n:12}):n.croof(0,g-.05,0,1.2,1.2,12,Bi(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,g*.97,1.35],[0,0,1],.7);for(let m=0;m<4;m++){x.push(0,0,0,0,1,0,m*Qt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let y=0;y<6;y++)x.box(.24,.55+y*.3,.02,.5,.05,.04,t.wood);let p=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=p,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,g*.97,.6],[0,g*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let m=0;m<12;m++){let p=m/12*6.283;n.box(Math.sin(p)*.8,0,Math.cos(p)*.8,.43,2.5,.12,t.wood2,{ry:p,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let m of[.5,1.5])n.cyl(0,m,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),q.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let m=0;m<4;m++){let p=m*1.571+.8;n.beam([Math.sin(p)*.6,0,Math.cos(p)*.6],[Math.sin(p)*.6,.5,Math.cos(p)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let g=0;g<2+(i>>1);g++)q.hay(n,o-.9-g*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&q.sack(n,1.5,c+.9,.36)}function ax(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),q.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),q.crate(n,e*.4,-.2,.45,.3)}function ks(n,t,e,i,s){let r=di[t],a=new On(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,f,h)=>{let u=new On(5);return u.ao=0,a.subs.push({g:u,p:a.at(...l),ax:f,sp:h,m:a.m.clone()}),u};let o=Ar(e),c=Ld(n);return a.t=o,c&&(cx(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(ax(a,r,i*.62),a.workers=[]):(a.skel=!!s,rx[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],q.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var Pd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},ox=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],Ld=n=>n==="main"?.34:Pd[n]?.2:0;function cx(n,t,e,i,s){let r=ox[e][Pd[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=Ld(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,f=hn(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let u=0;u<c;u++)for(let d=0;d<c;d++){let g=-o+u*2*o/c,x=g+2*o/c,m=-o+d*2*o/c,p=m+2*o/c,y=Math.max(1,Math.round(2*o/4.6)),_=u/c*y,M=(u+1)/c*y,w=(1-d/c)*y,b=(1-(d+1)/c)*y;n.quad([g,a,p],[x,a,p],[x,a,m],[g,a,m],f,0,[[_,b],[M,b],[M,w],[_,w]])}n.kind=0;for(let[u,d,g]of[[0,o,0],[o,0,Qt/2],[0,-o,Qt],[-o,0,-Qt/2]]){n.push(u,0,d,g);let x=Math.round(2*o/1.05);for(let m=0;m<x;m++){let p=2*o/x;n.with(e===1?r==="z1a"&&m%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(m+.5)*p,-.1,-.04,p-.04,a+.08+n.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[u,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let g=0;g<4;g++){let x=g*1.571+.4;n.box(u*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let u=0;u<3;u++)n.box(0,0,o+.55-u*.25,1.7,.08+u*.07,.28,t.stone);else q.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let u=0;u<9;u++){let d=u*.7+.3,g=o*(1+n.r()*.15);n.ball(Math.sin(d)*g,.1,Math.cos(d)*g,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function Dd(n,t,e,i){let s=di[n],r=new On(77+n),a=Ar(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),f=120,h=e.gate,u=[];for(let x=0;x<=f;x++){let m=h+e.gap+(6.28318-2*e.gap)*x/f,p=l(m);u.push([p[0],c(p[0],p[1]),p[1],m])}let d=[.9,2.1,2.5,3,3.4,3.8][a],g=a<3&&n!==1||!a;for(let x=0;x<f;x++){let m=u[x],p=u[x+1],y=p[0]-m[0],_=p[2]-m[2],M=Math.hypot(y,_),w=Math.atan2(-_,y),b=Math.min(m[1],p[1])-.3;if(r.push((m[0]+p[0])/2,b,(m[2]+p[2])/2,w),a)if(g){let v=Math.round(M/.42);for(let S=0;S<v;S++){let I=-M/2+(S+.5)*M/v,E=d+.3+r.r()*.25;r.cyl(I,0,0,.23,.2,E,6,r.j(s.wood,.16)),r.cyl(I,E,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,M,.14,.1,s.dark),r.box(0,d*.85,-.2,M,.14,.1,s.dark),r.box(0,d*.45,.22,M,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,M+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,S=2.1;r.box(0,0,0,M+.12,d+.3,S,v,{j:.05,tz:.86,tp:1});for(let E=0;E<(n===1?5:11);E++){let F=(r.r()-.5)*(M-.3),B=.2+r.r()*(d-.3);for(let G of[1,-1])r.r()<.7&&r.box(F,B,G*S/2*(1-.14*B/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,M+.1,.16,S*.96,s.trim),r.box(0,d+.28,0,M+.1,.12,S*.95,n===1?s.stone:s.stone2);let I=Math.max(1,Math.round(M/.8));for(let E=0;E<I;E++){let F=-M/2+(E+.5)*M/I;n===0?(r.cyl(F-.2,d+.3,S*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(F-.2,d+1.15,S*.38,.13,0,.25,5,s.wood2),r.cyl(F+.18,d+.3,S*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(F+.18,d+1.05,S*.38,.13,0,.25,5,s.wood2)):n===1?r.box(F,d+.36,S*.38,.44,.5,.26,v,{tp:.7}):r.box(F,d+.36,S*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-S*.4,M,.3,.1,n===1?v:s.wood,{})}else if(r.box(-M/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,M,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let m of x){let p=m/8*6.28318,y=l(p),_=c(y[0],y[1])-.3;if(r.push(y[0],_,y[1],0),g)Ms(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),q.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let M=0;M<8;M++){let w=M/8*6.283;r.box(Math.sin(w)*1.35,d+1.4,Math.cos(w)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),q.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else Ms(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(h),m=c(x[0],x[1])-.3,p=2.2;r.push(x[0],m,x[1]);let y=g?s.wood:n===1?s.wall:s.stone,_=d+1.6;for(let M of[-1,1]){if(r.push(M*(p+.5),0,0),n===2&&!g)r.cyl(0,0,0,1.45,1.25,_,14,y,{j:.08}),q.rstones(r,1.42,_,60,y,0,1.25),r.cyl(0,_,0,1.5,1.5,.25,14,s.wood2,{cap:1}),q.brazier(r,0,0,.5,1.5,_+.2);else{if(r.box(0,0,0,2.2,_,2.3,y,{j:.04,tp:.94}),g)for(let w=0;w<6;w++)for(let b of[-1.12,1.12])r.box(-.95+w*.38,0,b,.3,_,.14,s.wood2,{j:.14});else q.stones(r,2.2,_,2.3,n===1?26:60,y);if(n===1&&!g)r.box(0,_-.7,0,2.24,.2,2.34,s.trim),q.crenel(r,2,2.1,_,y),q.dome(r,0,_,0,.72,s.gold,{n:14});else{r.box(0,_,0,2.5,.16,2.6,s.wood2);for(let w of[-1,1])for(let b of[-1,1])r.box(w*1.05,_,b*1.1,.16,1.2,.16,s.dark);for(let w of[-1.2,1.2])r.box(0,_+.1,w,2.4,.5,.1,s.wood);r.croof(0,_+1.2,0,1.95,1.5,16,g?s.low:s.roof,{bell:1,kind:1})}}q.cloth(r,0,_-.5,1.32,1,2,s.ban,s.trim),r.pop(),q.brazier(r,M*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,p*2-.8,_-2.9,1.5,y,{bot:1,j:.03}),n===0||g?r.gable(0,_-.3,0,p*2-1,2,1.1,g?s.low:s.roof,{trim:s.trim,e:.25}):q.crenel(r,p*2-1,1.4,_-.3,y);for(let M of[-1,1]){r.push(M*(p-.75),.3,-.7,M*-1.25);for(let w=0;w<4;w++)r.box(-M*(.2+w*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let M=0;M<6;M++)r.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var lx=["#e8b48a","#c98c5c","#dfa87c"],du=class extends On{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function hx(n,t){let e=new du(3+t),i=di[t],s=i.ban,r=lx[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=je.duz;let c=(g,x)=>{for(let[m,p]of[[-1,1],[1,2]])e.part(p,()=>{e.box(m*.11,.1,0,.15,.44,.17,g,{j:0}),e.box(m*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(g,x,m)=>{for(let[p,y,_]of[[-1,3,x],[1,4,m]])e.part(y,()=>{e.box(p*.3,.62,0,.13,.38,.15,g,{j:0}),e.ball(p*.3,.58,.01,.08,r,{d:0,j:0}),_&&_(p*.3)})},f=(g=1.3)=>{e.ball(0,g,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,g-.03,.19,.05,.06,.05,Fe(r,"#a05a30",.3),{j:0})},h=(g,x=o)=>{e.box(0,.5,0,.42,.56,.28,g,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},u=(g=1.36)=>{if(t===0)e.cyl(0,g,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,g-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,g-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,g-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,g+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,g,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,g+.06,0],[x*.36,g+.16,0],.08,"#efe6cf"),e.beam([x*.36,g+.16,0],[x*.38,g+.34,0],.06,"#efe6cf",{tp:.3})}},d=g=>{e.push(g-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,g=>{e.beam([g,.56,.05],[g,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(g,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),f(),u(),e.box(0,.62,-.19,.4,.5,.04,Fe(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),h(Fe(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,g=>{e.beam([g,.1,.12],[g,1.95,.12],.05,"#8a5c34"),e.box(g,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(g,1.7,.12,.02,.2,.02,s,{j:0})}),f(),u();else if(n==="arc"){c("#7d6a4c","#5b3f28"),h(Fe(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",g=>{for(let m=0;m<6;m++){let p=(m/6-.5)*2.4,y=((m+1)/6-.5)*2.4;e.beam([g,.62+Math.sin(p)*.55,.1+Math.cos(p)*.24],[g,.62+Math.sin(y)*.55,.1+Math.cos(y)*.24],.05,"#7a4a24")}e.beam([g,.11,.18],[g,1.13,.18],.015,"#efe6cf")}),f(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let g=0;g<3;g++)e.beam([-.1+g*.04,1.1,-.22],[-.16+g*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let g=["#8a5a34","#c9b190","#5a3a26"][t],x=Fe(g,"#1c120a",.55);for(let[m,p,y]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(y,()=>{e.beam([m,.78,p],[m,.1,p],.15,g,{tp:.7}),e.box(m,0,p+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,g,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,g,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,g,{d:.27,tp:.7});for(let m of[-1,1])e.box(m*.07,1.78,.92,.05,.14,.05,g,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let m of[-1,1])e.box(m*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),f(),u(),e.pop()}else if(n==="sheep"){for(let[g,x,m]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(m,()=>e.box(g,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let g=+n[1];e.kind=9,g===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),g===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,g===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,f(),g===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function ux(n,t,e,i,s){let r=new ti(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new Nn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Mr),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var kd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},Ud={},fx=n=>Ud[n]||(Ud[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Jt(n)));function Nd(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=_i(5+t),f=[],h=new Ne,u=new pn,d=new et(0,1,0),g=new et,x=new et,m={},p={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let N in p){let it=hx(N,t);N[0],m[N]=ux(n,it,e,p[N]),m[N].list=[]}let y=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],_=new Jt,M=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],w=N=>{let it=[],L=0;for(let U=0;U<N.length;U++){let ot=N[U],Z=N[(U+1)%N.length],ut=Math.hypot(Z[0]-ot[0],Z[1]-ot[1]);it.push([ot,Z,ut,L]),L+=ut}return{o:it,s:L}},b=M.map(w),v=(N,it)=>{it=(it%N.s+N.s)%N.s;for(let[L,U,ot,Z]of N.o)if(it<=Z+ot){let ut=(it-Z)/ot;return[L[0]+(U[0]-L[0])*ut,L[1]+(U[1]-L[1])*ut,Math.atan2(U[0]-L[0],U[1]-L[1])]}return[N.o[0][0][0],N.o[0][0][1],0]},S=(N,it)=>(m[N].list.push(it),f.push(it),it.k=N,it.ph=l()*6.28,it.s=it.s||1,it),I=1.12;for(let N=0;N<34;N++){let it=b[N%b.length];S(["v0","v1","v0"][N%3],{lp:it,d:l()*it.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:I*(.94+l()*.1),c:y[N%5]})}for(let N=0;N<16;N++){let it=N>>1,L=N%2?.62:-.62;S(N<4?"cav":N<10?"inf":"spr",{lp:b[0],d:-(it*(N<4?2.3:1.35))-(N>=4?1.9:0)+20,v:1.55,off:L,s:N<4?1.2:1.25,sync:1})}for(let N=0;N<20;N++)S(N<12?"inf":"arc",{x:-20+N%4*1.35-(N<12,0),z:28.4+(N>>2)*1.25,ry:0,drill:N<12?1:0,s:1.22,sync:1});for(let N=0;N<9;N++)S("cav",{x:-31.4+N%3*1.9,z:28.6+(N/3|0)*2.5,ry:0,s:1.15});for(let N=0;N<12;N++)S("spr",{x:15.6+N%4*1.35,z:28.6+(N>>2)*1.35,ry:0,s:1.22,sync:1});for(let N=0;N<18;N++){let it=(N+.5)/18*6.283,L=a.at(it);Math.abs(L[0])<6&&L[1]>30||S(N%3?"spr":"arc",{wall:it,v:.0022*(N%2?1:-1),s:1.15})}for(let N of[-1,1])S("spr",{x:N*2.1,z:40.4,ry:0,s:1.25}),S("inf",{x:N*3.3,z:7.9,ry:0,s:1.25});for(let N=0;N<8;N++)S("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let E=0,F=[],B=300,G=new Float32Array(B*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new Nn(G,4));let X=new ke(i,s);X.frustumCulled=!1,X.renderOrder=2,n.add(X);let Y=0;return{workers(N){m.v2.list=m.v2.list.filter(it=>!it.wk),f.splice(0,f.length,...f.filter(it=>!it.wk)),N.forEach(([it,L,U,ot],Z)=>S("v2",{x:it,z:L,ry:U,y:ot,wk:1,s:I,c:y[Z%5]}))},wallH(N){Y=N},tick(N,it){let L=0;for(let U in m){let ot=m[U],Z=ot.list,ut=kd[U]&&c?c(kd[U]):null;if(ot.m.count=ut?0:Z.length,ut&&ut.bas(),Z.forEach((D,lt)=>{let tt=D.x,xt=D.z,K=D.ry||0,P=D.y||0,rt=0,W=0,H=0;if(D.lp){D.d+=D.v*it;let At=v(D.lp,D.d),Ot=D.v<0?Math.PI:0;D.a==null&&(D.a=At[2]+Ot);let Zt=At[2]+Ot-D.a;Zt=Math.atan2(Math.sin(Zt),Math.cos(Zt)),D.a+=Zt*Math.min(1,it*5),K=D.a,tt=At[0]+Math.cos(At[2])*D.off,xt=At[1]-Math.sin(At[2])*D.off,rt=.55,H=Math.abs(D.v)*(U==="cav"?4.6:5.6)}else if(D.wall!=null){D.wall+=D.v*it;let At=a.at(D.wall),Ot=a.at(D.wall+.002*Math.sign(D.v));Math.abs(At[0])<6&&At[1]>30&&(D.v=-D.v),tt=At[0],xt=At[1],K=Math.atan2(Ot[0]-At[0],Ot[1]-At[1]),P=Y,rt=.4,H=5}else D.wk?W=1:D.drill?W=.7:D.gr&&(rt=0);if(P+=D.wk||D.drill||D.lp?0:Math.abs(Math.sin(N*1.6+D.ph))*.02,ut){let At=D.ph*.4,Ot=D.wk?0:D.drill||U==="arc"&&!D.lp&&D.wall==null?(N+(D.drill?0:(lt>>2)*.35))%2.5:9;ut.ekle(tt,(D.y||0)+(D.wall!=null?Y:0)+.04,xt,K,D.s*.86,D.wk?"sal":D.lp||D.wall!=null?"yur":Ot<1.35?"sal":D.drill?"haz":"dur",D.lp||D.wall!=null?N*Math.max(.75,Math.abs(D.v)*.62)+(D.sync?0:At):D.wk?N+D.ph:Ot<1.35?Ot:N+At,D.c?fx(D.c):null)}else ot.m.setMatrixAt(lt,h.compose(g.set(tt,P+.04,xt),u.setFromAxisAngle(d,K),x.setScalar(D.s)));let ht=D.sync?0:D.ph;ot.an[lt*4]=ht,ot.an[lt*4+1]=H,ot.an[lt*4+2]=rt,ot.an[lt*4+3]=W,D.c&&!D.cs&&ot.m.setColorAt(lt,_.set(D.c)),L<B&&P<1&&(G[L*4+3]=P+.1,G[L*4]=tt+.12,G[L*4+1]=xt-.06,G[L*4+2]=(U==="cav"?2.1:1.05)*D.s,L++)}),ut){ut.son();continue}ot.m.instanceMatrix.needsUpdate=!0,ot.attr.needsUpdate=!0,ot.m.instanceColor&&(ot.m.instanceColor.needsUpdate=!0)}i.instanceCount=L,i.attributes.ip.needsUpdate=!0},dispose(){for(let N in m)n.remove(m[N].m),m[N].m.geometry.dispose(),m[N].m.dispose();n.remove(X)}}}var Us={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var zn=null,va=null,Er=null,ya=!0,pu=0,Fd="",mu={},gu={},xu={},dx={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},jn={kur(n,t){Fd=n,ya=t;let e=()=>{ya&&jn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{zn&&(document.hidden?zn.suspend():ya&&zn.resume())})},uyan(){try{if(!zn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;zn=new n,Er=zn.createGain();let t=zn.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Er.gain.value=.85,Er.connect(t),t.connect(zn.destination)}zn.state==="suspended"&&zn.resume(),pu||(pu=1,fetch(Fd).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>zn.decodeAudioData(n,t,e))).then(n=>{va=n;for(let t in xu)jn.dongu(t,xu[t])}).catch(n=>{console.error(n),setTimeout(()=>pu=0,5e3)}))}catch(n){console.error(n)}},acik:()=>ya,ayar(n){ya=n,n&&jn.uyan(),Er&&Er.gain.setTargetAtTime(n?.85:0,zn.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!va||!ya||!Us[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=zn.currentTime;if(mu[s]&&r-mu[s]<(dx[s]||.03))return;mu[s]=r;let a=zn.createBufferSource(),o=zn.createGain();a.buffer=va,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;zn.createStereoPanner&&e&&(c=zn.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Er),a.start(0,Us[n][0],Us[n][1]+.05)},dongu(n,t){if(xu[n]=t,!va)return;let e=gu[n];if(!e){if(t<.01)return;let i=zn.createBufferSource(),s=zn.createGain();i.buffer=va,i.loop=!0,i.loopStart=Us[n][0],i.loopEnd=Us[n][0]+Us[n][1],s.gain.value=0,i.connect(s),s.connect(Er),i.start(0,Us[n][0]+Math.random()*Us[n][1]),e=gu[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,zn.currentTime,.5))},durum:()=>({ac:zn&&zn.state,buf:!!va,d:Object.fromEntries(Object.entries(gu).map(([n,t])=>[n,t.v]))})};var gn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new et(0,1,0)}};async function Ns(n){if(gn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new Zi(r,e,e,12);a.format=ni,a.wrapS=a.wrapT=os,a.minFilter=Fn,a.magFilter=vn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,gn.tC.value=a}async function bs(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),px(e)}function px(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(f,h)=>{let[u,d]=i.off[f];return new h(n.slice(s+u,s+u+d*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)},o=r("an",Uint16Array),c=i.nb*3,l=new $i(o,c,i.fr,ni,ri);return l.minFilter=l.magFilter=vn,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var Od=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,zd="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",mx={v:n=>n.replace("#include <common>",`#include <common>
`+Od).replace("#include <beginnormal_vertex>",zd+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},gx=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function xx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new cn(...n.H.lo,n.H.s)},uW:{value:new De(n.H.nb*3,n.H.fr)},uGl:{value:new Jt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new mn({shadowSide:nn});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,gn),c.vertexShader=mx.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+gx).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new js({depthPacking:ro,side:nn});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+Od).replace("#include <begin_vertex>",zd+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var Gi=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new vi,s=t.g,r=(c,l,f)=>new dn(c,l,f);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,this.a=["iA","iB","iC"].map(c=>{let l=new Nn(new Float32Array(this.max*4),4);return l.setUsage(Mr),i.setAttribute(c,l),l}),i.instanceCount=0;let{m:a,d:o}=xx(t,e);this.mesh=new ke(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,f,h,u=0){if(this.n>=this.max)return;let d=this.n++*4,[g,x,m]=this.a;g.array[d]=t,g.array[d+1]=e,g.array[d+2]=i,g.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=f>0?this.kare(c,l):0,x.array[d+3]=f||0,m.array[d]=h?h[0]:1,m.array[d+1]=h?h[1]:1,m.array[d+2]=h?h[2]:1,m.array[d+3]=u}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},Qi=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var Dn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Vi="4e9ecd4",xo=38,go=6,$e=(n,t,e)=>Math.max(t,Math.min(e,n)),_n=(n,t,e)=>(e=$e((e-n)/(t-n),0,1),e*e*(3-2*e)),Bd=(()=>{let n=xo-go,t=Math.PI*go/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=xo;else{let f=(o-2*n)/go;c=n+Math.sin(f)*go,l=n+Math.cos(f)*go}for(let f=0;f<a;f++)[c,l]=[l,-c];return[c,l]}}})(),Hi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ws=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Hi(e,i)*(1-a)+Hi(e+1,i)*a)*(1-o)+(Hi(e,i+1)*(1-a)+Hi(e+1,i+1)*a)*o},or=(n,t)=>ws(n,t)*.55+ws(n*2.1+9,t*2.1)*.3+ws(n*4.3,t*4.3+5)*.15,ai=[-23.6,-14.4,5.4,8],Il=[-66,44,21,26],Os=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},Pl=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Fs=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=_n(43,62,e),r=s*((or(n*.05+3,t*.05)-.42)*9)+_n(78,135,i)*(or(n*.035,t*.035+8)*40-4)+(or(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=_n(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=_n(.45,-.35,c);r=r*(1-_n(1.1,.2,c))-l*2.4};return o(Os(n,t,ai)),o(Os(n,t,Il)),o(Pl(n,t)),r};var Gd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Ll=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new Zi(a,e,e,i);return o.format=ni,o.colorSpace=Qn,o.wrapS=o.wrapT=os,o.minFilter=Fn,o.magFilter=vn,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},vo=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Sn={tA:{value:null},tG:{value:null},mA:{value:wl.map(n=>new et(...n))},mG:{value:au.map(n=>new et(...n))},uSD:{value:new et(0,1,0)}};async function Hd(n="",t=1){if(Sn.tA.value)return;let[e,i,s]=await Promise.all([vo(n+"doku.webp?v="+Vi),vo(n+"zemin.webp?v="+Vi),vo(n+"agac.webp?v="+Vi),Td(n+"kit.bin?v="+Vi),Rd(n,Vi,ve,t)]),r=pi.tT.value=new si(s);r.colorSpace=Qn,r.generateMipmaps=!0,r.minFilter=Fn,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,Sn.tA.value=Ll(e,5,t?512:256,wr.length),Sn.tG.value=Ll(i,2,t?1024:512,au.length)}var ve={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},wi=(n,t,e=ve.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:ve.time,uN:ve.night,uS:e,tA:Sn.tA,mA:Sn.mA,uSD:Sn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${wr.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${je.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${je.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${je.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),vu={std:wi(new mn({vertexColors:!0,shadowSide:nn}),"std"),inst:wi(new mn({vertexColors:!0}),"inst"),char:wi(new mn({vertexColors:!0}),"char")},pi={uF:{value:new De(170,460)},uB:{value:1},tT:{value:null},ag:{value:ou.map(n=>new cn(...n))},uT:ve.time,uN:ve.night,uS:ve.snow,fg:{value:new Jt}},zs={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},yx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},Wd=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${ou.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,_x=new ei({uniforms:pi,side:nn,alphaToCoverage:!0,blending:nr,blendEquation:Ii,blendSrc:ps,blendDst:ir,blendSrcAlpha:ir,blendDstAlpha:ps,vertexShader:Wd.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Mx=new ei({uniforms:pi,side:nn,vertexShader:Wd.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function cr(n){let t=new vi,e=new Ln(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,f,h,u,d,g],x)=>{let m=yx[o],p=Hi(c,f);m&&p>.45&&(o=m[Math.floor((p-.45)/.5501*m.length)]),s.set([c,l,f,h],x*4),r.set([zs[o][g?1:0],zs[o][1],u,d],x*4)}),t.setAttribute("it",new Nn(s,4)),t.setAttribute("iu",new Nn(r,4)),t.instanceCount=i;let a=new ke(t,_x);return a.customDepthMaterial=Mx,a.castShadow=!0,a.frustumCulled=!1,a}var Vd={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function bx(n,t){let e=new On(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=je.yaprak,e.ball(s,r,a,o,Fe(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Fe(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Vd[n]){let s=Vd[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=je.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=Fe("#33583a","#6b8f4f",a*.8),f=9,h=e.r();for(let u=0;u<f;u++){let d=(u+h)/f*6.283,g=(u+1+h)/f*6.283,x=(d+g)/2,m=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[Fe(l,"#1d3a24",.35),Fe(l,"#1d3a24",.3),l],0,0,0,[m,m,m+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(g)*o*.84,c+.12,Math.cos(g)*o*.84],[0,c+1.3,0],[Fe(l,"#1d3a24",.3),Fe(l,"#1d3a24",.35),Fe(l,"#ffffff",.05)],0,0,0,[m,m,m+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let f=s+o*l*.13,h=r+.56;e.beam([s,r,0],[f,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=f,r=h}let c=10;for(let l=0;l<c;l++){let f=l/c*6.283+t,h=l%2?.45:.15,u=Fe("#4b7a35","#8fae4e",e.r()),d=[s,r,0],g=.1;for(let x=1;x<=5;x++){let m=x/5,p=m*2.1,y=r+h*Math.sin(m*2.2)*1.2-m*m*1.25,_=[s+Math.sin(f)*p,y,Math.cos(f)*p],M=x===5?.02:.34*Math.sin(m*2.4+.4),w=Math.cos(f),b=-Math.sin(f),v=1.1+m*.9;for(let S of[-1,1]){let I=d,E=_,F=[_[0]+w*M*S,_[1]-.14,_[2]+b*M*S],B=[d[0]+w*g*S,d[1]-.06,d[2]+b*g*S],G=S>0?u:Fe(u,"#2a5a20",.25);e.quad(I,E,F,B,G,[v,v,v,v]),e.quad(B,F,E,I,Fe(G,"#1f4a1a",.35),[v,v,v,v])}d=_,g=M}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=je.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=je.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,f=.5*Math.sin(c*2.3),h=.2*(1-c*.8),u=Math.sin(r)*l,d=Math.cos(r)*l,g=Fe("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let m=[u+Math.cos(r)*h*x+Math.sin(r)*.07,f-.03,d-Math.sin(r)*h*x+Math.cos(r)*.07],p=[u-Math.sin(r)*.06,f,d-Math.cos(r)*.06],y=[u+Math.sin(r)*.07,f+.02,d+Math.cos(r)*.07],_=[0,1,.1];e.tri(p,m,y,g,_,_,_,[.3,.3,.3]),e.tri(y,m,p,g,_,_,_,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,f=Math.sin(r)*.25,h=Math.cos(r)*.25,u=[0,1,0],d=Ze("#4f6a2c"),g=Ze("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+f,l,c+h],[d,d,g],u,u,u,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=je.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=je.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,f=Math.sin(r)*.16,h=Math.cos(r)*.16,u=.045,d=[0,1,0],g=Ze("#4f6e2a"),x=Ze("#9db458");for(let m of[1,-1]){let p=[o-Math.cos(r)*u*m,0,c+Math.sin(r)*u*m],y=[o+Math.cos(r)*u*m,0,c-Math.sin(r)*u*m];e.tri(p,y,[o+f,l,c+h],[g,g,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var Xd=100,_a=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function wx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/Xd,a=_i(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,f,h,u,d)=>{let g=s.createRadialGradient(l,f,0,l,f,h),x=m=>`rgb(${[0,1,2].map(p=>p===u?Math.round(m*255):0).join()})`;g.addColorStop(0,x(d)),g.addColorStop(.55,x(d*.72)),g.addColorStop(1,x(0)),s.fillStyle=g,s.fillRect(l-h,f-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,f,h,u]of _a)s.fillRect(l,f,h-l,u-f);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[f,h,u]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let g=0;g<12;g++)o(f+(a()-.5)*u*1.5,h+(a()-.5)*u*1.5,u*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let g=0;g<34;g++){let x=a()*4|0,m=(a()-.5)*2*u;o(f+(x<2?m:x===2?u:-u),h+(x<2?x?u:-u:m),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,f,h,u]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(h-l),f+a()*(u-f),1.3+a()*1.5,2,.4);for(let[l,f,h,u]of _a)for(let d=0;d<(h-l+u-f)*.8;d++){let g=a()*4|0;o(g<2?l+a()*(h-l):g===2?l:h,g<2?g?u:f:f+a()*(u-f),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let f=-3*Math.sin((l-40)*.06);o(f+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(f+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let f=l/90*6.283,h=1;for(let u=.8;u<1.5;u+=.01)if(Os(ai[0]+Math.cos(f)*u*ai[2],ai[1]+Math.sin(f)*u*ai[3],ai)>.06){h=u;break}o(ai[0]+Math.cos(f)*h*ai[2],ai[1]+Math.sin(f)*h*ai[3],1+a()*.5,2,.8)}let c=new ds(i);return c.colorSpace=ui,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=Fn,c}function Sx(n){let t=new On(8+n),e=di[n];t.ao=0;let i=(r,a,o)=>_a.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));_a.forEach(([r,a,o,c],l)=>{for(let[f,h,u,d,g]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(u-f,d-h),m=0;for(;m<x-.2;){let p=Math.min(x-m,.62+t.r()*.6),y=(m+p/2)/x,_=f+(u-f)*y,M=h+(d-h)*y;!i(_,M,l)&&t.r()>.03&&s(_,M,g,p-.06),m+=p}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;_a.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function qd(n,t={}){let e=t.q??1,i=new _l({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=vr,i.shadowMap.autoUpdate=!1,i.toneMapping=Za,i.toneMappingExposure=1.08;let s=new Ci,r=new In(28,1,4,700);s.fog=new hs("#c5dfeb",170,460),s.background=new Jt("#a9d3ee");let a=new hi("#fff0d0",3.1),o=new zi("#cfe6ff","#a08c5c",1.75),c=new hi("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let f=new Qs("#ff9a3c",0,26,1.6),h=new Qs("#ffb860",0,30,1.6);f.position.set(0,2.4,19),h.position.set(0,4,8),s.add(f,h);let u=ve.tr.value=t.tr??0,d=t.lv||(()=>1),g={},x=null,m=null,p=0,y=!0,_=()=>{let O={...Dn};return u!==2&&delete O.trap,O},M=(O,ct,bt,k={})=>new ei({vertexShader:O,fragmentShader:ct,uniforms:bt,transparent:!0,depthWrite:!1,...k}),w={tMap:{value:null},c0:{value:new Jt},c1:{value:new Jt},c2:{value:new Jt},rk:{value:new Jt},hi:{value:new Jt},sh:{value:new Jt("#d8c391")}},b=new mn({color:"#fff"});b.onBeforeCompile=O=>{Object.assign(O.uniforms,w,{uS:ve.snow,uT:ve.time,tG:Sn.tG,mG:Sn.mG,uTr:ve.tr}),O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${Xd.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,S=new Ln(300,300,v,v).rotateX(-Math.PI/2),I=S.attributes.position,E=O=>{let ct=Math.sign(O),bt=Math.abs(O)/150;return ct*150*(bt*.55+bt*bt*.45)};for(let O=0;O<I.count;O++){let ct=E(I.getX(O)),bt=E(I.getZ(O));I.setXYZ(O,ct,Fs(ct,bt),bt)}S.computeVertexNormals();let F=new ke(S,b);F.receiveShadow=!0,F.frustumCulled=!1,s.add(F);let B={uT:ve.time,w0:{value:new Jt},w1:{value:new Jt},uN:ve.night,fg:{value:new Jt},uS:ve.snow},G=M("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,B),X=(O,ct,bt,k,V,z)=>{let j=new Ln(bt-O,k-ct,V,z).rotateX(-Math.PI/2).translate((O+bt)/2,-.42,(ct+k)/2),Et=j.attributes.position,kt=new Float32Array(Et.count);for(let It=0;It<Et.count;It++)kt[It]=-.42-Fs(Et.getX(It),Et.getZ(It));j.setAttribute("dp",new dn(kt,1));let qt=new ke(j,G);qt.renderOrder=1,s.add(qt)};X(-31,-25,-16.5,-4,48,64),X(-94,10,-40,78,60,70),X(42,-150,74,150,32,200);let Y=new Ln(1,1),pt=(O,ct,bt)=>{let k=new vi;k.index=Y.index,k.setAttribute("position",Y.attributes.position),k.setAttribute("uv",Y.attributes.uv),k.instanceCount=0;let V=new ke(k,M(O,ct,{uT:ve.time,uN:ve.night},{blending:bt?Ka:er}));return V.frustumCulled=!1,V.renderOrder=3,s.add(V),{g:k,m:V,set(z){let j=new Float32Array(z.flat());k.setAttribute("ip",new Nn(j,4)),k.instanceCount=z.length}}},N="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",L=pt(N+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),U=pt(N+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),ot=pt(N+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),Z=pt("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),ut={value:new et},D=pt(N.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);D.m.material.uniforms.uS=ve.snow,D.m.material.uniforms.uC=ut,D.m.material.uniforms.tT=pi.tT;{let O=_i(4);D.set(Array.from({length:e?900:420},()=>[O(),O(),O(),O()]))}let lt=pt(N+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),tt=new vi,xt=M("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),K=(O,ct)=>{let bt=new ke(O.done(),vu.std);return bt.castShadow=bt.receiveShadow=!0,ct&&bt.position.set(...ct),bt},P={};function rt(O){let ct=g[O];ct&&(s.remove(ct.grp),ct.grp.traverse(Kt=>Kt.geometry&&!Kt.userData.ortak&&Kt.geometry.dispose()));let[bt,k,V,z]=Dn[O],j=d(O),Et=new qn,kt;O==="wall"?kt=Dd(u,j,Bd,()=>0):(kt=ks(O,u,j,V,P[O]),Et.position.set(bt,.02,k),Et.rotation.y=z),Et.add(K(kt));let qt=[];for(let Kt of kt.subs){let zt=K(Kt.g);zt.position.copy(Kt.p);let Dt=new pn,me=new et,Ue=new et;Kt.m.decompose(me,Dt,Ue),zt.scale.copy(Ue),zt.quaternion.copy(Dt),zt.receiveShadow=!1,Et.add(zt),qt.push([zt,new et(...Kt.ax),Kt.sp])}if(kt.oak)for(let Kt of _s([["ulu",kt.oak[0],kt.oak[1]+.1,kt.oak[2],kt.oak[3]*.92,1,1]],()=>.1))Et.add(Kt);s.add(Et);let It=Kt=>[Kt[0]+(O==="wall"?0:bt),Kt[1],Kt[2]+(O==="wall"?0:k),Kt[3]];g[O]={grp:Et,spin:qt,l:j,top:O==="wall"?6:kt.top,fires:kt.fires.map(It),smokes:kt.smokes.map(It),lamps:kt.lamps.map(It),workers:kt.workers.map(Kt=>[Kt[0]+bt,Kt[1]+k,Kt[2]+z,Kt[3]||0]),born:0}}function W(){let O=[],ct=[],bt=[],k=[];for(let V in g){for(let z of g[V].fires)O.push(z),bt.push([z[0],z[1]+z[3]*.6,z[2],z[3]*1.5]),z[1]<4&&k.push([z[0],0,z[2],5+z[3]*5]);g[V].smokes.forEach((z,j)=>{for(let Et=0;Et<7;Et++)ct.push([z[0],z[1],z[2],(Et/7+Hi(z[0],z[2]+j))%1])});for(let z of g[V].lamps)bt.push([z[0],z[1],z[2],z[3]*.9]),z[1]<4&&k.push([z[0],0,z[2],7*z[3]]);V!=="wall"&&g[V].l&&V!=="rally"&&k.push([Dn[V][0]+1,0,Dn[V][1]+Dn[V][2]*.7,Dn[V][2]*2.1])}L.set(O.length?O:[[0,-50,0,0]]),U.set(ct.length?ct:[[0,-50,0,0]]),ot.set(bt),Z.set(k),m&&m.wallH(g.wall?[0,1.6,1.9,3.15,3.55,3.95][Ar(g.wall.l)]:0),m&&m.workers(Object.values(g).flatMap(V=>V.workers)),i.shadowMap.needsUpdate=!0}let H=[],ht=null;function At(){H.forEach(Vt=>{s.remove(Vt),Vt.userData.ortak||Vt.geometry.dispose(),Vt.dispose&&Vt.dispose()});let O=[],ct=[],bt=[[],[],[],[],[]];H=[];let k=Gd[u],V=_i(99+u),z={},j=(Vt,se,ne,ye,de)=>{if(pa[Vt]){ct.push(...Tr(Vt,se,de??Fs(se,ne),ne,ye*pa[Vt],V,Fs));return}if(zs[Vt]){O.push([Vt,se,de??Fs(se,ne)-.04,ne,ye*zs[Vt][2]*(.92+V()*.16),V()<.5?1:-1,.9+V()*.16]);return}if(po[Vt]){ct.push([Vt,se,de??Fs(se,ne)-.03,ne,ye*po[Vt]*(.85+V()*.3),1,.9+V()*.2]);return}if(Vt==="rock"||Vt==="dikili"){let xn=Vt==="dikili"?4:[0,1,2,3,1,0][Math.floor(V()*6)];bt[xn].push([se,de??Fs(se,ne)-.05,ne,ye*(Vt==="rock"?1.9:1.55),V()*6.28]);return}let ee=V()<.5?0:1,qe=Vt+ee;(z[qe]=z[qe]||[]).push([se,de??Fs(se,ne)-.04,ne,ye,V()*6.28])},Et=_(),kt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],qt=(Vt,se,ne)=>{if(kt.some(ye=>Vt>ye[0]-ne*.3&&Vt<ye[2]+ne*.3&&se>ye[1]-ne*.3&&se<ye[3]+ne*.3))return!1;for(let ye in Et){let[de,ee,qe]=Et[ye];if(ye!=="wall"&&Math.abs(Vt-de)<qe+ne&&Math.abs(se-ee)<qe+ne)return!1}return!0},It=(Vt,se,ne)=>[..._a,[-5.6,13.4,5.6,24.6]].some(de=>Vt>de[0]-ne&&Vt<de[2]+ne&&se>de[1]-ne&&se<de[3]+ne);for(let Vt=0;Vt<7;Vt++){let se=Vt/7*6.283+.2,ne=28.4+Math.sin(se)*3.1,ye=27.8+Math.cos(se)*3.1;bt[Vt%2?4:3].push([ne,0,ye,Vt%2?1.35:1.8,se+Math.PI])}bt[0].push([28.4,0,27.8,3.4,.4]);for(let Vt=0;Vt<22;Vt++){let se=V()*6.283,ne=48+V()*55,ye=Math.cos(se)*ne,de=Math.sin(se)*ne;if(!(Math.max(Math.abs(ye),Math.abs(de))<45||Pl(ye,de)<.5||Os(ye,de,Il)<.2||de>36&&Math.abs(ye)<6)){j("dikili",ye,de,1+V()*1.1);for(let ee=0;ee<3;ee++)j("rock",ye+(V()-.5)*5,de+(V()-.5)*5,.7+V()*.8)}}for(let[Vt,se]of[[4.6,40.6],[-4.6,40.6]])j("dikili",Vt,se,.95);{let Vt=(se,ne,ye,de,ee)=>{for(let qe=0,xn=0;qe<se*14&&xn<se;qe++){let Nt=V()*6.283,Gn=ye+V()*(de-ye),Ke=de<50,sn=Ke?(V()-.5)*68:Math.cos(Nt)*Gn,Mn=Ke?(V()-.5)*68:Math.sin(Nt)*Gn;(Ke?!qt(sn,Mn,1.1)||It(sn,Mn,.8)||Os(sn,Mn,ai)<.25:Math.max(Math.abs(sn),Math.abs(Mn))<45||Pl(sn,Mn)<.5||Os(sn,Mn,Il)<.2||Mn>36&&Math.abs(sn)<6)||(j(ne[Math.floor(V()*ne.length)],sn,Mn,ee*(.8+V()*.4)),xn++)}};Vt(9,["kayalar","kutukler"],0,1,.8),Vt(u===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Vt(26,["kayalar","kayalar","kutukler"],48,110,1.1),u!==1&&Vt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),u===0&&(j("magara",-52,-30,1.6),j("magara",48,34,1.4),j("buz",-29.2,-21.5,.62),j("buz",-18.6,-5.6,.55))}let Kt=xo-2.9;for(let Vt=-Kt+2;Vt<=Kt-2;Vt+=2.7){let se=()=>(V()-.5)*.5,ne=k.row[Math.floor((Vt+60)/9.5)%3];j(ne,Vt+se(),-Kt+se(),.6+V()*.14),j(ne,-Kt+se(),Vt+se(),.6+V()*.14),Math.abs(Vt)>5&&j(V()<.35?k.row[2]:"bush",Vt+se(),Kt+se()-.2,V()<.5?.5:.6),j(V()<.35?k.row[1]:"bush",Kt+se()-.2,Vt+se(),.52)}for(let[Vt,se,ne]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let ye=se;ye<ne;ye+=2.6)for(let de of[-1,1]){let ee=Vt?de*3.1:ye,qe=Vt?ye:de*3.1;qt(ee,qe,-.4)&&j("bush",ee,qe,.8)}for(let Vt=0;Vt<260;Vt++){let se=(V()-.5)*70,ne=(V()-.5)*70;!qt(se,ne,.9)||It(se,ne,1)||Os(se,ne,ai)<.3||or(se*.16+5,ne*.16)>.52&&j(V()<.7?k.trees[Math.floor(V()*8)]:"bush",se,ne,.6+V()*.22)}for(let Vt=0;Vt<(e?1500:600);Vt++){let se=(V()-.5)*90,ne=(V()-.5)*90;if(!qt(se,ne,.12)||It(se,ne,.1)||Os(se,ne,ai)<.12||Math.abs(Math.max(Math.abs(se),Math.abs(ne))-xo)<1.9)continue;let ye=V();ye<.82?j("grass",se,ne,.8+V()*.6):ye<.92?j(u===1?"grass":"flower",se,ne,.7+V()*.4):ye<.965?j("rock",se,ne,.4+V()*.5):u===1?j("rock",se,ne,.6+V()*.4):j("fern",se,ne,.8+V()*.5)}if(u!==1)for(let[Vt,se]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])qt(Vt,se,.3)&&j("stump",Vt,se,.95);for(let Vt=0;Vt<26;Vt++){let se=V()*6.283,ne=ai[0]+Math.cos(se)*ai[2]*1.16,ye=ai[1]+Math.sin(se)*ai[3]*1.12;if(qt(ne,ye,-.6)){let de=V();j(de<.4?"rock":de<.8?"reed":"bush",ne,ye,de<.4||de>=.8?.4+V()*.4:.8+V()*.4)}}for(let Vt=0;Vt<(e?1500:800);Vt++){let se=V()*6.283,ne=47+Math.pow(V(),.8)*95,ye=Math.cos(se)*ne*1.02,de=Math.sin(se)*ne;if(Math.max(Math.abs(ye),Math.abs(de))<45||Pl(ye,de)<.5||Os(ye,de,Il)<.2||de>36&&Math.abs(ye+3*Math.sin((de-40)*.06))<5||or(ye*.06,de*.06+20)<.43&&V()<.85)continue;let qe=Fs(ye,de);qe>17||j(V()<.9?k.trees[Math.floor(V()*8)]:V()<.5?"rock":"bush",ye,de,.85+V()*.5,qe-.1)}let zt=new Ne,Dt=new pn,me=new et(0,1,0),Ue=new Jt;{let Vt=e?60:44,se=O.filter(de=>Sr[de[0]]&&Math.hypot(de[1],de[3])<Vt),ne=O.filter(de=>!se.includes(de)),ye=cr(ne);for(let de of[..._s(se,V),..._s(ct.filter(ee=>ee[0]==="bush"||!po[ee[0]]),V),..._s(ct.filter(ee=>ee[0]!=="bush"&&po[ee[0]]),V,!1)])s.add(de),H.push(de);s.add(ye),H.push(ye),lt.set(u===2?O.filter(de=>de[0]==="kiraz"&&Math.abs(de[1])<40&&Math.abs(de[3])<40).flatMap(de=>[0,1,2,3].map(ee=>[de[1]+(Hi(ee,de[1])-.5)*3,Hi(de[3],ee),de[3]+(Hi(de[1],ee)-.5)*3,3+ee*.4])):[[0,0,0,-50]])}bt.forEach((Vt,se)=>{if(!Vt.length)return;let ne=new ti(fo(se,u===1),hu,Vt.length),ye=new Jt(u===1?"#fff0d8":u===2?"#e8efdf":"#e6edf5");ne.customDepthMaterial=ar,ne.userData.ortak=1,Vt.forEach(([de,ee,qe,xn,Nt],Gn)=>{ne.setMatrixAt(Gn,zt.compose(new et(de,ee,qe),Dt.setFromAxisAngle(me,Nt),new et(xn,xn*(.9+V()*.25),xn))),ne.setColorAt(Gn,Ue.copy(ye).multiplyScalar(.95+V()*.3))}),ne.castShadow=ne.receiveShadow=!0,ne.frustumCulled=!1,s.add(ne),H.push(ne)});for(let Vt in z){let se=Vt.slice(0,-1),ne=new ti(bx(se,+Vt.slice(-1)),vu.inst,z[Vt].length);z[Vt].forEach(([ye,de,ee,qe,xn],Nt)=>{ne.setMatrixAt(Nt,zt.compose(new et(ye,de,ee),Dt.setFromAxisAngle(me,xn),new et(qe,qe*(.92+V()*.2),qe)));let Gn=.86+V()*.26;ne.setColorAt(Nt,se==="grass"||se==="reed"?Ue.set((Fe(k.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:Gn,u===1?1:Gn,u===1?.7:Gn):se==="rock"?Ue.set(k.rock).multiplyScalar(1.9):Ue.setRGB(Gn,Gn,Gn*.95))}),ne.castShadow=!["grass","flower","fern","reed"].includes(se),ne.receiveShadow=!0,ne.frustumCulled=!1,s.add(ne),H.push(ne)}}function Ot(){let O=Gd[u],ct=ve.night.value;w.c0.value.set(O.g0),w.c1.value.set(O.g1),w.c2.value.set(O.g2),w.rk.value.set(O.rock),w.hi.value.set(O.hi),B.w0.value.set(O.w0),B.w1.value.set(O.w1);let bt=new Jt(O.sky).lerp(new Jt("#0e1a35"),ct),k=new Jt(O.fog).lerp(new Jt("#142240"),ct);s.background.copy(bt.lerp(k,.6)),s.fog.color.copy(k),B.fg.value.copy(k),pi.fg.value.copy(k),a.color.set("#fff0d2").lerp(new Jt("#7fa4ff"),ct),a.intensity=3.1*(1-ct)+.95*ct,o.intensity=1.75*(1-ct)+.62*ct,o.color.set("#d2e8ff").lerp(new Jt("#5a76c8"),ct),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new Jt("#28305a"),ct),c.intensity=.5*(1-ct)+.06*ct,f.intensity=26*(.25+ct*2.2),h.intensity=60*ct}let Zt=0,Wt={},ce=O=>{let ct="u"+u+O;return Wt[ct]?Wt[ct].mesh?Wt[ct]:null:(Wt[ct]={},Promise.all([bs(ct+".bin?v="+Vi),Ns("canli.webp?v="+Vi)]).then(([bt])=>{let k=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+ct[1]],V=new Gi(bt,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),z=V.ekle;V.ekle=(j,Et,kt,qt,It,Kt,zt,Dt)=>z.call(V,j,Et,kt,qt,It,Kt,zt,0,0,0,Dt||k,0),s.add(V.mesh),Wt[ct]=V}).catch(bt=>{console.error(bt)}),null)};function mt(){for(let O in Wt)Wt[O].mesh&&(Wt[O].mesh.visible=!1);w.tMap.value&&w.tMap.value.dispose(),w.tMap.value=wx(u,_(),e?2048:1024),ht&&(s.remove(ht),ht.geometry.dispose()),ht=K(Sx(u)),s.add(ht);for(let O in g)O in _()||(s.remove(g[O].grp),delete g[O]);for(let O in _())rt(O);At(),m&&m.dispose(),m=Nd(s,u,vu.char,{blobG:tt,blobM:xt,quad:Y,WALL:Bd,HS:xo,asker:ce}),W(),Ot()}let at={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},Gt=()=>{at.td=$e(at.td,34,210),at.tx=$e(at.tx,-36,36),at.tz=$e(at.tz,-36,40),at.tp=$e(at.tp,.42,1.2)},dt=()=>{let O=Math.cos(at.p)*at.d;r.position.set(at.x+Math.sin(at.a)*O,Math.sin(at.p)*at.d,at.z+Math.cos(at.a)*O),r.lookAt(at.x,1,at.z)},wt=new Map,C=0,ft=0,Pt=0,ie=0,St=(O,ct)=>{let bt=2*Math.tan(r.fov*Math.PI/360)*at.d/n.clientHeight,k=-O*bt,V=-ct*bt/Math.sin(at.p),z=Math.sin(at.a),j=Math.cos(at.a);return[k*j+V*z,-k*z+V*j]},le=null;n.addEventListener("pointerdown",O=>{if(!le){try{n.setPointerCapture(O.pointerId)}catch{}wt.set(O.pointerId,[O.clientX,O.clientY]),wt.size===1&&(C=0),ft=Pt=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",O=>{let ct=wt.get(O.pointerId);if(!ct)return;let bt=[O.clientX,O.clientY];if(wt.size===1){let k=bt[0]-ct[0],V=bt[1]-ct[1];if(C+=Math.abs(k)+Math.abs(V),C<7)return;if(O.buttons===2||O.shiftKey)at.ta-=k*.006,at.tp+=V*.004;else{let[z,j]=St(k,V);at.tx+=z,at.tz+=j,at.x+=z,at.z+=j,ft=z,Pt=j}}else{C=99;let k=[...wt.entries()].find(([Kt])=>Kt!==O.pointerId)[1],V=Math.hypot(ct[0]-k[0],ct[1]-k[1]),z=Math.hypot(bt[0]-k[0],bt[1]-k[1]),j=Math.atan2(ct[1]-k[1],ct[0]-k[0]),Et=Math.atan2(bt[1]-k[1],bt[0]-k[0]);V>8&&z>8&&(at.td*=V/z);let kt=Et-j;kt>3&&(kt-=6.283),kt<-3&&(kt+=6.283),at.ta+=kt;let[qt,It]=St((bt[0]-ct[0])/2,(bt[1]-ct[1])/2);at.tx+=qt,at.tz+=It}wt.set(O.pointerId,bt),Gt()});let Xt=O=>{if(wt.has(O.pointerId)){if(wt.delete(O.pointerId),O.type==="pointerup"&&C<7&&!wt.size){let ct=n.getBoundingClientRect(),bt=T(O.clientX-ct.left,O.clientY-ct.top);t.tap&&t.tap(bt)}wt.size&&(C=99)}};n.addEventListener("pointerup",Xt),n.addEventListener("pointercancel",Xt),n.addEventListener("contextmenu",O=>O.preventDefault()),n.addEventListener("wheel",O=>{O.preventDefault(),!le&&(at.td*=Math.exp(O.deltaY*.0012),Gt())},{passive:!1});let Ut=new et,R=(O,ct,bt)=>(Ut.set(O,ct,bt).project(r),[(Ut.x*.5+.5)*n.clientWidth,(-Ut.y*.5+.5)*n.clientHeight,Ut.z]);function T(O,ct){let bt=null,k=1;for(let V in g){let[z,j,Et]=Dn[V],kt=Math.min(g[V].top,9),qt=R(z,kt*.4,j),It=R(z+Math.cos(at.a)*Et,kt*.4,j-Math.sin(at.a)*Et),Kt=Math.hypot(It[0]-qt[0],It[1]-qt[1]),zt=Math.hypot((O-qt[0])/Kt,(ct-qt[1])/(Kt*.9));zt<k&&(k=zt,bt=V)}return bt}let Q=()=>{let O=n.clientWidth,ct=n.clientHeight;!O||!ct||(i.setSize(O,ct,!1),r.aspect=O/ct,r.updateProjectionMatrix())};new ResizeObserver(Q).observe(n),Q(),mt(),dt();let Ft=performance.now(),Lt=0,Yt=0,te=0;function Ct(O){if(t.elle||(p=requestAnimationFrame(Ct)),!y)return;let ct=Math.min(.1,(O-ie)/1e3||.016);ie=O;let bt=ve.time.value=(O-Ft)/1e3;if(te++,le){le.kare(ct,O,bt);return}if(Sn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(Zt-=ct)<0){Zt=.3+Math.random()*.4;let V=ve.night.value,z=ve.snow.value;if(jn.dongu("d_ruzgar",.08+z*.24),jn.dongu("d_kus",(1-z)*(1-V)*.34),jn.dongu("d_gece",(1-z)*V*.3),V<.5&&Math.random()<.5){let j=Dn.smith;if(j){let Et=Math.hypot(j[0]-at.x,j[1]-at.z);jn.cal("cekic",.22*Math.max(0,1-Et/(at.d*.6+10)),0,1)}}}gn.uT.value=bt,gn.uN.value=ve.night.value,gn.uSD.value.copy(Sn.uSD.value),wt.size||(at.tx+=ft,at.tz+=Pt,ft*=.92,Pt*=.92,Gt());let k=1-Math.exp(-ct*11);for(let V of["x","z","d","a","p"])at[V]+=(at["t"+V]-at[V])*k;if(dt(),Math.abs(Lt-ve.night.value)>.002&&(ve.night.value+=(Lt-ve.night.value)*Math.min(1,ct*2.2),Ot()),Math.abs(Yt-ve.snow.value)>.002){let V=ve.snow.value;ve.snow.value+=(Yt-V)*Math.min(1,ct*1.6),V>.5!=ve.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let V in g){let z=g[V];for(let[j,Et,kt]of z.spin)j.rotateOnAxis(Et,kt*ct);if(z.born){let j=(O-z.born)/620;if(j<1){let Et=1+.16*Math.sin(j*Math.PI)*(1-j)-Math.pow(1-j,4)*.5;z.grp.scale.set(2-Et,Et,2-Et)}else z.grp.scale.set(1,1,1),z.born=0}}f.intensity=26*(.25+ve.night.value*2.2)*(1+.14*Math.sin(bt*11)*Math.sin(bt*7.3)),ut.value.set(at.x+Math.sin(at.a)*8,0,at.z+Math.cos(at.a)*8),D.m.visible=ve.snow.value>.02,m&&m.tick(bt,ct),i.render(s,r),t.frame&&t.frame(R,O)}return t.elle||(p=requestAnimationFrame(Ct)),{kare:Ct,sc:s,yeni(O){u=O,ve.tr.value=O;for(let ct in P)delete P[ct];mt()},ic:{wm:G,WU:B,smat:M,look:Ot},alt(O){le=O,wt.clear(),ft=Pt=0,O||(Ot(),Q(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:Q,C:at,S:g,re:i,SLOT:Dn,scr:R,pick:T,stage:Ar,lim:Gt,set(O){if(O.lv&&(d=O.lv),O.tr!=null&&O.tr!==u)u=O.tr,ve.tr.value=u,mt();else if(O.lv){let ct=0;for(let bt in _())(!g[bt]||g[bt].l!==d(bt))&&((g[bt]?Ar(g[bt].l):-1)!==Ar(d(bt))&&!P[bt]?(rt(bt),g[bt].born=performance.now(),ct=1):g[bt].l=d(bt));ct&&W()}O.night!=null&&(Lt=+O.night),O.snow!=null&&(Yt=O.snow?1:0)},insa(O,ct){["wall","rally","trap"].includes(O)||!g[O]||!!P[O]==!!ct||(P[O]=ct?1:0,rt(O),g[O].born=performance.now(),W())},focus(O,ct){let[bt,k,V]=Dn[O];at.tx=bt+.5,at.tz=k+.5,at.td=ct||Math.max(46,V*11),ft=Pt=0,Gt()},live(O){y=O},frames:()=>te,info:()=>i.info.render}}var yu=[[.1192,.1609,.0346],[.0676,.0696,.0214],[.2025,.1899,.1227],[.2468,.2321,.203],[.6221,.4162,.1964],[.3949,.1732,.0664],[.6831,.7427,.8219],[.2437,.1731,.1041]];function _u(n){let{F:t,FW:e,FH:i,RX:s,RZ:r,TX:a,N:o,Y:c,tur:l}=n,f=2*c/o,h=o*o,u=(Z,ut,D)=>Z<ut?ut:Z>D?D:Z,d=(Z,ut,D)=>(D=u((D-Z)/(ut-Z),0,1),D*D*(3-2*D)),g=(Z,ut)=>{let D=Math.imul(Z,374761393)+Math.imul(ut,668265263)|0;return D=Math.imul(D^D>>>13,1274126177),((D^D>>>16)>>>0)/4294967296},x=(Z,ut)=>{let D=Math.floor(Z),lt=Math.floor(ut),tt=Z-D,xt=ut-lt,K=tt*tt*tt*(tt*(tt*6-15)+10),P=xt*xt*xt*(xt*(xt*6-15)+10);return(g(D,lt)*(1-K)+g(D+1,lt)*K)*(1-P)+(g(D,lt+1)*(1-K)+g(D+1,lt+1)*K)*P},m=(Z,ut)=>x(Z,ut)*.53+x(Z*2.03+9,ut*2.03+3)*.27+x(Z*4.1+5,ut*4.1+7)*.13+x(Z*8.2,ut*8.2)*.07,p=new Float32Array(h),y=new Float32Array(h),_=new Float32Array(h),M=new Float32Array(h),w=new Float32Array(8);for(let Z=0;Z<o;Z++)for(let ut=0;ut<o;ut++){let D=Z*o+ut,lt=-c+ut*f,tt=-c+Z*f,xt=lt+(x(lt*.07,tt*.07)-.5)*9+(x(lt*.24+8,tt*.24)-.5)*3,K=tt+(x(lt*.07+40,tt*.07+9)-.5)*9+(x(lt*.24,tt*.24+31)-.5)*3;if(Math.abs(lt)>s||Math.abs(tt)>r){_[D]=-3,M[D]=1;continue}let P=(at,Gt)=>{let dt=u((at+s)/a-.5,0,e-1.001),wt=u((Gt+r)/a-.5,0,i-1.001),C=dt|0,ft=wt|0,Pt=dt-C,ie=wt-ft,St=(ft*e+C)*8,le=St+e*8,Xt=(1-Pt)*(1-ie),Ut=Pt*(1-ie),R=(1-Pt)*ie,T=Pt*ie;for(let Q=0;Q<8;Q++)w[Q]=t[St+Q]*Xt+t[St+8+Q]*Ut+t[le+Q]*R+t[le+8+Q]*T};P(lt,tt);let rt=1-d(.22,.55,w[7]),W=w[2],H=w[3],ht=w[0];P(xt,K);let At=d(.36,.66,w[2]*.65+W*.35)*rt,Ot=d(.34,.8,w[3]*.6+H*.4)*rt,Zt=w[0]*.55+ht*.45+(m(lt*.2+5,tt*.2)-.5)*.1,Wt=d(.44,.66,Zt),ce=1-d(.28,.46,Zt);M[D]=Wt,_[D]=Math.max(0,(m(lt*.035+3,tt*.035)-.42)*2.6)*rt*ce-Wt*3-d(.4,.47,Zt)*.3,w[5]>.4&&(_[D]+=d(.4,.8,w[5])*rt*ce*(1-At)*.7*Math.pow(1-Math.abs(2*x(lt*.085+tt*.03,tt*.05)-1),2.2));let mt=Math.max(At,Ot*.3)*ce;mt>.02&&(y[D]=mt*(.75+.5*m(lt*.05+70,tt*.05)))}let b=[];for(let Z=o+1;Z<h-o-1;Z++)y[Z]>0&&Z%o&&Z%o<o-1&&b.push(Z);let v=b.length,S=new Int32Array(h).fill(-1),I=new Float32Array(h).fill(1e9),E=[[1,1],[-1,1],[o,1],[-o,1],[o+1,1.414],[o-1,1.414],[1-o,1.414],[-1-o,1.414]],F=new Int32Array(v);{let Z=[],ut=[],D=(P,rt)=>{let W=Z.length;for(Z.push(P),ut.push(rt);W;){let H=W-1>>1;if(Z[H]<=P)break;Z[W]=Z[H],ut[W]=ut[H],W=H}Z[W]=P,ut[W]=rt},lt=()=>{let P=ut[0],rt=Z.pop(),W=ut.pop(),H=Z.length;if(H){let ht=0;for(;;){let At=2*ht+1;if(At>=H||(At+1<H&&Z[At+1]<Z[At]&&At++,Z[At]>=rt))break;Z[ht]=Z[At],ut[ht]=ut[At],ht=At}Z[ht]=rt,ut[ht]=W}return P},tt=P=>.3+1.9*x(P%o*.13,(P/o|0)*.13)+.9*g(P%o,P/o|0);for(let P of b)for(let[rt,W]of E)if(y[P+rt]<=0){let H=W*tt(P);H<I[P]&&(I[P]=H,S[P]=P+rt)}for(let P of b)S[P]>=0&&D(I[P],P);let xt=new Uint8Array(h),K=0;for(;Z.length;){let P=lt();if(!xt[P]){xt[P]=1,F[K++]=P;for(let[rt,W]of E){let H=P+rt;if(y[H]<=0||xt[H])continue;let ht=I[P]+W*tt(H);ht<I[H]&&(I[H]=ht,S[H]=P,D(ht,H))}}}F=F.subarray(0,K)}let B=F.length,G=new Float32Array(h),X=new Int32Array(65537),Y=new Int32Array(B);for(let Z=0;Z<l;Z++){for(let lt=0;lt<B;lt++)G[F[lt]]=1;for(let lt=B-1;lt>=0;lt--){let tt=F[lt],xt=S[tt];y[xt]>0&&(G[xt]+=G[tt])}let ut=0;for(let lt=0;lt<B;lt++){let tt=F[lt],xt=S[tt],K=Math.abs(tt-xt),P=(K===1||K===o?1:1.414)*f,rt=u(1.75*Math.pow(G[tt]*f*f,-.29),.18,1.45);p[tt]=(y[xt]>0?p[xt]:0)+P*rt*y[tt],p[tt]>ut&&(ut=p[tt])}if(Z===l-1)break;for(let lt=0;lt<B;lt++){let tt=F[lt],xt=0,K=S[tt];for(let[P,rt]of E){let W=tt+P,H=(p[tt]-(y[W]>0?p[W]:0))/rt*(.86+.28*g(tt+P,Z+7));H>xt&&(xt=H,K=W)}S[tt]=K}X.fill(0);let D=65535/ut;for(let lt=0;lt<B;lt++)X[(p[F[lt]]*D|0)+1]++;for(let lt=1;lt<65537;lt++)X[lt]+=X[lt-1];for(let lt=0;lt<B;lt++){let tt=F[lt];Y[X[p[tt]*D|0]++]=tt}F.set(Y)}let pt=new Float32Array(h),N=[4,2,2,2,2,1,1,1,1];for(let Z of b){let ut=p[Z]*4;for(let D=0;D<8;D++)ut+=p[Z+E[D][0]]*(D<4?2:1);pt[Z]=ut/16}for(let Z of b){let ut=Z%o*f,D=(Z/o|0)*f,lt=p[Z]*.35+pt[Z]*.65;p[Z]=21*Math.tanh(lt/21)+y[Z]*(m(ut*.45,D*.45)-.5)*1.5*d(.5,3,lt)}for(let Z=0;Z<h;Z++)p[Z]=_[Z]+(y[Z]>0?p[Z]:0);let it=(Z,ut)=>{let D=new Float32Array(h),lt=new Float32Array(h),tt=1/(2*ut+1);for(let xt=0;xt<o;xt++){let K=0,P=xt*o;for(let rt=-ut;rt<=ut;rt++)K+=Z[P+u(rt,0,o-1)];for(let rt=0;rt<o;rt++)D[P+rt]=K*tt,K+=Z[P+u(rt+ut+1,0,o-1)]-Z[P+u(rt-ut,0,o-1)]}for(let xt=0;xt<o;xt++){let K=0;for(let P=-ut;P<=ut;P++)K+=D[u(P,0,o-1)*o+xt];for(let P=0;P<o;P++)lt[P*o+xt]=K*tt,K+=D[u(P+ut+1,0,o-1)*o+xt]-D[u(P-ut,0,o-1)*o+xt]}return lt},L=it(p,2),U=it(p,9),ot=new Uint8Array(h*4);for(let Z=0;Z<o;Z++)for(let ut=0;ut<o;ut++){let D=Z*o+ut,lt=(p[Z*o+Math.min(ut+1,o-1)]-p[Z*o+Math.max(ut-1,0)])/(2*f),tt=(p[Math.min(Z+1,o-1)*o+ut]-p[Math.max(Z-1,0)*o+ut])/(2*f),xt=1/Math.hypot(lt,1,tt);ot[D*4]=u(127.5-lt*xt*127.5,0,255),ot[D*4+1]=u(127.5-tt*xt*127.5,0,255),ot[D*4+2]=u(128+(p[D]-L[D])*90+(p[D]-U[D])*22,0,255),ot[D*4+3]=y[D]>0?u(Math.log2(1+G[D])*22,0,255):0}return{H:p,R:ot}}var Yd=n=>new Promise((t,e)=>{let i;try{i=new Worker(URL.createObjectURL(new Blob([`const f=${_u.toString()};onmessage=e=>{const r=f(e.data);postMessage(r,[r.H.buffer,r.R.buffer]);}`],{type:"text/javascript"}))),i.onmessage=s=>{t(s.data),i.terminate()},i.onerror=s=>{i.terminate();try{t(_u(n))}catch(r){e(r)}},i.postMessage(n)}catch{try{t(_u(n))}catch(r){e(r)}}});var Dl=-.42,Kd={tA:{value:null},mA2:{value:yu.map(n=>new et(...n))}},Tx=null,jd=(n,t,e)=>Tx||=vo(n+"arazi.webp?v="+t).then(i=>{Kd.tA.value=Ll(i,2,e?1024:512,yu.length)});async function Zd({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,q:a,yolT:o,Yb:c}){let f=a?1024:768,h=2*480/f,{H:u,R:d}=await Yd({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,N:f,Y:480,tur:7}),g=new Uint16Array(f*f);for(let tt=0;tt<f*f;tt++)g[tt]=Ya.toHalfFloat(u[tt]);let x=new $i(g,f,f,la,ri);x.minFilter=x.magFilter=vn,x.needsUpdate=!0;let m=new $i(d,f,f);m.minFilter=Fn,m.magFilter=vn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0;let p=512,y=new Uint8Array(p*p*4),_=new $i(y,p,p);_.minFilter=Fn,_.magFilter=vn,_.generateMipmaps=!0;{let tt=960/p;for(let xt=0;xt<p;xt++)for(let K=0;K<p;K++){let P=-480+(K+.5)*tt,rt=-480+(xt+.5)*tt,W=$e((P+i)/r-.5,0,t-1.001),H=$e((rt+s)/r-.5,0,e-1.001),ht=W|0,At=H|0,Ot=W-ht,Zt=H-At,Wt=(At*t+ht)*8,ce=Wt+t*8,mt=(xt*p+K)*4;[4,5,6].forEach((at,Gt)=>{y[mt+Gt]=255*((n[Wt+at]*(1-Ot)+n[Wt+8+at]*Ot)*(1-Zt)+(n[ce+at]*(1-Ot)+n[ce+8+at]*Ot)*Zt)})}}let M=new Float32Array(p*p),w=(tt,xt,K,P)=>{let rt=960/p,W=(tt+480)/rt-.5,H=(xt+480)/rt-.5,ht=K/rt;for(let At=Math.max(0,Math.ceil(H-ht));At<=Math.min(p-1,H+ht);At++)for(let Ot=Math.max(0,Math.ceil(W-ht));Ot<=Math.min(p-1,W+ht);Ot++){let Zt=Math.hypot(Ot-W,At-H)/ht;Zt<1&&(M[At*p+Ot]+=P*(1-Zt*Zt))}},b=()=>{for(let tt=0;tt<p*p;tt++)y[tt*4+3]=255*(1-Math.exp(-M[tt]));_.needsUpdate=!0},v=(tt,xt)=>{let K=$e((tt+480)/h,0,f-1.001),P=$e((xt+480)/h,0,f-1.001),rt=K|0,W=P|0,H=K-rt,ht=P-W,At=W*f+rt;return(u[At]*(1-H)+u[At+1]*H)*(1-ht)+(u[At+f]*(1-H)+u[At+f+1]*H)*ht},S=(tt,xt)=>Math.max(v(tt,xt),-.5),I=16,E=a?84:62,F=420,B=new vi,G=new Ln(1,1,I,I).rotateX(-Math.PI/2).translate(.5,0,.5);B.index=G.index,B.setAttribute("position",G.attributes.position),B.setAttribute("normal",G.attributes.normal);let X=new Nn(new Float32Array(F*4),4);X.setUsage(Mr),B.setAttribute("nd",X),B.instanceCount=0;let Y={...Kd,hT:{value:x},nT:{value:m},kT:{value:_},tMap:{value:o},tC:gn.tC,tG:Sn.tG,mG:Sn.mG,uT:ve.time,uN:ve.night,uK:{value:new et},uGn:{value:new et(-.4,.76,.53)}},pt=new mn({color:"#fff"});pt.onBeforeCompile=tt=>{Object.assign(tt.uniforms,Y),tt.vertexShader=tt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 nd; uniform sampler2D hT; uniform vec3 uK; varying vec3 vWp; float hh(vec2 p){ return textureLod(hT,(p+${480 .toFixed(1)})/${(2*480).toFixed(1)}+${(.5/f).toFixed(7)},0.).r; }`).replace("#include <begin_vertex>",`vec2 g=position.xz*${I.toFixed(1)}; float ce=nd.z/${I.toFixed(1)}; vec2 p2=nd.xy+g*ce; float h0=max(hh(p2),${Dl}); float dd=distance(uK,vec3(p2.x,h0,p2.y)); float mo=smoothstep(.62,.97,dd/(${E.toFixed(1)}*exp2(nd.w))); g-=fract(g*.5)*2.*mo; p2=nd.xy+g*ce; vec3 transformed=vec3(p2.x,max(hh(p2),${Dl}),p2.y); vWp=transformed;`),tt.fragmentShader=tt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D tMap,hT,nT,kT; uniform sampler2DArray tG,tC,tA; uniform vec3 mG[8],mA2[8],uK,uGn; uniform float uT,uN; float gLv,gKy,gSu,gSp; vec3 gN;
vec3 A(vec2 p,int l){return texture(tA,vec3(p,float(l))).rgb/mA2[l];} vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float lu(vec3 c){return dot(c,vec3(.3,.55,.15));} float yk(float m,float a,float b){return smoothstep(-.22,.22,m-.5+(b-a)*.35);}
float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 su(vec2 w,float dp,float bz,float uz){ float yk1=1.-smoothstep(60.,260.,uz); vec2 e=vec2(.35,0.); mat2 m=mat2(.8,-.6,.6,.8);
#define DL(p) (n2((p)*.55+vec2(uT*.28,uT*.17))*.55+n2(m*(p)*1.25-vec2(uT*.33,-uT*.21))*.3+n2((p)*2.9+vec2(-uT*.5,uT*.4))*.15)
float a=DL(w); vec3 n=normalize(vec3((a-DL(w+e))*1.5*yk1,1.,(a-DL(w+e.yx))*1.5*yk1)); gN=mix(n,vec3(0.,1.,0.),bz); float b=n2(w*.05+uT*.01)*.6+n2(w*.13+7.)*.4; vec3 v=normalize(uK-vWp); float fr=pow(1.-max(dot(n,v),0.),4.);
vec3 k=mix(vec3(.17,.42,.40),vec3(.035,.175,.235),smoothstep(.1,1.5,dp)); k=mix(k,vec3(.016,.082,.14),smoothstep(1.2,2.9,dp+b*.5)); k*=.86+.3*b; k=mix(k,vec3(.42,.60,.74),fr*.55*(1.-bz)); vec3 hv=normalize(v+uGn); gSp=pow(max(dot(n,hv),0.),140.)*1.5*yk1*(1.-bz);
float kp=smoothstep(.46,.0,dp+.16*sin(uT*1.1+n2(w*.4)*9.)+(a-.5)*.5); k=mix(k,vec3(.80,.88,.90),kp*.62*(.35+.65*yk1)); vec3 bu=mix(vec3(.50,.66,.75),vec3(.80,.89,.95),n2(w*.22)*.6+n2(w*1.1)*.4); float ct=smoothstep(.035,.0,abs(n2(w*.19+3.)-.5))+smoothstep(.02,.0,abs(n2(w*.43+13.)-.5))*.6; bu=mix(bu,vec3(.93,.97,1.),ct*.6+kp*.8); return mix(k,bu*.86,bz); }`).replace("#include <color_fragment>",`vec2 w=vWp.xz, uv=(w+${480 .toFixed(1)})/${(2*480).toFixed(1)}; vec2 ut=uv+${(.5/f).toFixed(7)}; float uz=distance(uK,vWp), ic=step(max(abs(w.x),abs(w.y)),${479 .toFixed(1)}); vec4 nn=texture2D(nT,ut), kl=texture2D(kT,uv)*ic; float hY=ic>.5?texture2D(hT,ut).r:-3.; gN=vec3(nn.x*2.-1.,0.,nn.y*2.-1.); gN.y=sqrt(max(.05,1.-dot(gN.xz,gN.xz))); if(ic<.5)gN=vec3(0.,1.,0.);
float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*1.9)*.5+n2(w*5.3)*.5, bu=n2(w*.017+3.)*.6+n2(w*.041+11.)*.4; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.4+(a-.5)*.55; float sn=smoothstep(.36,.64,kl.x+e*step(.01,kl.x)), ds=smoothstep(.36,.64,kl.y+e*step(.01,kl.y)), gz=kl.z, or=kl.w; float dp=${Dl}-hY+(b-.5)*.1; gSu=smoothstep(-.03,.03,dp); gSp=0.; gLv=0.; gKy=0.; float mx=smoothstep(.3,.7,n2(w*.17+9.)); vec3 bs;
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
#include <opaque_fragment>`)};let N=new ke(B,pt);N.frustumCulled=!1,N.receiveShadow=!0,N.renderOrder=-1;let it=new fs,L=new Ne,U=new Oi,ot=[15,30,60,120,240,480,960],Z=0,ut=(tt,xt,K,P)=>{let rt=Math.max(tt-P.x,0,P.x-tt-K),W=Math.max(xt-P.z,0,P.z-xt-K),H=Math.max(0,P.y-15);return rt*rt+W*W+H*H},D=(tt,xt,K,P)=>{let rt=ot[K];if(U.min.set(tt,Dl-.1,xt),U.max.set(tt+rt,18,xt+rt),!!it.intersectsBox(U)){if(K>0&&ut(tt,xt,rt,P)<(E*2**(K-1))**2){let W=rt/2;D(tt,xt,K-1,P),D(tt+W,xt,K-1,P),D(tt,xt+W,K-1,P),D(tt+W,xt+W,K-1,P);return}if(Z<F){let W=X.array,H=Z++*4;W[H]=tt,W[H+1]=xt,W[H+2]=rt,W[H+3]=K}}};return{mesh:N,kare:tt=>{it.setFromProjectionMatrix(L.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse)),Z=0,Y.uK.value.copy(tt.position);for(let xt=-5;xt<5;xt++)for(let K=-5;K<5;K++)D(xt*960+480-960,K*960+480-960,6,tt.position);X.needsUpdate=!0,B.instanceCount=Z},yer:v,zem:S,golge:w,golgeBit:b,H:u,R:d,N:f,Y:480,C:h,GU:Y,say:()=>Z}}var Ax=150,yo=6.28318;var Ma=(n,t,e)=>n+(t-n)*e;var Ex=121,ib=2*Ax/(Ex-1);var kl=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[Ma(a[0],o[0],r),Ma(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function _o(n,t){let e=ks("main",n,t,7.4),i=di[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let h=0;h<a;h++){let u=.62+h/(a-1)*(yo-1.24),d=10.1;yn(e,i,n,Math.max(1,s-1),Math.sin(u)*d,Math.cos(u)*d,2.5,2.1,1.35,{ry:u+Math.PI,rh:n===1?.8:1.3})}let l=34,f=.2;for(let h=0;h<l;h++){let u=f+(yo-2*f)*(h+.5)/l,d=yo*r/l*.96;e.push(Math.sin(u)*r,0,Math.cos(u)*r,u),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let g of[-1,1])e.box(g*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let h=0;h<8;h++){let u=h<2?(h?1:-1)*f*1.05:f+(yo-2*f)*(h-1)/7,d=Math.sin(u)*r,g=Math.cos(u)*r;e.push(d,0,g,u),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?q.dome(e,0,c+1.2,0,.85,h<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),h<2&&q.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function Mo(n){let t=new On(31),e=di[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*yo+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return q.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),q.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var lr=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new vi,r=new Ln(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Nn(new Float32Array(i*4),4),this.c=new Nn(new Float32Array(i*4),4),this.e=new Nn(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new ke(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:nr,blendEquation:Ii,blendSrc:ps,blendDst:ja}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,f,h,u=0,d=0,g=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:u,g:d,sr:g,o:0,d:Math.random()*6}),x.c=f}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,Ma(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,Ma(o.r,c.r,s),Ma(o.g,c.g,s),Ma(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},Je=n=>new Jt(n),Ge={ates:[Je("#ff9a2e"),Je("#c81e04")],duman:[Je("#5a4a44"),Je("#2a2526")],toz:[Je("#cbb48c"),Je("#a8946c")],buz:[Je("#d4f1ff"),Je("#74bfe6")],kaya:[Je("#8f8d80"),Je("#6b6a60")],yesil:[Je("#b8ffcf"),Je("#2fdc7c")],zehir:[Je("#ffe28a"),Je("#e08a1c")],su:[Je("#ffffff"),Je("#9fdfe0")],sudk:[Je("#5fd8c0"),Je("#2b8f98")],kan:[Je("#ffd8b0"),Je("#c8583a")],altin:[Je("#fff3b0"),Je("#ffc23a")],kar:[Je("#ffffff"),Je("#dbe8f4")]};function $d(n,t){let e={tMap:{value:n},tC:gn.tC,uT:ve.time,tG:Sn.tG,mG:Sn.mG,uN:ve.night},i=new mn({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var sb=["#6fa3e0","#35c2b8","#8cc45c"].map(Je),Jd=Je("#a03028"),Cr=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var mi=15,Bs=mi*.8660254,kn=(n,t)=>mi*(n+.5*(t&1)),Un=n=>-n*Bs,Rr=6.28318,Wi=(n,t,e)=>new et(n,t,e),ts=(n,t,e)=>n+(t-n)*e,Di=(n=1)=>(Math.random()-.5)*2*n,Mu=Wi(-46,88,62).normalize();var bo=["#5b93d8","#2fb8ae","#7fbf50"].map(Je),Cx={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function wo(n){let t=new On(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let c of r)q.wheel(t,o*.8,a,c,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else q.cart(t,0,0,0,n==="yuk"?"g":void 0),q.sack(t,.2,.2,.3,.62),q.sack(t,-.25,-.2,.32,.62),q.crate(t,0,-.45,.42,.2,.62);return t.done()}function Rx(){let n=new On(77),t=di[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*Rr;e!==3&&q.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function Ix(n){let t=Mo(n),e=di[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*Rr;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function Qd(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:c}){let{re:l,ic:f}=n,h=l.domElement,u=new Ci,d=new In(30,1,3,5200),g=e.W.seed,x=t.RAD,m=6;u.fog=new hs("#c5dfeb",150,400),u.background=new Jt("#a9d3ee"),await Promise.all([Ns("canli.webp?v="+r),jd("",r,s)]);let p=new hi("#fff0d0",3.1),y=new zi("#cfe6ff","#a08c5c",1.75),_=new hi("#ffe0b8",.45),M=s?2048:1024;p.castShadow=!0,p.shadow.mapSize.set(M,M),p.shadow.bias=-7e-4,p.shadow.normalBias=.08,p.shadow.radius=2,_.position.set(60,40,10),u.add(p,p.target,y,_);let w=2.5,b=(x+m)*mi,v=(x+m)*Bs,S=Math.ceil(2*b/w),I=Math.ceil(2*v/w),E=new Float32Array(S*I*8),F=($,nt)=>t.inW($,nt)?t.tile($,nt,g):{k:"lake"};{let $=new Float32Array(S*I),nt=Math.ceil(mi*1.15/w),Mt=(mi*.46)**2;for(let st=-x-m;st<=x+m;st++)for(let vt=-x-m;vt<=x+m;vt++){let yt=F(vt,st),Rt=i(vt,st,g),Bt=[yt.k==="lake"?1:0,yt.k==="wood"?1:0,yt.k==="mount"?1:0,yt.k==="hill"?1:0,Rt[0],Rt[1],Rt[2],yt.k==="npc"||yt.k==="oasis"?1:0],$t=(kn(vt,st)+b)/w,be=(Un(st)+v)/w;for(let Ae=Math.max(0,Math.floor(be-nt));Ae<=Math.min(I-1,be+nt);Ae++)for(let Se=Math.max(0,Math.floor($t-nt));Se<=Math.min(S-1,$t+nt);Se++){let ge=(Se+.5-$t)*w,xe=(Ae+.5-be)*w,ue=Math.exp(-(ge*ge+xe*xe)/Mt);if(ue<.004)continue;let pe=Ae*S+Se;$[pe]+=ue;for(let oe=0;oe<8;oe++)Bt[oe]&&(E[pe*8+oe]+=Bt[oe]*ue)}}for(let st=0;st<S*I;st++)for(let vt=0;vt<8;vt++)E[st*8+vt]=$[st]<.01?vt?0:1:E[st*8+vt]/$[st]}let B=new Float32Array(8),G=($,nt)=>{let Mt=$e(($+b)/w-.5,0,S-1.001),st=$e((nt+v)/w-.5,0,I-1.001),vt=Mt|0,yt=st|0,Rt=Mt-vt,Bt=st-yt,$t=(yt*S+vt)*8,be=$t+8,Ae=$t+S*8,Se=Ae+8,ge=(1-Rt)*(1-Bt),xe=Rt*(1-Bt),ue=(1-Rt)*Bt,pe=Rt*Bt;for(let oe=0;oe<8;oe++)B[oe]=E[$t+oe]*ge+E[be+oe]*xe+E[Ae+oe]*ue+E[Se+oe]*pe;return B},X=480,Y=s?1536:1024,pt=document.createElement("canvas");pt.width=pt.height=Y;let N=pt.getContext("2d"),it=Y/(2*X),L=new ds(pt);L.colorSpace=ui,L.generateMipmaps=!0,L.minFilter=Fn,L.anisotropy=4;let U=($,nt,Mt,st,vt)=>{let yt=($+X)*it,Rt=(nt+X)*it,Bt=N.createRadialGradient(yt,Rt,0,yt,Rt,Mt*it);Bt.addColorStop(0,`rgba(${st},${vt})`),Bt.addColorStop(.72,`rgba(${st},${vt})`),Bt.addColorStop(1,`rgba(${st},0)`),N.fillStyle=Bt,N.beginPath(),N.arc(yt,Rt,Mt*it,0,Rr),N.fill()},ot="";function Z(){let $=Object.keys(e.V).filter(nt=>e.V[nt].kind==="v").sort().join();if($!==ot){ot=$,N.globalCompositeOperation="source-over",N.fillStyle="#000",N.fillRect(0,0,Y,Y),N.globalCompositeOperation="lighter";for(let nt=-x;nt<=x;nt++)for(let Mt=-x;Mt<=x;Mt++){let st=F(Mt,nt);st.k==="npc"?U(kn(Mt,nt),Un(nt),6.2,"255,0,0",.75):st.k==="oasis"&&U(kn(Mt,nt),Un(nt),5,"255,0,0",.5)}for(let nt in e.V)if(e.V[nt].kind==="v"){let[Mt,st]=t.xy(nt);U(kn(Mt,st),Un(st),8.6,"255,0,0",.8),U(kn(Mt,st),Un(st),6.6,"0,0,255",1)}L.needsUpdate=!0}}Z();let ut=await Zd({F:E,FW:S,FH:I,RX:b,RZ:v,TX:w,q:s,yolT:L,Yb:X}),{yer:D,zem:lt}=ut,tt=($,nt)=>Math.hypot(D($+.9,nt)-D($-.9,nt),D($,nt+.9)-D($,nt-.9))/1.8;u.add(ut.mesh);let xt=60,K=s?26:20,P=new Map,rt=["cam","cam","ikiz","hus","cam","egri","kuru"],W=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],H=["hurma","palm","akasya","yuka","ilgin","hurma"],ht=["uvez","uvez","akhus","hus","uvez","mese"],At=.62;function Ot($,nt){let Mt=$*xt,st=nt*xt,vt=new qn,yt=_i($*311+nt*97+9001),Rt={0:{},1:{},2:{}},Bt=[[],[]];for(let ge=0;ge<90;ge++){let xe=Mt+yt()*xt,ue=st+yt()*xt,pe=G(xe,ue),oe=yt(),Ee=yt(),Le=yt();if(pe[7]>.3)continue;let We=_n(.35,.7,pe[2]),Cn=_n(.4,.8,pe[3]);if(oe>We*.55+Cn*.16+.02||pe[0]>.5||tt(xe,ue)>1.05)continue;let Jn=pe[5]>.5?0:pe[4]>.5?2:1,an=D(xe,ue),Ht=We>.4?1.3+Ee*2.6:.5+Ee*.8;(Rt[Jn][Le*3|0]||=[]).push([xe,an-Ht*.06,ue,Ht,Ee*Rr])}let $t=new Ne,be=new pn,Ae=Wi(0,1,0),Se=new Jt;for(let ge in Rt)for(let xe in Rt[ge]){let ue=Rt[ge][xe],pe=new ti(fo([0,1,3][xe],ge==="0"),ge==="2"?ma:ga,ue.length);pe.customDepthMaterial=ar,ue.forEach(([oe,Ee,Le,We,Cn],Jn)=>{pe.setMatrixAt(Jn,$t.compose(Wi(oe,Ee,Le),be.setFromAxisAngle(Ae,Cn),Wi(We,We,We))),pe.setColorAt(Jn,Se.set(["#fff0d8","#e6e9df","#e6edf5"][ge]).multiplyScalar(.95+Cn%1*.3))}),pe.castShadow=pe.receiveShadow=!0,pe.computeBoundingSphere(),vt.add(pe)}for(let ge=0;ge<5;ge++){let xe=Mt+yt()*xt,ue=st+yt()*xt,pe=G(xe,ue),oe=pe[4]>.5;if(pe[0]>.35||pe[7]>.2||pe[2]>.4||Wt(xe,ue)){yt();continue}let Ee=oe?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Le=Ee[Math.floor(yt()*3)];Bt[oe?1:0].push(...Tr(Le,xe,0,ue,pa[Le]*.55,yt,D))}for(let ge of[0,1])if(Bt[ge].length)for(let xe of _s(Bt[ge],yt,!0,ge?ma:ga))xe.computeBoundingSphere(),xe.frustumCulled=!0,vt.add(xe);return u.add(vt),{grp:vt,x:Mt+xt/2,z:st+xt/2}}let Zt=$=>{u.remove($.grp),$.grp.traverse(nt=>{nt.isInstancedMesh?nt.dispose():nt.geometry&&nt.geometry.dispose()})},Wt=($,nt)=>{let[Mt,st]=ce($,nt),vt=t.id(Mt,st),yt=e.V[vt];return(yt&&yt.kind==="v"||e.bossAt&&e.bossAt(vt))&&Math.hypot(kn(Mt,st)-$,Un(st)-nt)<7.8};function ce($,nt){let Mt=Math.round(-nt/Bs),st=1e9,vt=[0,0];for(let yt=Mt-1;yt<=Mt+1;yt++){let Rt=Math.round($/mi-.5*(yt&1));for(let Bt=Rt-1;Bt<=Rt+1;Bt++){let $t=Math.hypot($-kn(Bt,yt),nt-Un(yt));$t<st&&(st=$t,vt=[Bt,yt])}}return vt}let mt=[];{for(let nt=-4;nt<4;nt++)for(let Mt=-4;Mt<4;Mt++){let st=nt*120,vt=Mt*120,yt=_i(nt*311+Mt*97+9001),Rt=[];for(let $t=0;$t<(s?3400:1900);$t++){let be=st+yt()*120,Ae=vt+yt()*120,Se=yt(),ge=yt(),xe=yt(),ue=yt();if(Math.abs(be)>b||Math.abs(Ae)>v)continue;let pe=G(be,Ae);if(pe[0]>.42||pe[7]>.3)continue;let oe=_n(.2,.5,pe[1]+(ws(be*.11,Ae*.11)-.5)*.3),Ee=_n(.25,.55,pe[2]),Le=_n(.64,.82,ws(be*.055+20,Ae*.055))*.2;if(Se>Math.max(oe,Ee*.4,_n(.3,.7,pe[3])*.16,Le,.014))continue;let We=D(be,Ae);if(We>8.5||We<-.05||tt(be,Ae)>.85||Wt(be,Ae))continue;let Cn=pe[4]>.5,Jn=pe[5]>.5,an=pe[6]>.5,Ht=Cn?rt:Jn?H:an?ht:We>3.2?["cam","ikiz","cam","hus"]:W;if(Jn&&oe>.3&&xe>.62)continue;let Ve=Ht[Math.floor(ge*Ht.length)];if(Ve==="kiraz"&&xe>.35)continue;let en=zs[Ve][2]*(.7+xe*.42)*At;Rt.push([Ve,be,We-.08,Ae,en,ue<.5?1:-1,.86+ue*.24,Cn?1:0]),ut.golge(be,Ae,2.5,.55)}if(!Rt.length)continue;let Bt=cr(Rt);Bt.geometry.boundingSphere=new us(Wi(st+60,4,vt+60),92),Bt.frustumCulled=!0,Bt.castShadow=!1,u.add(Bt),mt.push({m:Bt,n:Rt.length,x:st+60,z:vt+60})}ut.golgeBit()}let at=0;function Gt($){if(!$&&Nt.d>210)return 0;let nt=$e(Nt.d*.95+46,80,170),Mt=[],st=Math.floor((Nt.x-nt)/xt),vt=Math.floor((Nt.x+nt)/xt),yt=Math.floor((Nt.z-nt)/xt),Rt=Math.floor((Nt.z+nt)/xt),Bt=Math.ceil(b/xt),$t=Math.ceil(v/xt);for(let Se=st;Se<=vt;Se++)for(let ge=yt;ge<=Rt;ge++){if(Se<-Bt||Se>=Bt||ge<-$t||ge>=$t)continue;let xe=(Se+.5)*xt,ue=(ge+.5)*xt,pe=Math.hypot(xe-Nt.x+Math.sin(Nt.a)*Nt.d*.22,ue-Nt.z+Math.cos(Nt.a)*Nt.d*.22);pe<nt+xt*.5&&Mt.push([pe,Se,ge])}Mt.sort((Se,ge)=>Se[0]-ge[0]);let be=0,Ae=new Set;for(let[Se,ge,xe]of Mt){let ue=ge+"_"+xe;if(Ae.add(ue),!P.has(ue)&&($||be<2)&&(P.set(ue,Ot(ge,xe)),be++,$&&be>$))break}if(P.size>(s?64:44)){for(let[Se,ge]of P)if(!Ae.has(Se)&&(Zt(ge),P.delete(Se),P.size<=(s?56:38)))break}return be}let dt=wi(new mn({vertexColors:!0,shadowSide:nn}),"std",{value:0}),wt=wi(new mn({vertexColors:!0,shadowSide:nn}),"std",{value:1}),C={},ft=[],Pt=($,nt)=>C[$]||=(()=>{let Mt=nt();return{g:Mt.done(),sub:(Mt.subs||[]).map(st=>({g:st.g.done(),p:st.p,m:st.m,ax:Wi(...st.ax),sp:st.sp})),ates:(Mt.fires||[]).map(st=>st.slice())}})(),ie=new Map;function St($,nt,Mt,st,vt,yt,Rt){let Bt=new qn,$t=Rt?wt:dt,be=new ke(st.g,$t),Ae=[];be.castShadow=be.receiveShadow=!0,Bt.add(be);for(let xe of st.sub){let ue=new ke(xe.g,$t);ue.position.copy(xe.p);let pe=Wi(0,0,0),oe=new pn,Ee=Wi(1,1,1);xe.m.decompose(pe,oe,Ee),ue.scale.copy(Ee),ue.quaternion.copy(oe),ue.castShadow=!0,Bt.add(ue),Ae.push([ue,xe.ax,xe.sp])}let Se=kn(nt,Mt),ge=Un(Mt);return Bt.position.set(Se,Math.max(0,D(Se,ge))+.03,ge),Bt.rotation.y=yt,Bt.scale.setScalar(vt),u.add(Bt),{g:Bt,sp:Ae,X:Se,Z:ge,y:Bt.position.y,s:vt,ates:st.ates}}let le=$=>{let nt=t.lv($,"main")||1;return nt<5?4:nt<10?9:nt<15?13:nt<18?17:20},Xt=($,nt)=>{let Mt=t.id($,nt),st=e.V[Mt],vt=F($,nt),yt,Rt,Bt=1,$t=0,be=i($,nt,g),Ae=be[0]>.5,Se=Ae?0:be[1]>.5?1:2;if(st&&st.kind==="v"){let ue=le(st),pe=st.tr<3?st.tr:0;yt="koy"+pe+ue,Rt=()=>_o(pe,ue),Bt=.47+ue*.003}else if(vt.k==="npc"){let ue=vt.L;if(ue<4)yt="kamp"+(Se===1?1:0),Rt=()=>Mo(Se===1?1:0),Bt=.78;else if(ue<7)yt="burc"+(Se===1?1:0),Rt=()=>Ix(Se===1?1:0),Bt=.82;else{let pe=Se===1?1:0,oe=ue>8?17:9;yt="kale"+pe+oe,Rt=()=>_o(pe,oe),Bt=.44}$t=(Hi($,nt)-.5)*.8}else if(vt.k==="oasis"){let ue=vt.o;if(ue===4)yt="harabe",Rt=Rx,Bt=.95;else{let pe=["f0","f2","f4","f6"][ue];yt=pe+Se,Rt=()=>ks(pe,Se,9,4.2),Bt=.95}$t=(Hi($,nt)-.5)*.5}else return null;let ge=kn($,nt),xe=Un(nt);return{k:Mt,x:$,y:nt,X:ge,Z:xe,Y:Math.max(0,D(ge,xe))+.03,id:yt,f:Rt,s:Bt,ry:$t,kr:Ae,npc:vt.k==="npc"?vt.L:0}},Ut=new Map,R=[];for(let $=-x;$<=x;$++)for(let nt=-x;nt<=x;nt++){let Mt=F(nt,$);(Mt.k==="npc"||Mt.k==="oasis")&&R.push([nt,$])}let T=()=>{Ut.clear();for(let[$,nt]of R){let Mt=Xt($,nt);Mt&&Ut.set(Mt.k,Mt)}for(let $ in e.V)if(e.V[$].kind==="v"){let nt=Xt(...t.xy($));nt&&Ut.set($,nt)}},Q=(()=>{let nt=s?176:128,Mt=new xi(6*nt,6*nt,{type:ri,generateMipmaps:!0,minFilter:Fn}),st=new Ci,vt=9.6,yt=new xr(-vt,vt,vt,-vt,1,120),Rt=p.clone(),Bt=y.clone(),$t=_.clone();Rt.castShadow=!1,st.add(Rt,Rt.target,Bt,$t);let be={},Ae={},Se=[],ge=new ke(new Bn,dt);st.add(ge);let xe=9,ue=9,pe=9,oe=0,Ee=new vi,Le=new Ln(2,2);Ee.index=Le.index,Ee.setAttribute("position",Le.attributes.position);let We=900,Cn=new Nn(new Float32Array(We*4),4);Ee.setAttribute("ip",Cn),Ee.instanceCount=0;let Jn=new ke(Ee,new ei({uniforms:{tU:{value:Mt.texture},uF:pi.uF,fg:pi.fg},alphaToCoverage:!0,vertexShader:`attribute vec4 ip; varying vec2 vU; varying float vF; void main(){ vec2 c=vec2(mod(ip.w,6.),floor(ip.w/6.)); vU=(c+position.xy*.5+.5)/6.; vec4 p=viewMatrix*vec4(ip.xyz,1.); p.xy+=position.xy*${vt.toFixed(2)}; p.y+=${(vt*.12).toFixed(2)}; vF=-p.z; p.xyz*=1.-7./max(20.,vF); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D tU; uniform vec2 uF; uniform vec3 fg; varying vec2 vU; varying float vF; void main(){ vec4 t=texture2D(tU,vU); if(t.a<.3)discard; vec3 c=t.rgb/max(t.a,.01); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,smoothstep(.25,.7,t.a));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Jn.frustumCulled=!1,u.add(Jn);let an=Ht=>{let Ve=Pt(Ht.id,Ht.f),en=be[Ht.id+(Ht.kr?"k":"")],Rn=en%6,Ti=Math.floor(en/6);ge.geometry=Ve.g,ge.material=Ht.kr?wt:dt,ge.scale.setScalar(Ht.s),yt.position.set(Math.sin(xe)*Math.cos(ue),Math.sin(ue),Math.cos(xe)*Math.cos(ue)).multiplyScalar(60),yt.lookAt(0,0,0),yt.translateY(vt*.12),yt.updateMatrixWorld();for(let[kr,Ur]of[[Rt,p],[Bt,y],[$t,_]])kr.color.copy(Ur.color),kr.intensity=Ur.intensity;Bt.groundColor.copy(y.groundColor),Rt.position.copy(Mu).multiplyScalar(50);let bn=l.shadowMap.autoUpdate,Lr=l.autoClear,Hs=new Jt,Dr=l.getClearAlpha();l.getClearColor(Hs),l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),l.setRenderTarget(Mt),Mt.viewport.set(Rn*nt,Ti*nt,nt,nt),Mt.scissor.copy(Mt.viewport),Mt.scissorTest=!0,l.setRenderTarget(Mt),l.clear(),l.render(st,yt),l.setRenderTarget(null),Mt.scissorTest=!1,l.setClearColor(Hs,Dr),l.shadowMap.autoUpdate=bn};return{m:Jn,kare(Ht,Ve,en){if(!Ee.instanceCount)return;let Rn=Math.atan2(Math.sin(Ht-xe),Math.cos(Ht-xe));if(Math.abs(Rn)>.14||Math.abs(Ve-ue)>.1||Math.abs(en-pe)>.12){xe=Ht,ue=Ve,pe=en,Se.length=0;for(let Ti of Object.values(Ae))Se.push(Ti)}for(let Ti=0;Ti<(oe?3:40)&&Se.length;Ti++)an(Se.pop());oe=1},diz(){let Ht=0,Ve=Cn.array;for(let en of Ut.values()){if(ie.has(en.k)||Ht>=We)continue;let Rn=en.id+(en.kr?"k":"");if(!(Rn in be)){let Ti=Object.keys(be).length;if(Ti>=36)continue;be[Rn]=Ti,Ae[Rn]=en,Se.push(en)}Ve.set([en.X,en.Y,en.Z,be[Rn]],Ht++*4)}Ee.instanceCount=Ht,Cn.needsUpdate=!0}}})();function Ft(){T();let $=Nt.d<150?$e(Nt.d*.9+24,60,140):140*(1-_n(150,215,Nt.d)),nt=new Set,Mt=0;for(let vt of Ut.values()){if(Math.hypot(vt.X-Nt.x,vt.Z-Nt.z)>$)continue;let yt=ie.get(vt.k);if(yt&&yt.id===vt.id&&yt.kr===vt.kr){nt.add(vt.k);continue}!C[vt.id]&&Mt>2&&yt===void 0||(C[vt.id]||Mt++,nt.add(vt.k),yt&&u.remove(yt.g),ie.set(vt.k,Object.assign(St(vt.k,vt.x,vt.y,Pt(vt.id,vt.f),vt.s,vt.ry,vt.kr),{id:vt.id,kr:vt.kr})))}for(let[vt,yt]of ie)nt.has(vt)||(u.remove(yt.g),ie.delete(vt));Q.diz();let st=Nt.d<190;for(let vt of mt)vt.m.castShadow=st&&Math.hypot(vt.x-Nt.x,vt.z-Nt.z)<85+Nt.d*.62}let Lt=[],Yt=$=>{let nt=$&1;return[[1,0],[nt,-1],[nt-1,-1],[-1,0],[nt-1,1],[nt,1]]},te=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map($=>$.map(nt=>[Math.cos(nt*Math.PI/180)*mi/1.7320508,Math.sin(nt*Math.PI/180)*mi/1.7320508])),Ct="";function O(){let $={};for(let st in e.V){let vt=e.V[st];if(vt.o==="npc"||!vt.o)continue;let[yt,Rt]=t.xy(st),Bt=vt.kind==="v"?[[yt,Rt],...Yt(Rt).map(([be,Ae])=>[yt+be,Rt+Ae])]:[[yt,Rt]],$t=e.rel(vt.o);for(let be of Bt){let Ae=t.id(...be);(!$[Ae]||be[0]===yt&&be[1]===Rt)&&($[Ae]=[vt.o,$t])}}let nt=Object.entries($).map(st=>st[0]+st[1][1]+st[1][0].slice(0,4)).sort().join();if(nt===Ct)return;Ct=nt;for(let st of Lt.splice(0))u.remove(st),st.geometry.dispose(),st.material.dispose();let Mt={};for(let st in $){let[vt,yt]=t.xy(st),[Rt,Bt]=$[st],$t=Mt[Bt]||={p:[],u:[],i:[]},be=kn(vt,yt),Ae=Un(yt);Yt(yt).forEach(([Se,ge],xe)=>{let ue=$[t.id(vt+Se,yt+ge)];if(ue&&ue[0]===Rt)return;let[pe,oe]=te[xe],Ee=6;for(let Le=0;Le<=Ee;Le++){let We=Le/Ee,Cn=ts(pe[0],oe[0],We),Jn=ts(pe[1],oe[1],We);for(let an of[.985,.84]){let Ht=be+Cn*an,Ve=Ae+Jn*an;$t.p.push(Ht,lt(Ht,Ve)+.2,Ve),$t.u.push(an>.9?1:0,We*mi*.577)}if(Le){let an=$t.p.length/3-4;$t.i.push(an,an+1,an+2,an+1,an+3,an+2)}}})}for(let st in Mt){let vt=new Bn,yt=Mt[st];vt.setAttribute("position",new tn(yt.p,3)),vt.setAttribute("uv",new tn(yt.u,2)),vt.setIndex(yt.i);let Rt=new ke(vt,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:ve.time,uC:{value:new Jt(Cx[st])}},{side:nn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Rt.renderOrder=2,Rt.frustumCulled=!1,u.add(Rt),Lt.push(Rt)}}let ct=(()=>{let $=new Bn,nt=[],Mt=[],st=[],vt=48;for(let Rt=0;Rt<=vt;Rt++)for(let Bt of[0,1])if(nt.push(0,0,0),Mt.push(Bt,Rt/vt),Rt&&Bt){let $t=Rt*2;st.push($t-2,$t-1,$t,$t-1,$t+1,$t)}$.setAttribute("position",new tn(nt,3)),$.setAttribute("uv",new tn(Mt,2)),$.setIndex(st);let yt=new ke($,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:ve.time},{side:nn,depthTest:!1}));return yt.renderOrder=3,yt.frustumCulled=!1,yt.visible=!1,u.add(yt),yt})(),bt=null,k=$=>{if($===bt||(bt=$,ct.visible=!!$,!$))return;let[nt,Mt]=t.xy($),st=kn(nt,Mt),vt=Un(Mt),yt=ct.geometry.attributes.position;for(let Rt=0;Rt<=48;Rt++){let Bt=Math.min(5,Rt/8|0),$t=Rt/8-Bt,[be,Ae]=te[Bt],Se=ts(be[0],Ae[0],$t),ge=ts(be[1],Ae[1],$t);[.78,.97].forEach((xe,ue)=>yt.setXYZ(Rt*2+ue,st+Se*xe,lt(st+Se*xe,vt+ge*xe)+.25,vt+ge*xe))}yt.needsUpdate=!0},V={},z=($,nt)=>{let Mt=$+">"+nt;if(V[Mt])return V[Mt];let[st,vt]=t.xy($),[yt,Rt]=t.xy(nt),Bt=(oe,Ee)=>{if(!t.inW(oe,Ee))return 99;let Le=t.id(oe,Ee);if(Le===$||Le===nt)return 1;let We=F(oe,Ee);return(We.k==="lake"?14:We.k==="mount"?5:We.k==="npc"||We.k==="oasis"?4:We.k==="wood"?1.5:1)+(e.V[Le]&&e.V[Le].kind==="v"?5:0)},$t={[$]:0},be={},Ae=[[0,st,vt]],Se=(oe,Ee)=>Math.hypot(kn(oe,Ee)-kn(yt,Rt),Un(Ee)-Un(Rt))/mi*.98,ge=0;for(;Ae.length&&ge++<2600;){let oe=0;for(let Cn=1;Cn<Ae.length;Cn++)Ae[Cn][0]<Ae[oe][0]&&(oe=Cn);let[,Ee,Le]=Ae.splice(oe,1)[0],We=t.id(Ee,Le);if(We===nt)break;for(let[Cn,Jn]of Yt(Le)){let an=Ee+Cn,Ht=Le+Jn,Ve=t.id(an,Ht),en=$t[We]+Bt(an,Ht);en<($t[Ve]??1e9)&&($t[Ve]=en,be[Ve]=We,Ae.push([en+Se(an,Ht),an,Ht]))}}let xe=[];for(let oe=nt;oe;oe=be[oe]){let[Ee,Le]=t.xy(oe);if(xe.push([kn(Ee,Le),Un(Le)]),oe===$)break}xe.reverse(),xe.length<2&&(xe=[[kn(st,vt),Un(vt)],[kn(yt,Rt),Un(Rt)]]);let ue=[];for(let oe=0;oe<xe.length-1;oe++)for(let Ee=0;Ee<6;Ee++)ue.push([ts(xe[oe][0],xe[oe+1][0],Ee/6),ts(xe[oe][1],xe[oe+1][1],Ee/6)]);ue.push(xe[xe.length-1]);for(let oe=0;oe<14;oe++)ue=ue.map((Ee,Le)=>Le&&Le<ue.length-1?[(ue[Le-1][0]+2*Ee[0]+ue[Le+1][0])/4,(ue[Le-1][1]+2*Ee[1]+ue[Le+1][1])/4]:Ee);let pe=new kl(ue);return pe.bas=5.4,pe.son=pe.u-6.2,pe.son<pe.bas+1&&(pe.bas=pe.u*.3,pe.son=pe.u*.7),V[Mt]=pe},j={},Et={},kt=($,nt)=>{let Mt="u"+$+nt;return j[Mt]?j[Mt]:(Et[Mt]||(Et[Mt]=bs(Mt+".bin?v="+r).then(st=>{let vt=j[Mt]=new Gi(st,{max:140,boya:1,kb:.012,ts:Cr});u.add(vt.mesh)}).catch(st=>{console.error(st),setTimeout(()=>delete Et[Mt],4e3)})),null)},qt={},It=$=>qt[$]||=(()=>{let nt=new ti(wo($),dt,40),Mt=nt.geometry.getAttribute("fx");return nt.count=0,nt.castShadow=!0,nt.receiveShadow=!0,nt.frustumCulled=!1,u.add(nt),nt})(),Kt=wi(new mn({vertexColors:!0}),"inst",{value:0}),zt=new Map,Dt=.92;function me($){let nt=$.tr>2?0:$.tr||0,Mt=$.o!==e.uid&&e.rel($.o)!=="ally",st=$.o===e.uid?bo[nt]:Mt?Jd:Je("#4fae5a"),vt=[],yt=$.u||[],Rt=t.sum(yt),Bt=0,$t=(ge,xe,ue,pe,oe={})=>{for(let Ee=0;Ee<xe;Ee+=ue){let Le=Math.min(ue,xe-Ee);for(let We=0;We<Le;We++)vt.push({tp:ge,w:(We-(Le-1)/2)*(oe.ar||1.02),b:Bt,tr:nt,c:st,t:Math.random()*2,s:Dt*(.96+Math.random()*.08)*(oe.s||1),a:null,...oe.ek});Bt+=pe}};if($.k==="trd"){for(let ge=0;ge<Math.min(4,$.mc||1);ge++)$t("koy",2,2,1.7,{ar:1.7}),$t("*yuk",1,1,2.6);return vt}if(Mt)return $.k==="sco"?$t("cav",1,1,2):($t("cav",1,1,2,{s:1.1}),$t("inf",9,3,1.15)),vt;let be=Rt>=12&&$.k!=="sco"&&$.k!=="set";($.h||be)&&$t("cav",1,1,2.1,{s:1.16});let Ae=1+2.4*Math.log2(1+Rt/5),Se=ge=>yt[ge]?Math.max(1,Math.round(Ae*Math.sqrt(yt[ge]/Rt))):0;return yt[2]&&$t("cav",Math.min(9,Se(2)),3,2,{ar:1.35}),yt[3]&&$t("eli",Math.min(9,Se(3)),3,1.15),yt[0]&&$t("inf",Math.min(12,Se(0)),4,1.05),yt[1]&&$t("arc",Math.min(12,Se(1)),4,1.05),yt[4]&&$t("cav",Math.min(2,Se(4)),1,1.9,{s:.92}),yt[7]&&$t("eli",Math.min(2,yt[7]),1,1.3,{s:1.15}),yt[8]&&($t("kad",Math.min(3,yt[8]),3,1.1),$t("koy",Math.min(3,yt[8]),3,1.2),$t("*yuk",1,1,2.6)),yt[5]&&$t("*ram",Math.min(3,Math.ceil(yt[5]/8)),1,3.2),yt[6]&&$t("*cat",Math.min(3,Math.ceil(yt[6]/8)),1,3.2),$.k==="ret"&&$.r&&t.sum($.r)>0&&(Bt+=.6,$t("*yuk",t.sum($.r)>1500?2:1,1,2.6)),vt.length||$t("cav",1,1,1),vt}let Ue={value:0},Vt=($,nt)=>{let Mt=new Bn,st=[],vt=[],yt=[],Rt=[],Bt=Math.ceil(($.son-$.bas)/1.1);for(let be=0;be<=Bt;be++){let Ae=$.bas+($.son-$.bas)*be/Bt,[Se,ge,xe]=$.at(Ae),ue=Math.cos(xe)*.5,pe=-Math.sin(xe)*.5;for(let oe of[-1,1]){let Ee=Se+ue*oe,Le=ge+pe*oe;st.push(Ee,lt(Ee,Le)+.22,Le),vt.push(oe*.5+.5,Ae),yt.push(ue*oe,0,pe*oe)}if(be){let oe=be*2;Rt.push(oe-2,oe-1,oe,oe-1,oe+1,oe)}}Mt.setAttribute("position",new tn(st,3)),Mt.setAttribute("yn",new tn(yt,3)),Mt.setAttribute("uv",new tn(vt,2)),Mt.setIndex(Rt);let $t=new ke(Mt,f.smat("attribute vec3 yn; uniform float uW; varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+yn*uW,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:ve.time,uC:{value:new Jt(nt)},uB:{value:0},uW:Ue},{side:nn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return $t.renderOrder=2,$t.frustumCulled=!1,u.add($t),$t},se=($,nt)=>"atk raid sco boss".includes($.k)?nt?"#ff9b3d":"#ff3b2a":$.k==="trd"?"#7be04a":$.k==="ret"?"#ffe27a":$.k==="set"?"#e9f3ff":"#6fc6ff";function ne(){let $=Date.now(),nt=new Set;for(let Mt of e.moves()){let st=e.V[Mt.to],vt=Mt.o===e.uid,yt=st&&st.o===e.uid;if(!vt&&!yt&&e.rel(Mt.o)!=="ally")continue;nt.add(Mt.id);let Rt=zt.get(Mt.id);if(!Rt){let Bt=z(Mt.from,Mt.to);Rt={m:Mt,y:Bt,L:me(Mt),ser:Vt(Bt,se(Mt,vt)),me:vt},zt.set(Mt.id,Rt)}Rt.m=Mt}for(let[Mt,st]of zt)nt.has(Mt)||(u.remove(st.ser),st.ser.geometry.dispose(),st.ser.material.dispose(),zt.delete(Mt),"atk raid boss".includes(st.m.k)&&$-st.m.arr<9e3&&de(st.m.to))}let ye=[],de=$=>{let[nt,Mt]=t.xy($);ye.push({x:kn(nt,Mt),z:Un(Mt),t:0})},ee=null;function qe(){let $=e.boss&&e.boss(),nt=$&&!$.dead?$.k:null;if(ee&&(ee.key!==nt||ee.ty!==$.ty)&&(ee.K&&(u.remove(ee.K.mesh),ee.K.mesh.geometry.dispose()),ee=null),nt&&!ee){let[Mt,st]=t.xy(nt),vt=kn(Mt,st),yt=Un(st);ee={key:nt,ty:$.ty,x:vt,z:yt,y:Math.max(0,D(vt,yt)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let Rt=ee;bs("bos"+$.ty+".bin?v="+r).then(Bt=>{ee===Rt&&(Rt.K=new Gi(Bt,{max:1,...Qi[$.ty]}),u.add(Rt.K.mesh))}).catch(Bt=>console.error(Bt))}}let xn=new lr(u,f.smat,s?520:300),Nt={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},Gn=x*mi+4,Ke=x*Bs+4,sn=()=>{Nt.td=$e(Nt.td,26,1050);let $=1-.55*_n(300,1050,Nt.td);Nt.tx=$e(Nt.tx,-Gn*$,Gn*$),Nt.tz=$e(Nt.tz,-Ke*$,Ke*$),Nt.tp=$e(Nt.tp,.55,1.3)},Mn=()=>ts(Math.min(Nt.p,1.3),Math.max(Math.min(Nt.p,1.3),1.12),_n(150,700,Nt.d)),Tn=0,Zn=0,ki=0,Ss=0,Mi=null,wa=0,gi=new Map,Sa=($,nt)=>{let Mt=2*Math.tan(d.fov*Math.PI/360)*Nt.d/h.clientHeight,st=-$*Mt,vt=-nt*Mt/Math.sin(Mn()),yt=Math.sin(Nt.a),Rt=Math.cos(Nt.a);return[st*Rt+vt*yt,-st*yt+vt*Rt]};h.addEventListener("pointerdown",$=>{if(Tn){try{h.setPointerCapture($.pointerId)}catch{}gi.set($.pointerId,[$.clientX,$.clientY]),gi.size===1&&(Zn=0),ki=Ss=0,Mi=null}}),h.addEventListener("pointermove",$=>{let nt=gi.get($.pointerId);if(!nt||!Tn)return;let Mt=[$.clientX,$.clientY];if(gi.size===1){let st=Mt[0]-nt[0],vt=Mt[1]-nt[1];if(Zn+=Math.abs(st)+Math.abs(vt),Zn<7)return;if(wa||(wa=1,o&&o("moved")),$.buttons===2||$.shiftKey)Nt.ta-=st*.006,Nt.tp+=vt*.004;else{let[yt,Rt]=Sa(st,vt);Nt.tx+=yt,Nt.tz+=Rt,Nt.x+=yt,Nt.z+=Rt,ki=yt,Ss=Rt}}else{Zn=99;let st=[...gi.entries()].find(([Se])=>Se!==$.pointerId)[1],vt=Math.hypot(nt[0]-st[0],nt[1]-st[1]),yt=Math.hypot(Mt[0]-st[0],Mt[1]-st[1]),Rt=Math.atan2(nt[1]-st[1],nt[0]-st[0]),Bt=Math.atan2(Mt[1]-st[1],Mt[0]-st[0]);vt>8&&yt>8&&(Nt.td*=vt/yt);let $t=Bt-Rt;$t>3&&($t-=Rr),$t<-3&&($t+=Rr),Nt.ta+=$t;let[be,Ae]=Sa((Mt[0]-nt[0])/2,(Mt[1]-nt[1])/2);Nt.tx+=be,Nt.tz+=Ae}gi.set($.pointerId,Mt),sn()});let A=Wi(0,0,0),J=($,nt,Mt)=>(A.set($,nt,Mt).project(d),[(A.x*.5+.5)*h.clientWidth,(-A.y*.5+.5)*h.clientHeight,A.z]),Tt=new qa,gt=new De,_t=($,nt)=>{gt.set($/h.clientWidth*2-1,1-nt/h.clientHeight*2),Tt.setFromCamera(gt,d);let Mt=Tt.ray.origin,st=Tt.ray.direction;if(st.y>-.02)return null;let vt=0,yt=0;for(let Rt=0;Rt<4;Rt++)yt=(vt-Mt.y)/st.y,vt=Math.max(0,lt(Mt.x+st.x*yt,Mt.z+st.z*yt));return[Mt.x+st.x*yt,Mt.z+st.z*yt]},re=$=>{if(gi.has($.pointerId)){if(gi.delete($.pointerId),gi.size||(wa=0),Tn&&$.type==="pointerup"&&Zn<7&&!gi.size){let nt=h.getBoundingClientRect(),Mt=$.clientX-nt.left,st=$.clientY-nt.top,vt=null;if(ee){let yt=J(ee.x,ee.y+3.5,ee.z),Rt=J(ee.x+4*Math.cos(Nt.a),ee.y+3.5,ee.z-4*Math.sin(Nt.a));Math.hypot(Mt-yt[0],(st-yt[1])*.8)<Math.max(26,Math.hypot(Rt[0]-yt[0],Rt[1]-yt[1]))&&(vt=ee.key)}if(!vt){let yt=_t(Mt,st);if(yt){let[Rt,Bt]=ce(...yt);t.inW(Rt,Bt)&&(vt=t.id(Rt,Bt))}}vt&&a(vt)}gi.size&&(Zn=99)}};h.addEventListener("pointerup",re),h.addEventListener("pointercancel",re),h.addEventListener("wheel",$=>{Tn&&(Nt.td*=Math.exp($.deltaY*.0012),sn())},{passive:!0});let _e=()=>{let $=h.clientWidth,nt=h.clientHeight;!$||!nt||(d.aspect=$/nt,d.fov=$<nt?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>Tn&&_e()).observe(h),_e();let ae=()=>{let $=ve.night.value,nt=new Jt("#c9dde6").lerp(new Jt("#142240"),$);u.background.copy(nt),u.fog.color.copy(nt),pi.fg.value.copy(nt),f.WU.fg.value.copy(nt),f.WU.w0.value.set("#1f7a9c"),f.WU.w1.value.set("#5cc0c8"),p.color.set("#fff0d2").lerp(new Jt("#a3b8ee"),$),p.intensity=3.1*(1-$)+1.7*$,y.intensity=1.75*(1-$)+1.35*$,y.color.set("#d2e8ff").lerp(new Jt("#5a76c8"),$),y.groundColor.set("#a09a62").lerp(new Jt("#28305a"),$),_.intensity=.45*(1-$)+.05*$},he=-1,Te=0,Ce=0,Oe=0,we=0,ze=0,An=new Ne,fn=new pn,ln=Wi(0,1,0),$n=Wi(1,1,1),Me=Wi(0,0,0),Wn=($,nt)=>{let Mt=Math.hypot($-Nt.x,nt-Nt.z),st=Nt.d*.75+12;return Mt>st?0:(1-(Mt/st)**2)*$e(1.25-Nt.d/170,.25,1)};function Qe($,nt,Mt){let st=c?c():0;if(Math.abs(st-ve.night.value)>.002&&(ve.night.value+=(st-ve.night.value)*Math.min(1,$*2.2)),Math.abs(he-ve.night.value)>.004&&(he=ve.night.value,ae()),gn.uT.value=Mt,gn.uN.value=ve.night.value,Mi){Mi.t+=$/Mi.s;let Ht=Math.min(1,Mi.t),Ve=Ht*Ht*(3-2*Ht);Nt.tx=Nt.x=ts(Mi.x0,Mi.x1,Ve),Nt.tz=Nt.z=ts(Mi.z0,Mi.z1,Ve),Ht>=1&&(Mi=null)}else gi.size||(Nt.tx+=ki,Nt.tz+=Ss,ki*=.92,Ss*=.92);sn();let vt=1-Math.exp(-$*10);for(let Ht of["x","z","d","a","p"])Nt[Ht]+=(Nt["t"+Ht]-Nt[Ht])*vt;let yt=ts(1.12,.78,_n(120,30,Nt.d)),Rt=Mn(),Bt=Math.cos(Rt)*Nt.d,$t=Math.max(0,lt(Nt.x,Nt.z))*.5+.6;d.position.set(Nt.x+Math.sin(Nt.a)*Bt,$t+Math.sin(Rt)*Nt.d,Nt.z+Math.cos(Nt.a)*Bt),d.lookAt(Nt.x,$t,Nt.z);let be=Math.max(2.5,Nt.d*.12);Math.abs(d.near/be-1)>.05&&(d.near=be,d.updateProjectionMatrix()),d.updateMatrixWorld(),u.fog.near=90+Nt.d*1.55,u.fog.far=520+Nt.d*3.6,pi.uF.value.set(u.fog.near,u.fog.far),ut.kare(d);let Ae=_n(170,700,Nt.d);pi.uB.value=1+.3*Ae;for(let Ht of mt)Ht.m.geometry.instanceCount=Math.ceil(Ht.n*(1-.5*Ae));let Se=Math.min(3,Math.max(0,Nt.d-90)*.006);for(let Ht of Lt)Ht.position.y=Se;ct.position.y=Se;for(let Ht of zt.values())Ht.ser.position.y=Se;Ue.value=Math.max(0,Nt.d/130-.8),p.shadow.intensity=1-_n(150,205,Nt.d),Q.kare(Nt.a,Rt,ve.night.value),(Te-=$)<0&&(Te=.35,Ft(),ne(),qe(),O(),Z()),Gt(0);for(let Ht in j)j[Ht].bas();let ge={},xe=Date.now(),ue=0;for(let Ht of zt.values()){let Ve=$e((xe-Ht.m.dep)/Math.max(1,Ht.m.arr-Ht.m.dep),0,1),en=ts(Ht.y.bas,Ht.y.son,Ve);Ht.ser.material.uniforms.uB.value=en;let Rn=Ht.y.at(en);if(Ht.px=Rn[0],Ht.pz=Rn[1],!(Math.abs(Rn[0]-Nt.x)+Math.abs(Rn[1]-Nt.z)>Nt.d*1.3+30||Nt.d>340)){ue=Math.max(ue,Wn(Rn[0],Rn[1])*(Ht.me?.5:.35));for(let bn of Ht.L){let[Lr,Hs,Dr]=Ht.y.at(en-bn.b),kr=Lr+Math.cos(Dr)*bn.w,Ur=Hs-Math.sin(Dr)*bn.w,Su=lt(kr,Ur);bn.a==null&&(bn.a=Dr);let To=Dr-bn.a;if(To=Math.atan2(Math.sin(To),Math.cos(To)),bn.a+=To*Math.min(1,$*5),bn.t+=$,bn.tp[0]==="*"){let Ao=bn.tp.slice(1),Au=It(Ao);Au.material=Kt;let Eu=ge[Ao]=ge[Ao]||0;Eu<40&&(Au.setMatrixAt(Eu,An.compose(Me.set(kr,Su,Ur),fn.setFromAxisAngle(ln,bn.a),$n.setScalar(.8))),ge[Ao]++);continue}let Tu=kt(bn.tr,bn.tp);Tu&&Tu.ekle(kr,Su,Ur,bn.a,bn.s,"yur",bn.t*1.1,"yur",0,0,[bn.c.r,bn.c.g,bn.c.b],0)}if(Math.random()<$*5){let bn=Ht.L[Math.random()*Ht.L.length|0],[Lr,Hs]=Ht.y.at(en-bn.b);xn.at(Lr+Di(.6),lt(Lr,Hs)+.2,Hs+Di(.6),Di(.4),.5,Di(.4),.4,1.4,1.3,G(Lr,Hs)[4]>.5?Ge.kar:Ge.toz,.28,0,0,1)}}}for(let Ht in qt)qt[Ht].count=ge[Ht]||0,ge[Ht]&&(qt[Ht].instanceMatrix.needsUpdate=!0);for(let Ht in j)j[Ht].son();for(let Ht=ye.length-1;Ht>=0;Ht--){let Ve=ye[Ht];if(Ve.t+=$,Ve.t>4){ye.splice(Ht,1);continue}if(Math.random()<$*40){let en=Math.random()*Rr,Rn=4+Math.random()*3;xn.at(Ve.x+Math.sin(en)*Rn,.8,Ve.z+Math.cos(en)*Rn,Di(2),1.5,Di(2),.8,2.6,1,Math.random()<.3?Ge.ates:Ge.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<$*5&&jn.cal("kilic"+(Math.random()*3|0),Wn(Ve.x,Ve.z)*.5)}if(ee&&ee.K){let Ht=ee.K,Ve=Ht.sure(ee.k),en=ee.t/Ve;ee.t+=$,ee.t0+=$,ee.bl=Math.max(0,ee.bl-$/.28);let Rn=ee.t/Ve;ee.k==="ulu"&&Rn>.12&&en<=.12&&jn.cal("kuk"+ee.ty,Wn(ee.x,ee.z)*.8);let Ti=bn=>{ee.k0=ee.k,ee.t0=ee.t,ee.bl=1,ee.k=bn,ee.t=0};ee.k!=="dur"&&Rn>=1&&Ti("dur"),ee.k==="dur"&&(ee.next-=$)<0&&(Ti(Math.random()<.55?"ulu":"sal"),ee.next=7+Math.random()*8),Ht.bas(),Ht.ekle(ee.x,ee.y-(ee.ty===4?.2:0),ee.z,ee.a,1.02,ee.k,ee.t,ee.k0,ee.t0,ee.bl,null,0),Ht.son()}for(let Ht of ie.values())for(let[Ve,en,Rn]of Ht.sp)Ve.rotateOnAxis(en,Rn*$);if((Ce-=$)<0){Ce=.07;for(let Ht of ie.values())if(Ht.ates.length&&Math.abs(Ht.X-Nt.x)+Math.abs(Ht.Z-Nt.z)<Nt.d*.9)for(let Ve of Ht.ates.slice(0,3))xn.at(Ht.X+Ve[0]*Ht.s+Di(.1),Ht.y+Ve[1]*Ht.s,Ht.Z+Ve[2]*Ht.s+Di(.1),Di(.2),1.3,Di(.2),.4*(Ve[3]||1),.1,.5,Ge.ates,.8,.85,-.5,.5)}let pe=G(Nt.x,Nt.z),oe=pe[4],Ee=pe[5];for(Oe+=$*(oe>.5&&Nt.d<200?26:0);Oe>1;){Oe--;let Ht=Nt.d*.42;xn.at(Nt.x+Di(Ht),7+Math.random()*7,Nt.z+Di(Ht),1.2+Di(.6),-3,.6,.18,.18,4,Ge.kar,.95,0,0,0)}if(xn.kare($),(we-=$)<0){we=.25;let Ht=ve.night.value;jn.dongu("d_ordu",ue),jn.dongu("d_ruzgar",$e(.1+oe*.35+Ee*.18+(Nt.d-90)*.002,.05,.5)),jn.dongu("d_kus",(1-oe)*(1-Ee*.7)*(1-Ht)*.3),jn.dongu("d_gece",(1-oe)*Ht*.3)}let Le=$e(Nt.d*.62,24,100),We=Le*2/M*4,Cn=Math.round(Nt.x/We)*We,Jn=Math.round(Nt.z/We)*We,an=p.shadow.camera;Math.abs(an.right-Le)>2&&(an.left=-Le,an.right=Le,an.top=Le,an.bottom=-Le,an.near=10,an.far=260,an.updateProjectionMatrix()),p.target.position.set(Cn,0,Jn),p.position.set(Cn,0,Jn).addScaledVector(Mu,130),Sn.uSD.value.copy(Mu).transformDirection(d.matrixWorldInverse),gn.uSD.value.copy(Sn.uSD.value),l.render(u,d),ze=nt}let ns=0,Xn={TUM:Ut,AZ:ut,egim:Mn,kare:Qe,C:Nt,scr:J,lim:sn,secim:k,altigen:ce,yer:D,zem:lt,MV:zt,YP:ie,sc:u,cam:d,isik:ae,toz:xn,merkez:()=>ce(Nt.x,Nt.z),bosss:()=>ee,git($,nt,Mt=1){let[st,vt]=t.xy($);if(ki=Ss=0,Mi=null,Nt.tx=kn(st,vt),Nt.tz=Un(vt)+1,nt&&(Nt.td=nt),sn(),Mt)for(let yt of["x","z","d"])Nt[yt]=Nt["t"+yt]},suz($,nt){Mi={x0:Nt.x,z0:Nt.z,x1:$,z1:nt,t:0,s:.75}},goster($){Tn=$,gi.clear(),ki=Ss=0,$?(ns=ve.snow.value,ve.snow.value=0,l.shadowMap.autoUpdate=!0,he=-1,Te=0,_e(),n.alt(Xn)):(ve.snow.value=ns,pi.uF.value.set(170,460),pi.uB.value=1,jn.dongu("d_ordu",0),n.alt(null))},hazirla($){return Gt($)}};return Xn}var np=(n,t,e)=>new et(n,t,e),bu=6.28318,Gs=(n,t,e)=>n+(t-n)*e,Ir=n=>(n=$e(n,0,1),n*n*(3-2*n)),He=(n=1)=>(Math.random()-.5)*2*n,tp=np(-40,78,46).normalize(),Px=Je("#b03226"),ep=[{a:[1,0,0,0],t:["cam","cam","hus","ikiz"],k:1,f:"#cfe0ec"},{a:[0,1,0,0],t:["hurma","palm","akasya","yuka"],k:0,f:"#ecd9b0"},{a:[0,0,0,.6],t:["mese","cam","akhus","ulu"],k:0,f:"#c5dfe0"},{a:[0,0,0,.9],t:["uvez","mese","kuru","uvez"],k:0,f:"#d8c8b0"},{a:[0,0,1,0],t:["kuru","kuru"],k:0,f:"#6a4a40"},{a:[0,0,0,1],t:["ulu","mese","sogut","cam"],k:0,f:"#a9c8a8"},{a:[1,0,0,0],t:["kuru","cam","hus"],k:1,f:"#bcd8ee"},{a:[0,1,0,0],t:["akasya","kuru","yuka"],k:0,f:"#eccf96"},{a:[0,.75,0,.3],t:["palm","hurma","palm"],k:0,f:"#a8d4dc",su:1}];async function ip(n,{E:t,q:e=1,v:i="0"}){await Ns("canli.webp?v="+i);let{re:s,ic:r}=n,a=new Ci,o=new In(34,.5,1,260);a.background=new Jt("#a9d3ee"),a.fog=new hs("#c5dfeb",60,170);let c=new hi("#fff0d0",3.1),l=new zi("#cfe6ff","#a08c5c",1.7),f=new hi("#ffd9a8",.7),h=new Qs("#ff8a3a",0,26,1.6);c.castShadow=!0,c.shadow.mapSize.set(e?2048:1024,e?2048:1024),Object.assign(c.shadow.camera,{left:-17,right:17,top:24,bottom:-24,near:10,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,c.position.copy(tp).multiplyScalar(80),f.position.set(30,26,-50),a.add(c,c.target,l,f,h);let u=document.createElement("canvas");u.width=u.height=256;let d=u.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,256,256);let g=80,x=(mt,at,Gt,dt,wt)=>{d.save(),d.translate((mt+g)*1.6,(at+g)*1.6),d.scale(Gt*1.6,dt*1.6);let C=d.createRadialGradient(0,0,0,0,0,1);C.addColorStop(0,`rgba(255,0,0,${wt})`),C.addColorStop(.6,`rgba(255,0,0,${wt*.8})`),C.addColorStop(1,"rgba(255,0,0,0)"),d.fillStyle=C,d.beginPath(),d.arc(0,0,1,0,bu),d.fill(),d.restore()};x(0,1,10,13,.75),x(0,26,5,26,.6),x(0,-20,5,20,.6);let m=new ds(u);m.colorSpace=ui;let p=$d(m,g),y=(mt,at)=>{let Gt=Math.hypot(mt/11,(at-2)/22);return _n(.9,1.7,Gt)*((or(mt*.07+3,at*.07)-.25)*7+_n(1.5,3.2,Gt)*7*ws(mt*.04,at*.04+7))},_=wi(new mn({vertexColors:!0,shadowSide:nn}),"std",{value:0}),M=wi(new mn({vertexColors:!0,shadowSide:nn}),"std",{value:1}),w=new lr(a,r.smat,e?520:260),b={},v=null;function S(mt){if(v&&a.remove(v.g),b[mt]){v=b[mt],a.add(v.g);return}let at=ep[mt]||ep[2],Gt=new qn,dt=new Ln(150,170,90,100).rotateX(-Math.PI/2).translate(0,0,-14),wt=dt.attributes.position,C=new Float32Array(wt.count*4);for(let le=0;le<wt.count;le++){let Xt=wt.getX(le),Ut=wt.getZ(le),R=y(Xt,Ut);at.su&&(R-=_n(-17,-23,Ut)*5),wt.setY(le,R);let T=mt===4?_n(.35,.6,ws(Xt*.09+5,Ut*.09))*_n(.8,1.2,Math.hypot(Xt/9,(Ut-2)/18)):0;C.set(mt===4?[0,0,.2+T*.8,0]:at.a,le*4)}dt.setAttribute("aw",new dn(C,4)),dt.computeVertexNormals();let ft=new ke(dt,p);if(ft.receiveShadow=!0,Gt.add(ft),at.su){let le=new Ln(150,80,40,24).rotateX(-Math.PI/2).translate(0,-.42,-58),Xt=le.attributes.position,Ut=new Float32Array(Xt.count);for(let T=0;T<Xt.count;T++)Ut[T]=-.42-(y(Xt.getX(T),Xt.getZ(T))-_n(-17,-23,Xt.getZ(T))*5);le.setAttribute("dp",new dn(Ut,1));let R=new ke(le,r.wm);R.renderOrder=1,Gt.add(R)}let Pt=_i(mt*77+5),ie=[],St=[];for(let le=0;le<260;le++){let Xt=(Pt()-.5)*110,Ut=-72+Pt()*104,R=at.t[Math.floor(Pt()*at.t.length)],T=Pt(),Q=Pt();Math.hypot(Xt/11.5,(Ut-2)/23)<1.02||Math.abs(Xt)<6&&Ut<0||Pt()>(at.a[1]>.5?.25:.62)||at.su&&Ut<-14||Ut>22&&Math.abs(Xt)<20||ie.push([R,Xt,y(Xt,Ut)-.1,Ut,zs[R][2]*(.75+T*.4),Q<.5?1:-1,.85+Q*.2,at.k])}ie.length&&Gt.add(cr(ie));for(let le=0;le<9;le++){let Xt=Pt()<.5?-1:1,Ut=Xt*(10+Pt()*9),R=-24+Pt()*44;at.su&&R<-15||St.push(...Tr(at.k?["yigin","buz","kayalar"][le%3]:["kayalar","kutukler","kayalar"][le%3],Ut,0,R,.9+Pt()*.7,Pt,y))}for(let le of _s(St,Pt,!0,at.k?ma:ga))Gt.add(le);v=b[mt]={g:Gt,Y:at,n:mt},a.add(Gt)}let I={},E=null,F=(mt,at,Gt,dt)=>{if(E&&(a.remove(E),E=null),!at&&!dt)return;let wt=dt?"k"+mt:mt+"_"+at,C=I[wt]||=(()=>{let St=dt?Mo(mt===1?1:0):_o(mt,at);return{d:St.done(),s:(St.subs||[]).map(Xt=>[Xt.g.done(),Xt.m])}})(),ft=new qn,Pt=new ke(C.d,Gt?M:_);Pt.castShadow=Pt.receiveShadow=!0,ft.add(Pt);for(let[St,le]of C.s){let Xt=new ke(St,Gt?M:_);Xt.applyMatrix4(le),Xt.castShadow=!0,ft.add(Xt)}let ie=dt?1.9:1.75;ft.scale.setScalar(ie),ft.position.set(0,0,dt?-26:-37.5),a.add(ft),E=ft},B={},G={},X={},Y=(mt,at)=>B[mt]?B[mt]:(G[mt]||(G[mt]=bs(mt+".bin?v="+i).then(Gt=>{let dt=B[mt]=new Gi(Gt,{max:90,boya:1,kb:.012,ts:Cr,...at});a.add(dt.mesh)}).catch(Gt=>{console.error(Gt),setTimeout(()=>delete G[mt],4e3)})),null),pt=r.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float r=length(vU); float a=smoothstep(.98,.9,r)*smoothstep(.66,.88,r); float b=smoothstep(.95,.2,r)*.25; float k=.7+.3*sin(atan(vU.y,vU.x)*8.+uT*2.); gl_FragColor=vec4(1.,.82,.36,a*k*.95+b);
#include <colorspace_fragment>
}`,{uT:ve.time},{depthWrite:!1}),N=[0,1].map(()=>{let mt=new ke(new Ln(3.4,3.4).rotateX(-Math.PI/2),pt);return mt.renderOrder=3,mt.visible=!1,a.add(mt),mt}),it=new Va(.025,.025,.95,5).rotateX(Math.PI/2),L=new ti(it,new ia({color:"#e9d6a8"}),90);L.frustumCulled=!1,L.count=0,a.add(L);let U=new ti(new gr(.42,1),new mn({color:"#7a7670"}),12);U.castShadow=!0,U.frustumCulled=!1,U.count=0,a.add(U);let ot=[],Z=[],ut=new li,D={},lt=mt=>D[mt]||=(()=>{let at=new ti(wo(mt),wi(new mn({vertexColors:!0}),"inst",{value:0}),6);return at.castShadow=!0,at.frustumCulled=!1,at.count=0,a.add(at),at})(),tt=["inf","arc","cav","eli","cav","ram","cat","eli","koy"],xt=["hyaban","hkurt","hayi","bos1"],K=null;function P(mt){let at=mt.bs,Gt=_i(Math.floor(mt.r.t%99991)+3);S(at?4+at.ty:Math.min(3,mt.sc));let dt=!at&&!mt.oasis&&mt.r.k!=="adv";F(mt.R.d&&mt.R.d.tr<3?mt.R.d.tr:0,dt&&mt.wall?mt.wall<6?6:mt.wall<12?11:17:0,v.Y.k,dt&&!mt.wall),K={B:mt,U:[],bt:0,bk:"dur",bk0:"dur",bt0:0,bbl:0,son:0,cz:0};for(let wt of[0,1]){let C=mt.U.filter(Ut=>Ut.side===wt),ft=Ut=>Ut.hero?0:Ut.i===3?1:Ut.i===0?2:Ut.i===7?3:Ut.i===2?4:5,Pt=C.filter(Ut=>![1,5,6].includes(Ut.i)).sort((Ut,R)=>ft(Ut)-ft(R)),ie=C.filter(Ut=>Ut.i===1),St=C.filter(Ut=>Ut.i===5||Ut.i===6),le=wt?-1:1,Xt=[0,-2.5,2.5,-4.9,4.9];Pt.forEach((Ut,R)=>{let T=Math.floor(R/5),Q=R%5;Ut.X=at?[0,-2.7,2.7,-5,5][Q]*(T?.9:1)+(T?1.1:0):Xt[Q]+(T%2?1.2:0),Ut.Z=at?(T?6.4:[3.4,2.9,2.9,.7,.7][Q])+(T>1?3:0):le*(2+T*2.7)}),ie.forEach((Ut,R)=>{let T=R%5;Ut.X=Xt[T]*.92,Ut.Z=(at?9.4:le*7.6)+(wt?-1:1)*Math.floor(R/5)*2}),St.forEach((Ut,R)=>{Ut.X=Ut.i===5?R%2?1.6:-1.6:(R%2?1:-1)*(3+Math.floor(R/2)*2),Ut.Z=Ut.i===5&&!wt?4.5:at?12.6:le*11.2});for(let Ut of C){let R=Ut.hero||Ut.i>4?1:Ut.tr>2?Ut.i>1?1:2:Ut.i===2||Ut.i===4?2:e?4:3;for(let T=0;T<R;T++){let Q=R===1?0:R===2?(T?.75:-.75)*(Ut.i===2?1:.8):(T%2-.5)*1.15,Ft=R<3?0:((T>>1)-.5)*1.2*le;K.U.push({u:Ut,dx:Q+(Gt()-.5)*.22,dz:Ft+(Gt()-.5)*.22,f:Gt(),td:Ut.td?Ut.td+Gt()*.9:0,h:Gt(),a:wt?0:Math.PI,s:(Ut.hero?1.22:.96+Gt()*.08)*1.02,n:T})}}}K.isi=mt.L?mt.L.n:0,ot.length=Z.length=0}let rt=np(0,0,0),W=(mt,at,Gt,dt,wt)=>(rt.set(mt,at,Gt).project(o),[(rt.x*.5+.5)*dt,(-rt.y*.5+.5)*wt]);function H(mt,at,Gt){let dt=new Jt(at.f).lerp(new Jt("#142240"),mt);a.background.copy(dt),a.fog.color.copy(dt),pi.fg.value.copy(dt),r.WU.fg.value.copy(dt),c.color.set(Gt?"#ffc79a":"#fff0d2").lerp(new Jt("#7fa4ff"),mt),c.intensity=3.1*(1-mt)+1.6*mt,l.intensity=1.7*(1-mt)+1.3*mt,l.color.set("#d2e8ff").lerp(new Jt("#5a76c8"),mt),l.groundColor.set(Gt?"#c0522a":"#a09a62").lerp(new Jt("#28305a"),mt),ve.night.value=mt,gn.uN.value=mt}let ht=null,At=0,Ot=(mt,at,Gt)=>{if(!ht||!K)return;let{B:dt,W:wt,H:C}=ht,ft=dt.T,Pt=dt.tC,ie=dt.tE,St=dt.bs;mt=ft<At?0:Math.min(.1,ft-At),At=ft,gn.uT.value=Gt,Math.abs((K.nn??-1)-K.isi)>.001&&(K.nn=K.isi,H(K.isi,v.Y,v.n===4));let le=wt/C,Xt=Ir(ft/2.8),Ut=(St?41:39)*(le<.62?.56/Math.max(.42,le):1)*(le>.9?.74:1),R=Gs(Ut*1.5,Ut,Xt),T=Gs(.5,0,Xt)+.16*Math.sin(ft*.21),Q=Gs(.42,St?.62:.74,Xt),Ft=St?1.2:.4,Lt=St?2.6:.6,Yt=dt.shake*.022;o.aspect=le,o.updateProjectionMatrix(),o.position.set(Math.sin(T)*Math.cos(Q)*R+He(Yt),Lt+Math.sin(Q)*R+He(Yt),Ft+Math.cos(T)*Math.cos(Q)*R),o.lookAt(He(Yt)*.5,Lt,Ft),o.updateMatrixWorld(),Sn.uSD.value.copy(tp).transformDirection(o.matrixWorldInverse),gn.uSD.value.copy(Sn.uSD.value);for(let z in B)B[z].bas();let te={ram:0,cat:0},Ct=0,O={};for(let z of K.U){let j=z.u,Et=j.side?-1:1,kt=.15+(j.d0||0)*.7,qt=$e((ft-kt)/(Pt-.3-kt),0,1),It=St?!!St.dead:j.side===(dt.R.win?0:1),Kt=j.side?dt.oasis?9:17:21,zt=j.X+z.dx,Dt=j.Z+z.dz+Et*Kt*(1-(qt*(2-qt)*.4+qt*.6)),me=qt<1?qt<.75?"kos":"yur":"haz",Ue=ft+z.f*3,Vt=j.side?0:Math.PI,se=0;if(St&&qt>=1&&(Vt=Math.atan2(-zt,-5.5-Dt)),ft>=Pt-.15&&ft<ie&&!(z.td&&ft>z.td)){let Ke=ft-Pt;if(dt.none)Dt-=Et*Ir(Ke/dt.len)*14,me="yur";else if(j.i===1){let Mn=(Ke+z.f*1.7+1.2)/1.7,Tn=Math.floor(Mn);me="sal",Ue=(Mn-Tn)*1.7,Tn!==z.j&&Mn-Tn>.62&&(z.j=Tn,Zt(j,z,zt,Dt))}else if(j.i===5||j.i===6)me="dur";else{let sn=Ir(Ke/.8),Mn=Math.abs(j.Z)<3||St?0:Ir((Ke-1.2-z.f)/2);Dt-=Et*(St?.35:1.05*sn+Mn*1.9);let Tn=j.i===2?1.9:1.55,Zn=(Ke+z.f*Tn)/Tn,ki=Zn-Math.floor(Zn);me="sal",Ue=ki*Tn,Dt-=Et*.28*Math.sin(ki*bu)*.5,Math.random()<mt*.55&&w.at(zt+He(.4),1+Math.random()*.7,Dt-Et*.6,He(2),2+Math.random()*2,He(2),.12,.03,.35,Ge.altin,.95,.9,9,.5),Math.random()<mt*.5&&w.at(zt+He(.5),.2,Dt,He(.6),.7,He(.6),.3,1.3,1,v.Y.k?Ge.kar:Ge.toz,.35,0,0,1)}}if(ft>=ie&&!(z.td&&ft>z.td)){let Ke=ft-ie;if(It){if(me=j.i===5||j.i===6?"dur":Math.floor(Ke/1.5+z.f*2)%2?"haz":"sal",Ue=Ke+z.f,Dt=z.z??Dt,zt=z.x??zt,!j.side&&dt.R.win&&!St&&Ke>.8){let sn=Ir((Ke-.8)/4);Dt-=sn*9,me="kos",Ue=ft+z.f}}else{let sn=Math.max(0,Ke-z.f*.4);Dt=(z.z??Dt)+Et*sn*6,zt=z.x??zt,Vt=j.side?Math.PI:0,me="kos",Ue=ft+z.f}}else z.td&&ft>z.td||(z.x=zt,z.z=Dt);if(z.td&&ft>z.td){let Ke=ft-z.td;if(zt=z.x??zt,Dt=z.z??Dt,me="ol",Ue=Ke,se=-Math.max(0,Ke-3.2)*.5,!z.du){z.du=1;for(let sn=0;sn<4;sn++)w.at(zt+He(.5),.2,Dt+He(.5),He(1.2),.8,He(1.2),.4,1.5,.9,v.Y.k?Ge.kar:Ge.toz,.4,0,0,1.4)}if(se<-.9)continue}if(ft<kt)continue;let ne=Vt-z.a;ne=Math.atan2(Math.sin(ne),Math.cos(ne)),z.a+=ne*Math.min(1,mt*7);let ye=y(zt,Dt)+se;if(z.n===0){j.px=0;let Ke=W(zt-z.dx,ye,Dt-z.dz,wt,C);j.px=Ke[0],j.py=Ke[1],j.tag=j.hero&&!(j.td&&ft>j.td)?(([sn,Mn])=>[sn,Mn])(W(zt,ye+2.7,Dt,wt,C)):null}if(j.i===5||j.i===6){let Ke=j.i===5?"ram":"cat",sn=lt(Ke),Mn=dt.st.some(Zn=>Zn.u===j&&ft>Zn.t-.1&&ft<Zn.t+.35)?.12:0;if(z.td&&ft>z.td)continue;let Tn=te[Ke]++;if(Tn<6){let Zn=Dt;j.i===5&&ft>Pt&&ft<ie&&(Zn=4.5-Ir((ft-Pt)/1.5)*1+.5*Math.sin(ft*4)),ut.position.set(zt,ye+.05,Zn),ut.rotation.set(-Mn,j.side?0:Math.PI,0),ut.scale.setScalar(1.15),ut.updateMatrix(),sn.setMatrixAt(Tn,ut.matrix)}continue}qt<1&&Math.random()<mt*1.6&&w.at(zt+He(.4),ye+.15,Dt,He(.5),.5,Et*.8,.3,1.4,1.1,v.Y.k?Ge.kar:Ge.toz,.32,0,0,1);let de,ee=null,qe;j.hero?de="k"+j.tr+"mf"[j.hero.g]:j.tr>2?(de=xt[j.i],j.i===3&&(ee={...Qi[1],boya:0})):de="u"+j.tr+tt[j.i];let xn=Y(de,ee);if(!xn)continue;let Nt=j.side===(dt.mine||0);qe=j.tr>2?null:j.side===0&&dt.mine===0||j.side===1&&dt.mine===1?bo[j.tr]:Px,xn.M.H.clip[me]||(me="dur"),z.kl&&!xn.M.H.clip[z.kl]&&(z.kl=me);let Gn=(j.i===1&&me==="sal",1);if(z.kl!==me&&(z.k0=z.kl,z.t0=z.tt,z.bl=z.kl?1:0,z.kl=me),z.tt=Ue,z.bl=Math.max(0,(z.bl||0)-mt/.16),xn.ekle(zt,ye,Dt,z.a,z.s*(de==="bos1"?.3:1),me,Ue*Gn,z.k0||me,z.t0||0,z.bl,qe?[qe.r,qe.g,qe.b]:null,0),j.hero&&Ct<2&&!(z.td&&ft>z.td)){let Ke=N[Ct++];Ke.visible=!0,Ke.position.set(zt,ye+.06,Dt)}}for(let z=Ct;z<2;z++)N[z].visible=!1;for(let z in D)D[z].count=Math.min(6,te[z]||0),D[z].instanceMatrix.needsUpdate=!0;let ct=0;if(St){let z=Y("bos"+St.ty,{max:1,boya:0,...Qi[St.ty]}),j=-5.5,Et=Ir((ft-.2)/1.9);if(z){let kt=Dt=>z.sure(Dt),qt=Dt=>{z.M.H.clip[Dt]||(Dt=Dt==="ol"?"vur":"dur"),K.bk0=K.bk,K.bt0=K.bt,K.bbl=1,K.bk=Dt,K.bt=0};if(K.bt+=mt,K.bt0+=mt,K.bbl=Math.max(0,K.bbl-mt/.25),K.bt===0&&!K.g&&qt("yur"),!K.g&&ft>.1&&(K.g=1,qt("yur")),K.g===1&&ft>1.9&&(K.g=2,qt("ulu")),dt.lt&&K.lt!==dt.lt&&(K.lt=dt.lt,qt("sal"),K.vz=ft+.55),K.vz&&ft>K.vz){K.vz=0;for(let Dt=0;Dt<34;Dt++){let me=Math.random()*bu,Ue=1+Math.random()*3;w.at(Math.sin(me)*Ue,.3,j+6+Math.cos(me)*Ue,Math.sin(me)*7,2+Math.random()*3,Math.cos(me)*7,.7,2.4,.9,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][St.ty],.7,St.ty===3?.2:.75,3,2.4)}}St.dead&&ft>ie-.5&&!K.ol&&(K.ol=1,qt("ol")),!K.ol&&["sal","ulu","vur"].includes(K.bk)&&K.bt>kt(K.bk)&&qt("dur"),!K.ol&&ft>ie+.3&&!K.s&&(K.s=1,qt("ulu")),K.bk==="yur"&&ft>2.1&&qt("dur");let It=j-16*(1-Et);z.ekle(0,y(0,It),It,0,1.12,K.bk,K.bt,K.bk0,K.bt0,K.bbl,null,dt.hf?dt.hf*.13:0);let Kt=W(0,0,It,wt,C),zt=W(0,9.5,It,wt,C);dt.bx=Kt[0]/wt,dt.bh=Kt[1]-zt[1],ct=Kt[1]}}for(let z in B)B[z].son();if(dt.wd&&ft>dt.wd){for(let z of[-3.2,0,3.2])Math.random()<mt*16&&(w.at(z+He(1),1+Math.random()*4,-15.5+He(.8),He(.4),2.6,He(.4),1.5,.3,.8,Ge.ates,.85,.9,-.5,.4),w.at(z+He(1),4,-15.5,He(.6)+.5,2.4,He(.4),1.2,3.4,2.2,Ge.duman,.45,0,0,.3));h.position.set(0,4,-14),h.intensity=60+20*Math.sin(Gt*13)}else h.position.set(0,3,0),h.intensity=K.isi*26;if(K.isi>.4&&Math.random()<mt*6)for(let z of[-7.6,7.6])w.at(z,1.5,2+He(9),He(.2),1.4,He(.2),.5,.1,.7,Ge.ates,.8,.9,0,.4);v.Y.k&&Math.random()<mt*40&&w.at(He(14),9+Math.random()*6,He(20),1.2,-3,.5,.16,.16,4,Ge.kar,.95,0,0,0),v.n===4&&Math.random()<mt*22&&w.at(He(14),.3,He(18),He(.6),1.8,He(.6),.12,.03,2.6,Ge.ates,.95,.95,0,.2);let bt=0;for(let z=ot.length-1;z>=0;z--){let j=ot[z];if(j.t+=mt/.62,j.t>=1||mt===0&&ft<.2){ot.splice(z,1);continue}let Et=kt=>[Gs(j.a[0],j.b[0],kt),Gs(j.a[1],j.b[1],kt)+Math.sin(kt*Math.PI)*3.6,Gs(j.a[2],j.b[2],kt)];bt<90&&(ut.position.set(...Et(j.t)),ut.scale.setScalar(1),ut.lookAt(...Et(Math.min(1,j.t+.04))),ut.updateMatrix(),L.setMatrixAt(bt++,ut.matrix),K.isi>.5&&Math.random()<mt*40&&w.at(...Et(j.t),0,.3,0,.2,.05,.3,Ge.ates,.9,.95,0,0))}L.count=bt,L.instanceMatrix.needsUpdate=!0,bt=0;for(let z of dt.st){if(!z.go||z.bit)continue;if(!z.v3){let Kt=z.u,zt=K.U.filter(Ue=>Ue.u.side!==Kt.side&&!(Ue.td&&ft>Ue.td)),Dt=zt[Math.floor(Math.random()*zt.length)];z.v3={a:[Kt.X,1.8,Kt.Z],b:St?[He(1.5),4,-5.5]:Kt.side||!dt.wall||Math.random()<.5?[Dt?Dt.x||Dt.u.X:0,.3,Dt?Dt.z||Dt.u.Z:0]:[He(5),3,-15.5]};let me=W(...z.v3.b,wt,C);z.x=me[0]/wt}let j=$e(ft-z.t,0,1),Et=z.v3,kt=Gs(Et.a[0],Et.b[0],j),qt=Gs(Et.a[1],Et.b[1],j)+Math.sin(j*Math.PI)*8,It=Gs(Et.a[2],Et.b[2],j);if(j>=1){z.bit=1;for(let Kt=0;Kt<16;Kt++)w.at(kt+He(.8),qt+.2,It+He(.8),He(4),1.5+Math.random()*3,He(4),.5,2,.9,Kt%3?Ge.duman:Ge.ates,.6,Kt%3?0:.8,2,1.8);continue}bt<12&&(ut.position.set(kt,qt,It),ut.rotation.set(ft*7,ft*3,0),ut.scale.setScalar(1),ut.updateMatrix(),U.setMatrixAt(bt++,ut.matrix),w.at(kt,qt,It,0,.2,0,.35,.1,.4,K.isi>.5?Ge.ates:Ge.duman,.4,K.isi>.5?.8:0,0,0))}U.count=bt,U.instanceMatrix.needsUpdate=!0,w.kare(mt);let k=W(0,0,1,wt,C),V=W(0,1.75,1,wt,C);dt.sz=Math.max(20,k[1]-V[1]),dt.cx=.5,K.yb=ct,K.ye=W(0,1,-5,wt,C)[1],K.ya=W(0,1,5.5,wt,C)[1],s.render(a,o)};function Zt(mt,at,Gt,dt){let wt=K.B,C=wt.bs&&!mt.side?null:K.U.filter(Pt=>Pt.u.side!==mt.side&&!(Pt.td&&wt.T>Pt.td));if(C&&!C.length)return;let ft=C&&C[Math.floor(Math.random()*C.length)];ot.length<90&&ot.push({t:0,a:[Gt,1.5,dt],b:ft?[ft.x??ft.u.X,1,ft.z??ft.u.Z]:[He(1.6),2+Math.random()*4,-5.2]})}let Wt=0,ce=null;return{kare:Ot,sc:a,cam:o,get S(){return K},hazir:1,yukle(mt){let at=new Set(mt.U.map(Gt=>Gt.hero?"k"+Gt.tr+"mf"[Gt.hero.g]:Gt.tr>2?xt[Gt.i]:Gt.i<5?"u"+Gt.tr+tt[Gt.i]:null));return at.delete(null),at.forEach(Gt=>Y(Gt,Gt==="bos1"?{...Qi[1],boya:0}:null)),mt.bs&&Y("bos"+mt.bs.ty,{max:1,boya:0,...Qi[mt.bs.ty]}),Promise.all(Object.values(G))},ac(mt,at){Wt=1,ce={n:ve.night.value,s:ve.snow.value},ve.snow.value=0,mt.insertBefore(s.domElement,at),s.shadowMap.autoUpdate=!0,K=null,n.size(),n.alt(this)},kapa(mt){Wt&&(Wt=0,ht=null,K=null,mt.insertBefore(s.domElement,mt.firstChild),ve.night.value=ce.n,ve.snow.value=ce.s,n.alt(null),n.size())},ciz(mt){let{B:at,W:Gt,H:dt,d:wt,g:C}=mt;(!K||K.B!==at)&&(P(at),At=0),ht=mt,n.kare(performance.now()),C.setTransform(1,0,0,1,0,0),C.clearRect(0,0,C.canvas.width,C.canvas.height),C.setTransform(wt,0,0,wt,0,0);for(let ft of at.fx)if(ft.k==="num"&&!ft._){ft._=1;let Pt=ft.x>Gt/2?1:0;ft.x=Gt*(.5+(Math.random()-.5)*.5),ft.y=at.bs?Pt?K.yb-at.bh*.5:K.ya:Pt?K.ye:K.ya}at.fx=at.fx.filter(ft=>ft.k==="num"),at.ar.length=0,C.textAlign="center",C.lineJoin="round";for(let ft of at.fx){let Pt=ft.t/ft.l;C.globalAlpha=1-Pt*Pt,C.font='700 21px "Roboto Condensed",sans-serif',C.lineWidth=4,C.strokeStyle="rgba(20,10,5,.85)",C.strokeText(ft.s,ft.x,ft.y-Pt*46),C.fillStyle=ft.c,C.fillText(ft.s,ft.x,ft.y-Pt*46)}C.globalAlpha=1;for(let ft of at.U)if(ft.tag&&at.T<at.tC+1.6){let Pt=ft.hero.n.split(" ")[0];C.globalAlpha=$e(at.tC+1.6-at.T,0,1),C.font='700 15px "Roboto Condensed",sans-serif',C.textAlign="center",C.lineWidth=4,C.lineJoin="round",C.strokeStyle="rgba(20,10,5,.85)",C.strokeText(Pt,ft.tag[0],ft.tag[1]),C.fillStyle="#ffe08a",C.fillText(Pt,ft.tag[0],ft.tag[1]),C.globalAlpha=1}}}}var Lx=[{w:"#6b4526",w2:"#8a5c34",y:["#e9e2d0","#35659c"],a:"#c9a04a"},{w:"#8a5a30",w2:"#b98a50",y:["#f3ead2","#2f9a96"],a:"#d8b25a"},{w:"#5d4a30",w2:"#7d6a44",y:["#e4ead0","#5f8a45"],a:"#a5814f"}];function sp(n,t){let e=new On(n*7+t+5),i=Lx[n],s=[2.5,4.3,6.4][t],r=[.72,1.15,1.65][t],a=[.5,.85,1.25][t],o=14,c=5;e.ao=0;let l=g=>{let x=g/o*2-1,m=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.6)),.62),p=a*(.42+.95*Math.pow(Math.abs(x),2.6)*(x>0?1.25:1)),y=[];for(let _=0;_<=c;_++){let M=_/c,w=r*m*Math.pow(Math.sin(M*1.5708),.7),b=-a*.55*(1-.75*x*x*x*x)+(p+a*.55*(1-.75*x*x*x*x))*(1-Math.cos(M*1.5708));y.push([w,b,x*s])}return y},f=[];for(let g=0;g<=o;g++)f.push(l(g));e.with("ahsap",()=>{for(let g=0;g<o;g++)for(let x=0;x<c;x++){let m=x===c-1?i.a:x%2?i.w:i.w2,p=f[g][x],y=f[g+1][x],_=f[g+1][x+1],M=f[g][x+1],w=v=>[-v[0],v[1],v[2]],b="#3c2a1a";e.quad(p,M,_,y,e.j(m,.06)),e.quad(w(p),w(y),w(_),w(M),e.j(m,.06)),e.quad(p,y,_,M,b),e.quad(w(p),w(M),w(_),w(y),b)}for(let g=1;g<o-1;g++){let x=f[g][c-2],m=f[g+1][c-2],p=a*.22,y=x[0]*.92,_=m[0]*.92;e.quad([y,p,x[2]],[-y,p,x[2]],[-_,p,m[2]],[_,p,m[2]],e.j(i.w2,.08))}});let h=g=>f[Math.round((g/s+1)/2*o)][c][1];if(t)for(let g of[-1,1])for(let x=0;x<(t===1?4:7);x++){let m=(x-(t===1?1.5:3))*s*.19,p=f[Math.round((m/s+1)/2*o)][c];e.push(g*(p[0]+.04),p[1]-.04,m,g*Math.PI/2,1),e.cyl(0,0,0,.001,.001,.001,3,i.a),e.pop(),e.push(g*(p[0]+.05),p[1]-.06,m,0,1,0,-g*Math.PI/2),e.cyl(0,0,0,.27,.25,.05,12,x%2?i.y[1]:i.a,{cap:1}),e.cyl(0,.05,0,.09,.05,.05,8,"#c8ccd0",{cap:1}),e.pop()}let u=g=>{let x=f[g>0?o:0][c],m=Math.sign(g),p=[.6,1.1,1.7][t],y=[0,x[1]-.1,x[2]-m*.05],_=[.12,.17,.24][t];for(let M=1;M<=6;M++){let w=M/6,b=[0,x[1]-.1+p*Math.sin(w*1.9)*1.02,x[2]+m*p*(.5*w-.62*w*w*(m>0?.3:1.2))];e.beam(y,b,_*2*(1-w*.45),i.w,{n:7}),y=b}if(m>0&&n===0){e.box(0,y[1]-.1,y[2]+_*1.3,_*1.7,_*1.5,_*3.2,i.w2);for(let M of[-1,1])e.beam([M*_*.6,y[1]+_,y[2]],[M*_*1.2,y[1]+_*3,y[2]-_*1.6],_*.5,i.a,{n:5}),e.ball(M*_*.9,y[1]+_*.7,y[2]+_*1.6,_*.28,"#ffb03a",{d:0})}else m>0&&e.ball(0,y[1]+_*.6,y[2],_*1.5,i.a,{d:1,sy:1.1})};u(1),u(-1);let d=(g,x,m)=>{e.cyl(0,-.1,g,.06+t*.02,.045+t*.01,x,8,i.w),e.beam([-m,x*.9,g+.05],[m,x*.9,g+.05],.09,i.w2,{n:6}),n!==1&&e.beam([-m*.95,x*.24,g+.1],[m*.95,x*.24,g+.1],.06,i.w2,{n:6}),e.with("kumas",()=>{let _=(M,w)=>{let b=M/8*2-1,v=w/6,S=n===1?m*(1-v*.92):m*(.95+.05*v),I=(n===1?.55:.8)*(1-b*b)*Math.sin(Math.min(1,v*1.05)*Math.PI*.92)*m*.42;return[b*S+(n===1?v*m*.5:0),x*.9-v*x*.66,g+.1+I]};for(let M=0;M<8;M++)for(let w=0;w<6;w++){let b=n===1?w===2?i.y[1]:i.y[0]:i.y[M%2],v=_(M,w),S=_(M+1,w),I=_(M+1,w+1),E=_(M,w+1),F=[0,0,0,0];e.quad(E,I,S,v,b),e.quad(v,S,I,E,b)}}),e.with("kumas",()=>{e.quad([0,x*1.06,g],[0,x*1.06,g-.75],[0,x*.96,g-.6],[0,x*.94,g],i.y[1],[0,1,1,0]),e.quad([0,x*.94,g],[0,x*.96,g-.6],[0,x*1.06,g-.75],[0,x*1.06,g],i.y[1],[0,1,1,0])});for(let p of[-1,1])e.beam([0,x*.92,g],[p*r*.8,a*.4,g-s*.34],.025,"#3a2a1c"),e.beam([0,x*.92,g],[p*r*.8,a*.4,g+s*.3],.025,"#3a2a1c")};return t===0?d(.1,2.6,1.05):t===1?d(.1,4.4,1.9):(d(.9,6.4,2.6),d(-2.7,4.8,1.8),q.crate(e,.4,-.6,.5,.1,a*.22),q.barrel(e,-.5,-.9,.26,.55,void 0,a*.22)),e}function rp(n){let t=new On(91+n),e=di[n];return t.ao=0,t.with("kalas",()=>{for(let i=0;i<26;i++)t.box(0,.42,-9+i*.7,2.5,.13,.64,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(-6+i*.7-.2,.42,6.2,.64,.13,2.1,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(2+i*.7-.2,.42,1.4,.64,.13,2,t.j("#8a6238",.12));for(let i of[-8,-4.6,-1.2,2.2,5.6,8.6])for(let s of[-1,1])t.cyl(s*1.28,-2.2,i,.17,.15,3.3,8,"#5c3f24"),t.cyl(s*1.28,1.08,i,.2,.2,.06,8,"#c9b07a",{cap:1});for(let i of[-6,-3.9])t.cyl(i,-2.2,7.1,.15,.14,3,8,"#5c3f24");for(let i of[4.2,6.2])t.cyl(i,-2.2,.5,.15,.14,3,8,"#5c3f24")}),q.crate(t,.6,-3,.72,.3,.55),q.crate(t,.75,-2.1,.55,-.2,.55),q.barrel(t,-.8,-5.4,.34,.74,void 0,.55),q.barrel(t,-.6,-4.6,.3,.66,void 0,.55),q.sack(t,.8,3.4,.36,.55),q.sack(t,.4,3.8,.32,.55),q.crate(t,-5.2,6.2,.6,.4,.55),t}var ap=["kmoloz","kumtasi","tas"],Nl=(n,t,e)=>new et(n,t,e),Ul=Nl(-3,5,6).normalize(),Si=(n=1)=>(Math.random()-.5)*2*n,Dx=[["#5b7088","#1c2632"],["#8a6a48","#2a1c12"],["#5c7a56","#18241a"]],kx=[["#6c7a86","#1b2229"],["#6c7a86","#1b2229"],["#4f93ab","#12232c"],["#c08a38","#33200c"],["#93403a","#22090e"]],Ux=[["#8a4a30","#22100c"],["#4f7a4c","#122016"],["#6f9fc4","#14283c"],["#b98d50","#33220f"],["#3f8f94","#0c2629"]],Nx=[[-3.9,9.6,1.45],[5.1,-.9,1.62],[-4.1,-1.2,-.05]],Fx={k:[0,0,2,3],b:[0,1,1,3],y:[0,0,2,2],a:[0,1,2,3],m:[0,1,2,2],s:[0,1,2,3],h:[0,1,2,3],t:[0,1,2,3],c:[2,0,0,0]},Ox=["#3c4a70","#25a9a0","#4f9a3a","#e0501c","#7fc8ee","#d8a12e","#a8362c","#7a68e0","#8fd02e","#7a3aa8"].map(Je),zx=Je("#9a8a70");async function op(n,{q:t=1,v:e="0",S3:i}){await Ns("canli.webp?v="+e);let{re:s,ic:r}=n,a=new Ci,o=new In(26,1,.1,200),c=new hi("#fff0d8",3.3),l=new zi("#dfeaff","#8a7355",1.5),f=new hi("#9fc6ff",1.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-8e-4,c.shadow.normalBias=.03,a.add(c,c.target,l,f);let h=new ke(new Ln(2,2),new ei({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new Jt},b:{value:new Jt},t:ve.time},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t; void main(){ vec2 p=v-vec2(.5,.56); float r=length(p*vec2(1.1,1.)); float an=atan(p.y,p.x); float is=.5+.5*sin(an*9.+t*.25); is*=.5+.5*sin(an*5.-t*.18); vec3 c=mix(a*1.15,b,smoothstep(.0,.72,r)); c+=a*is*.22*smoothstep(.62,.05,r); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));h.renderOrder=-10,h.frustumCulled=!1,a.add(h);let u=wi(new mn({vertexColors:!0,shadowSide:nn}),"std",{value:0}),d=new lr(a,r.smat,160),g=[0,1,2].map(L=>{let U=new On(31+L),ot=di[L],Z=L===1?"#c9a874":L===2?"#8b9080":"#8d959b";U.ao=0,U.with(ap[L],()=>{U.cyl(0,-.62,0,1.55,1.42,.3,28,Z,{cap:1}),U.cyl(0,-.32,0,1.3,1.22,.32,28,Z,{cap:1})}),U.em=1.4,U.cyl(0,-.012,0,1.12,1.12,.012,36,L===1?"#ffcf5a":L===2?"#7dff9a":"#6fdcff",{cap:1}),U.em=0,U.with(ap[L],()=>U.cyl(0,-.008,0,1.04,1.04,.02,36,Z,{cap:1}));let ut=new ke(U.done(),u);return ut.receiveShadow=!0,ut.castShadow=!0,ut.visible=!1,a.add(ut),ut}),x={},m={},p=(L,U)=>x[L]?x[L]:(m[L]||(m[L]=bs(L+".bin?v="+e).then(ot=>{let Z=new Gi(ot,{max:1,boya:1,kb:.012,ts:Cr,...U});a.add(Z.mesh),Z.mesh.visible=!1;let ut=Z.M.g.p,D=Z.M.H;Z.boy=1,x[L]=Z}).catch(ot=>{console.error(ot),setTimeout(()=>delete m[L],5e3)})),null),y={},_=(L,U,ot)=>y[L+U+ot]||=(()=>{let Z=ks(L,U,ot,(Dn[L]||[0,0,5])[2]),ut=new qn,D=new ke(Z.done(),u);D.castShadow=D.receiveShadow=!0,ut.add(D);let lt=[];for(let xt of Z.subs||[]){let K=new ke(xt.g.done(),u),P=Nl(1,1,1),rt=Nl(0,0,0),W=new pn;xt.m.decompose(rt,W,P),K.position.copy(xt.p),K.quaternion.copy(W),K.scale.copy(P),K.castShadow=!0,ut.add(K),lt.push([K,Nl(...xt.ax),xt.sp])}D.geometry.computeBoundingBox();let tt=D.geometry.boundingBox;return ut.visible=!1,a.add(ut),{G:ut,sp:lt,h:tt.max.y,r:Math.max(tt.max.x,-tt.min.x,tt.max.z,-tt.min.z),at:Z.fires||[]}})(),M={},w=[1.2,1.6,2.4,1.6,3,2.4,3,1.6,4,2.2,2.6,4],b=(L,U)=>{let ot;if(ot=L.match(/^h(\d)([mf])$/))return{t:"k",id:"k"+ot[1]+ot[2],tr:+ot[1],h:2.05};if(ot=L.match(/^u(\d)lord/))return ot[1]<3?{t:"k",id:"k"+ot[1]+"m",tr:+ot[1],h:2.05}:null;if(ot=L.match(/^u3(inf|arc|cav|eli)/)){let Z=["inf","arc","cav","eli"].indexOf(ot[1]);return{t:"h",id:["hyaban","hkurt","hayi","bos1"][Z],tr:2,h:[1.35,1.5,2,9][Z],o:Z===3?{...Qi[1],boya:0}:{boya:0},s:Z===3?.24:1.1}}if(ot=L.match(/^u([0-2])(inf|arc|cav|eli|sco|set)(?:_(\d))?/))return{t:"a",id:"u"+ot[1]+({sco:"cav",set:"koy"}[ot[2]]||ot[2]),tr:+ot[1],h:ot[2]==="cav"||ot[2]==="sco"?2.75:2.1,sv:+ot[3]||1};if(L==="ram"||L==="cat")return{t:"m",id:L,tr:+U.dataset.tr||0,h:2.2};if(ot=L.match(/^b(\d)(main|tower|trap)/))return ot[1]<3?{t:"b",id:ot[2],tr:+ot[1],l:[1,1,5,10,15,20][+U.dataset.st||3]||10}:null;if(ot=L.match(/^d_(.+)/)){let Z=ot[1]==="f7"||ot[1]==="f8"?"f6":ot[1];return Dn[Z]?{t:"b",id:Z,tr:+U.dataset.tr||0,l:[1,1,5,10,15,20][+U.dataset.st||3]||10}:null}return(ot=L.match(/^e([kbyhastmc])(\d)$/)||L.match(/^it([abchkmsty])$/))?{t:"e",id:ot[1],set:ot[2]==null?-1:+ot[2]}:null},v={},S={},I=(L,U)=>S[L+"_"+U]||=sp(L,U).done(),E=L=>v[L]||=(()=>{let U=new qn,ot=(W,H,ht,At,Ot=0,Zt=1)=>{let Wt=new ke(W,u);return Wt.position.set(H,ht,At),Wt.rotation.y=Ot,Wt.scale.setScalar(Zt),Wt.castShadow=Wt.receiveShadow=!0,U.add(Wt),Wt},Z=new Ln(120,110,60,50).rotateX(-Math.PI/2).translate(0,0,-8),ut=Z.attributes.position,D=new Float32Array(ut.count),lt=(W,H)=>-13.5+2.2*Math.sin(W*.21)+1.1*Math.sin(W*.5+1);for(let W=0;W<ut.count;W++)D[W]=$e((ut.getZ(W)-lt(ut.getX(W),0))*.34,-1,5);Z.setAttribute("dp",new dn(D,1));let tt=new ke(Z,r.wm);tt.renderOrder=1,U.add(tt);let xt=new On(L+71),K=L===0?"#e8eef4":L===1?"#e0c48a":"#7f9a4e";xt.ao=0,xt.with(L===1?"kumtasi":"duz",()=>{for(let W=0;W<40;W++){let H=-40+W*2,ht=lt(H),At=lt(H+2);xt.quad([H,-.5,ht+1.4],[H+2,-.5,At+1.4],[H+2,.9,At-1.6],[H,.9,ht-1.6],L===0?"#cfd8de":"#d8c08c"),xt.quad([H,.9,ht-1.6],[H+2,.9,At-1.6],[H+2,1.6,-60],[H,1.6,-60],K)}}),ot(xt.done(),0,0,0),ot(rp(L).done(),0,0,0);for(let[W,H,ht,At,Ot,Zt]of[["ware",11,-9.5,-19.5,.25,1],["market",9,8.8,-19.8,-.2,.95],["tower",12,17.5,-21,0,1],["work",9,-19.5,-23,.3,1],["main",9,1,-31,0,1.25]])ot(ks(W,L,H,(Dn[W]||[0,0,5])[2]).done(),ht,.95,At,Ot,Zt);let P=L===0?["cam","ikiz"]:L===1?["palm","hurma"]:["mese","cam","ulu"],rt=[];for(let W=0;W<26;W++){let H=-34+W*2.7+Si(.8),ht=-26-Math.abs(Si(16));rt.push([P[W%P.length],H,1.1,ht,5+Math.random()*3,1,1,L===0?1:0])}return U.add(cr(rt)),U.visible=!1,a.add(U),{G:U,g:[0,1,2].map(W=>{let H=ot(I(L,W),0,0,0);return H.visible=!1,H})}})(),F=new WeakMap,B=[],G=0,X=()=>{for(let L of B)L.visible=!1;B=[]},Y=L=>{L.visible=!0,B.push(L)};function pt(L,U,ot,Z,ut,D,lt,tt){X();let xt=tt.closest(".t1,.t2,.t3,.t4"),K=xt?+xt.className.match(/\bt([1-4])\b/)[1]:0,P=L.t==="x"?Ux[L.ty]:L.t==="e"?kx[K]:Dx[L.tr];h.material.uniforms.a.value.set(P[0]),h.material.uniforms.b.value.set(P[1]);let rt=L.h||2,W=1.5,H=U.yaw,ht=0,At=.16+(U.pit||0);if("kah".includes(L.t)){let dt=p(L.id,L.o);if(!dt)return 0;lt&&Y(g[L.tr]);let wt=U.kl||"dur",C=dt.sure(wt);U.kt=(U.kt||0)+Z,wt!=="dur"&&U.kt>C&&(U.k0=wt,U.t0=U.kt,U.kl="dur",U.kt=0,U.bl=1),U.vur&&(U.vur=0,U.k0=wt,U.t0=U.kt,U.kl="sal",U.kt=0,U.bl=1),U.bl=Math.max(0,(U.bl||0)-Z/.22);let ft=U.kl||"dur",Pt=bo[L.tr];dt.bas(),dt.ekle(0,0,0,H+(L.t==="k"?.22:L.t==="h"?.6:.15),(L.s||1)*(L.t==="a"&&L.sv>1,1),dt.M.H.clip[ft]?ft:"dur",U.kt,U.k0&&dt.M.H.clip[U.k0]?U.k0:"dur",U.t0||0,U.bl,L.t==="h"?null:[Pt.r,Pt.g,Pt.b],0),dt.son(),B.push(dt.mesh),rt=L.h*(L.id==="bos1"?.24:1),W=L.t==="h"?2:L.id.endsWith("cav")?2.6:1.75,lt&&L.t==="k"&&(rt*=1.02)}else if(L.t==="x"){let dt=p("bos"+L.ty,{boya:0,...Qi[L.ty]});if(!dt)return 0;U.kt=(U.kt||0)+Z;let wt=U.kl||"ulu";L.olu?(dt.bas(),dt.ekle(0,0,0,H+.35,1,"ol",99,"ol",99,0,null,0)):(U.kt>dt.sure(wt)*(wt==="dur"?1.4:1)&&(U.k0=wt,U.t0=U.kt,U.kl=wt==="dur"?Math.random()<.55?"ulu":"sal":"dur",U.kt=0,U.bl=1),U.bl=Math.max(0,(U.bl||0)-Z/.3),dt.bas(),dt.ekle(0,0,0,H+.35,1,U.kl||"ulu",U.kt,U.k0||"dur",U.t0||0,U.bl,null,0)),dt.son(),B.push(dt.mesh),rt=10,W=13,At=.2+(U.pit||0),Math.random()<Z*9&&d.at(Si(6),.2,Si(4),Si(.4),1.6,Si(.3),.16,.04,3,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][L.ty],.9,.9,0,.2)}else if(L.t==="b"){let dt=_(L.id,L.tr,L.l);Y(dt.G),dt.G.rotation.y=H;for(let[wt,C,ft]of dt.sp)wt.rotateOnAxis(C,ft*Z);rt=dt.h*1,W=dt.r*2.5,At=.46+(U.pit||0);for(let wt of dt.at.slice(0,3))if(Math.random()<Z*14){let C=Math.cos(H),ft=Math.sin(H);d.at(wt[0]*C+wt[2]*ft,wt[1],-wt[0]*ft+wt[2]*C,Si(.2),1.3,Si(.2),.4,.1,.5,Ge.ates,.8,.85,-.5,.5)}}else if(L.t==="m"){let dt=M[L.id]||=(()=>{let wt=new ke(wo(L.id),u);return wt.castShadow=!0,a.add(wt),wt})();lt&&Y(g[L.tr]),Y(dt),dt.rotation.y=H,W=2.6}else if(L.t==="e"){let dt=Math.max(0,K-1),wt=p("e"+L.id+Fx[L.id][dt],{ts:L.id==="c"?Cr:w,boya:1,kb:L.id==="c"?.012:.006});if(!wt)return 0;let C=L.set<0?zx:Ox[L.set],ft=L.id==="c",Pt=ft?0:.1+.04*Math.sin(ot*1.6);U.kt=(U.kt||0)+Z,ft&&U.vur&&(U.vur=0,U.kl="sal",U.kt=0),ft&&U.kl&&U.kt>wt.sure(U.kl)&&(U.kl=null,U.kt=0),wt.bas(),wt.ekle(0,Pt,0,ft?H+.7:U.ty==null?H*2:H,1,ft&&U.kl||"dur",U.kt,"dur",0,0,[C.r,C.g,C.b],0),wt.son(),B.push(wt.mesh),rt=ft?2.35:wt.M.H.h||1.9,W=ft?2.7:1.9,Math.random()<Z*(3+K*5)&&d.at(Si(1),.1,Si(.8),Si(.1),.55,Si(.1),.055,.015,1.9,K>3?Ge.ates:Ge.altin,.95,.9,0,.2),Y(g[[0,0,2,1,1][K]||0])}else if(L.t==="l"){let dt=E(L.tr);Y(dt.G),U.px=(U.px||0)+((U.tx||0)-(U.px||0))*.15,dt.g.forEach((ie,St)=>{let le=L.sh[St],[Xt,Ut,R]=Nx[St];ie.visible=le>0;let T=$e((ot-(U.g0||=ot))/4-(2-St)*.2,0,1),Q=1-(1-T)**3;ie.position.set(Xt+(1-Q)*26*(St===1?1:-1),.12+.07*Math.sin(ot*1.3+St*2),Ut+(1-Q)*6),ie.rotation.set(.018*Math.sin(ot*1.1+St),R*1+0,.035*Math.sin(ot*.9+St*1.7))});let wt=L.gece;h.material.uniforms.a.value.set("#bfe0f2").lerp(new Jt("#24365e"),wt),h.material.uniforms.b.value.set("#7fb6d8").lerp(new Jt("#0d1730"),wt),L.tr===0&&Math.random()<Z*30&&d.at(Si(14),9,Si(14),.8,-2.4,.4,.13,.13,5,Ge.kar,.9,0,0,0);let C=ut/D,ft=C>1?27:32;o.aspect=C,o.near=1,o.far=140,o.updateProjectionMatrix(),o.position.set(U.px+Math.sin(.32)*ft,9.6,3.5+Math.cos(.32)*ft),o.lookAt(U.px,1.9,-3.5),o.updateMatrixWorld();let Pt=c.shadow.camera;return Object.assign(Pt,{left:-24,right:24,top:24,bottom:-24,near:.1,far:160}),Pt.updateProjectionMatrix(),c.position.copy(Ul).multiplyScalar(70),c.target.position.set(0,0,-6),f.position.set(30,20,-40),gn.uSD.value.copy(Ul).transformDirection(o.matrixWorldInverse),Sn.uSD.value.copy(gn.uSD.value),r.WU.fg.value.set("#bfe0f2"),1}let Ot=ut/D,Zt=Math.tan(o.fov*Math.PI/360),Wt=lt?L.t==="e"?.62:.34:.1,ce=Math.max((rt+Wt)/2/Zt*1.08,W/2/Zt/Ot*1.02)+W*.3;o.aspect=Ot,o.near=ce*.1,o.far=ce*4,o.updateProjectionMatrix();let mt=rt*.5-(lt?L.t==="e"?.06:.1:.02)*Math.min(rt,3);o.position.set(0,mt+Math.sin(At)*ce,Math.cos(At)*ce),o.lookAt(0,mt,0),o.updateMatrixWorld();let at=Math.max(W,rt)*.75,Gt=c.shadow.camera;return Object.assign(Gt,{left:-at,right:at,top:at,bottom:-at,near:.1,far:at*8}),Gt.updateProjectionMatrix(),c.position.copy(Ul).multiplyScalar(at*4),f.position.set(at*3,at*2,-at*4),gn.uSD.value.copy(Ul).transformDirection(o.matrixWorldInverse),Sn.uSD.value.copy(gn.uSD.value),c.target.position.set(0,mt,0),1}let N=0;return{coz:b,hazir:1,kare(L,U){let ot=Math.min(.1,(U-N)/1e3||.016),Z=U/1e3;N=U;let ut=s.domElement,D=s.getPixelRatio(),lt=ve.night.value,tt=ve.snow.value,xt=0,K=document.getElementById("sh"),P=ut.getBoundingClientRect(),rt=K&&!K.hidden?K.getBoundingClientRect():null,W=rt?Math.max(0,rt.left-P.left+8):0,H=rt?Math.max(0,P.bottom-rt.bottom+8):0,ht=rt?rt.width-16:P.width,At=rt?rt.height-16:P.height;for(let{c:Ot,o:Zt}of L){let Wt=F.get(Ot);Wt||(Wt={yaw:0,ph:Math.random()*6},F.set(Ot,Wt),it(Ot,Wt));let ce=Ot.clientWidth,mt=Ot.clientHeight,at=!!Ot.dataset.big||Zt.t==="x"||Zt.t==="l";if(!ce||!mt||!at&&Wt.cizildi&&U-Wt.cizildi<90)continue;let Gt=Math.min(1,ht/ce,At/mt),dt=Math.floor(ce*Gt),wt=Math.floor(mt*Gt);if(Wt.ty==null?Wt.yaw+=((at?.38:.2)*Math.sin(Z*.55+Wt.ph)-Wt.yaw)*.04:Wt.yaw+=(Wt.ty-Wt.yaw)*.35,Wt.pit=(Wt.pit||0)+((Wt.tp||0)-(Wt.pit||0))*.2,xt++||(ve.night.value=0,ve.snow.value=0,gn.uN.value=0,gn.uT.value=Z,d.kare(ot)),!pt(Zt,Wt,Z,at?ot:Math.min(.15,(U-(Wt.cizildi||U))/1e3),dt,wt,at,Ot))continue;Wt.cizildi=U,d.m.visible=at,s.setScissorTest(!0),s.setViewport(W,H,dt,wt),s.setScissor(W,H,dt,wt);let ft=s.shadowMap.autoUpdate;s.shadowMap.needsUpdate=!0,s.render(a,o),s.shadowMap.autoUpdate=ft;let Pt=Math.min(D,2),ie=Math.round(ce*Pt),St=Math.round(mt*Pt);(Ot.width!==ie||Ot.height!==St)&&(Ot.width=ie,Ot.height=St);let le=Ot.getContext("2d");le.setTransform(1,0,0,1,0,0),le.globalAlpha=1,le.globalCompositeOperation="source-over",le.drawImage(ut,W*D,ut.height-(H+wt)*D,dt*D,wt*D,0,0,ie,St)}return xt&&(X(),s.setScissorTest(!1),s.setViewport(0,0,ut.clientWidth,ut.clientHeight),ve.night.value=lt,ve.snow.value=tt,gn.uN.value=lt),xt}};function it(L,U){let ot=null,Z=0,ut=0,D=0;L.addEventListener("pointerdown",tt=>{if(U.vur=1,!(!L.dataset.big&&L.id!=="bsc"&&L.id!=="pcv")){ot=tt.clientX,Z=tt.clientY,ut=U.yaw,D=U.pit||0,U.ty=U.yaw,U.tp=D;try{L.setPointerCapture(tt.pointerId)}catch{}}}),L.addEventListener("pointermove",tt=>{if(ot!=null){if(L.id==="pcv"){U.tx=$e((U.tx||0)-(tt.clientX-ot)*.045,-8,8),ot=tt.clientX;return}U.ty=ut+(tt.clientX-ot)/90,U.tp=$e(D+(tt.clientY-Z)/300,-.12,.5)}});let lt=()=>{ot=null,U.ph=0,setTimeout(()=>{ot==null&&(U.yaw=Math.atan2(Math.sin(U.yaw),Math.cos(U.yaw)),U.ty=null,U.tp=0)},1600)};L.addEventListener("pointerup",lt),L.addEventListener("pointercancel",lt)}}var es=window.E,un=window.G,rn=window.VillageView,En=window.MapView,Pr=window.Anim,hr=window.MapGL,So={vi:rn.init,mi:En.init,gi:hr.init},ba=Pr.gs==="d"||Pr.q>1?0:1,Ol=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),Vs=document.getElementById("app"),Fl=n=>document.getElementById(n);Vs.insertBefore(Ol,Vs.firstChild);var wu=document.createElement("style");wu.textContent='#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}#bt .bf.bek3::after{content:"";position:absolute;inset:0;z-index:5;background:#22313a url(art/logo.webp) 50% 42%/62% no-repeat}canvas.an3{display:block;touch-action:pan-y}#bt #g3{pointer-events:none}@keyframes yk3{to{transform:rotate(1turn)}}';document.head.append(wu);var zl=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)zl=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{zl=!1}var jt=window.R3={K:null,D:null,hata:null,q:ba,ek:[],canvas:Ol,VER:Vi},cp=zl?Hd("",ba):Promise.reject(new Error("webgl2 yok"));cp.catch(n=>{jt.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(zl){hr.init=()=>{hr.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>"+(window.RR_D==="en"?"Building the world\u2026":"D\xFCnya kuruluyor\u2026")+"</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=P=>{let rt=Pr.dpr([2.5,1.5,2][Pr.q]||2),W=P.clientWidth,H=P.clientHeight,ht=Math.round(W*rt),At=Math.round(H*rt);(P.width!==ht||P.height!==At)&&(P.width=ht,P.height=At);let Ot=P.getContext("2d");return Ot.setTransform(rt,0,0,rt,0,0),Ot.clearRect(0,0,W,H),[W,H,Ot]},i=()=>un.V[un.cur],s=P=>{let rt=i();return rt&&es.lv(rt,P)||0},r=()=>window.Day.now().n,a=30,o=0,c=0,l=1;Pr.pace=()=>{};let f=()=>{let P=performance.now(),rt=P-c;if(c=P,!(rt>300||rt<5)&&(a+=(rt-a)*.06,++o>70&&a>48&&l>.5)){l=l>.8?.75:.5,o=0,a=34;let W=jt.K.re;W.setPixelRatio(Math.max(.75,W.getPixelRatio()*.75)),jt.K.size(),l<=.5&&(W.shadowMap.enabled=!1)}},h=null,u=null,d=null,g=0,x=-1,m=-1,p={},y=0;Object.assign(rn,{burst:{},ub:{},bq:{},hs:{}}),En.gl={},En.bst={},rn.init=function(P,rt){h=P,u=rt,Vs.append(n);let W;rn.cam={get z(){return jt.K?95/jt.K.C.td:1},set z(H){jt.K&&(jt.K.C.td=95/H,jt.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},cp.then(()=>{jt.K=qd(Ol,{q:ba,tr:i()?i().tr:0,lv:s,elle:1,tap:H=>{H&&(d=H,g=performance.now(),u(H))}}),m=un.cur,x=i()?i().tr:0,jt.K.C.d=150;for(let H of jt.ek)H(jt.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(H=>{jt.hata=H,t(),console.error(H),_()})};let _=()=>{wu.remove(),Ol.remove(),rn.init=So.vi,En.init=So.mi,hr.init=So.gi,rn.draw=En.draw=()=>{},So.vi(Fl("cv"),u),So.mi(Fl("cm"),I),hr.init(Fl("cmg"))};rn.focus=P=>{jt.K&&Dn[P]&&(jt.K.focus(P,P==="main"?60:48),d=P,g=performance.now())},rn.reset=()=>{if(jt.K){let P=jt.K.C;P.tx=1,P.tz=7,P.td=95,jt.K.lim()}};let M=P=>{let[rt,W,H]=Dn[P],ht=jt.K.C;return[rt+Math.sin(ht.a)*H*.82,.3,W+Math.cos(ht.a)*H*.82]};rn.screen=P=>{if(!jt.K||!jt.K.S[P])return[Vs.clientWidth/2,Vs.clientHeight/2];if(P==="wall")return jt.K.scr(0,4,38);let[rt,W]=Dn[P];return jt.K.scr(rt,Math.min(jt.K.S[P].top,8)*.4,W)};let w=(P,rt,W,H,ht,At,Ot,Zt)=>{let Wt=12.5*Zt;P.save(),P.translate(rt,W),P.beginPath(),P.arc(0,0,Wt+1.8,0,7),P.fillStyle="#2a1a10",P.fill(),P.beginPath(),P.arc(0,0,Wt,0,7),P.fillStyle=ht?"#4b7a34":"#5b4028",P.fill(),P.lineWidth=1.6,P.strokeStyle=ht?"#d9ec9a":"#c9a066",P.stroke(),At&&(P.beginPath(),P.arc(0,0,Wt+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-At.b)/(At.e-At.b))),P.strokeStyle="#ffd257",P.lineWidth=3,P.stroke()),P.fillStyle="#fff4d8",P.font=`700 ${13*Zt}px "Roboto Condensed",sans-serif`,P.textAlign="center",P.textBaseline="middle",P.fillText(H||"+",0,.8),P.restore()},b=P=>{let rt=Math.max(0,Math.ceil(P/1e3)),W=rt/3600|0,H=rt%3600/60|0;return rt%=60,(W?W+":"+String(H).padStart(2,"0"):H)+":"+String(rt).padStart(2,"0")},v=(P,rt,W,H,ht,At="#fff4d8")=>{P.font=`700 ${ht}px "Roboto Condensed",sans-serif`,P.textAlign="center",P.textBaseline="middle",P.lineJoin="round",P.lineWidth=ht*.3,P.strokeStyle="rgba(24,12,4,.85)",P.strokeText(rt,W,H),P.fillStyle=At,P.fillText(rt,W,H)};rn.draw=function(P){let[rt,W,H]=e(h),ht=jt.K,At=i();if(!ht||!At)return;if(jt.D&&jt.acik==="map"&&jt.D.goster(0),jt.acik="koy",rn.done||(rn.done=1,rn.reset()),m!==un.cur||x!==At.tr){m=un.cur,x=At.tr;for(let C in p)ht.insa(C,0);p={},ht.yeni(At.tr),ht.C.d=140}let Ot=r(),[Zt,Wt]=es.xy(un.cur),ce=hr.bio(Zt,Wt,un.W.seed);ht.set({lv:s,night:Ot,snow:ce[0]>.5?1:0});let mt={},at=Date.now();(At.q||[]).forEach(C=>mt[C.s]=mt[C.s]||C);for(let C in ht.S){let ft=!!(mt[C]&&mt[C].b<=at);ft!==!!p[C]&&(p[C]=ft,ht.insa(C,ft))}f(),ht.kare(performance.now());let Gt=P/1e3,dt=performance.now();for(let C in rn.bq)rn.burst[C]=dt,delete rn.bq[C];for(let C in rn.ub)dt-rn.ub[C]<1500?rn.burst.barr=rn.ub[C]:delete rn.ub[C];let wt=Math.max(.86,Math.min(1.2,62/ht.C.d+.32));for(let C in rn.burst){let ft=(dt-rn.burst[C])/1900;if(ft<0)continue;if(ft>1||!ht.S[C]){delete rn.burst[C];continue}let Pt=rn.screen(C),ie=900/ht.C.d*(Dn[C]?Dn[C][2]:6)*.22,St=1-ft;H.save(),H.globalCompositeOperation="lighter";let le=H.createRadialGradient(Pt[0],Pt[1],0,Pt[0],Pt[1],ie*2);le.addColorStop(0,`rgba(255,220,120,${.6*St})`),le.addColorStop(1,"rgba(255,170,50,0)"),H.fillStyle=le,H.fillRect(Pt[0]-ie*2,Pt[1]-ie*2,ie*4,ie*4);for(let Xt=0;Xt<18;Xt++){let Ut=Xt*2.4,R=Math.min(1,ft*1.25),T=Pt[0]+Math.cos(Ut)*ie*(.4+R*1.2),Q=Pt[1]+Math.sin(Ut)*ie*.5-Math.sin(R*2.6)*ie*(1+Xt%4*.25),Ft=4.5*(1-R);H.fillStyle=`rgba(255,${210+Xt%3*18},130,${1-R})`,H.beginPath(),H.moveTo(T,Q-Ft*1.7),H.lineTo(T+Ft*.6,Q),H.lineTo(T,Q+Ft*1.7),H.lineTo(T-Ft*.6,Q),H.fill()}H.restore()}for(let C in ht.S){if(!Dn[C]&&C!=="wall")continue;let ft=C==="wall"?ht.scr(0,5.4,38):ht.scr(...M(C));if(ft[2]>1||ft[0]<-30||ft[1]<40||ft[0]>rt+30||ft[1]>W)continue;let Pt=s(C),ie=rn.can&&rn.can[C],St=mt[C];w(H,ft[0],ft[1],Pt,ie,St&&St.b<=at?St:null,Gt,wt),St&&St.b<=at&&v(H,b(St.e-at),ft[0],ft[1]+21*wt,13.5*wt,"#ffe08a")}if(d&&dt-g<420&&ht.S[d]){let C=rn.screen(d),ft=(dt-g)/420;H.strokeStyle=`rgba(255,236,160,${1-ft})`,H.lineWidth=3,H.beginPath(),H.ellipse(C[0],C[1],26+ft*26,14+ft*15,0,0,7),H.stroke()}if(rn.hint&&ht.S[rn.hint]){let C=rn.hint,ft=C==="wall"?ht.scr(0,8,38):ht.scr(Dn[C][0],Math.min(ht.S[C].top,11)+1,Dn[C][1]),Pt=ft[1]-8+Math.sin(Gt*5)*5;H.fillStyle="#ffd257",H.strokeStyle="#2a1a10",H.lineWidth=2,H.beginPath(),H.moveTo(ft[0],Pt+14),H.lineTo(ft[0]-12,Pt),H.lineTo(ft[0]-5,Pt),H.lineTo(ft[0]-5,Pt-14),H.lineTo(ft[0]+5,Pt-14),H.lineTo(ft[0]+5,Pt),H.lineTo(ft[0]+12,Pt),H.closePath(),H.fill(),H.stroke()}};let S=null,I=null,E=null,F=Math.sqrt(3)*40,B=48,G=132,X=P=>G/P;En.init=function(P,rt){S=P,I=rt,En.cam={get x(){return jt.D?jt.D.C.x/mi*F:0},get y(){return jt.D?jt.D.C.z/Bs*B:0},set x(W){jt.D&&(jt.D.C.tx=jt.D.C.x=W/F*mi)},set y(W){jt.D&&(jt.D.C.tz=jt.D.C.z=W/B*Bs)},get z(){return jt.D?G/jt.D.C.td:1.1},set z(W){jt.D&&(jt.D.C.td=G/W,jt.D.lim())},min:()=>.126,max:5,fix(){},glide(){}}};let Y=()=>{jt.dp||!jt.K||(jt.dp=1,Vs.append(n),n.classList.remove("g"),setTimeout(()=>Qd(jt.K,{E:es,G:un,q:ba,v:Vi,bio:hr.bio,gun:r,sec:P=>{En.sel=P,I(P)},isaret:()=>{En.sel=null}}).then(P=>{jt.D=P;let rt=E||[un.cur,1.25];P.git(rt[0],X(rt[1]||1.25));for(let W=0;W<30&&P.hazirla(6);W++);E=null,t()}).catch(P=>{console.error(P),jt.hata=P,jt.dp=0,t()}),30))};En.go=(P,rt)=>{En.done=1,jt.D?jt.D.git(P,rt?X(rt):0):E=[P,rt||1.25],En.sel=P},En.glide=(P,rt)=>{if(!jt.D){E=[P,1.2];return}let[W,H]=es.xy(P),[ht,At]=es.xy(rt),Ot=kn(W,H),Zt=Un(H),Wt=kn(ht,At)-Ot,ce=Un(At)-Zt,mt=Math.hypot(Wt,ce)||1,at=Math.min(.5,14/mt);jt.D.suz(Ot+Wt*at,Zt+ce*at)},En.screen=P=>{if(!jt.D)return[Vs.clientWidth/2,Vs.clientHeight/2];let[rt,W]=es.xy(P);return jt.D.scr(kn(rt,W),1.5,Un(W))},En.center=()=>jt.D?jt.D.merkez():[0,0],En.pick=(P,rt)=>jt.D?jt.D.altigen(P/F*mi,rt/B*Bs):[0,0];let pt={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},N=es.RAD,it=null;En.mini=P=>{let rt=2*N+1,W=4,H=un.W.seed;P.width!==rt*W&&(P.width=P.height=rt*W);let ht=P.getContext("2d");if(!it){it=document.createElement("canvas"),it.width=it.height=rt*W;let Zt=it.getContext("2d");Zt.fillStyle="#2f8fae",Zt.fillRect(0,0,rt*W,rt*W);for(let Wt=N;Wt>=-N;Wt--)for(let ce=-N;ce<=N;ce++){let mt=es.tile(ce,Wt,H).k,at=hr.kind(ce,Wt,H),Gt=(ce+N+.5*(Wt&1))*W,dt=(N-Wt)*W;Zt.fillStyle=mt==="lake"?"#2f8fae":mt==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[at]:mt==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[at]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[at],Zt.fillRect(Gt,dt,W+.5,W+.5),(mt==="npc"||mt==="oasis")&&(Zt.fillStyle=mt==="npc"?"#7a2a1a":"#fff3a6",Zt.fillRect(Gt+1,dt+1,2,2))}}ht.drawImage(it,0,0);let At=(Zt,Wt,ce,mt)=>{for(let[at,Gt]of[[ce+1.5,"#1c120b"],[ce,mt]])ht.beginPath(),ht.arc(Zt,Wt,at,0,7),ht.fillStyle=Gt,ht.fill()};for(let Zt in un.V){let Wt=un.V[Zt];if(Wt.o==="npc"||Wt.kind!=="v")continue;let[ce,mt]=es.xy(Zt);At((ce+N+.5)*W,(N-mt+.5)*W,4,pt[un.rel(Wt.o)])}let Ot=un.boss&&un.boss();if(Ot&&!Ot.dead){let[Zt,Wt]=es.xy(Ot.k);At((Zt+N+.5)*W,(N-Wt+.5)*W,4,"#ff9b3d")}if(jt.D){let Zt=jt.D.C,Wt=W/mi,ce=W/Bs,mt=Zt.x*Wt+(N+.5)*W,at=Zt.z*ce+(N+.5)*W,Gt=Zt.d*.56*S.clientWidth/S.clientHeight*Wt,dt=Zt.d*.62*ce;ht.save(),ht.translate(mt,at),ht.rotate(-Zt.a);for(let[wt,C]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])ht.strokeStyle=C,ht.lineWidth=wt,ht.beginPath(),ht.moveTo(-Gt*1.3,-dt),ht.lineTo(Gt*1.3,-dt),ht.lineTo(Gt*.85,dt*.75),ht.lineTo(-Gt*.85,dt*.75),ht.closePath(),ht.stroke();ht.restore()}};let L={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},U=(P,rt,W,H,ht,At)=>{let[Ot,Zt,Wt]=L[ht];P.font=`700 ${At}px "Roboto Condensed",sans-serif`,P.textAlign="center",P.textBaseline="middle";let ce=P.measureText(rt).width+At*1.3,mt=At*1.55,at=At*.5;P.beginPath(),P.moveTo(W-ce/2-at,H-mt/2),P.lineTo(W+ce/2+at,H-mt/2),P.lineTo(W+ce/2,H),P.lineTo(W+ce/2+at,H+mt/2),P.lineTo(W-ce/2-at,H+mt/2),P.lineTo(W-ce/2,H),P.closePath();let Gt=P.createLinearGradient(0,H-mt/2,0,H+mt/2);return Gt.addColorStop(0,Ot),Gt.addColorStop(1,Zt),P.lineJoin="round",P.lineWidth=At*.34,P.strokeStyle="rgba(20,10,4,.55)",P.stroke(),P.fillStyle=Gt,P.fill(),P.lineWidth=At*.1,P.strokeStyle="#e8c27a",P.stroke(),P.fillStyle=Wt,P.fillText(rt,W,H+At*.06),ce},ot=(P,rt,W,H,ht)=>{let At=rt<4?["#7fb53c","#3f6f1c"]:rt<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];P.beginPath(),P.moveTo(W-ht,H-ht*.95),P.quadraticCurveTo(W,H-ht*1.35,W+ht,H-ht*.95),P.lineTo(W+ht,H+ht*.15),P.quadraticCurveTo(W+ht*.8,H+ht*.95,W,H+ht*1.35),P.quadraticCurveTo(W-ht*.8,H+ht*.95,W-ht,H+ht*.15),P.closePath(),P.lineWidth=ht*.5,P.strokeStyle="rgba(20,10,4,.6)",P.stroke();let Ot=P.createLinearGradient(0,H-ht,0,H+ht);Ot.addColorStop(0,At[0]),Ot.addColorStop(1,At[1]),P.fillStyle=Ot,P.fill(),P.lineWidth=ht*.2,P.strokeStyle="#ffe3a6",P.stroke(),P.fillStyle="#fff",P.font=`700 ${ht*1.45}px "Roboto Condensed",sans-serif`,P.textAlign="center",P.textBaseline="middle",P.fillText(rt,W,H+ht*.08)};En.draw=function(P){let[rt,W,H]=e(S);if(!jt.K)return;if(!jt.D)return Y();let ht=jt.D;jt.acik!=="map"&&(ht.goster(1),jt.acik="map"),En.done||(En.done=1,un.cur&&En.go(un.cur,1.25),En.sel=null),ht.secim(En.sel||null),f(),jt.K.kare(performance.now());let At=ht.C.d,Ot=Math.max(.72,Math.min(1.15,78/At+.1)),Zt=[],Wt=Math.max(.62,Ot),ce=(dt,wt,C,ft)=>{dt.beginPath(),dt.moveTo(wt[0],wt[1]-6*ft),dt.lineTo(wt[0]+5*ft,wt[1]),dt.lineTo(wt[0],wt[1]+6*ft),dt.lineTo(wt[0]-5*ft,wt[1]),dt.closePath(),dt.lineWidth=3*ft,dt.strokeStyle="rgba(20,10,4,.7)",dt.stroke(),dt.fillStyle=C,dt.fill(),dt.lineWidth=1.2,dt.strokeStyle="#ffe3a6",dt.stroke()};for(let[dt,wt]of ht.TUM){let C=wt.id[0],ft=un.V[dt];if(At>260&&wt.npc||At>460&&(C==="h"||C==="f"))continue;let Pt=ht.scr(wt.X,wt.Y,wt.Z+6.6);if(Pt[2]>1||Pt[0]<-80||Pt[0]>rt+80||Pt[1]<30||Pt[1]>W+20)continue;let ie=un.V[dt];if(ie&&ie.kind==="v"){let St=un.rel(ie.o),le=St==="foe"&&un.warFoe&&un.warFoe(ie.o);if(At>430&&dt!==un.cur&&dt!==En.sel){Zt.push([Pt[1]+(St==="me"?5e3:0),()=>ce(H,ht.scr(wt.X,wt.Y+3,wt.Z),le?"#ff2d1a":{me:"#35c5e0",ally:"#55d062",foe:"#e5533f",npc:"#b98a55"}[St],St==="me"?1.25:.95)]);continue}Zt.push([Pt[1],()=>U(H,ie.n,Pt[0],Pt[1],St==="foe"&&un.warFoe&&un.warFoe(ie.o)?"war":St,13*Ot)])}else wt.id[0]==="h"||wt.id[0]==="f"?ie&&ie.o&&ie.o!=="npc"&&Zt.push([Pt[1],()=>{let St=un.rel(ie.o);H.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[St],H.strokeStyle="#ffe3a6",H.lineWidth=1.5,H.beginPath(),H.moveTo(Pt[0],Pt[1]-22*Ot),H.lineTo(Pt[0]+17*Ot,Pt[1]-16*Ot),H.lineTo(Pt[0],Pt[1]-10*Ot),H.closePath(),H.fill(),H.stroke(),H.beginPath(),H.moveTo(Pt[0],Pt[1]-24*Ot),H.lineTo(Pt[0],Pt[1]),H.strokeStyle="#3a2616",H.lineWidth=2.4,H.stroke()}]):wt.npc&&Zt.push([Pt[1],()=>ot(H,wt.npc,Pt[0],Pt[1],9*Wt*Math.min(1,190/At))])}let mt=un.boss&&un.boss(),at=ht.bosss();if(mt&&at&&!mt.dead){let dt=ht.scr(at.x,at.y+9.4,at.z);dt[2]<1&&Zt.push([1e4,()=>{let wt=84*Ot,C=window.E.boss.N[mt.ty].n;U(H,C,dt[0],dt[1],"boss",14*Ot),H.fillStyle="#1c0f08d9",H.fillRect(dt[0]-wt/2-2,dt[1]+13*Ot,wt+4,8*Ot),H.fillStyle="#d8432f",H.fillRect(dt[0]-wt/2,dt[1]+14.5*Ot,wt*Math.max(0,mt.hp/mt.mx),5*Ot)}])}let Gt=Date.now();for(let dt of ht.MV.values()){if(dt.px==null)continue;let wt=ht.scr(dt.px,ht.zem(dt.px,dt.pz)+3.6,dt.pz);if(wt[2]>1||wt[0]<-20||wt[0]>rt+20||wt[1]<40||wt[1]>W)continue;let C=dt.m,ft=!dt.me&&un.rel(C.o)!=="ally";Zt.push([2e4,()=>v(H,(ft?"\u2694 ":"")+b(C.arr-Gt),wt[0],wt[1],13*Ot,ft?"#ff9a86":C.k==="ret"?"#ffe59a":C.k==="trd"?"#c6f0a6":"#ffffff")])}Zt.sort((dt,wt)=>dt[0]-wt[0]).forEach(dt=>dt[1]())};let Z=null,ut=()=>Z||=ip(jt.K,{E:es,q:ba,v:Vi}).then(P=>{jt.SV=P}).catch(P=>{console.error(P),jt.hata=P});jt.savasAc=async(P,rt,W)=>!jt.K||(await ut(),!jt.SV)?!1:(await Promise.race([jt.SV.yukle(P),new Promise(H=>setTimeout(H,6e3))]),!0),jt.savasGir=(P,rt)=>{jt.D&&jt.acik==="map"&&jt.D.goster(0),jt.acik="savas",jt.SV.ac(P,rt)},jt.savasCik=()=>{jt.SV&&jt.SV.kapa(Vs),jt.acik=null};let D=Pr.dom,lt=null;Pr.dom=P=>{let rt=[],W=document.querySelectorAll("canvas.an, canvas.an3, #bsc, #pcv");if(jt.K&&W.length&&!lt&&(lt=op(jt.K,{q:ba,v:Vi}).then(H=>{jt.VT=H}).catch(H=>{console.error(H),jt.hata=H})),jt.VT){let H=innerHeight;for(let ht of W){let At=ht.id==="pcv"?xt(ht):ht.id==="bsc"?{t:"x",ty:+ht.dataset.ty,olu:ht.dataset.dead==="1"}:jt.VT.coz(ht.dataset.an||"",ht);if(!At)continue;ht.classList.contains("an")&&ht.classList.replace("an","an3");let Ot=ht.getBoundingClientRect();!Ot.width||Ot.bottom<0||Ot.top>H||rt.push({c:ht,o:At})}if(rt.length){let ht=rt.filter(Ot=>Ot.c.dataset.big||Ot.o.t==="x"||Ot.o.t==="l"),At=rt.filter(Ot=>!ht.includes(Ot));tt=(tt+1)%Math.max(1,At.length),jt.VT.kare([...ht,...At.slice(tt,tt+2)],performance.now())}}D(P)};let tt=0,xt=P=>{let rt=i();if(!rt)return null;let W=rt.sh||[0,0,0];return{t:"l",tr:rt.tr,sh:W,gece:r()}},K=()=>{if(window.BossUI&&!BossUI._3){let P=BossUI.frame;BossUI._3=1,BossUI.frame=rt=>{jt.VT||P(rt)}}if(window.Sea&&!Sea._3){let P=Sea.frame;Sea._3=1,Sea.frame=rt=>{let W=Fl("pcv");W&&jt.VT&&(W.id="_pcv"),P(rt),W&&(W.id="pcv")}}};setTimeout(K,0),addEventListener("load",K)}return pp(Bx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
