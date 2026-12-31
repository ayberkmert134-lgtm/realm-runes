var Oyun3D=(()=>{var Ec=Object.defineProperty;var Hd=Object.getOwnPropertyDescriptor;var Wd=Object.getOwnPropertyNames;var Xd=Object.prototype.hasOwnProperty;var qd=(n,t)=>{for(var e in t)Ec(n,e,{get:t[e],enumerable:!0})},Yd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wd(t))!Xd.call(n,s)&&s!==e&&Ec(n,s,{get:()=>t[s],enumerable:!(i=Hd(t,s))||i.enumerable});return n};var Kd=n=>Yd(Ec({},"__esModule",{value:!0}),n);var g2={};qd(g2,{Ses:()=>zn});var Gu=0,oh=1,Vu=2;var lr=1,Hu=2,Kr=3,Hs=0,ai=1,tn=2,cr=0,Ws=1,Da=2,lh=3,ch=4,Xs=5;var mi=100,Wu=101,Xu=102,qu=103,Yu=104,qs=200,ts=201,Ku=202,Zu=203,hh=204,ka=205,ju=206,Ju=207,$u=208,Qu=209,tf=210,ef=211,nf=212,sf=213,rf=214,Vo=0,Ho=1,Wo=2,Or=3,Xo=4,qo=5,Yo=6,Ko=7,gl=0,af=1,of=2,es=0,uh=1,fh=2,dh=3,ph=4,mh=5,gh=6,Ua=7;var xh=300,_s=301,Ys=302,Na=303,Fa=304,Ki=1e3,qi=1001,Zo=1002,Mn=1003,xl=1004;var vh=1005;var An=1006,lf=1007;var Hn=1008;var oi=1009,_h=1010,yh=1011,Zr=1012,vl=1013,Bi=1014,gi=1015,xi=1016,_l=1017,yl=1018,hr=1020,Mh=35902,bh=35899,wh=1021,Sh=1022,Wn=1023,Zi=1026,ns=1027,Ml=1028,bl=1029,Ks=1030,wl=1031;var Sl=1033,Oa=33776,za=33777,Ba=33778,Ga=33779,Tl=35840,Al=35841,El=35842,Cl=35843,Rl=36196,Il=37492,Pl=37496,Ll=37488,Dl=37489,Va=37490,kl=37491,Ul=37808,Nl=37809,Fl=37810,Ol=37811,zl=37812,Bl=37813,Gl=37814,Vl=37815,Hl=37816,Wl=37817,Xl=37818,ql=37819,Yl=37820,Kl=37821,Zl=36492,jl=36494,Jl=36495,$l=36283,Ql=36284,Ha=36285,tc=36286;var ga=2300,jo=2301,Bo=2302,$c=2303,Qc=2400,th=2401,eh=2402;var cf=3200,Wa=3201;var ec=0,hf=1,ei="",Bn="srgb",xa="srgb-linear",va="linear",sn="srgb";var Go=7680;var uf=519,ff=512,df=513,pf=514,Th=515,mf=516,gf=517,Ah=518,Eh=519,xf=35044,Xa=35048;var Ch="300 es",wi=2e3,zr=2001;function Zd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function Jd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vf(){let n=_a("canvas");return n.style.display="block",n}var uu={},Br=null;function Rh(...n){let t="THREE."+n.shift();Br?Br("log",t,...n):console.log(t,...n)}function _f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=_f(n);let t="THREE."+n.shift();if(Br)Br("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ie(...n){n=_f(n);let t="THREE."+n.shift();if(Br)Br("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in uu||(uu[t]=!0,Le(...n))}function yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mf={[Vo]:Vo,[Wo]:Yo,[Xo]:Xo,[Or]:qo,[Ho]:Ho,[Yo]:Wo,[Ko]:Ko,[qo]:Or},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Jo=180/Math.PI;function qa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Ze(n,t,e){return Math.max(t,Math.min(e,n))}function $d(n,t){return(n%t+t)%t}function Rc(n,t,e){return(1-e)*n+e*t}function nc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ih(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function tp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ih(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ke=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==u||c!==d||f!==p){let m=l*u+c*d+f*p+h*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+u*o,c=c*g+d*o,f=f*g+p*o,h=h*g+x*o}else{l=l*g+u*o,c=c*g+d*o,f=f*g+p*o,h=h*g+x*o;let _=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=_,c*=_,f*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*h+l*d-c*u,t[e+1]=l*p+f*u+c*h-o*d,t[e+2]=c*p+f*d+o*u-l*h,t[e+3]=f*p-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"YXZ":this._x=u*f*h+c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"ZXY":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h-u*d*p;break;case"ZYX":this._x=u*f*h-c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h+u*d*p;break;case"YZX":this._x=u*f*h+c*d*p,this._y=c*d*h+u*f*p,this._z=c*f*p-u*d*h,this._w=c*f*h-u*d*p;break;case"XZY":this._x=u*f*h-c*d*p,this._y=c*d*h-u*f*p,this._z=c*f*p+u*d*h,this._w=c*f*h+u*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ic.copy(this).projectOnVector(t),this.sub(Ic)}reflect(t){return this.sub(Ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ze(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new tt,fu=new hn,Pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],_=s[1],y=s[4],M=s[7],w=s[2],b=s[5],v=s[8];return r[0]=a*x+o*_+l*w,r[3]=a*m+o*y+l*b,r[6]=a*g+o*M+l*v,r[1]=c*x+f*_+h*w,r[4]=c*m+f*y+h*b,r[7]=c*g+f*M+h*v,r[2]=u*x+d*_+p*w,r[5]=u*m+d*y+p*b,r[8]=u*g+d*M+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,p=e*h+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=u*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pc.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pc.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new Pe,du=new Pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new Pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===sn&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===sn&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:va,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:i,transfer:sn,toXYZ:du,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var Ke=ep();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=_a("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=qa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lc(s[a].image)):r.push(Lc(s[a]))}else r=Lc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var ip=0,Dc=new tt,Yn=class n extends ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qi,s=qi,r=An,a=Hn,o=Wn,l=oi,c=n.DEFAULT_ANISOTROPY,f=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=qa(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=xh;Yn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ze(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,w=(g+1)/2,b=(f+u)/4,v=(h+x)/4,S=(p+m)/4;return y>M&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=v/i):M>w?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=S/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=v/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(u-f)*(u-f));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(h-x)/_,this.z=(u-f)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ze(this.x,t.x,e.x),this.y=Ze(this.y,t.y,e.y),this.z=Ze(this.z,t.z,e.z),this.w=Ze(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ze(this.x,t,e),this.y=Ze(this.y,t,e),this.z=Ze(this.z,t,e),this.w=Ze(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qo=class extends ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Qo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Oi=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,f,h,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,h,u,d,p,x,m)}set(t,e,i,s,r,a,o,l,c,f,h,u,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=h,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,p=c*f,x=c*h;e[0]=u+x*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,p=c*f,x=c*h;e[0]=u-x*o,e[4]=-a*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,p=o*f,x=o*h;e[0]=l*f,e[4]=p*c-d,e[8]=u*c+x,e[1]=l*h,e[5]=x*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=x-u*h,e[8]=p*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+x,e[5]=a*f,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*f,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ps.crossVectors(i,ui),Ps.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ps.crossVectors(i,ui)),Ps.normalize(),po.crossVectors(ui,Ps),s[0]=Ps.x,s[4]=po.x,s[8]=ui.x,s[1]=Ps.y,s[5]=po.y,s[9]=ui.y,s[2]=Ps.z,s[6]=po.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],_=i[3],y=i[7],M=i[11],w=i[15],b=s[0],v=s[4],S=s[8],I=s[12],C=s[1],F=s[5],z=s[9],O=s[13],V=s[2],X=s[6],ht=s[10],k=s[14],at=s[3],P=s[7],D=s[11],ot=s[15];return r[0]=a*b+o*C+l*V+c*at,r[4]=a*v+o*F+l*X+c*P,r[8]=a*S+o*z+l*ht+c*D,r[12]=a*I+o*O+l*k+c*ot,r[1]=f*b+h*C+u*V+d*at,r[5]=f*v+h*F+u*X+d*P,r[9]=f*S+h*z+u*ht+d*D,r[13]=f*I+h*O+u*k+d*ot,r[2]=p*b+x*C+m*V+g*at,r[6]=p*v+x*F+m*X+g*P,r[10]=p*S+x*z+m*ht+g*D,r[14]=p*I+x*O+m*k+g*ot,r[3]=_*b+y*C+M*V+w*at,r[7]=_*v+y*F+M*X+w*P,r[11]=_*S+y*z+M*ht+w*D,r[15]=_*I+y*O+M*k+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*d-c*u,y=o*d-c*h,M=o*u-l*h,w=a*d-c*f,b=a*u-l*f,v=a*h-o*f;return e*(x*_-m*y+g*M)-i*(p*_-m*w+g*b)+s*(p*y-x*w+g*v)-r*(p*M-x*b+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-i*a,y=e*l-s*a,M=e*c-r*a,w=i*l-s*o,b=i*c-r*o,v=s*c-r*l,S=f*x-h*p,I=f*m-u*p,C=f*g-d*p,F=h*m-u*x,z=h*g-d*x,O=u*g-d*m,V=_*O-y*z+M*F+w*C-b*I+v*S;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return t[0]=(o*O-l*z+c*F)*X,t[1]=(s*z-i*O-r*F)*X,t[2]=(x*v-m*b+g*w)*X,t[3]=(u*b-h*v-d*w)*X,t[4]=(l*C-a*O-c*I)*X,t[5]=(e*O-s*C+r*I)*X,t[6]=(m*M-p*v-g*y)*X,t[7]=(f*v-u*M+d*y)*X,t[8]=(a*z-o*C+c*S)*X,t[9]=(i*C-e*z-r*S)*X,t[10]=(p*b-x*M+g*_)*X,t[11]=(h*M-f*b-d*_)*X,t[12]=(o*I-a*F-l*S)*X,t[13]=(e*F-i*I+s*S)*X,t[14]=(x*y-p*w-m*_)*X,t[15]=(f*w-h*y+u*_)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,p=r*h,x=a*f,m=a*h,g=o*h,_=l*c,y=l*f,M=l*h,w=i.x,b=i.y,v=i.z;return s[0]=(1-(x+g))*w,s[1]=(d+M)*w,s[2]=(p-y)*w,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+g))*b,s[6]=(m+_)*b,s[7]=0,s[8]=(p+y)*v,s[9]=(m-_)*v,s[10]=(1-(u+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),o=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Di.copy(this);let c=1/a,f=1/o,h=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=f,Di.elements[5]*=f,Di.elements[6]*=f,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,e.setFromRotationMatrix(Di),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===wi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===zr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=wi,l=!1){let c=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===wi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===zr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Sr=new tt,Di=new Fe,sp=new tt(0,0,0),rp=new tt(1,1,1),Ps=new tt,po=new tt,ui=new tt,mu=new Fe,gu=new hn,Si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ap=0,xu=new tt,Tr=new hn,fs=new Fe,mo=new tt,ha=new tt,op=new tt,lp=new hn,vu=new tt(1,0,0),_u=new tt(0,1,0),yu=new tt(0,0,1),Mu={type:"added"},cp={type:"removed"},Ar={type:"childadded",child:null},kc={type:"childremoved",child:null},Uc=!0,Nc=!0,$n=class n extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=qa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new tt,e=new Si,i=new hn,s=new tt(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Pe}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(vu,t)}rotateY(t){return this.rotateOnAxis(_u,t)}rotateZ(t){return this.rotateOnAxis(yu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vu,t)}translateY(t){return this.translateOnAxis(_u,t)}translateZ(t){return this.translateOnAxis(yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?mo.copy(t):mo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ha,mo,this.up):fs.lookAt(mo,ha,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(fs),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mu),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nc=t}};$n.DEFAULT_UP=new tt(0,1,0);var Nn=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},er={h:0,s:0,l:0};function Fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ke.workingColorSpace){if(t=$d(t,1),e=Ze(e,0,1),i=Ze(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return Ke.workingToColorSpace(Jn.copy(this),t),Math.round(Ze(Jn.r*255,0,255))*65536+Math.round(Ze(Jn.g*255,0,255))*256+Math.round(Ze(Jn.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ke.workingColorSpace){Ke.workingToColorSpace(Jn.copy(this),e);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ke.workingColorSpace){return Ke.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=Bn){Ke.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,i=Jn.g,s=Jn.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(er),ki.s===0&&(ki.h=er.h),er.s===0&&(er.h=ki.h);let i=Rc(ki.h,er.h,e),s=Rc(ki.s,er.s,e),r=Rc(ki.l,er.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new jt;jt.NAMES=bf;var Ji=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ti=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new tt,ds=new tt,Oc=new tt,ps=new tt,Er=new tt,Cr=new tt,bu=new tt,zc=new tt,Bc=new tt,Gc=new tt,Vc=new rn,Hc=new rn,Wc=new rn,ya=class n{constructor(t=new tt,e=new tt,i=new tt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ui.subVectors(s,e),ds.subVectors(i,e),Oc.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(ds),l=Ui.dot(Oc),c=ds.dot(ds),f=ds.dot(Oc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,p=(a*f-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Vc.setScalar(0),Hc.setScalar(0),Wc.setScalar(0),Vc.fromBufferAttribute(t,e),Hc.fromBufferAttribute(t,i),Wc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Hc,r.y),a.addScaledVector(Wc,r.z),a}static isFrontFacing(t,e,i,s){return Ui.subVectors(i,e),ds.subVectors(t,e),Ui.cross(ds).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ui.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Er.subVectors(s,i),Cr.subVectors(r,i),zc.subVectors(t,i);let l=Er.dot(zc),c=Cr.dot(zc);if(l<=0&&c<=0)return e.copy(i);Bc.subVectors(t,s);let f=Er.dot(Bc),h=Cr.dot(Bc);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(Er,a);Gc.subVectors(t,r);let d=Er.dot(Gc),p=Cr.dot(Gc);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Cr,o);let m=f*p-d*h;if(m<=0&&h-f>=0&&d-p>=0)return bu.subVectors(r,s),o=(h-f)/(h-f+(d-p)),e.copy(s).addScaledVector(bu,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Er,a).addScaledVector(Cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(t.matrixWorld),this.union(go)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ua),xo.subVectors(this.max,ua),Rr.subVectors(t.a,ua),Ir.subVectors(t.b,ua),Pr.subVectors(t.c,ua),!Xc(up,Rr,Ir,Pr,xo)))return!1;Ls.subVectors(Ir,Rr),Ds.subVectors(Pr,Ir),nr.subVectors(Rr,Pr);let e=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-nr.z,nr.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,nr.z,0,-nr.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-nr.y,nr.x,0];return Xc(e,Rr,Ir,Pr,xo)?(vo.crossVectors(Ls,Ds),e=[vo.x,vo.y,vo.z],Xc(e,Rr,Ir,Pr,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Ni=new tt,go=new $i,Rr=new tt,Ir=new tt,Pr=new tt,Ls=new tt,Ds=new tt,nr=new tt,ua=new tt,xo=new tt,vo=new tt,ir=new tt,up=[1,0,0,0,1,0,0,0,1];function Xc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ir.fromArray(n,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),f=i.dot(ir);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Dn=new tt,_o=new ke,fp=0,en=class extends ji{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xf,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Ih(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix3(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tp(t,this.array)}};var Ma=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qe=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},dp=new $i,fa=new tt,qc=new tt,Us=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(qc)),this.expandByPoint(fa.copy(t.center).sub(qc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pp=0,bi=new Fe,Yc=new $n,Lr=new tt,fi=new $i,da=new $i,Wi=new tt,yo=new tt,Mo=new tt,kn=class n extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=qa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zd(t)?ba:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Yc.lookAt(t),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,fi.min),Mo.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];da.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(fi.min,da.min),Mo.addVectors(fi.max,da.max),fi.expandByPoint(yo),fi.expandByPoint(Mo)):(fi.expandByPoint(da.min),fi.expandByPoint(da.max))}fi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Wi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Wi.fromBufferAttribute(o,c),l&&(Lr.fromBufferAttribute(t,c),Wi.add(Lr)),s=Math.max(s,i.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new tt,l[I]=new tt;let f=new tt,h=new tt,u=new tt,d=new ke,p=new ke,x=new ke,m=new tt,g=new tt;function _(I,C,F){c[I]=c[C]=c[F]=1,f.fromBufferAttribute(i,I),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,F),h.sub(f),u.sub(f),p.sub(d),x.sub(d);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(z),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(z),o[I].add(m),o[C].add(m),o[F].add(m),l[I].add(g),l[C].add(g),l[F].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,C=y.length;I<C;++I){let F=y[I],z=F.start,O=F.count;for(let V=z,X=Math.min(t.count,z+O);V<X;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new tt,w=new tt,b=new tt,v=new tt;function S(I){b.fromBufferAttribute(s,I),v.copy(b);let C=o[I];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,C);let z=w.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,z)}for(let I=0,C=i.count;I<C;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,l=new tt,c=new tt,f=new tt,h=new tt;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let g=0;g<f;g++)u[p++]=c[d++]}return new en(u,f,h)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new tt,mp=new tt,gp=new Pe,Fi=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kc.subVectors(i,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gp.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Ns=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=qa(),this.name="",this.type="Material",this.blending=Ws,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=ka,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gs=new tt,Zc=new tt,bo=new tt,wo=new tt,wa=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Zc.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=wo.dot(this.direction),l=-wo.dot(bo),c=wo.lengthSq(),f=Math.abs(1-a*a),h,u,d,p;if(f>0)if(h=a*l-o,u=a*o-l,p=r*f,h>=0)if(u>=-p)if(u<=p){let x=1/f;h*=x,u*=x,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Zc).addScaledVector(bo,u),d}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,y=i.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(f),v,S,I,C,F,z,O,V,X,ht,k,at;if(M>=w&&M>=b?(I=l,z=h,X=p,at=g,l>=0?(v=c,S=f,C=u,F=d,O=x,V=m,ht=_,k=y):(v=f,S=c,C=d,F=u,O=m,V=x,ht=y,k=_)):w>=b?(I=c,z=u,X=x,at=_,c>=0?(v=f,S=l,C=d,F=h,O=m,V=p,ht=y,k=g):(v=l,S=f,C=h,F=d,O=p,V=m,ht=g,k=y)):(I=f,z=d,X=m,at=y,f>=0?(v=l,S=c,C=h,F=u,O=p,V=x,ht=g,k=_):(v=c,S=l,C=u,F=h,O=x,V=p,ht=_,k=g)),I===0)return null;let P=v/I,D=S/I,ot=1/I,Mt=C-P*z,Ut=F-D*z,H=O-P*X,Nt=V-D*X,At=ht-P*at,Qt=k-D*at,nt=At*Nt-Qt*H,G=Mt*Qt-Ut*At,wt=H*Ut-Nt*Mt;if(s){if(nt<0||G<0||wt<0)return null}else if((nt<0||G<0||wt<0)&&(nt>0||G>0||wt>0))return null;let j=nt+G+wt;if(j===0)return null;let Z=ot*(nt*z+G*X+wt*at);return(j>0?Z<0:Z>0)?null:this.at(Z/j,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new Fe,sr=new wa,So=new Us,Su=new tt,To=new tt,Ao=new tt,Eo=new tt,Tu=new tt,Au=new tt,Eu=new tt,Co=new ke,Ro=new ke,Io=new ke,jc=new rn,Po=new rn,Cu=new tt,Lo=new tt,Ue=class extends $n{constructor(t=new kn,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let c=0,f=a.length;c<f;c++){let h=l[c];h!==0&&(jc.fromBufferAttribute(a[c],e),o?Po.addScaledVector(jc,h):Po.addScaledVector(jc.sub(i),h))}i.add(Po)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),sr.copy(t.ray).recast(t.near),!(So.containsPoint(sr.origin)===!1&&(sr.intersectSphere(So,Su)===null||sr.origin.distanceToSquared(Su)>(t.far-t.near)**2))&&(wu.copy(r).invert(),sr.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=Do(this,g,t,i,c,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=Do(this,a,t,i,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,w=y;M<w;M+=3){let b=M,v=M+1,S=M+2;s=Do(this,g,t,i,c,f,h,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let _=m,y=m+1,M=m+2;s=Do(this,a,t,i,c,f,h,_,y,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vp(n,t,e,i,s,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Hs,o),l===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lo);return c<e.near||c>e.far?null:{distance:c,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,To),n.getVertexAttribute("position",l,Ao),n.getVertexAttribute("position",c,Eo);let f=vp(n,t,e,i,To,Ao,Eo,Cu);if(f){let h=new tt;ya.getBarycoord(Cu,To,Ao,Eo,h),s&&(n.getVertexAttribute("uv",o,Co),n.getVertexAttribute("uv",l,Ro),n.getVertexAttribute("uv",c,Io),f.uv=new ke().addScaledVector(Co,h.x).addScaledVector(Ro,h.y).addScaledVector(Io,h.z)),r&&(n.getVertexAttribute("uv1",o,Co),n.getVertexAttribute("uv1",l,Ro),n.getVertexAttribute("uv1",c,Io),f.uv1=new ke().addScaledVector(Co,h.x).addScaledVector(Ro,h.y).addScaledVector(Io,h.z)),a&&(n.getVertexAttribute("normal",o,Tu),n.getVertexAttribute("normal",l,Au),n.getVertexAttribute("normal",c,Eu),f.normal=new tt().addScaledVector(Tu,h.x).addScaledVector(Au,h.y).addScaledVector(Eu,h.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new tt,materialIndex:0};ya.getNormal(To,Ao,Eo,u.normal),f.face=u,f.barycoord=h}return f}var ar=class extends Yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Mn,f=Mn,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new Fe,Ru=new Fe,ko=[],Iu=new $i,_p=new Fe,pa=new Ue,ma=new Us,Vn=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,_p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Iu.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),ma.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),t.ray.intersectsSphere(ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Ru.multiplyMatrices(i,Dr),pa.matrixWorld=Ru,pa.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(s*this.count),s,this.count,Ml,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new Us,yp=new ke(.5,.5),Uo=new tt,Fs=class{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,d-f,g-p,w-_).normalize(),s[1].setComponents(c+a,d+f,g+p,w+_).normalize(),s[2].setComponents(c+o,d+h,g+x,w+y).normalize(),s[3].setComponents(c-o,d-h,g-x,w-y).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,d-u,g-m,w-M).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-M).normalize(),e===wi)s[5].setComponents(c+l,d+u,g+m,w+M).normalize();else if(e===zr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){rr.center.set(0,0,0);let e=yp.distanceTo(t.center);return rr.radius=.7071067811865476+e,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Fe,el=class n{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Sa=class extends Yn{constructor(t=[],e=_s,i,s,r,a,o,l,c,f){super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Yn{constructor(t,e,i=Bi,s,r,a,o=Mn,l=Mn,c,f=Zi,h=1){if(f!==Zi&&f!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ta=class extends vs{constructor(t,e=Bi,i=_s,s,r,a=Mn,o=Mn,l,c=Zi){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xr=class n extends kn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(h,2));function p(x,m,g,_,y,M,w,b,v,S,I){let C=M/v,F=w/S,z=M/2,O=w/2,V=b/2,X=v+1,ht=S+1,k=0,at=0,P=new tt;for(let D=0;D<ht;D++){let ot=D*F-O;for(let Mt=0;Mt<X;Mt++){let Ut=Mt*C-z;P[x]=Ut*_,P[m]=ot*y,P[g]=V,c.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[g]=b>0?1:-1,f.push(P.x,P.y,P.z),h.push(Mt/v),h.push(1-D/S),k+=1}}for(let D=0;D<S;D++)for(let ot=0;ot<v;ot++){let Mt=u+ot+X*D,Ut=u+ot+X*(D+1),H=u+(ot+1)+X*(D+1),Nt=u+(ot+1)+X*D;l.push(Mt,Ut,Nt),l.push(Ut,H,Nt),at+=6}o.addGroup(d,at,I),d+=at,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ea=class n extends kn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],p=0,x=[],m=i/2,g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function _(){let M=new tt,w=new tt,b=0,v=(e-t)/i;for(let S=0;S<=r;S++){let I=[],C=S/r,F=C*(e-t)+t;for(let z=0;z<=s;z++){let O=z/s,V=O*l+o,X=Math.sin(V),ht=Math.cos(V);w.x=F*X,w.y=-C*i+m,w.z=F*ht,h.push(w.x,w.y,w.z),M.set(X,v,ht).normalize(),u.push(M.x,M.y,M.z),d.push(O,1-C),I.push(p++)}x.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let C=x[I][S],F=x[I+1][S],z=x[I+1][S+1],O=x[I][S+1];(t>0||I!==0)&&(f.push(C,F,O),b+=3),(e>0||I!==r-1)&&(f.push(F,z,O),b+=3)}c.addGroup(g,b,0),g+=b}function y(M){let w=p,b=new ke,v=new tt,S=0,I=M===!0?t:e,C=M===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),p++;let F=p;for(let z=0;z<=s;z++){let V=z/s*l+o,X=Math.cos(V),ht=Math.sin(V);v.x=I*ht,v.y=m*C,v.z=I*X,h.push(v.x,v.y,v.z),u.push(0,C,0),b.x=X*.5+.5,b.y=ht*.5*C+.5,d.push(b.x,b.y),p++}for(let z=0;z<s;z++){let O=w+z,V=F+z;M===!0?f.push(V,V+1,O):f.push(V+1,V,O),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nl=class n extends kn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new tt,M=new tt,w=new tt;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],w),l(y,M,w,_)}function l(_,y,M,w){let b=w+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let I=_.clone().lerp(M,S/b),C=y.clone().lerp(M,S/b),F=b-S;for(let z=0;z<=F;z++)z===0&&S===b?v[S][z]=I:v[S][z]=I.clone().lerp(C,z/F)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let C=Math.floor(I/2);I%2===0?(u(v[S][C+1]),u(v[S+1][C]),u(v[S][C])):(u(v[S][C+1]),u(v[S+1][C+1]),u(v[S+1][C]))}}function c(_){let y=new tt;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function f(){let _=new tt;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}p(),h()}function h(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(y,M,w),v=Math.min(y,M,w);b>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function p(){let _=new tt,y=new tt,M=new tt,w=new tt,b=new ke,v=new ke,S=new ke;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),b.set(a[C+0],a[C+1]),v.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),w.copy(_).add(y).add(M).divideScalar(3);let F=m(w);x(b,C+0,_,F),x(v,C+2,y,F),x(S,C+4,M,F)}}function x(_,y,M,w){w<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var or=class n extends nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var En=class n extends kn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<f;g++){let _=g*u-a;for(let y=0;y<c;y++){let M=y*h-r;p.push(M,-_,0),x.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;d.push(y,M,b),d.push(M,w,b)}this.setIndex(d),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ur(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Lu(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ni(n){let t={};for(let e=0;e<n.length;e++){let i=ur(n[e]);for(let s in i)t[s]=i[s]}return t}function Lu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Mp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ke.workingColorSpace}var wf={clone:ur,merge:ni},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xn=class extends Ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ec,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Os=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sl=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function No(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends zs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case th:r=t,o=2*e-i;break;case eh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:a=t,l=2*i-e;break;case eh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,_=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-d)*m+(1.5+d)*x+.5*p,M=d*m-d*x;for(let w=0;w!==o;++w)r[w]=g*a[f+w]+_*a[c+w]+y*a[l+w]+M*a[h+w];return r}},al=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},ol=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ll=class extends zs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,_=h[g],y=h[g+1],M=t*u+p*2,w=f[M],b=f[M+1],v=Tp(i,e,_,w,s);r[p]=Sf(v,x,y,b,m)}return r}};function Sf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Sp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Tp(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Sf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Sp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),No(t.settings)&&(i.settings={inTangents:kr(t.settings.inTangents,Array),outTangents:kr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ll(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case $c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;No(this.settings)&&(Du(this.settings.inTangents,t),Du(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;No(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Jd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,No(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ku(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=jo;var Bs=class extends pi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ga;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="color";var hl=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="number";var ul=class extends zs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends pi{constructor(t,e,i){super(t,e,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ga;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tf=new dl,pl=class{constructor(t){this.manager=t!==void 0?t:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=class extends $n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ai=class extends qr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jc=new Fe,Uu=new tt,Nu=new tt,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Uu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new tt,Oo=new hn,Xi=new tt,Ia=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Fo,Oo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,Xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new tt,Fu=new ke,Ou=new ke,yn=class extends Ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jo*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,Ou),e.subVectors(Ou,Fu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nh=class extends Ra{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends qr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends Ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ih=class extends Ra{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ti=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var zi=class extends kn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ur=-90,Nr=1,Yr=class extends $n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ur,Nr,t,e);s.layers=this.layers,this.add(s);let r=new yn(Ur,Nr,t,e);r.layers=this.layers,this.add(r);let a=new yn(Ur,Nr,t,e);a.layers=this.layers,this.add(a);let o=new yn(Ur,Nr,t,e);o.layers=this.layers,this.add(o);let l=new yn(Ur,Nr,t,e);l.layers=this.layers,this.add(l);let c=new yn(Ur,Nr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ml=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",Ap=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",Ep="[^"+Lh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Rp=/(WCOD+)?/.source.replace("WCOD",Ep),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Lp=new RegExp("^"+Cp+Rp+Ip+Pp+"$"),Dp=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],sh=class{constructor(t,e,i){let s=i||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},gn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Lp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(i)||zo.includes(e.objectIndex)||zo.includes(s)||zo.includes(r)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=sh;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v2=new Float32Array(1);var zu=new Fe,La=class{constructor(t,e,i=0,s=1/0){this.ray=new wa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,i=[]){return rh(t,this,i,e),i.sort(Bu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)rh(t[s],this,i,e);return i.sort(Bu),i}};function Bu(n,t){return n.distance-t.distance}function rh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)rh(r[a],t,e,!0)}}var ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function kh(n,t,e,i){let s=kp(i);switch(e){case wh:return n*t;case Ml:return n*t/s.components*s.byteLength;case bl:return n*t/s.components*s.byteLength;case Ks:return n*t*2/s.components*s.byteLength;case wl:return n*t*2/s.components*s.byteLength;case Sh:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Sl:return n*t*4/s.components*s.byteLength;case Oa:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case Ga:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(n,16)*Math.max(t,8)/4;case Tl:case El:return Math.max(n,8)*Math.max(t,8)/2;case Rl:case Il:case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Va:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zl:case jl:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ha:case tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(n){switch(n){case oi:case _h:return{byteLength:1,components:1};case Zr:case yh:case xi:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case Bi:case vl:case gi:return{byteLength:4,components:1};case Mh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Np(n){let t=new WeakMap;function e(l,c){let f=l.array,h=l.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,f,h),l.onUploadCallback();let p;if(f instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=n.HALF_FLOAT;else if(f instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=n.SHORT;else if(f instanceof Uint32Array)p=n.UNSIGNED_INT;else if(f instanceof Int32Array)p=n.INT;else if(f instanceof Int8Array)p=n.BYTE;else if(f instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let h=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,h);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let x=u[d],m=u[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let m=u[p];n.bufferSubData(f,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Op=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Wp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Jp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,o0=`vec3 transformedNormal = objectNormal;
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
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ANISOTROPY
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D0=`PhysicalMaterial material;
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
#endif`,k0=`uniform sampler2D dfgLUT;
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
}`,U0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,J0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Sm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,r1=`#define PHONG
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
}`,a1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,l1=`#define TOON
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
}`,c1=`#define TOON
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
}`,h1=`uniform float size;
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Fp,alphahash_pars_fragment:Op,alphamap_fragment:zp,alphamap_pars_fragment:Bp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Hp,aomap_pars_fragment:Wp,batching_pars_vertex:Xp,batching_vertex:qp,begin_vertex:Yp,beginnormal_vertex:Kp,bsdfs:Zp,iridescence_fragment:jp,bumpmap_pars_fragment:Jp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:t0,clipping_planes_vertex:e0,color_fragment:n0,color_pars_fragment:i0,color_pars_vertex:s0,color_vertex:r0,common:a0,defaultnormal_vertex:o0,displacementmap_pars_vertex:l0,displacementmap_vertex:c0,emissivemap_fragment:h0,emissivemap_pars_fragment:u0,colorspace_fragment:f0,colorspace_pars_fragment:d0,envmap_fragment:p0,envmap_common_pars_fragment:m0,envmap_pars_fragment:g0,envmap_pars_vertex:x0,envmap_physical_pars_fragment:C0,envmap_vertex:v0,fog_vertex:_0,fog_pars_vertex:y0,fog_fragment:M0,fog_pars_fragment:b0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:S0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:E0,lights_toon_fragment:R0,lights_toon_pars_fragment:I0,lights_phong_fragment:P0,lights_phong_pars_fragment:L0,lights_physical_fragment:D0,lights_physical_pars_fragment:k0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,lightprobes_pars_fragment:O0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:H0,map_pars_fragment:W0,map_particle_fragment:X0,map_particle_pars_fragment:q0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:K0,morphinstance_vertex:Z0,morphcolor_vertex:j0,morphnormal_vertex:J0,morphtarget_pars_vertex:$0,morphtarget_vertex:Q0,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:fm,project_vertex:dm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:xm,shadowmap_pars_fragment:vm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:Mm,skinbase_vertex:bm,skinning_pars_vertex:wm,skinning_vertex:Sm,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Em,tonemapping_fragment:Cm,tonemapping_pars_fragment:Rm,transmission_fragment:Im,transmission_pars_fragment:Pm,uv_pars_fragment:Lm,uv_pars_vertex:Dm,uv_vertex:km,worldpos_vertex:Um,background_vert:Nm,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:Bm,cube_frag:Gm,depth_vert:Vm,depth_frag:Hm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Km,linedashed_frag:Zm,meshbasic_vert:jm,meshbasic_frag:Jm,meshlambert_vert:$m,meshlambert_frag:Qm,meshmatcap_vert:t1,meshmatcap_frag:e1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:r1,meshphysical_vert:a1,meshphysical_frag:o1,meshtoon_vert:l1,meshtoon_frag:c1,points_vert:h1,points_frag:u1,shadow_vert:f1,shadow_frag:d1,sprite_vert:p1,sprite_frag:m1},Za=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xr(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:cr});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=An),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},rc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new Ue(new Xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===_s||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Af(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ac(n,t,e){return new Za(n,{minFilter:Hn,generateMipmaps:t,type:xi,colorSpace:xa,depthBuffer:e})}function Jr(n,t,e){return new Qn({name:n,uniforms:t,vertexShader:He.cube_vert,fragmentShader:e,side:ai,blending:cr,depthTest:!1,depthWrite:!1})}function Af(n){return Jr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ef(n){return Jr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g1=256,Cf=256,x1=512,Fh=class{constructor(t){this._cubeMapGenerator=new rc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nc(6/r),16),g1),o=Math.min(2*a,Cf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ac(a,!1,!1),i.texture.minFilter=An);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=v1());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_s||t.mapping===Ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nc(s),Cf),x1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function v1(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var he={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pe}},envmap:{envMap:{value:null},envMapRotation:{value:new Pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pe},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0},uvTransform:{value:new Pe}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pe},alphaMap:{value:null},alphaMapTransform:{value:new Pe},alphaTest:{value:0}}},ss={basic:{uniforms:ni([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:ni([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:ni([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:ni([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:ni([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new jt(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:ni([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:ni([he.points,he.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:ni([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:ni([he.common,he.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:ni([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:ni([he.sprite,he.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:ni([he.common,he.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:ni([he.lights,he.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ss.physical={uniforms:ni([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pe},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pe},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pe},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pe},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pe},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var ic={r:0,b:0,g:0},_1=new Fe,Kf=new Pe;Kf.set(-1,0,0,0,1,0,0,0,1);function y1(n,t,e,i,s,r){let a=new jt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===_s||v===Ys||v===Na||v===Fa)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let S=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Fh(n)),v.renderTarget=p.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?y(a,o):v&&v.isColor&&(y(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new Xr(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:ur(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=Ke.getTransfer(v.colorSpace)!==sn,(f!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new En(2,2),new Qn({name:"BackgroundMaterial",uniforms:ur(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(v.colorSpace)!==sn,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,b){w.getRGB(ic,Ph(n)),e.buffers.color.setClear(ic.r,ic.g,ic.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,y(a,o)},render:g,addToRenderList:_,dispose:M}}function M1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,z,O,V,X){let ht=!1,k=h(F,V,O,z);r!==k&&(r=k,c(r.object)),ht=d(F,V,O,X),ht&&p(F,V,O,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,M(F,z,O,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function h(F,z,O,V){let X=V.wireframe===!0,ht=i[z.id];ht===void 0&&(ht={},i[z.id]=ht);let k=F.isInstancedMesh===!0?F.id:0,at=ht[k];at===void 0&&(at={},ht[k]=at);let P=at[O.id];P===void 0&&(P={},at[O.id]=P);let D=P[X];return D===void 0&&(D=u(l()),P[X]=D),D}function u(F){let z=[],O=[],V=[];for(let X=0;X<e;X++)z[X]=0,O[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:V,object:F,attributes:{},index:null}}function d(F,z,O,V){let X=r.attributes,ht=z.attributes,k=0,at=O.getAttributes();for(let P in at)if(at[P].location>=0){let ot=X[P],Mt=ht[P];if(Mt===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(Mt=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(Mt=F.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function p(F,z,O,V){let X={},ht=z.attributes,k=0,at=O.getAttributes();for(let P in at)if(at[P].location>=0){let ot=ht[P];ot===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(ot=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(ot=F.instanceColor));let Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),X[P]=Mt,k++}r.attributes=X,r.attributesNum=k,r.index=V}function x(){let F=r.newAttributes;for(let z=0,O=F.length;z<O;z++)F[z]=0}function m(F){g(F,0)}function g(F,z){let O=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;O[F]=1,V[F]===0&&(n.enableVertexAttribArray(F),V[F]=1),X[F]!==z&&(n.vertexAttribDivisor(F,z),X[F]=z)}function _(){let F=r.newAttributes,z=r.enabledAttributes;for(let O=0,V=z.length;O<V;O++)z[O]!==F[O]&&(n.disableVertexAttribArray(O),z[O]=0)}function y(F,z,O,V,X,ht,k){k===!0?n.vertexAttribIPointer(F,z,O,X,ht):n.vertexAttribPointer(F,z,O,V,X,ht)}function M(F,z,O,V){x();let X=V.attributes,ht=O.getAttributes(),k=z.defaultAttributeValues;for(let at in ht){let P=ht[at];if(P.location>=0){let D=X[at];if(D===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(D=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(D=F.instanceColor)),D!==void 0){let ot=D.normalized,Mt=D.itemSize,Ut=t.get(D);if(Ut===void 0)continue;let H=Ut.buffer,Nt=Ut.type,At=Ut.bytesPerElement,Qt=Nt===n.INT||Nt===n.UNSIGNED_INT||D.gpuType===vl;if(D.isInterleavedBufferAttribute){let nt=D.data,G=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,wt=D.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let j=0;j<P.locationSize;j++)g(P.location+j,nt.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let j=0;j<P.locationSize;j++)m(P.location+j);n.bindBuffer(n.ARRAY_BUFFER,H);for(let j=0;j<P.locationSize;j++)y(P.location+j,Mt/P.locationSize,Nt,ot,G*At,(wt+Mt/P.locationSize*j)*At,Qt)}else{if(D.isInstancedBufferAttribute){for(let nt=0;nt<P.locationSize;nt++)g(P.location+nt,D.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let nt=0;nt<P.locationSize;nt++)m(P.location+nt);n.bindBuffer(n.ARRAY_BUFFER,H);for(let nt=0;nt<P.locationSize;nt++)y(P.location+nt,Mt/P.locationSize,Nt,ot,Mt*At,Mt/P.locationSize*nt*At,Qt)}}else if(k!==void 0){let ot=k[at];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(P.location,ot);break;case 3:n.vertexAttrib3fv(P.location,ot);break;case 4:n.vertexAttrib4fv(P.location,ot);break;default:n.vertexAttrib1fv(P.location,ot)}}}}_()}function w(){I();for(let F in i){let z=i[F];for(let O in z){let V=z[O];for(let X in V){let ht=V[X];for(let k in ht)f(ht[k].object),delete ht[k];delete V[X]}}delete i[F]}}function b(F){if(i[F.id]===void 0)return;let z=i[F.id];for(let O in z){let V=z[O];for(let X in V){let ht=V[X];for(let k in ht)f(ht[k].object),delete ht[k];delete V[X]}}delete i[F.id]}function v(F){for(let z in i){let O=i[z];for(let V in O){let X=O[V];if(X[F.id]===void 0)continue;let ht=X[F.id];for(let k in ht)f(ht[k].object),delete ht[k];delete X[F.id]}}}function S(F){for(let z in i){let O=i[z],V=F.isInstancedMesh===!0?F.id:0,X=O[V];if(X!==void 0){for(let ht in X){let k=X[ht];for(let at in k)f(k[at].object),delete k[at];delete X[ht]}delete O[V],Object.keys(O).length===0&&delete i[z]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function b1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Wn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==oi&&v!==gi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Le("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:b}}function S1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Fi,o=new Pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?f(null):c();else{let _=r?0:i,y=_*4,M=g.clippingState||null;l.value=M,M=f(p,u,y,d);for(let w=0;w!==y;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Rf=256,T1=3,A1=20,Zf=256,jf=16,E1=3,C1=new tt,R1=new jt,oc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=C1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(R1));let m=new Yr(i,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,nc(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===Ys?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ac(t,!1,!1),i=Math.log2(t)-T1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=I1(),this._integrationMaterial=P1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-E1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=L1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function I1(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zf}u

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
	`)}function P1(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function L1(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A1}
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
	`)}function D1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Na||d===Fa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Za(p.height);return x.fromEquirectangularTexture(n,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Na||d===Fa,x=d===_s||d===Ys;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new oc(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new oc(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,d){return d===Na?u.mapping=_s:d===Fa&&(u.mapping=Ys),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function k1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function U1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.count:m.count-1,y=m.count>=65535?ba:Ma,M=new y(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let v=x.array;g=x.version;for(let S=0,I=0;S<_;S+=3){let C=v[S+0],F=v[S+1],z=v[S+2];w[I++]=C,w[I++]=F,w[I++]=F,w[I++]=z,w[I++]=z,w[I++]=C}}else{g=m.version;for(let v=0,S=0;v<_;v+=3){let I=v+0,C=v+1,F=v+2;w[S++]=I,w[S++]=C,w[S++]=C,w[S++]=F,w[S++]=F,w[S++]=I}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function N1(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function c(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*a,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function F1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function O1(n,t,e){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*h),v=new Oi(b,M,w,h);v.type=gi,v.needsUpdate=!0;let S=y*4;for(let C=0;C<h;C++){let F=m[C],z=g[C],O=_[C],V=M*w*4*C;for(let X=0;X<F.count;X++){let ht=X*S;d===!0&&(s.fromBufferAttribute(F,X),b[V+ht+0]=s.x,b[V+ht+1]=s.y,b[V+ht+2]=s.z,b[V+ht+3]=0),p===!0&&(s.fromBufferAttribute(z,X),b[V+ht+4]=s.x,b[V+ht+5]=s.y,b[V+ht+6]=s.z,b[V+ht+7]=0),x===!0&&(s.fromBufferAttribute(O,X),b[V+ht+8]=s.x,b[V+ht+9]=s.y,b[V+ht+10]=s.z,b[V+ht+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:v,size:new ke(M,w)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function z1(n,t,e,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var B1={[uh]:"LINEAR_TONE_MAPPING",[fh]:"REINHARD_TONE_MAPPING",[dh]:"CINEON_TONE_MAPPING",[ph]:"ACES_FILMIC_TONE_MAPPING",[gh]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[mh]:"CUSTOM_TONE_MAPPING"};function G1(n,t,e,i,s,r){let a=new di(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new kn;f.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ue(f,h),d=new Pa(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,y=[],M=!1,w=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<y.length;S++){let I=y[S];I.setSize&&I.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new di(v,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new di(v,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&y.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vs(v,S),r===!0&&(c.format=ns,c.type=hr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<y.length;C++){let F=y[C];F.setSize&&F.setSize(v,S),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===es&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,I=v.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=es,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),S=(v-w)/1e3;w=v;let I=a,C=o;for(let F=0;F<y.length;F++){let z=y[F];z.enabled!==!1&&(z.render(b,C,I,S),z.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},Ke.getTransfer(p)===sn&&(h.defines.SRGB_TRANSFER="");let F=B1[x];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),h.dispose()}}var Jf=new Yn,$f=new vs(1,1),Qf=new Ta(1),td=new Oi,ed=new tl,nd=new Sa,If=[],Pf=[],Lf=new Float32Array(16),Df=new Float32Array(9),kf=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=If[s];if(r===void 0&&(r=new Float32Array(s),If[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function On(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cc(n,t){let e=Pf[t];e===void 0&&(e=new Int32Array(t),Pf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function V1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2fv(this.addr,t),On(e,t)}}function W1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;n.uniform3fv(this.addr,t),On(e,t)}}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4fv(this.addr,t),On(e,t)}}function q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;kf.set(i),n.uniformMatrix2fv(this.addr,!1,kf),On(e,i)}}function Y1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;Df.set(i),n.uniformMatrix3fv(this.addr,!1,Df),On(e,i)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,i))return;Lf.set(i),n.uniformMatrix4fv(this.addr,!1,Lf),On(e,i)}}function Z1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2iv(this.addr,t),On(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;n.uniform3iv(this.addr,t),On(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4iv(this.addr,t),On(e,t)}}function Q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;n.uniform2uiv(this.addr,t),On(e,t)}}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;n.uniform3uiv(this.addr,t),On(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;n.uniform4uiv(this.addr,t),On(e,t)}}function hc(n){return n.version===0&&(n.compareFunction=Eh,n.needsUpdate=!0),n}function ig(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hc($f):r=Jf,e.setTexture2D(t||r,s)}function sg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ed,s)}function rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hc(Qf):r=nd,e.setTextureCube(t||r,s)}function ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||td,s)}function og(n){switch(n){case 5126:return V1;case 35664:return H1;case 35665:return W1;case 35666:return X1;case 35674:return q1;case 35675:return Y1;case 35676:return K1;case 5124:case 35670:return Z1;case 35667:case 35671:return j1;case 35668:case 35672:return J1;case 35669:case 35673:return $1;case 5125:return Q1;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(n,t){n.uniform1fv(this.addr,t)}function cg(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function hg(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function ug(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function fg(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function dg(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function pg(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function mg(n,t){n.uniform1iv(this.addr,t)}function gg(n,t){n.uniform2iv(this.addr,t)}function xg(n,t){n.uniform3iv(this.addr,t)}function vg(n,t){n.uniform4iv(this.addr,t)}function _g(n,t){n.uniform1uiv(this.addr,t)}function yg(n,t){n.uniform2uiv(this.addr,t)}function Mg(n,t){n.uniform3uiv(this.addr,t)}function bg(n,t){n.uniform4uiv(this.addr,t)}function wg(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hc($f):a=Jf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Sg(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ed,r[a])}function Tg(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hc(Qf):a=nd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ag(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Fn(i,r)||(n.uniform1iv(this.addr,r),On(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||td,r[a])}function Eg(n){switch(n){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return fg;case 35675:return dg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}var Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=og(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Uf(n,t){n.seq.push(t),n.map[t.id]=t}function Cg(n,t,e){let i=n.name,s=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),a=Uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Uf(e,c===void 0?new Oh(o,n,t):new zh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Bh(o),Uf(e,h)),e=h}}}var jr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Cg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Nf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Rg=37297,Ig=0;function Pg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ff=new Pe;function Lg(n){Ke._getMatrix(Ff,Ke.workingColorSpace,n);let t=`mat3( ${Ff.elements.map(e=>e.toFixed(4))} )`;switch(Ke.getTransfer(n)){case va:return[t,"LinearTransferOETF"];case sn:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Of(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Pg(n.getShaderSource(t),o)}else return r}function Dg(n,t){let e=Lg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[uh]:"Linear",[fh]:"Reinhard",[dh]:"Cineon",[ph]:"ACESFilmic",[gh]:"AgX",[Ua]:"Neutral",[mh]:"Custom"};function Ug(n,t){let e=kg[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var sc=new tt;function Ng(){Ke.getLuminanceCoefficients(sc);let n=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Og(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function zg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ka(n){return n!==""}function zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(n){return n.replace(Bg,Gg)}function Gg(n,t){let e=He[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(Vg,Hg)}function Hg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Wg={[lr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Xg(n){return Wg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var qg={[Ys]:"ENVMAP_MODE_REFRACTION"};function Yg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":qg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[gl]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function Zg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[n.combine]||"ENVMAP_BLENDING_NONE"}function jg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Xg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Yg(e),h=Zg(e),u=Fg(e),d=Og(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(x=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?He.tonemapping_pars_fragment:"",e.toneMapping!==es?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Dg("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Gh(a),a=zf(a,e),a=Bf(a,e),o=Gh(o),o=zf(o,e),o=Bf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,y=g+m+o,M=Nf(s,s.VERTEX_SHADER,_),w=Nf(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(w)||"",V=F.trim(),X=z.trim(),ht=O.trim(),k=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,w);else{let P=Of(s,M,"vertex"),D=Of(s,w,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+P+`
`+D)}else V!==""?Le("WebGLProgram: Program Info Log:",V):(X===""||ht==="")&&(at=!1);at&&(C.diagnostics={runnable:k,programLog:V,vertexShader:{log:X,prefix:x},fragmentShader:{log:ht,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new jr(s,p),S=zg(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Rg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Jg=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function $g(n){return n===Ks||n===Va||n===Ha}function Qg(n,t,e,i,s,r){let a=new Vr,o=new Vh,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,I,C,F,z){let O=C.fog,V=F.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,ht=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||X,ht),at=u[v.type],P=i.precision;v.precision!==null&&(P=i.getMaxPrecision(v.precision),P!==v.precision&&Le("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));let D=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=D!==void 0?D.length:0,Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let Ut,H,Nt,At;if(at){let it=ss[at];Ut=it.vertexShader,H=it.fragmentShader}else{Ut=v.vertexShader,H=v.fragmentShader;let it=o.getVertexShaderStage(v),de=o.getFragmentShaderStage(v);o.update(v,it,de),Nt=it.id,At=de.id}let Qt=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),G=F.isInstancedMesh===!0,wt=F.isBatchedMesh===!0,j=!!v.map,Z=!!v.matcap,xt=!!k,Pt=xt&&k.isPMREMTexture===!0,Gt=!!v.aoMap,ne=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,ue=!!v.normalMap,pt=!!v.displacementMap,J=!!v.emissiveMap,kt=!!v.metalnessMap,mt=!!v.roughnessMap,It=v.anisotropy>0,R=v.clearcoat>0,lt=v.diffuseRoughness>0,Ot=v.dispersion>0,ve=v.retroreflectivity>0,St=v.iridescence>0,fe=v.sheen>0,Xt=v.transmission>0,Lt=It&&!!v.anisotropyMap,E=R&&!!v.clearcoatMap,T=R&&!!v.clearcoatNormalMap,$=R&&!!v.clearcoatRoughnessMap,Dt=lt&&!!v.diffuseRoughnessMap,Ct=St&&!!v.iridescenceMap,qt=St&&!!v.iridescenceThicknessMap,Jt=fe&&!!v.sheenColorMap,yt=fe&&!!v.sheenRoughnessMap,U=!!v.specularMap,st=!!v.specularColorMap,gt=!!v.specularIntensityMap,L=Xt&&!!v.transmissionMap,B=Xt&&!!v.thicknessMap,N=!!v.gradientMap,Y=!!v.alphaMap,bt=v.alphaTest>0,Rt=!!v.alphaHash,Kt=!!v.extensions,Tt=es;v.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(Tt=n.toneMapping);let Ht=Pt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Vt={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:H,defines:v.defines,customVertexShaderID:Nt,customFragmentShaderID:At,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:wt,batchingColor:wt&&F._colorsTexture!==null,instancing:G,instancingColor:G&&F.instanceColor!==null,instancingMorph:G&&F.morphTexture!==null,outputColorSpace:Qt===null?n.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:Z,envMap:xt,envMapMode:xt&&k.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Ht.length-1:null,envMapSize:Pt?Ht[0].width:null,aoMap:Gt,lightMap:ne,bumpMap:Wt,normalMap:ue,displacementMap:pt,emissiveMap:J,normalMapObjectSpace:ue&&v.normalMapType===hf,normalMapTangentSpace:ue&&v.normalMapType===ec,packedNormalMap:ue&&v.normalMapType===ec&&$g(v.normalMap.format),metalnessMap:kt,roughnessMap:mt,anisotropy:It,anisotropyMap:Lt,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:lt,diffuseRoughnessMap:Dt,dispersion:Ot,retroreflection:ve,iridescence:St,iridescenceMap:Ct,iridescenceThicknessMap:qt,sheen:fe,sheenColorMap:Jt,sheenRoughnessMap:yt,specularMap:U,specularColorMap:st,specularIntensityMap:gt,transmission:Xt,transmissionMap:L,thicknessMap:B,gradientMap:N,opaque:v.transparent===!1&&v.blending===Ws&&v.alphaToCoverage===!1,alphaMap:Y,alphaTest:bt,alphaHash:Rt,combine:v.combine,mapUv:j&&d(v.map.channel),aoMapUv:Gt&&d(v.aoMap.channel),lightMapUv:ne&&d(v.lightMap.channel),bumpMapUv:Wt&&d(v.bumpMap.channel),normalMapUv:ue&&d(v.normalMap.channel),displacementMapUv:pt&&d(v.displacementMap.channel),emissiveMapUv:J&&d(v.emissiveMap.channel),metalnessMapUv:kt&&d(v.metalnessMap.channel),roughnessMapUv:mt&&d(v.roughnessMap.channel),anisotropyMapUv:Lt&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:Ct&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:qt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:yt&&d(v.sheenRoughnessMap.channel),specularMapUv:U&&d(v.specularMap.channel),specularColorMapUv:st&&d(v.specularColorMap.channel),specularIntensityMapUv:gt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:B&&d(v.thicknessMap.channel),alphaMapUv:Y&&d(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ue||It),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(j||Y),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(it=>it.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&Ke.getTransfer(v.map.colorSpace)===sn,decodeVideoTextureEmissive:J&&v.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(v.emissiveMap.colorSpace)===sn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tn,flipSided:v.side===ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Kt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&v.extensions.multiDraw===!0||wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=u[v.type],I;if(S){let C=ss[S];I=wf.clone(C.uniforms)}else I=v.uniforms;return I}function y(v,S){let I=f.get(S);return I!==void 0?++I.usedTimes:(I=new jg(n,S,v,s),c.push(I),f.set(S,I)),I}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function w(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function tx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ex(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Hf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let y=o(u,d,p,x,m,g);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,d,p,x,m,g){let _=o(u,d,p,x,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(u,d){e.length>1&&e.sort(u||ex),i.length>1&&i.sort(d||Hf),s.length>1&&s.sort(d||Hf)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function nx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wf,n.set(i,[a])):s>=r.length?(a=new Wf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new jt};break;case"SpotLight":e={position:new tt,direction:new tt,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return n[t.id]=e,e}}}function sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var rx=0;function ax(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ox(n){let t=new ix,e=sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new Fe,a=new Fe;function o(c){let f=0,h=0,u=0,d=0,p=0,x=0,m=0,g=0,_=0,y=0,M=0,w=0,b=0,v=0,S=0,I=0;c.sort(ax);for(let F=0,z=c.length;F<z;F++){let O=c[F],V=O.color,X=O.intensity,ht=O.distance,k=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ks?k=O.shadow.map.texture:k=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=V.r*X,h+=V.g*X,u+=V.b*X;else if(O.isSunLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let P=O.shadow,D=e.get(O);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[p]=D,i.sunShadowMap[p]=k;let ot=P.getViewportCount();for(let Mt=0;Mt<ot;Mt++)i.sunShadowMatrix[x+Mt]=P.getMatrix(Mt),i.sunShadowCascade[x+Mt]=P._cascadeData[Mt];x+=ot,p++}i.sun[d]=at,d++}else if(O.isDirectionalLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let P=O.shadow,D=e.get(O);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.directionalShadow[m]=D,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=O.shadow.matrix,w++}i.directional[m]=at,m++}else if(O.isSpotLight){let at=t.get(O);at.position.setFromMatrixPosition(O.matrixWorld),at.color.copy(V).multiplyScalar(X),at.distance=ht,at.coneCos=Math.cos(O.angle),at.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),at.decay=O.decay,i.spot[_]=at;let P=O.shadow;if(O.map&&(i.spotLightMap[S]=O.map,S++,P.updateMatrices(O),O.castShadow&&I++),i.spotLightMatrix[_]=P.matrix,O.castShadow){let D=e.get(O);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,i.spotShadow[_]=D,i.spotShadowMap[_]=k,v++}_++}else if(O.isRectAreaLight){let at=t.get(O);at.color.copy(V).multiplyScalar(X),at.halfWidth.set(O.width*.5,0,0),at.halfHeight.set(0,O.height*.5,0),i.rectArea[y]=at,y++}else if(O.isPointLight){let at=t.get(O);if(at.color.copy(O.color).multiplyScalar(O.intensity),at.distance=O.distance,at.decay=O.decay,O.castShadow){let P=O.shadow,D=e.get(O);D.shadowIntensity=P.intensity,D.shadowBias=P.bias,D.shadowNormalBias=P.normalBias,D.shadowRadius=P.radius,D.shadowMapSize=P.mapSize,D.shadowCameraNear=P.camera.near,D.shadowCameraFar=P.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=O.shadow.matrix,b++}i.point[g]=at,g++}else if(O.isHemisphereLight){let at=t.get(O);at.skyColor.copy(O.color).multiplyScalar(X),at.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[M]=at,M++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=he.LTC_FLOAT_1,i.rectAreaLTC2=he.LTC_FLOAT_2):(i.rectAreaLTC1=he.LTC_HALF_1,i.rectAreaLTC2=he.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==y||C.hemiLength!==M||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,C.sunLength=d,C.directionalLength=m,C.pointLength=g,C.spotLength=_,C.rectAreaLength=y,C.hemiLength=M,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=S,i.version=rx++)}function l(c,f){let h=0,u=0,d=0,p=0,x=0,m=0,g=f.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(M.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Xf(n){let t=new ox(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xf(n),t.set(s,[o])):r>=a.length?(o=new Xf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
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
}`,ux=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],fx=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],qf=new Fe,Ya=new tt,Nh=new tt;function dx(n,t,e){let i=new Fs,s=new ke,r=new ke,a=new rn,o=new Os,l=new sl,c={},f=e.maxTextureSize,h={[Hs]:ai,[ai]:Hs,[tn]:tn},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new kn;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(b,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Hu&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),z=n.state;z.setBlending(cr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=g!==this.type;O&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=b.length;V<X;V++){let ht=b[V],k=ht.shadow;if(k===void 0){Le("WebGLShadowMap:",ht,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let at=k.getFrameExtents();s.multiply(at),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/at.x),s.x=r.x*at.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/at.y),s.y=r.y*at.y,k.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=P,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Kr){if(ht.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new di(s.x,s.y,{format:Ks,type:xi,minFilter:An,magFilter:An,generateMipmaps:!1}),k.map.texture.name=ht.name+".shadowMap",k.map.depthTexture=new vs(s.x,s.y,gi),k.map.depthTexture.name=ht.name+".shadowMapDepth",k.map.depthTexture.format=Zi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn}else ht.isPointLight?(k.map=new Za(s.x),k.map.depthTexture=new Ta(s.x,Bi)):(k.map=new di(s.x,s.y),k.map.depthTexture=new vs(s.x,s.y,Bi)),k.map.depthTexture.name=ht.name+".shadowMap",k.map.depthTexture.format=Zi,this.type===lr?(k.map.depthTexture.compareFunction=P?Ah:Th,k.map.depthTexture.minFilter=An,k.map.depthTexture.magFilter=An):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Mn,k.map.depthTexture.magFilter=Mn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let D=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();ht.isPointLight!==!0&&k.updateMatrices(ht,S);let ot=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let Mt=0;Mt<D;Mt++){let Ut=k.getCamera(Mt);if(ht.isPointLight){let H=k.camera,Nt=k.matrix,At=ht.distance||H.far;At!==H.far&&(H.far=At,H.updateProjectionMatrix()),Ya.setFromMatrixPosition(ht.matrixWorld),H.position.copy(Ya),Nh.copy(H.position),Nh.add(ux[Mt]),H.up.copy(fx[Mt]),H.lookAt(Nh),H.updateMatrixWorld(),Nt.makeTranslation(-Ya.x,-Ya.y,-Ya.z),qf.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(qf,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Mt),n.clear();else{Mt===0&&(n.setRenderTarget(k.map),n.clear());let H=k.getViewport(Mt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),z.viewport(a)}i=k.getFrustum(Mt),M(v,S,Ut,ht,ot,this.type)}k.isPointLightShadow!==!0&&this.type===Kr&&_(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,C,F)};function _(b,v){let S=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new di(s.x,s.y,{format:Ks,type:xi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,d,x,null)}function y(b,v,S,I){let C=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=C.uuid,O=v.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let X=V[O];X===void 0&&(X=C.clone(),V[O]=X,v.addEventListener("dispose",w)),C=X}if(C.visible=v.visible,C.wireframe=v.wireframe,I===Kr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=n.properties.get(C);z.light=S}return C}function M(b,v,S,I,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Kr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let V=t.update(b),X=b.material;if(Array.isArray(X)){let ht=V.groups;for(let k=0,at=ht.length;k<at;k++){let P=ht[k],D=X[P.materialIndex];if(D&&D.visible){let ot=y(b,D,I,F);b.onBeforeShadow(n,b,v,S,V,ot,P),n.renderBufferDirect(S,null,V,ot,b,P),b.onAfterShadow(n,b,v,S,V,ot,P)}}}else if(X.visible){let ht=y(b,X,I,F);b.onBeforeShadow(n,b,v,S,V,ht,null),n.renderBufferDirect(S,null,V,ht,b,null),b.onAfterShadow(n,b,v,S,V,ht,null)}}let O=b.children;for(let V=0,X=O.length;V<X;V++)M(O[V],v,S,I,C,F)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let I=c[S],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function px(n,t){function e(){let L=!1,B=new rn,N=null,Y=new rn(0,0,0,0);return{setMask:function(bt){N!==bt&&!L&&(n.colorMask(bt,bt,bt,bt),N=bt)},setLocked:function(bt){L=bt},setClear:function(bt,Rt,Kt,Tt,Ht){Ht===!0&&(bt*=Tt,Rt*=Tt,Kt*=Tt),B.set(bt,Rt,Kt,Tt),Y.equals(B)===!1&&(n.clearColor(bt,Rt,Kt,Tt),Y.copy(B))},reset:function(){L=!1,N=null,Y.set(-1,0,0,0)}}}function i(){let L=!1,B=!1,N=null,Y=null,bt=null;return{setReversed:function(Rt){if(B!==Rt){let Kt=t.get("EXT_clip_control");Rt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),B=Rt;let Tt=bt;bt=null,this.setClear(Tt)}},getReversed:function(){return B},setTest:function(Rt){Rt?nt(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(Rt){N!==Rt&&!L&&(n.depthMask(Rt),N=Rt)},setFunc:function(Rt){if(B&&(Rt=Mf[Rt]),Y!==Rt){switch(Rt){case Vo:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Wo:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case Xo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case Yo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=Rt}},setLocked:function(Rt){L=Rt},setClear:function(Rt){bt!==Rt&&(bt=Rt,B&&(Rt=1-Rt),n.clearDepth(Rt))},reset:function(){L=!1,N=null,Y=null,bt=null,B=!1}}}function s(){let L=!1,B=null,N=null,Y=null,bt=null,Rt=null,Kt=null,Tt=null,Ht=null;return{setTest:function(Vt){L||(Vt?nt(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(Vt){B!==Vt&&!L&&(n.stencilMask(Vt),B=Vt)},setFunc:function(Vt,it,de){(N!==Vt||Y!==it||bt!==de)&&(n.stencilFunc(Vt,it,de),N=Vt,Y=it,bt=de)},setOp:function(Vt,it,de){(Rt!==Vt||Kt!==it||Tt!==de)&&(n.stencilOp(Vt,it,de),Rt=Vt,Kt=it,Tt=de)},setLocked:function(Vt){L=Vt},setClear:function(Vt){Ht!==Vt&&(n.clearStencil(Vt),Ht=Vt)},reset:function(){L=!1,B=null,N=null,Y=null,bt=null,Rt=null,Kt=null,Tt=null,Ht=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new jt(0,0,0),I=0,C=!1,F=null,z=null,O=null,V=null,X=null,ht=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,at=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(P)[1]),k=at>=1):P.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),k=at>=2);let D=null,ot={},Mt=n.getParameter(n.SCISSOR_BOX),Ut=n.getParameter(n.VIEWPORT),H=new rn().fromArray(Mt),Nt=new rn().fromArray(Ut);function At(L,B,N,Y){let bt=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(L,Rt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<N;Kt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(B+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return Rt}let Qt={};Qt[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Qt[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qt[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(n.DEPTH_TEST),a.setFunc(Or),ue(!1),pt(oh),nt(n.CULL_FACE),ne(cr);function nt(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function G(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function wt(L,B){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===B&&u[n.READ_FRAMEBUFFER]===B?!1:(n.bindFramebuffer(n.FRAMEBUFFER,B),u[n.DRAW_FRAMEBUFFER]=B,u[n.READ_FRAMEBUFFER]=B,!0):u[L]===B?!1:(n.bindFramebuffer(L,B),u[L]=B,!0)}function j(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function Z(L,B){let N=p,Y=!1;if(L){N=d.get(B),N===void 0&&(N=[],d.set(B,N));let bt=L.textures;if(N.length!==bt.length||N[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,Kt=bt.length;Rt<Kt;Rt++)N[Rt]=n.COLOR_ATTACHMENT0+Rt;N.length=bt.length,Y=!0}}else N[0]!==n.BACK&&(N[0]=n.BACK,Y=!0);Y&&n.drawBuffers(N)}function xt(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Pt={[mi]:n.FUNC_ADD,[Wu]:n.FUNC_SUBTRACT,[Xu]:n.FUNC_REVERSE_SUBTRACT};Pt[qu]=n.MIN,Pt[Yu]=n.MAX;let Gt={[qs]:n.ZERO,[ts]:n.ONE,[Ku]:n.SRC_COLOR,[hh]:n.SRC_ALPHA,[tf]:n.SRC_ALPHA_SATURATE,[$u]:n.DST_COLOR,[ju]:n.DST_ALPHA,[Zu]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[Qu]:n.ONE_MINUS_DST_COLOR,[Ju]:n.ONE_MINUS_DST_ALPHA,[ef]:n.CONSTANT_COLOR,[nf]:n.ONE_MINUS_CONSTANT_COLOR,[sf]:n.CONSTANT_ALPHA,[rf]:n.ONE_MINUS_CONSTANT_ALPHA};function ne(L,B,N,Y,bt,Rt,Kt,Tt,Ht,Vt){if(L===cr){m===!0&&(G(n.BLEND),m=!1);return}if(m===!1&&(nt(n.BLEND),m=!0),L!==Xs){if(L!==g||Vt!==C){if((_!==mi||w!==mi)&&(n.blendEquation(n.FUNC_ADD),_=mi,w=mi),Vt)switch(L){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFunc(n.ONE,n.ONE);break;case lh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ch:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ie("WebGLState: Invalid blending: ",L);break}else switch(L){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case lh:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ch:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",L);break}y=null,M=null,b=null,v=null,S.set(0,0,0),I=0,g=L,C=Vt}return}bt=bt||B,Rt=Rt||N,Kt=Kt||Y,(B!==_||bt!==w)&&(n.blendEquationSeparate(Pt[B],Pt[bt]),_=B,w=bt),(N!==y||Y!==M||Rt!==b||Kt!==v)&&(n.blendFuncSeparate(Gt[N],Gt[Y],Gt[Rt],Gt[Kt]),y=N,M=Y,b=Rt,v=Kt),(Tt.equals(S)===!1||Ht!==I)&&(n.blendColor(Tt.r,Tt.g,Tt.b,Ht),S.copy(Tt),I=Ht),g=L,C=!1}function Wt(L,B){L.side===tn?G(n.CULL_FACE):nt(n.CULL_FACE);let N=L.side===ai;B&&(N=!N),ue(N),L.blending===Ws&&L.transparent===!1?ne(cr):ne(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Y=L.stencilWrite;o.setTest(Y),Y&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),kt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(L){F!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),F=L)}function pt(L){L!==Gu?(nt(n.CULL_FACE),L!==z&&(L===oh?n.cullFace(n.BACK):L===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),z=L}function J(L){L!==O&&(k&&n.lineWidth(L),O=L)}function kt(L,B,N){L?(nt(n.POLYGON_OFFSET_FILL),(V!==B||X!==N)&&(V=B,X=N,a.getReversed()&&(B=-B,N=-N),n.polygonOffset(B,N))):G(n.POLYGON_OFFSET_FILL)}function mt(L){L?nt(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function It(L){L===void 0&&(L=n.TEXTURE0+ht-1),D!==L&&(n.activeTexture(L),D=L)}function R(L,B,N){N===void 0&&(D===null?N=n.TEXTURE0+ht-1:N=D);let Y=ot[N];Y===void 0&&(Y={type:void 0,texture:void 0},ot[N]=Y),(Y.type!==L||Y.texture!==B)&&(D!==N&&(n.activeTexture(N),D=N),n.bindTexture(L,B||Qt[L]),Y.type=L,Y.texture=B)}function lt(){let L=ot[D];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function ve(){try{n.compressedTexImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function St(){try{n.texSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function fe(){try{n.texSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function E(){try{n.texStorage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function T(){try{n.texStorage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function $(){try{n.texImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Dt(){try{n.texImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Ct(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function qt(L,B){h[L]!==B&&(n.pixelStorei(L,B),h[L]=B)}function Jt(L){H.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),H.copy(L))}function yt(L){Nt.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Nt.copy(L))}function U(L,B){let N=c.get(B);N===void 0&&(N=new WeakMap,c.set(B,N));let Y=N.get(L);Y===void 0&&(Y=n.getUniformBlockIndex(B,L.name),n.uniformBlockBinding(B,Y,Y),N.set(L,Y))}function st(L,B,N){let bt=c.get(B).get(L);l[bt]!==N&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,N),l[bt]=N)}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},D=null,ot={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,_=null,y=null,M=null,w=null,b=null,v=null,S=new jt(0,0,0),I=0,C=!1,F=null,z=null,O=null,V=null,X=null,H.set(0,0,n.canvas.width,n.canvas.height),Nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:G,bindFramebuffer:wt,getBoundFramebuffer:j,drawBuffers:Z,useProgram:xt,setBlending:ne,setMaterial:Wt,setFlipSided:ue,setCullFace:pt,setLineWidth:J,setPolygonOffset:kt,setScissorTest:mt,activeTexture:It,bindTexture:R,unbindTexture:lt,compressedTexImage2D:Ot,compressedTexImage3D:ve,texImage2D:$,texImage3D:Dt,pixelStorei:qt,getParameter:Ct,updateUBOMapping:U,uniformBlockBinding:st,texStorage2D:E,texStorage3D:T,texSubImage2D:St,texSubImage3D:fe,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Lt,scissor:Jt,viewport:yt,reset:gt}}function mx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,f=new WeakMap,h=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,T){return m?new OffscreenCanvas(E,T):_a("canvas")}function _(E,T,$){let Dt=1,Ct=Lt(E);if((Ct.width>$||Ct.height>$)&&(Dt=$/Math.max(Ct.width,Ct.height)),Dt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let qt=Math.floor(Dt*Ct.width),Jt=Math.floor(Dt*Ct.height);u===void 0&&(u=g(qt,Jt));let yt=T?g(qt,Jt):u;return yt.width=qt,yt.height=Jt,yt.getContext("2d").drawImage(E,0,0,qt,Jt),Le("WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+qt+"x"+Jt+")."),yt}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),E;return E}function y(E){return E.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,T,$,Dt,Ct,qt=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Jt;Dt&&(Jt=t.get("EXT_texture_norm16"),Jt||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let yt=T;if(T===n.RED&&($===n.FLOAT&&(yt=n.R32F),$===n.HALF_FLOAT&&(yt=n.R16F),$===n.UNSIGNED_BYTE&&(yt=n.R8),$===n.UNSIGNED_SHORT&&Jt&&(yt=Jt.R16_EXT),$===n.SHORT&&Jt&&(yt=Jt.R16_SNORM_EXT)),T===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(yt=n.R8UI),$===n.UNSIGNED_SHORT&&(yt=n.R16UI),$===n.UNSIGNED_INT&&(yt=n.R32UI),$===n.BYTE&&(yt=n.R8I),$===n.SHORT&&(yt=n.R16I),$===n.INT&&(yt=n.R32I)),T===n.RG&&($===n.FLOAT&&(yt=n.RG32F),$===n.HALF_FLOAT&&(yt=n.RG16F),$===n.UNSIGNED_BYTE&&(yt=n.RG8),$===n.UNSIGNED_SHORT&&Jt&&(yt=Jt.RG16_EXT),$===n.SHORT&&Jt&&(yt=Jt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(yt=n.RG8UI),$===n.UNSIGNED_SHORT&&(yt=n.RG16UI),$===n.UNSIGNED_INT&&(yt=n.RG32UI),$===n.BYTE&&(yt=n.RG8I),$===n.SHORT&&(yt=n.RG16I),$===n.INT&&(yt=n.RG32I)),T===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(yt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(yt=n.RGB16UI),$===n.UNSIGNED_INT&&(yt=n.RGB32UI),$===n.BYTE&&(yt=n.RGB8I),$===n.SHORT&&(yt=n.RGB16I),$===n.INT&&(yt=n.RGB32I)),T===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(yt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(yt=n.RGBA16UI),$===n.UNSIGNED_INT&&(yt=n.RGBA32UI),$===n.BYTE&&(yt=n.RGBA8I),$===n.SHORT&&(yt=n.RGBA16I),$===n.INT&&(yt=n.RGBA32I)),T===n.RGB&&($===n.UNSIGNED_SHORT&&Jt&&(yt=Jt.RGB16_EXT),$===n.SHORT&&Jt&&(yt=Jt.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(yt=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(yt=n.R11F_G11F_B10F)),T===n.RGBA){let U=qt?va:Ke.getTransfer(Ct);$===n.FLOAT&&(yt=n.RGBA32F),$===n.HALF_FLOAT&&(yt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(yt=U===sn?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Jt&&(yt=Jt.RGBA16_EXT),$===n.SHORT&&Jt&&(yt=Jt.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(yt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(yt=n.RGB5_A1)}return(yt===n.R16F||yt===n.R32F||yt===n.RG16F||yt===n.RG32F||yt===n.RGBA16F||yt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function v(E,T){let $;return E?T===null||T===Bi||T===hr?$=n.DEPTH24_STENCIL8:T===gi?$=n.DEPTH32F_STENCIL8:T===Zr&&($=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===hr?$=n.DEPTH_COMPONENT24:T===gi?$=n.DEPTH_COMPONENT32F:T===Zr&&($=n.DEPTH_COMPONENT16),$}function S(E,T){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==Mn&&E.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function I(E){let T=new WeakRef(E);i.get(E).__ref=T,p.add(T),x.register(E,T,T)}function C(E){let T=i.get(E).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function F(E){O(E.target)}function z(E){V(E.target)}function O(E){E.removeEventListener("dispose",F),C(E),ht(E),E.isVideoTexture&&f.delete(E),E.isHTMLTexture&&h.delete(E)}function V(E){E.removeEventListener("dispose",z),C(E),at(E)}function X(){for(let E of p){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):O(T))}p.clear(),h.clear()}function ht(E){let T=i.get(E);if(T.__webglInit===void 0)return;let $=E.source,Dt=d.get($);if(Dt){let Ct=Dt[T.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&k(E),Object.keys(Dt).length===0&&d.delete($)}i.remove(E)}function k(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let $=E.source,Dt=d.get($);delete Dt[T.__cacheKey],a.memory.textures--}function at(E){let T=i.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=E.depthTexture;if($&&$.renderTarget===E&&O($),E.isWebGLCubeRenderTarget)for(let Ct=0;Ct<6;Ct++){if(Array.isArray(T.__webglFramebuffer[Ct]))for(let qt=0;qt<T.__webglFramebuffer[Ct].length;qt++)n.deleteFramebuffer(T.__webglFramebuffer[Ct][qt]);else n.deleteFramebuffer(T.__webglFramebuffer[Ct]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[Ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let Ct=0;Ct<T.__webglFramebuffer.length;Ct++)n.deleteFramebuffer(T.__webglFramebuffer[Ct]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Ct=0;Ct<T.__webglColorRenderbuffer.length;Ct++)T.__webglColorRenderbuffer[Ct]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[Ct]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Dt=E.textures;for(let Ct=0,qt=Dt.length;Ct<qt;Ct++){let Jt=i.get(Dt[Ct]);Jt.__webglTexture&&(n.deleteTexture(Jt.__webglTexture),a.memory.textures--),i.remove(Dt[Ct])}i.remove(E)}let P=0;function D(){P=0}function ot(){return P}function Mt(E){P=E}function Ut(){let E=P;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function H(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function Nt(E,T){let $=i.get(E);if(E.isVideoTexture&&fe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&$.__version!==E.version){let Dt=E.image;if(Dt===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{ne($,E,T);return}}else E.isExternalTexture&&($.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+T)}function At(E,T){let $=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&$.__version!==E.version){ne($,E,T);return}else E.isExternalTexture&&($.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+T)}function Qt(E,T){let $=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&$.__version!==E.version){ne($,E,T);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+T)}function nt(E,T){let $=i.get(E);if(E.version>0&&$.__version!==E.version){Wt($,E,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+T)}let G={[Ki]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Zo]:n.MIRRORED_REPEAT},wt={[Mn]:n.NEAREST,[xl]:n.NEAREST_MIPMAP_NEAREST,[vh]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[lf]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},j={[ff]:n.NEVER,[Eh]:n.ALWAYS,[df]:n.LESS,[Th]:n.LEQUAL,[pf]:n.EQUAL,[Ah]:n.GEQUAL,[mf]:n.GREATER,[gf]:n.NOTEQUAL};function Z(E,T){let $=T.magFilter,Dt=T.minFilter;if(T.type===gi&&T.format!==Zi&&T.format!==ns&&t.has("OES_texture_float_linear")===!1&&(($!==Mn||Dt!==Mn&&Dt!==xl)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Mn,Dt=Dt!==Mn&&Dt!==An&&T.mipmaps.length>0?xl:Mn),n.texParameteri(E,n.TEXTURE_WRAP_S,G[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,G[T.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,G[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,wt[$]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,wt[Dt]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Mn||T.minFilter!==vh&&T.minFilter!==Hn||T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,Ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function xt(E,T){let $=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",F),I(T));let Dt=T.source,Ct=d.get(Dt);Ct===void 0&&(Ct={},d.set(Dt,Ct));let qt=H(T);if(qt!==E.__cacheKey){Ct[qt]===void 0&&(Ct[qt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),Ct[qt].usedTimes++;let Jt=Ct[E.__cacheKey];Jt!==void 0&&(Ct[E.__cacheKey].usedTimes--,Jt.usedTimes===0&&k(T)),E.__cacheKey=qt,E.__webglTexture=Ct[qt].texture}return $}function Pt(E,T,$){return Math.floor(Math.floor(E/$)/T)}function Gt(E,T,$,Dt){let qt=E.updateRanges;if(qt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,$,Dt,T.data);else{qt.sort((gt,L)=>gt.start-L.start);let Jt=0;for(let gt=1;gt<qt.length;gt++){let L=qt[Jt],B=qt[gt],N=L.start+L.count,Y=Pt(B.start,T.width,4),bt=Pt(L.start,T.width,4);B.start<=N+1&&Y===bt&&Pt(B.start+B.count-1,T.width,4)===Y?L.count=Math.max(L.count,B.start+B.count-L.start):(++Jt,qt[Jt]=B)}qt.length=Jt+1;let yt=e.getParameter(n.UNPACK_ROW_LENGTH),U=e.getParameter(n.UNPACK_SKIP_PIXELS),st=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let gt=0,L=qt.length;gt<L;gt++){let B=qt[gt],N=Math.floor(B.start/4),Y=Math.ceil(B.count/4),bt=N%T.width,Rt=Math.floor(N/T.width),Kt=Y,Tt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(n.TEXTURE_2D,0,bt,Rt,Kt,Tt,$,Dt,T.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,yt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,U),e.pixelStorei(n.UNPACK_SKIP_ROWS,st)}}function ne(E,T,$){let Dt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Dt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Dt=n.TEXTURE_3D);let Ct=xt(E,T),qt=T.source;e.bindTexture(Dt,E.__webglTexture,n.TEXTURE0+$);let Jt=i.get(qt);if(qt.version!==Jt.__version||Ct===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Tt=Ke.getPrimaries(Ke.workingColorSpace),Ht=T.colorSpace===ei?null:Ke.getPrimaries(T.colorSpace),Vt=T.colorSpace===ei||Tt===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let U=_(T.image,!1,s.maxTextureSize);U=Xt(T,U);let st=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),L=b(T.internalFormat,st,gt,T.normalized,T.colorSpace,T.isVideoTexture);Z(Dt,T);let B,N=T.mipmaps,Y=T.isVideoTexture!==!0,bt=Jt.__version===void 0||Ct===!0,Rt=qt.dataReady,Kt=S(T,U);if(T.isDepthTexture)L=v(T.format===ns,T.type),bt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,L,U.width,U.height):e.texImage2D(n.TEXTURE_2D,0,L,U.width,U.height,0,st,gt,null));else if(T.isDataTexture)if(N.length>0){Y&&bt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,N[0].width,N[0].height);for(let Tt=0,Ht=N.length;Tt<Ht;Tt++)B=N[Tt],Y?Rt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,B.width,B.height,st,gt,B.data):e.texImage2D(n.TEXTURE_2D,Tt,L,B.width,B.height,0,st,gt,B.data);T.generateMipmaps=!1}else Y?(bt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,U.width,U.height),Rt&&Gt(T,U,st,gt)):e.texImage2D(n.TEXTURE_2D,0,L,U.width,U.height,0,st,gt,U.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Y&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,L,N[0].width,N[0].height,U.depth);for(let Tt=0,Ht=N.length;Tt<Ht;Tt++)if(B=N[Tt],T.format!==Wn)if(st!==null)if(Y){if(Rt)if(T.layerUpdates.size>0){let Vt=kh(B.width,B.height,T.format,T.type);for(let it of T.layerUpdates){let de=B.data.subarray(it*Vt/B.data.BYTES_PER_ELEMENT,(it+1)*Vt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,it,B.width,B.height,1,st,de)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,B.width,B.height,U.depth,st,B.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Tt,L,B.width,B.height,U.depth,0,B.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Tt,0,0,0,B.width,B.height,U.depth,st,gt,B.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Tt,L,B.width,B.height,U.depth,0,st,gt,B.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Y&&bt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,N[0].width,N[0].height);for(let Tt=0,Ht=N.length;Tt<Ht;Tt++)B=N[Tt],T.format!==Wn?st!==null?Y?Rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Tt,0,0,B.width,B.height,st,B.data):e.compressedTexImage2D(n.TEXTURE_2D,Tt,L,B.width,B.height,0,B.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Rt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,B.width,B.height,st,gt,B.data):e.texImage2D(n.TEXTURE_2D,Tt,L,B.width,B.height,0,st,gt,B.data)}else if(T.isDataArrayTexture)if(Y){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,L,U.width,U.height,U.depth),Rt)if(T.layerUpdates.size>0){let Tt=kh(U.width,U.height,T.format,T.type);for(let Ht of T.layerUpdates){let Vt=U.data.subarray(Ht*Tt/U.data.BYTES_PER_ELEMENT,(Ht+1)*Tt/U.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,U.width,U.height,1,st,gt,Vt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,st,gt,U.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,U.width,U.height,U.depth,0,st,gt,U.data);else if(T.isData3DTexture)Y?(bt&&e.texStorage3D(n.TEXTURE_3D,Kt,L,U.width,U.height,U.depth),Rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,st,gt,U.data)):e.texImage3D(n.TEXTURE_3D,0,L,U.width,U.height,U.depth,0,st,gt,U.data);else if(T.isFramebufferTexture){if(bt)if(Y)e.texStorage2D(n.TEXTURE_2D,Kt,L,U.width,U.height);else{let Tt=U.width,Ht=U.height;for(let Vt=0;Vt<Kt;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,L,Tt,Ht,0,st,gt,null),Tt>>=1,Ht>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Tt=n.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),U.hasAttribute("drawable")||U.setAttribute("drawable",""),U.parentNode!==Tt){Tt.appendChild(U),h.add(T),Tt.onpaint=de=>{let Re=de.changedElements;for(let Q of h)Re.includes(Q.image)&&(Q.needsUpdate=!0)},Tt.requestPaint();return}let Ht;try{Ht=Tt.getElementImageDefaultSize(U)}catch(de){if(de.name!=="InvalidStateError")throw de;Tt.requestPaint();return}let Vt=Math.ceil(Ht.width),it=Math.ceil(Ht.height);if(Vt===0||it===0)return;(bt||E.__width!==Vt||E.__height!==it)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,it,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Vt,E.__height=it),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,U,{width:Vt,height:it}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(N.length>0){if(Y&&bt){let Tt=Lt(N[0]);e.texStorage2D(n.TEXTURE_2D,Kt,L,Tt.width,Tt.height)}for(let Tt=0,Ht=N.length;Tt<Ht;Tt++)B=N[Tt],Y?Rt&&e.texSubImage2D(n.TEXTURE_2D,Tt,0,0,st,gt,B):e.texImage2D(n.TEXTURE_2D,Tt,L,st,gt,B);T.generateMipmaps=!1}else if(Y){if(bt){let Tt=Lt(U);e.texStorage2D(n.TEXTURE_2D,Kt,L,Tt.width,Tt.height)}Rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,st,gt,U)}else e.texImage2D(n.TEXTURE_2D,0,L,st,gt,U);y(T)&&T.mipmapsAutoUpdate===!0&&M(Dt),Jt.__version=qt.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Wt(E,T,$){if(T.image.length!==6)return;let Dt=xt(E,T),Ct=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+$);let qt=i.get(Ct);if(Ct.version!==qt.__version||Dt===!0){e.activeTexture(n.TEXTURE0+$);let Jt=Ke.getPrimaries(Ke.workingColorSpace),yt=T.colorSpace===ei?null:Ke.getPrimaries(T.colorSpace),U=T.colorSpace===ei||Jt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let st=T.isCompressedTexture||T.image[0].isCompressedTexture,gt=T.image[0]&&T.image[0].isDataTexture,L=[];for(let it=0;it<6;it++)!st&&!gt?L[it]=_(T.image[it],!0,s.maxCubemapSize):L[it]=gt?T.image[it].image:T.image[it],L[it]=Xt(T,L[it]);let B=L[0],N=r.convert(T.format,T.colorSpace),Y=r.convert(T.type),bt=b(T.internalFormat,N,Y,T.normalized,T.colorSpace),Rt=T.isVideoTexture!==!0,Kt=qt.__version===void 0||Dt===!0,Tt=Ct.dataReady,Ht=S(T,B);Z(n.TEXTURE_CUBE_MAP,T);let Vt;if(T.isDepthTexture){if(bt=v(T.format===ns,T.type),Kt)if(Rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,B.width,B.height);else for(let it=0;it<6;it++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,bt,B.width,B.height,0,N,Y,null)}else if(st){Rt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,bt,B.width,B.height);for(let it=0;it<6;it++){Vt=L[it].mipmaps;for(let de=0;de<Vt.length;de++){let Re=Vt[de];T.format!==Wn?N!==null?Rt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de,0,0,Re.width,Re.height,N,Re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de,bt,Re.width,Re.height,0,Re.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de,0,0,Re.width,Re.height,N,Y,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de,bt,Re.width,Re.height,0,N,Y,Re.data)}}}else{if(Vt=T.mipmaps,Rt&&Kt){Vt.length>0&&Ht++;let it=Lt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,bt,it.width,it.height)}for(let it=0;it<6;it++)if(gt){Rt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,L[it].width,L[it].height,N,Y,L[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,bt,L[it].width,L[it].height,0,N,Y,L[it].data);for(let de=0;de<Vt.length;de++){let Q=Vt[de].image[it].image;Rt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de+1,0,0,Q.width,Q.height,N,Y,Q.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de+1,bt,Q.width,Q.height,0,N,Y,Q.data)}}else{Rt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,N,Y,L[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,bt,N,Y,L[it]);for(let de=0;de<Vt.length;de++){let Re=Vt[de];Rt?Tt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de+1,0,0,N,Y,Re.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,de+1,bt,N,Y,Re.image[it])}}}y(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),qt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function ue(E,T,$,Dt,Ct,qt){let Jt=r.convert($.format,$.colorSpace),yt=r.convert($.type),U=b($.internalFormat,Jt,yt,$.normalized,$.colorSpace),st=i.get(T),gt=i.get($);if(gt.__renderTarget=T,!st.__hasExternalTextures){let L=Math.max(1,T.width>>qt),B=Math.max(1,T.height>>qt);Ct===n.TEXTURE_3D||Ct===n.TEXTURE_2D_ARRAY?e.texImage3D(Ct,qt,U,L,B,T.depth,0,Jt,yt,null):e.texImage2D(Ct,qt,U,L,B,0,Jt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,Ct,gt.__webglTexture,0,ve(T)):(Ct===n.TEXTURE_2D||Ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Dt,Ct,gt.__webglTexture,qt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(E,T,$){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let Dt=T.depthTexture,Ct=Dt&&Dt.isDepthTexture?Dt.type:null,qt=v(T.stencilBuffer,Ct),Jt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(T),qt,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(T),qt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,qt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Jt,n.RENDERBUFFER,E)}else{let Dt=T.textures;for(let Ct=0;Ct<Dt.length;Ct++){let qt=Dt[Ct],Jt=r.convert(qt.format,qt.colorSpace),yt=r.convert(qt.type),U=b(qt.internalFormat,Jt,yt,qt.normalized,qt.colorSpace);St(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(T),U,T.width,T.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(T),U,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,U,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(E,T,$){let Dt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ct=i.get(T.depthTexture);Ct.__renderTarget=T;let qt=Dt?T.depthTexture.image[0]:T.depthTexture.image;(!Ct.__webglTexture||qt.width!==T.width||qt.height!==T.height)&&(qt.width=T.width,qt.height=T.height,T.depthTexture.needsUpdate=!0),Dt?nt(T.depthTexture,0):Nt(T.depthTexture,0);let Jt=Ct.__webglTexture,yt=ve(T),U=Dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,st=T.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Zi)St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,U,Jt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,st,U,Jt,0);else if(T.depthTexture.format===ns)St(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,U,Jt,0,yt):n.framebufferTexture2D(n.FRAMEBUFFER,st,U,Jt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(E){let T=i.get(E),$=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let Dt=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Dt){let Ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Dt.removeEventListener("dispose",Ct)};Dt.addEventListener("dispose",Ct),T.__depthDisposeCallback=Ct}T.__boundDepthTexture=Dt}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let Dt=0;Dt<6;Dt++)J(T.__webglFramebuffer[Dt],E,Dt);else E.texture.mipmaps.length>0?J(T.__webglFramebuffer[0],E,0):J(T.__webglFramebuffer,E,0);else if($){T.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[Dt]),T.__webglDepthbuffer[Dt]===void 0)T.__webglDepthbuffer[Dt]=n.createRenderbuffer(),pt(T.__webglDepthbuffer[Dt],E,!1);else{let Ct=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=T.__webglDepthbuffer[Dt];n.bindRenderbuffer(n.RENDERBUFFER,qt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,qt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),pt(T.__webglDepthbuffer,E,!1);else{let Ct=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,qt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,qt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(E,T,$){let Dt=i.get(E);T!==void 0&&ue(Dt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&kt(E)}function It(E){let T=E.texture,$=i.get(E),Dt=i.get(T);E.addEventListener("dispose",z),I(E);let Ct=E.textures,qt=E.isWebGLCubeRenderTarget===!0,Jt=Ct.length>1;if(Jt||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture()),Dt.__version=T.version,a.memory.textures++),qt){$.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0){$.__webglFramebuffer[yt]=[];for(let U=0;U<T.mipmaps.length;U++)$.__webglFramebuffer[yt][U]=n.createFramebuffer()}else $.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let yt=0;yt<T.mipmaps.length;yt++)$.__webglFramebuffer[yt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Jt)for(let yt=0,U=Ct.length;yt<U;yt++){let st=i.get(Ct[yt]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&St(E)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let yt=0;yt<Ct.length;yt++){let U=Ct[yt];$.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[yt]);let st=r.convert(U.format,U.colorSpace),gt=r.convert(U.type),L=b(U.internalFormat,st,gt,U.normalized,U.colorSpace,E.isXRRenderTarget===!0),B=ve(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,L,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,$.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),pt($.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(qt){e.bindTexture(n.TEXTURE_CUBE_MAP,Dt.__webglTexture),Z(n.TEXTURE_CUBE_MAP,T);for(let yt=0;yt<6;yt++)if(T.mipmaps.length>0)for(let U=0;U<T.mipmaps.length;U++)ue($.__webglFramebuffer[yt][U],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,U);else ue($.__webglFramebuffer[yt],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);y(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Jt){for(let yt=0,U=Ct.length;yt<U;yt++){let st=Ct[yt],gt=i.get(st),L=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,gt.__webglTexture),Z(L,st),ue($.__webglFramebuffer,E,st,n.COLOR_ATTACHMENT0+yt,L,0),y(st)&&M(L)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(yt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,Dt.__webglTexture),Z(yt,T),T.mipmaps.length>0)for(let U=0;U<T.mipmaps.length;U++)ue($.__webglFramebuffer[U],E,T,n.COLOR_ATTACHMENT0,yt,U);else ue($.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,yt,0);y(T)?M(yt):T.mipmaps.length>0&&n.texParameteri(yt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&kt(E)}function R(E){let T=E.textures;for(let $=0,Dt=T.length;$<Dt;$++){let Ct=T[$];if(y(Ct)&&Ct.mipmapsAutoUpdate===!0){let qt=w(E),Jt=i.get(Ct).__webglTexture;e.bindTexture(qt,Jt),M(qt),e.unbindTexture()}}}let lt=[];function Ot(E){if(E.samples>0){if(St(E)===!1){let T=E.textures,$=E.width,Dt=E.height,Ct=n.COLOR_BUFFER_BIT,qt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Jt=i.get(E),yt=T.length>1;if(yt)for(let st=0;st<T.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let st=0;st<T.length;st++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Ct|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Ct|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[st]);let gt=i.get(T[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,gt,0)}n.blitFramebuffer(0,0,$,Dt,0,0,$,Dt,Ct,n.NEAREST),l===!0&&(lt.length=0,lt.push(n.COLOR_ATTACHMENT0+st),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&lt.push(qt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let st=0;st<T.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,Jt.__webglColorRenderbuffer[st]);let gt=i.get(T[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Jt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ve(E){return Math.min(s.maxSamples,E.samples)}function St(E){let T=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(E){let T=a.render.frame;f.get(E)!==T&&(f.set(E,T),E.update())}function Xt(E,T){let $=E.colorSpace,Dt=E.format,Ct=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||$!==xa&&$!==ei&&(Ke.getTransfer($)===sn?(Dt!==Wn||Ct!==oi)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",$)),T}function Lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ut,this.resetTextureUnits=D,this.getTextureUnits=ot,this.setTextureUnits=Mt,this.setTexture2D=Nt,this.setTexture2DArray=At,this.setTexture3D=Qt,this.setTextureCube=nt,this.rebindTextures=mt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=St,this.dispose=X}function gx(n,t){function e(i,s=ei){let r,a=Ke.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Mh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_h)return n.BYTE;if(i===yh)return n.SHORT;if(i===Zr)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===xi)return n.HALF_FLOAT;if(i===wh)return n.ALPHA;if(i===Sh)return n.RGB;if(i===Wn)return n.RGBA;if(i===Zi)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Ml)return n.RED;if(i===bl)return n.RED_INTEGER;if(i===Ks)return n.RG;if(i===wl)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===Oa||i===za||i===Ba||i===Ga)if(a===sn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Tl||i===Al||i===El||i===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Va||i===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Il)return a===sn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ll)return r.COMPRESSED_R11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Va)return r.COMPRESSED_RG11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol||i===zl||i===Bl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql||i===Yl||i===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ul)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Hl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ql)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kl)return a===sn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===jl||i===Jl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return a===sn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Ql||i===Ha||i===tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vx=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Aa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:xx,fragmentShader:vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xh=class extends ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Wh,g={},_=e.getContextAttributes(),y=null,M=null,w=[],b=[],v=new ke,S=null,I=null,C=new yn;C.viewport=new rn;let F=new yn;F.viewport=new rn;let z=[C,F],O=new ml,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Nt=w[H];return Nt===void 0&&(Nt=new Hr,w[H]=Nt),Nt.getTargetRaySpace()},this.getControllerGrip=function(H){let Nt=w[H];return Nt===void 0&&(Nt=new Hr,w[H]=Nt),Nt.getGripSpace()},this.getHand=function(H){let Nt=w[H];return Nt===void 0&&(Nt=new Hr,w[H]=Nt),Nt.getHandSpace()};function ht(H){let Nt=b.indexOf(H.inputSource);if(Nt===-1)return;let At=w[Nt];At!==void 0&&(At.update(H.inputSource,H.frame,c||a),At.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",at);for(let H=0;H<w.length;H++){let Nt=b[H];Nt!==null&&(b[H]=null,w[H].disconnect(Nt))}V=null,X=null,m.reset();for(let H in g)delete g[H];if(t.setRenderTarget(y),d=null,u=null,h=null,s=null,M=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",k),s.addEventListener("inputsourceschange",at),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Qt=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?ns:Zi,Qt=_.stencil?hr:Bi);let G={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(G),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new di(u.textureWidth,u.textureHeight,{format:Wn,type:oi,depthTexture:new vs(u.textureWidth,u.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new di(d.framebufferWidth,d.framebufferHeight,{format:Wn,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(H){for(let Nt=0;Nt<H.removed.length;Nt++){let At=H.removed[Nt],Qt=b.indexOf(At);Qt>=0&&(b[Qt]=null,w[Qt].disconnect(At))}for(let Nt=0;Nt<H.added.length;Nt++){let At=H.added[Nt],Qt=b.indexOf(At);if(Qt===-1){for(let G=0;G<w.length;G++)if(G>=b.length){b.push(At),Qt=G;break}else if(b[G]===null){b[G]=At,Qt=G;break}if(Qt===-1)break}let nt=w[Qt];nt&&nt.connect(At)}}function P(H,Nt){Nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Nt=H.near,At=H.far;m.texture!==null&&(m.depthNear>0&&(Nt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),O.near=F.near=C.near=Nt,O.far=F.far=C.far=At,(V!==O.near||X!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,X=O.far),O.layers.mask=H.layers.mask|6,C.layers.mask=O.layers.mask&-5,F.layers.mask=O.layers.mask&-3;let Qt=H.parent,nt=O.cameras;P(O,Qt);for(let G=0;G<nt.length;G++)P(nt[G],Qt);O.projectionMatrix.copy(C.projectionMatrix),O.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),D(H,O,Qt)};function D(H,Nt,At){At===null?H.matrix.copy(Nt.matrixWorld):(H.matrix.copy(At.matrixWorld),H.matrix.invert(),H.matrix.multiply(Nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Nt.projectionMatrix),H.projectionMatrixInverse.copy(Nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Jo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(H){return g[H]};let ot=null;function Mt(H,Nt){if(f=Nt.getViewerPose(c||a),p=Nt,f!==null){let At=f.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Qt=!1;At.length!==O.cameras.length&&(O.cameras.length=0,Qt=!0);for(let j=0;j<At.length;j++){let Z=At[j],xt=null;if(d!==null)xt=d.getViewport(Z);else{let Gt=h.getViewSubImage(u,Z);xt=Gt.viewport,j===0&&(t.setRenderTargetTextures(M,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(M))}let Pt=z[j];Pt===void 0&&(Pt=new yn,Pt.layers.enable(j),Pt.viewport=new rn,z[j]=Pt),Pt.matrix.fromArray(Z.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Z.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(xt.x,xt.y,xt.width,xt.height),j===0&&(O.matrix.copy(Pt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Qt===!0&&O.cameras.push(Pt)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let j=h.getDepthInformation(At[0]);j&&j.isValid&&j.texture&&m.init(j,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let j=0;j<At.length;j++){let Z=At[j].camera;if(Z){let xt=g[Z];xt||(xt=new Aa,g[Z]=xt);let Pt=h.getCameraImage(Z);xt.sourceTexture=Pt}}}}for(let At=0;At<w.length;At++){let Qt=b[At],nt=w[At];Qt!==null&&nt!==void 0&&nt.update(Qt,Nt,c||a)}ot&&ot(H,Nt),Nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Nt}),p=null}let Ut=new Yf;Ut.setAnimationLoop(Mt),this.setAnimationLoop=function(H){ot=H},this.dispose=function(){}}},_x=new Fe,id=new Pe;id.set(-1,0,0,0,1,0,0,0,1);function yx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ph(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,y):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(id),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,t,e,i){let s={},r={};function a(_,y){let M=y.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let w=y.program;i.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=n.createBuffer(),M=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let I=0,C=S.length;I<C;I++)f(S[I],b,I,w);else f(S,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,M,w){if(u(_,y,M,w)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let C=v[I],F=x(C,!0);h(C,_.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function h(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function u(_,y,M,w){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let S=w[v],I=!1;for(let C=0;C<b.length;C++)d(b[C],S,C)===!0&&(I=!0);return I}return d(b,w,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let w=y[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let y=_.uniforms,M=0,w=16;for(let v=0,S=y.length;v<S;v++){let I=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,F=I.length;C<F;C++){let z=I[C],O=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(y[v])||Array.isArray(z.value),X=M;for(let k=0,at=O.length;k<at;k++){let P=O[k],D=x(P,V),ot=M%w,Mt=ot%D.boundary,Ut=ot+Mt;M+=Mt,Ut!==0&&w-Ut<D.storage&&(M+=w-Ut),k===0&&(X=M),M+=D.storage}let ht=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new ht((M-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let y=_.target;y.removeEventListener("dispose",m),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function wx(){return is===null&&(is=new ar(bx,16,16,Ks,xi),is.name="DFG_LUT",is.minFilter=An,is.magFilter=An,is.wrapS=qi,is.wrapT=qi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var lc=class{constructor(t={}){let{canvas:e=vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Sl,wl,bl]),g=new Set([oi,Bi,Zr,hr,_l,yl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,z=null,O=null,V=null,X=null;this._outputColorSpace=Bn;let ht=0,k=0,at=null,P=-1,D=null,ot=new rn,Mt=new rn,Ut=null,H=new jt(0),Nt=0,At=e.width,Qt=e.height,nt=1,G=null,wt=null,j=new rn(0,0,At,Qt),Z=new rn(0,0,At,Qt),xt=!1,Pt=new Fs,Gt=new el,ne=!1,Wt=!1,ue=new Fe,pt=new tt,J=new rn,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function It(){return at===null?nt:1}let R=i;function lt(A,K){return e.getContext(A,K)}let Ot,ve,St,fe,Xt,Lt,E,T,$,Dt,Ct,qt,Jt,yt,U,st,gt,L,B,N,Y,bt,Rt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",it,!1),R===null){let K="webgl2";if(R=lt(K,A),R===null)throw lt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(A){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),Ie("WebGLRenderer: "+A.message),A}function Kt(){Ot=new k1(R),Ot.init(),Y=new gx(R,Ot),ve=new w1(R,Ot,t,Y),St=new px(R,Ot),ve.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),O=R.createFramebuffer(),V=R.createFramebuffer(),X=R.createFramebuffer(),fe=new F1(R),Xt=new tx,Lt=new mx(R,Ot,St,Xt,ve,Y,fe),E=new D1(C),T=new Np(R),bt=new M1(R,T),$=new U1(R,T,fe,bt),Dt=new z1(R,$,T,bt,fe),L=new O1(R,ve,Lt),U=new S1(Xt),Ct=new Qg(C,E,Ot,ve,bt,U),qt=new yx(C,Xt),Jt=new nx,yt=new lx(Ot),gt=new y1(C,E,St,Dt,p,l),st=new dx(C,Dt,ve),Rt=new Mx(R,fe,ve,St),B=new b1(R,Ot,fe),N=new N1(R,Ot,fe),fe.programs=Ct.programs,C.capabilities=ve,C.extensions=Ot,C.properties=Xt,C.renderLists=Jt,C.shadowMap=st,C.state=St,C.info=fe}x!==oi&&(I=new G1(x,e.width,e.height,o,s,r));let Tt=new Xh(C,R);this.xr=Tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=Ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A===void 0||A===nt||(nt=A,this.setSize(At,Qt,!1))},this.getSize=function(A){return A.set(At,Qt)},this.setSize=function(A,K,vt=!0){if(Tt.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Qt=K,e.width=Math.floor(A*nt),e.height=Math.floor(K*nt),vt===!0&&(e.style.width=A+"px",e.style.height=K+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(At*nt,Qt*nt).floor()},this.setDrawingBufferSize=function(A,K,vt){At=A,Qt=K,nt=vt,e.width=Math.floor(A*vt),e.height=Math.floor(K*vt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.setEffects=function(A){if(x===oi){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let K=0;K<A.length;K++)if(A[K].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ot)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,K,vt,ct){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,K,vt,ct),St.viewport(ot.copy(j).multiplyScalar(It()).round())},this.getScissor=function(A){return A.copy(Z)},this.setScissor=function(A,K,vt,ct){A.isVector4?Z.set(A.x,A.y,A.z,A.w):Z.set(A,K,vt,ct),St.scissor(Mt.copy(Z).multiplyScalar(It()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){St.setScissorTest(xt=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){wt=A},this.getClearColor=function(A){return A.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor(...arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,vt=!0){let ct=0;if(A){let ft=!1;if(at!==null){let ie=at.texture.format;ft=m.has(ie)}if(ft){let ie=at.texture.type,ge=g.has(ie),se=gt.getClearColor(),le=gt.getClearAlpha(),Se=se.r,Ce=se.g,qe=se.b;ge?(_[0]=Se,_[1]=Ce,_[2]=qe,_[3]=le,R.clearBufferuiv(R.COLOR,0,_)):(y[0]=Se,y[1]=Ce,y[2]=qe,y[3]=le,R.clearBufferiv(R.COLOR,0,y))}else ct|=R.COLOR_BUFFER_BIT}K&&(ct|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),vt&&(ct|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&R.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),I!==null&&I.dispose(),gt.dispose(),Jt.dispose(),yt.dispose(),Lt.dispose(),Xt.dispose(),E.dispose(),Dt.dispose(),$.dispose(),bt.dispose(),Rt.dispose(),Ct.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",ae),Tt.removeEventListener("sessionend",Ge),Oe.stop()};function Ht(A){A.preventDefault(),Rh("WebGLRenderer: Context Lost."),F=!0}function Vt(){Rh("WebGLRenderer: Context Restored."),F=!1;let A=fe.autoReset,K=st.enabled,vt=st.autoUpdate,ct=st.needsUpdate,ft=st.type;Kt(),fe.autoReset=A,st.enabled=K,st.autoUpdate=vt,st.needsUpdate=ct,st.type=ft}function it(A){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function de(A){let K=A.target;K.removeEventListener("dispose",de),Re(K)}function Re(A){Q(A),Xt.remove(A)}function Q(A){let K=Xt.get(A).programs;K!==void 0&&(K.forEach(function(vt){Ct.releaseProgram(vt)}),(A.isShaderMaterial||A.isNodeMaterial)&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,vt,ct,ft,ie){K===null&&(K=kt);let ge=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,se=ho(A,K,vt,ct,ft);St.setMaterial(ct,ge);let le=vt.index,Se=1;if(ct.wireframe===!0){if(le=$.getWireframeAttribute(vt),le===void 0)return;Se=2}let Ce=vt.drawRange,qe=vt.attributes.position,_e=Ce.start*Se,ze=(Ce.start+Ce.count)*Se;ie!==null&&(_e=Math.max(_e,ie.start*Se),ze=Math.min(ze,(ie.start+ie.count)*Se)),le!==null?(_e=Math.max(_e,0),ze=Math.min(ze,le.count)):qe!=null&&(_e=Math.max(_e,0),ze=Math.min(ze,qe.count));let q=ze-_e;if(q<0||q===1/0)return;bt.setup(ft,ct,se,vt,le);let rt,dt=B;if(le!==null&&(rt=T.get(le),dt=N,dt.setIndex(rt)),ft.isMesh)ct.wireframe===!0?(St.setLineWidth(ct.wireframeLinewidth*It()),dt.setMode(R.LINES)):dt.setMode(R.TRIANGLES);else if(ft.isLine){let ut=ct.linewidth;ut===void 0&&(ut=1),St.setLineWidth(ut*It()),ft.isLineSegments?dt.setMode(R.LINES):ft.isLineLoop?dt.setMode(R.LINE_LOOP):dt.setMode(R.LINE_STRIP)}else ft.isPoints?dt.setMode(R.POINTS):ft.isSprite&&dt.setMode(R.TRIANGLES);if(ft.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))dt.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let ut=ft._multiDrawStarts,et=ft._multiDrawCounts,_t=ft._multiDrawCount,Et=le?T.get(le).bytesPerElement:1,re=Xt.get(ct).currentProgram.getUniforms();for(let Bt=0;Bt<_t;Bt++)re.setValue(R,"_gl_DrawID",Bt),dt.render(ut[Bt]/Et,et[Bt])}else if(ft.isInstancedMesh)dt.renderInstances(_e,q,ft.count);else if(vt.isInstancedBufferGeometry){let ut=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,et=Math.min(vt.instanceCount,ut);dt.renderInstances(_e,q,et)}else dt.render(_e,q)};function te(A,K,vt,ct){z!==null&&A.isNodeMaterial&&z.setObject(ct,A),ne===!0&&U.setState(A,vt,!1),A.transparent===!0&&A.side===tn&&A.forceSinglePass===!1?(A.side=ai,A.needsUpdate=!0,Ln(A,K,ct),A.side=Hs,A.needsUpdate=!0,Ln(A,K,ct),A.side=tn):Ln(A,K,ct)}this.compile=function(A,K,vt=null){vt===null&&(vt=A),z!==null&&z.renderStart(A,K,vt),b=yt.get(vt),b.init(K),S.push(b),vt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(K.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),A!==vt&&A.traverseVisible(function(ft){ft.isLight&&ft.layers.test(K.layers)&&(b.pushLight(ft),ft.castShadow&&b.pushShadow(ft))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Wt=this.localClippingEnabled,ne=U.init(this.clippingPlanes,Wt),ne===!0&&U.setGlobalState(this.clippingPlanes,K),z!==null&&st.render(b.state.shadowsArray,vt,K);let ct=new Set;return A.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let ie=ft.material;if(ie)if(Array.isArray(ie))for(let ge=0;ge<ie.length;ge++){let se=ie[ge];te(se,vt,K,ft),ct.add(se)}else te(ie,vt,K,ft),ct.add(ie)}),b=S.pop(),z!==null&&z.renderEnd(),ct},this.compileAsync=function(A,K,vt=null){let ct=this.compile(A,K,vt);return new Promise(ft=>{function ie(){if(ct.forEach(function(ge){let le=Xt.get(ge).currentProgram;(le===void 0||le.isReady())&&ct.delete(ge)}),ct.size===0){ft(A);return}setTimeout(ie,10)}Ot.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let $t=null;function pe(A){$t&&$t(A)}function ae(){Oe.stop()}function Ge(){Oe.start()}let Oe=new Yf;Oe.setAnimationLoop(pe),typeof self<"u"&&Oe.setContext(self),this.setAnimationLoop=function(A){$t=A,Tt.setAnimationLoop(A),A===null?Oe.stop():Oe.start()},Tt.addEventListener("sessionstart",ae),Tt.addEventListener("sessionend",Ge),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(A,K);let vt=Tt.enabled===!0&&Tt.isPresenting===!0,ct=I!==null&&(at===null||vt)&&I.begin(C,at);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(K),K=Tt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,K,at),b=yt.get(A,S.length),b.init(K),b.state.textureUnits=Lt.getTextureUnits(),S.push(b),ue.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Gt.setFromArrayCamera(K):Pt.setFromProjectionMatrix(ue,wi,K.reversedDepth),Wt=this.localClippingEnabled,ne=U.init(this.clippingPlanes,Wt),w=Jt.get(A,v.length),w.init(),v.push(w),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&un(ge,K,-1/0,C.sortObjects)}un(A,K,0,C.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(G,wt),mt=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,mt&&gt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ne===!0&&U.beginShadows();let ft=b.state.shadowsArray;if(st.render(ft,A,K),ne===!0&&U.endShadows(),(ct&&I.hasRenderPass())===!1){let ge=w.opaque,se=w.transmissive;if(b.setupLights(),K.isArrayCamera){let le=K.cameras;if(se.length>0)for(let Se=0,Ce=le.length;Se<Ce;Se++){let qe=le[Se];Pn(ge,se,A,qe)}mt&&gt.render(A);for(let Se=0,Ce=le.length;Se<Ce;Se++){let qe=le[Se];_n(w,A,qe,qe.viewport)}}else se.length>0&&Pn(ge,se,A,K),mt&&gt.render(A),_n(w,A,K)}at!==null&&k===0&&(Lt.updateMultisampleRenderTarget(at),Lt.updateRenderTargetMipmap(at)),ct&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,K),bt.resetDefaultState(),P=-1,D=null,S.pop(),S.length>0?(b=S[S.length-1],Lt.setTextureUnits(b.state.textureUnits),ne===!0&&U.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,z!==null&&z.renderEnd()};function un(A,K,vt,ct){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)vt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let ge=K.isArrayCamera?Gt:Pt;if(!A.frustumCulled||A.intersectsFrustum(ge)){ct&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);let se=Dt.update(A),le=A.material;le.visible&&w.push(A,se,le,vt,J.z,null,K)}}else if(A.isMesh||A.isLine||A.isPoints){let ge=K.isArrayCamera?Gt:Pt;if(!A.frustumCulled||A.intersectsFrustum(ge)){let se=Dt.update(A),le=A.material;if(ct&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),J.copy(se.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(le)){let Se=se.groups;for(let Ce=0,qe=Se.length;Ce<qe;Ce++){let _e=Se[Ce],ze=le[_e.materialIndex];ze&&ze.visible&&w.push(A,se,ze,vt,J.z,_e,K)}}else le.visible&&w.push(A,se,le,vt,J.z,null,K)}}}let ie=A.children;for(let ge=0,se=ie.length;ge<se;ge++)un(ie[ge],K,vt,ct)}function _n(A,K,vt,ct){let{opaque:ft,transmissive:ie,transparent:ge}=A;b.setupLightsView(vt),ne===!0&&U.setGlobalState(C.clippingPlanes,vt),ct&&St.viewport(ot.copy(ct)),ft.length>0&&De(ft,K,vt),ie.length>0&&De(ie,K,vt),ge.length>0&&De(ge,K,vt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Pn(A,K,vt,ct){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ct.id]===void 0){let _e=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ct.id]=new di(1,1,{generateMipmaps:!0,type:_e?xi:oi,minFilter:Hn,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}let ie=b.state.transmissionRenderTarget[ct.id],ge=ct.viewport||ot;ie.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let se=C.getRenderTarget(),le=C.getActiveCubeFace(),Se=C.getActiveMipmapLevel();C.setRenderTarget(ie),C.getClearColor(H),Nt=C.getClearAlpha(),Nt<1&&C.setClearColor(16777215,.5),C.clear(),mt&&gt.render(vt);let Ce=C.toneMapping;C.toneMapping=es;let qe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),b.setupLightsView(ct),ne===!0&&U.setGlobalState(C.clippingPlanes,ct),De(A,vt,ct),Lt.updateMultisampleRenderTarget(ie),Lt.updateRenderTargetMipmap(ie),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let ze=0,q=K.length;ze<q;ze++){let rt=K[ze],{object:dt,geometry:ut,material:et,group:_t}=rt;if(et.side===tn&&dt.layers.test(ct.layers)){let Et=et.side;et.side=ai,et.needsUpdate=!0,cn(dt,vt,ct,ut,et,_t),et.side=Et,et.needsUpdate=!0,_e=!0}}_e===!0&&(Lt.updateMultisampleRenderTarget(ie),Lt.updateRenderTargetMipmap(ie))}C.setRenderTarget(se,le,Se),C.setClearColor(H,Nt),qe!==void 0&&(ct.viewport=qe),C.toneMapping=Ce}function De(A,K,vt){let ct=K.isScene===!0?K.overrideMaterial:null;for(let ft=0,ie=A.length;ft<ie;ft++){let ge=A[ft],{object:se,geometry:le,group:Se}=ge,Ce=ge.material;Ce.allowOverride===!0&&ct!==null&&(Ce=ct),se.layers.test(vt.layers)&&cn(se,K,vt,le,Ce,Se)}}function cn(A,K,vt,ct,ft,ie){z!==null&&ft.isNodeMaterial&&z.setObject(A,ft),A.onBeforeRender(C,K,vt,ct,ft,ie),A.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ft.onBeforeRender(C,K,vt,ct,A,ie),ft.transparent===!0&&ft.side===tn&&ft.forceSinglePass===!1?(ft.side=ai,ft.needsUpdate=!0,C.renderBufferDirect(vt,K,ct,ft,A,ie),ft.side=Hs,ft.needsUpdate=!0,C.renderBufferDirect(vt,K,ct,ft,A,ie),ft.side=tn):C.renderBufferDirect(vt,K,ct,ft,A,ie),A.onAfterRender(C,K,vt,ct,ft,ie)}function fn(A){let K=0;for(let vt of A)vt.texture!==null&&K++;return K}function Ln(A,K,vt){K.isScene!==!0&&(K=kt);let ct=Xt.get(A),ft=b.state.lights,ie=b.state.shadowsArray,ge=ft.state.version,se=Ct.getParameters(A,ft.state,ie,K,vt,b.state.lightProbeGridArray),le=Ct.getProgramCacheKey(se),Se=ct.programs;ct.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?K.environment:null,ct.fog=K.fog;let Ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ct.envMap=E.get(A.envMap||ct.environment,Ce),ct.envMapRotation=ct.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,Se===void 0&&(A.addEventListener("dispose",de),Se=new Map,ct.programs=Se,ct.programVariants=new Map);let qe=Se.get(le);if(qe!==void 0){if(ct.currentProgram===qe&&ct.lightsStateVersion===ge)return co(A,se),qe}else se.uniforms=Ct.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,vt,se),A.onBeforeCompile(se,C),qe=Ct.acquireProgram(se,le),Se.set(le,qe),ct.uniforms=se.uniforms;let _e=ct.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(_e.clippingPlanes=U.uniform),co(A,se),ct.needsLights=uo(A),ct.lightsStateVersion=ge,ct.needsLights&&(_e.ambientLightColor.value=ft.state.ambient,_e.sunLights.value=ft.state.sun,_e.sunLightShadows.value=ft.state.sunShadow,_e.directionalLights.value=ft.state.directional,_e.directionalLightShadows.value=ft.state.directionalShadow,_e.spotLights.value=ft.state.spot,_e.spotLightShadows.value=ft.state.spotShadow,_e.rectAreaLights.value=ft.state.rectArea,_e.ltc_1.value=ft.state.rectAreaLTC1,_e.ltc_2.value=ft.state.rectAreaLTC2,_e.pointLights.value=ft.state.point,_e.pointLightShadows.value=ft.state.pointShadow,_e.hemisphereLights.value=ft.state.hemi,_e.sunShadowMatrix.value=ft.state.sunShadowMatrix,_e.sunShadowCascade.value=ft.state.sunShadowCascade,_e.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,_e.spotLightMatrix.value=ft.state.spotLightMatrix,_e.spotLightMap.value=ft.state.spotLightMap,_e.pointShadowMatrix.value=ft.state.pointShadowMatrix),ct.numLightProbeGrids=fn(b.state.lightProbeGridArray),ct.currentProgram=qe,ct.uniformsList=null,qe}function si(A,K,vt,ct,ft){let ie=Xt.get(A),ge=ie.currentProgram.id+","+ct+","+ft,se=ie.programVariants.get(ge);return se===void 0?(se=Ln(A,K,vt),ie.programVariants.set(ge,se)):(ie.currentProgram=se,ie.uniformsList=null,ie.outputColorSpace=ct,ie.toneMapping=ft),se}function Rs(A){if(A.uniformsList===null){let K=A.currentProgram.getUniforms();A.uniformsList=jr.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function co(A,K){let vt=Xt.get(A);vt.outputColorSpace=K.outputColorSpace,vt.batching=K.batching,vt.batchingColor=K.batchingColor,vt.instancing=K.instancing,vt.instancingColor=K.instancingColor,vt.instancingMorph=K.instancingMorph,vt.skinning=K.skinning,vt.morphTargets=K.morphTargets,vt.morphNormals=K.morphNormals,vt.morphColors=K.morphColors,vt.morphTargetsCount=K.morphTargetsCount,vt.numClippingPlanes=K.numClippingPlanes,vt.numIntersection=K.numClipIntersection,vt.vertexAlphas=K.vertexAlphas,vt.vertexTangents=K.vertexTangents,vt.toneMapping=K.toneMapping}function ho(A,K,vt,ct,ft){K.isScene!==!0&&(K=kt),Lt.resetTextureUnits();let ie=K.fog,ge=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?K.environment:null,se=at===null?C.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Ke.workingColorSpace,le=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,Se=E.get(ct.envMap||ge,le),Ce=ct.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,qe=!!vt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),_e=!!vt.morphAttributes.position,ze=!!vt.morphAttributes.normal,q=!!vt.morphAttributes.color,rt=es;ct.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(rt=C.toneMapping);let dt=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,ut=dt!==void 0?dt.length:0,et=Xt.get(ct),_t=b.state.lights;if(ne===!0&&(Wt===!0||A!==D)){let oe=A===D&&ct.id===P;U.setState(ct,A,oe)}let Et=!1,re=!1;ct.version===et.__version?et.needsLights&&et.lightsStateVersion!==_t.state.version||ft.isBatchedMesh&&et.batching===!1||!ft.isBatchedMesh&&et.batching===!0||ft.isBatchedMesh&&et.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&et.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&et.instancing===!1||!ft.isInstancedMesh&&et.instancing===!0||ft.isSkinnedMesh&&et.skinning===!1||!ft.isSkinnedMesh&&et.skinning===!0||ft.isInstancedMesh&&et.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&et.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&et.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&et.instancingMorph===!1&&ft.morphTexture!==null||et.envMap!==Se||ct.fog===!0&&et.fog!==ie||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==U.numPlanes||et.numIntersection!==U.numIntersection)||et.vertexAlphas!==Ce||et.vertexTangents!==qe||et.morphTargets!==_e||et.morphNormals!==ze||et.morphColors!==q||et.morphTargetsCount!==ut||et.numLightProbeGrids!==fn(b.state.lightProbeGridArray)?Et=!0:(et.outputColorSpace!==se||et.toneMapping!==rt)&&(re=!0):(Et=!0,et.__version=ct.version);let Bt=et.currentProgram;(Et===!0||re===!0)&&(Bt=re===!0?si(ct,K,ft,se,rt):Ln(ct,K,ft),z&&ct.isNodeMaterial&&z.onUpdateProgram(ct,Bt,et));let be=!1,Ae=!1,xe=!1,zt=Bt.getUniforms(),ce=et.uniforms;if(St.useProgram(Bt.program)&&(be=!0,Ae=!0,xe=!0),ct.id!==P&&(P=ct.id,Ae=!0),be||D!==A){St.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),zt.setValue(R,"projectionMatrix",A.projectionMatrix),zt.setValue(R,"viewMatrix",A.matrixWorldInverse);let ee=zt.map.cameraPosition;ee!==void 0&&ee.setValue(R,pt.setFromMatrixPosition(A.matrixWorld)),ve.logarithmicDepthBuffer&&zt.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&zt.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),D!==A&&(D=A,Ae=!0,xe=!0)}if(et.needsLights&&(_t.state.sunShadowMap.length>0&&zt.setValue(R,"sunShadowMap",_t.state.sunShadowMap,Lt),_t.state.directionalShadowMap.length>0&&zt.setValue(R,"directionalShadowMap",_t.state.directionalShadowMap,Lt),_t.state.spotShadowMap.length>0&&zt.setValue(R,"spotShadowMap",_t.state.spotShadowMap,Lt),_t.state.pointShadowMap.length>0&&zt.setValue(R,"pointShadowMap",_t.state.pointShadowMap,Lt)),ft.isSkinnedMesh){zt.setOptional(R,ft,"bindMatrix"),zt.setOptional(R,ft,"bindMatrixInverse");let oe=ft.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),zt.setValue(R,"boneTexture",oe.boneTexture,Lt))}ft.isBatchedMesh&&(zt.setOptional(R,ft,"batchingTexture"),zt.setValue(R,"batchingTexture",ft._matricesTexture,Lt),zt.setOptional(R,ft,"batchingIdTexture"),zt.setValue(R,"batchingIdTexture",ft._indirectTexture,Lt),zt.setOptional(R,ft,"batchingColorTexture"),ft._colorsTexture!==null&&zt.setValue(R,"batchingColorTexture",ft._colorsTexture,Lt));let ye=vt.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&L.update(ft,vt,Bt),(Ae||et.receiveShadow!==ft.receiveShadow)&&(et.receiveShadow=ft.receiveShadow,zt.setValue(R,"receiveShadow",ft.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&K.environment!==null&&(ce.envMapIntensity.value=K.environmentIntensity),ce.dfgLUT!==void 0&&(ce.dfgLUT.value=wx()),Ae){if(zt.setValue(R,"toneMappingExposure",C.toneMappingExposure),et.needsLights&&ca(ce,xe),ie&&ct.fog===!0&&qt.refreshFogUniforms(ce,ie),qt.refreshMaterialUniforms(ce,ct,nt,Qt,b.state.transmissionRenderTarget[A.id]),et.needsLights&&et.numLightProbeGrids>0){let oe=M,ee=0;for(let we of b.state.lightProbeGridArray)we.texture!==null&&(oe.textures[ee]=we.texture,oe.min[ee]=we.boundingBox.min,oe.max[ee]=we.boundingBox.max,oe.resolution[ee]=we.resolution,oe.intensity[ee]=we.intensity,ee++);for(let we in oe)oe[we].length=ee;ce.probesSH.value=oe.textures,ce.probesMin.value=oe.min,ce.probesMax.value=oe.max,ce.probesResolution.value=oe.resolution,ce.probesIntensity.value=oe.intensity}jr.upload(R,Rs(et),ce,Lt)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(jr.upload(R,Rs(et),ce,Lt),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&zt.setValue(R,"center",ft.center),zt.setValue(R,"modelViewMatrix",ft.modelViewMatrix),zt.setValue(R,"normalMatrix",ft.normalMatrix),zt.setValue(R,"modelMatrix",ft.matrixWorld),ct.uniformsGroups!==void 0){let oe=ct.uniformsGroups;for(let ee=0,we=oe.length;ee<we;ee++){let Ve=oe[ee];Rt.update(Ve,Bt),Rt.bind(Ve,Bt)}}return Bt}function ca(A,K){A.ambientLightColor.needsUpdate=K,A.sunLights.needsUpdate=K,A.sunLightShadows.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function uo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(A,K,vt){let ct=Xt.get(A);ct.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=K,Xt.get(A.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:vt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){let vt=Xt.get(A);vt.__webglFramebuffer=K,vt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,vt=0){at=A,ht=K,k=vt;let ct=null,ft=!1,ie=!1;if(A){let se=Xt.get(A);if(se.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(R.FRAMEBUFFER,se.__webglFramebuffer),ot.copy(A.viewport),Mt.copy(A.scissor),Ut=A.scissorTest,St.viewport(ot),St.scissor(Mt),St.setScissorTest(Ut),P=-1;return}else if(se.__webglFramebuffer===void 0)Lt.setupRenderTarget(A);else if(se.__hasExternalTextures)Lt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ce=A.depthTexture;if(se.__boundDepthTexture!==Ce){if(Ce!==null&&Xt.has(Ce)&&(A.width!==Ce.image.width||A.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(A)}}let le=A.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(ie=!0);let Se=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Se[K])?ct=Se[K][vt]:ct=Se[K],ft=!0):A.samples>0&&Lt.useMultisampledRTT(A)===!1?ct=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Se)?ct=Se[vt]:ct=Se,ot.copy(A.viewport),Mt.copy(A.scissor),Ut=A.scissorTest}else ot.copy(j).multiplyScalar(nt).round(),Mt.copy(Z).multiplyScalar(nt).round(),Ut=xt;if(vt!==0&&(ct=O),St.bindFramebuffer(R.FRAMEBUFFER,ct)&&St.drawBuffers(A,ct),St.viewport(ot),St.scissor(Mt),St.setScissorTest(Ut),ft){let se=Xt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+K,se.__webglTexture,vt)}else if(ie){let se=K;for(let le=0;le<A.textures.length;le++){let Se=Xt.get(A.textures[le]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+le,Se.__webglTexture,vt,se)}}else if(A!==null&&vt!==0){let se=Xt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,se.__webglTexture,vt)}P=-1};function Mr(A){let K=Xt.get(A);return(K.__readFormat!==A.format||K.__readType!==A.type)&&(K.__readFormat=A.format,K.__readType=A.type,K.__formatReadable=ve.textureFormatReadable(A.format),K.__typeReadable=ve.textureTypeReadable(A.type)),K}this.readRenderTargetPixels=function(A,K,vt,ct,ft,ie,ge,se=0){if(!(A&&A.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(le=le[ge]),Array.isArray(le)&&(le=le[0]),le){let Se=St.getBoundFramebuffer(R.READ_FRAMEBUFFER);St.bindFramebuffer(R.READ_FRAMEBUFFER,le);try{let Ce=A.textures[se],qe=Ce.format,_e=Ce.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se);let ze=Mr(Ce);if(ze.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-ct&&vt>=0&&vt<=A.height-ft&&R.readPixels(K,vt,ct,ft,Y.convert(qe),Y.convert(_e),ie)}finally{St.bindFramebuffer(R.READ_FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(A,K,vt,ct,ft,ie,ge,se=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ge!==void 0&&(le=le[ge]),Array.isArray(le)&&(le=le[0]),le)if(K>=0&&K<=A.width-ct&&vt>=0&&vt<=A.height-ft){let Se=St.getBoundFramebuffer(R.READ_FRAMEBUFFER);St.bindFramebuffer(R.READ_FRAMEBUFFER,le);let Ce=A.textures[se],qe=Ce.format,_e=Ce.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+se);let ze=Mr(Ce);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let q=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,q),R.bufferData(R.PIXEL_PACK_BUFFER,ie.byteLength,R.STREAM_READ),R.readPixels(K,vt,ct,ft,Y.convert(qe),Y.convert(_e),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(R.READ_FRAMEBUFFER,Se);let rt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await yf(R,rt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,q),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ie),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(q),R.deleteSync(rt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,vt=0){let ct=Math.pow(2,-vt),ft=Math.floor(A.image.width*ct),ie=Math.floor(A.image.height*ct),ge=K!==null?K.x:0,se=K!==null?K.y:0;Lt.setTexture2D(A,0),St.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,vt,0,0,ge,se,ft,ie),St.unbindTexture()},this.copyTextureToTexture=function(A,K,vt=null,ct=null,ft=0,ie=0){let ge,se,le,Se,Ce,qe,_e,ze,q,rt=A.isCompressedTexture?A.mipmaps[ie]:A.image;if(vt!==null)ge=vt.max.x-vt.min.x,se=vt.max.y-vt.min.y,le=vt.isBox3?vt.max.z-vt.min.z:1,Se=vt.min.x,Ce=vt.min.y,qe=vt.isBox3?vt.min.z:0;else{let zt=Math.pow(2,-ft);ge=Math.floor(A.width*zt),se=Math.floor(A.height*zt),A.isDataArrayTexture?le=rt.depth:A.isData3DTexture?le=Math.floor(rt.depth*zt):le=1,Se=0,Ce=0,qe=0}ct!==null?(_e=ct.x,ze=ct.y,q=ct.z):(_e=0,ze=0,q=0);let dt=Y.convert(K.format),ut=Y.convert(K.type),et;K.isData3DTexture?(Lt.setTexture3D(K,0),et=R.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Lt.setTexture2DArray(K,0),et=R.TEXTURE_2D_ARRAY):(Lt.setTexture2D(K,0),et=R.TEXTURE_2D),St.activeTexture(R.TEXTURE0),St.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,K.flipY),St.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),St.pixelStorei(R.UNPACK_ALIGNMENT,K.unpackAlignment);let _t=St.getParameter(R.UNPACK_ROW_LENGTH),Et=St.getParameter(R.UNPACK_IMAGE_HEIGHT),re=St.getParameter(R.UNPACK_SKIP_PIXELS),Bt=St.getParameter(R.UNPACK_SKIP_ROWS),be=St.getParameter(R.UNPACK_SKIP_IMAGES);St.pixelStorei(R.UNPACK_ROW_LENGTH,rt.width),St.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rt.height),St.pixelStorei(R.UNPACK_SKIP_PIXELS,Se),St.pixelStorei(R.UNPACK_SKIP_ROWS,Ce),St.pixelStorei(R.UNPACK_SKIP_IMAGES,qe);let Ae=A.isDataArrayTexture||A.isData3DTexture,xe=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){let zt=Xt.get(A),ce=Xt.get(K),ye=Xt.get(zt.__renderTarget),oe=Xt.get(ce.__renderTarget);St.bindFramebuffer(R.READ_FRAMEBUFFER,ye.__webglFramebuffer),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ee=0;ee<le;ee++)Ae&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,ft,qe+ee),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xt.get(K).__webglTexture,ie,q+ee)),R.blitFramebuffer(Se,Ce,Se+ge,Ce+se,_e,ze,_e+ge,ze+se,R.DEPTH_BUFFER_BIT,R.NEAREST);St.bindFramebuffer(R.READ_FRAMEBUFFER,null),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ft!==0||A.isRenderTargetTexture||Xt.has(A)){let zt=Xt.get(A),ce=Xt.get(K);St.bindFramebuffer(R.READ_FRAMEBUFFER,V),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,X);for(let ye=0;ye<le;ye++)Ae?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.__webglTexture,ft,qe+ye):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,zt.__webglTexture,ft),xe?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.__webglTexture,ie,q+ye):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ce.__webglTexture,ie),ft!==0?R.blitFramebuffer(Se,Ce,Se+ge,Ce+se,_e,ze,_e+ge,ze+se,R.COLOR_BUFFER_BIT,R.NEAREST):xe?R.copyTexSubImage3D(et,ie,_e,ze,q+ye,Se,Ce,ge,se):R.copyTexSubImage2D(et,ie,_e,ze,Se,Ce,ge,se);St.bindFramebuffer(R.READ_FRAMEBUFFER,null),St.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else xe?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(et,ie,_e,ze,q,ge,se,le,dt,ut,rt.data):K.isCompressedArrayTexture?R.compressedTexSubImage3D(et,ie,_e,ze,q,rt.width,rt.height,le,dt,rt.data):R.texSubImage3D(et,ie,_e,ze,q,ge,se,le,dt,ut,rt):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ie,_e,ze,ge,se,dt,ut,rt.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ie,_e,ze,rt.width,rt.height,dt,rt.data):R.texSubImage2D(R.TEXTURE_2D,ie,_e,ze,ge,se,dt,ut,rt);St.pixelStorei(R.UNPACK_ROW_LENGTH,_t),St.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Et),St.pixelStorei(R.UNPACK_SKIP_PIXELS,re),St.pixelStorei(R.UNPACK_SKIP_ROWS,Bt),St.pixelStorei(R.UNPACK_SKIP_IMAGES,be),ie===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&R.generateMipmap(et),St.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Lt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Lt.setTextureCube(A,0):A.isData3DTexture?Lt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Lt.setTexture2DArray(A,0):Lt.setTexture2D(A,0),St.unbindTexture()},this.resetState=function(){ht=0,k=0,at=null,St.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ke._getUnpackColorSpace()}};var fr=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],uc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var je=Object.fromEntries(fr.map((n,t)=>[n,fr.indexOf(n)])),Sx={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},ja=fr.map(n=>Sx[n]||1),on=(n,t=1)=>{let e=uc[je[n]].map(i=>i*t);return e.m=je[n],e},qh=new Set([je.ahsap,je.kalas,je.kabuk]),fc=new Set([je.turkuaz,je.toprakis]),od=new Map,Xn=(n,...t)=>t.forEach(e=>od.set(e.toLowerCase(),je[n])),Tx=n=>{let t={h:0,s:0,l:0},e=new jt(n),[i,s,r]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),l=a?(a-o)/a:0,c=a===o?0:a===i?60*((s-r)/(a-o)):999;return c>21&&c<39&&l>.34&&l<.72&&a>.2&&a<.73?je.ahsap:0},li=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},sd=new Map,dc=new jt,Je=n=>{if(Array.isArray(n))return n;let t=sd.get(n);return t||(dc.set(n),sd.set(n,t=[dc.r,dc.g,dc.b]),t.m=od.get(n.toLowerCase())??(n.length===7?Tx(n):0)),t},pc=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},Be=(n,t,e)=>{n=Je(n),t=Je(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},Un=(n,t,e)=>new tt(n,t,e),rd=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),ad={},Ax=n=>ad[n]||(ad[n]=(()=>{let t=new or(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),vi={};async function ld(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)vi[a]=s[a].map(([o,l,c,f,h])=>{let u=new Int16Array(e,r+h,l*3),d=new Int16Array(e,r+h+l*6,l*2),p=new Int8Array(e,r+h+l*10,l*3);return{ly:o,c:l,p:Float32Array.from(u,x=>x/32767*c),u:Float32Array.from(d,x=>x/32767*f),n:Float32Array.from(p,x=>x/127)}})}var Cn=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,l={}){let c=vi[t];if(!c)return;this.push(e,i,s,r,a);let f=this.m.elements,h=new Pe().getNormalMatrix(this.m).elements,u=1+(this.r()-.5)*.1;for(let d of c){let p=d.ly==="cam",x=p?0:je[d.ly],m=p?Je("#54381f"):o&&o[d.ly]||on(d.ly),g=d.ly==="kkiremit"?1:this.kind;if(!(p&&l.cam===0))for(let _=0;_<d.c;_++){let y=_*3,M=d.p[y],w=d.p[y+1],b=d.p[y+2],v=d.n[y],S=d.n[y+1],I=d.n[y+2],C=f[1]*M+f[5]*w+f[9]*b+f[13],F=h[0]*v+h[3]*S+h[6]*I,z=h[1]*v+h[4]*S+h[7]*I,O=h[2]*v+h[5]*S+h[8]*I,V=Math.hypot(F,z,O)||1;z/=V;let X=u*(this.ao&&z<.75?.66+.34*rd(-.1,1.5,C):1);this.p.push(f[0]*M+f[4]*w+f[8]*b+f[12],C,f[2]*M+f[6]*w+f[10]*b+f[14]),this.n.push(F/V,z,O/V),this.c.push(m[0]*X,m[1]*X,m[2]*X),this.a.push(p?1:0,0,g),this.uv.push(d.u[_*2],d.u[_*2+1],x),C>this.top&&(this.top=C)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=li(t),this.m=new Fe,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=li(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?je[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let l=new Fe().compose(Un(t,e,i),new hn().setFromEuler(new Si(a,s,o,"YXZ")),Array.isArray(r)?Un(...r):Un(r,r,r));return this.m.multiply(l),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return Un(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=Je(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,l){let c=[t,e,i].map(d=>Un(d[0],d[1],d[2]).applyMatrix4(this.m)),f;if(r){let d=new Pe().getNormalMatrix(this.m);f=[r,a,o].map(p=>Un(p[0],p[1],p[2]).applyMatrix3(d).normalize())}else{let d=c[1].clone().sub(c[0]).cross(c[2].clone().sub(c[0]));if(d.lengthSq()<1e-12)return;d.normalize(),f=[d,d,d]}let h=this.mat??s.m??s[0].m??0,u=ja[h];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],h);else if(this.cy){let[d,p,x,m,g]=this.cy,_=this.sc(),y=[t,e,i].map(b=>Math.atan2(b[0]-d,b[2]-p)),M=Math.atan2(y.reduce((b,v)=>b+Math.sin(v),0),y.reduce((b,v)=>b+Math.cos(v),0)),w=Math.max(1,Math.round(6.2832*x*_/(g?g*_:u)));[t,e,i].forEach((b,v)=>{let S=y[v]-M;S=Math.atan2(Math.sin(S),Math.cos(S)),Math.hypot(b[0]-d,b[2]-p)<1e-4&&(S=0);let I=(M+S)/6.2832*w;Math.abs(f[v].y)>.9&&!g?this.uv.push(c[v].x/u,c[v].z/u,h):this.uv.push(I+this.o[0],g?(b[1]-m)/g:(b[1]-m)*_/u+this.o[1],h)})}else{let d=f[0],p,x;if(this.gr&&qh.has(h)){let g=this.m.elements,_=this.gr,y=Un(g[0]*_[0]+g[4]*_[1]+g[8]*_[2],g[1]*_[0]+g[5]*_[1]+g[9]*_[2],g[2]*_[0]+g[6]*_[1]+g[10]*_[2]).normalize();x=y.addScaledVector(d,-y.dot(d)),x.length()>.3?(x.normalize(),p=x.clone().cross(d)):p=null}p||(Math.abs(d.y)>.97?(p=Un(1,0,0),x=Un(0,0,-1)):(p=Un(d.z,0,-d.x).normalize(),x=d.clone().cross(p)));let m=this.bd&&fc.has(h)&&Math.abs(d.y)<.6;for(let g of c)m?this.uv.push(g.dot(p)/this.bd[1],(g.y-this.bd[0])/this.bd[1],h):this.uv.push(g.dot(p)/u+this.o[0],g.dot(x)/u+this.o[1],h)}for(let d=0;d<3;d++){let p=c[d],x=p.y,m=this.ao&&f[d].y<.75?.6+.4*rd(-.1,1.5,x):1,g=Array.isArray(s[0])?s[d]:s;this.p.push(p.x,p.y,p.z),this.n.push(f[d].x,f[d].y,f[d].z),this.c.push(g[0]*m,g[1]*m,g[2]*m),this.a.push(this.em,l?l[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=Je(r);let l=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=l}box(t,e,i,s,r,a,o,l={}){let c=this.j(o,l.j??.05),f=this.gr,h=this.o,u=this.bd,d=this.mat??c.m;if(qh.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(l.ry||l.rx||l.rz)&&(this.push(t,e,i,l.ry||0,1,l.rx||0,l.rz||0),t=e=i=0),fc.has(d)){let y=this.m.elements,M=Math.hypot(y[4],y[5],y[6]);this.bd=[Un(t,e,i).applyMatrix4(this.m).y,r*M]}let p=l.tp??1,x=l.tz??p,m=s/2,g=a/2,_=[[t-m,e,i-g],[t+m,e,i-g],[t+m,e,i+g],[t-m,e,i+g],[t-m*p,e+r,i-g*x],[t+m*p,e+r,i-g*x],[t+m*p,e+r,i+g*x],[t-m*p,e+r,i+g*x]];this.quad(_[3],_[2],_[6],_[7],c),this.quad(_[1],_[0],_[4],_[5],c),this.quad(_[2],_[1],_[5],_[6],c),this.quad(_[0],_[3],_[7],_[4],c),this.quad(_[7],_[6],_[5],_[4],l.top?Je(l.top):c),l.bot&&this.quad(_[0],_[1],_[2],_[3],c),this.gr=f,this.o=h,this.bd=u,(l.ry||l.rx||l.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=Un(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),l=r.e||0,c=new Fe().compose(Un(...t),new hn().setFromUnitVectors(Un(0,1,0),a.normalize()),Un(1,1,1));this.st.push(this.m.clone()),this.m.multiply(c),r.n?this.cyl(0,-l,0,i/2,i/2*(r.tp||1),o+2*l,r.n,s,{cap:1}):this.box(0,-l,0,i,o+2*l,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,l,c={}){l=Je(l);let f=this.cy,h=this.o,u=this.mat??l.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,fc.has(u)?a:0],qh.has(u)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=c.smooth,p=c.rot||0,x=(s-r)/(a||1),m=(g,_,y)=>{let M=g/o*6.2832+p;return[t+Math.sin(M)*_,y,i+Math.cos(M)*_]};for(let g=0;g<o;g++){let _=c.j?this.j(l,c.j):l,y=m(g,s,e),M=m(g+1,s,e),w=m(g+1,r,e+a),b=m(g,r,e+a);if(d){let v=g/o*6.2832+p,S=(g+1)/o*6.2832+p,I=[Math.sin(v),x,Math.cos(v)],C=[Math.sin(S),x,Math.cos(S)];this.tri(y,M,w,_,I,C,C),r&&this.tri(y,w,b,_,I,C,I)}else this.tri(y,M,w,_),r&&this.tri(y,w,b,_);c.cap&&r&&this.tri(m(g,r,e+a),m(g+1,r,e+a),[t,e+a,i],c.top?Je(c.top):l),c.bot&&this.tri(m(g+1,s,e),m(g,s,e),[t,e,i],l)}this.cy=f,this.o=h}ball(t,e,i,s,r,a={}){let o=Ax(a.d??1),l=a.rough??0,c=a.sy??1,f=this.r()*99,h=d=>1+l*(Math.sin(d[0]*3.1+f)*Math.cos(d[1]*2.7+f*1.3)+Math.sin(d[2]*3.7-f));r=Je(r);let u=a.c2?Je(a.c2):null;for(let d=0;d<o.length;d+=3){let p=[0,1,2].map(m=>{let g=o[d+m],_=s*h(g);return[t+g[0]*_,e+g[1]*_*c,i+g[2]*_]}),x=u?[0,1,2].map(m=>Be(r,u,(o[d+m][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(p[0],p[1],p[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(p[0],p[1],p[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,l,c=.85,f=0){let h=this.mat,u=this.kind;this.mat=je.yaprak,this.kind=5;for(let d=0;d<o;d++){let p=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,m=Math.sqrt(Math.max(0,1-p*p)),g=[Math.sin(x)*m,p,Math.cos(x)*m],_=[t+g[0]*s*1.02,e+g[1]*s*c*1.02,i+g[2]*s*1.02],y=this.q()*6.283,M=Un(Math.cos(y),.25,Math.sin(y)).cross(Un(...g)).normalize(),w=Un(...g).cross(M),b=.55+this.q()*.5,v=l*(.7+this.q()*.6),S=Be(r,a,Math.min(1,(p+1)/2+.12)),I=pc(S,.78),C=[_[0]+(M.x+g[0]*b)*v,_[1]+(M.y+g[1]*b)*v-v*.1,_[2]+(M.z+g[2]*b)*v],F=[_[0]+w.x*v*.5,_[1]+w.y*v*.5,_[2]+w.z*v*.5],z=[_[0]-w.x*v*.5,_[1]-w.y*v*.5,_[2]-w.z*v*.5],O=[f,f,f];this.tri(z,F,C,[I,I,S],g,g,g,O),this.tri(F,z,C,[I,I,S],g,g,g,O)}this.mat=h,this.kind=u}lathe(t,e,i,s,r,a,o={}){a=Je(a);let l=this.mat??a.m??0,c=this.sc()/ja[l],f=Math.max(...s.map(x=>x[0])),h=Math.max(1,Math.round(6.2832*f*c)),u=0,d=s.map((x,m)=>u+=m?Math.hypot(x[0]-s[m-1][0],x[1]-s[m-1][1])*c:0),p=this.UV;for(let x=0;x<s.length-1;x++){let[m,g]=s[x],[_,y]=s[x+1],M=v=>{let S=s[Math.max(0,v-1)],I=s[Math.min(s.length-1,v+1)],C=Math.hypot(I[0]-S[0],I[1]-S[1])||1;return[(I[1]-S[1])/C,-(I[0]-S[0])/C]},w=M(x),b=M(x+1);for(let v=0;v<r;v++){let S=v/r*6.2832,I=(v+1)/r*6.2832,C=(k,at,P)=>[t+Math.sin(k)*at,e+P,i+Math.cos(k)*at],F=(k,at)=>[Math.sin(k)*at[0],at[1],Math.cos(k)*at[0]],z=o.rib&&v%2?pc(a,.93):a,O=v/r*h,V=(v+1)/r*h,X=d[x],ht=d[x+1];this.UV=[[O,X],[V,X],[V,ht]],m&&this.tri(C(S,m,g),C(I,m,g),C(I,_,y),z,F(S,w),F(I,w),F(I,b)),this.UV=[[O,X],[V,ht],[O,ht]],_&&this.tri(C(S,m,g),C(I,_,y),C(S,_,y),z,F(S,w),F(I,b),F(S,b))}}this.UV=p}slope(t,e,i,s,r,a,o,l={}){if(this.skel){let F=(V,X,ht)=>[V[0]+(X[0]-V[0])*ht,V[1]+(X[1]-V[1])*ht,V[2]+(X[2]-V[2])*ht],z=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),O=Math.max(2,Math.round(z/.72));for(let V=0;V<=O;V++)this.beam(F(t,e,V/O),F(s,i,V/O),.13,"#8c6844");for(let V of[.04,.5])this.beam(F(t,s,V),F(e,i,V),.12,"#7a5a3c");return}o=Je(o);let c=(F,z,O)=>[F[0]+(z[0]-F[0])*O,F[1]+(z[1]-F[1])*O,F[2]+(z[2]-F[2])*O],f=l.sag||0,h=Un(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(Un(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(F,z)=>[F[0]+h.x*z,F[1]+h.y*z,F[2]+h.z*z],d=this.mat??o.m??0,p=d===je.saz,x=this.sc(),m=ja[d]/x,g=(l.th||(p?.17:.075))/Math.sqrt(x),_=(F,z)=>{let O=c(c(t,e,F),c(s,i,F),z);return u(O,-f*Math.sin(z*Math.PI))},y=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),M=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),w=Math.max(2,Math.round(y/(m*.25))),b=Math.max(1,Math.round(M/1.1)),v=this.kind,S=Math.floor(this.q()*4)*.25,I=this.q()*5,C=p?.05:.014;this.kind=l.kind??(p?3:1);for(let F=0;F<w;F++){let z=F/w,O=Math.min(1,(F+1.06)/w),V=Array.from({length:b+1},()=>(this.q()-.5)*2*C/y),X=S+F*.25;for(let ht=0;ht<b;ht++){let k=ht/b,at=(ht+1)/b,P=u(_(k,Math.max(0,z+V[ht])),g),D=u(_(at,Math.max(0,z+V[ht+1])),g),ot=u(_(at,O),.005),Mt=u(_(k,O),.005),Ut=I+k*M/m,H=I+at*M/m;this.quad(P,D,ot,Mt,o,0,[[Ut,X],[H,X],[H,X+.265],[Ut,X+.265]]);let Nt=u(P,-g-.05),At=u(D,-g-.05);this.quad(Nt,At,D,P,pc(o,p?.62:.5),0,[[Ut,X-.05],[H,X-.05],[H,X+.02],[Ut,X+.02]])}}if(l.ice!==0&&M>1.2){let F=Math.round(M/.42);this.kind=6,this.with(je.duz,()=>{for(let z=0;z<F;z++){if(this.q()<.4)continue;let O=(z+this.q())/F,V=u(_(Math.min(.98,O),0),g*.3),X=(.22+this.q()*.5)/x,ht=.055/x,k=Je("#cfe6f2"),at=[0,2.1,4.2].map(D=>[V[0]+Math.cos(D)*ht,V[1]-.02,V[2]+Math.sin(D)*ht]),P=[V[0],V[1]-X,V[2]];for(let D=0;D<3;D++)this.tri(at[D],at[(D+1)%3],P,k)}})}this.kind=v,this.with(je.ahsap,()=>this.quad(u(s,-.04),u(i,-.04),u(e,-.04),u(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,l={}){let c=l.e??.35,f=s/2+(l.ex??c),h=r/2+c,u=e-a*c/(r/2),d=l.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),p=e+a,x=l.tw||.42,m=l.lift||0;this.push(t,0,i),this.slope([-f,u,h],[f,u,h],[f,p,0],[-f,p,0],d,x,o,l),this.slope([f,u,-h],[-f,u,-h],[-f,p,0],[f,p,0],d,x,o,l);let g=Je(l.trim||"#5b3a1e");fc.has(g.m)&&(g=Je("#8a6544"));for(let _ of[-1,1])for(let y of[-1,1])this.beam([_*(f+.03),u-.06,y*(h+.03)],[_*(f+.03),p+.08,0],.16,g,{d:.2});if(this.beam([-f-.08,p+.1,0],[f+.08,p+.1,0],.24,g),l.bat){let _=Math.max(2,Math.round(s/2));for(let y=1;y<_;y++)for(let M of[-1,1])this.beam([-s/2+y*s/_,u+.12,M*(h+.02)],[-s/2+y*s/_,p+.13,0],.13,g,{d:.16})}if(Je(o).m===je.saz&&l.pole!==0){let _=Math.max(2,Math.round(s/1.3));for(let y=0;y<_;y++){let M=-s/2+(y+.5)*s/_;for(let w of[-1,1])this.beam([M-.1*w,p+.42,-.26*w],[M+.1*w,p-a*.34,w*h*.36+.1*w],.09,g,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,l){o=Je(o),this.push(t,e,i);let c=9,f=(x,m=0)=>{let g=Math.PI*(1-x/c);return[Math.cos(g)*(r/2+m),Math.pow(Math.sin(g),.8)*(a+m)]},h=s/2+.35,u=ja[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let m=0;for(let g=0;g<c;g++){let[_,y]=f(g),[M,w]=f(g+1),b=Math.hypot(M-_,w-y)/u;for(let v=0;v<d;v++){let S=-h+v/d*2*h,I=-h+(v+1)/d*2*h;g<c/2?this.quad([S,y,_],[S,w,M],[I,w,M],[I,y,_].slice(),o,0,[[S/u,m],[S/u,m+b],[I/u,m+b],[I/u,m]]):this.quad([S,y,_],[S,w,M],[I,w,M],[I,y,_],o,0,[[S/u,m+b],[S/u,m],[I/u,m],[I/u,m+b]])}m+=b}this.kind=x}let p=Math.max(2,Math.round(s/1.5));for(let x=0;x<=p;x++){let m=-h+x/p*2*h;for(let g=0;g<c;g++){let _=f(g,.06),y=f(g+1,.06);this.beam([m,_[1],_[0]],[m,y[1],y[0]],x%p?.15:.24,l,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,l),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,l,{tp:.6});for(let x of[2.5,6.5]){let m=f(x,.07);this.beam([-h,m[1],m[0]],[h,m[1],m[0]],.1,l)}this.pop()}vfill(t,e,i,s,r,a,o){a=Je(a);let c=f=>{let h=Math.PI*(1-f/9);return[t,e+Math.pow(Math.sin(h),.8)*r,i+Math.cos(h)*s/2]};for(let f=0;f<9;f++){let h=c(f),u=c(f+1);this.tri([t,e,i],u,h,a),this.tri([t,e,i],h,u,a)}}gfill(t,e,i,s,r,a,o){let l=[t,e,i-s/2],c=[t,e,i+s/2],f=[t,e+r,i];o>0?this.tri(c,l,f,Je(a)):this.tri(l,c,f,Je(a))}croof(t,e,i,s,r,a,o,l={}){if(o=Je(o),this.skel){r*=o.m===je.saz?1.05:1.45;let w=l.n||10,b=l.rot||0,v=Math.max(.05,l.r1||0),S=(I,C)=>[t+Math.sin(I)*(s+(v-s)*C),e+r*C,i+Math.cos(I)*(s+(v-s)*C)];for(let I=0;I<w;I++){let C=I/w*6.2832+b,F=(I+1)/w*6.2832+b;this.beam(S(C,0),S(C,1),.13,"#8c6844");for(let z of[0,.5])this.beam(S(C,z),S(F,z),.11,"#7a5a3c")}return}let c=this.mat??o.m??0,f=c===je.saz,h=this.sc(),u=ja[c]/h;r*=f?1.05:1.45;let d=l.r1||0,p=Math.max(2,Math.round(Math.hypot(s-d,r)/(u*.25))),x=this.kind,m=l.n||Math.max(10,Math.min(28,Math.round(s*9))),g=l.rot||0,_=f?.16:.07,y=f?.05:.01;this.kind=f?3:1;let M=w=>d+(s-d)*(l.bell?Math.pow(1-w,f?1.25:1.12):1-w);for(let w=0;w<p;w++){let b=w/p,v=Math.min(1,(w+1.05)/p),S=M(b)+_,I=M(v),C=Math.max(1,Math.round(6.2832*(S+I)/2/u*2)/2),F=Array.from({length:m},()=>(this.q()-.5)*2*y),z=w%4*.25,O=this.q();for(let V=0;V<m;V++){let X=V/m*6.2832+g,ht=(V+1)/m*6.2832+g,k=(H,Nt,At)=>[t+Math.sin(H)*Nt,At,i+Math.cos(H)*Nt],at=F[V],P=F[(V+1)%m],D=k(X,S+at,e+r*b+_*.5),ot=k(ht,S+P,e+r*b+_*.5),Mt=O+V/m*C,Ut=O+(V+1)/m*C;this.quad(D,ot,k(ht,I,e+r*v+.01),k(X,I,e+r*v+.01),o,0,[[Mt,z],[Ut,z],[Ut,z+.262],[Mt,z+.262]]),this.quad(k(X,S-.1,e+r*b-.07),k(ht,S-.1,e+r*b-.07),ot,D,pc(o,f?.62:.5),0,[[Mt,z-.05],[Ut,z-.05],[Ut,z+.02],[Mt,z+.02]])}}this.kind=x}done(){let t=new kn;return t.setAttribute("position",new Qe(this.p,3)),t.setAttribute("normal",new Qe(this.n,3)),t.setAttribute("color",new Qe(this.c,3)),t.setAttribute("fx",new Qe(this.a,3)),t.setAttribute("uvm",new Qe(this.uv,3)),t.computeBoundingSphere(),t}};var Yh=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var Kh=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var Ja={},Qr={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},dr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},ta={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};dr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];dr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];dr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];dr.kart=[["kar0","kar1"],["#ffffff"]];function pr(n,t,e,i,s,r,a){let o=[],l=(c,f,h,u,d)=>{for(let p=0;p<f;p++){let x=p*2.4+r()*1.2,m=h*s*Math.sqrt((p+.15)/f),g=t+Math.cos(x)*m,_=i+Math.sin(x)*m,y=s*u*(1-.5*p/f)*(.85+r()*.3);o.push([c,g,(a?a(g,_):e)-y*d,_,y,1,1])}};return n==="kayalar"?l("kaya3",5,.42,.42,.12):n==="kutukler"?l("kutuk",3,.16,1,0):n==="magara"?(l("sivri",4,.34,.95,.1),l("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?l("buzk",4,.36,.5,.16):l("kart",n==="yigin"?1:2,.3,1.15,0),o}var mc=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],Zh={};function $a(n,t){let e=n+(t?"c":"");if(Zh[e])return Zh[e];let i=Ja[mc[n][0]].clone();return i.scale(mc[n][1],mc[n][1],mc[n][1]),t&&i.attributes.kat.array.fill(15),Zh[e]=i}var Qa={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},cd=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,hd=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,ud="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",jh=n=>{let t=new xn({color:"#fff",side:tn,alphaTest:.5,alphaToCoverage:!0,blending:Xs,blendEquation:mi,blendSrc:ts,blendDst:qs,blendSrcAlpha:qs,blendDstAlpha:ts});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Qr,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",cd).replace("#include <begin_vertex>",hd).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+ud).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},Jh=jh(),ea=jh({value:1}),na=jh({value:0}),Zs=new Os({depthPacking:Wa,side:tn});Zs.onBeforeCompile=n=>{Object.assign(n.uniforms,Qr),n.vertexShader=n.vertexShader.replace("#include <common>",cd).replace("#include <begin_vertex>",hd),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+ud).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};Zs.customProgramCacheKey=()=>"dogad";var Ex=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Cx=null;function fd(n,t,e,i=1){return Cx||=(async()=>{Qr.uT=e.time,Qr.uS=e.snow,Qr.uN=e.night;let[s,r]=await Promise.all([Ex(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);{let h=i?512:256,u=document.createElement("canvas"),d=u.getContext("2d",{willReadFrequently:!0}),p=s.naturalWidth/8,x=new Uint8Array(h*h*4*16);u.width=u.height=h;for(let g=0;g<16;g++){let _=Math.floor(g/4)*p,y=g%4*p;d.drawImage(s,y+4*p,_,p,p,0,0,h,h);let M=d.getImageData(0,0,h,h).data;d.drawImage(s,y,_,p,p,0,0,h,h);let w=d.getImageData(0,0,h,h).data;for(let b=0;b<h*h*4;b+=4)w[b+3]=M[b];x.set(w,g*h*h*4)}let m=new Oi(x,h,h,16);m.format=Wn,m.colorSpace=Bn,m.wrapS=m.wrapT=Ki,m.minFilter=Hn,m.magFilter=An,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,Qr.tD.value=m}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),l=o.getUint32(0,!0),c=JSON.parse(new TextDecoder().decode(a.subarray(4,4+l))),f=4+l;for(let h in c){let[u,d]=c[h],p=new Float32Array(u*3),x=new Float32Array(u*3),m=new Float32Array(u),g=new Float32Array(u),_=new Float32Array(u*2);for(let w=0;w<u;w++,f+=16){for(let b=0;b<3;b++)p[w*3+b]=o.getInt16(f+b*2,!0)/16e3,x[w*3+b]=o.getInt8(f+8+b)/127;g[w]=o.getInt16(f+6,!0),m[w]=a[f+11]/255,_[w*2]=o.getInt16(f+12,!0)/2700,_[w*2+1]=o.getInt16(f+14,!0)/2700}let y=new Uint16Array(d);for(let w=0;w<d;w++,f+=2)y[w]=o.getUint16(f,!0);d*2%4&&(f+=2);let M=new kn;M.setAttribute("position",new en(p,3)),M.setAttribute("normal",new en(x,3)),M.setAttribute("uv",new en(_,2)),M.setAttribute("kat",new en(g,1)),M.setAttribute("ao",new en(m,1)),M.setIndex(new en(y,1)),Ja[h]=M}for(let[h,u]of[["buz0","kaya1"],["buz1","sivri1"]])(Ja[h]=Ja[u].clone()).attributes.kat.array.fill(14)})()}function rs(n,t,e=!0,i=Jh){let s={},r=[],a=new Fe,o=new hn,l=new tt(0,1,0),c=new jt;for(let f of n){let h=dr[f[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([f,h[1][Math.floor(t()*h[1].length)]])}for(let f in s){let h=new Vn(Ja[f],i,s[f].length);s[f].forEach(([u,d],p)=>{let x=u[4],m=.92+t()*.18;h.setMatrixAt(p,a.compose(new tt(u[1],u[2],u[3]),o.setFromAxisAngle(l,t()*6.283),new tt(x*m,x,x*m))),h.setColorAt(p,c.set(d).multiplyScalar((u[6]??1)*1.15))}),h.customDepthMaterial=Zs,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}Xn("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");Xn("tas","#949b9f","#7b8287","#949a8e","#7a8073");Xn("arduvaz","#5a6a80","#6d747b");Xn("padavra","#7d6246","#b9714f","#a9684a","#c07a57");Xn("saz","#b0955f","#9c8656","#a78c55");Xn("kumtasi","#e0c49c","#dbbd92","#bf7a60");Xn("siva","#ddd3b6","#d9cdae");Xn("turkuaz","#3f9f9d");Xn("toprakis","#c98467");Xn("saz","#c2a158","#c4a55c");Xn("arduvaz","#3b8a8c");Xn("siva","#c98a6c");Xn("kumtasi","#a2614a");Xn("kaya","#ab6a50","#9c644c","#94604a","#93604a");Xn("altin","#d6a748","#b97f4e");Xn("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");Xn("kabuk","#6e5539");var ii=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Zt=Math.PI;var mr=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Ei=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,W={arch(n,t,e,i,s,r,a,o,l={}){n.push(t,e,i,a);let c=8,f=r-s/2,h=[];for(let d=0;d<=c;d++){let p=Zt-d/c*Zt;h.push([Math.cos(p)*s/2,f+Math.sin(p)*s/2*(l.pt||1),0])}let u=n.em;n.em=l.em||0,o=Je(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,f,0],[-s/2,f,0],o);for(let d=0;d<c;d++)n.tri([0,f,0],h[d+1],h[d],o);if(n.em=u,l.fr){let d=Je(l.fr),p=l.fw||.1;for(let x=0;x<c;x++)n.beam([h[x][0]*1.08,f+(h[x][1]-f)*1.08,0],[h[x+1][0]*1.08,f+(h[x+1][1]-f)*1.08,0],p,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,f,0],p,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,l=.62){if(e===2&&vi.Window_Wide_Round1){let f=o/1.2,h=l/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.6])}if(e===0&&vi.Window_Wide_Flat1){let f=o/1.25,h=l/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[f,h,.5])}if(e===1)return W.arch(n,i,s,r,o*.8,l*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){W.arch(n,i,s,r,o*.85,l*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let f="#3fae52",h=o*.22;n.beam([0,.08,.03],[0,l*1.05,.03],.045,f),n.beam([0,l*.8,.03],[h,l*.55,.03],.04,f),n.beam([0,l*.55,.03],[-h,l*.3,.03],.04,f),n.beam([0,l*.55,.03],[-h,l*.8,.03],.04,f),n.beam([0,l*.3,.03],[h,l*.12,.03],.04,f),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,l,.02],[-o/2,l,.02],"#54381f"),n.em=0;let c=e===2?t.trim:t.dark;for(let f of[-1,1])n.box(f*o/2,-.04,.03,.08,l+.08,.1,c);n.box(0,-.08,.04,o+.2,.09,.16,c),n.box(0,l,.04,o+.2,.09,.14,c),n.box(0,0,.03,.05,l,.05,c),n.beam([0,.05,.04],[0,l-.05,.04],.04,c),n.pop()},door(n,t,e,i,s,r,a,o=.9,l=1.35){if(e!==1&&vi.Door_1_Round){let c=o/1.12,f=l/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[c,f,.6]),n.kit("Door_1_Round",-.51*c,0,.04,0,[c,f,.6]),n.pop();return}if(e===1){W.arch(n,i,s,r+0,o,l*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let c=0;c<4;c++)n.box((c-1.5)*o/4,0,.03,o/4-.02,l,.07,t.door,{j:.15});for(let c of[-1,1])n.box(c*(o/2+.07),0,.05,.15,l+.1,.16,t.dark);n.box(0,l,.06,o+.42,.17,.2,t.dark),n.box(0,l*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,l*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,l*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),W.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let c=n.kind;n.kind=0;for(let f=0;f<5;f++){let h=f/5,u=(f+1)/5,d=h*.5,p=u*.5,x=s/2,m=e-h*r,g=e-u*r,_=(M,w,b,v,S=g,I=g)=>{n.quad([t+M,S,i+v],[t+w,I,i+v],[t+w,m,i+v],[t+M,m,i+v],b,[p,p,d,d]),n.quad([t+w,I,i-v-.01],[t+M,S,i-v-.01],[t+M,m,i-v-.01],[t+w,m,i-v-.01],b,[p,p,d,d])},y=f===4;_(-x,0,a,.01,y?g+r*.12:g,y?g-r*.1:g),_(0,x,a,.01,y?g-r*.1:g,y?g+r*.12:g),o&&(_(-x,-x+s*.12,o,.02,y?g+r*.12:g,y?g+r*.07:g),_(x-s*.12,x,o,.02,y?g+r*.07:g,y?g+r*.12:g),(f===1||f===2)&&_(-s*.16,s*.16,o,.02))}n.kind=c},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let l=4;for(let c=0;c<l;c++){let f=c/l,h=(c+1)/l,u=x=>r/2*(1-x*.85),d=f*.6,p=h*.6;for(let x of[1,-1]){let m=[f*s,-u(f),x*.008],g=[h*s,-u(h),x*.008],_=[h*s,u(h),x*.008],y=[f*s,u(f),x*.008];x>0?n.quad(m,g,_,y,a,[d,p,p,d]):n.quad(g,m,y,_,a,[p,d,d,p])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,l=Be(a,"#3a2413",.45);for(let c of[-1,1]){for(let f of[-1,1])n.box(c*o,0,f*o,.09,i+.02,.09,l);n.box(0,i-.06,c*o,i,.09,.08,l),n.box(0,0,c*o,i,.09,.08,l),n.box(c*o,i-.06,0,.08,.09,i,l)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,Be(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let l=a,c=i,f=0;for(;c>0;){for(let h=0;h<c;h++){let u=(h-(c-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(u,l,-s/2+d,0,1,Zt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(l+=a*1.75,c--,++f>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),l=Math.max(1,Math.round(o/1.1));for(let c=0;c<=l;c++){let f=c/l,h=r[0]+(a[0]-r[0])*f,u=r[1]+(a[1]-r[1])*f;(c<l||s===t.length-2)&&n.box(h,0,u,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let c of[.36,.72])n.beam([r[0],i*c,r[1]],[a[0],i*(c+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,Be(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let l=n.r()*6.28,c=Math.sqrt(n.r())*s,f=a*(.5+n.r());n.ball(t+Math.sin(l)*c,f*.25,e+Math.cos(l)*c,f,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=je.kaya,r=Be(r,"#ffffff",.05);for(let l=0;l<s;l++){let c=n.r()*4|0,f=n.r()-.5,h=.26+n.r()*.3,u=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-u);c<2?n.box(f*(t-h),d,(c?1:-1)*i/2,h,u,.09,r,{j:.2}):n.box((c===2?1:-1)*t/2,d,f*(i-h),.09,u,h,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=je.kaya;for(let l=0;l<i;l++){let c=n.r()*6.283,f=r+n.r()*(e-.2),h=t+(a-t)*(f-r)/e;n.box(Math.sin(c)*h,f,Math.cos(c)*h,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:c})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Zt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=Be(s,"#1c120a",.6);for(let[l,c]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([l,.72,c],[l,.1,c+.02],.13,s,{tp:.7}),n.box(l,0,c+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let l of[-1,1])n.box(l*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])W.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)W.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")W.crate(n,-.2,-.4,.5,.1,.6),W.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Zt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,l=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(l)*s,0,Math.cos(l)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,l,c]of[[t,e,0],[e,t,1]]){let f=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=f;h++){if(c&&(h===0||h===f))continue;let u=-o/2+h*o/f;for(let d of[-1,1])c?n.box(d*l/2,i,u,.2,.3,r,s,{j:.05}):n.box(u,i,d*l/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let l=[],c=s*(a.h||1.05);for(let f=0;f<=9;f++){let h=f/9,u=s*Math.cos(h*Zt/2)*(1+.1*Math.sin(h*Zt)*(a.on??1));l.push([f===9?0:u,c*Math.sin(h*Zt/2)+(h>.7?(h-.7)*s*.5:0)])}n.lathe(t,e,i,l,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+c+s*.12,i],[t,e+c+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+c+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let l=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let c=0;c<4;c++)n.beam([l[c][0]*o,l[c][1],l[c][2]],[l[c+1][0]*o,l[c+1][1],l[c+1][2]],.11-c*.018,a,{n:5,tp:.85,e:.01});for(let[c,f,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([l[c][0]*o,l[c][1],l[c][2]],[(l[c][0]+f)*o,l[c][1]+h,l[c][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,l="#d9c08a",c="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let p of[-1,1])n.beam([p*(s/2-.06),0,r/2],[p*(s/2-.06),a,r/2],.1,t.dark,{n:5});let f=n.kind;n.kind=4;let h=6,u=4,d=p=>a+.55*(1-p)-.22*Math.sin(p*Zt);for(let p=0;p<h;p++)for(let x=0;x<u;x++){let m=-s/2+p*s/h,g=m+s/h,_=x/u,y=(x+1)/u,M=-r/2+_*r*1.06,w=-r/2+y*r*1.06,b=p%2?l:c;n.quad([m,d(y),w],[g,d(y),w],[g,d(_),M],[m,d(_),M],b),n.quad([g,d(y)-.03,w],[m,d(y)-.03,w],[m,d(_)-.03,M],[g,d(_)-.03,M],Be(b,"#2a1c10",.5))}n.kind=f,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Zt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),l=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:l,j:.05});let c=Math.round(o/.6);n.with("kaya",()=>{for(let f=0;f<c;f++)n.box(r[0]+(a[0]-r[0])*(f+.5)/c,i-.04,r[1]+(a[1]-r[1])*(f+.5)/c,.54,.16+n.r()*.1,.58,Be(t.stone,"#7f9a58",.3*n.r()),{ry:l,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",l=n.kind;n.push(e,0,i),n.kind=4;let c=8;n.with("kumas",()=>{for(let f=0;f<c;f++){let h=f/c*6.283,u=(f+1)/c*6.283,d=(p,x,m)=>[Math.sin(p)*x,m,Math.cos(p)*x];f!==c-1&&n.quad(d(h,s*1.05,0),d(u,s*1.05,0),d(u,s*.92,r*.55),d(h,s*.92,r*.55),f%2?a:Be(a,"#c9b58a",.25)),n.quad(d(h,s*1.12,r*.52),d(u,s*1.12,r*.52),d(u,s*.3,r*.88),d(h,s*.3,r*.88),f%2?a:Be(a,"#c9b58a",.25)),n.tri(d(h,s*.3,r*.88),d(u,s*.3,r*.88),[0,r*1.15,0],Je(a)),n.quad(d(h,s*1.13,r*.42),d(u,s*1.13,r*.42),d(u,s*1.13,r*.54),d(h,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=l,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}W.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Zt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},gc=(n,t)=>{let e=[...n];return e.m=je[t],e},Qh=n=>n<2?gc([.2,.115,.062],"kkiremit"):n<3?gc([.235,.1,.062],"kkiremit"):gc([.098,.142,.205],"kkiremit"),Rx={4:3.42,6:4.62,8:5.66},ia;function xc(n,t,e,i,s,r,a,o,l,c={}){let f=n;ia&&(n={kit:(x,m,g,_,y,M)=>f.kit(x,m,g,_,y,M,ia)});let h=t/a/2,u=i/3.06,d=Math.min(h,.75),p=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let m=(x+.5)*t/a-t/2,g=o(x),_=[h,u,d];if(g==="kapi"){n.kit("Wall_"+p+"_Door_Flat",m,e,s,0,_);let y=[Math.min(h*1.15,.62),u,d];n.kit("DoorFrame_Flat_WoodDark",m,e,s,0,y),n.kit("Door_1_Flat",m-.51*y[0],e,s+.02,0,y)}else g==="pen"?(n.kit("Wall_"+p+"_Window_Wide_Flat",m,e,s,0,_),n.kit("Window_Wide_Flat1",m,e,s,0,_),c.kep&&n.kit("WindowShutters_Wide_Flat_Open",m,e,s-.1*d,0,[h*.78,u,d])):g==="kemer"?(n.kit("Wall_"+p+"_Window_Wide_Round",m,e,s,0,_),n.kit("Window_Wide_Round1",m,e,s,0,_)):g==="kemerkapi"?(n.kit("Wall_"+p+"_Door_Round",m,e,s,0,_),n.kit("DoorFrame_Round_WoodDark",m,e,s,0,_),n.kit("Door_1_Round",m-.51*h,e,s+.02,0,_)):n.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+p+"_Straight",m,e,s,0,_)}}function Ix(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),l={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],c=l.reduce((h,u)=>Math.abs(u-o*e/i)<Math.abs(h-o*e/i)?u:h),f=s/Rx[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${c}`,0,t,0,Zt/2,[i/o,f,e/c],{kkiremit:Qh(r)});for(let h of[-1,1])n.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*Zt/2,[i/o,f,.6])}function Px(n,t,e,i,s,r,a){let o=a.base??.4,l=n.r,c=a.fl||(r>2.95?2:1),f=r/c,h=Math.max(1,Math.round(i/1.45)),u=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,on("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let g of[-1,1])n.box(0,o-.1,g*(s/2+.06),i+.36,.12,.2,on("kpervaz",1.05),{j:.03}),n.box(g*(i/2+.06),o-.1,0,.2,.12,s+.36,on("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:Lx(Math.round(((a.dx||0)+i/2)/i*h-.5),h);for(let g=0;g<c;g++){let _=a.tas??(g===0&&e>2&&(c>1||r>1.9)),y=o+g*f,M=g&&!a.duz?.1:0,w=i+M*2,b=s+M*2;for(let[S,I,C,F,z]of[[w,h,b/2,0,1],[w,h,b/2,Zt,0],[b,u,w/2,Zt/2,0],[b,u,w/2,-Zt/2,2]]){let O=(I-1)/2,V=l()*9|0;n.push(0,0,0,F),xc(n,S,y,f,C,_,I,X=>g===0&&z===1&&X===d?"kapi":g===0&&z===2&&a.gd?Math.abs(X-O)<.6?"kemerkapi":"duz":a.win===0?I>2&&X===0?"L":I>2&&X===I-1?"R":"izgara":I>2&&(X===0||X===I-1)?g||I>3&&(X+V)%2?X?"R":"L":"pen":I<3?I===1||(X+V)%2?"pen":"izgara":Math.abs(X-O)%2<.6?"pen":"izgara",0,{kep:e>1&&g===c-1&&z===1}),n.pop()}let v=Math.min(1,f/2.2);for(let S of[-1,1])for(let I of[-1,1])n.kit("Corner_ExteriorWide_Wood",S*w/2,y,I*b/2,0,[.85*v,f/3,.85*v]);M&&n.with("kahsap",()=>{for(let S of[-1,1]){n.box(0,y-.1,S*b/2,w+.16,.16,.18,on("kahsap",.9),{j:.04}),n.box(S*w/2,y-.1,0,.18,.16,b+.16,on("kahsap",.9),{j:.04});let I=Math.max(2,h);for(let C=0;C<=I;C++)n.beam([(C/I-.5)*i,y-.42,S*(s/2+.02)],[(C/I-.5)*i,y-.08,S*(b/2+.04)],.1,on("kahsap",.8))}})}let p=o+r,x=c>1&&!a.duz?.2:0,m=(a.rh??s*.62)*1.12;if(!a.noroof){if(Ix(n,p,i+x,s+x,m,e,a),e>2&&!a.nofin)for(let g of[-1,1])W.finial(n,g*(i/2+.32),p+m+.02,0,g,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let g of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",g*i,p+m*.2,s*.3,-Zt/2,[s*.2,s*.2,s*.2],{kkiremit:Qh(e)})}o>.3&&d>=0&&W.steps(n,(d+.5)*i/h-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+m*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+m*.98,-s*.22).toArray()))}var Lx=(n,t)=>Math.max(0,Math.min(t-1,n));function Dx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,l=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,on("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,on("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let p of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,p*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,on("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let p=0;p<l;p++)(d+p)%2===0&&!(r.door&&d===0&&p===0)&&(n.push(0,0,0,d*Zt/2),W.win(n,t,0,0,.7+(p+.35)*(o-.6)/l,a/2*.985,0,.4,.55),n.pop());let c=a*1.24,f=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Zt/2);for(let p of[-.42,0,.42])n.beam([p*a,o-.5,a/2*.95],[p*c,o+.04,c/2],.13,on("kahsap",.8));n.pop()}n.box(0,o-.02,0,c+.1,.16,c+.1,on("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,c-.25,f,c-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Zt/2),xc(n,c,o+.12,f,c/2,0,c>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let p of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*c/2,o+.12,p*c/2,0,[.7,f/3,.7]);let h=o+.12+f,u=c/4.1;n.skel?n.croof(0,h,0,c*.8,c*.9,4,"#5a6a80",{n:4,rot:Zt/4}):n.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[u,u*.8,u],{kkiremit:Qh(e)}),n.beam([0,h+5*u,0],[0,h+5.4*u+.9,0],.07,t.dark),W.flag(n,0,h+5.4*u+.65,0,1,.5,t.ban,.4),W.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+f*.5,0).toArray(),1.1])}var dd={get kmoloz(){return gc([.3,.29,.245],"kmoloz")}};function to(n,t,e,i,s,r,a,o={}){ia=dd;let l=2*t*Math.tan(Zt/s)*1.01;for(let c=0;c<s;c++){let f=c/s*2*Zt;if(n.push(0,0,0,f),xc(n,l,e,i,t,r,1,()=>a(c),0,{}),n.pop(),o.direk!==0){let h=f+Zt/s,u=t/Math.cos(Zt/s);n.with("kahsap",()=>n.box(Math.sin(h)*u,e-.02,Math.cos(h)*u,o.dk||.22,i+.04,o.dk||.22,on("kahsap",.72),{ry:h,j:.05}))}}ia=null}function kx(n,t,e,i,s,r,a,o){let l=(i+s)/4,c=i/(2*l),f=s/(2*l),h=r*.9,u=a.base??.4,d=l>3,p=d?14:l>1.7?10:8;if(n.push(0,0,0,0,[c,1,f]),n.with("kmoloz",()=>n.cyl(0,0,0,l+.34,l+.22,u,18,on("kmoloz",.88),{cap:1,j:.04})),to(n,l*.985,u,h,p,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let m=Math.min(x,p-x);return m===(d?2:1)+(p<10,0)||m===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,u+h-.1,0,l+.2,l+.2,.2,p,on("kahsap",.8),{rot:Zt/p});for(let x=0;x<p*2;x++){let m=(x+.5)/p*Zt,g=l+.5;n.beam([Math.sin(m)*l*.9,u+h+.02,Math.cos(m)*l*.9],[Math.sin(m)*g,u+h-.12,Math.cos(m)*g],.11,on("kahsap",.75))}}),!a.noroof){let x=a.rh??l*.82;n.croof(0,u+h+.02,0,l+.72,x*1.06,Math.round(l*9),o,{r1:l*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+h-.06,0,l+.8,l+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,u+h+x-.1,0,l*.25,l*.2,.32,9,on("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,u+h+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let m of[-1,1])n.beam([m*.16,u+h*.84,x+.02],[0,u+h*.96,x+.02],.045,"#3fae52");n.em=0,u>.3&&W.steps(n,0,x+.02,1.3,2,t.stone)}}function Ux(n,t,e,i,s,r,a,o){ia=dd;let l=Math.max(a.base??.4,.4),c=(a.base??.4)+r-l,f=l+c,h=Math.max(1,Math.round(i/1.4)),u=Math.max(1,Math.round(s/1.4)),d=c>2.9?2:1,p=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,l,s+.3,on("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,l-.1,m*(s/2+.08),i+.4,.12,.2,on("kpervaz",1),{j:.03}),n.box(m*(i/2+.08),l-.1,0,.2,.12,s+.4,on("kpervaz",1),{j:.03})}),!a.open){let m=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/i*h+(h-1)/2))),g=c*(d>1?.5:1);for(let _=0;_<d;_++)for(let[y,M,w,b,v]of[[i,h,s/2,0,1],[i,h,s/2,Zt,0],[s,u,i/2,Zt/2,2],[s,u,i/2,-Zt/2,2]]){let S=(M-1)/2;n.push(0,0,0,b),xc(n,y,l+_*g,g,w,_?0:1,M,I=>!_&&v===1&&I===m?"kemerkapi":a.win===0?"duz":_?(I+v)%2?"kemer":"izgara":v===2?Math.abs(I-S)<.6?"kemer":"duz":(I-Math.max(m,0))%2?"kemer":"duz",0,{}),n.pop()}if(m>=0){let _=(m+.5)*i/h-i/2;n.em=1.5;for(let y of[-1,1])n.beam([_+y*.16,l+g*.86,s/2+.12],[_,l+g*.97,s/2+.12],.045,"#3fae52");n.em=0,l>.3&&W.steps(n,_,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let m=on("kahsap",.74);for(let g of[-1,1])for(let _ of[-1,1])n.box(g*i/2,l,_*s/2,.3,c,.3,m,{j:.05});for(let g of[-1,1]){n.box(0,f-.14,g*s/2,i+.3,.2,.24,m,{j:.04}),n.box(g*i/2,f-.14,0,.24,.2,s+.3,m,{j:.04});for(let y=1;y<h;y++)a.open||n.box(-i/2+y*i/h,l,g*(s/2+.02),.17,c,.16,m,{j:.06});let _=Math.max(3,h*2);for(let y=0;y<=_;y++)n.beam([(y/_-.5)*i,f+.08,g*s*.4],[(y/_-.5)*i,f-.12,g*(s/2+.42)],.1,m)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let m of[-1,1])n.with("ksiva",()=>n.gfill(m*(i/2-.03),f,0,s,x,on("ksiva",.98),m)),n.with("kahsap",()=>{let g=on("kahsap",.74);for(let _ of[-1,1])n.beam([m*(i/2+.02),f,_*s*.27],[m*(i/2+.02),f+x*.8,0],.14,g),n.beam([m*(i/2+.02),f+x*.36,_*s*.3],[m*(i/2+.02),f+x*.36,0],.13,g);n.box(m*(i/2+.02),f,0,.16,x,.16,g)});n.gable(0,f,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&W.antler(n,i/2+.5,f+x+.05,0,.66,Zt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,f+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,f+(a.rh??s*.5)*.3+2,-s*.16).toArray()),ia=null}function dn(n,t,e,i,s,r,a,o,l,c={}){if(n.push(s,c.y||0,r,c.ry||0),e===0&&vi.Wall_Plaster_Straight){Px(n,t,c.t??i,a,o,l,c),n.pop();return}let f=Ei(t,c.t??i),h=c.base??.4;if(e===2&&vi.Wall_Plaster_Straight){(c.long??a/o>1.18?Ux:kx)(n,t,c.t??i,a,o,l,c,f),n.pop();return}if(e===0){h&&(n.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),W.stones(n,a+.24,h,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(l/.34)),m=l/x,g=Je("#2a1a0f");if(n.box(0,h,0,a-.1,l,o-.1,g,{j:0}),!c.open)for(let M=0;M<x;M++){let w=Be(t.wood,t.wood2,n.r()),b=h+M*m;for(let v of[-1,1])n.box(0,b+.015,v*(o/2-.06),a+(M%2?.3:0),m-.03,.16,w,{j:.09}),n.box(v*(a/2-.06),b+.015,0,.16,m-.03,o+(M%2?0:.3),w,{j:.09})}for(let M of[-1,1])for(let w of[-1,1])n.box(M*a/2,h,w*o/2,.26,l+.05,.26,t.dark,{j:.1});let _=c.rh??o*.62,y=h+l;if(!c.noroof){for(let M of[-1,1]){n.gfill(M*(a/2-.02),y,0,o,_,t.wood2,M);for(let w=0;w<4;w++){let b=(w-1.5)*o/5;n.box(M*(a/2+.02),y,b,.06,Math.max(.1,_*(1-Math.abs(b)/(o/2))-.08),.07,t.dark)}n.box(M*(a/2+.02),y-.06,0,.14,.16,o,t.dark)}if(n.gable(0,y,0,a,o,_,f,{trim:i>2?t.trim:t.post,e:c.e??.4,sag:.1,ex:.5,bat:c.bat}),i>2&&!c.nofin)for(let M of[-1,1])W.finial(n,M*(a/2+.4),y+_+.1,0,M,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),n.box(0,h,0,a,l,o,x,{tp:.96,j:.03});for(let g=0;g<0;g++){let _=n.r()*4|0,y=n.r()-.5,M=.3+n.r()*.3,w=h+n.r()*(l-.3),b=1-.04*(w-h)/l;_<2?n.box(y*(a-M)*b,w,(_?1:-1)*o/2*b,M,.17,.05,x,{j:.14}):n.box((_===2?1:-1)*a/2*b,w,y*(o-M)*b,.05,.17,M,x,{j:.14})}let m=h+l;if(!c.open){let g=Math.round(a/.8);for(let _=0;_<g;_++)for(let y of[1])n.beam([(_-(g-1)/2)*.8,m-.5,y*o/2*.9],[(_-(g-1)/2)*.8,m-.5,y*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,m-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,m-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!c.noroof){n.box(0,m+.02,0,a*.96,.1,o*.96,Be(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[g,_,y,M]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(g*(a*.48-.1),m,_*(o*.48-.1),y,.32,M,x,{j:.04});i>1&&!c.nocren&&W.crenel(n,a*.96-.2,o*.96-.2,m+.3,x),n.pop()}}else if(c.long??a/o>1.18){let x=Math.max(h,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),W.stones(n,a+.2,x,o+.2,30,t.stone);let m=h+l-x;c.open||n.box(0,x,0,a-.06,m,o-.06,t.wall,{j:.02});let g=t.dark,_=x,y=x+m;for(let b of[-1,1])for(let v of[-1,1])n.box(b*a/2,_,v*o/2,.24,m,.24,g);let M=Math.max(2,Math.round(a/1.5));for(let b of[-1,1]){for(let v of[_,y-.16,_+m*.5])v!==_+m*.5&&(n.box(0,v,b*o/2,a+.12,.17,.16,g),n.box(b*a/2,v,0,.16,.17,o+.12,g));for(let v=1;v<M;v++)n.box(-a/2+v*a/M,_,b*o/2,.15,m,.13,g);for(let v of[-1,1])n.beam([v*(a/2-.1),_+.1,b*o/2],[v*(a/2-a/M+.1),y-.1,b*o/2],.12,g),n.beam([b*a/2,_+.1,v*(o/2-.1)],[b*a/2,y-.1,v*.2],.12,g)}let w=(c.rh??o*.5)*1.25;if(!c.noroof){for(let b of[-1,1]){n.gfill(b*(a/2-.03),y,0,o,w,t.wall,b);for(let v of[-1,1])n.beam([b*a/2,y,v*o*.25],[b*a/2,y+w*.75,0],.12,g);n.box(b*a/2,y,0,.14,w,.14,g),n.box(b*(a/2+.01),y-.05,0,.17,.18,o+.1,g)}n.gable(0,y,0,a,o,w,f,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!c.nofin&&W.antler(n,a/2+.45,y+w+.05,0,.62,Zt/2)}}else{let x=(a+o)/4,m=a/(2*x),g=o/(2*x);n.push(0,0,0,0,[m,1,g]);let _=l*.9;n.cyl(0,0,0,x+.12,x,h+_,16,t.stone,{j:.1}),c.open||W.rstones(n,x+.06,h+_,x*24|0,t.stone,0,x);for(let y=0;y<12;y++){let M=(y+.5)/12*6.283;n.box(Math.sin(M)*(x+.02),h*.3,Math.cos(M)*(x+.02),.2,h*.7+_,.2,t.dark,{ry:M,j:.1})}if(n.cyl(0,h+_-.06,0,x+.16,x+.16,.16,16,t.wood2),!c.noroof){let y=c.rh??x*.82;n.croof(0,h+_+.02,0,x+.62,y,Math.round(x*9),f,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+_-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,h+_+y-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),c.smoke&&n.smokes.push(n.at(0,h+_+y+.3,0).toArray())}n.pop()}let u=e===2&&(c.long??a/o>1.18),d=u?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,p=h;if(c.door!==0&&!c.open&&(W.door(n,t,e,c.dx||0,e===2&&!u?.1:p,d,0,c.dw||.9,Math.min(c.dh||1.35,l*.8)),h>.3&&e!==2&&W.steps(n,c.dx||0,d-.02,(c.dw||.9)+.5,2,t.stone)),!c.open&&c.win!==0){let x=p+l*.42,m=Math.min(.55,l*.3);if(e===2&&!u)for(let g of[-.95,.95,-1.75,1.75])W.win(n,t,e,Math.sin(g)*(a/2+.08),x,Math.cos(g)*(o/2+.08),g,m,m*1.1);else{let g=Math.floor((a-1.4)/1.5),_=c.fl||1;for(let y=0;y<_;y++)for(let M=0;M<g;M++){let w=M%2?1:-1,b=w*(1.1+(M>>1)*1.45);Math.abs(b)<a/2-.3&&W.win(n,t,e,b,p+l/_*(y+.4),d,0,m,m*1.15)}for(let y of[-1,1])for(let M=0;M<_;M++)o>2&&W.win(n,t,e,y*(a/2+.03)*(e===1?.985:1),p+l/_*(M+.4),0,y*Zt/2,m,m*1.15)}}c.chim&&(e!==2||u)&&W.chim(n,a*.28,h+l,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function as(n,t,e,i,s,r,a,o,l={}){if(n.push(s,l.y||0,r),e===0&&vi.Wall_Plaster_Straight){Dx(n,t,i,a,o,l),l.door&&W.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),W.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let c=a*.92,f=o*.2;for(let h of[-1,1])for(let u of[-1,1])n.beam([h*c,f,u*c],[h*c*.82,o,u*c*.82],.2,t.dark);for(let h=0;h<3;h++){let u=f+(o-f)*h/3,d=f+(o-f)*(h+1)/3,p=1-.18*h/3,x=1-.18*(h+1)/3;for(let[m,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let _=(y,M,w)=>m?[g*c*w,M,y*c*w]:[y*c*w,M,g*c*w];n.beam(_(-1,u,p),_(1,d,x),.1,t.wood2),n.beam(_(1,u,p),_(-1,d,x),.1,t.wood2),n.beam(_(-1,d,x),_(1,d,x),.13,t.wood)}}n.box(0,f,0,c*1.86,o-f,c*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let u of[-1,1])n.box(h*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])n.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Ei(t,i),{n:4,rot:Zt/4});for(let h=0;h<4;h++){let u=Zt/4+h*Zt/2;n.beam([Math.sin(u)*a*2.28,o+1.52,Math.cos(u)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),W.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),W.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),l.fire!==0&&W.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let c=o*(l.wall?.8:.4),f=a*1.25;n.box(0,0,0,f*2.1,.45,f*2.1,t.stone2,{j:.03}),n.box(0,.3,0,f*2,c,f*2,t.wall,{tp:.97,j:.02}),n.box(0,c+.28,0,f*2.06,.12,f*2.06,t.wall),W.crenel(n,f*1.85,f*1.85,c+.4,t.wall,.3,.22);for(let u=0;u<4;u++)W.win(n,t,e,Math.sin(u*Zt/2)*f*1,c*.62,Math.cos(u*Zt/2)*f*1,u*Zt/2,.34,.45);let h=a*.78;n.cyl(0,c+.3,0,h,h*.82,o-c,8,t.wall,{rot:Zt/8});for(let u=0;u<4;u++)W.win(n,t,e,Math.sin(u*Zt/2)*h*.86,o*.74,Math.cos(u*Zt/2)*h*.86,u*Zt/2,.3,.42);n.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:Zt/8});for(let u=0;u<16;u++){let d=u/16*6.283;n.cyl(Math.sin(d)*h*1.22,o+.38,Math.cos(d)*h*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:Zt/8,bot:1});for(let u=0;u<8;u++){let d=u/8*6.283;n.cyl(Math.sin(d)*h*.8,o+.7,Math.cos(d)*h*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),W.dome(n,0,o+2.02,0,h*.97,l.gold?t.gold:t.trim,{n:14}),l.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let c=o*.52,f=t.dark;if(vi.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,on("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,c-.02,0,a*1.12,a*1.02,.16,12,on("kmoloz",.9),{cap:1,j:.04})});let u=Math.max(1,Math.round((c-.3)/1.5));for(let d=0;d<u;d++)to(n,a*1.02,.3+d*(c-.3)/u,(c-.3)/u,8,1,p=>p===0&&!d&&l.door?"kemerkapi":(p+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,c,10,t.stone,{j:.05,cap:1}),W.rstones(n,a*1.1,c,60,t.stone,0,a*.96);for(let u=0;u<4;u++){let d=Zt/4+u*Zt/2,p=Math.sin(d),x=Math.cos(d);n.beam([p*a*1.75,-.1,x*a*1.75],[p*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([p*a*1.32,o*.43,x*a*1.32],[p*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let m=d+Zt/2;n.beam([p*a*1.34,o*.5,x*a*1.34],[Math.sin(m)*a*1.38,o*.92,Math.cos(m)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(m)*a*1.34,o*.5,Math.cos(m)*a*1.34],[p*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;n.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let u of[-1,1]){n.box(0,o+.14,u*h*1.1,h*2.3,.5,.1,t.wood),n.box(u*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),n.box(0,o+.62,u*h*1.1,h*2.4,.1,.16,f),n.box(u*h*1.1,o+.62,0,.16,.1,h*2.4,f);for(let d of[-1,1])n.box(u*h,o,d*h,.16,1.75,.16,f)}l.fire!==0&&W.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,h*1.95,h*1.35,4,Ei(t,i),{n:4,rot:Zt/4}),i>1&&W.antler(n,0,o+1.65+h*1.35,0,.85)}l.door&&!(e===2&&vi.Wall_Plaster_Straight)&&W.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var Nx={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(dn(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Zt/2),dn(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),W.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,on("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,on("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Zt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])W.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Zt/2),dn(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])as(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(h,u,d,p,x)=>{for(let m=0;m<p;m++){let g=(m-(p-1)/2)*x;n.push(h,.5,u,d),W.arch(n,g,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let _ of[-1,1])n.cyl(g+_*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},l=(h,u,d,p)=>{n.push(h,d,u,0,p),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)W.arch(n,Math.sin(x*Zt/2)*.5,.15,Math.cos(x*Zt/2)*.5,.3,.6,x*Zt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),W.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,u,d,p]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(h,2.86,u,d,.22,p,t.wall);let c=i>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,c-(i>2?0:1),1.15),o(h*r/2,0,h*Zt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),W.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),W.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),W.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let f=4.4;n.cyl(0,f,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)W.arch(n,Math.sin(h*.6283)*1.98,f+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(W.dome(n,0,f+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let h of[-1,1])l(h*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let h of[-1,1])l(h*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),W.dome(n,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let h of[-1,1])for(let u of[-2,1.6])l(h*2.1,u,4.38,.85);if(i>4)for(let h of[-1,1])as(n,t,1,i,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])W.palmPot(n,h*2,a/2+1.1),W.palmPot(n,h*4.2,a/2+.8)}else{dn(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Zt/2,4.1,0],[-Zt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Zt/2),n.gable(0,2,0,2.6,2.7,1.5,Ei(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let l of[-1,1])n.beam([l*1.1,0,1.2],[l*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([l*1.1,1.3,1.2],[l*.4,2.05,1.2],.13,t.dark);n.em=1.4,W.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,W.steps(n,0,1.2,2,3,t.stone),i>1&&W.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,W.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)W.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])as(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])W.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&W.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&W.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){dn(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),as(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Zt/2),dn(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){dn(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),W.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),W.steps(n,0,2.8,2.2,3,t.stone),W.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),W.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else dn(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),as(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&dn(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])W.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])W.lamp(n,t,r*3.4,3.2,r<0?0:Zt)},tower(n,t,e,i){as(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),W.barrel(n,1.7,.8),W.crate(n,-1.7,.7,.6,.3),i>2&&W.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),dn(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),W.push,n.push(2.7,0,-.4),W.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&vi.Wall_Plaster_Straight?(to(n,1.24,0,r/2,8,1,l=>l%4===1?"kemer":"duz",{direk:0}),to(n,1.2,r/2,r/2,8,0,l=>l%2?"kemer":"izgara",{dk:.16})):W.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let l=0;l<4;l++)W.win(n,t,e,2.7+Math.sin(l*Zt/2+.3)*1.2,r*.62,-.4+Math.cos(l*Zt/2+.3)*1.2,l*Zt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(l,c,f,h)=>{a.push(0,0,0,0,1,c,f);for(let u=0;u<18;u++){let d=u/18*6.283,p=(u+1)/18*6.283;a.beam([Math.sin(d)*l,0,Math.cos(d)*l],[Math.sin(p)*l,0,Math.cos(p)*l],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Zt/2,0,"#c9912f"),o(.82,.5,Zt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let l of[-1,1])n.box(-2.2+l*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),W.lamp(n,t,1.4,2.9,0),i>2&&W.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),dn(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Ei(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),l=Math.sin(o)*3.2,c=Math.cos(o)*2.6+.5;n.beam([l,0,c],[l,3.4,c],.09,t.dark,{n:5}),n.ball(l,3.45,c,.1,t.trim,{d:0}),W.flag(n,l,3,c,1.15,.75,r[a%6],.25)}W.lamp(n,t,-1.6,3,Zt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),dn(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),l=2.75;n.push(Math.sin(o)*l,0,Math.cos(o)*l*.8-.2,o+(Math.abs(o)>1.2,0));let c=r[a%5];for(let u of[-1,1])for(let d of[-1,1])n.box(u*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let f=n.kind;n.kind=4;for(let u=0;u<6;u++){let d=-.95+u*.3167,p=d+.3167;n.quad([d,1.42,.95],[p,1.42,.95],[p,2.05,-.6],[d,2.05,-.6],c[u%2]),n.quad([p,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[p,2.01,-.6],Be(c[u%2],"#000",.4)),n.quad([d,1.2,.97],[p,1.2,.97],[p,1.42,.95],[d,1.42,.95],c[u%2])}n.kind=f;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)n.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,h,{d:0,j:.2});n.pop()}W.crate(n,-1,1.1,.55,.4),W.barrel(n,.9,1.2,.9),W.sack(n,.2,1.6,.36),W.sack(n,-.25,1.3,.32),i>1&&W.cart(n,.1,3.2,.7,"#c07a35"),W.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),dn(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),W.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),W.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),W.awning(n,t,3.1,-1,1.7,1.9,1.7,Zt/2,"#b9804f","#cf9a68");for(let[a,o,l]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])W.pot(n,a,o,l,l>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),W.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),W.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(W.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Ei(t,i)),n.pop(),e===0)W.shield(n,3.3,1.2,.5),W.shield(n,3.6,.4,.8,"#a8432f");else{W.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),W.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Zt,1]),W.barrel(n,2.7,2,.95),e!==1&&W.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&W.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),dn(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&dn(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,l=o*(1.7+(a>>1)%3*.72),c=2.35+a%3*.28;a%3?W.crate(n,l,c,.62,n.r()):W.barrel(n,l,c),a>5&&W.crate(n,l-o*.1,c,.5,n.r(),.62)}W.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(W.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),W.pot(n,-2.9,2.2,1.1)),i>1&&W.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,l]=s===1?[0,0]:r[a],c=a?.95:1.25+i*.05,f=a?1.9:2.5+i*.16;n.push(o,0,l);for(let h=0;h<6;h++){let u=h/6*6.283;n.beam([Math.sin(u)*c*.8,0,Math.cos(u)*c*.8],[Math.sin(u)*c*.8,.6,Math.cos(u)*c*.8],.2,t.dark)}if(n.cyl(0,.55,0,c+.15,c+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let u=h/14*6.283;n.box(Math.sin(u)*c,.69,Math.cos(u)*c,c*.46,f,.14,t.wood2,{ry:u,j:.16})}n.cyl(0,.69,0,c,c,f,12,t.dark);for(let h of[.3,.72])n.cyl(0,.69+f*h,0,c+.11,c+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,c,c*(e===1?.9:1),f,14,e===1?t.wall:t.stone,{j:.05}),e===2&&vi.Wall_Plaster_Straight?to(n,c*1.02,.69,f,8,1,()=>"duz",{dk:.16}):e===2?W.rstones(n,c+.02,f,34,t.stone,.69):n.cyl(0,.69+f*.7,0,c*.96,c*.95,.16,14,t.trim);e===1?W.dome(n,0,.69+f,0,c*.95,t.wall,{n:14}):n.croof(0,.66+f,0,c+.5,c*1.15,16,Ei(t,i),{bell:1,kind:e===2?3:1}),W.door(n,t,e,0,.75,c+.08,0,.6,.95),n.beam([-.22,.72,c+.1],[-.22,0,c+.95],.07,t.wood),n.beam([.22,.72,c+.1],[.22,0,c+.95],.07,t.wood);for(let h=1;h<5;h++){let u=h/5;n.beam([-.22,.72*(1-u),c+.1+.85*u],[.22,.72*(1-u),c+.1+.85*u],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)W.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&W.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,l=1.5+i*.12,c=(h,u,d,p)=>{n.push(h,0,u,p),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,l,.62,t.wall,{j:.02}),n.box(0,.4+l,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let m=0;m<x;m++)n.box(-d/2+(m+.5)*d/x,.62+l,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},f=(h,u,d,p)=>{n.push(h,0,u),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,p,d*2,t.wall,{tp:.97,j:.02}),n.box(0,p+.4,0,d*2+.12,.14,d*2+.12,t.wall),W.crenel(n,d*1.9,d*1.9,p+.5,t.wall,.32,.24);for(let x=0;x<4;x++)W.win(n,t,1,Math.sin(x*Zt/2)*d*.99,p*.62,Math.cos(x*Zt/2)*d*.99,x*Zt/2,.38,.5);n.pop()};c(0,a,2*r,Zt),c(-r,(a+o)/2,o-a,-Zt/2),c(r,(a+o)/2,o-a,Zt/2);for(let h of[-1,1])c(h*(r/2+.65),o,r-1.3,0);f(-1.6,-3,1.5,i>2?4.3:3);for(let h of[-1,1])f(h*r,o,.85,l+.8),f(h*r,a,i>1?1:.8,l+1.1);n.box(0,0,o,2.7,l+1.4,1,t.wall,{j:.02}),W.arch(n,0,0,o+.52,1.35,l+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,l+1.35,o,2.85,.13,1.15,t.wall),W.crenel(n,2.6,.9,l+1.45,t.wall),W.tent(n,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])W.cloth(n,h*1.75,l+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");W.dummy(n,-2.6,1.2,.3),W.target(n,3.4,1.7,-.6),W.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),W.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let l of[-1,1]){n.vfill(l*r/2,.55,0,a,o,t.wood2,l);for(let c of[-1,0,1])n.box(l*(r/2+.03),.55,c,.1,o*(c?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Zt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let l of[-1,1])n.box(l*.8,0,.7,.2,2,.2,t.dark);W.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),W.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Zt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let l of[-2,2.3])W.win(n,t,2,l,1.05,a/2+.02,0,.5,.6);n.pop(),W.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),W.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),W.target(n,3.5,.1,-.55),W.target(n,3.6,1.3,-.7),i>1&&W.target(n,3.5,2.5,-.9),W.dummy(n,-2.6,2.4,.3),W.rack(n,t,-.9,1.3,.1),W.banner(n,t,-1.2,4.7,2.9,.9),i>1&&W.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&as(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),dn(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Zt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Zt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&as(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])W.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),W.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),W.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),W.dummy(n,-2.9,1.7,.3),W.dummy(n,-1.7,2.6,-.2),W.target(n,3.2,1,-.5),i>1&&W.target(n,2,.9,-.2),W.rack(n,t,.3,.9,0),i>2&&W.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),W.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])W.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let l=-r/2+o*1.35;n.box(l,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(l,0,.95,.2,2.05,.2,t.dark),n.box(l,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let l=-r/2+(o+.5)*1.35;n.box(l,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&W.horse(n,l,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(l,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Ei(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),W.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),W.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&W.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&W.hay(n,3,.6,.95),W.bale(n,-3.1,.5,.4),W.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Ei(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);W.wheel(n,-.4,.95,-.5,.3),W.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])W.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),W.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Zt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])W.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,W.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),W.push,n.push(0,0,1.2),W.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),W.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),W.barrel(n,1.7,1.4,.8),W.lamp(n,t,-1.6,1.7,Zt,1.6),i>2&&W.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?dn(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(dn(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),W.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):dn(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?W.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Ei(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,l=Math.sqrt(n.r())*(.7+i*.06),c=Math.max(.02,(.42+i*.05)*(1-l/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*l,c,2.5+Math.cos(o)*l,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])W.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Be(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Zt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Zt+(r-(s-1)/2)*.52;W.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,l=Math.cos(a)*3.6;n.push(o,0,l,a+Zt);let c=n.kind;n.kind=4;let f=r%2?"#e8dcc0":t.ban,h=.95,u=1.15,d=1.5;for(let p of[-1,1]){let x=[p*h,0,u],m=[p*h,0,-u],g=[0,d,-u],_=[0,d,u];n.quad(x,m,g,_,n.j(f,.03)),n.quad(_,g,m,x,n.j(f,.03))}n.tri([h,0,-u],[0,d,-u],[-h,0,-u],Be(f,"#000",.2)),n.tri([-h,0,u],[-.18,0,u],[0,d,u],Je(f)),n.tri([.18,0,u],[h,0,u],[0,d,u],Je(f)),n.tri([-.18,0,u-.02],[.18,0,u-.02],[0,d,u-.02],Je("#2a1c12")),n.kind=c,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),dn(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let l=o/12*6.283,c=(o+1)/12*6.283,f=1.55;r.beam([a,Math.sin(l)*f,Math.cos(l)*f],[a,Math.sin(c)*f,Math.cos(c)*f],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(l)*f,Math.cos(l)*f],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),W.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&W.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Zt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),dn(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Zt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),W.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&W.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Zt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();W.lamp(n,t,-5.6,1.1,Zt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),W.rstones(n,1.55,.8,30,"#ab6a50"),W.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,l,c)=>{n.push(a,0,o,c);for(let f=0;f<l;f++)for(let h=0;h<4;h++)for(let u=0;u<2;u++)n.box((h-1.5)*.34,f*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Ei(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),W.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),dn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,l]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,l,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Zt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),dn(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let l=0;l<6;l++){let c=-3+l*1.2,f=-2.7+o*1.05;n.box(c+(n.r()-.5)*.2,-.2,f,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,W.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Be(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,Be(s,"#fff",.2)),W.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Zt,1],[.9,1.8,2.6,1]),i>2&&W.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){$h(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){$h(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){$h(n,t,e,i,4.4,3.2,2)}};W.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function $h(n,t,e,i,s,r,a){let o=s,l=r,c=e===1?"#a87a44":"#6b4a2b",f=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,l*2-.6,c,{j:.02});let h=9,u=.55+i*.09;for(let p=0;p<h;p++){let x=-l+.95+p*(l*2-1.3)/(h-1);n.box(0,.04,x,o*1.94,.1,.36,c,{tz:.5,tp:.99,j:.08});let m=Math.round(o*2/.26*u);for(let g=0;g<m;g++){let _=-o+.25+(g+n.r()*.7)*(o*2-.5)/m;if(a===0&&_<-o+3&&x<-l+3||a===1&&_>-1.7&&_<3.6&&x<-l+3.2)continue;let y=(.55+i*.06)*(.8+n.r()*.4),M=n.r()*3,w=Math.cos(M)*.13,b=Math.sin(M)*.13,v=Be(f[0],f[1],n.r()),S=Be(v,c,.5);for(let[I,C]of[[w,b],[-b,w]]){let F=[_-I,.1,x-C],z=[_+I,.1,x+C],O=[_+I*1.25,.1+y,x+C*1.25],V=[_-I*1.25,.1+y,x-C*1.25],X=[0,1,.25],ht=n.ao,k=n.kind;n.ao=0,n.kind=2,n.tri(F,z,O,[S,S,v],X,X,X,[0,0,.28]),n.tri(F,O,V,[S,v,v],X,X,X,[0,.28,.28]),n.tri(z,F,V,[S,S,v],X,X,X,[0,0,.28]),n.tri(z,V,O,[S,v,v],X,X,X,[0,.28,.28]),n.ao=ht,n.kind=k}}}if(W.fence(n,[[-o-.3,-l+.2],[-o-.3,l+.3],[-.9,l+.3]],t.wood2,.65),W.fence(n,[[.9,l+.3],[o+.3,l+.3],[o+.3,-l+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-l+1.1,.2,.62+i*.03),dn(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),W.hay(n,o-.8,-l+.5,1);else if(a===1){let p=2.7+i*.3;n.push(0,0,-l+1.2),e===0?n.cyl(0,0,0,1.25,.85,p,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,p,12,t.wall,{j:.04}),e===2&&W.rstones(n,1.28,p,40,t.stone,0,.9)),W.door(n,t,e,0,0,1.22,0,.7,1.15),W.win(n,t,e,0,p*.6,1.05,0,.36,.45),e===1?W.dome(n,0,p,0,.95,t.trim,{n:12}):n.croof(0,p-.05,0,1.2,1.2,12,Ei(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,p*.97,1.35],[0,0,1],.7);for(let m=0;m<4;m++){x.push(0,0,0,0,1,0,m*Zt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let _=0;_<6;_++)x.box(.24,.55+_*.3,.02,.5,.05,.04,t.wood);let g=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=g,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,p*.97,.6],[0,p*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let m=0;m<12;m++){let g=m/12*6.283;n.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let m of[.5,1.5])n.cyl(0,m,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),W.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let m=0;m<4;m++){let g=m*1.571+.8;n.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let p=0;p<2+(i>>1);p++)W.hay(n,o-.9-p*1.3,-l+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,l-.4,2.6,1]),i>1&&W.sack(n,1.5,l+.9,.36)}function Fx(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),W.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),W.crate(n,e*.4,-.2,.45,.3)}function Ms(n,t,e,i,s){let r=ii[t],a=new Cn(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(c,f,h)=>{let u=new Cn(5);return u.ao=0,a.subs.push({g:u,p:a.at(...c),ax:f,sp:h,m:a.m.clone()}),u};let o=mr(e),l=md(n);return a.t=o,l&&(zx(a,r,t,n,i),a.push(0,l,0)),!o&&n[0]!=="f"?(Fx(a,r,i*.62),a.workers=[]):(a.skel=!!s,Nx[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],W.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(c=>c[3]=l),a}var pd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},Ox=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],md=n=>n==="main"?.34:pd[n]?.2:0;function zx(n,t,e,i,s){let r=Ox[e][pd[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=md(i),o=i==="main"?7.3:s*.94,l=4,c=n.ao,f=on(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let u=0;u<l;u++)for(let d=0;d<l;d++){let p=-o+u*2*o/l,x=p+2*o/l,m=-o+d*2*o/l,g=m+2*o/l,_=Math.max(1,Math.round(2*o/4.6)),y=u/l*_,M=(u+1)/l*_,w=(1-d/l)*_,b=(1-(d+1)/l)*_;n.quad([p,a,g],[x,a,g],[x,a,m],[p,a,m],f,0,[[y,b],[M,b],[M,w],[y,w]])}n.kind=0;for(let[u,d,p]of[[0,o,0],[o,0,Zt/2],[0,-o,Zt],[-o,0,-Zt/2]]){n.push(u,0,d,p);let x=Math.round(2*o/1.05);for(let m=0;m<x;m++){let g=2*o/x;n.with(e===1?r==="z1a"&&m%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(m+.5)*g,-.1,-.04,g-.04,a+.08+n.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[u,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let p=0;p<4;p++){let x=p*1.571+.4;n.box(u*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let u=0;u<3;u++)n.box(0,0,o+.55-u*.25,1.7,.08+u*.07,.28,t.stone);else W.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let u=0;u<9;u++){let d=u*.7+.3,p=o*(1+n.r()*.15);n.ball(Math.sin(d)*p,.1,Math.cos(d)*p,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=c}function gd(n,t,e,i){let s=ii[n],r=new Cn(77+n),a=mr(t),o=e.n,l=i;r.workers=[],r.subs=[];let c=x=>e.at(x),f=120,h=e.gate,u=[];for(let x=0;x<=f;x++){let m=h+e.gap+(6.28318-2*e.gap)*x/f,g=c(m);u.push([g[0],l(g[0],g[1]),g[1],m])}let d=[.9,2.1,2.5,3,3.4,3.8][a],p=a<3&&n!==1||!a;for(let x=0;x<f;x++){let m=u[x],g=u[x+1],_=g[0]-m[0],y=g[2]-m[2],M=Math.hypot(_,y),w=Math.atan2(-y,_),b=Math.min(m[1],g[1])-.3;if(r.push((m[0]+g[0])/2,b,(m[2]+g[2])/2,w),a)if(p){let v=Math.round(M/.42);for(let S=0;S<v;S++){let I=-M/2+(S+.5)*M/v,C=d+.3+r.r()*.25;r.cyl(I,0,0,.23,.2,C,6,r.j(s.wood,.16)),r.cyl(I,C,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,M,.14,.1,s.dark),r.box(0,d*.85,-.2,M,.14,.1,s.dark),r.box(0,d*.45,.22,M,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,M+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,S=2.1;r.box(0,0,0,M+.12,d+.3,S,v,{j:.05,tz:.86,tp:1});for(let C=0;C<(n===1?5:11);C++){let F=(r.r()-.5)*(M-.3),z=.2+r.r()*(d-.3);for(let O of[1,-1])r.r()<.7&&r.box(F,z,O*S/2*(1-.14*z/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,M+.1,.16,S*.96,s.trim),r.box(0,d+.28,0,M+.1,.12,S*.95,n===1?s.stone:s.stone2);let I=Math.max(1,Math.round(M/.8));for(let C=0;C<I;C++){let F=-M/2+(C+.5)*M/I;n===0?(r.cyl(F-.2,d+.3,S*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(F-.2,d+1.15,S*.38,.13,0,.25,5,s.wood2),r.cyl(F+.18,d+.3,S*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(F+.18,d+1.05,S*.38,.13,0,.25,5,s.wood2)):n===1?r.box(F,d+.36,S*.38,.44,.5,.26,v,{tp:.7}):r.box(F,d+.36,S*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-S*.4,M,.3,.1,n===1?v:s.wood,{})}else if(r.box(-M/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,M,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let m of x){let g=m/8*6.28318,_=c(g),y=l(_[0],_[1])-.3;if(r.push(_[0],y,_[1],0),p)as(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),W.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let M=0;M<8;M++){let w=M/8*6.283;r.box(Math.sin(w)*1.35,d+1.4,Math.cos(w)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),W.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else as(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=c(h),m=l(x[0],x[1])-.3,g=2.2;r.push(x[0],m,x[1]);let _=p?s.wood:n===1?s.wall:s.stone,y=d+1.6;for(let M of[-1,1]){if(r.push(M*(g+.5),0,0),n===2&&!p)r.cyl(0,0,0,1.45,1.25,y,14,_,{j:.08}),W.rstones(r,1.42,y,60,_,0,1.25),r.cyl(0,y,0,1.5,1.5,.25,14,s.wood2,{cap:1}),W.brazier(r,0,0,.5,1.5,y+.2);else{if(r.box(0,0,0,2.2,y,2.3,_,{j:.04,tp:.94}),p)for(let w=0;w<6;w++)for(let b of[-1.12,1.12])r.box(-.95+w*.38,0,b,.3,y,.14,s.wood2,{j:.14});else W.stones(r,2.2,y,2.3,n===1?26:60,_);if(n===1&&!p)r.box(0,y-.7,0,2.24,.2,2.34,s.trim),W.crenel(r,2,2.1,y,_),W.dome(r,0,y,0,.72,s.gold,{n:14});else{r.box(0,y,0,2.5,.16,2.6,s.wood2);for(let w of[-1,1])for(let b of[-1,1])r.box(w*1.05,y,b*1.1,.16,1.2,.16,s.dark);for(let w of[-1.2,1.2])r.box(0,y+.1,w,2.4,.5,.1,s.wood);r.croof(0,y+1.2,0,1.95,1.5,16,p?s.low:s.roof,{bell:1,kind:1})}}W.cloth(r,0,y-.5,1.32,1,2,s.ban,s.trim),r.pop(),W.brazier(r,M*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,g*2-.8,y-2.9,1.5,_,{bot:1,j:.03}),n===0||p?r.gable(0,y-.3,0,g*2-1,2,1.1,p?s.low:s.roof,{trim:s.trim,e:.25}):W.crenel(r,g*2-1,1.4,y-.3,_);for(let M of[-1,1]){r.push(M*(g-.75),.3,-.7,M*-1.25);for(let w=0;w<4;w++)r.box(-M*(.2+w*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let M=0;M<6;M++)r.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var Bx=["#e8b48a","#c98c5c","#dfa87c"],tu=class extends Cn{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let l=this.fxv||0;super.tri(t,e,i,s,r,a,o,[l,l,l])}};function Gx(n,t){let e=new tu(3+t),i=ii[t],s=i.ban,r=Bx[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=je.duz;let l=(p,x)=>{for(let[m,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(m*.11,.1,0,.15,.44,.17,p,{j:0}),e.box(m*.11,0,.03,.17,.13,.27,x,{j:0})})},c=(p,x,m)=>{for(let[g,_,y]of[[-1,3,x],[1,4,m]])e.part(_,()=>{e.box(g*.3,.62,0,.13,.38,.15,p,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),y&&y(g*.3)})},f=(p=1.3)=>{e.ball(0,p,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,p-.03,.19,.05,.06,.05,Be(r,"#a05a30",.3),{j:0})},h=(p,x=o)=>{e.box(0,.5,0,.42,.56,.28,p,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},u=(p=1.36)=>{if(t===0)e.cyl(0,p,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,p-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,p-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,p-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,p+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,p,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,p+.06,0],[x*.36,p+.16,0],.08,"#efe6cf"),e.beam([x*.36,p+.16,0],[x*.38,p+.34,0],.06,"#efe6cf",{tp:.3})}},d=p=>{e.push(p-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")l("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),c(s,d,p=>{e.beam([p,.56,.05],[p,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(p,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),f(),u(),e.box(0,.62,-.19,.4,.5,.04,Be(s,"#000",.2),{j:0});else if(n==="spr")l("#6d5a45",o),h(Be(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),c(s,d,p=>{e.beam([p,.1,.12],[p,1.95,.12],.05,"#8a5c34"),e.box(p,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(p,1.7,.12,.02,.2,.02,s,{j:0})}),f(),u();else if(n==="arc"){l("#7d6a4c","#5b3f28"),h(Be(s,"#6b7a3a",.35),"#7a5230"),c("#a98a5c",p=>{for(let m=0;m<6;m++){let g=(m/6-.5)*2.4,_=((m+1)/6-.5)*2.4;e.beam([p,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[p,.62+Math.sin(_)*.55,.1+Math.cos(_)*.24],.05,"#7a4a24")}e.beam([p,.11,.18],[p,1.13,.18],.015,"#efe6cf")}),f(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let p=0;p<3;p++)e.beam([-.1+p*.04,1.1,-.22],[-.16+p*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let p=["#8a5a34","#c9b190","#5a3a26"][t],x=Be(p,"#1c120a",.55);for(let[m,g,_]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(_,()=>{e.beam([m,.78,g],[m,.1,g],.15,p,{tp:.7}),e.box(m,0,g+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,p,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,p,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,p,{d:.27,tp:.7});for(let m of[-1,1])e.box(m*.07,1.78,.92,.05,.14,.05,p,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let m of[-1,1])e.box(m*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),f(),u(),e.pop()}else if(n==="sheep"){for(let[p,x,m]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(m,()=>e.box(p,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let p=+n[1];e.kind=9,p===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,l("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),p===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,c("#ffffff",0,p===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,f(),p===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function Vx(n,t,e,i,s){let r=new Vn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new Gn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Xa),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var xd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},vd={},Hx=n=>vd[n]||(vd[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new jt(n)));function _d(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:l}){let c=li(5+t),f=[],h=new Fe,u=new hn,d=new tt(0,1,0),p=new tt,x=new tt,m={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let k in g){let at=Gx(k,t);k[0],m[k]=Vx(n,at,e,g[k]),m[k].list=[]}let _=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],y=new jt,M=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],w=k=>{let at=[],P=0;for(let D=0;D<k.length;D++){let ot=k[D],Mt=k[(D+1)%k.length],Ut=Math.hypot(Mt[0]-ot[0],Mt[1]-ot[1]);at.push([ot,Mt,Ut,P]),P+=Ut}return{o:at,s:P}},b=M.map(w),v=(k,at)=>{at=(at%k.s+k.s)%k.s;for(let[P,D,ot,Mt]of k.o)if(at<=Mt+ot){let Ut=(at-Mt)/ot;return[P[0]+(D[0]-P[0])*Ut,P[1]+(D[1]-P[1])*Ut,Math.atan2(D[0]-P[0],D[1]-P[1])]}return[k.o[0][0][0],k.o[0][0][1],0]},S=(k,at)=>(m[k].list.push(at),f.push(at),at.k=k,at.ph=c()*6.28,at.s=at.s||1,at),I=1.12;for(let k=0;k<34;k++){let at=b[k%b.length];S(["v0","v1","v0"][k%3],{lp:at,d:c()*at.s,v:(.9+c()*.5)*(c()<.5?1:-1),off:(c()-.5)*1.1,s:I*(.94+c()*.1),c:_[k%5]})}for(let k=0;k<16;k++){let at=k>>1,P=k%2?.62:-.62;S(k<4?"cav":k<10?"inf":"spr",{lp:b[0],d:-(at*(k<4?2.3:1.35))-(k>=4?1.9:0)+20,v:1.55,off:P,s:k<4?1.2:1.25,sync:1})}for(let k=0;k<20;k++)S(k<12?"inf":"arc",{x:-20+k%4*1.35-(k<12,0),z:28.4+(k>>2)*1.25,ry:0,drill:k<12?1:0,s:1.22,sync:1});for(let k=0;k<9;k++)S("cav",{x:-31.4+k%3*1.9,z:28.6+(k/3|0)*2.5,ry:0,s:1.15});for(let k=0;k<12;k++)S("spr",{x:15.6+k%4*1.35,z:28.6+(k>>2)*1.35,ry:0,s:1.22,sync:1});for(let k=0;k<18;k++){let at=(k+.5)/18*6.283,P=a.at(at);Math.abs(P[0])<6&&P[1]>30||S(k%3?"spr":"arc",{wall:at,v:.0022*(k%2?1:-1),s:1.15})}for(let k of[-1,1])S("spr",{x:k*2.1,z:40.4,ry:0,s:1.25}),S("inf",{x:k*3.3,z:7.9,ry:0,s:1.25});for(let k=0;k<8;k++)S("sheep",{x:24.5+c()*8.5,z:26.5+c()*7.5,ry:c()*6,s:1,gr:1});let C=0,F=[],z=300,O=new Float32Array(z*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new Gn(O,4));let V=new Ue(i,s);V.frustumCulled=!1,V.renderOrder=2,n.add(V);let X=0;return{workers(k){m.v2.list=m.v2.list.filter(at=>!at.wk),f.splice(0,f.length,...f.filter(at=>!at.wk)),k.forEach(([at,P,D,ot],Mt)=>S("v2",{x:at,z:P,ry:D,y:ot,wk:1,s:I,c:_[Mt%5]}))},wallH(k){X=k},tick(k,at){let P=0;for(let D in m){let ot=m[D],Mt=ot.list,Ut=xd[D]&&l?l(xd[D]):null;if(ot.m.count=Ut?0:Mt.length,Ut&&Ut.bas(),Mt.forEach((H,Nt)=>{let At=H.x,Qt=H.z,nt=H.ry||0,G=H.y||0,wt=0,j=0,Z=0;if(H.lp){H.d+=H.v*at;let Pt=v(H.lp,H.d),Gt=H.v<0?Math.PI:0;H.a==null&&(H.a=Pt[2]+Gt);let ne=Pt[2]+Gt-H.a;ne=Math.atan2(Math.sin(ne),Math.cos(ne)),H.a+=ne*Math.min(1,at*5),nt=H.a,At=Pt[0]+Math.cos(Pt[2])*H.off,Qt=Pt[1]-Math.sin(Pt[2])*H.off,wt=.55,Z=Math.abs(H.v)*(D==="cav"?4.6:5.6)}else if(H.wall!=null){H.wall+=H.v*at;let Pt=a.at(H.wall),Gt=a.at(H.wall+.002*Math.sign(H.v));Math.abs(Pt[0])<6&&Pt[1]>30&&(H.v=-H.v),At=Pt[0],Qt=Pt[1],nt=Math.atan2(Gt[0]-Pt[0],Gt[1]-Pt[1]),G=X,wt=.4,Z=5}else H.wk?j=1:H.drill?j=.7:H.gr&&(wt=0);if(G+=H.wk||H.drill||H.lp?0:Math.abs(Math.sin(k*1.6+H.ph))*.02,Ut){let Pt=H.ph*.4,Gt=H.wk?0:H.drill||D==="arc"&&!H.lp&&H.wall==null?(k+(H.drill?0:(Nt>>2)*.35))%2.5:9;Ut.ekle(At,(H.y||0)+(H.wall!=null?X:0)+.04,Qt,nt,H.s*.86,H.wk?"sal":H.lp||H.wall!=null?"yur":Gt<1.35?"sal":H.drill?"haz":"dur",H.lp||H.wall!=null?k*Math.max(.75,Math.abs(H.v)*.62)+(H.sync?0:Pt):H.wk?k+H.ph:Gt<1.35?Gt:k+Pt,H.c?Hx(H.c):null)}else ot.m.setMatrixAt(Nt,h.compose(p.set(At,G+.04,Qt),u.setFromAxisAngle(d,nt),x.setScalar(H.s)));let xt=H.sync?0:H.ph;ot.an[Nt*4]=xt,ot.an[Nt*4+1]=Z,ot.an[Nt*4+2]=wt,ot.an[Nt*4+3]=j,H.c&&!H.cs&&ot.m.setColorAt(Nt,y.set(H.c)),P<z&&G<1&&(O[P*4+3]=G+.1,O[P*4]=At+.12,O[P*4+1]=Qt-.06,O[P*4+2]=(D==="cav"?2.1:1.05)*H.s,P++)}),Ut){Ut.son();continue}ot.m.instanceMatrix.needsUpdate=!0,ot.attr.needsUpdate=!0,ot.m.instanceColor&&(ot.m.instanceColor.needsUpdate=!0)}i.instanceCount=P,i.attributes.ip.needsUpdate=!0},dispose(){for(let k in m)n.remove(m[k].m),m[k].m.geometry.dispose(),m[k].m.dispose();n.remove(V)}}}var bs={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var Rn=null,sa=null,gr=null,ra=!0,eu=0,yd="",nu={},iu={},su={},Wx={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},zn={kur(n,t){yd=n,ra=t;let e=()=>{ra&&zn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{Rn&&(document.hidden?Rn.suspend():ra&&Rn.resume())})},uyan(){try{if(!Rn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Rn=new n,gr=Rn.createGain();let t=Rn.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,gr.gain.value=.85,gr.connect(t),t.connect(Rn.destination)}Rn.state==="suspended"&&Rn.resume(),eu||(eu=1,fetch(yd).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>Rn.decodeAudioData(n,t,e))).then(n=>{sa=n;for(let t in su)zn.dongu(t,su[t])}).catch(n=>{console.error(n),setTimeout(()=>eu=0,5e3)}))}catch(n){console.error(n)}},acik:()=>ra,ayar(n){ra=n,n&&zn.uyan(),gr&&gr.gain.setTargetAtTime(n?.85:0,Rn.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!sa||!ra||!bs[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=Rn.currentTime;if(nu[s]&&r-nu[s]<(Wx[s]||.03))return;nu[s]=r;let a=Rn.createBufferSource(),o=Rn.createGain();a.buffer=sa,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let l=o;Rn.createStereoPanner&&e&&(l=Rn.createStereoPanner(),l.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(l)),a.connect(o),l.connect(gr),a.start(0,bs[n][0],bs[n][1]+.05)},dongu(n,t){if(su[n]=t,!sa)return;let e=iu[n];if(!e){if(t<.01)return;let i=Rn.createBufferSource(),s=Rn.createGain();i.buffer=sa,i.loop=!0,i.loopStart=bs[n][0],i.loopEnd=bs[n][0]+bs[n][1],s.gain.value=0,i.connect(s),s.connect(gr),i.start(0,bs[n][0]+Math.random()*bs[n][1]),e=iu[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,Rn.currentTime,.5))},durum:()=>({ac:Rn&&Rn.state,buf:!!sa,d:Object.fromEntries(Object.entries(iu).map(([n,t])=>[n,t.v]))})};var vn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new tt(0,1,0)}};async function ws(n){if(vn.tC.value)return;let t=await new Promise((o,l)=>{let c=new Image;c.onload=()=>o(c),c.onerror=()=>l(new Error("doku y\xFCklenemedi: "+n)),c.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new Oi(r,e,e,12);a.format=Wn,a.wrapS=a.wrapT=Ki,a.minFilter=Hn,a.magFilter=An,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,vn.tC.value=a}async function os(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Xx(e)}function Xx(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(f,h)=>{let[u,d]=i.off[f];return new h(n.slice(s+u,s+u+d*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)},o=r("an",Uint16Array),l=i.nb*3,c=new ar(o,l,i.fr,Wn,xi);return c.minFilter=c.magFilter=An,c.generateMipmaps=!1,c.needsUpdate=!0,{H:i,g:a,tb:c}}var Md=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,bd="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",qx={v:n=>n.replace("#include <common>",`#include <common>
`+Md).replace("#include <beginnormal_vertex>",bd+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},Yx=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function Kx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new rn(...n.H.lo,n.H.s)},uW:{value:new ke(n.H.nb*3,n.H.fr)},uGl:{value:new jt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new xn({shadowSide:tn});a.onBeforeCompile=l=>{Object.assign(l.uniforms,r,vn),l.vertexShader=qx.v(l.vertexShader),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
`+Yx).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new Os({depthPacking:Wa,side:tn});return o.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+Md).replace("#include <begin_vertex>",bd+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var Ci=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new zi,s=t.g,r=(l,c,f)=>new en(l,c,f);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,this.a=["iA","iB","iC"].map(l=>{let c=new Gn(new Float32Array(this.max*4),4);return c.setUsage(Xa),i.setAttribute(l,c),c}),i.instanceCount=0;let{m:a,d:o}=Kx(t,e);this.mesh=new Ue(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,l,c,f,h,u=0){if(this.n>=this.max)return;let d=this.n++*4,[p,x,m]=this.a;p.array[d]=t,p.array[d+1]=e,p.array[d+2]=i,p.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=f>0?this.kare(l,c):0,x.array[d+3]=f||0,m.array[d]=h?h[0]:1,m.array[d+1]=h?h[1]:1,m.array[d+2]=h?h[2]:1,m.array[d+3]=u}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},Gi=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var bn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Ri="6c36527",no=38,eo=6,ln=(n,t,e)=>Math.max(t,Math.min(e,n)),pn=(n,t,e)=>(e=ln((e-n)/(t-n),0,1),e*e*(3-2*e)),wd=(()=>{let n=no-eo,t=Math.PI*eo/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,l,c;if(o<2*n)l=o-n,c=no;else{let f=(o-2*n)/eo;l=n+Math.sin(f)*eo,c=n+Math.cos(f)*eo}for(let f=0;f<a;f++)[l,c]=[c,-l];return[l,c]}}})(),Ii=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Pi=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Ii(e,i)*(1-a)+Ii(e+1,i)*a)*(1-o)+(Ii(e,i+1)*(1-a)+Ii(e+1,i+1)*a)*o},ls=(n,t)=>Pi(n,t)*.55+Pi(n*2.1+9,t*2.1)*.3+Pi(n*4.3,t*4.3+5)*.15,Kn=[-23.6,-14.4,5.4,8],vc=[-66,44,21,26],Ts=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},_c=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Ss=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=pn(43,62,e),r=s*((ls(n*.05+3,t*.05)-.42)*9)+pn(78,135,i)*(ls(n*.035,t*.035+8)*40-4)+(ls(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=pn(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=l=>{let c=pn(.45,-.35,l);r=r*(1-pn(1.1,.2,l))-c*2.4};return o(Ts(n,t,Kn)),o(Ts(n,t,vc)),o(_c(n,t)),r};var Sd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Td=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let l=0;l<i;l++){let c=n.naturalWidth/t;r.drawImage(n,l%t*c,Math.floor(l/t)*c,c,c,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,l*e*e*4)}let o=new Oi(a,e,e,i);return o.format=Wn,o.colorSpace=Bn,o.wrapS=o.wrapT=Ki,o.minFilter=Hn,o.magFilter=An,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},ru=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),In={tA:{value:null},tG:{value:null},mA:{value:uc.map(n=>new tt(...n))},mG:{value:Yh.map(n=>new tt(...n))},uSD:{value:new tt(0,1,0)}};async function Ed(n="",t=1){if(In.tA.value)return;let[e,i,s]=await Promise.all([ru(n+"doku.webp?v="+Ri),ru(n+"zemin.webp?v="+Ri),ru(n+"agac.webp?v="+Ri),ld(n+"kit.bin?v="+Ri),fd(n,Ri,me,t)]),r=cs.tT.value=new Yn(s);r.colorSpace=Bn,r.generateMipmaps=!0,r.minFilter=Hn,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,In.tA.value=Td(e,5,t?512:256,fr.length),In.tG.value=Td(i,2,t?1024:512,Yh.length)}var me={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},ci=(n,t,e=me.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:me.time,uN:me.night,uS:e,tA:In.tA,mA:In.mA,uSD:In.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${fr.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${je.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${je.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${je.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),au={std:ci(new xn({vertexColors:!0,shadowSide:tn}),"std"),inst:ci(new xn({vertexColors:!0}),"inst"),char:ci(new xn({vertexColors:!0}),"char")},cs={tT:{value:null},ag:{value:Kh.map(n=>new rn(...n))},uT:me.time,uN:me.night,uS:me.snow,fg:{value:new jt}},As={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},jx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},Cd=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${Kh.length}]; uniform float uT,uS; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,Jx=new Qn({uniforms:cs,side:tn,alphaToCoverage:!0,blending:Xs,blendEquation:mi,blendSrc:ts,blendDst:qs,blendSrcAlpha:qs,blendDstAlpha:ts,vertexShader:Cd.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(170.,460.,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),$x=new Qn({uniforms:cs,side:tn,vertexShader:Cd.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function js(n){let t=new zi,e=new En(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,l,c,f,h,u,d,p],x)=>{let m=jx[o],g=Ii(l,f);m&&g>.45&&(o=m[Math.floor((g-.45)/.5501*m.length)]),s.set([l,c,f,h],x*4),r.set([As[o][p?1:0],As[o][1],u,d],x*4)}),t.setAttribute("it",new Gn(s,4)),t.setAttribute("iu",new Gn(r,4)),t.instanceCount=i;let a=new Ue(t,Jx);return a.customDepthMaterial=$x,a.castShadow=!0,a.frustumCulled=!1,a}var Ad={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function Qx(n,t){let e=new Cn(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,l)=>{e.kind=5,e.mat=je.yaprak,e.ball(s,r,a,o,Be(l[0],"#1f3a18",.18),{c2:l[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Be(l[0],"#1f3a18",.1),l[1],11,.34,.9,r*.55)};if(Ad[n]){let s=Ad[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=je.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),l=.75+r*.78,c=Be("#33583a","#6b8f4f",a*.8),f=9,h=e.r();for(let u=0;u<f;u++){let d=(u+h)/f*6.283,p=(u+1+h)/f*6.283,x=(d+p)/2,m=l*.3;e.tri([Math.sin(d)*o*.84,l+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,l-.16,Math.cos(x)*o*1.08],[0,l+1.3,0],[Be(c,"#1d3a24",.35),Be(c,"#1d3a24",.3),c],0,0,0,[m,m,m+.3]),e.tri([Math.sin(x)*o*1.08,l-.16,Math.cos(x)*o*1.08],[Math.sin(p)*o*.84,l+.12,Math.cos(p)*o*.84],[0,l+1.3,0],[Be(c,"#1d3a24",.3),Be(c,"#1d3a24",.35),Be(c,"#ffffff",.05)],0,0,0,[m,m,m+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let c=0;c<a;c++){let f=s+o*c*.13,h=r+.56;e.beam([s,r,0],[f,h,0],.28-c*.018,c%2?"#a87c4c":"#94693c",{n:6}),s=f,r=h}let l=10;for(let c=0;c<l;c++){let f=c/l*6.283+t,h=c%2?.45:.15,u=Be("#4b7a35","#8fae4e",e.r()),d=[s,r,0],p=.1;for(let x=1;x<=5;x++){let m=x/5,g=m*2.1,_=r+h*Math.sin(m*2.2)*1.2-m*m*1.25,y=[s+Math.sin(f)*g,_,Math.cos(f)*g],M=x===5?.02:.34*Math.sin(m*2.4+.4),w=Math.cos(f),b=-Math.sin(f),v=1.1+m*.9;for(let S of[-1,1]){let I=d,C=y,F=[y[0]+w*M*S,y[1]-.14,y[2]+b*M*S],z=[d[0]+w*p*S,d[1]-.06,d[2]+b*p*S],O=S>0?u:Be(u,"#2a5a20",.25);e.quad(I,C,F,z,O,[v,v,v,v]),e.quad(z,F,C,I,Be(O,"#1f4a1a",.35),[v,v,v,v])}d=y,p=M}}for(let c=0;c<4;c++)e.ball(s+Math.sin(c*1.6)*.2,r-.16,Math.cos(c*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=je.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=je.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let l=(o+.5)/6,c=l*a,f=.5*Math.sin(l*2.3),h=.2*(1-l*.8),u=Math.sin(r)*c,d=Math.cos(r)*c,p=Be("#3f6a2a","#8fb04a",l);for(let x of[-1,1]){let m=[u+Math.cos(r)*h*x+Math.sin(r)*.07,f-.03,d-Math.sin(r)*h*x+Math.cos(r)*.07],g=[u-Math.sin(r)*.06,f,d-Math.cos(r)*.06],_=[u+Math.sin(r)*.07,f+.02,d+Math.cos(r)*.07],y=[0,1,.1];e.tri(g,m,_,p,y,y,y,[.3,.3,.3]),e.tri(_,m,g,p,y,y,y,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,l=Math.cos(r)*a,c=.8+e.r()*.7,f=Math.sin(r)*.25,h=Math.cos(r)*.25,u=[0,1,0],d=Je("#4f6a2c"),p=Je("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,l+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,l-Math.sin(r)*.05*x],[o+f,c,l+h],[d,d,p],u,u,u,[0,0,1.1]);s%4===0&&(e.beam([o,0,l],[o,c+.25,l],.03,"#7b8a45"),e.cyl(o,c,l,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=je.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=je.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,l=Math.cos(r)*a,c=.3+e.r()*.28,f=Math.sin(r)*.16,h=Math.cos(r)*.16,u=.045,d=[0,1,0],p=Je("#4f6e2a"),x=Je("#9db458");for(let m of[1,-1]){let g=[o-Math.cos(r)*u*m,0,l+Math.sin(r)*u*m],_=[o+Math.cos(r)*u*m,0,l-Math.sin(r)*u*m];e.tri(g,_,[o+f,c,l+h],[p,p,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,l=.2+e.r()*.16;e.beam([a,0,o],[a,l,o],.03,"#5f9232"),e.ball(a,l+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var Rd=100,aa=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function t2(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/Rd,a=li(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(c,f,h,u,d)=>{let p=s.createRadialGradient(c,f,0,c,f,h),x=m=>`rgb(${[0,1,2].map(g=>g===u?Math.round(m*255):0).join()})`;p.addColorStop(0,x(d)),p.addColorStop(.55,x(d*.72)),p.addColorStop(1,x(0)),s.fillStyle=p,s.fillRect(c-h,f-h,2*h,2*h)};s.fillStyle="#f00";for(let[c,f,h,u]of aa)s.fillRect(c,f,h-c,u-f);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let c in t){let[f,h,u]=t[c];if(c==="wall")continue;let d=c[0]==="f";for(let p=0;p<12;p++)o(f+(a()-.5)*u*1.5,h+(a()-.5)*u*1.5,u*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(c)||d))for(let p=0;p<34;p++){let x=a()*4|0,m=(a()-.5)*2*u;o(f+(x<2?m:x===2?u:-u),h+(x<2?x?u:-u:m),.7+a()*.7,a()<.3?1:2,.5)}}for(let c=0;c<46;c++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[c,f,h,u]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(c+a()*(h-c),f+a()*(u-f),1.3+a()*1.5,2,.4);for(let[c,f,h,u]of aa)for(let d=0;d<(h-c+u-f)*.8;d++){let p=a()*4|0;o(p<2?c+a()*(h-c):p===2?c:h,p<2?p?u:f:f+a()*(u-f),.5+a()*.6,2,.55)}for(let c=38;c<50;c+=.3){let f=-3*Math.sin((c-40)*.06);o(f+(a()-.5)*1.6,c,1.3+a()*.9,2,.5),a()<.3&&o(f+(a()-.5)*2,c,.7,1,.7)}for(let c=0;c<90;c++){let f=c/90*6.283,h=1;for(let u=.8;u<1.5;u+=.01)if(Ts(Kn[0]+Math.cos(f)*u*Kn[2],Kn[1]+Math.sin(f)*u*Kn[3],Kn)>.06){h=u;break}o(Kn[0]+Math.cos(f)*h*Kn[2],Kn[1]+Math.sin(f)*h*Kn[3],1+a()*.5,2,.8)}let l=new Qi(i);return l.colorSpace=ei,l.anisotropy=4,l.generateMipmaps=!0,l.minFilter=Hn,l}function e2(n){let t=new Cn(8+n),e=ii[n];t.ao=0;let i=(r,a,o)=>aa.some((l,c)=>c!==o&&r>l[0]+.25&&r<l[2]-.25&&a>l[1]+.25&&a<l[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,l)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,l,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));aa.forEach(([r,a,o,l],c)=>{for(let[f,h,u,d,p]of[[r,a,o,a,0],[r,l,o,l,0],[r,a,r,l,Math.PI/2],[o,a,o,l,Math.PI/2]]){let x=Math.hypot(u-f,d-h),m=0;for(;m<x-.2;){let g=Math.min(x-m,.62+t.r()*.6),_=(m+g/2)/x,y=f+(u-f)*_,M=h+(d-h)*_;!i(y,M,c)&&t.r()>.03&&s(y,M,p,g-.06),m+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,l=19+Math.cos(a)*5.4;aa.some(c=>o>c[0]&&o<c[2]&&l>c[1]&&l<c[3])||s(o,l,a,.8)}return t}function Id(n,t={}){let e=t.q??1,i=new lc({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=lr,i.shadowMap.autoUpdate=!1,i.toneMapping=Ua,i.toneMappingExposure=1.08;let s=new Ti,r=new yn(28,1,4,700);s.fog=new Ji("#c5dfeb",170,460),s.background=new jt("#a9d3ee");let a=new ti("#fff0d0",3.1),o=new Ai("#cfe6ff","#a08c5c",1.75),l=new ti("#ffe0b8",.5);a.position.set(-46,88,62),l.position.set(60,40,10),a.castShadow=!0;let c=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(c,c),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,l);let f=new Vs("#ff9a3c",0,26,1.6),h=new Vs("#ffb860",0,30,1.6);f.position.set(0,2.4,19),h.position.set(0,4,8),s.add(f,h);let u=me.tr.value=t.tr??0,d=t.lv||(()=>1),p={},x=null,m=null,g=0,_=!0,y=()=>{let U={...bn};return u!==2&&delete U.trap,U},M=(U,st,gt,L={})=>new Qn({vertexShader:U,fragmentShader:st,uniforms:gt,transparent:!0,depthWrite:!1,...L}),w={tMap:{value:null},c0:{value:new jt},c1:{value:new jt},c2:{value:new jt},rk:{value:new jt},hi:{value:new jt},sh:{value:new jt("#d8c391")}},b=new xn({color:"#fff"});b.onBeforeCompile=U=>{Object.assign(U.uniforms,w,{uS:me.snow,uT:me.time,tG:In.tG,mG:In.mG,uTr:me.tr}),U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${Rd.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,S=new En(300,300,v,v).rotateX(-Math.PI/2),I=S.attributes.position,C=U=>{let st=Math.sign(U),gt=Math.abs(U)/150;return st*150*(gt*.55+gt*gt*.45)};for(let U=0;U<I.count;U++){let st=C(I.getX(U)),gt=C(I.getZ(U));I.setXYZ(U,st,Ss(st,gt),gt)}S.computeVertexNormals();let F=new Ue(S,b);F.receiveShadow=!0,F.frustumCulled=!1,s.add(F);let z={uT:me.time,w0:{value:new jt},w1:{value:new jt},uN:me.night,fg:{value:new jt},uS:me.snow},O=M("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,z),V=(U,st,gt,L,B,N)=>{let Y=new En(gt-U,L-st,B,N).rotateX(-Math.PI/2).translate((U+gt)/2,-.42,(st+L)/2),bt=Y.attributes.position,Rt=new Float32Array(bt.count);for(let Tt=0;Tt<bt.count;Tt++)Rt[Tt]=-.42-Ss(bt.getX(Tt),bt.getZ(Tt));Y.setAttribute("dp",new en(Rt,1));let Kt=new Ue(Y,O);Kt.renderOrder=1,s.add(Kt)};V(-31,-25,-16.5,-4,48,64),V(-94,10,-40,78,60,70),V(42,-150,74,150,32,200);let X=new En(1,1),ht=(U,st,gt)=>{let L=new zi;L.index=X.index,L.setAttribute("position",X.attributes.position),L.setAttribute("uv",X.attributes.uv),L.instanceCount=0;let B=new Ue(L,M(U,st,{uT:me.time,uN:me.night},{blending:gt?Da:Ws}));return B.frustumCulled=!1,B.renderOrder=3,s.add(B),{g:L,m:B,set(N){let Y=new Float32Array(N.flat());L.setAttribute("ip",new Gn(Y,4)),L.instanceCount=N.length}}},k="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",P=ht(k+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),D=ht(k+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),ot=ht(k+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),Mt=ht("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Ut={value:new tt},H=ht(k.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);H.m.material.uniforms.uS=me.snow,H.m.material.uniforms.uC=Ut,H.m.material.uniforms.tT=cs.tT;{let U=li(4);H.set(Array.from({length:e?900:420},()=>[U(),U(),U(),U()]))}let Nt=ht(k+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),At=new zi,Qt=M("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),nt=(U,st)=>{let gt=new Ue(U.done(),au.std);return gt.castShadow=gt.receiveShadow=!0,st&&gt.position.set(...st),gt},G={};function wt(U){let st=p[U];st&&(s.remove(st.grp),st.grp.traverse(Ht=>Ht.geometry&&!Ht.userData.ortak&&Ht.geometry.dispose()));let[gt,L,B,N]=bn[U],Y=d(U),bt=new Nn,Rt;U==="wall"?Rt=gd(u,Y,wd,()=>0):(Rt=Ms(U,u,Y,B,G[U]),bt.position.set(gt,.02,L),bt.rotation.y=N),bt.add(nt(Rt));let Kt=[];for(let Ht of Rt.subs){let Vt=nt(Ht.g);Vt.position.copy(Ht.p);let it=new hn,de=new tt,Re=new tt;Ht.m.decompose(de,it,Re),Vt.scale.copy(Re),Vt.quaternion.copy(it),Vt.receiveShadow=!1,bt.add(Vt),Kt.push([Vt,new tt(...Ht.ax),Ht.sp])}if(Rt.oak)for(let Ht of rs([["ulu",Rt.oak[0],Rt.oak[1]+.1,Rt.oak[2],Rt.oak[3]*.92,1,1]],()=>.1))bt.add(Ht);s.add(bt);let Tt=Ht=>[Ht[0]+(U==="wall"?0:gt),Ht[1],Ht[2]+(U==="wall"?0:L),Ht[3]];p[U]={grp:bt,spin:Kt,l:Y,top:U==="wall"?6:Rt.top,fires:Rt.fires.map(Tt),smokes:Rt.smokes.map(Tt),lamps:Rt.lamps.map(Tt),workers:Rt.workers.map(Ht=>[Ht[0]+gt,Ht[1]+L,Ht[2]+N,Ht[3]||0]),born:0}}function j(){let U=[],st=[],gt=[],L=[];for(let B in p){for(let N of p[B].fires)U.push(N),gt.push([N[0],N[1]+N[3]*.6,N[2],N[3]*1.5]),N[1]<4&&L.push([N[0],0,N[2],5+N[3]*5]);p[B].smokes.forEach((N,Y)=>{for(let bt=0;bt<7;bt++)st.push([N[0],N[1],N[2],(bt/7+Ii(N[0],N[2]+Y))%1])});for(let N of p[B].lamps)gt.push([N[0],N[1],N[2],N[3]*.9]),N[1]<4&&L.push([N[0],0,N[2],7*N[3]]);B!=="wall"&&p[B].l&&B!=="rally"&&L.push([bn[B][0]+1,0,bn[B][1]+bn[B][2]*.7,bn[B][2]*2.1])}P.set(U.length?U:[[0,-50,0,0]]),D.set(st.length?st:[[0,-50,0,0]]),ot.set(gt),Mt.set(L),m&&m.wallH(p.wall?[0,1.6,1.9,3.15,3.55,3.95][mr(p.wall.l)]:0),m&&m.workers(Object.values(p).flatMap(B=>B.workers)),i.shadowMap.needsUpdate=!0}let Z=[],xt=null;function Pt(){Z.forEach(Q=>{s.remove(Q),Q.userData.ortak||Q.geometry.dispose(),Q.dispose&&Q.dispose()});let U=[],st=[],gt=[[],[],[],[],[]];Z=[];let L=Sd[u],B=li(99+u),N={},Y=(Q,te,$t,pe,ae)=>{if(ta[Q]){st.push(...pr(Q,te,ae??Ss(te,$t),$t,pe*ta[Q],B,Ss));return}if(As[Q]){U.push([Q,te,ae??Ss(te,$t)-.04,$t,pe*As[Q][2]*(.92+B()*.16),B()<.5?1:-1,.9+B()*.16]);return}if(Qa[Q]){st.push([Q,te,ae??Ss(te,$t)-.03,$t,pe*Qa[Q]*(.85+B()*.3),1,.9+B()*.2]);return}if(Q==="rock"||Q==="dikili"){let un=Q==="dikili"?4:[0,1,2,3,1,0][Math.floor(B()*6)];gt[un].push([te,ae??Ss(te,$t)-.05,$t,pe*(Q==="rock"?1.9:1.55),B()*6.28]);return}let Ge=B()<.5?0:1,Oe=Q+Ge;(N[Oe]=N[Oe]||[]).push([te,ae??Ss(te,$t)-.04,$t,pe,B()*6.28])},bt=y(),Rt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Kt=(Q,te,$t)=>{if(Rt.some(pe=>Q>pe[0]-$t*.3&&Q<pe[2]+$t*.3&&te>pe[1]-$t*.3&&te<pe[3]+$t*.3))return!1;for(let pe in bt){let[ae,Ge,Oe]=bt[pe];if(pe!=="wall"&&Math.abs(Q-ae)<Oe+$t&&Math.abs(te-Ge)<Oe+$t)return!1}return!0},Tt=(Q,te,$t)=>[...aa,[-5.6,13.4,5.6,24.6]].some(ae=>Q>ae[0]-$t&&Q<ae[2]+$t&&te>ae[1]-$t&&te<ae[3]+$t);for(let Q=0;Q<7;Q++){let te=Q/7*6.283+.2,$t=28.4+Math.sin(te)*3.1,pe=27.8+Math.cos(te)*3.1;gt[Q%2?4:3].push([$t,0,pe,Q%2?1.35:1.8,te+Math.PI])}gt[0].push([28.4,0,27.8,3.4,.4]);for(let Q=0;Q<22;Q++){let te=B()*6.283,$t=48+B()*55,pe=Math.cos(te)*$t,ae=Math.sin(te)*$t;if(!(Math.max(Math.abs(pe),Math.abs(ae))<45||_c(pe,ae)<.5||Ts(pe,ae,vc)<.2||ae>36&&Math.abs(pe)<6)){Y("dikili",pe,ae,1+B()*1.1);for(let Ge=0;Ge<3;Ge++)Y("rock",pe+(B()-.5)*5,ae+(B()-.5)*5,.7+B()*.8)}}for(let[Q,te]of[[4.6,40.6],[-4.6,40.6]])Y("dikili",Q,te,.95);{let Q=(te,$t,pe,ae,Ge)=>{for(let Oe=0,un=0;Oe<te*14&&un<te;Oe++){let _n=B()*6.283,Pn=pe+B()*(ae-pe),De=ae<50,cn=De?(B()-.5)*68:Math.cos(_n)*Pn,fn=De?(B()-.5)*68:Math.sin(_n)*Pn;(De?!Kt(cn,fn,1.1)||Tt(cn,fn,.8)||Ts(cn,fn,Kn)<.25:Math.max(Math.abs(cn),Math.abs(fn))<45||_c(cn,fn)<.5||Ts(cn,fn,vc)<.2||fn>36&&Math.abs(cn)<6)||(Y($t[Math.floor(B()*$t.length)],cn,fn,Ge*(.8+B()*.4)),un++)}};Q(9,["kayalar","kutukler"],0,1,.8),Q(u===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Q(26,["kayalar","kayalar","kutukler"],48,110,1.1),u!==1&&Q(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),u===0&&(Y("magara",-52,-30,1.6),Y("magara",48,34,1.4),Y("buz",-29.2,-21.5,.62),Y("buz",-18.6,-5.6,.55))}let Ht=no-2.9;for(let Q=-Ht+2;Q<=Ht-2;Q+=2.7){let te=()=>(B()-.5)*.5,$t=L.row[Math.floor((Q+60)/9.5)%3];Y($t,Q+te(),-Ht+te(),.6+B()*.14),Y($t,-Ht+te(),Q+te(),.6+B()*.14),Math.abs(Q)>5&&Y(B()<.35?L.row[2]:"bush",Q+te(),Ht+te()-.2,B()<.5?.5:.6),Y(B()<.35?L.row[1]:"bush",Ht+te()-.2,Q+te(),.52)}for(let[Q,te,$t]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let pe=te;pe<$t;pe+=2.6)for(let ae of[-1,1]){let Ge=Q?ae*3.1:pe,Oe=Q?pe:ae*3.1;Kt(Ge,Oe,-.4)&&Y("bush",Ge,Oe,.8)}for(let Q=0;Q<260;Q++){let te=(B()-.5)*70,$t=(B()-.5)*70;!Kt(te,$t,.9)||Tt(te,$t,1)||Ts(te,$t,Kn)<.3||ls(te*.16+5,$t*.16)>.52&&Y(B()<.7?L.trees[Math.floor(B()*8)]:"bush",te,$t,.6+B()*.22)}for(let Q=0;Q<(e?1500:600);Q++){let te=(B()-.5)*90,$t=(B()-.5)*90;if(!Kt(te,$t,.12)||Tt(te,$t,.1)||Ts(te,$t,Kn)<.12||Math.abs(Math.max(Math.abs(te),Math.abs($t))-no)<1.9)continue;let pe=B();pe<.82?Y("grass",te,$t,.8+B()*.6):pe<.92?Y(u===1?"grass":"flower",te,$t,.7+B()*.4):pe<.965?Y("rock",te,$t,.4+B()*.5):u===1?Y("rock",te,$t,.6+B()*.4):Y("fern",te,$t,.8+B()*.5)}if(u!==1)for(let[Q,te]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Kt(Q,te,.3)&&Y("stump",Q,te,.95);for(let Q=0;Q<26;Q++){let te=B()*6.283,$t=Kn[0]+Math.cos(te)*Kn[2]*1.16,pe=Kn[1]+Math.sin(te)*Kn[3]*1.12;if(Kt($t,pe,-.6)){let ae=B();Y(ae<.4?"rock":ae<.8?"reed":"bush",$t,pe,ae<.4||ae>=.8?.4+B()*.4:.8+B()*.4)}}for(let Q=0;Q<(e?1500:800);Q++){let te=B()*6.283,$t=47+Math.pow(B(),.8)*95,pe=Math.cos(te)*$t*1.02,ae=Math.sin(te)*$t;if(Math.max(Math.abs(pe),Math.abs(ae))<45||_c(pe,ae)<.5||Ts(pe,ae,vc)<.2||ae>36&&Math.abs(pe+3*Math.sin((ae-40)*.06))<5||ls(pe*.06,ae*.06+20)<.43&&B()<.85)continue;let Oe=Ss(pe,ae);Oe>17||Y(B()<.9?L.trees[Math.floor(B()*8)]:B()<.5?"rock":"bush",pe,ae,.85+B()*.5,Oe-.1)}let Vt=new Fe,it=new hn,de=new tt(0,1,0),Re=new jt;{let Q=e?60:44,te=U.filter(ae=>dr[ae[0]]&&Math.hypot(ae[1],ae[3])<Q),$t=U.filter(ae=>!te.includes(ae)),pe=js($t);for(let ae of[...rs(te,B),...rs(st.filter(Ge=>Ge[0]==="bush"||!Qa[Ge[0]]),B),...rs(st.filter(Ge=>Ge[0]!=="bush"&&Qa[Ge[0]]),B,!1)])s.add(ae),Z.push(ae);s.add(pe),Z.push(pe),Nt.set(u===2?U.filter(ae=>ae[0]==="kiraz"&&Math.abs(ae[1])<40&&Math.abs(ae[3])<40).flatMap(ae=>[0,1,2,3].map(Ge=>[ae[1]+(Ii(Ge,ae[1])-.5)*3,Ii(ae[3],Ge),ae[3]+(Ii(ae[1],Ge)-.5)*3,3+Ge*.4])):[[0,0,0,-50]])}gt.forEach((Q,te)=>{if(!Q.length)return;let $t=new Vn($a(te,u===1),Jh,Q.length),pe=new jt(u===1?"#fff0d8":u===2?"#e8efdf":"#e6edf5");$t.customDepthMaterial=Zs,$t.userData.ortak=1,Q.forEach(([ae,Ge,Oe,un,_n],Pn)=>{$t.setMatrixAt(Pn,Vt.compose(new tt(ae,Ge,Oe),it.setFromAxisAngle(de,_n),new tt(un,un*(.9+B()*.25),un))),$t.setColorAt(Pn,Re.copy(pe).multiplyScalar(.95+B()*.3))}),$t.castShadow=$t.receiveShadow=!0,$t.frustumCulled=!1,s.add($t),Z.push($t)});for(let Q in N){let te=Q.slice(0,-1),$t=new Vn(Qx(te,+Q.slice(-1)),au.inst,N[Q].length);N[Q].forEach(([pe,ae,Ge,Oe,un],_n)=>{$t.setMatrixAt(_n,Vt.compose(new tt(pe,ae,Ge),it.setFromAxisAngle(de,un),new tt(Oe,Oe*(.92+B()*.2),Oe)));let Pn=.86+B()*.26;$t.setColorAt(_n,te==="grass"||te==="reed"?Re.set((Be(L.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:Pn,u===1?1:Pn,u===1?.7:Pn):te==="rock"?Re.set(L.rock).multiplyScalar(1.9):Re.setRGB(Pn,Pn,Pn*.95))}),$t.castShadow=!["grass","flower","fern","reed"].includes(te),$t.receiveShadow=!0,$t.frustumCulled=!1,s.add($t),Z.push($t)}}function Gt(){let U=Sd[u],st=me.night.value;w.c0.value.set(U.g0),w.c1.value.set(U.g1),w.c2.value.set(U.g2),w.rk.value.set(U.rock),w.hi.value.set(U.hi),z.w0.value.set(U.w0),z.w1.value.set(U.w1);let gt=new jt(U.sky).lerp(new jt("#0e1a35"),st),L=new jt(U.fog).lerp(new jt("#142240"),st);s.background.copy(gt.lerp(L,.6)),s.fog.color.copy(L),z.fg.value.copy(L),cs.fg.value.copy(L),a.color.set("#fff0d2").lerp(new jt("#7fa4ff"),st),a.intensity=3.1*(1-st)+.95*st,o.intensity=1.75*(1-st)+.62*st,o.color.set("#d2e8ff").lerp(new jt("#5a76c8"),st),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new jt("#28305a"),st),l.intensity=.5*(1-st)+.06*st,f.intensity=26*(.25+st*2.2),h.intensity=60*st}let ne=0,Wt={},ue=U=>{let st="u"+u+U;return Wt[st]?Wt[st].mesh?Wt[st]:null:(Wt[st]={},Promise.all([os(st+".bin?v="+Ri),ws("canli.webp?v="+Ri)]).then(([gt])=>{let L=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+st[1]],B=new Ci(gt,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),N=B.ekle;B.ekle=(Y,bt,Rt,Kt,Tt,Ht,Vt,it)=>N.call(B,Y,bt,Rt,Kt,Tt,Ht,Vt,0,0,0,it||L,0),s.add(B.mesh),Wt[st]=B}).catch(gt=>{console.error(gt)}),null)};function pt(){for(let U in Wt)Wt[U].mesh&&(Wt[U].mesh.visible=!1);w.tMap.value&&w.tMap.value.dispose(),w.tMap.value=t2(u,y(),e?2048:1024),xt&&(s.remove(xt),xt.geometry.dispose()),xt=nt(e2(u)),s.add(xt);for(let U in p)U in y()||(s.remove(p[U].grp),delete p[U]);for(let U in y())wt(U);Pt(),m&&m.dispose(),m=_d(s,u,au.char,{blobG:At,blobM:Qt,quad:X,WALL:wd,HS:no,asker:ue}),j(),Gt()}let J={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},kt=()=>{J.td=ln(J.td,34,210),J.tx=ln(J.tx,-36,36),J.tz=ln(J.tz,-36,40),J.tp=ln(J.tp,.42,1.2)},mt=()=>{let U=Math.cos(J.p)*J.d;r.position.set(J.x+Math.sin(J.a)*U,Math.sin(J.p)*J.d,J.z+Math.cos(J.a)*U),r.lookAt(J.x,1,J.z)},It=new Map,R=0,lt=0,Ot=0,ve=0,St=(U,st)=>{let gt=2*Math.tan(r.fov*Math.PI/360)*J.d/n.clientHeight,L=-U*gt,B=-st*gt/Math.sin(J.p),N=Math.sin(J.a),Y=Math.cos(J.a);return[L*Y+B*N,-L*N+B*Y]},fe=null;n.addEventListener("pointerdown",U=>{if(!fe){try{n.setPointerCapture(U.pointerId)}catch{}It.set(U.pointerId,[U.clientX,U.clientY]),It.size===1&&(R=0),lt=Ot=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",U=>{let st=It.get(U.pointerId);if(!st)return;let gt=[U.clientX,U.clientY];if(It.size===1){let L=gt[0]-st[0],B=gt[1]-st[1];if(R+=Math.abs(L)+Math.abs(B),R<7)return;if(U.buttons===2||U.shiftKey)J.ta-=L*.006,J.tp+=B*.004;else{let[N,Y]=St(L,B);J.tx+=N,J.tz+=Y,J.x+=N,J.z+=Y,lt=N,Ot=Y}}else{R=99;let L=[...It.entries()].find(([Ht])=>Ht!==U.pointerId)[1],B=Math.hypot(st[0]-L[0],st[1]-L[1]),N=Math.hypot(gt[0]-L[0],gt[1]-L[1]),Y=Math.atan2(st[1]-L[1],st[0]-L[0]),bt=Math.atan2(gt[1]-L[1],gt[0]-L[0]);B>8&&N>8&&(J.td*=B/N);let Rt=bt-Y;Rt>3&&(Rt-=6.283),Rt<-3&&(Rt+=6.283),J.ta+=Rt;let[Kt,Tt]=St((gt[0]-st[0])/2,(gt[1]-st[1])/2);J.tx+=Kt,J.tz+=Tt}It.set(U.pointerId,gt),kt()});let Xt=U=>{if(It.has(U.pointerId)){if(It.delete(U.pointerId),U.type==="pointerup"&&R<7&&!It.size){let st=n.getBoundingClientRect(),gt=T(U.clientX-st.left,U.clientY-st.top);t.tap&&t.tap(gt)}It.size&&(R=99)}};n.addEventListener("pointerup",Xt),n.addEventListener("pointercancel",Xt),n.addEventListener("contextmenu",U=>U.preventDefault()),n.addEventListener("wheel",U=>{U.preventDefault(),!fe&&(J.td*=Math.exp(U.deltaY*.0012),kt())},{passive:!1});let Lt=new tt,E=(U,st,gt)=>(Lt.set(U,st,gt).project(r),[(Lt.x*.5+.5)*n.clientWidth,(-Lt.y*.5+.5)*n.clientHeight,Lt.z]);function T(U,st){let gt=null,L=1;for(let B in p){let[N,Y,bt]=bn[B],Rt=Math.min(p[B].top,9),Kt=E(N,Rt*.4,Y),Tt=E(N+Math.cos(J.a)*bt,Rt*.4,Y-Math.sin(J.a)*bt),Ht=Math.hypot(Tt[0]-Kt[0],Tt[1]-Kt[1]),Vt=Math.hypot((U-Kt[0])/Ht,(st-Kt[1])/(Ht*.9));Vt<L&&(L=Vt,gt=B)}return gt}let $=()=>{let U=n.clientWidth,st=n.clientHeight;!U||!st||(i.setSize(U,st,!1),r.aspect=U/st,r.updateProjectionMatrix())};new ResizeObserver($).observe(n),$(),pt(),mt();let Dt=performance.now(),Ct=0,qt=0,Jt=0;function yt(U){if(t.elle||(g=requestAnimationFrame(yt)),!_)return;let st=Math.min(.1,(U-ve)/1e3||.016);ve=U;let gt=me.time.value=(U-Dt)/1e3;if(Jt++,fe){fe.kare(st,U,gt);return}if(In.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(ne-=st)<0){ne=.3+Math.random()*.4;let B=me.night.value,N=me.snow.value;if(zn.dongu("d_ruzgar",.08+N*.24),zn.dongu("d_kus",(1-N)*(1-B)*.34),zn.dongu("d_gece",(1-N)*B*.3),B<.5&&Math.random()<.5){let Y=bn.smith;if(Y){let bt=Math.hypot(Y[0]-J.x,Y[1]-J.z);zn.cal("cekic",.22*Math.max(0,1-bt/(J.d*.6+10)),0,1)}}}vn.uT.value=gt,vn.uN.value=me.night.value,vn.uSD.value.copy(In.uSD.value),It.size||(J.tx+=lt,J.tz+=Ot,lt*=.92,Ot*=.92,kt());let L=1-Math.exp(-st*11);for(let B of["x","z","d","a","p"])J[B]+=(J["t"+B]-J[B])*L;if(mt(),Math.abs(Ct-me.night.value)>.002&&(me.night.value+=(Ct-me.night.value)*Math.min(1,st*2.2),Gt()),Math.abs(qt-me.snow.value)>.002){let B=me.snow.value;me.snow.value+=(qt-B)*Math.min(1,st*1.6),B>.5!=me.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let B in p){let N=p[B];for(let[Y,bt,Rt]of N.spin)Y.rotateOnAxis(bt,Rt*st);if(N.born){let Y=(U-N.born)/620;if(Y<1){let bt=1+.16*Math.sin(Y*Math.PI)*(1-Y)-Math.pow(1-Y,4)*.5;N.grp.scale.set(2-bt,bt,2-bt)}else N.grp.scale.set(1,1,1),N.born=0}}f.intensity=26*(.25+me.night.value*2.2)*(1+.14*Math.sin(gt*11)*Math.sin(gt*7.3)),Ut.value.set(J.x+Math.sin(J.a)*8,0,J.z+Math.cos(J.a)*8),H.m.visible=me.snow.value>.02,m&&m.tick(gt,st),i.render(s,r),t.frame&&t.frame(E,U)}return t.elle||(g=requestAnimationFrame(yt)),{kare:yt,sc:s,yeni(U){u=U,me.tr.value=U;for(let st in G)delete G[st];pt()},ic:{wm:O,WU:z,smat:M,look:Gt},alt(U){fe=U,It.clear(),lt=Ot=0,U||(Gt(),$(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:$,C:J,S:p,re:i,SLOT:bn,scr:E,pick:T,stage:mr,lim:kt,set(U){if(U.lv&&(d=U.lv),U.tr!=null&&U.tr!==u)u=U.tr,me.tr.value=u,pt();else if(U.lv){let st=0;for(let gt in y())(!p[gt]||p[gt].l!==d(gt))&&((p[gt]?mr(p[gt].l):-1)!==mr(d(gt))&&!G[gt]?(wt(gt),p[gt].born=performance.now(),st=1):p[gt].l=d(gt));st&&j()}U.night!=null&&(Ct=+U.night),U.snow!=null&&(qt=U.snow?1:0)},insa(U,st){["wall","rally","trap"].includes(U)||!p[U]||!!G[U]==!!st||(G[U]=st?1:0,wt(U),p[U].born=performance.now(),j())},focus(U,st){let[gt,L,B]=bn[U];J.tx=gt+.5,J.tz=L+.5,J.td=st||Math.max(46,B*11),lt=Ot=0,kt()},live(U){_=U},frames:()=>Jt,info:()=>i.info.render}}var n2=150,io=6.28318;var oa=(n,t,e)=>n+(t-n)*e;var i2=121,EM=2*n2/(i2-1);var yc=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let l=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(l)*t,e[0][1]+Math.cos(l)*t,l]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[oa(a[0],o[0],r),oa(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function so(n,t){let e=Ms("main",n,t,7.4),i=ii[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,l=1.9+s*.28;e.push(0,0,0);for(let h=0;h<a;h++){let u=.62+h/(a-1)*(io-1.24),d=10.1;dn(e,i,n,Math.max(1,s-1),Math.sin(u)*d,Math.cos(u)*d,2.5,2.1,1.35,{ry:u+Math.PI,rh:n===1?.8:1.3})}let c=34,f=.2;for(let h=0;h<c;h++){let u=f+(io-2*f)*(h+.5)/c,d=io*r/c*.96;e.push(Math.sin(u)*r,0,Math.cos(u)*r,u),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,l+.5,.8,o,{j:.05,tz:.85});for(let p of[-1,1])e.box(p*d*.25,l,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,l*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let h=0;h<8;h++){let u=h<2?(h?1:-1)*f*1.05:f+(io-2*f)*(h-1)/7,d=Math.sin(u)*r,p=Math.cos(u)*r;e.push(d,0,p,u),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,l+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?W.dome(e,0,l+1.2,0,.85,h<2?i.gold:i.roof,{n:10}):(e.cyl(0,l+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,l+1.35,0,1.35,1.5,9,i.roof,{bell:1})),h<2&&W.flag(e,0,l+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function ro(n){let t=new Cn(31),e=ii[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*io+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return W.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),W.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var Js=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new zi,r=new En(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Gn(new Float32Array(i*4),4),this.c=new Gn(new Float32Array(i*4),4),this.e=new Gn(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Ue(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:Xs,blendEquation:mi,blendSrc:ts,blendDst:ka}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,l,c,f,h,u=0,d=0,p=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:l,u:c,a:h,ek:u,g:d,sr:p,o:0,d:Math.random()*6}),x.c=f}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,oa(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],l=i.c[1]||o;this.c.setXYZW(a,oa(o.r,l.r,s),oa(o.g,l.g,s),oa(o.b,l.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},$e=n=>new jt(n),We={ates:[$e("#ff9a2e"),$e("#c81e04")],duman:[$e("#5a4a44"),$e("#2a2526")],toz:[$e("#cbb48c"),$e("#a8946c")],buz:[$e("#d4f1ff"),$e("#74bfe6")],kaya:[$e("#8f8d80"),$e("#6b6a60")],yesil:[$e("#b8ffcf"),$e("#2fdc7c")],zehir:[$e("#ffe28a"),$e("#e08a1c")],su:[$e("#ffffff"),$e("#9fdfe0")],sudk:[$e("#5fd8c0"),$e("#2b8f98")],kan:[$e("#ffd8b0"),$e("#c8583a")],altin:[$e("#fff3b0"),$e("#ffc23a")],kar:[$e("#ffffff"),$e("#dbe8f4")]};function Mc(n,t){let e={tMap:{value:n},tC:vn.tC,uT:me.time,tG:In.tG,mG:In.mG,uN:me.night},i=new xn({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var CM=["#6fa3e0","#35c2b8","#8cc45c"].map($e),Pd=$e("#a03028"),xr=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var qn=15,Vi=qn*.8660254,wn=(n,t)=>qn*(n+.5*(t&1)),Sn=n=>-n*Vi,vr=6.28318,Li=(n,t,e)=>new tt(n,t,e),hs=(n,t,e)=>n+(t-n)*e,_i=(n=1)=>(Math.random()-.5)*2*n,Ld=Li(-46,88,62).normalize(),ou=(n,t)=>1-Math.abs(2*Pi(n,t)-1),ao=["#5b93d8","#2fb8ae","#7fbf50"].map($e),s2={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function oo(n){let t=new Cn(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let l of r)W.wheel(t,o*.8,a,l,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else W.cart(t,0,0,0,n==="yuk"?"g":void 0),W.sack(t,.2,.2,.3,.62),W.sack(t,-.25,-.2,.32,.62),W.crate(t,0,-.45,.42,.2,.62);return t.done()}function r2(){let n=new Cn(77),t=ii[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*vr;e!==3&&W.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function a2(n){let t=ro(n),e=ii[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*vr;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function Dd(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:l}){let{re:c,ic:f}=n,h=c.domElement,u=new Ti,d=new yn(30,1,3,620),p=e.W.seed,x=t.RAD,m=6;u.fog=new Ji("#c5dfeb",150,400),u.background=new jt("#a9d3ee"),await ws("canli.webp?v="+r);let g=new ti("#fff0d0",3.1),_=new Ai("#cfe6ff","#a08c5c",1.75),y=new ti("#ffe0b8",.45),M=s?2048:1024;g.castShadow=!0,g.shadow.mapSize.set(M,M),g.shadow.bias=-7e-4,g.shadow.normalBias=.08,g.shadow.radius=2,y.position.set(60,40,10),u.add(g,g.target,_,y);let w=2.5,b=(x+m)*qn,v=(x+m)*Vi,S=Math.ceil(2*b/w),I=Math.ceil(2*v/w),C=new Float32Array(S*I*8),F=(q,rt)=>t.inW(q,rt)?t.tile(q,rt,p):{k:"lake"};{let q=new Float32Array(S*I),rt=Math.ceil(qn*1.15/w),dt=(qn*.46)**2;for(let ut=-x-m;ut<=x+m;ut++)for(let et=-x-m;et<=x+m;et++){let _t=F(et,ut),Et=i(et,ut,p),re=[_t.k==="lake"?1:0,_t.k==="wood"?1:0,_t.k==="mount"?1:0,_t.k==="hill"?1:0,Et[0],Et[1],Et[2],_t.k==="npc"||_t.k==="oasis"?1:0],Bt=(wn(et,ut)+b)/w,be=(Sn(ut)+v)/w;for(let Ae=Math.max(0,Math.floor(be-rt));Ae<=Math.min(I-1,be+rt);Ae++)for(let xe=Math.max(0,Math.floor(Bt-rt));xe<=Math.min(S-1,Bt+rt);xe++){let zt=(xe+.5-Bt)*w,ce=(Ae+.5-be)*w,ye=Math.exp(-(zt*zt+ce*ce)/dt);if(ye<.004)continue;let oe=Ae*S+xe;q[oe]+=ye;for(let ee=0;ee<8;ee++)re[ee]&&(C[oe*8+ee]+=re[ee]*ye)}}for(let ut=0;ut<S*I;ut++)for(let et=0;et<8;et++)C[ut*8+et]=q[ut]<.01?et?0:1:C[ut*8+et]/q[ut]}let z=new Float32Array(8),O=(q,rt)=>{let dt=ln((q+b)/w-.5,0,S-1.001),ut=ln((rt+v)/w-.5,0,I-1.001),et=dt|0,_t=ut|0,Et=dt-et,re=ut-_t,Bt=(_t*S+et)*8,be=Bt+8,Ae=Bt+S*8,xe=Ae+8,zt=(1-Et)*(1-re),ce=Et*(1-re),ye=(1-Et)*re,oe=Et*re;for(let ee=0;ee<8;ee++)z[ee]=C[Bt+ee]*zt+C[be+ee]*ce+C[Ae+ee]*ye+C[xe+ee]*oe;return z},V=(q,rt)=>{let dt=O(q,rt),ut=dt[0]+(Pi(q*.16+5,rt*.16)-.5)*.16,et=1-pn(.25,.6,dt[7]),_t=pn(.32,.8,dt[2]+(Pi(q*.1,rt*.1)-.5)*.12)*et,Et=Math.max(0,(ls(q*.06+3,rt*.06)-.4)*1.5)*et;_t>.002&&(Et+=_t*(1.2+7.5*Math.pow(ou(q*.062+9,rt*.062+3),1.5)+3.2*ou(q*.16+2,rt*.16)+1.3*ou(q*.37,rt*.37+7)));let re=pn(.3,.85,dt[3])*et;re>.002&&(Et+=re*(1.2+1.5*Pi(q*.13,rt*.13)));let Bt=pn(.45,.62,ut);return Et*(1-pn(.3,.47,ut))-Bt*2.4},X=(q,rt)=>Math.max(V(q,rt),-.5),ht=480,k=s?1536:1024,at=document.createElement("canvas");at.width=at.height=k;let P=at.getContext("2d"),D=k/(2*ht),ot=new Qi(at);ot.colorSpace=ei,ot.generateMipmaps=!0,ot.minFilter=Hn,ot.anisotropy=4;let Mt=(q,rt,dt,ut,et)=>{let _t=(q+ht)*D,Et=(rt+ht)*D,re=P.createRadialGradient(_t,Et,0,_t,Et,dt*D);re.addColorStop(0,`rgba(${ut},${et})`),re.addColorStop(.72,`rgba(${ut},${et})`),re.addColorStop(1,`rgba(${ut},0)`),P.fillStyle=re,P.beginPath(),P.arc(_t,Et,dt*D,0,vr),P.fill()},Ut="";function H(){let q=Object.keys(e.V).filter(rt=>e.V[rt].kind==="v").sort().join();if(q!==Ut){Ut=q,P.globalCompositeOperation="source-over",P.fillStyle="#000",P.fillRect(0,0,k,k),P.globalCompositeOperation="lighter";for(let rt=-x;rt<=x;rt++)for(let dt=-x;dt<=x;dt++){let ut=F(dt,rt);ut.k==="npc"?Mt(wn(dt,rt),Sn(rt),6.2,"255,0,0",.75):ut.k==="oasis"&&Mt(wn(dt,rt),Sn(rt),5,"255,0,0",.5)}for(let rt in e.V)if(e.V[rt].kind==="v"){let[dt,ut]=t.xy(rt);Mt(wn(dt,ut),Sn(ut),8.6,"255,0,0",.8),Mt(wn(dt,ut),Sn(ut),6.6,"0,0,255",1)}ot.needsUpdate=!0}}H();let Nt=Mc(ot,ht),At=60,Qt=s?26:20,nt=new Map,G=["cam","cam","ikiz","hus","cam","egri","kuru"],wt=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],j=["hurma","palm","akasya","yuka","ilgin","hurma"],Z=["uvez","uvez","akhus","hus","uvez","mese"],xt=.62;function Pt(q,rt){let dt=q*At,ut=rt*At,et=new Nn,_t=new En(At,At,Qt,Qt).rotateX(-Math.PI/2).translate(dt+At/2,0,ut+At/2),Et=_t.attributes.position,re=_t.attributes.normal,Bt=new Float32Array(Et.count*4),be=.7,Ae=!1;for(let Ft=0;Ft<Et.count;Ft++){let Me=Et.getX(Ft),Ee=Et.getZ(Ft),Te=V(Me,Ee);Te<-.3&&(Ae=!0),Et.setY(Ft,Te);let an=Li(V(Me-be,Ee)-V(Me+be,Ee),2*be,V(Me,Ee-be)-V(Me,Ee+be)).normalize();re.setXYZ(Ft,an.x,an.y,an.z);let Ne=O(Me,Ee);Bt[Ft*4]=Ne[4],Bt[Ft*4+1]=Ne[5],Bt[Ft*4+3]=pn(.25,.6,Ne[1])*(1-pn(.2,.5,Ne[7]))}_t.setAttribute("aw",new en(Bt,4)),_t.computeBoundingSphere();let xe=new Ue(_t,Nt);if(xe.receiveShadow=!0,et.add(xe),Ae){let Ft=new En(At,At,22,22).rotateX(-Math.PI/2).translate(dt+At/2,-.42,ut+At/2),Me=Ft.attributes.position,Ee=new Float32Array(Me.count);for(let an=0;an<Me.count;an++)Ee[an]=-.42-V(Me.getX(an),Me.getZ(an));Ft.setAttribute("dp",new en(Ee,1));let Te=new Ue(Ft,f.wm);Te.renderOrder=1,et.add(Te)}let zt=li(q*311+rt*97+9001),ce=[],ye={0:{},1:{},2:{}},oe=[[],[]];for(let Ft=0;Ft<(s?330:210);Ft++){let Me=dt+zt()*At,Ee=ut+zt()*At,Te=O(Me,Ee),an=zt(),Ne=zt(),Zn=zt(),ri=zt();if(Te[0]>.4||Te[7]>.3)continue;let Mi=pn(.3,.62,Te[1])*.95,Hi=pn(.3,.6,Te[2]);if(an>Math.max(Mi,Hi*.22,.035))continue;let us=V(Me,Ee);if(us>8||us<.02||ne(Me,Ee))continue;let Is=Te[4]>.5,Qs=Te[5]>.5,fo=Te[6]>.5,tr=Is?G:Qs?j:fo?Z:wt;if(Qs&&Mi>.3&&Zn>.62)continue;let br=tr[Math.floor(Ne*tr.length)];br==="kiraz"&&Zn>.35||ce.push([br,Me,us-.08,Ee,As[br][2]*(.74+Zn*.36)*xt,ri<.5?1:-1,.88+ri*.2,Is?1:0])}ce.length&&et.add(js(ce));for(let Ft=0;Ft<90;Ft++){let Me=dt+zt()*At,Ee=ut+zt()*At,Te=O(Me,Ee),an=zt(),Ne=zt(),Zn=zt();if(Te[7]>.3)continue;let ri=pn(.35,.7,Te[2]),Mi=pn(.4,.8,Te[3]);if(an>ri*.5+Mi*.16+.02||Te[0]>.55)continue;let Hi=Te[5]>.5?0:Te[4]>.5?2:1,us=V(Me,Ee),Is=ri>.4?1.3+Ne*2.6:.5+Ne*.8;(ye[Hi][Zn*3|0]||=[]).push([Me,us-Is*.06,Ee,Is,Ne*vr])}let ee=new Fe,we=new hn,Ve=Li(0,1,0),Xe=new jt;for(let Ft in ye)for(let Me in ye[Ft]){let Ee=ye[Ft][Me],Te=new Vn($a([0,1,3][Me],Ft==="0"),Ft==="2"?ea:na,Ee.length);Te.customDepthMaterial=Zs,Ee.forEach(([an,Ne,Zn,ri,Mi],Hi)=>{Te.setMatrixAt(Hi,ee.compose(Li(an,Ne,Zn),we.setFromAxisAngle(Ve,Mi),Li(ri,ri,ri))),Te.setColorAt(Hi,Xe.set(["#fff0d8","#e6e9df","#e6edf5"][Ft]).multiplyScalar(.95+Mi%1*.3))}),Te.castShadow=Te.receiveShadow=!0,Te.computeBoundingSphere(),et.add(Te)}for(let Ft=0;Ft<5;Ft++){let Me=dt+zt()*At,Ee=ut+zt()*At,Te=O(Me,Ee),an=Te[4]>.5;if(Te[0]>.35||Te[7]>.2||Te[2]>.4||ne(Me,Ee)){zt();continue}let Ne=an?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Zn=Ne[Math.floor(zt()*3)];oe[an?1:0].push(...pr(Zn,Me,0,Ee,ta[Zn]*.55,zt,V))}for(let Ft of[0,1])if(oe[Ft].length)for(let Me of rs(oe[Ft],zt,!0,Ft?ea:na))Me.computeBoundingSphere(),Me.frustumCulled=!0,et.add(Me);return u.add(et),{grp:et,x:dt+At/2,z:ut+At/2}}let Gt=q=>{u.remove(q.grp),q.grp.traverse(rt=>{rt.isInstancedMesh?rt.dispose():rt.geometry&&rt.geometry.dispose()})},ne=(q,rt)=>{let[dt,ut]=Wt(q,rt),et=t.id(dt,ut),_t=e.V[et];return(_t&&_t.kind==="v"||e.bossAt&&e.bossAt(et))&&Math.hypot(wn(dt,ut)-q,Sn(ut)-rt)<7.8};function Wt(q,rt){let dt=Math.round(-rt/Vi),ut=1e9,et=[0,0];for(let _t=dt-1;_t<=dt+1;_t++){let Et=Math.round(q/qn-.5*(_t&1));for(let re=Et-1;re<=Et+1;re++){let Bt=Math.hypot(q-wn(re,_t),rt-Sn(_t));Bt<ut&&(ut=Bt,et=[re,_t])}}return et}let ue=0;function pt(q){let rt=ln(Q.d*.95+46,80,215),dt=[],ut=Math.floor((Q.x-rt)/At),et=Math.floor((Q.x+rt)/At),_t=Math.floor((Q.z-rt)/At),Et=Math.floor((Q.z+rt)/At),re=Math.ceil(b/At),Bt=Math.ceil(v/At);for(let xe=ut;xe<=et;xe++)for(let zt=_t;zt<=Et;zt++){if(xe<-re||xe>=re||zt<-Bt||zt>=Bt)continue;let ce=(xe+.5)*At,ye=(zt+.5)*At,oe=Math.hypot(ce-Q.x+Math.sin(Q.a)*Q.d*.22,ye-Q.z+Math.cos(Q.a)*Q.d*.22);oe<rt+At*.5&&dt.push([oe,xe,zt])}dt.sort((xe,zt)=>xe[0]-zt[0]);let be=0,Ae=new Set;for(let[xe,zt,ce]of dt){let ye=zt+"_"+ce;if(Ae.add(ye),!nt.has(ye)&&(q||be<1)&&(nt.set(ye,Pt(zt,ce)),be++,q&&be>q))break}if(nt.size>(s?64:44)){for(let[xe,zt]of nt)if(!Ae.has(xe)&&(Gt(zt),nt.delete(xe),nt.size<=(s?56:38)))break}return be}let J=ci(new xn({vertexColors:!0,shadowSide:tn}),"std",{value:0}),kt=ci(new xn({vertexColors:!0,shadowSide:tn}),"std",{value:1}),mt={},It=[],R=(q,rt)=>mt[q]||=(()=>{let dt=rt();return{g:dt.done(),sub:(dt.subs||[]).map(ut=>({g:ut.g.done(),p:ut.p,m:ut.m,ax:Li(...ut.ax),sp:ut.sp})),ates:(dt.fires||[]).map(ut=>ut.slice())}})(),lt=new Map;function Ot(q,rt,dt,ut,et,_t,Et){let re=new Nn,Bt=Et?kt:J,be=new Ue(ut.g,Bt),Ae=[];be.castShadow=be.receiveShadow=!0,re.add(be);for(let ce of ut.sub){let ye=new Ue(ce.g,Bt);ye.position.copy(ce.p);let oe=Li(0,0,0),ee=new hn,we=Li(1,1,1);ce.m.decompose(oe,ee,we),ye.scale.copy(we),ye.quaternion.copy(ee),ye.castShadow=!0,re.add(ye),Ae.push([ye,ce.ax,ce.sp])}let xe=wn(rt,dt),zt=Sn(dt);return re.position.set(xe,Math.max(0,V(xe,zt))+.03,zt),re.rotation.y=_t,re.scale.setScalar(et),u.add(re),{g:re,sp:Ae,X:xe,Z:zt,y:re.position.y,s:et,ates:ut.ates}}let ve=q=>{let rt=t.lv(q,"main")||1;return rt<5?4:rt<10?9:rt<15?13:rt<18?17:20};function St(){let q=ln(Q.d*.9+24,60,175),rt=Math.min(x,Math.ceil(-(Q.z-q)/Vi)),dt=Math.max(-x,Math.floor(-(Q.z+q)/Vi)),ut=new Set;for(let et=dt;et<=rt;et++)for(let _t=Math.max(-x,Math.floor((Q.x-q)/qn)-1);_t<=Math.min(x,Math.ceil((Q.x+q)/qn));_t++){let Et=wn(_t,et),re=Sn(et);if(Math.hypot(Et-Q.x,re-Q.z)>q)continue;let Bt=t.id(_t,et),be=e.V[Bt],Ae=F(_t,et),xe=null,zt,ce=1,ye=0,oe=i(_t,et,p),ee=oe[0]>.5,we=ee?0:oe[1]>.5?1:2;if(be&&be.kind==="v"){let Xe=ve(be),Ft=be.tr<3?be.tr:0;xe="koy"+Ft+Xe,zt=()=>so(Ft,Xe),ce=.47+Xe*.003}else if(Ae.k==="npc"){let Xe=Ae.L;if(Xe<4)xe="kamp"+(we===1?1:0),zt=()=>ro(we===1?1:0),ce=.78;else if(Xe<7)xe="burc"+(we===1?1:0),zt=()=>a2(we===1?1:0),ce=.82;else{let Ft=we===1?1:0,Me=Xe>8?17:9;xe="kale"+Ft+Me,zt=()=>so(Ft,Me),ce=.44}ye=(Ii(_t,et)-.5)*.8}else if(Ae.k==="oasis"){let Xe=Ae.o;if(Xe===4)xe="harabe",zt=r2,ce=.95;else{let Ft=["f0","f2","f4","f6"][Xe];xe=Ft+we,zt=()=>Ms(Ft,we,9,4.2),ce=.95}ye=(Ii(_t,et)-.5)*.5}else continue;ut.add(Bt);let Ve=lt.get(Bt);Ve&&Ve.id===xe&&Ve.kr===ee||(Ve&&u.remove(Ve.g),lt.set(Bt,Object.assign(Ot(Bt,_t,et,R(xe,zt),ce,ye,ee),{id:xe,kr:ee})))}for(let[et,_t]of lt)ut.has(et)||(u.remove(_t.g),lt.delete(et))}let fe=[],Xt=q=>{let rt=q&1;return[[1,0],[rt,-1],[rt-1,-1],[-1,0],[rt-1,1],[rt,1]]},Lt=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map(q=>q.map(rt=>[Math.cos(rt*Math.PI/180)*qn/1.7320508,Math.sin(rt*Math.PI/180)*qn/1.7320508])),E="";function T(){let q={};for(let ut in e.V){let et=e.V[ut];if(et.o==="npc"||!et.o)continue;let[_t,Et]=t.xy(ut),re=et.kind==="v"?[[_t,Et],...Xt(Et).map(([be,Ae])=>[_t+be,Et+Ae])]:[[_t,Et]],Bt=e.rel(et.o);for(let be of re){let Ae=t.id(...be);(!q[Ae]||be[0]===_t&&be[1]===Et)&&(q[Ae]=[et.o,Bt])}}let rt=Object.entries(q).map(ut=>ut[0]+ut[1][1]+ut[1][0].slice(0,4)).sort().join();if(rt===E)return;E=rt;for(let ut of fe.splice(0))u.remove(ut),ut.geometry.dispose(),ut.material.dispose();let dt={};for(let ut in q){let[et,_t]=t.xy(ut),[Et,re]=q[ut],Bt=dt[re]||={p:[],u:[],i:[]},be=wn(et,_t),Ae=Sn(_t);Xt(_t).forEach(([xe,zt],ce)=>{let ye=q[t.id(et+xe,_t+zt)];if(ye&&ye[0]===Et)return;let[oe,ee]=Lt[ce],we=6;for(let Ve=0;Ve<=we;Ve++){let Xe=Ve/we,Ft=hs(oe[0],ee[0],Xe),Me=hs(oe[1],ee[1],Xe);for(let Ee of[.985,.84]){let Te=be+Ft*Ee,an=Ae+Me*Ee;Bt.p.push(Te,X(Te,an)+.2,an),Bt.u.push(Ee>.9?1:0,Xe*qn*.577)}if(Ve){let Ee=Bt.p.length/3-4;Bt.i.push(Ee,Ee+1,Ee+2,Ee+1,Ee+3,Ee+2)}}})}for(let ut in dt){let et=new kn,_t=dt[ut];et.setAttribute("position",new Qe(_t.p,3)),et.setAttribute("uv",new Qe(_t.u,2)),et.setIndex(_t.i);let Et=new Ue(et,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:me.time,uC:{value:new jt(s2[ut])}},{side:tn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Et.renderOrder=2,Et.frustumCulled=!1,u.add(Et),fe.push(Et)}}let $=(()=>{let q=new kn,rt=[],dt=[],ut=[],et=48;for(let Et=0;Et<=et;Et++)for(let re of[0,1])if(rt.push(0,0,0),dt.push(re,Et/et),Et&&re){let Bt=Et*2;ut.push(Bt-2,Bt-1,Bt,Bt-1,Bt+1,Bt)}q.setAttribute("position",new Qe(rt,3)),q.setAttribute("uv",new Qe(dt,2)),q.setIndex(ut);let _t=new Ue(q,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:me.time},{side:tn,depthTest:!1}));return _t.renderOrder=3,_t.frustumCulled=!1,_t.visible=!1,u.add(_t),_t})(),Dt=null,Ct=q=>{if(q===Dt||(Dt=q,$.visible=!!q,!q))return;let[rt,dt]=t.xy(q),ut=wn(rt,dt),et=Sn(dt),_t=$.geometry.attributes.position;for(let Et=0;Et<=48;Et++){let re=Math.min(5,Et/8|0),Bt=Et/8-re,[be,Ae]=Lt[re],xe=hs(be[0],Ae[0],Bt),zt=hs(be[1],Ae[1],Bt);[.78,.97].forEach((ce,ye)=>_t.setXYZ(Et*2+ye,ut+xe*ce,X(ut+xe*ce,et+zt*ce)+.25,et+zt*ce))}_t.needsUpdate=!0},qt={},Jt=(q,rt)=>{let dt=q+">"+rt;if(qt[dt])return qt[dt];let[ut,et]=t.xy(q),[_t,Et]=t.xy(rt),re=(ee,we)=>{if(!t.inW(ee,we))return 99;let Ve=t.id(ee,we);if(Ve===q||Ve===rt)return 1;let Xe=F(ee,we);return(Xe.k==="lake"?14:Xe.k==="mount"?5:Xe.k==="npc"||Xe.k==="oasis"?4:Xe.k==="wood"?1.5:1)+(e.V[Ve]&&e.V[Ve].kind==="v"?5:0)},Bt={[q]:0},be={},Ae=[[0,ut,et]],xe=(ee,we)=>Math.hypot(wn(ee,we)-wn(_t,Et),Sn(we)-Sn(Et))/qn*.98,zt=0;for(;Ae.length&&zt++<2600;){let ee=0;for(let Ft=1;Ft<Ae.length;Ft++)Ae[Ft][0]<Ae[ee][0]&&(ee=Ft);let[,we,Ve]=Ae.splice(ee,1)[0],Xe=t.id(we,Ve);if(Xe===rt)break;for(let[Ft,Me]of Xt(Ve)){let Ee=we+Ft,Te=Ve+Me,an=t.id(Ee,Te),Ne=Bt[Xe]+re(Ee,Te);Ne<(Bt[an]??1e9)&&(Bt[an]=Ne,be[an]=Xe,Ae.push([Ne+xe(Ee,Te),Ee,Te]))}}let ce=[];for(let ee=rt;ee;ee=be[ee]){let[we,Ve]=t.xy(ee);if(ce.push([wn(we,Ve),Sn(Ve)]),ee===q)break}ce.reverse(),ce.length<2&&(ce=[[wn(ut,et),Sn(et)],[wn(_t,Et),Sn(Et)]]);let ye=[];for(let ee=0;ee<ce.length-1;ee++)for(let we=0;we<6;we++)ye.push([hs(ce[ee][0],ce[ee+1][0],we/6),hs(ce[ee][1],ce[ee+1][1],we/6)]);ye.push(ce[ce.length-1]);for(let ee=0;ee<14;ee++)ye=ye.map((we,Ve)=>Ve&&Ve<ye.length-1?[(ye[Ve-1][0]+2*we[0]+ye[Ve+1][0])/4,(ye[Ve-1][1]+2*we[1]+ye[Ve+1][1])/4]:we);let oe=new yc(ye);return oe.bas=5.4,oe.son=oe.u-6.2,oe.son<oe.bas+1&&(oe.bas=oe.u*.3,oe.son=oe.u*.7),qt[dt]=oe},yt={},U={},st=(q,rt)=>{let dt="u"+q+rt;return yt[dt]?yt[dt]:(U[dt]||(U[dt]=os(dt+".bin?v="+r).then(ut=>{let et=yt[dt]=new Ci(ut,{max:140,boya:1,kb:.012,ts:xr});u.add(et.mesh)}).catch(ut=>{console.error(ut),setTimeout(()=>delete U[dt],4e3)})),null)},gt={},L=q=>gt[q]||=(()=>{let rt=new Vn(oo(q),J,40),dt=rt.geometry.getAttribute("fx");return rt.count=0,rt.castShadow=!0,rt.receiveShadow=!0,rt.frustumCulled=!1,u.add(rt),rt})(),B=ci(new xn({vertexColors:!0}),"inst",{value:0}),N=new Map,Y=.92;function bt(q){let rt=q.tr>2?0:q.tr||0,dt=q.o!==e.uid&&e.rel(q.o)!=="ally",ut=q.o===e.uid?ao[rt]:dt?Pd:$e("#4fae5a"),et=[],_t=q.u||[],Et=t.sum(_t),re=0,Bt=(zt,ce,ye,oe,ee={})=>{for(let we=0;we<ce;we+=ye){let Ve=Math.min(ye,ce-we);for(let Xe=0;Xe<Ve;Xe++)et.push({tp:zt,w:(Xe-(Ve-1)/2)*(ee.ar||1.02),b:re,tr:rt,c:ut,t:Math.random()*2,s:Y*(.96+Math.random()*.08)*(ee.s||1),a:null,...ee.ek});re+=oe}};if(q.k==="trd"){for(let zt=0;zt<Math.min(4,q.mc||1);zt++)Bt("koy",2,2,1.7,{ar:1.7}),Bt("*yuk",1,1,2.6);return et}if(dt)return q.k==="sco"?Bt("cav",1,1,2):(Bt("cav",1,1,2,{s:1.1}),Bt("inf",9,3,1.15)),et;let be=Et>=12&&q.k!=="sco"&&q.k!=="set";(q.h||be)&&Bt("cav",1,1,2.1,{s:1.16});let Ae=1+2.4*Math.log2(1+Et/5),xe=zt=>_t[zt]?Math.max(1,Math.round(Ae*Math.sqrt(_t[zt]/Et))):0;return _t[2]&&Bt("cav",Math.min(9,xe(2)),3,2,{ar:1.35}),_t[3]&&Bt("eli",Math.min(9,xe(3)),3,1.15),_t[0]&&Bt("inf",Math.min(12,xe(0)),4,1.05),_t[1]&&Bt("arc",Math.min(12,xe(1)),4,1.05),_t[4]&&Bt("cav",Math.min(2,xe(4)),1,1.9,{s:.92}),_t[7]&&Bt("eli",Math.min(2,_t[7]),1,1.3,{s:1.15}),_t[8]&&(Bt("kad",Math.min(3,_t[8]),3,1.1),Bt("koy",Math.min(3,_t[8]),3,1.2),Bt("*yuk",1,1,2.6)),_t[5]&&Bt("*ram",Math.min(3,Math.ceil(_t[5]/8)),1,3.2),_t[6]&&Bt("*cat",Math.min(3,Math.ceil(_t[6]/8)),1,3.2),q.k==="ret"&&q.r&&t.sum(q.r)>0&&(re+=.6,Bt("*yuk",t.sum(q.r)>1500?2:1,1,2.6)),et.length||Bt("cav",1,1,1),et}let Rt=(q,rt)=>{let dt=new kn,ut=[],et=[],_t=[],Et=Math.ceil((q.son-q.bas)/1.1);for(let Bt=0;Bt<=Et;Bt++){let be=q.bas+(q.son-q.bas)*Bt/Et,[Ae,xe,zt]=q.at(be),ce=Math.cos(zt)*.5,ye=-Math.sin(zt)*.5;for(let oe of[-1,1]){let ee=Ae+ce*oe,we=xe+ye*oe;ut.push(ee,X(ee,we)+.22,we),et.push(oe*.5+.5,be)}if(Bt){let oe=Bt*2;_t.push(oe-2,oe-1,oe,oe-1,oe+1,oe)}}dt.setAttribute("position",new Qe(ut,3)),dt.setAttribute("uv",new Qe(et,2)),dt.setIndex(_t);let re=new Ue(dt,f.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:me.time,uC:{value:new jt(rt)},uB:{value:0}},{side:tn,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return re.renderOrder=2,re.frustumCulled=!1,u.add(re),re},Kt=(q,rt)=>"atk raid sco boss".includes(q.k)?rt?"#ff9b3d":"#ff3b2a":q.k==="trd"?"#7be04a":q.k==="ret"?"#ffe27a":q.k==="set"?"#e9f3ff":"#6fc6ff";function Tt(){let q=Date.now(),rt=new Set;for(let dt of e.moves()){let ut=e.V[dt.to],et=dt.o===e.uid,_t=ut&&ut.o===e.uid;if(!et&&!_t&&e.rel(dt.o)!=="ally")continue;rt.add(dt.id);let Et=N.get(dt.id);if(!Et){let re=Jt(dt.from,dt.to);Et={m:dt,y:re,L:bt(dt),ser:Rt(re,Kt(dt,et)),me:et},N.set(dt.id,Et)}Et.m=dt}for(let[dt,ut]of N)rt.has(dt)||(u.remove(ut.ser),ut.ser.geometry.dispose(),ut.ser.material.dispose(),N.delete(dt),"atk raid boss".includes(ut.m.k)&&q-ut.m.arr<9e3&&Vt(ut.m.to))}let Ht=[],Vt=q=>{let[rt,dt]=t.xy(q);Ht.push({x:wn(rt,dt),z:Sn(dt),t:0})},it=null;function de(){let q=e.boss&&e.boss(),rt=q&&!q.dead?q.k:null;if(it&&(it.key!==rt||it.ty!==q.ty)&&(it.K&&(u.remove(it.K.mesh),it.K.mesh.geometry.dispose()),it=null),rt&&!it){let[dt,ut]=t.xy(rt),et=wn(dt,ut),_t=Sn(ut);it={key:rt,ty:q.ty,x:et,z:_t,y:Math.max(0,V(et,_t)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let Et=it;os("bos"+q.ty+".bin?v="+r).then(re=>{it===Et&&(Et.K=new Ci(re,{max:1,...Gi[q.ty]}),u.add(Et.K.mesh))}).catch(re=>console.error(re))}}let Re=new Js(u,f.smat,s?520:300),Q={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},te=x*qn+4,$t=x*Vi+4,pe=()=>{Q.td=ln(Q.td,26,165),Q.tx=ln(Q.tx,-te,te),Q.tz=ln(Q.tz,-$t,$t),Q.tp=ln(Q.tp,.55,1.3)},ae=0,Ge=0,Oe=0,un=0,_n=null,Pn=0,De=new Map,cn=(q,rt)=>{let dt=2*Math.tan(d.fov*Math.PI/360)*Q.d/h.clientHeight,ut=-q*dt,et=-rt*dt/Math.sin(Q.p),_t=Math.sin(Q.a),Et=Math.cos(Q.a);return[ut*Et+et*_t,-ut*_t+et*Et]};h.addEventListener("pointerdown",q=>{if(ae){try{h.setPointerCapture(q.pointerId)}catch{}De.set(q.pointerId,[q.clientX,q.clientY]),De.size===1&&(Ge=0),Oe=un=0,_n=null}}),h.addEventListener("pointermove",q=>{let rt=De.get(q.pointerId);if(!rt||!ae)return;let dt=[q.clientX,q.clientY];if(De.size===1){let ut=dt[0]-rt[0],et=dt[1]-rt[1];if(Ge+=Math.abs(ut)+Math.abs(et),Ge<7)return;if(Pn||(Pn=1,o&&o("moved")),q.buttons===2||q.shiftKey)Q.ta-=ut*.006,Q.tp+=et*.004;else{let[_t,Et]=cn(ut,et);Q.tx+=_t,Q.tz+=Et,Q.x+=_t,Q.z+=Et,Oe=_t,un=Et}}else{Ge=99;let ut=[...De.entries()].find(([xe])=>xe!==q.pointerId)[1],et=Math.hypot(rt[0]-ut[0],rt[1]-ut[1]),_t=Math.hypot(dt[0]-ut[0],dt[1]-ut[1]),Et=Math.atan2(rt[1]-ut[1],rt[0]-ut[0]),re=Math.atan2(dt[1]-ut[1],dt[0]-ut[0]);et>8&&_t>8&&(Q.td*=et/_t);let Bt=re-Et;Bt>3&&(Bt-=vr),Bt<-3&&(Bt+=vr),Q.ta+=Bt;let[be,Ae]=cn((dt[0]-rt[0])/2,(dt[1]-rt[1])/2);Q.tx+=be,Q.tz+=Ae}De.set(q.pointerId,dt),pe()});let fn=Li(0,0,0),Ln=(q,rt,dt)=>(fn.set(q,rt,dt).project(d),[(fn.x*.5+.5)*h.clientWidth,(-fn.y*.5+.5)*h.clientHeight,fn.z]),si=new La,Rs=new ke,co=(q,rt)=>{Rs.set(q/h.clientWidth*2-1,1-rt/h.clientHeight*2),si.setFromCamera(Rs,d);let dt=si.ray.origin,ut=si.ray.direction;if(ut.y>-.02)return null;let et=0,_t=0;for(let Et=0;Et<4;Et++)_t=(et-dt.y)/ut.y,et=Math.max(0,X(dt.x+ut.x*_t,dt.z+ut.z*_t));return[dt.x+ut.x*_t,dt.z+ut.z*_t]},ho=q=>{if(De.has(q.pointerId)){if(De.delete(q.pointerId),De.size||(Pn=0),ae&&q.type==="pointerup"&&Ge<7&&!De.size){let rt=h.getBoundingClientRect(),dt=q.clientX-rt.left,ut=q.clientY-rt.top,et=null;if(it){let _t=Ln(it.x,it.y+3.5,it.z),Et=Ln(it.x+4*Math.cos(Q.a),it.y+3.5,it.z-4*Math.sin(Q.a));Math.hypot(dt-_t[0],(ut-_t[1])*.8)<Math.max(26,Math.hypot(Et[0]-_t[0],Et[1]-_t[1]))&&(et=it.key)}if(!et){let _t=co(dt,ut);if(_t){let[Et,re]=Wt(..._t);t.inW(Et,re)&&(et=t.id(Et,re))}}et&&a(et)}De.size&&(Ge=99)}};h.addEventListener("pointerup",ho),h.addEventListener("pointercancel",ho),h.addEventListener("wheel",q=>{ae&&(Q.td*=Math.exp(q.deltaY*.0012),pe())},{passive:!0});let ca=()=>{let q=h.clientWidth,rt=h.clientHeight;!q||!rt||(d.aspect=q/rt,d.fov=q<rt?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>ae&&ca()).observe(h),ca();let uo=()=>{let q=me.night.value,rt=new jt("#c9dde6").lerp(new jt("#142240"),q);u.background.copy(rt),u.fog.color.copy(rt),cs.fg.value.copy(rt),f.WU.fg.value.copy(rt),f.WU.w0.value.set("#1f7a9c"),f.WU.w1.value.set("#5cc0c8"),g.color.set("#fff0d2").lerp(new jt("#7fa4ff"),q),g.intensity=3.1*(1-q)+1.7*q,_.intensity=1.75*(1-q)+1.35*q,_.color.set("#d2e8ff").lerp(new jt("#5a76c8"),q),_.groundColor.set("#a09a62").lerp(new jt("#28305a"),q),y.intensity=.45*(1-q)+.05*q},Mr=-1,A=0,K=0,vt=0,ct=0,ft=0,ie=new Fe,ge=new hn,se=Li(0,1,0),le=Li(1,1,1),Se=Li(0,0,0),Ce=(q,rt)=>{let dt=Math.hypot(q-Q.x,rt-Q.z),ut=Q.d*.75+12;return dt>ut?0:(1-(dt/ut)**2)*ln(1.25-Q.d/170,.25,1)};function qe(q,rt,dt){let ut=l?l():0;if(Math.abs(ut-me.night.value)>.002&&(me.night.value+=(ut-me.night.value)*Math.min(1,q*2.2)),Math.abs(Mr-me.night.value)>.004&&(Mr=me.night.value,uo()),vn.uT.value=dt,vn.uN.value=me.night.value,_n){_n.t+=q/_n.s;let Ft=Math.min(1,_n.t),Me=Ft*Ft*(3-2*Ft);Q.tx=Q.x=hs(_n.x0,_n.x1,Me),Q.tz=Q.z=hs(_n.z0,_n.z1,Me),Ft>=1&&(_n=null)}else De.size||(Q.tx+=Oe,Q.tz+=un,Oe*=.92,un*=.92);pe();let et=1-Math.exp(-q*10);for(let Ft of["x","z","d","a","p"])Q[Ft]+=(Q["t"+Ft]-Q[Ft])*et;let _t=hs(1.12,.78,pn(120,30,Q.d)),Et=Math.min(Q.p,1.3),re=Math.cos(Et)*Q.d,Bt=Math.max(0,X(Q.x,Q.z))*.4+.6;d.position.set(Q.x+Math.sin(Q.a)*re,Bt+Math.sin(Et)*Q.d,Q.z+Math.cos(Q.a)*re),d.lookAt(Q.x,Bt,Q.z),d.updateMatrixWorld(),(A-=q)<0&&(A=.35,St(),Tt(),de(),T(),H()),pt(0);for(let Ft in yt)yt[Ft].bas();let be={},Ae=Date.now(),xe=0;for(let Ft of N.values()){let Me=ln((Ae-Ft.m.dep)/Math.max(1,Ft.m.arr-Ft.m.dep),0,1),Ee=hs(Ft.y.bas,Ft.y.son,Me);Ft.ser.material.uniforms.uB.value=Ee;let Te=Ft.y.at(Ee);if(Ft.px=Te[0],Ft.pz=Te[1],!(Math.abs(Te[0]-Q.x)+Math.abs(Te[1]-Q.z)>Q.d*1.3+30)){xe=Math.max(xe,Ce(Te[0],Te[1])*(Ft.me?.5:.35));for(let Ne of Ft.L){let[Zn,ri,Mi]=Ft.y.at(Ee-Ne.b),Hi=Zn+Math.cos(Mi)*Ne.w,us=ri-Math.sin(Mi)*Ne.w,Is=X(Hi,us);Ne.a==null&&(Ne.a=Mi);let Qs=Mi-Ne.a;if(Qs=Math.atan2(Math.sin(Qs),Math.cos(Qs)),Ne.a+=Qs*Math.min(1,q*5),Ne.t+=q,Ne.tp[0]==="*"){let tr=Ne.tp.slice(1),br=L(tr);br.material=B;let hu=be[tr]=be[tr]||0;hu<40&&(br.setMatrixAt(hu,ie.compose(Se.set(Hi,Is,us),ge.setFromAxisAngle(se,Ne.a),le.setScalar(.8))),be[tr]++);continue}let fo=st(Ne.tr,Ne.tp);fo&&fo.ekle(Hi,Is,us,Ne.a,Ne.s,"yur",Ne.t*1.1,"yur",0,0,[Ne.c.r,Ne.c.g,Ne.c.b],0)}if(Math.random()<q*5){let Ne=Ft.L[Math.random()*Ft.L.length|0],[Zn,ri]=Ft.y.at(Ee-Ne.b);Re.at(Zn+_i(.6),X(Zn,ri)+.2,ri+_i(.6),_i(.4),.5,_i(.4),.4,1.4,1.3,O(Zn,ri)[4]>.5?We.kar:We.toz,.28,0,0,1)}}}for(let Ft in gt)gt[Ft].count=be[Ft]||0,be[Ft]&&(gt[Ft].instanceMatrix.needsUpdate=!0);for(let Ft in yt)yt[Ft].son();for(let Ft=Ht.length-1;Ft>=0;Ft--){let Me=Ht[Ft];if(Me.t+=q,Me.t>4){Ht.splice(Ft,1);continue}if(Math.random()<q*40){let Ee=Math.random()*vr,Te=4+Math.random()*3;Re.at(Me.x+Math.sin(Ee)*Te,.8,Me.z+Math.cos(Ee)*Te,_i(2),1.5,_i(2),.8,2.6,1,Math.random()<.3?We.ates:We.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<q*5&&zn.cal("kilic"+(Math.random()*3|0),Ce(Me.x,Me.z)*.5)}if(it&&it.K){let Ft=it.K,Me=Ft.sure(it.k),Ee=it.t/Me;it.t+=q,it.t0+=q,it.bl=Math.max(0,it.bl-q/.28);let Te=it.t/Me;it.k==="ulu"&&Te>.12&&Ee<=.12&&zn.cal("kuk"+it.ty,Ce(it.x,it.z)*.8);let an=Ne=>{it.k0=it.k,it.t0=it.t,it.bl=1,it.k=Ne,it.t=0};it.k!=="dur"&&Te>=1&&an("dur"),it.k==="dur"&&(it.next-=q)<0&&(an(Math.random()<.55?"ulu":"sal"),it.next=7+Math.random()*8),Ft.bas(),Ft.ekle(it.x,it.y-(it.ty===4?.2:0),it.z,it.a,1.02,it.k,it.t,it.k0,it.t0,it.bl,null,0),Ft.son()}for(let Ft of lt.values())for(let[Me,Ee,Te]of Ft.sp)Me.rotateOnAxis(Ee,Te*q);if((K-=q)<0){K=.07;for(let Ft of lt.values())if(Ft.ates.length&&Math.abs(Ft.X-Q.x)+Math.abs(Ft.Z-Q.z)<Q.d*.9)for(let Me of Ft.ates.slice(0,3))Re.at(Ft.X+Me[0]*Ft.s+_i(.1),Ft.y+Me[1]*Ft.s,Ft.Z+Me[2]*Ft.s+_i(.1),_i(.2),1.3,_i(.2),.4*(Me[3]||1),.1,.5,We.ates,.8,.85,-.5,.5)}let zt=O(Q.x,Q.z),ce=zt[4],ye=zt[5];for(vt+=q*(ce>.5?26:0);vt>1;){vt--;let Ft=Q.d*.42;Re.at(Q.x+_i(Ft),7+Math.random()*7,Q.z+_i(Ft),1.2+_i(.6),-3,.6,.18,.18,4,We.kar,.95,0,0,0)}if(Re.kare(q),(ct-=q)<0){ct=.25;let Ft=me.night.value;zn.dongu("d_ordu",xe),zn.dongu("d_ruzgar",ln(.1+ce*.35+ye*.18+(Q.d-90)*.002,.05,.5)),zn.dongu("d_kus",(1-ce)*(1-ye*.7)*(1-Ft)*.3),zn.dongu("d_gece",(1-ce)*Ft*.3)}let oe=ln(Q.d*.62,24,78),ee=oe*2/M*4,we=Math.round(Q.x/ee)*ee,Ve=Math.round(Q.z/ee)*ee,Xe=g.shadow.camera;Math.abs(Xe.right-oe)>2&&(Xe.left=-oe,Xe.right=oe,Xe.top=oe,Xe.bottom=-oe,Xe.near=10,Xe.far=260,Xe.updateProjectionMatrix()),g.target.position.set(we,0,Ve),g.position.set(we,0,Ve).addScaledVector(Ld,130),In.uSD.value.copy(Ld).transformDirection(d.matrixWorldInverse),vn.uSD.value.copy(In.uSD.value),c.render(u,d),ft=rt}let _e=0,ze={kare:qe,C:Q,scr:Ln,lim:pe,secim:Ct,altigen:Wt,yer:V,zem:X,MV:N,YP:lt,sc:u,cam:d,isik:uo,toz:Re,merkez:()=>Wt(Q.x,Q.z),bosss:()=>it,git(q,rt,dt=1){let[ut,et]=t.xy(q);if(Oe=un=0,_n=null,Q.tx=wn(ut,et),Q.tz=Sn(et)+1,rt&&(Q.td=rt),pe(),dt)for(let _t of["x","z","d"])Q[_t]=Q["t"+_t]},suz(q,rt){_n={x0:Q.x,z0:Q.z,x1:q,z1:rt,t:0,s:.75}},goster(q){ae=q,De.clear(),Oe=un=0,q?(_e=me.snow.value,me.snow.value=0,c.shadowMap.autoUpdate=!0,Mr=-1,ca(),n.alt(ze)):(me.snow.value=_e,zn.dongu("d_ordu",0),n.alt(null))},hazirla(q){return pt(q)}};return ze}var Nd=(n,t,e)=>new tt(n,t,e),lu=6.28318,Es=(n,t,e)=>n+(t-n)*e,_r=n=>(n=ln(n,0,1),n*n*(3-2*n)),Ye=(n=1)=>(Math.random()-.5)*2*n,kd=Nd(-40,78,46).normalize(),o2=$e("#b03226"),Ud=[{a:[1,0,0,0],t:["cam","cam","hus","ikiz"],k:1,f:"#cfe0ec"},{a:[0,1,0,0],t:["hurma","palm","akasya","yuka"],k:0,f:"#ecd9b0"},{a:[0,0,0,.6],t:["mese","cam","akhus","ulu"],k:0,f:"#c5dfe0"},{a:[0,0,0,.9],t:["uvez","mese","kuru","uvez"],k:0,f:"#d8c8b0"},{a:[0,0,1,0],t:["kuru","kuru"],k:0,f:"#6a4a40"},{a:[0,0,0,1],t:["ulu","mese","sogut","cam"],k:0,f:"#a9c8a8"},{a:[1,0,0,0],t:["kuru","cam","hus"],k:1,f:"#bcd8ee"},{a:[0,1,0,0],t:["akasya","kuru","yuka"],k:0,f:"#eccf96"},{a:[0,.75,0,.3],t:["palm","hurma","palm"],k:0,f:"#a8d4dc",su:1}];async function Fd(n,{E:t,q:e=1,v:i="0"}){await ws("canli.webp?v="+i);let{re:s,ic:r}=n,a=new Ti,o=new yn(34,.5,1,260);a.background=new jt("#a9d3ee"),a.fog=new Ji("#c5dfeb",60,170);let l=new ti("#fff0d0",3.1),c=new Ai("#cfe6ff","#a08c5c",1.7),f=new ti("#ffd9a8",.7),h=new Vs("#ff8a3a",0,26,1.6);l.castShadow=!0,l.shadow.mapSize.set(e?2048:1024,e?2048:1024),Object.assign(l.shadow.camera,{left:-17,right:17,top:24,bottom:-24,near:10,far:150}),l.shadow.bias=-6e-4,l.shadow.normalBias=.05,l.position.copy(kd).multiplyScalar(80),f.position.set(30,26,-50),a.add(l,l.target,c,f,h);let u=document.createElement("canvas");u.width=u.height=256;let d=u.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,256,256);let p=80,x=(pt,J,kt,mt,It)=>{d.save(),d.translate((pt+p)*1.6,(J+p)*1.6),d.scale(kt*1.6,mt*1.6);let R=d.createRadialGradient(0,0,0,0,0,1);R.addColorStop(0,`rgba(255,0,0,${It})`),R.addColorStop(.6,`rgba(255,0,0,${It*.8})`),R.addColorStop(1,"rgba(255,0,0,0)"),d.fillStyle=R,d.beginPath(),d.arc(0,0,1,0,lu),d.fill(),d.restore()};x(0,1,10,13,.75),x(0,26,5,26,.6),x(0,-20,5,20,.6);let m=new Qi(u);m.colorSpace=ei;let g=Mc(m,p),_=(pt,J)=>{let kt=Math.hypot(pt/11,(J-2)/22);return pn(.9,1.7,kt)*((ls(pt*.07+3,J*.07)-.25)*7+pn(1.5,3.2,kt)*7*Pi(pt*.04,J*.04+7))},y=ci(new xn({vertexColors:!0,shadowSide:tn}),"std",{value:0}),M=ci(new xn({vertexColors:!0,shadowSide:tn}),"std",{value:1}),w=new Js(a,r.smat,e?520:260),b={},v=null;function S(pt){if(v&&a.remove(v.g),b[pt]){v=b[pt],a.add(v.g);return}let J=Ud[pt]||Ud[2],kt=new Nn,mt=new En(150,170,90,100).rotateX(-Math.PI/2).translate(0,0,-14),It=mt.attributes.position,R=new Float32Array(It.count*4);for(let fe=0;fe<It.count;fe++){let Xt=It.getX(fe),Lt=It.getZ(fe),E=_(Xt,Lt);J.su&&(E-=pn(-17,-23,Lt)*5),It.setY(fe,E);let T=pt===4?pn(.35,.6,Pi(Xt*.09+5,Lt*.09))*pn(.8,1.2,Math.hypot(Xt/9,(Lt-2)/18)):0;R.set(pt===4?[0,0,.2+T*.8,0]:J.a,fe*4)}mt.setAttribute("aw",new en(R,4)),mt.computeVertexNormals();let lt=new Ue(mt,g);if(lt.receiveShadow=!0,kt.add(lt),J.su){let fe=new En(150,80,40,24).rotateX(-Math.PI/2).translate(0,-.42,-58),Xt=fe.attributes.position,Lt=new Float32Array(Xt.count);for(let T=0;T<Xt.count;T++)Lt[T]=-.42-(_(Xt.getX(T),Xt.getZ(T))-pn(-17,-23,Xt.getZ(T))*5);fe.setAttribute("dp",new en(Lt,1));let E=new Ue(fe,r.wm);E.renderOrder=1,kt.add(E)}let Ot=li(pt*77+5),ve=[],St=[];for(let fe=0;fe<260;fe++){let Xt=(Ot()-.5)*110,Lt=-72+Ot()*104,E=J.t[Math.floor(Ot()*J.t.length)],T=Ot(),$=Ot();Math.hypot(Xt/11.5,(Lt-2)/23)<1.02||Math.abs(Xt)<6&&Lt<0||Ot()>(J.a[1]>.5?.25:.62)||J.su&&Lt<-14||Lt>22&&Math.abs(Xt)<20||ve.push([E,Xt,_(Xt,Lt)-.1,Lt,As[E][2]*(.75+T*.4),$<.5?1:-1,.85+$*.2,J.k])}ve.length&&kt.add(js(ve));for(let fe=0;fe<9;fe++){let Xt=Ot()<.5?-1:1,Lt=Xt*(10+Ot()*9),E=-24+Ot()*44;J.su&&E<-15||St.push(...pr(J.k?["yigin","buz","kayalar"][fe%3]:["kayalar","kutukler","kayalar"][fe%3],Lt,0,E,.9+Ot()*.7,Ot,_))}for(let fe of rs(St,Ot,!0,J.k?ea:na))kt.add(fe);v=b[pt]={g:kt,Y:J,n:pt},a.add(kt)}let I={},C=null,F=(pt,J,kt,mt)=>{if(C&&(a.remove(C),C=null),!J&&!mt)return;let It=mt?"k"+pt:pt+"_"+J,R=I[It]||=(()=>{let St=mt?ro(pt===1?1:0):so(pt,J);return{d:St.done(),s:(St.subs||[]).map(Xt=>[Xt.g.done(),Xt.m])}})(),lt=new Nn,Ot=new Ue(R.d,kt?M:y);Ot.castShadow=Ot.receiveShadow=!0,lt.add(Ot);for(let[St,fe]of R.s){let Xt=new Ue(St,kt?M:y);Xt.applyMatrix4(fe),Xt.castShadow=!0,lt.add(Xt)}let ve=mt?1.9:1.75;lt.scale.setScalar(ve),lt.position.set(0,0,mt?-26:-37.5),a.add(lt),C=lt},z={},O={},V={},X=(pt,J)=>z[pt]?z[pt]:(O[pt]||(O[pt]=os(pt+".bin?v="+i).then(kt=>{let mt=z[pt]=new Ci(kt,{max:90,boya:1,kb:.012,ts:xr,...J});a.add(mt.mesh)}).catch(kt=>{console.error(kt),setTimeout(()=>delete O[pt],4e3)})),null),ht=r.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float r=length(vU); float a=smoothstep(.98,.9,r)*smoothstep(.66,.88,r); float b=smoothstep(.95,.2,r)*.25; float k=.7+.3*sin(atan(vU.y,vU.x)*8.+uT*2.); gl_FragColor=vec4(1.,.82,.36,a*k*.95+b);
#include <colorspace_fragment>
}`,{uT:me.time},{depthWrite:!1}),k=[0,1].map(()=>{let pt=new Ue(new En(3.4,3.4).rotateX(-Math.PI/2),ht);return pt.renderOrder=3,pt.visible=!1,a.add(pt),pt}),at=new Ea(.025,.025,.95,5).rotateX(Math.PI/2),P=new Vn(at,new Wr({color:"#e9d6a8"}),90);P.frustumCulled=!1,P.count=0,a.add(P);let D=new Vn(new or(.42,1),new xn({color:"#7a7670"}),12);D.castShadow=!0,D.frustumCulled=!1,D.count=0,a.add(D);let ot=[],Mt=[],Ut=new $n,H={},Nt=pt=>H[pt]||=(()=>{let J=new Vn(oo(pt),ci(new xn({vertexColors:!0}),"inst",{value:0}),6);return J.castShadow=!0,J.frustumCulled=!1,J.count=0,a.add(J),J})(),At=["inf","arc","cav","eli","cav","ram","cat","eli","koy"],Qt=["hyaban","hkurt","hayi","bos1"],nt=null;function G(pt){let J=pt.bs,kt=li(Math.floor(pt.r.t%99991)+3);S(J?4+J.ty:Math.min(3,pt.sc));let mt=!J&&!pt.oasis&&pt.r.k!=="adv";F(pt.R.d&&pt.R.d.tr<3?pt.R.d.tr:0,mt&&pt.wall?pt.wall<6?6:pt.wall<12?11:17:0,v.Y.k,mt&&!pt.wall),nt={B:pt,U:[],bt:0,bk:"dur",bk0:"dur",bt0:0,bbl:0,son:0,cz:0};for(let It of[0,1]){let R=pt.U.filter(Lt=>Lt.side===It),lt=Lt=>Lt.hero?0:Lt.i===3?1:Lt.i===0?2:Lt.i===7?3:Lt.i===2?4:5,Ot=R.filter(Lt=>![1,5,6].includes(Lt.i)).sort((Lt,E)=>lt(Lt)-lt(E)),ve=R.filter(Lt=>Lt.i===1),St=R.filter(Lt=>Lt.i===5||Lt.i===6),fe=It?-1:1,Xt=[0,-2.5,2.5,-4.9,4.9];Ot.forEach((Lt,E)=>{let T=Math.floor(E/5),$=E%5;Lt.X=J?[0,-2.7,2.7,-5,5][$]*(T?.9:1)+(T?1.1:0):Xt[$]+(T%2?1.2:0),Lt.Z=J?(T?6.4:[3.4,2.9,2.9,.7,.7][$])+(T>1?3:0):fe*(2+T*2.7)}),ve.forEach((Lt,E)=>{let T=E%5;Lt.X=Xt[T]*.92,Lt.Z=(J?9.4:fe*7.6)+(It?-1:1)*Math.floor(E/5)*2}),St.forEach((Lt,E)=>{Lt.X=Lt.i===5?E%2?1.6:-1.6:(E%2?1:-1)*(3+Math.floor(E/2)*2),Lt.Z=Lt.i===5&&!It?4.5:J?12.6:fe*11.2});for(let Lt of R){let E=Lt.hero||Lt.i>4?1:Lt.tr>2?Lt.i>1?1:2:Lt.i===2||Lt.i===4?2:e?4:3;for(let T=0;T<E;T++){let $=E===1?0:E===2?(T?.75:-.75)*(Lt.i===2?1:.8):(T%2-.5)*1.15,Dt=E<3?0:((T>>1)-.5)*1.2*fe;nt.U.push({u:Lt,dx:$+(kt()-.5)*.22,dz:Dt+(kt()-.5)*.22,f:kt(),td:Lt.td?Lt.td+kt()*.9:0,h:kt(),a:It?0:Math.PI,s:(Lt.hero?1.22:.96+kt()*.08)*1.02,n:T})}}}nt.isi=pt.L?pt.L.n:0,ot.length=Mt.length=0}let wt=Nd(0,0,0),j=(pt,J,kt,mt,It)=>(wt.set(pt,J,kt).project(o),[(wt.x*.5+.5)*mt,(-wt.y*.5+.5)*It]);function Z(pt,J,kt){let mt=new jt(J.f).lerp(new jt("#142240"),pt);a.background.copy(mt),a.fog.color.copy(mt),cs.fg.value.copy(mt),r.WU.fg.value.copy(mt),l.color.set(kt?"#ffc79a":"#fff0d2").lerp(new jt("#7fa4ff"),pt),l.intensity=3.1*(1-pt)+1.6*pt,c.intensity=1.7*(1-pt)+1.3*pt,c.color.set("#d2e8ff").lerp(new jt("#5a76c8"),pt),c.groundColor.set(kt?"#c0522a":"#a09a62").lerp(new jt("#28305a"),pt),me.night.value=pt,vn.uN.value=pt}let xt=null,Pt=0,Gt=(pt,J,kt)=>{if(!xt||!nt)return;let{B:mt,W:It,H:R}=xt,lt=mt.T,Ot=mt.tC,ve=mt.tE,St=mt.bs;pt=lt<Pt?0:Math.min(.1,lt-Pt),Pt=lt,vn.uT.value=kt,Math.abs((nt.nn??-1)-nt.isi)>.001&&(nt.nn=nt.isi,Z(nt.isi,v.Y,v.n===4));let fe=It/R,Xt=_r(lt/2.8),Lt=(St?41:39)*(fe<.62?.56/Math.max(.42,fe):1)*(fe>.9?.74:1),E=Es(Lt*1.5,Lt,Xt),T=Es(.5,0,Xt)+.16*Math.sin(lt*.21),$=Es(.42,St?.62:.74,Xt),Dt=St?1.2:.4,Ct=St?2.6:.6,qt=mt.shake*.022;o.aspect=fe,o.updateProjectionMatrix(),o.position.set(Math.sin(T)*Math.cos($)*E+Ye(qt),Ct+Math.sin($)*E+Ye(qt),Dt+Math.cos(T)*Math.cos($)*E),o.lookAt(Ye(qt)*.5,Ct,Dt),o.updateMatrixWorld(),In.uSD.value.copy(kd).transformDirection(o.matrixWorldInverse),vn.uSD.value.copy(In.uSD.value);for(let N in z)z[N].bas();let Jt={ram:0,cat:0},yt=0,U={};for(let N of nt.U){let Y=N.u,bt=Y.side?-1:1,Rt=.15+(Y.d0||0)*.7,Kt=ln((lt-Rt)/(Ot-.3-Rt),0,1),Tt=St?!!St.dead:Y.side===(mt.R.win?0:1),Ht=Y.side?mt.oasis?9:17:21,Vt=Y.X+N.dx,it=Y.Z+N.dz+bt*Ht*(1-(Kt*(2-Kt)*.4+Kt*.6)),de=Kt<1?Kt<.75?"kos":"yur":"haz",Re=lt+N.f*3,Q=Y.side?0:Math.PI,te=0;if(St&&Kt>=1&&(Q=Math.atan2(-Vt,-5.5-it)),lt>=Ot-.15&&lt<ve&&!(N.td&&lt>N.td)){let De=lt-Ot;if(mt.none)it-=bt*_r(De/mt.len)*14,de="yur";else if(Y.i===1){let fn=(De+N.f*1.7+1.2)/1.7,Ln=Math.floor(fn);de="sal",Re=(fn-Ln)*1.7,Ln!==N.j&&fn-Ln>.62&&(N.j=Ln,ne(Y,N,Vt,it))}else if(Y.i===5||Y.i===6)de="dur";else{let cn=_r(De/.8),fn=Math.abs(Y.Z)<3||St?0:_r((De-1.2-N.f)/2);it-=bt*(St?.35:1.05*cn+fn*1.9);let Ln=Y.i===2?1.9:1.55,si=(De+N.f*Ln)/Ln,Rs=si-Math.floor(si);de="sal",Re=Rs*Ln,it-=bt*.28*Math.sin(Rs*lu)*.5,Math.random()<pt*.55&&w.at(Vt+Ye(.4),1+Math.random()*.7,it-bt*.6,Ye(2),2+Math.random()*2,Ye(2),.12,.03,.35,We.altin,.95,.9,9,.5),Math.random()<pt*.5&&w.at(Vt+Ye(.5),.2,it,Ye(.6),.7,Ye(.6),.3,1.3,1,v.Y.k?We.kar:We.toz,.35,0,0,1)}}if(lt>=ve&&!(N.td&&lt>N.td)){let De=lt-ve;if(Tt){if(de=Y.i===5||Y.i===6?"dur":Math.floor(De/1.5+N.f*2)%2?"haz":"sal",Re=De+N.f,it=N.z??it,Vt=N.x??Vt,!Y.side&&mt.R.win&&!St&&De>.8){let cn=_r((De-.8)/4);it-=cn*9,de="kos",Re=lt+N.f}}else{let cn=Math.max(0,De-N.f*.4);it=(N.z??it)+bt*cn*6,Vt=N.x??Vt,Q=Y.side?Math.PI:0,de="kos",Re=lt+N.f}}else N.td&&lt>N.td||(N.x=Vt,N.z=it);if(N.td&&lt>N.td){let De=lt-N.td;if(Vt=N.x??Vt,it=N.z??it,de="ol",Re=De,te=-Math.max(0,De-3.2)*.5,!N.du){N.du=1;for(let cn=0;cn<4;cn++)w.at(Vt+Ye(.5),.2,it+Ye(.5),Ye(1.2),.8,Ye(1.2),.4,1.5,.9,v.Y.k?We.kar:We.toz,.4,0,0,1.4)}if(te<-.9)continue}if(lt<Rt)continue;let $t=Q-N.a;$t=Math.atan2(Math.sin($t),Math.cos($t)),N.a+=$t*Math.min(1,pt*7);let pe=_(Vt,it)+te;if(N.n===0){Y.px=0;let De=j(Vt-N.dx,pe,it-N.dz,It,R);Y.px=De[0],Y.py=De[1],Y.tag=Y.hero&&!(Y.td&&lt>Y.td)?(([cn,fn])=>[cn,fn])(j(Vt,pe+2.7,it,It,R)):null}if(Y.i===5||Y.i===6){let De=Y.i===5?"ram":"cat",cn=Nt(De),fn=mt.st.some(si=>si.u===Y&&lt>si.t-.1&&lt<si.t+.35)?.12:0;if(N.td&&lt>N.td)continue;let Ln=Jt[De]++;if(Ln<6){let si=it;Y.i===5&&lt>Ot&&lt<ve&&(si=4.5-_r((lt-Ot)/1.5)*1+.5*Math.sin(lt*4)),Ut.position.set(Vt,pe+.05,si),Ut.rotation.set(-fn,Y.side?0:Math.PI,0),Ut.scale.setScalar(1.15),Ut.updateMatrix(),cn.setMatrixAt(Ln,Ut.matrix)}continue}Kt<1&&Math.random()<pt*1.6&&w.at(Vt+Ye(.4),pe+.15,it,Ye(.5),.5,bt*.8,.3,1.4,1.1,v.Y.k?We.kar:We.toz,.32,0,0,1);let ae,Ge=null,Oe;Y.hero?ae="k"+Y.tr+"mf"[Y.hero.g]:Y.tr>2?(ae=Qt[Y.i],Y.i===3&&(Ge={...Gi[1],boya:0})):ae="u"+Y.tr+At[Y.i];let un=X(ae,Ge);if(!un)continue;let _n=Y.side===(mt.mine||0);Oe=Y.tr>2?null:Y.side===0&&mt.mine===0||Y.side===1&&mt.mine===1?ao[Y.tr]:o2,un.M.H.clip[de]||(de="dur"),N.kl&&!un.M.H.clip[N.kl]&&(N.kl=de);let Pn=(Y.i===1&&de==="sal",1);if(N.kl!==de&&(N.k0=N.kl,N.t0=N.tt,N.bl=N.kl?1:0,N.kl=de),N.tt=Re,N.bl=Math.max(0,(N.bl||0)-pt/.16),un.ekle(Vt,pe,it,N.a,N.s*(ae==="bos1"?.3:1),de,Re*Pn,N.k0||de,N.t0||0,N.bl,Oe?[Oe.r,Oe.g,Oe.b]:null,0),Y.hero&&yt<2&&!(N.td&&lt>N.td)){let De=k[yt++];De.visible=!0,De.position.set(Vt,pe+.06,it)}}for(let N=yt;N<2;N++)k[N].visible=!1;for(let N in H)H[N].count=Math.min(6,Jt[N]||0),H[N].instanceMatrix.needsUpdate=!0;let st=0;if(St){let N=X("bos"+St.ty,{max:1,boya:0,...Gi[St.ty]}),Y=-5.5,bt=_r((lt-.2)/1.9);if(N){let Rt=it=>N.sure(it),Kt=it=>{N.M.H.clip[it]||(it=it==="ol"?"vur":"dur"),nt.bk0=nt.bk,nt.bt0=nt.bt,nt.bbl=1,nt.bk=it,nt.bt=0};if(nt.bt+=pt,nt.bt0+=pt,nt.bbl=Math.max(0,nt.bbl-pt/.25),nt.bt===0&&!nt.g&&Kt("yur"),!nt.g&&lt>.1&&(nt.g=1,Kt("yur")),nt.g===1&&lt>1.9&&(nt.g=2,Kt("ulu")),mt.lt&&nt.lt!==mt.lt&&(nt.lt=mt.lt,Kt("sal"),nt.vz=lt+.55),nt.vz&&lt>nt.vz){nt.vz=0;for(let it=0;it<34;it++){let de=Math.random()*lu,Re=1+Math.random()*3;w.at(Math.sin(de)*Re,.3,Y+6+Math.cos(de)*Re,Math.sin(de)*7,2+Math.random()*3,Math.cos(de)*7,.7,2.4,.9,[We.ates,We.yesil,We.buz,We.zehir,We.su][St.ty],.7,St.ty===3?.2:.75,3,2.4)}}St.dead&&lt>ve-.5&&!nt.ol&&(nt.ol=1,Kt("ol")),!nt.ol&&["sal","ulu","vur"].includes(nt.bk)&&nt.bt>Rt(nt.bk)&&Kt("dur"),!nt.ol&&lt>ve+.3&&!nt.s&&(nt.s=1,Kt("ulu")),nt.bk==="yur"&&lt>2.1&&Kt("dur");let Tt=Y-16*(1-bt);N.ekle(0,_(0,Tt),Tt,0,1.12,nt.bk,nt.bt,nt.bk0,nt.bt0,nt.bbl,null,mt.hf?mt.hf*.13:0);let Ht=j(0,0,Tt,It,R),Vt=j(0,9.5,Tt,It,R);mt.bx=Ht[0]/It,mt.bh=Ht[1]-Vt[1],st=Ht[1]}}for(let N in z)z[N].son();if(mt.wd&&lt>mt.wd){for(let N of[-3.2,0,3.2])Math.random()<pt*16&&(w.at(N+Ye(1),1+Math.random()*4,-15.5+Ye(.8),Ye(.4),2.6,Ye(.4),1.5,.3,.8,We.ates,.85,.9,-.5,.4),w.at(N+Ye(1),4,-15.5,Ye(.6)+.5,2.4,Ye(.4),1.2,3.4,2.2,We.duman,.45,0,0,.3));h.position.set(0,4,-14),h.intensity=60+20*Math.sin(kt*13)}else h.position.set(0,3,0),h.intensity=nt.isi*26;if(nt.isi>.4&&Math.random()<pt*6)for(let N of[-7.6,7.6])w.at(N,1.5,2+Ye(9),Ye(.2),1.4,Ye(.2),.5,.1,.7,We.ates,.8,.9,0,.4);v.Y.k&&Math.random()<pt*40&&w.at(Ye(14),9+Math.random()*6,Ye(20),1.2,-3,.5,.16,.16,4,We.kar,.95,0,0,0),v.n===4&&Math.random()<pt*22&&w.at(Ye(14),.3,Ye(18),Ye(.6),1.8,Ye(.6),.12,.03,2.6,We.ates,.95,.95,0,.2);let gt=0;for(let N=ot.length-1;N>=0;N--){let Y=ot[N];if(Y.t+=pt/.62,Y.t>=1||pt===0&&lt<.2){ot.splice(N,1);continue}let bt=Rt=>[Es(Y.a[0],Y.b[0],Rt),Es(Y.a[1],Y.b[1],Rt)+Math.sin(Rt*Math.PI)*3.6,Es(Y.a[2],Y.b[2],Rt)];gt<90&&(Ut.position.set(...bt(Y.t)),Ut.scale.setScalar(1),Ut.lookAt(...bt(Math.min(1,Y.t+.04))),Ut.updateMatrix(),P.setMatrixAt(gt++,Ut.matrix),nt.isi>.5&&Math.random()<pt*40&&w.at(...bt(Y.t),0,.3,0,.2,.05,.3,We.ates,.9,.95,0,0))}P.count=gt,P.instanceMatrix.needsUpdate=!0,gt=0;for(let N of mt.st){if(!N.go||N.bit)continue;if(!N.v3){let Ht=N.u,Vt=nt.U.filter(Re=>Re.u.side!==Ht.side&&!(Re.td&&lt>Re.td)),it=Vt[Math.floor(Math.random()*Vt.length)];N.v3={a:[Ht.X,1.8,Ht.Z],b:St?[Ye(1.5),4,-5.5]:Ht.side||!mt.wall||Math.random()<.5?[it?it.x||it.u.X:0,.3,it?it.z||it.u.Z:0]:[Ye(5),3,-15.5]};let de=j(...N.v3.b,It,R);N.x=de[0]/It}let Y=ln(lt-N.t,0,1),bt=N.v3,Rt=Es(bt.a[0],bt.b[0],Y),Kt=Es(bt.a[1],bt.b[1],Y)+Math.sin(Y*Math.PI)*8,Tt=Es(bt.a[2],bt.b[2],Y);if(Y>=1){N.bit=1;for(let Ht=0;Ht<16;Ht++)w.at(Rt+Ye(.8),Kt+.2,Tt+Ye(.8),Ye(4),1.5+Math.random()*3,Ye(4),.5,2,.9,Ht%3?We.duman:We.ates,.6,Ht%3?0:.8,2,1.8);continue}gt<12&&(Ut.position.set(Rt,Kt,Tt),Ut.rotation.set(lt*7,lt*3,0),Ut.scale.setScalar(1),Ut.updateMatrix(),D.setMatrixAt(gt++,Ut.matrix),w.at(Rt,Kt,Tt,0,.2,0,.35,.1,.4,nt.isi>.5?We.ates:We.duman,.4,nt.isi>.5?.8:0,0,0))}D.count=gt,D.instanceMatrix.needsUpdate=!0,w.kare(pt);let L=j(0,0,1,It,R),B=j(0,1.75,1,It,R);mt.sz=Math.max(20,L[1]-B[1]),mt.cx=.5,nt.yb=st,nt.ye=j(0,1,-5,It,R)[1],nt.ya=j(0,1,5.5,It,R)[1],s.render(a,o)};function ne(pt,J,kt,mt){let It=nt.B,R=It.bs&&!pt.side?null:nt.U.filter(Ot=>Ot.u.side!==pt.side&&!(Ot.td&&It.T>Ot.td));if(R&&!R.length)return;let lt=R&&R[Math.floor(Math.random()*R.length)];ot.length<90&&ot.push({t:0,a:[kt,1.5,mt],b:lt?[lt.x??lt.u.X,1,lt.z??lt.u.Z]:[Ye(1.6),2+Math.random()*4,-5.2]})}let Wt=0,ue=null;return{kare:Gt,sc:a,cam:o,get S(){return nt},hazir:1,yukle(pt){let J=new Set(pt.U.map(kt=>kt.hero?"k"+kt.tr+"mf"[kt.hero.g]:kt.tr>2?Qt[kt.i]:kt.i<5?"u"+kt.tr+At[kt.i]:null));return J.delete(null),J.forEach(kt=>X(kt,kt==="bos1"?{...Gi[1],boya:0}:null)),pt.bs&&X("bos"+pt.bs.ty,{max:1,boya:0,...Gi[pt.bs.ty]}),Promise.all(Object.values(O))},ac(pt,J){Wt=1,ue={n:me.night.value,s:me.snow.value},me.snow.value=0,pt.insertBefore(s.domElement,J),s.shadowMap.autoUpdate=!0,nt=null,n.size(),n.alt(this)},kapa(pt){Wt&&(Wt=0,xt=null,nt=null,pt.insertBefore(s.domElement,pt.firstChild),me.night.value=ue.n,me.snow.value=ue.s,n.alt(null),n.size())},ciz(pt){let{B:J,W:kt,H:mt,d:It,g:R}=pt;(!nt||nt.B!==J)&&(G(J),Pt=0),xt=pt,n.kare(performance.now()),R.setTransform(1,0,0,1,0,0),R.clearRect(0,0,R.canvas.width,R.canvas.height),R.setTransform(It,0,0,It,0,0);for(let lt of J.fx)if(lt.k==="num"&&!lt._){lt._=1;let Ot=lt.x>kt/2?1:0;lt.x=kt*(.5+(Math.random()-.5)*.5),lt.y=J.bs?Ot?nt.yb-J.bh*.5:nt.ya:Ot?nt.ye:nt.ya}J.fx=J.fx.filter(lt=>lt.k==="num"),J.ar.length=0,R.textAlign="center",R.lineJoin="round";for(let lt of J.fx){let Ot=lt.t/lt.l;R.globalAlpha=1-Ot*Ot,R.font='700 21px "Roboto Condensed",sans-serif',R.lineWidth=4,R.strokeStyle="rgba(20,10,5,.85)",R.strokeText(lt.s,lt.x,lt.y-Ot*46),R.fillStyle=lt.c,R.fillText(lt.s,lt.x,lt.y-Ot*46)}R.globalAlpha=1;for(let lt of J.U)if(lt.tag&&J.T<J.tC+1.6){let Ot=lt.hero.n.split(" ")[0];R.globalAlpha=ln(J.tC+1.6-J.T,0,1),R.font='700 15px "Roboto Condensed",sans-serif',R.textAlign="center",R.lineWidth=4,R.lineJoin="round",R.strokeStyle="rgba(20,10,5,.85)",R.strokeText(Ot,lt.tag[0],lt.tag[1]),R.fillStyle="#ffe08a",R.fillText(Ot,lt.tag[0],lt.tag[1]),R.globalAlpha=1}}}}var l2=[{w:"#6b4526",w2:"#8a5c34",y:["#e9e2d0","#35659c"],a:"#c9a04a"},{w:"#8a5a30",w2:"#b98a50",y:["#f3ead2","#2f9a96"],a:"#d8b25a"},{w:"#5d4a30",w2:"#7d6a44",y:["#e4ead0","#5f8a45"],a:"#a5814f"}];function Od(n,t){let e=new Cn(n*7+t+5),i=l2[n],s=[2.5,4.3,6.4][t],r=[.72,1.15,1.65][t],a=[.5,.85,1.25][t],o=14,l=5;e.ao=0;let c=p=>{let x=p/o*2-1,m=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.6)),.62),g=a*(.42+.95*Math.pow(Math.abs(x),2.6)*(x>0?1.25:1)),_=[];for(let y=0;y<=l;y++){let M=y/l,w=r*m*Math.pow(Math.sin(M*1.5708),.7),b=-a*.55*(1-.75*x*x*x*x)+(g+a*.55*(1-.75*x*x*x*x))*(1-Math.cos(M*1.5708));_.push([w,b,x*s])}return _},f=[];for(let p=0;p<=o;p++)f.push(c(p));e.with("ahsap",()=>{for(let p=0;p<o;p++)for(let x=0;x<l;x++){let m=x===l-1?i.a:x%2?i.w:i.w2,g=f[p][x],_=f[p+1][x],y=f[p+1][x+1],M=f[p][x+1],w=v=>[-v[0],v[1],v[2]],b="#3c2a1a";e.quad(g,M,y,_,e.j(m,.06)),e.quad(w(g),w(_),w(y),w(M),e.j(m,.06)),e.quad(g,_,y,M,b),e.quad(w(g),w(M),w(y),w(_),b)}for(let p=1;p<o-1;p++){let x=f[p][l-2],m=f[p+1][l-2],g=a*.22,_=x[0]*.92,y=m[0]*.92;e.quad([_,g,x[2]],[-_,g,x[2]],[-y,g,m[2]],[y,g,m[2]],e.j(i.w2,.08))}});let h=p=>f[Math.round((p/s+1)/2*o)][l][1];if(t)for(let p of[-1,1])for(let x=0;x<(t===1?4:7);x++){let m=(x-(t===1?1.5:3))*s*.19,g=f[Math.round((m/s+1)/2*o)][l];e.push(p*(g[0]+.04),g[1]-.04,m,p*Math.PI/2,1),e.cyl(0,0,0,.001,.001,.001,3,i.a),e.pop(),e.push(p*(g[0]+.05),g[1]-.06,m,0,1,0,-p*Math.PI/2),e.cyl(0,0,0,.27,.25,.05,12,x%2?i.y[1]:i.a,{cap:1}),e.cyl(0,.05,0,.09,.05,.05,8,"#c8ccd0",{cap:1}),e.pop()}let u=p=>{let x=f[p>0?o:0][l],m=Math.sign(p),g=[.6,1.1,1.7][t],_=[0,x[1]-.1,x[2]-m*.05],y=[.12,.17,.24][t];for(let M=1;M<=6;M++){let w=M/6,b=[0,x[1]-.1+g*Math.sin(w*1.9)*1.02,x[2]+m*g*(.5*w-.62*w*w*(m>0?.3:1.2))];e.beam(_,b,y*2*(1-w*.45),i.w,{n:7}),_=b}if(m>0&&n===0){e.box(0,_[1]-.1,_[2]+y*1.3,y*1.7,y*1.5,y*3.2,i.w2);for(let M of[-1,1])e.beam([M*y*.6,_[1]+y,_[2]],[M*y*1.2,_[1]+y*3,_[2]-y*1.6],y*.5,i.a,{n:5}),e.ball(M*y*.9,_[1]+y*.7,_[2]+y*1.6,y*.28,"#ffb03a",{d:0})}else m>0&&e.ball(0,_[1]+y*.6,_[2],y*1.5,i.a,{d:1,sy:1.1})};u(1),u(-1);let d=(p,x,m)=>{e.cyl(0,-.1,p,.06+t*.02,.045+t*.01,x,8,i.w),e.beam([-m,x*.9,p+.05],[m,x*.9,p+.05],.09,i.w2,{n:6}),n!==1&&e.beam([-m*.95,x*.24,p+.1],[m*.95,x*.24,p+.1],.06,i.w2,{n:6}),e.with("kumas",()=>{let y=(M,w)=>{let b=M/8*2-1,v=w/6,S=n===1?m*(1-v*.92):m*(.95+.05*v),I=(n===1?.55:.8)*(1-b*b)*Math.sin(Math.min(1,v*1.05)*Math.PI*.92)*m*.42;return[b*S+(n===1?v*m*.5:0),x*.9-v*x*.66,p+.1+I]};for(let M=0;M<8;M++)for(let w=0;w<6;w++){let b=n===1?w===2?i.y[1]:i.y[0]:i.y[M%2],v=y(M,w),S=y(M+1,w),I=y(M+1,w+1),C=y(M,w+1),F=[0,0,0,0];e.quad(C,I,S,v,b),e.quad(v,S,I,C,b)}}),e.with("kumas",()=>{e.quad([0,x*1.06,p],[0,x*1.06,p-.75],[0,x*.96,p-.6],[0,x*.94,p],i.y[1],[0,1,1,0]),e.quad([0,x*.94,p],[0,x*.96,p-.6],[0,x*1.06,p-.75],[0,x*1.06,p],i.y[1],[0,1,1,0])});for(let g of[-1,1])e.beam([0,x*.92,p],[g*r*.8,a*.4,p-s*.34],.025,"#3a2a1c"),e.beam([0,x*.92,p],[g*r*.8,a*.4,p+s*.3],.025,"#3a2a1c")};return t===0?d(.1,2.6,1.05):t===1?d(.1,4.4,1.9):(d(.9,6.4,2.6),d(-2.7,4.8,1.8),W.crate(e,.4,-.6,.5,.1,a*.22),W.barrel(e,-.5,-.9,.26,.55,void 0,a*.22)),e}function zd(n){let t=new Cn(91+n),e=ii[n];return t.ao=0,t.with("kalas",()=>{for(let i=0;i<26;i++)t.box(0,.42,-9+i*.7,2.5,.13,.64,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(-6+i*.7-.2,.42,6.2,.64,.13,2.1,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(2+i*.7-.2,.42,1.4,.64,.13,2,t.j("#8a6238",.12));for(let i of[-8,-4.6,-1.2,2.2,5.6,8.6])for(let s of[-1,1])t.cyl(s*1.28,-2.2,i,.17,.15,3.3,8,"#5c3f24"),t.cyl(s*1.28,1.08,i,.2,.2,.06,8,"#c9b07a",{cap:1});for(let i of[-6,-3.9])t.cyl(i,-2.2,7.1,.15,.14,3,8,"#5c3f24");for(let i of[4.2,6.2])t.cyl(i,-2.2,.5,.15,.14,3,8,"#5c3f24")}),W.crate(t,.6,-3,.72,.3,.55),W.crate(t,.75,-2.1,.55,-.2,.55),W.barrel(t,-.8,-5.4,.34,.74,void 0,.55),W.barrel(t,-.6,-4.6,.3,.66,void 0,.55),W.sack(t,.8,3.4,.36,.55),W.sack(t,.4,3.8,.32,.55),W.crate(t,-5.2,6.2,.6,.4,.55),t}var Bd=["kmoloz","kumtasi","tas"],wc=(n,t,e)=>new tt(n,t,e),bc=wc(-3,5,6).normalize(),hi=(n=1)=>(Math.random()-.5)*2*n,c2=[["#5b7088","#1c2632"],["#8a6a48","#2a1c12"],["#5c7a56","#18241a"]],h2=[["#6c7a86","#1b2229"],["#6c7a86","#1b2229"],["#4f93ab","#12232c"],["#c08a38","#33200c"],["#93403a","#22090e"]],u2=[["#8a4a30","#22100c"],["#4f7a4c","#122016"],["#6f9fc4","#14283c"],["#b98d50","#33220f"],["#3f8f94","#0c2629"]],f2=[[-3.9,9.6,1.45],[5.1,-.9,1.62],[-4.1,-1.2,-.05]],d2={k:[0,0,2,3],b:[0,1,1,3],y:[0,0,2,2],a:[0,1,2,3],m:[0,1,2,2],s:[0,1,2,3],h:[0,1,2,3],t:[0,1,2,3],c:[2,0,0,0]},p2=["#3c4a70","#25a9a0","#4f9a3a","#e0501c","#7fc8ee","#d8a12e","#a8362c","#7a68e0","#8fd02e","#7a3aa8"].map($e),m2=$e("#9a8a70");async function Gd(n,{q:t=1,v:e="0",S3:i}){await ws("canli.webp?v="+e);let{re:s,ic:r}=n,a=new Ti,o=new yn(26,1,.1,200),l=new ti("#fff0d8",3.3),c=new Ai("#dfeaff","#8a7355",1.5),f=new ti("#9fc6ff",1.5);l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.bias=-8e-4,l.shadow.normalBias=.03,a.add(l,l.target,c,f);let h=new Ue(new En(2,2),new Qn({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new jt},b:{value:new jt},t:me.time},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t; void main(){ vec2 p=v-vec2(.5,.56); float r=length(p*vec2(1.1,1.)); float an=atan(p.y,p.x); float is=.5+.5*sin(an*9.+t*.25); is*=.5+.5*sin(an*5.-t*.18); vec3 c=mix(a*1.15,b,smoothstep(.0,.72,r)); c+=a*is*.22*smoothstep(.62,.05,r); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));h.renderOrder=-10,h.frustumCulled=!1,a.add(h);let u=ci(new xn({vertexColors:!0,shadowSide:tn}),"std",{value:0}),d=new Js(a,r.smat,160),p=[0,1,2].map(P=>{let D=new Cn(31+P),ot=ii[P],Mt=P===1?"#c9a874":P===2?"#8b9080":"#8d959b";D.ao=0,D.with(Bd[P],()=>{D.cyl(0,-.62,0,1.55,1.42,.3,28,Mt,{cap:1}),D.cyl(0,-.32,0,1.3,1.22,.32,28,Mt,{cap:1})}),D.em=1.4,D.cyl(0,-.012,0,1.12,1.12,.012,36,P===1?"#ffcf5a":P===2?"#7dff9a":"#6fdcff",{cap:1}),D.em=0,D.with(Bd[P],()=>D.cyl(0,-.008,0,1.04,1.04,.02,36,Mt,{cap:1}));let Ut=new Ue(D.done(),u);return Ut.receiveShadow=!0,Ut.castShadow=!0,Ut.visible=!1,a.add(Ut),Ut}),x={},m={},g=(P,D)=>x[P]?x[P]:(m[P]||(m[P]=os(P+".bin?v="+e).then(ot=>{let Mt=new Ci(ot,{max:1,boya:1,kb:.012,ts:xr,...D});a.add(Mt.mesh),Mt.mesh.visible=!1;let Ut=Mt.M.g.p,H=Mt.M.H;Mt.boy=1,x[P]=Mt}).catch(ot=>{console.error(ot),setTimeout(()=>delete m[P],5e3)})),null),_={},y=(P,D,ot)=>_[P+D+ot]||=(()=>{let Mt=Ms(P,D,ot,(bn[P]||[0,0,5])[2]),Ut=new Nn,H=new Ue(Mt.done(),u);H.castShadow=H.receiveShadow=!0,Ut.add(H);let Nt=[];for(let Qt of Mt.subs||[]){let nt=new Ue(Qt.g.done(),u),G=wc(1,1,1),wt=wc(0,0,0),j=new hn;Qt.m.decompose(wt,j,G),nt.position.copy(Qt.p),nt.quaternion.copy(j),nt.scale.copy(G),nt.castShadow=!0,Ut.add(nt),Nt.push([nt,wc(...Qt.ax),Qt.sp])}H.geometry.computeBoundingBox();let At=H.geometry.boundingBox;return Ut.visible=!1,a.add(Ut),{G:Ut,sp:Nt,h:At.max.y,r:Math.max(At.max.x,-At.min.x,At.max.z,-At.min.z),at:Mt.fires||[]}})(),M={},w=[1.2,1.6,2.4,1.6,3,2.4,3,1.6,4,2.2,2.6,4],b=(P,D)=>{let ot;if(ot=P.match(/^h(\d)([mf])$/))return{t:"k",id:"k"+ot[1]+ot[2],tr:+ot[1],h:2.05};if(ot=P.match(/^u(\d)lord/))return ot[1]<3?{t:"k",id:"k"+ot[1]+"m",tr:+ot[1],h:2.05}:null;if(ot=P.match(/^u3(inf|arc|cav|eli)/)){let Mt=["inf","arc","cav","eli"].indexOf(ot[1]);return{t:"h",id:["hyaban","hkurt","hayi","bos1"][Mt],tr:2,h:[1.35,1.5,2,9][Mt],o:Mt===3?{...Gi[1],boya:0}:{boya:0},s:Mt===3?.24:1.1}}if(ot=P.match(/^u([0-2])(inf|arc|cav|eli|sco|set)(?:_(\d))?/))return{t:"a",id:"u"+ot[1]+({sco:"cav",set:"koy"}[ot[2]]||ot[2]),tr:+ot[1],h:ot[2]==="cav"||ot[2]==="sco"?2.75:2.1,sv:+ot[3]||1};if(P==="ram"||P==="cat")return{t:"m",id:P,tr:+D.dataset.tr||0,h:2.2};if(ot=P.match(/^b(\d)(main|tower|trap)/))return ot[1]<3?{t:"b",id:ot[2],tr:+ot[1],l:[1,1,5,10,15,20][+D.dataset.st||3]||10}:null;if(ot=P.match(/^d_(.+)/)){let Mt=ot[1]==="f7"||ot[1]==="f8"?"f6":ot[1];return bn[Mt]?{t:"b",id:Mt,tr:+D.dataset.tr||0,l:[1,1,5,10,15,20][+D.dataset.st||3]||10}:null}return(ot=P.match(/^e([kbyhastmc])(\d)$/)||P.match(/^it([abchkmsty])$/))?{t:"e",id:ot[1],set:ot[2]==null?-1:+ot[2]}:null},v={},S={},I=(P,D)=>S[P+"_"+D]||=Od(P,D).done(),C=P=>v[P]||=(()=>{let D=new Nn,ot=(j,Z,xt,Pt,Gt=0,ne=1)=>{let Wt=new Ue(j,u);return Wt.position.set(Z,xt,Pt),Wt.rotation.y=Gt,Wt.scale.setScalar(ne),Wt.castShadow=Wt.receiveShadow=!0,D.add(Wt),Wt},Mt=new En(120,110,60,50).rotateX(-Math.PI/2).translate(0,0,-8),Ut=Mt.attributes.position,H=new Float32Array(Ut.count),Nt=(j,Z)=>-13.5+2.2*Math.sin(j*.21)+1.1*Math.sin(j*.5+1);for(let j=0;j<Ut.count;j++)H[j]=ln((Ut.getZ(j)-Nt(Ut.getX(j),0))*.34,-1,5);Mt.setAttribute("dp",new en(H,1));let At=new Ue(Mt,r.wm);At.renderOrder=1,D.add(At);let Qt=new Cn(P+71),nt=P===0?"#e8eef4":P===1?"#e0c48a":"#7f9a4e";Qt.ao=0,Qt.with(P===1?"kumtasi":"duz",()=>{for(let j=0;j<40;j++){let Z=-40+j*2,xt=Nt(Z),Pt=Nt(Z+2);Qt.quad([Z,-.5,xt+1.4],[Z+2,-.5,Pt+1.4],[Z+2,.9,Pt-1.6],[Z,.9,xt-1.6],P===0?"#cfd8de":"#d8c08c"),Qt.quad([Z,.9,xt-1.6],[Z+2,.9,Pt-1.6],[Z+2,1.6,-60],[Z,1.6,-60],nt)}}),ot(Qt.done(),0,0,0),ot(zd(P).done(),0,0,0);for(let[j,Z,xt,Pt,Gt,ne]of[["ware",11,-9.5,-19.5,.25,1],["market",9,8.8,-19.8,-.2,.95],["tower",12,17.5,-21,0,1],["work",9,-19.5,-23,.3,1],["main",9,1,-31,0,1.25]])ot(Ms(j,P,Z,(bn[j]||[0,0,5])[2]).done(),xt,.95,Pt,Gt,ne);let G=P===0?["cam","ikiz"]:P===1?["palm","hurma"]:["mese","cam","ulu"],wt=[];for(let j=0;j<26;j++){let Z=-34+j*2.7+hi(.8),xt=-26-Math.abs(hi(16));wt.push([G[j%G.length],Z,1.1,xt,5+Math.random()*3,1,1,P===0?1:0])}return D.add(js(wt)),D.visible=!1,a.add(D),{G:D,g:[0,1,2].map(j=>{let Z=ot(I(P,j),0,0,0);return Z.visible=!1,Z})}})(),F=new WeakMap,z=[],O=0,V=()=>{for(let P of z)P.visible=!1;z=[]},X=P=>{P.visible=!0,z.push(P)};function ht(P,D,ot,Mt,Ut,H,Nt,At){V();let Qt=At.closest(".t1,.t2,.t3,.t4"),nt=Qt?+Qt.className.match(/\bt([1-4])\b/)[1]:0,G=P.t==="x"?u2[P.ty]:P.t==="e"?h2[nt]:c2[P.tr];h.material.uniforms.a.value.set(G[0]),h.material.uniforms.b.value.set(G[1]);let wt=P.h||2,j=1.5,Z=D.yaw,xt=0,Pt=.16+(D.pit||0);if("kah".includes(P.t)){let mt=g(P.id,P.o);if(!mt)return 0;Nt&&X(p[P.tr]);let It=D.kl||"dur",R=mt.sure(It);D.kt=(D.kt||0)+Mt,It!=="dur"&&D.kt>R&&(D.k0=It,D.t0=D.kt,D.kl="dur",D.kt=0,D.bl=1),D.vur&&(D.vur=0,D.k0=It,D.t0=D.kt,D.kl="sal",D.kt=0,D.bl=1),D.bl=Math.max(0,(D.bl||0)-Mt/.22);let lt=D.kl||"dur",Ot=ao[P.tr];mt.bas(),mt.ekle(0,0,0,Z+(P.t==="k"?.22:P.t==="h"?.6:.15),(P.s||1)*(P.t==="a"&&P.sv>1,1),mt.M.H.clip[lt]?lt:"dur",D.kt,D.k0&&mt.M.H.clip[D.k0]?D.k0:"dur",D.t0||0,D.bl,P.t==="h"?null:[Ot.r,Ot.g,Ot.b],0),mt.son(),z.push(mt.mesh),wt=P.h*(P.id==="bos1"?.24:1),j=P.t==="h"?2:P.id.endsWith("cav")?2.6:1.75,Nt&&P.t==="k"&&(wt*=1.02)}else if(P.t==="x"){let mt=g("bos"+P.ty,{boya:0,...Gi[P.ty]});if(!mt)return 0;D.kt=(D.kt||0)+Mt;let It=D.kl||"ulu";P.olu?(mt.bas(),mt.ekle(0,0,0,Z+.35,1,"ol",99,"ol",99,0,null,0)):(D.kt>mt.sure(It)*(It==="dur"?1.4:1)&&(D.k0=It,D.t0=D.kt,D.kl=It==="dur"?Math.random()<.55?"ulu":"sal":"dur",D.kt=0,D.bl=1),D.bl=Math.max(0,(D.bl||0)-Mt/.3),mt.bas(),mt.ekle(0,0,0,Z+.35,1,D.kl||"ulu",D.kt,D.k0||"dur",D.t0||0,D.bl,null,0)),mt.son(),z.push(mt.mesh),wt=10,j=13,Pt=.2+(D.pit||0),Math.random()<Mt*9&&d.at(hi(6),.2,hi(4),hi(.4),1.6,hi(.3),.16,.04,3,[We.ates,We.yesil,We.buz,We.zehir,We.su][P.ty],.9,.9,0,.2)}else if(P.t==="b"){let mt=y(P.id,P.tr,P.l);X(mt.G),mt.G.rotation.y=Z;for(let[It,R,lt]of mt.sp)It.rotateOnAxis(R,lt*Mt);wt=mt.h*1,j=mt.r*2.5,Pt=.46+(D.pit||0);for(let It of mt.at.slice(0,3))if(Math.random()<Mt*14){let R=Math.cos(Z),lt=Math.sin(Z);d.at(It[0]*R+It[2]*lt,It[1],-It[0]*lt+It[2]*R,hi(.2),1.3,hi(.2),.4,.1,.5,We.ates,.8,.85,-.5,.5)}}else if(P.t==="m"){let mt=M[P.id]||=(()=>{let It=new Ue(oo(P.id),u);return It.castShadow=!0,a.add(It),It})();Nt&&X(p[P.tr]),X(mt),mt.rotation.y=Z,j=2.6}else if(P.t==="e"){let mt=Math.max(0,nt-1),It=g("e"+P.id+d2[P.id][mt],{ts:P.id==="c"?xr:w,boya:1,kb:P.id==="c"?.012:.006});if(!It)return 0;let R=P.set<0?m2:p2[P.set],lt=P.id==="c",Ot=lt?0:.1+.04*Math.sin(ot*1.6);D.kt=(D.kt||0)+Mt,lt&&D.vur&&(D.vur=0,D.kl="sal",D.kt=0),lt&&D.kl&&D.kt>It.sure(D.kl)&&(D.kl=null,D.kt=0),It.bas(),It.ekle(0,Ot,0,lt?Z+.7:D.ty==null?Z*2:Z,1,lt&&D.kl||"dur",D.kt,"dur",0,0,[R.r,R.g,R.b],0),It.son(),z.push(It.mesh),wt=lt?2.35:It.M.H.h||1.9,j=lt?2.7:1.9,Math.random()<Mt*(3+nt*5)&&d.at(hi(1),.1,hi(.8),hi(.1),.55,hi(.1),.055,.015,1.9,nt>3?We.ates:We.altin,.95,.9,0,.2),X(p[[0,0,2,1,1][nt]||0])}else if(P.t==="l"){let mt=C(P.tr);X(mt.G),D.px=(D.px||0)+((D.tx||0)-(D.px||0))*.15,mt.g.forEach((ve,St)=>{let fe=P.sh[St],[Xt,Lt,E]=f2[St];ve.visible=fe>0;let T=ln((ot-(D.g0||=ot))/4-(2-St)*.2,0,1),$=1-(1-T)**3;ve.position.set(Xt+(1-$)*26*(St===1?1:-1),.12+.07*Math.sin(ot*1.3+St*2),Lt+(1-$)*6),ve.rotation.set(.018*Math.sin(ot*1.1+St),E*1+0,.035*Math.sin(ot*.9+St*1.7))});let It=P.gece;h.material.uniforms.a.value.set("#bfe0f2").lerp(new jt("#24365e"),It),h.material.uniforms.b.value.set("#7fb6d8").lerp(new jt("#0d1730"),It),P.tr===0&&Math.random()<Mt*30&&d.at(hi(14),9,hi(14),.8,-2.4,.4,.13,.13,5,We.kar,.9,0,0,0);let R=Ut/H,lt=R>1?27:32;o.aspect=R,o.near=1,o.far=140,o.updateProjectionMatrix(),o.position.set(D.px+Math.sin(.32)*lt,9.6,3.5+Math.cos(.32)*lt),o.lookAt(D.px,1.9,-3.5),o.updateMatrixWorld();let Ot=l.shadow.camera;return Object.assign(Ot,{left:-24,right:24,top:24,bottom:-24,near:.1,far:160}),Ot.updateProjectionMatrix(),l.position.copy(bc).multiplyScalar(70),l.target.position.set(0,0,-6),f.position.set(30,20,-40),vn.uSD.value.copy(bc).transformDirection(o.matrixWorldInverse),In.uSD.value.copy(vn.uSD.value),r.WU.fg.value.set("#bfe0f2"),1}let Gt=Ut/H,ne=Math.tan(o.fov*Math.PI/360),Wt=Nt?P.t==="e"?.62:.34:.1,ue=Math.max((wt+Wt)/2/ne*1.08,j/2/ne/Gt*1.02)+j*.3;o.aspect=Gt,o.near=ue*.1,o.far=ue*4,o.updateProjectionMatrix();let pt=wt*.5-(Nt?P.t==="e"?.06:.1:.02)*Math.min(wt,3);o.position.set(0,pt+Math.sin(Pt)*ue,Math.cos(Pt)*ue),o.lookAt(0,pt,0),o.updateMatrixWorld();let J=Math.max(j,wt)*.75,kt=l.shadow.camera;return Object.assign(kt,{left:-J,right:J,top:J,bottom:-J,near:.1,far:J*8}),kt.updateProjectionMatrix(),l.position.copy(bc).multiplyScalar(J*4),f.position.set(J*3,J*2,-J*4),vn.uSD.value.copy(bc).transformDirection(o.matrixWorldInverse),In.uSD.value.copy(vn.uSD.value),l.target.position.set(0,pt,0),1}let k=0;return{coz:b,hazir:1,kare(P,D){let ot=Math.min(.1,(D-k)/1e3||.016),Mt=D/1e3;k=D;let Ut=s.domElement,H=s.getPixelRatio(),Nt=me.night.value,At=me.snow.value,Qt=0,nt=document.getElementById("sh"),G=Ut.getBoundingClientRect(),wt=nt&&!nt.hidden?nt.getBoundingClientRect():null,j=wt?Math.max(0,wt.left-G.left+8):0,Z=wt?Math.max(0,G.bottom-wt.bottom+8):0,xt=wt?wt.width-16:G.width,Pt=wt?wt.height-16:G.height;for(let{c:Gt,o:ne}of P){let Wt=F.get(Gt);Wt||(Wt={yaw:0,ph:Math.random()*6},F.set(Gt,Wt),at(Gt,Wt));let ue=Gt.clientWidth,pt=Gt.clientHeight,J=!!Gt.dataset.big||ne.t==="x"||ne.t==="l";if(!ue||!pt||!J&&Wt.cizildi&&D-Wt.cizildi<90)continue;let kt=Math.min(1,xt/ue,Pt/pt),mt=Math.floor(ue*kt),It=Math.floor(pt*kt);if(Wt.ty==null?Wt.yaw+=((J?.38:.2)*Math.sin(Mt*.55+Wt.ph)-Wt.yaw)*.04:Wt.yaw+=(Wt.ty-Wt.yaw)*.35,Wt.pit=(Wt.pit||0)+((Wt.tp||0)-(Wt.pit||0))*.2,Qt++||(me.night.value=0,me.snow.value=0,vn.uN.value=0,vn.uT.value=Mt,d.kare(ot)),!ht(ne,Wt,Mt,J?ot:Math.min(.15,(D-(Wt.cizildi||D))/1e3),mt,It,J,Gt))continue;Wt.cizildi=D,d.m.visible=J,s.setScissorTest(!0),s.setViewport(j,Z,mt,It),s.setScissor(j,Z,mt,It);let lt=s.shadowMap.autoUpdate;s.shadowMap.needsUpdate=!0,s.render(a,o),s.shadowMap.autoUpdate=lt;let Ot=Math.min(H,2),ve=Math.round(ue*Ot),St=Math.round(pt*Ot);(Gt.width!==ve||Gt.height!==St)&&(Gt.width=ve,Gt.height=St);let fe=Gt.getContext("2d");fe.setTransform(1,0,0,1,0,0),fe.globalAlpha=1,fe.globalCompositeOperation="source-over",fe.drawImage(Ut,j*H,Ut.height-(Z+It)*H,mt*H,It*H,0,0,ve,St)}return Qt&&(V(),s.setScissorTest(!1),s.setViewport(0,0,Ut.clientWidth,Ut.clientHeight),me.night.value=Nt,me.snow.value=At,vn.uN.value=Nt),Qt}};function at(P,D){let ot=null,Mt=0,Ut=0,H=0;P.addEventListener("pointerdown",At=>{if(D.vur=1,!(!P.dataset.big&&P.id!=="bsc"&&P.id!=="pcv")){ot=At.clientX,Mt=At.clientY,Ut=D.yaw,H=D.pit||0,D.ty=D.yaw,D.tp=H;try{P.setPointerCapture(At.pointerId)}catch{}}}),P.addEventListener("pointermove",At=>{if(ot!=null){if(P.id==="pcv"){D.tx=ln((D.tx||0)-(At.clientX-ot)*.045,-8,8),ot=At.clientX;return}D.ty=Ut+(At.clientX-ot)/90,D.tp=ln(H+(At.clientY-Mt)/300,-.12,.5)}});let Nt=()=>{ot=null,D.ph=0,setTimeout(()=>{ot==null&&(D.yaw=Math.atan2(Math.sin(D.yaw),Math.cos(D.yaw)),D.ty=null,D.tp=0)},1600)};P.addEventListener("pointerup",Nt),P.addEventListener("pointercancel",Nt)}}var yi=window.E,mn=window.G,nn=window.VillageView,Tn=window.MapView,yr=window.Anim,$s=window.MapGL,lo={vi:nn.init,mi:Tn.init,gi:$s.init},la=yr.gs==="d"||yr.q>1?0:1,Tc=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),Cs=document.getElementById("app"),Sc=n=>document.getElementById(n);Cs.insertBefore(Tc,Cs.firstChild);var cu=document.createElement("style");cu.textContent='#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}#bt .bf.bek3::after{content:"";position:absolute;inset:0;z-index:5;background:#22313a url(art/logo.webp) 50% 42%/62% no-repeat}canvas.an3{display:block;touch-action:pan-y}#bt #g3{pointer-events:none}@keyframes yk3{to{transform:rotate(1turn)}}';document.head.append(cu);var Ac=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)Ac=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{Ac=!1}var Yt=window.R3={K:null,D:null,hata:null,q:la,ek:[],canvas:Tc,VER:Ri},Vd=Ac?Ed("",la):Promise.reject(new Error("webgl2 yok"));Vd.catch(n=>{Yt.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(Ac){$s.init=()=>{$s.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>"+(window.RR_D==="en"?"Building the world\u2026":"D\xFCnya kuruluyor\u2026")+"</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=G=>{let wt=yr.dpr([2.5,1.5,2][yr.q]||2),j=G.clientWidth,Z=G.clientHeight,xt=Math.round(j*wt),Pt=Math.round(Z*wt);(G.width!==xt||G.height!==Pt)&&(G.width=xt,G.height=Pt);let Gt=G.getContext("2d");return Gt.setTransform(wt,0,0,wt,0,0),Gt.clearRect(0,0,j,Z),[j,Z,Gt]},i=()=>mn.V[mn.cur],s=G=>{let wt=i();return wt&&yi.lv(wt,G)||0},r=()=>window.Day.now().n,a=30,o=0,l=0,c=1;yr.pace=()=>{};let f=()=>{let G=performance.now(),wt=G-l;if(l=G,!(wt>300||wt<5)&&(a+=(wt-a)*.06,++o>70&&a>48&&c>.5)){c=c>.8?.75:.5,o=0,a=34;let j=Yt.K.re;j.setPixelRatio(Math.max(.75,j.getPixelRatio()*.75)),Yt.K.size(),c<=.5&&(j.shadowMap.enabled=!1)}},h=null,u=null,d=null,p=0,x=-1,m=-1,g={},_=0;Object.assign(nn,{burst:{},ub:{},bq:{},hs:{}}),Tn.gl={},Tn.bst={},nn.init=function(G,wt){h=G,u=wt,Cs.append(n);let j;nn.cam={get z(){return Yt.K?95/Yt.K.C.td:1},set z(Z){Yt.K&&(Yt.K.C.td=95/Z,Yt.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},Vd.then(()=>{Yt.K=Id(Tc,{q:la,tr:i()?i().tr:0,lv:s,elle:1,tap:Z=>{Z&&(d=Z,p=performance.now(),u(Z))}}),m=mn.cur,x=i()?i().tr:0,Yt.K.C.d=150;for(let Z of Yt.ek)Z(Yt.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(Z=>{Yt.hata=Z,t(),console.error(Z),y()})};let y=()=>{cu.remove(),Tc.remove(),nn.init=lo.vi,Tn.init=lo.mi,$s.init=lo.gi,nn.draw=Tn.draw=()=>{},lo.vi(Sc("cv"),u),lo.mi(Sc("cm"),I),$s.init(Sc("cmg"))};nn.focus=G=>{Yt.K&&bn[G]&&(Yt.K.focus(G,G==="main"?60:48),d=G,p=performance.now())},nn.reset=()=>{if(Yt.K){let G=Yt.K.C;G.tx=1,G.tz=7,G.td=95,Yt.K.lim()}};let M=G=>{let[wt,j,Z]=bn[G],xt=Yt.K.C;return[wt+Math.sin(xt.a)*Z*.82,.3,j+Math.cos(xt.a)*Z*.82]};nn.screen=G=>{if(!Yt.K||!Yt.K.S[G])return[Cs.clientWidth/2,Cs.clientHeight/2];if(G==="wall")return Yt.K.scr(0,4,38);let[wt,j]=bn[G];return Yt.K.scr(wt,Math.min(Yt.K.S[G].top,8)*.4,j)};let w=(G,wt,j,Z,xt,Pt,Gt,ne)=>{let Wt=12.5*ne;G.save(),G.translate(wt,j),G.beginPath(),G.arc(0,0,Wt+1.8,0,7),G.fillStyle="#2a1a10",G.fill(),G.beginPath(),G.arc(0,0,Wt,0,7),G.fillStyle=xt?"#4b7a34":"#5b4028",G.fill(),G.lineWidth=1.6,G.strokeStyle=xt?"#d9ec9a":"#c9a066",G.stroke(),Pt&&(G.beginPath(),G.arc(0,0,Wt+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-Pt.b)/(Pt.e-Pt.b))),G.strokeStyle="#ffd257",G.lineWidth=3,G.stroke()),G.fillStyle="#fff4d8",G.font=`700 ${13*ne}px "Roboto Condensed",sans-serif`,G.textAlign="center",G.textBaseline="middle",G.fillText(Z||"+",0,.8),G.restore()},b=G=>{let wt=Math.max(0,Math.ceil(G/1e3)),j=wt/3600|0,Z=wt%3600/60|0;return wt%=60,(j?j+":"+String(Z).padStart(2,"0"):Z)+":"+String(wt).padStart(2,"0")},v=(G,wt,j,Z,xt,Pt="#fff4d8")=>{G.font=`700 ${xt}px "Roboto Condensed",sans-serif`,G.textAlign="center",G.textBaseline="middle",G.lineJoin="round",G.lineWidth=xt*.3,G.strokeStyle="rgba(24,12,4,.85)",G.strokeText(wt,j,Z),G.fillStyle=Pt,G.fillText(wt,j,Z)};nn.draw=function(G){let[wt,j,Z]=e(h),xt=Yt.K,Pt=i();if(!xt||!Pt)return;if(Yt.D&&Yt.acik==="map"&&Yt.D.goster(0),Yt.acik="koy",nn.done||(nn.done=1,nn.reset()),m!==mn.cur||x!==Pt.tr){m=mn.cur,x=Pt.tr;for(let R in g)xt.insa(R,0);g={},xt.yeni(Pt.tr),xt.C.d=140}let Gt=r(),[ne,Wt]=yi.xy(mn.cur),ue=$s.bio(ne,Wt,mn.W.seed);xt.set({lv:s,night:Gt,snow:ue[0]>.5?1:0});let pt={},J=Date.now();(Pt.q||[]).forEach(R=>pt[R.s]=pt[R.s]||R);for(let R in xt.S){let lt=!!(pt[R]&&pt[R].b<=J);lt!==!!g[R]&&(g[R]=lt,xt.insa(R,lt))}f(),xt.kare(performance.now());let kt=G/1e3,mt=performance.now();for(let R in nn.bq)nn.burst[R]=mt,delete nn.bq[R];for(let R in nn.ub)mt-nn.ub[R]<1500?nn.burst.barr=nn.ub[R]:delete nn.ub[R];let It=Math.max(.86,Math.min(1.2,62/xt.C.d+.32));for(let R in nn.burst){let lt=(mt-nn.burst[R])/1900;if(lt<0)continue;if(lt>1||!xt.S[R]){delete nn.burst[R];continue}let Ot=nn.screen(R),ve=900/xt.C.d*(bn[R]?bn[R][2]:6)*.22,St=1-lt;Z.save(),Z.globalCompositeOperation="lighter";let fe=Z.createRadialGradient(Ot[0],Ot[1],0,Ot[0],Ot[1],ve*2);fe.addColorStop(0,`rgba(255,220,120,${.6*St})`),fe.addColorStop(1,"rgba(255,170,50,0)"),Z.fillStyle=fe,Z.fillRect(Ot[0]-ve*2,Ot[1]-ve*2,ve*4,ve*4);for(let Xt=0;Xt<18;Xt++){let Lt=Xt*2.4,E=Math.min(1,lt*1.25),T=Ot[0]+Math.cos(Lt)*ve*(.4+E*1.2),$=Ot[1]+Math.sin(Lt)*ve*.5-Math.sin(E*2.6)*ve*(1+Xt%4*.25),Dt=4.5*(1-E);Z.fillStyle=`rgba(255,${210+Xt%3*18},130,${1-E})`,Z.beginPath(),Z.moveTo(T,$-Dt*1.7),Z.lineTo(T+Dt*.6,$),Z.lineTo(T,$+Dt*1.7),Z.lineTo(T-Dt*.6,$),Z.fill()}Z.restore()}for(let R in xt.S){if(!bn[R]&&R!=="wall")continue;let lt=R==="wall"?xt.scr(0,5.4,38):xt.scr(...M(R));if(lt[2]>1||lt[0]<-30||lt[1]<40||lt[0]>wt+30||lt[1]>j)continue;let Ot=s(R),ve=nn.can&&nn.can[R],St=pt[R];w(Z,lt[0],lt[1],Ot,ve,St&&St.b<=J?St:null,kt,It),St&&St.b<=J&&v(Z,b(St.e-J),lt[0],lt[1]+21*It,13.5*It,"#ffe08a")}if(d&&mt-p<420&&xt.S[d]){let R=nn.screen(d),lt=(mt-p)/420;Z.strokeStyle=`rgba(255,236,160,${1-lt})`,Z.lineWidth=3,Z.beginPath(),Z.ellipse(R[0],R[1],26+lt*26,14+lt*15,0,0,7),Z.stroke()}if(nn.hint&&xt.S[nn.hint]){let R=nn.hint,lt=R==="wall"?xt.scr(0,8,38):xt.scr(bn[R][0],Math.min(xt.S[R].top,11)+1,bn[R][1]),Ot=lt[1]-8+Math.sin(kt*5)*5;Z.fillStyle="#ffd257",Z.strokeStyle="#2a1a10",Z.lineWidth=2,Z.beginPath(),Z.moveTo(lt[0],Ot+14),Z.lineTo(lt[0]-12,Ot),Z.lineTo(lt[0]-5,Ot),Z.lineTo(lt[0]-5,Ot-14),Z.lineTo(lt[0]+5,Ot-14),Z.lineTo(lt[0]+5,Ot),Z.lineTo(lt[0]+12,Ot),Z.closePath(),Z.fill(),Z.stroke()}};let S=null,I=null,C=null,F=Math.sqrt(3)*40,z=48,O=132,V=G=>O/G;Tn.init=function(G,wt){S=G,I=wt,Tn.cam={get x(){return Yt.D?Yt.D.C.x/qn*F:0},get y(){return Yt.D?Yt.D.C.z/Vi*z:0},set x(j){Yt.D&&(Yt.D.C.tx=Yt.D.C.x=j/F*qn)},set y(j){Yt.D&&(Yt.D.C.tz=Yt.D.C.z=j/z*Vi)},get z(){return Yt.D?O/Yt.D.C.td:1.1},set z(j){Yt.D&&(Yt.D.C.td=O/j,Yt.D.lim())},min:()=>.55,max:3,fix(){},glide(){}}};let X=()=>{Yt.dp||!Yt.K||(Yt.dp=1,Cs.append(n),n.classList.remove("g"),setTimeout(()=>Dd(Yt.K,{E:yi,G:mn,q:la,v:Ri,bio:$s.bio,gun:r,sec:G=>{Tn.sel=G,I(G)},isaret:()=>{Tn.sel=null}}).then(G=>{Yt.D=G;let wt=C||[mn.cur,1.25];G.git(wt[0],V(wt[1]||1.25));for(let j=0;j<30&&G.hazirla(6);j++);C=null,t()}).catch(G=>{console.error(G),Yt.hata=G,Yt.dp=0,t()}),30))};Tn.go=(G,wt)=>{Tn.done=1,Yt.D?Yt.D.git(G,wt?V(wt):0):C=[G,wt||1.25],Tn.sel=G},Tn.glide=(G,wt)=>{if(!Yt.D){C=[G,1.2];return}let[j,Z]=yi.xy(G),[xt,Pt]=yi.xy(wt),Gt=wn(j,Z),ne=Sn(Z),Wt=wn(xt,Pt)-Gt,ue=Sn(Pt)-ne,pt=Math.hypot(Wt,ue)||1,J=Math.min(.5,14/pt);Yt.D.suz(Gt+Wt*J,ne+ue*J)},Tn.screen=G=>{if(!Yt.D)return[Cs.clientWidth/2,Cs.clientHeight/2];let[wt,j]=yi.xy(G);return Yt.D.scr(wn(wt,j),1.5,Sn(j))},Tn.center=()=>Yt.D?Yt.D.merkez():[0,0],Tn.pick=(G,wt)=>Yt.D?Yt.D.altigen(G/F*qn,wt/z*Vi):[0,0];let ht={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},k=yi.RAD,at=null;Tn.mini=G=>{let wt=2*k+1,j=4,Z=mn.W.seed;G.width!==wt*j&&(G.width=G.height=wt*j);let xt=G.getContext("2d");if(!at){at=document.createElement("canvas"),at.width=at.height=wt*j;let ne=at.getContext("2d");ne.fillStyle="#2f8fae",ne.fillRect(0,0,wt*j,wt*j);for(let Wt=k;Wt>=-k;Wt--)for(let ue=-k;ue<=k;ue++){let pt=yi.tile(ue,Wt,Z).k,J=$s.kind(ue,Wt,Z),kt=(ue+k+.5*(Wt&1))*j,mt=(k-Wt)*j;ne.fillStyle=pt==="lake"?"#2f8fae":pt==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[J]:pt==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[J]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[J],ne.fillRect(kt,mt,j+.5,j+.5),(pt==="npc"||pt==="oasis")&&(ne.fillStyle=pt==="npc"?"#7a2a1a":"#fff3a6",ne.fillRect(kt+1,mt+1,2,2))}}xt.drawImage(at,0,0);let Pt=(ne,Wt,ue,pt)=>{for(let[J,kt]of[[ue+1.5,"#1c120b"],[ue,pt]])xt.beginPath(),xt.arc(ne,Wt,J,0,7),xt.fillStyle=kt,xt.fill()};for(let ne in mn.V){let Wt=mn.V[ne];if(Wt.o==="npc"||Wt.kind!=="v")continue;let[ue,pt]=yi.xy(ne);Pt((ue+k+.5)*j,(k-pt+.5)*j,4,ht[mn.rel(Wt.o)])}let Gt=mn.boss&&mn.boss();if(Gt&&!Gt.dead){let[ne,Wt]=yi.xy(Gt.k);Pt((ne+k+.5)*j,(k-Wt+.5)*j,4,"#ff9b3d")}if(Yt.D){let ne=Yt.D.C,Wt=j/qn,ue=j/Vi,pt=ne.x*Wt+(k+.5)*j,J=ne.z*ue+(k+.5)*j,kt=ne.d*.56*S.clientWidth/S.clientHeight*Wt,mt=ne.d*.62*ue;xt.save(),xt.translate(pt,J),xt.rotate(-ne.a);for(let[It,R]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])xt.strokeStyle=R,xt.lineWidth=It,xt.beginPath(),xt.moveTo(-kt*1.3,-mt),xt.lineTo(kt*1.3,-mt),xt.lineTo(kt*.85,mt*.75),xt.lineTo(-kt*.85,mt*.75),xt.closePath(),xt.stroke();xt.restore()}};let P={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},D=(G,wt,j,Z,xt,Pt)=>{let[Gt,ne,Wt]=P[xt];G.font=`700 ${Pt}px "Roboto Condensed",sans-serif`,G.textAlign="center",G.textBaseline="middle";let ue=G.measureText(wt).width+Pt*1.3,pt=Pt*1.55,J=Pt*.5;G.beginPath(),G.moveTo(j-ue/2-J,Z-pt/2),G.lineTo(j+ue/2+J,Z-pt/2),G.lineTo(j+ue/2,Z),G.lineTo(j+ue/2+J,Z+pt/2),G.lineTo(j-ue/2-J,Z+pt/2),G.lineTo(j-ue/2,Z),G.closePath();let kt=G.createLinearGradient(0,Z-pt/2,0,Z+pt/2);return kt.addColorStop(0,Gt),kt.addColorStop(1,ne),G.lineJoin="round",G.lineWidth=Pt*.34,G.strokeStyle="rgba(20,10,4,.55)",G.stroke(),G.fillStyle=kt,G.fill(),G.lineWidth=Pt*.1,G.strokeStyle="#e8c27a",G.stroke(),G.fillStyle=Wt,G.fillText(wt,j,Z+Pt*.06),ue},ot=(G,wt,j,Z,xt)=>{let Pt=wt<4?["#7fb53c","#3f6f1c"]:wt<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];G.beginPath(),G.moveTo(j-xt,Z-xt*.95),G.quadraticCurveTo(j,Z-xt*1.35,j+xt,Z-xt*.95),G.lineTo(j+xt,Z+xt*.15),G.quadraticCurveTo(j+xt*.8,Z+xt*.95,j,Z+xt*1.35),G.quadraticCurveTo(j-xt*.8,Z+xt*.95,j-xt,Z+xt*.15),G.closePath(),G.lineWidth=xt*.5,G.strokeStyle="rgba(20,10,4,.6)",G.stroke();let Gt=G.createLinearGradient(0,Z-xt,0,Z+xt);Gt.addColorStop(0,Pt[0]),Gt.addColorStop(1,Pt[1]),G.fillStyle=Gt,G.fill(),G.lineWidth=xt*.2,G.strokeStyle="#ffe3a6",G.stroke(),G.fillStyle="#fff",G.font=`700 ${xt*1.45}px "Roboto Condensed",sans-serif`,G.textAlign="center",G.textBaseline="middle",G.fillText(wt,j,Z+xt*.08)};Tn.draw=function(G){let[wt,j,Z]=e(S);if(!Yt.K)return;if(!Yt.D)return X();let xt=Yt.D;Yt.acik!=="map"&&(xt.goster(1),Yt.acik="map"),Tn.done||(Tn.done=1,mn.cur&&Tn.go(mn.cur,1.25),Tn.sel=null),xt.secim(Tn.sel||null),f(),Yt.K.kare(performance.now());let Pt=xt.C.d,Gt=Math.max(.72,Math.min(1.15,78/Pt+.1)),ne=[];for(let[J,kt]of xt.YP){let mt=xt.scr(kt.X,kt.y,kt.Z+6.6);if(mt[2]>1||mt[0]<-80||mt[0]>wt+80||mt[1]<30||mt[1]>j+20)continue;let It=mn.V[J];if(It&&It.kind==="v"){let R=mn.rel(It.o);ne.push([mt[1],()=>D(Z,It.n,mt[0],mt[1],R==="foe"&&mn.warFoe&&mn.warFoe(It.o)?"war":R,13*Gt)])}else if(kt.id[0]==="h"||kt.id[0]==="f")It&&It.o&&It.o!=="npc"&&ne.push([mt[1],()=>{let R=mn.rel(It.o);Z.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[R],Z.strokeStyle="#ffe3a6",Z.lineWidth=1.5,Z.beginPath(),Z.moveTo(mt[0],mt[1]-22*Gt),Z.lineTo(mt[0]+17*Gt,mt[1]-16*Gt),Z.lineTo(mt[0],mt[1]-10*Gt),Z.closePath(),Z.fill(),Z.stroke(),Z.beginPath(),Z.moveTo(mt[0],mt[1]-24*Gt),Z.lineTo(mt[0],mt[1]),Z.strokeStyle="#3a2616",Z.lineWidth=2.4,Z.stroke()}]);else if(Pt<168){let R=yi.tile(...yi.xy(J),mn.W.seed);R.L&&ne.push([mt[1],()=>ot(Z,R.L,mt[0],mt[1],9*Gt)])}}let Wt=mn.boss&&mn.boss(),ue=xt.bosss();if(Wt&&ue&&!Wt.dead){let J=xt.scr(ue.x,ue.y+9.4,ue.z);J[2]<1&&ne.push([1e4,()=>{let kt=84*Gt,mt=window.E.boss.N[Wt.ty].n;D(Z,mt,J[0],J[1],"boss",14*Gt),Z.fillStyle="#1c0f08d9",Z.fillRect(J[0]-kt/2-2,J[1]+13*Gt,kt+4,8*Gt),Z.fillStyle="#d8432f",Z.fillRect(J[0]-kt/2,J[1]+14.5*Gt,kt*Math.max(0,Wt.hp/Wt.mx),5*Gt)}])}let pt=Date.now();for(let J of xt.MV.values()){if(J.px==null)continue;let kt=xt.scr(J.px,xt.zem(J.px,J.pz)+3.6,J.pz);if(kt[2]>1||kt[0]<-20||kt[0]>wt+20||kt[1]<40||kt[1]>j)continue;let mt=J.m,It=!J.me&&mn.rel(mt.o)!=="ally";ne.push([2e4,()=>v(Z,(It?"\u2694 ":"")+b(mt.arr-pt),kt[0],kt[1],13*Gt,It?"#ff9a86":mt.k==="ret"?"#ffe59a":mt.k==="trd"?"#c6f0a6":"#ffffff")])}ne.sort((J,kt)=>J[0]-kt[0]).forEach(J=>J[1]())};let Mt=null,Ut=()=>Mt||=Fd(Yt.K,{E:yi,q:la,v:Ri}).then(G=>{Yt.SV=G}).catch(G=>{console.error(G),Yt.hata=G});Yt.savasAc=async(G,wt,j)=>!Yt.K||(await Ut(),!Yt.SV)?!1:(await Promise.race([Yt.SV.yukle(G),new Promise(Z=>setTimeout(Z,6e3))]),!0),Yt.savasGir=(G,wt)=>{Yt.D&&Yt.acik==="map"&&Yt.D.goster(0),Yt.acik="savas",Yt.SV.ac(G,wt)},Yt.savasCik=()=>{Yt.SV&&Yt.SV.kapa(Cs),Yt.acik=null};let H=yr.dom,Nt=null;yr.dom=G=>{let wt=[],j=document.querySelectorAll("canvas.an, canvas.an3, #bsc, #pcv");if(Yt.K&&j.length&&!Nt&&(Nt=Gd(Yt.K,{q:la,v:Ri}).then(Z=>{Yt.VT=Z}).catch(Z=>{console.error(Z),Yt.hata=Z})),Yt.VT){let Z=innerHeight;for(let xt of j){let Pt=xt.id==="pcv"?Qt(xt):xt.id==="bsc"?{t:"x",ty:+xt.dataset.ty,olu:xt.dataset.dead==="1"}:Yt.VT.coz(xt.dataset.an||"",xt);if(!Pt)continue;xt.classList.contains("an")&&xt.classList.replace("an","an3");let Gt=xt.getBoundingClientRect();!Gt.width||Gt.bottom<0||Gt.top>Z||wt.push({c:xt,o:Pt})}if(wt.length){let xt=wt.filter(Gt=>Gt.c.dataset.big||Gt.o.t==="x"||Gt.o.t==="l"),Pt=wt.filter(Gt=>!xt.includes(Gt));At=(At+1)%Math.max(1,Pt.length),Yt.VT.kare([...xt,...Pt.slice(At,At+2)],performance.now())}}H(G)};let At=0,Qt=G=>{let wt=i();if(!wt)return null;let j=wt.sh||[0,0,0];return{t:"l",tr:wt.tr,sh:j,gece:r()}},nt=()=>{if(window.BossUI&&!BossUI._3){let G=BossUI.frame;BossUI._3=1,BossUI.frame=wt=>{Yt.VT||G(wt)}}if(window.Sea&&!Sea._3){let G=Sea.frame;Sea._3=1,Sea.frame=wt=>{let j=Sc("pcv");j&&Yt.VT&&(j.id="_pcv"),G(wt),j&&(j.id="pcv")}}};setTimeout(nt,0),addEventListener("load",nt)}return Kd(g2);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
