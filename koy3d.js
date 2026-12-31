var Koy3D=(()=>{var vl=Object.defineProperty;var _p=Object.getOwnPropertyDescriptor;var Ep=Object.getOwnPropertyNames;var xp=Object.prototype.hasOwnProperty;var yp=(i,t)=>{for(var e in t)vl(i,e,{get:t[e],enumerable:!0})},vp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ep(t))!xp.call(i,s)&&s!==e&&vl(i,s,{get:()=>t[s],enumerable:!(n=_p(t,s))||n.enumerable});return i};var Mp=i=>vp(vl({},"__esModule",{value:!0}),i);var m_={};yp(m_,{HV:()=>ee,SLOT:()=>An,Ses:()=>Ai,VER:()=>en,harita:()=>Cp,mount:()=>pp,onYukle:()=>hp,yukle:()=>up});var eu=0,rA=1,iu=2;var nr=1,nu=2,Xr=3,Qs=0,Ni=1,Se=2,sr=0,Fs=1,Wa=2,aA=3,oA=4,Ls=5;var cn=100,su=101,ru=102,au=103,ou=104,Ns=200,Pn=201,cu=202,lu=203,cA=204,qa=205,Au=206,hu=207,uu=208,fu=209,du=210,pu=211,gu=212,mu=213,Iu=214,qo=0,Jo=1,Xo=2,Or=3,Zo=4,jo=5,$o=6,tc=7,xc=0,Cu=1,_u=2,On=0,lA=1,AA=2,hA=3,uA=4,Ja=5,fA=6,dA=7;var pA=300,Gn=301,Us=302,Xa=303,Za=304,rn=1e3,yn=1001,ec=1002,Ve=1003,Zr=1004;var gA=1005;var Le=1006,Eu=1007;var ai=1008;var oe=1009,mA=1010,IA=1011,cs=1012,yc=1013,Bn=1014,xi=1015,li=1016,vc=1017,Mc=1018,rr=1020,jr=35902,$r=35899,CA=1021,ar=1022,Ke=1023,Nn=1026,zn=1027,pn=1028,Bc=1029,$i=1030,bc=1031;var Sc=1033,ks=33776,ls=33777,ja=33778,As=33779,ta=35840,wc=35841,Ps=35842,or=35843,ea=36196,cr=37492,lr=37496,ia=37488,na=37489,Ar=37490,sa=37491,hs=37808,Tc=37809,Rc=37810,Dc=37811,Os=37812,Qc=37813,Fc=37814,Lc=37815,Nc=37816,Uc=37817,kc=37818,Pc=37819,Oc=37820,Gc=37821,Gs=36492,zc=36494,ra=36495,aa=36283,oa=36284,hr=36285,ca=36286;var Da=2300,ic=2301,Yo=2302,Jl=2303,Xl=2400,Zl=2401,jl=2402;var xu=3200,la=3201;var $a=0,yu=1,wi="",Ze="srgb",Zs="srgb-linear",Gr="linear",Qe="srgb";var Wo=7680;var vu=519,Mu=512,Bu=513,bu=514,_A=515,Su=516,wu=517,EA=518,xA=519,Tu=35044,ur=35048;var yA="300 es",dn=2e3,zr=2001;function Bp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bp.Float16Array=Float16Array);function Sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ru(){let i=Qa("canvas");return i.style.display="block",i}var Bh={},Hr=null;function vA(...i){let t="THREE."+i.shift();Hr?Hr("log",t,...i):console.log(t,...i)}function Du(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=Du(i);let t="THREE."+i.shift();if(Hr)Hr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=Du(i);let t="THREE."+i.shift();if(Hr)Hr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){let t=i.join(" ");t in Bh||(Bh[t]=!0,ae(...i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Fu={[qo]:qo,[Xo]:$o,[Zo]:Zo,[Or]:jo,[Jo]:Jo,[$o]:Xo,[tc]:tc,[jo]:Or},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ml=Math.PI/180,nc=180/Math.PI;function to(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gi[i&255]+Gi[i>>8&255]+Gi[i>>16&255]+Gi[i>>24&255]+"-"+Gi[t&255]+Gi[t>>8&255]+"-"+Gi[t>>16&15|64]+Gi[t>>24&255]+"-"+Gi[e&63|128]+Gi[e>>8&255]+"-"+Gi[e>>16&255]+Gi[e>>24&255]+Gi[n&255]+Gi[n>>8&255]+Gi[n>>16&255]+Gi[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function wp(i,t){return(i%t+t)%t}function Bl(i,t,e){return(1-e)*i+e*t}function Hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function MA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=MA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=MA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],A=r[a+0],f=r[a+1],d=r[a+2],m=r[a+3];if(h!==m||c!==A||l!==f||u!==d){let p=c*A+l*f+u*d+h*m;p<0&&(A=-A,f=-f,d=-d,m=-m,p=-p);let g=1-o;if(p<.9995){let I=Math.acos(p),x=Math.sin(I);g=Math.sin(g*I)/x,o=Math.sin(o*I)/x,c=c*g+A*o,l=l*g+f*o,u=u*g+d*o,h=h*g+m*o}else{c=c*g+A*o,l=l*g+f*o,u=u*g+d*o,h=h*g+m*o;let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],A=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+u*h+c*f-l*A,t[e+1]=c*d+u*A+l*h-o*f,t[e+2]=l*d+u*f+o*A-c*h,t[e+3]=u*d-o*h-c*A-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),A=c(n/2),f=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=A*u*h+l*f*d,this._y=l*f*h-A*u*d,this._z=l*u*d+A*f*h,this._w=l*u*h-A*f*d;break;case"YXZ":this._x=A*u*h+l*f*d,this._y=l*f*h-A*u*d,this._z=l*u*d-A*f*h,this._w=l*u*h+A*f*d;break;case"ZXY":this._x=A*u*h-l*f*d,this._y=l*f*h+A*u*d,this._z=l*u*d+A*f*h,this._w=l*u*h-A*f*d;break;case"ZYX":this._x=A*u*h-l*f*d,this._y=l*f*h+A*u*d,this._z=l*u*d-A*f*h,this._w=l*u*h+A*f*d;break;case"YZX":this._x=A*u*h+l*f*d,this._y=l*f*h+A*u*d,this._z=l*u*d-A*f*h,this._w=l*u*h-A*f*d;break;case"XZY":this._x=A*u*h-l*f*d,this._y=l*f*h-A*u*d,this._z=l*u*d+A*f*h,this._w=l*u*h+A*f*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],A=n+o+h;if(A>0){let f=.5/Math.sqrt(A+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),u=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bl.copy(this).projectOnVector(t),this.sub(bl)}reflect(t){return this.sub(bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bl=new Y,bh=new ze,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],A=n[2],f=n[5],d=n[8],m=s[0],p=s[3],g=s[6],I=s[1],x=s[4],y=s[7],M=s[2],v=s[5],C=s[8];return r[0]=a*m+o*I+c*M,r[3]=a*p+o*x+c*v,r[6]=a*g+o*y+c*C,r[1]=l*m+u*I+h*M,r[4]=l*p+u*x+h*v,r[7]=l*g+u*y+h*C,r[2]=A*m+f*I+d*M,r[5]=A*p+f*x+d*v,r[8]=A*g+f*y+d*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,A=o*c-u*r,f=l*r-a*c,d=e*h+n*A+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=h*m,t[1]=(s*l-u*n)*m,t[2]=(o*n-s*a)*m,t[3]=A*m,t[4]=(u*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sl=new ne,Sh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dp(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:Qe,toXYZ:Sh,fromXYZ:wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var _e=Dp();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Qa("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=to(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(wl(s[a].image)):r.push(wl(s[a]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var Fp=0,Tl=new Y,bi=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=yn,s=yn,r=Le,a=ai,o=Ke,c=oe,l=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=to(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rn:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rn:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=pA;bi.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],A=c[1],f=c[5],d=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(u-A)<.01&&Math.abs(h-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(u+A)<.1&&Math.abs(h+m)<.1&&Math.abs(d+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,M=(g+1)/2,v=(u+A)/4,C=(h+m)/4,B=(d+p)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=v/n,r=C/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=v/s,r=B/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=C/r,s=B/r),this.set(n,s,r,e),this}let I=Math.sqrt((p-d)*(p-d)+(h-m)*(h-m)+(A-u)*(A-u));return Math.abs(I)<.001&&(I=1),this.x=(p-d)/I,this.y=(h-m)/I,this.z=(A-u)/I,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vn=class extends bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends bi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,u,h,A,f,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,u,h,A,f,d,m,p)}set(t,e,n,s,r,a,o,c,l,u,h,A,f,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=A,g[3]=f,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let A=a*u,f=a*h,d=o*u,m=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+d*l,e[5]=A-m*l,e[9]=-o*c,e[2]=m-A*l,e[6]=d+f*l,e[10]=a*c}else if(t.order==="YXZ"){let A=c*u,f=c*h,d=l*u,m=l*h;e[0]=A+m*o,e[4]=d*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-d,e[6]=m+A*o,e[10]=a*c}else if(t.order==="ZXY"){let A=c*u,f=c*h,d=l*u,m=l*h;e[0]=A-m*o,e[4]=-a*h,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*u,e[9]=m-A*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let A=a*u,f=a*h,d=o*u,m=o*h;e[0]=c*u,e[4]=d*l-f,e[8]=A*l+m,e[1]=c*h,e[5]=m*l+A,e[9]=f*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let A=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*u,e[4]=m-A*h,e[8]=d*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*h+d,e[10]=A-m*h}else if(t.order==="XZY"){let A=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=A*h+m,e[5]=a*u,e[9]=f*h-d,e[2]=d*h-f,e[6]=o*u,e[10]=m*h+A}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Np)}lookAt(t,e,n){let s=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),_s.crossVectors(n,nn),_s.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),_s.crossVectors(n,nn)),_s.normalize(),_o.crossVectors(nn,_s),s[0]=_s.x,s[4]=_o.x,s[8]=nn.x,s[1]=_s.y,s[5]=_o.y,s[9]=nn.y,s[2]=_s.z,s[6]=_o.z,s[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],A=n[9],f=n[13],d=n[2],m=n[6],p=n[10],g=n[14],I=n[3],x=n[7],y=n[11],M=n[15],v=s[0],C=s[4],B=s[8],w=s[12],T=s[1],L=s[5],P=s[9],O=s[13],N=s[2],K=s[6],$=s[10],J=s[14],rt=s[3],G=s[7],j=s[11],ct=s[15];return r[0]=a*v+o*T+c*N+l*rt,r[4]=a*C+o*L+c*K+l*G,r[8]=a*B+o*P+c*$+l*j,r[12]=a*w+o*O+c*J+l*ct,r[1]=u*v+h*T+A*N+f*rt,r[5]=u*C+h*L+A*K+f*G,r[9]=u*B+h*P+A*$+f*j,r[13]=u*w+h*O+A*J+f*ct,r[2]=d*v+m*T+p*N+g*rt,r[6]=d*C+m*L+p*K+g*G,r[10]=d*B+m*P+p*$+g*j,r[14]=d*w+m*O+p*J+g*ct,r[3]=I*v+x*T+y*N+M*rt,r[7]=I*C+x*L+y*K+M*G,r[11]=I*B+x*P+y*$+M*j,r[15]=I*w+x*O+y*J+M*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],A=t[10],f=t[14],d=t[3],m=t[7],p=t[11],g=t[15],I=c*f-l*A,x=o*f-l*h,y=o*A-c*h,M=a*f-l*u,v=a*A-c*u,C=a*h-o*u;return e*(m*I-p*x+g*y)-n*(d*I-p*M+g*v)+s*(d*x-m*M+g*C)-r*(d*y-m*v+p*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],A=t[10],f=t[11],d=t[12],m=t[13],p=t[14],g=t[15],I=e*o-n*a,x=e*c-s*a,y=e*l-r*a,M=n*c-s*o,v=n*l-r*o,C=s*l-r*c,B=u*m-h*d,w=u*p-A*d,T=u*g-f*d,L=h*p-A*m,P=h*g-f*m,O=A*g-f*p,N=I*O-x*P+y*L+M*T-v*w+C*B;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/N;return t[0]=(o*O-c*P+l*L)*K,t[1]=(s*P-n*O-r*L)*K,t[2]=(m*C-p*v+g*M)*K,t[3]=(A*v-h*C-f*M)*K,t[4]=(c*T-a*O-l*w)*K,t[5]=(e*O-s*T+r*w)*K,t[6]=(p*y-d*C-g*x)*K,t[7]=(u*C-A*y+f*x)*K,t[8]=(a*P-o*T+l*B)*K,t[9]=(n*T-e*P-r*B)*K,t[10]=(d*v-m*y+g*I)*K,t[11]=(h*y-u*v-f*I)*K,t[12]=(o*w-a*L-c*B)*K,t[13]=(e*L-n*w+s*B)*K,t[14]=(m*x-d*M-p*I)*K,t[15]=(u*M-h*x+A*I)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,A=r*l,f=r*u,d=r*h,m=a*u,p=a*h,g=o*h,I=c*l,x=c*u,y=c*h,M=n.x,v=n.y,C=n.z;return s[0]=(1-(m+g))*M,s[1]=(f+y)*M,s[2]=(d-x)*M,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(A+g))*v,s[6]=(p+I)*v,s[7]=0,s[8]=(d+x)*C,s[9]=(p-I)*C,s[10]=(1-(A+m))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),c=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let l=1/a,u=1/o,h=1/c;return In.elements[0]*=l,In.elements[1]*=l,In.elements[2]*=l,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,e.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=dn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),A=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===dn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===zr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=A,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=dn,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),A=-(e+t)/(e-t),f=-(n+s)/(n-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===dn)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===zr)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=A,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new Y,In=new de,Lp=new Y(0,0,0),Np=new Y(1,1,1),_s=new Y,_o=new Y,nn=new Y,Th=new de,Rh=new ze,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],A=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(A,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(A,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(A,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Th.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Th,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Dh=new Y,br=new ze,Xn=new de,Eo=new Y,Ba=new Y,kp=new Y,Pp=new ze,Qh=new Y(1,0,0),Fh=new Y(0,1,0),Lh=new Y(0,0,1),Nh={type:"added"},Op={type:"removed"},Sr={type:"childadded",child:null},Rl={type:"childremoved",child:null},Dl=!0,Ql=!0,Hi=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new ji,n=new ze,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ne}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Dl,this.matrixWorldAutoUpdate=Ql,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Qh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Lh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Lh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ba,Eo,this.up):Xn.lookAt(Eo,Ba,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Xn),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Rl.child=t,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),A=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),A.length>0&&(n.skeletons=A),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ql=t}};Hi.DEFAULT_UP=new Y(0,1,0);var Zi=class extends Hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(l,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],A=u.position.distanceTo(h.position),f=.02,d=.005;l.inputState.pinching&&A>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&A<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Fl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var St=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=wp(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fl(a,r,t+1/3),this.g=Fl(a,r,t),this.b=Fl(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=Lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return _e.workingToColorSpace(zi.copy(this),t),Math.round(xe(zi.r*255,0,255))*65536+Math.round(xe(zi.g*255,0,255))*256+Math.round(xe(zi.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(zi.copy(this),e);let n=zi.r,s=zi.g,r=zi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(zi.copy(this),e),t.r=zi.r,t.g=zi.g,t.b=zi.b,t}getStyle(t=Ze){_e.workingToColorSpace(zi.copy(this),t);let e=zi.r,n=zi.g,s=zi.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cn),this.setHSL(Cn.h+t,Cn.s+e,Cn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cn),t.getHSL(Ys),Cn.s===0&&(Cn.h=Ys.h),Ys.s===0&&(Ys.h=Cn.h);let n=Bl(Cn.h,Ys.h,e),s=Bl(Cn.s,Ys.s,e),r=Bl(Cn.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zi=new St;St.NAMES=Lu;var js=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_n=new Y,Zn=new Y,Ll=new Y,jn=new Y,wr=new Y,Tr=new Y,Uh=new Y,Nl=new Y,Ul=new Y,kl=new Y,Pl=new Fe,Ol=new Fe,Gl=new Fe,La=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),Zn.subVectors(n,e),Ll.subVectors(t,e);let a=_n.dot(_n),o=_n.dot(Zn),c=_n.dot(Ll),l=Zn.dot(Zn),u=Zn.dot(Ll),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let A=1/h,f=(l*c-o*u)*A,d=(a*u-o*c)*A;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,jn.x),c.addScaledVector(a,jn.y),c.addScaledVector(o,jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Pl.setScalar(0),Ol.setScalar(0),Gl.setScalar(0),Pl.fromBufferAttribute(t,e),Ol.fromBufferAttribute(t,n),Gl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Pl,r.x),a.addScaledVector(Ol,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),Zn.subVectors(t,e),_n.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),_n.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,n),Tr.subVectors(r,n),Nl.subVectors(t,n);let c=wr.dot(Nl),l=Tr.dot(Nl);if(c<=0&&l<=0)return e.copy(n);Ul.subVectors(t,s);let u=wr.dot(Ul),h=Tr.dot(Ul);if(u>=0&&h<=u)return e.copy(s);let A=c*h-u*l;if(A<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(wr,a);kl.subVectors(t,r);let f=wr.dot(kl),d=Tr.dot(kl);if(d>=0&&f<=d)return e.copy(r);let m=f*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Tr,o);let p=u*d-f*h;if(p<=0&&h-u>=0&&f-d>=0)return Uh.subVectors(r,s),o=(h-u)/(h-u+(f-d)),e.copy(s).addScaledVector(Uh,o);let g=1/(p+m+A);return a=m*g,o=A*g,e.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ba),yo.subVectors(this.max,ba),Rr.subVectors(t.a,ba),Dr.subVectors(t.b,ba),Qr.subVectors(t.c,ba),!zl(zp,Rr,Dr,Qr,yo)))return!1;Es.subVectors(Dr,Rr),xs.subVectors(Qr,Dr),Ws.subVectors(Rr,Qr);let e=[0,-Es.z,Es.y,0,-xs.z,xs.y,0,-Ws.z,Ws.y,Es.z,0,-Es.x,xs.z,0,-xs.x,Ws.z,0,-Ws.x,-Es.y,Es.x,0,-xs.y,xs.x,0,-Ws.y,Ws.x,0];return zl(e,Rr,Dr,Qr,yo)?(vo.crossVectors(Es,xs),e=[vo.x,vo.y,vo.z],zl(e,Rr,Dr,Qr,yo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],En=new Y,xo=new kn,Rr=new Y,Dr=new Y,Qr=new Y,Es=new Y,xs=new Y,Ws=new Y,ba=new Y,yo=new Y,vo=new Y,qs=new Y,zp=[1,0,0,0,1,0,0,0,1];function zl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),c=t.dot(qs),l=e.dot(qs),u=n.dot(qs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var fi=new Y,Mo=new le,Hp=0,we=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?MA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix3(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyMatrix4(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.applyNormalMatrix(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fi.fromBufferAttribute(this,e),fi.transformDirection(t),this.setXYZ(e,fi.x,fi.y,fi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rp(t,this.array)}};var Na=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ua=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ti=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=new kn,Sa=new Y,Hl=new Y,vs=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(Hl)),this.expandByPoint(Sa.copy(t.center).sub(Hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,fn=new de,Vl=new Hi,Fr=new Y,sn=new kn,wa=new kn,Qn=new Y,Bo=new Y,bo=new Y,_i=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bp(t)?Ua:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Vl.lookAt(t),Vl.updateMatrix(),this.applyMatrix4(Vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ti(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bo.addVectors(this.boundingBox.min,sn.min),bo.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Bo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];wa.setFromBufferAttribute(o),this.morphTargetsRelative?(Bo.addVectors(sn.min,wa.min),bo.addVectors(sn.max,wa.max),sn.expandByPoint(Bo),sn.expandByPoint(bo)):(sn.expandByPoint(wa.min),sn.expandByPoint(wa.max))}sn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Qn.fromBufferAttribute(o,l),c&&(Fr.fromBufferAttribute(t,l),Qn.add(Fr)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new Y,c[w]=new Y;let u=new Y,h=new Y,A=new Y,f=new le,d=new le,m=new le,p=new Y,g=new Y;function I(w,T,L){l[w]=l[T]=l[L]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),A.fromBufferAttribute(n,L),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,L),h.sub(u),A.sub(u),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(A,-d.y).multiplyScalar(P),g.copy(A).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),o[w].add(p),o[T].add(p),o[L].add(p),c[w].add(g),c[T].add(g),c[L].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,T=x.length;w<T;++w){let L=x[w],P=L.start,O=L.count;for(let N=P,K=Math.min(t.count,P+O);N<K;N+=3)I(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new Y,M=new Y,v=new Y,C=new Y;function B(w){v.fromBufferAttribute(s,w),C.copy(v);let T=o[w];y.copy(T),y.sub(v.multiplyScalar(v.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(C.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(C,y).normalize()),M.crossVectors(C,T);let P=M.dot(c[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,T=n.count;w<T;++w)l[w]&&B(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let A=0,f=n.count;A<f;A++)n.setXYZ(A,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(t)for(let A=0,f=t.count;A<f;A+=3){let d=t.getX(A+0),m=t.getX(A+1),p=t.getX(A+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let A=0,f=e.count;A<f;A+=3)s.fromBufferAttribute(e,A+0),r.fromBufferAttribute(e,A+1),a.fromBufferAttribute(e,A+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(A+0,u.x,u.y,u.z),n.setXYZ(A+1,u.x,u.y,u.z),n.setXYZ(A+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qn.fromBufferAttribute(t,e),Qn.normalize(),t.setXYZ(e,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,h=o.normalized,A=new l.constructor(c.length*u),f=0,d=0;for(let m=0,p=c.length;m<p;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*u;for(let g=0;g<u;g++)A[d++]=l[f++]}return new we(A,u,h)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let A=l[u],f=t(A,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,A=l.length;h<A;h++){let f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let A=0,f=h.length;A<f;A++)u.push(h[A].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kl=new Y,Yp=new Y,Wp=new ne,xn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kl.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,ss=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=to(),this.name="",this.type="Material",this.blending=Fs,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cA,this.blendDst=qa,this.blendEquation=cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ts=new Y,Yl=new Y,So=new Y,wo=new Y,ac=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),wo.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=wo.dot(this.direction),c=-wo.dot(So),l=wo.lengthSq(),u=Math.abs(1-a*a),h,A,f,d;if(u>0)if(h=a*c-o,A=a*o-c,d=r*u,h>=0)if(A>=-d)if(A<=d){let m=1/u;h*=m,A*=m,f=h*(h+a*A+2*o)+A*(a*h+A+2*c)+l}else A=r,h=Math.max(0,-(a*A+o)),f=-h*h+A*(A+2*c)+l;else A=-r,h=Math.max(0,-(a*A+o)),f=-h*h+A*(A+2*c)+l;else A<=-d?(h=Math.max(0,-(-a*r+o)),A=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+A*(A+2*c)+l):A<=d?(h=0,A=Math.min(Math.max(-r,-c),r),f=A*(A+2*c)+l):(h=Math.max(0,-(a*r+o)),A=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+A*(A+2*c)+l);else A=a>0?-r:r,h=Math.max(0,-(a*A+o)),f=-h*h+A*(A+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yl).addScaledVector(So,A),f}intersectSphere(t,e){if(t.radius<0)return null;ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,A=this.origin;return l>=0?(n=(t.min.x-A.x)*l,s=(t.max.x-A.x)*l):(n=(t.max.x-A.x)*l,s=(t.min.x-A.x)*l),u>=0?(r=(t.min.y-A.y)*u,a=(t.max.y-A.y)*u):(r=(t.max.y-A.y)*u,a=(t.min.y-A.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-A.z)*h,c=(t.max.z-A.z)*h):(o=(t.max.z-A.z)*h,c=(t.min.z-A.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=t.x-a.x,A=t.y-a.y,f=t.z-a.z,d=e.x-a.x,m=e.y-a.y,p=e.z-a.z,g=n.x-a.x,I=n.y-a.y,x=n.z-a.z,y=Math.abs(c),M=Math.abs(l),v=Math.abs(u),C,B,w,T,L,P,O,N,K,$,J,rt;if(y>=M&&y>=v?(w=c,P=h,K=d,rt=g,c>=0?(C=l,B=u,T=A,L=f,O=m,N=p,$=I,J=x):(C=u,B=l,T=f,L=A,O=p,N=m,$=x,J=I)):M>=v?(w=l,P=A,K=m,rt=I,l>=0?(C=u,B=c,T=f,L=h,O=p,N=d,$=x,J=g):(C=c,B=u,T=h,L=f,O=d,N=p,$=g,J=x)):(w=u,P=f,K=p,rt=x,u>=0?(C=c,B=l,T=h,L=A,O=d,N=m,$=g,J=I):(C=l,B=c,T=A,L=h,O=m,N=d,$=I,J=g)),w===0)return null;let G=C/w,j=B/w,ct=1/w,dt=T-G*P,Tt=L-j*P,tt=O-G*K,xt=N-j*K,st=$-G*rt,Vt=J-j*rt,wt=st*xt-Vt*tt,Yt=dt*Vt-Tt*st,he=tt*Tt-xt*dt;if(s){if(wt<0||Yt<0||he<0)return null}else if((wt<0||Yt<0||he<0)&&(wt>0||Yt>0||he>0))return null;let zt=wt+Yt+he;if(zt===0)return null;let me=ct*(wt*P+Yt*K+he*rt);return(zt>0?me<0:me>0)?null:this.at(me/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oc=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new de,Js=new ac,To=new vs,Ph=new Y,Ro=new Y,Do=new Y,Qo=new Y,Oh=new Y,Gh=new Y,zh=new Y,Fo=new le,Lo=new le,No=new le,Wl=new Fe,Uo=new Fe,Hh=new Y,ko=new Y,pe=class extends Hi{constructor(t=new _i,e=new oc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Uo.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Wl.fromBufferAttribute(a[l],e),o?Uo.addScaledVector(Wl,h):Uo.addScaledVector(Wl.sub(n),h))}n.add(Uo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(To.containsPoint(Js.origin)===!1&&(Js.intersectSphere(To,Ph)===null||Js.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(kh.copy(r).invert(),Js.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,A=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=A.length;d<m;d++){let p=A[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let v=o.getX(y),C=o.getX(y+1),B=o.getX(y+2);s=Po(this,g,t,n,l,u,h,v,C,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);s=Po(this,a,t,n,l,u,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=A.length;d<m;d++){let p=A[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let v=y,C=y+1,B=y+2;s=Po(this,g,t,n,l,u,h,v,C,B),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=p,x=p+1,y=p+2;s=Po(this,a,t,n,l,u,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Jp(i,t,e,n,s,r,a,o){let c;if(t.side===Ni?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Qs,o),c===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ko);return l<e.near||l>e.far?null:{distance:l,point:ko.clone(),object:i}}function Po(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ro),i.getVertexAttribute("position",c,Do),i.getVertexAttribute("position",l,Qo);let u=Jp(i,t,e,n,Ro,Do,Qo,Hh);if(u){let h=new Y;La.getBarycoord(Hh,Ro,Do,Qo,h),s&&(i.getVertexAttribute("uv",o,Fo),i.getVertexAttribute("uv",c,Lo),i.getVertexAttribute("uv",l,No),u.uv=new le().addScaledVector(Fo,h.x).addScaledVector(Lo,h.y).addScaledVector(No,h.z)),r&&(i.getVertexAttribute("uv1",o,Fo),i.getVertexAttribute("uv1",c,Lo),i.getVertexAttribute("uv1",l,No),u.uv1=new le().addScaledVector(Fo,h.x).addScaledVector(Lo,h.y).addScaledVector(No,h.z)),a&&(i.getVertexAttribute("normal",o,Oh),i.getVertexAttribute("normal",c,Gh),i.getVertexAttribute("normal",l,zh),u.normal=new Y().addScaledVector(Oh,h.x).addScaledVector(Gh,h.y).addScaledVector(zh,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let A={a:o,b:c,c:l,normal:new Y,materialIndex:0};La.getNormal(Ro,Do,Qo,A.normal),u.face=A,u.barycoord=h}return u}var Mn=class extends bi{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ve,u=Ve,h,A){super(null,a,o,c,l,u,s,r,h,A),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new de,Vh=new de,Oo=[],Kh=new kn,Xp=new de,Ta=new pe,Ra=new vs,Li=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Kh.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Kh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Ra.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ra)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ta.geometry=this.geometry,Ta.material=this.material,Ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ra.copy(this.boundingSphere),Ra.applyMatrix4(n),t.ray.intersectsSphere(Ra)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Vh.multiplyMatrices(n,Lr),Ta.matrixWorld=Vh,Ta.raycast(t,Oo);for(let a=0,o=Oo.length;a<o;a++){let c=Oo[a];c.instanceId=r,c.object=this,e.push(c)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mn(new Float32Array(s*this.count),s,this.count,pn,xi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new vs,Zp=new le(.5,.5),Go=new Y,Ms=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],A=r[6],f=r[7],d=r[8],m=r[9],p=r[10],g=r[11],I=r[12],x=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,f-u,g-d,M-I).normalize(),s[1].setComponents(l+a,f+u,g+d,M+I).normalize(),s[2].setComponents(l+o,f+h,g+m,M+x).normalize(),s[3].setComponents(l-o,f-h,g-m,M-x).normalize(),n)s[4].setComponents(c,A,p,y).normalize(),s[5].setComponents(l-c,f-A,g-p,M-y).normalize();else if(s[4].setComponents(l-c,f-A,g-p,M-y).normalize(),e===dn)s[5].setComponents(l+c,f+A,g+p,M+y).normalize();else if(e===zr)s[5].setComponents(c,A,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Zp.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yh=new de,cc=class i{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(Yh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bs=class extends bi{constructor(t=[],e,n,s,r,a,o,c,l,u,h,A){super(null,a,o,c,l,u,s,r,h,A),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},ka=class extends Bs{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=yn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Wr=class extends Bs{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Gn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Pa=class extends bi{constructor(t=[],e=Gn,n,s,r,a,o,c,l,u){super(t,e,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$s=class extends bi{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends bi{constructor(t,e,n=Bn,s,r,a,o=Ve,c=Ve,l,u=Nn,h=1){if(u!==Nn&&u!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let A={width:t,height:e,depth:h};super(A,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends rs{constructor(t,e=Bn,n=Gn,s,r,a=Ve,o=Ve,c,l=Nn){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ga=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bs=class i extends _i{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],A=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ti(l,3)),this.setAttribute("normal",new ti(u,3)),this.setAttribute("uv",new ti(h,2));function d(m,p,g,I,x,y,M,v,C,B,w){let T=y/C,L=M/B,P=y/2,O=M/2,N=v/2,K=C+1,$=B+1,J=0,rt=0,G=new Y;for(let j=0;j<$;j++){let ct=j*L-O;for(let dt=0;dt<K;dt++){let Tt=dt*T-P;G[m]=Tt*I,G[p]=ct*x,G[g]=N,l.push(G.x,G.y,G.z),G[m]=0,G[p]=0,G[g]=v>0?1:-1,u.push(G.x,G.y,G.z),h.push(dt/C),h.push(1-j/B),J+=1}}for(let j=0;j<B;j++)for(let ct=0;ct<C;ct++){let dt=A+ct+K*j,Tt=A+ct+K*(j+1),tt=A+(ct+1)+K*(j+1),xt=A+(ct+1)+K*j;c.push(dt,Tt,xt),c.push(Tt,tt,xt),rt+=6}o.addGroup(f,rt,w),f+=rt,A+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var lc=class i extends _i{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new ti(r,3)),this.setAttribute("normal",new ti(r.slice(),3)),this.setAttribute("uv",new ti(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(I){let x=new Y,y=new Y,M=new Y;for(let v=0;v<e.length;v+=3)f(e[v+0],x),f(e[v+1],y),f(e[v+2],M),c(x,y,M,I)}function c(I,x,y,M){let v=M+1,C=[];for(let B=0;B<=v;B++){C[B]=[];let w=I.clone().lerp(y,B/v),T=x.clone().lerp(y,B/v),L=v-B;for(let P=0;P<=L;P++)P===0&&B===v?C[B][P]=w:C[B][P]=w.clone().lerp(T,P/L)}for(let B=0;B<v;B++)for(let w=0;w<2*(v-B)-1;w++){let T=Math.floor(w/2);w%2===0?(A(C[B][T+1]),A(C[B+1][T]),A(C[B][T])):(A(C[B][T+1]),A(C[B+1][T+1]),A(C[B+1][T]))}}function l(I){let x=new Y;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(I),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function u(){let I=new Y;for(let x=0;x<r.length;x+=3){I.x=r[x+0],I.y=r[x+1],I.z=r[x+2];let y=p(I)/2/Math.PI+.5,M=g(I)/Math.PI+.5;a.push(y,1-M)}d(),h()}function h(){for(let I=0;I<a.length;I+=6){let x=a[I+0],y=a[I+2],M=a[I+4],v=Math.max(x,y,M),C=Math.min(x,y,M);v>.9&&C<.1&&(x<.2&&(a[I+0]+=1),y<.2&&(a[I+2]+=1),M<.2&&(a[I+4]+=1))}}function A(I){r.push(I.x,I.y,I.z)}function f(I,x){let y=I*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function d(){let I=new Y,x=new Y,y=new Y,M=new Y,v=new le,C=new le,B=new le;for(let w=0,T=0;w<r.length;w+=9,T+=6){I.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),v.set(a[T+0],a[T+1]),C.set(a[T+2],a[T+3]),B.set(a[T+4],a[T+5]),M.copy(I).add(x).add(y).divideScalar(3);let L=p(M);m(v,T+0,I,L),m(C,T+2,x,L),m(B,T+4,y,L)}}function m(I,x,y,M){M<0&&I.x===1&&(a[x]=I.x-1),y.x===0&&y.z===0&&(a[x]=M/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function g(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var za=class i extends lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ei=class i extends _i{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=t/o,A=e/c,f=[],d=[],m=[],p=[];for(let g=0;g<u;g++){let I=g*A-a;for(let x=0;x<l;x++){let y=x*h-r;d.push(y,-I,0),m.push(0,0,1),p.push(x/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let I=0;I<o;I++){let x=I+l*g,y=I+l*(g+1),M=I+1+l*(g+1),v=I+1+l*g;f.push(x,y,v),f.push(y,M,v)}this.setIndex(f),this.setAttribute("position",new ti(d,3)),this.setAttribute("normal",new ti(m,3)),this.setAttribute("uv",new ti(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wh(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Vi(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function BA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Nu={clone:fr,merge:Vi},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new de().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ac=class extends Si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ss=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var di=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=xc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},as=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ws=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break i}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends ws{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-n;break;case jl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,c=2*n-e;break;case jl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,A=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-A*p+2*A*m-A*d,I=(1+A)*p+(-1.5-2*A)*m+(-.5+A)*d+1,x=(-1-f)*p+(1.5+f)*m+.5*d,y=f*p-f*m;for(let M=0;M!==o;++M)r[M]=g*a[u+M]+I*a[l+M]+x*a[c+M]+y*a[h+M];return r}},fc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(s-e),h=1-u;for(let A=0;A!==o;++A)r[A]=a[l+A]*h+a[c+A]*u;return r}},dc=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends ws{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*d;return r}let A=o*2,f=t-1;for(let d=0;d!==o;++d){let m=a[l+d],p=a[c+d],g=f*A+d*2,I=h[g],x=h[g+1],y=t*A+d*2,M=u[y],v=u[y+1],C=i0(n,e,I,M,s);r[d]=Uu(C,m,x,v,p)}return r}};function Uu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function i0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Uu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=e0(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var on=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case ic:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break;case Jl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Yo;case this.InterpolantFactoryMethodBezier:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){re("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){re("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){re("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,A=h-n,f=h+n;for(let d=0;d!==n;++d){let m=e[h+d];if(m!==e[A+d]||m!==e[f+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,A=a*n;for(let f=0;f!==n;++f)e[A+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ic;var Ts=class extends on{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Da;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="color";var mc=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="number";var Ic=class extends ws{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)ze.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ha=class extends on{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ic(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends on{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Da;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends on{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="vector";var $l={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Xh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Xh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Xh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _c=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,A=l.length;h<A;h+=2){let f=l[h],d=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ku=new _c,tr=class{constructor(t){this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tr.DEFAULT_MATERIAL_NAME="__DEFAULT";var es={},tA=class extends Error{constructor(t,e){super(t),this.response=e}},er=class extends tr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=$l.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(es[t]!==void 0){es[t].push({onLoad:e,onProgress:n,onError:s});return}es[t]=[],es[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=es[t],h=l.body.getReader(),A=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=A?parseInt(A):0,d=f!==0,m=0,p=new ReadableStream({start(g){I();function I(){h.read().then(({done:x,value:y})=>{if(x)g.close();else{m+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:f});for(let v=0,C=u.length;v<C;v++){let B=u[v];B.onProgress&&B.onProgress(M)}g.enqueue(y),I()}},x=>{g.error(x)})}}});return new Response(p)}else throw new tA(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),A=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(A);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{$l.add(`file:${t}`,l);let u=es[t];delete es[t];for(let h=0,A=u.length;h<A;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=es[t];if(u===void 0)throw this.manager.itemError(t),l;delete es[t];for(let h=0,A=u.length;h<A;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=class extends Hi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ir=class extends qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ql=new de,Zh=new Y,jh=new Y,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=oe,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ql,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(ql)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ho=new Y,Vo=new ze,Fn=new Y,Ka=class extends Hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ho,Vo,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ho,Vo,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ho,Vo,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ys=new Y,$h=new le,tu=new le,Bi=class extends Ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,$h,tu),e.subVectors(tu,$h)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eA=class extends Va{constructor(){super(new Bi(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new eA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ya=class extends Ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},iA=class extends Va{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hi.DEFAULT_UP),this.updateMatrix(),this.target=new Hi,this.shadow=new iA}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ji=class extends _i{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ur=-90,kr=1,Jr=class extends Hi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bi(Ur,kr,t,e);s.layers=this.layers,this.add(s);let r=new Bi(Ur,kr,t,e);r.layers=this.layers,this.add(r);let a=new Bi(Ur,kr,t,e);a.layers=this.layers,this.add(a);let o=new Bi(Ur,kr,t,e);o.layers=this.layers,this.add(o);let c=new Bi(Ur,kr,t,e);c.layers=this.layers,this.add(c);let l=new Bi(Ur,kr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),A=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,A,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ec=class extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bA="\\[\\]\\.:\\/",n0=new RegExp("["+bA+"]","g"),SA="[^"+bA+"]",s0="[^"+bA.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",SA),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",SA),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",SA),l0=new RegExp("^"+r0+a0+o0+c0+"$"),A0=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],nA=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(t){let e=l0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(s)||Ko.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;re("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=nA;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var C_=new Float32Array(1);var sA=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function wA(i,t,e,n){let s=h0(n);switch(e){case CA:return i*t;case pn:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case $i:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case ar:return i*t*3/s.components*s.byteLength;case Ke:return i*t*4/s.components*s.byteLength;case Sc:return i*t*4/s.components*s.byteLength;case ks:case ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case As:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:case or:return Math.max(i,16)*Math.max(t,8)/4;case ta:case Ps:return Math.max(i,8)*Math.max(t,8)/2;case ea:case cr:case ia:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lr:case Ar:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Os:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gs:case zc:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case aa:case oa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hr:case ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h0(i){switch(i){case oe:case mA:return{byteLength:1,components:1};case cs:case IA:case li:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Bn:case yc:case xi:return{byteLength:4,components:1};case jr:case $r:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function of(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function f0(i){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,A=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),c.onUploadCallback();let d;if(u instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=i.HALF_FLOAT;else if(u instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=i.SHORT;else if(u instanceof Uint32Array)d=i.UNSIGNED_INT;else if(u instanceof Int32Array)d=i.INT;else if(u instanceof Int8Array)d=i.BYTE;else if(u instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:A}}function n(c,l,u){let h=l.array,A=l.updateRanges;if(i.bindBuffer(u,c),A.length===0)i.bufferSubData(u,0,h);else{A.sort(s);let f=0;for(let d=1;d<A.length;d++){let m=A[f],p=A[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,A[f]=p)}A.length=f+1;for(let d=0,m=A.length;d<m;d++){let p=A[d];i.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,ug=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Tg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,_m=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,Rm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,Fm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,Pm=`#define TOON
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
}`,Om=`#define TOON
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
}`,Gm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:g0,alphamap_pars_fragment:m0,alphatest_fragment:I0,alphatest_pars_fragment:C0,aomap_fragment:_0,aomap_pars_fragment:E0,batching_pars_vertex:x0,batching_vertex:y0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:B0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:D0,color_fragment:Q0,color_pars_fragment:F0,color_pars_vertex:L0,color_vertex:N0,common:U0,defaultnormal_vertex:k0,displacementmap_pars_vertex:P0,displacementmap_vertex:O0,emissivemap_fragment:G0,emissivemap_pars_fragment:z0,colorspace_fragment:H0,colorspace_pars_fragment:V0,envmap_fragment:K0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:W0,envmap_pars_vertex:q0,envmap_physical_pars_fragment:rg,envmap_vertex:J0,fog_vertex:X0,fog_pars_vertex:Z0,fog_fragment:j0,fog_pars_fragment:$0,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ig,lights_lambert_pars_fragment:ng,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:cg,lights_phong_pars_fragment:lg,lights_physical_fragment:Ag,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,lightprobes_pars_fragment:pg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Cg,map_fragment:_g,map_pars_fragment:Eg,map_particle_fragment:xg,map_particle_pars_fragment:yg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Bg,morphcolor_vertex:bg,morphnormal_vertex:Sg,morphtarget_pars_vertex:wg,morphtarget_vertex:Tg,normal_fragment_begin:Rg,normal_fragment_maps:Dg,normal_pars_fragment:Qg,normal_pars_vertex:Fg,normal_vertex:Lg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:kg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Og,opaque_fragment:Gg,packing:zg,premultiplied_alpha_fragment:Hg,project_vertex:Vg,dithering_fragment:Kg,dithering_pars_fragment:Yg,roughnessmap_fragment:Wg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:Xg,shadowmap_vertex:Zg,shadowmask_pars_fragment:jg,skinbase_vertex:$g,skinning_pars_vertex:tm,skinning_vertex:em,skinnormal_vertex:im,specularmap_fragment:nm,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:cm,uv_pars_fragment:lm,uv_pars_vertex:Am,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:gm,cube_vert:mm,cube_frag:Im,depth_vert:Cm,depth_frag:_m,distance_vert:Em,distance_frag:xm,equirect_vert:ym,equirect_frag:vm,linedashed_vert:Mm,linedashed_frag:Bm,meshbasic_vert:bm,meshbasic_frag:Sm,meshlambert_vert:wm,meshlambert_frag:Tm,meshmatcap_vert:Rm,meshmatcap_frag:Dm,meshnormal_vert:Qm,meshnormal_frag:Fm,meshphong_vert:Lm,meshphong_frag:Nm,meshphysical_vert:Um,meshphysical_frag:km,meshtoon_vert:Pm,meshtoon_frag:Om,points_vert:Gm,points_frag:zm,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Km,sprite_frag:Ym},no=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ni,blending:sr});r.uniforms.tEquirect.value=e;let a=new pe(s,r),o=e.minFilter;return e.minFilter===ai&&(e.minFilter=Le),new Jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Yc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new pe(new bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gn||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ou(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wc(i,t,e){return new no(i,{minFilter:ai,generateMipmaps:t,type:li,colorSpace:Zs,depthBuffer:e})}function ua(i,t,e){return new Si({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Ni,blending:sr,depthTest:!1,depthWrite:!1})}function Pu(i){return ua(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ou(i){return ua(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wm=256,Gu=256,qm=512,DA=class{constructor(t){this._cubeMapGenerator=new Yc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Hc(6/r),16),Wm),o=Math.min(2*a,Gu),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wc(a,!1,!1),n.texture.minFilter=Le);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jm());let A=this._blurMaterial.uniforms;return A.envMap.value=h.texture,A.falloff.value=-.5/(u*u),A.level.value=Math.log2(h.width/o),A.sourceSize.value=o,A.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gn||t.mapping===Us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),Gu),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jm(){return ua("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Vn={basic:{uniforms:Vi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Vi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Vi([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Vi([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Vi([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new St(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Vi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Vi([Pt.points,Pt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Vi([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Vi([Pt.common,Pt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Vi([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Vi([Pt.sprite,Pt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Vi([Pt.common,Pt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Vi([Pt.lights,Pt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Vn.physical={uniforms:Vi([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Vc={r:0,b:0,g:0},Xm=new de,cf=new ne;cf.set(-1,0,0,0,1,0,0,0,1);function Zm(i,t,e,n,s,r){let a=new St(0),o=s===!0?0:1,c,l,u=null,h=0,A=null,f=new WeakMap,d=null;function m(M){let v=M.isScene===!0?M.background:null;if(v&&v.isTexture){let C=v.mapping;(C===Gn||C===Us||C===Xa||C===Za)&&M.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(M):v=t.get(v)}return v}function p(M){let v=M.background,C=f.get(M);C===void 0&&(C={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){C.texture.removeEventListener("dispose",C.onTextureDispose),C.texture=null,C.renderTarget.dispose(),C.renderTarget=null}},f.set(M,C));let B=M.backgroundBlurriness;if(C.texture!==v||C.version!==v.pmremVersion||C.blurriness!==B){let w=v.image;if(!(w&&(v.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;d===null&&(d=new DA(i)),C.renderTarget=d.fromTexture(v,B,C.renderTarget),C.texture!==v&&(C.texture!==null&&C.texture.removeEventListener("dispose",C.onTextureDispose),v.addEventListener("dispose",C.onTextureDispose),C.texture=v),C.version=v.pmremVersion,C.blurriness=B}return C.renderTarget.texture}function g(M){let v=!1,C=m(M);C===null?x(a,o):C&&C.isColor&&(x(C,1),v=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,r):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(M,v){let C=m(v);C&&C.isCubeTexture?(l===void 0&&(l=new pe(new bs(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:fr(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(B,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=C,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xm.makeRotationFromEuler(v.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cf),l.material.toneMapped=_e.getTransfer(C.colorSpace)!==Qe,(u!==C||h!==C.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,h=C.version,A=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new pe(new Ei(2,2),new Si({name:"BackgroundMaterial",uniforms:fr(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_e.getTransfer(C.colorSpace)!==Qe,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||h!==C.version||A!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,h=C.version,A=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,v){M.getRGB(Vc,BA(i)),e.buffers.color.setClear(Vc.r,Vc.g,Vc.b,v,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),o=v,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:g,addToRenderList:I,dispose:y}}function jm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=A(null),r=s,a=!1;function o(L,P,O,N,K){let $=!1,J=h(L,N,O,P);r!==J&&(r=J,l(r.object)),$=f(L,N,O,K),$&&d(L,N,O,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,y(L,P,O,N),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,P,O,N){let K=N.wireframe===!0,$=n[P.id];$===void 0&&($={},n[P.id]=$);let J=L.isInstancedMesh===!0?L.id:0,rt=$[J];rt===void 0&&(rt={},$[J]=rt);let G=rt[O.id];G===void 0&&(G={},rt[O.id]=G);let j=G[K];return j===void 0&&(j=A(c()),G[K]=j),j}function A(L){let P=[],O=[],N=[];for(let K=0;K<e;K++)P[K]=0,O[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,P,O,N){let K=r.attributes,$=P.attributes,J=0,rt=O.getAttributes();for(let G in rt)if(rt[G].location>=0){let ct=K[G],dt=$[G];if(dt===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(dt=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(dt=L.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function d(L,P,O,N){let K={},$=P.attributes,J=0,rt=O.getAttributes();for(let G in rt)if(rt[G].location>=0){let ct=$[G];ct===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),K[G]=dt,J++}r.attributes=K,r.attributesNum=J,r.index=N}function m(){let L=r.newAttributes;for(let P=0,O=L.length;P<O;P++)L[P]=0}function p(L){g(L,0)}function g(L,P){let O=r.newAttributes,N=r.enabledAttributes,K=r.attributeDivisors;O[L]=1,N[L]===0&&(i.enableVertexAttribArray(L),N[L]=1),K[L]!==P&&(i.vertexAttribDivisor(L,P),K[L]=P)}function I(){let L=r.newAttributes,P=r.enabledAttributes;for(let O=0,N=P.length;O<N;O++)P[O]!==L[O]&&(i.disableVertexAttribArray(O),P[O]=0)}function x(L,P,O,N,K,$,J){J===!0?i.vertexAttribIPointer(L,P,O,K,$):i.vertexAttribPointer(L,P,O,N,K,$)}function y(L,P,O,N){m();let K=N.attributes,$=O.getAttributes(),J=P.defaultAttributeValues;for(let rt in $){let G=$[rt];if(G.location>=0){let j=K[rt];if(j===void 0&&(rt==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),rt==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ct=j.normalized,dt=j.itemSize,Tt=t.get(j);if(Tt===void 0)continue;let tt=Tt.buffer,xt=Tt.type,st=Tt.bytesPerElement,Vt=xt===i.INT||xt===i.UNSIGNED_INT||j.gpuType===yc;if(j.isInterleavedBufferAttribute){let wt=j.data,Yt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,he=j.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let zt=0;zt<G.locationSize;zt++)g(G.location+zt,wt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let zt=0;zt<G.locationSize;zt++)p(G.location+zt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let zt=0;zt<G.locationSize;zt++)x(G.location+zt,dt/G.locationSize,xt,ct,Yt*st,(he+dt/G.locationSize*zt)*st,Vt)}else{if(j.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)g(G.location+wt,j.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let wt=0;wt<G.locationSize;wt++)x(G.location+wt,dt/G.locationSize,xt,ct,dt*st,dt/G.locationSize*wt*st,Vt)}}else if(J!==void 0){let ct=J[rt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}I()}function M(){w();for(let L in n){let P=n[L];for(let O in P){let N=P[O];for(let K in N){let $=N[K];for(let J in $)u($[J].object),delete $[J];delete N[K]}}delete n[L]}}function v(L){if(n[L.id]===void 0)return;let P=n[L.id];for(let O in P){let N=P[O];for(let K in N){let $=N[K];for(let J in $)u($[J].object),delete $[J];delete N[K]}}delete n[L.id]}function C(L){for(let P in n){let O=n[P];for(let N in O){let K=O[N];if(K[L.id]===void 0)continue;let $=K[L.id];for(let J in $)u($[J].object),delete $[J];delete K[L.id]}}}function B(L){for(let P in n){let O=n[P],N=L.isInstancedMesh===!0?L.id:0,K=O[N];if(K!==void 0){for(let $ in K){let J=K[$];for(let rt in J)u(J[rt].object),delete J[rt];delete K[$]}delete O[N],Object.keys(O).length===0&&delete n[P]}}}function w(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfObject:B,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:p,disableUnusedAttributes:I}}function $m(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let A=0;for(let f=0;f<u;f++)A+=l[f];e.update(A,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function t1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Ke&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let B=C===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==oe&&C!==xi&&!B&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(ae("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),A=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:A,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:I,maxVaryings:x,maxFragmentUniforms:y,maxSamples:M,samples:v}}function e1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,A){let f=h.length!==0||A||n!==0||s;return s=A,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,A){e=u(h,A,0)},this.setState=function(h,A,f){let d=h.clippingPlanes,m=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!p)r?u(null):l();else{let I=r?0:n,x=I*4,y=g.clippingState||null;c.value=y,y=u(d,A,x,f);for(let M=0;M!==x;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,A,f,d){let m=h!==null?h.length:0,p=null;if(m!==0){if(p=c.value,d!==!0||p===null){let g=f+m*4,I=A.matrixWorldInverse;o.getNormalMatrix(I),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,y=f;x!==m;++x,y+=4)a.copy(h[x]).applyMatrix4(I,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var zu=256,i1=3,n1=20,lf=256,Af=16,s1=3,r1=new Y,a1=new St,ha=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=r1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,A=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(a1));let p=new Jr(n,s,u);return p.position.copy(o),p.update(c,t),c.autoClear=h,c.autoClearColor=A,c.autoClearDepth=f,c.autoClearStencil=d,t.background=m,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zu,Hc(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===Us?this._setSize(t.image.length===0?zu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Wc(t,!1,!1),n=Math.log2(t)-i1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=c1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Af);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-s1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function o1(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function c1(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function l1(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`)}function A1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(A,f=!1){return A==null?null:f?a(A):r(A)}function r(A){if(A&&A.isTexture){let f=A.mapping;if(f===Xa||f===Za)if(t.has(A)){let d=t.get(A).texture;return o(d,A.mapping)}else{let d=A.image;if(d&&d.height>0){let m=new no(d.height);return m.fromEquirectangularTexture(i,A),t.set(A,m),A.addEventListener("dispose",l),o(m.texture,A.mapping)}else return null}}return A}function a(A){if(A&&A.isTexture&&A.isPMREMTexture!==!0){let f=A.mapping,d=f===Xa||f===Za,m=f===Gn||f===Us;if(d||m){let p=e.get(A),g=p!==void 0?p.texture.pmremVersion:0;if(A.isRenderTargetTexture&&A.pmremVersion!==g)return n===null&&(n=new ha(i)),p=d?n.fromEquirectangular(A,p):n.fromCubemap(A,p),p.texture.pmremVersion=A.pmremVersion,e.set(A,p),p.texture;if(p!==void 0)return p.texture;{let I=A.image;return d&&I&&I.height>0||m&&I&&c(I)?(n===null&&(n=new ha(i)),p=d?n.fromEquirectangular(A):n.fromCubemap(A),p.texture.pmremVersion=A.pmremVersion,e.set(A,p),A.addEventListener("dispose",u),p.texture):null}}}return A}function o(A,f){return f===Xa?A.mapping=Gn:f===Za&&(A.mapping=Us),A}function c(A){let f=0,d=6;for(let m=0;m<d;m++)A[m]!==void 0&&f++;return f===d}function l(A){let f=A.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function u(A){let f=A.target;f.removeEventListener("dispose",u);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function h1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function u(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function h(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let I=m!==null?m.count:p.count-1,x=p.count>=65535?Ua:Na,y=new x(Math.ceil(I/3)*6,1),M=y.array;if(m!==null){let C=m.array;g=m.version;for(let B=0,w=0;B<I;B+=3){let T=C[B+0],L=C[B+1],P=C[B+2];M[w++]=T,M[w++]=L,M[w++]=L,M[w++]=P,M[w++]=P,M[w++]=T}}else{g=p.version;for(let C=0,B=0;C<I;C+=3){let w=C+0,T=C+1,L=C+2;M[B++]=w,M[B++]=T,M[B++]=T,M[B++]=L,M[B++]=L,M[B++]=w}}y.version=g;let v=r.get(d);v&&t.remove(v),r.set(d,y)}function A(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:l,update:u,getWireframeAttribute:A,dispose:f}}function f1(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,A){i.drawElements(n,A,r,h*a),e.update(A,n,1)}function l(h,A,f){f!==0&&(i.drawElementsInstanced(n,A,r,h*a,f),e.update(A,n,f))}function u(h,A,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,h,0,f);let m=0;for(let p=0;p<f;p++)m+=A[p];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function d1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,t,e){let n=new WeakMap,s=new Fe;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,A=n.get(o);if(A===void 0||A.count!==h){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};A!==void 0&&A.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),m===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let v=new Float32Array(y*M*4*h),C=new vn(v,y,M,h);C.type=xi,C.needsUpdate=!0;let B=x*4;for(let T=0;T<h;T++){let L=p[T],P=g[T],O=I[T],N=y*M*4*T;for(let K=0;K<L.count;K++){let $=K*B;f===!0&&(s.fromBufferAttribute(L,K),v[N+$+0]=s.x,v[N+$+1]=s.y,v[N+$+2]=s.z,v[N+$+3]=0),d===!0&&(s.fromBufferAttribute(P,K),v[N+$+4]=s.x,v[N+$+5]=s.y,v[N+$+6]=s.z,v[N+$+7]=0),m===!0&&(s.fromBufferAttribute(O,K),v[N+$+8]=s.x,v[N+$+9]=s.y,v[N+$+10]=s.z,v[N+$+11]=O.itemSize===4?s.w:1)}}A={count:h,texture:C,size:new le(y,M)},n.set(o,A),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let d=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",A.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",A.size)}return{update:r}}function g1(i,t,e,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,A=t.get(l,h);if(r.get(A)!==u&&(t.update(A),r.set(A,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return A}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var m1={[lA]:"LINEAR_TONE_MAPPING",[AA]:"REINHARD_TONE_MAPPING",[hA]:"CINEON_TONE_MAPPING",[uA]:"ACES_FILMIC_TONE_MAPPING",[fA]:"AGX_TONE_MAPPING",[dA]:"NEUTRAL_TONE_MAPPING",[Ja]:"CUSTOM_TONE_MAPPING"};function I1(i,t,e,n,s,r){let a=new an(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new _i;u.setAttribute("position",new ti([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ti([0,2,0,0,2,0],2));let h=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),A=new pe(u,h),f=new Ya(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,I=null,x=[],y=!1,M=performance.now();this.setSize=function(v,C){a.setSize(v,C),o!==null&&o.setSize(v,C),c!==null&&c.setSize(v,C);for(let B=0;B<x.length;B++){let w=x[B];w.setSize&&w.setSize(v,C)}},this.setEffects=function(v){x=v,y=x.length>0&&x[0].isRenderPass===!0;let C=a.width,B=a.height;x.length>0&&o===null&&(o=new an(C,B,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new an(C,B,{type:li,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&x.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new rs(C,B),r===!0&&(l.format=zn,l.type=rr)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<x.length;T++){let L=x[T];L.setSize&&L.setSize(C,B),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(v,C){if(p||v.toneMapping===On&&x.length===0)return!1;if(I=C,C!==null){let B=C.width,w=C.height;(a.width!==B||a.height!==w)&&this.setSize(B,w)}return y===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=On,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=g,p=!0;let C=performance.now(),B=(C-M)/1e3;M=C;let w=a,T=o;for(let L=0;L<x.length;L++){let P=x[L];P.enabled!==!1&&(P.render(v,T,w,B),P.needsSwap!==!1&&(w=T,T=T===o?c:o))}if(d!==v.outputColorSpace||m!==v.toneMapping){d=v.outputColorSpace,m=v.toneMapping,h.defines={},_e.getTransfer(d)===Qe&&(h.defines.SRGB_TRANSFER="");let L=m1[m];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,v.setRenderTarget(I),v.render(A,f),I=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var hf=new bi,uf=new rs(1,1),ff=new Oa(1),df=new vn,pf=new Kr,gf=new Pa,Hu=[],Vu=[],Ku=new Float32Array(16),Yu=new Float32Array(9),Wu=new Float32Array(4);function fa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function yi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jc(i,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yi(e,t))return;i.uniform2fv(this.addr,t),vi(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yi(e,t))return;i.uniform3fv(this.addr,t),vi(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yi(e,t))return;i.uniform4fv(this.addr,t),vi(e,t)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vi(e,t)}else{if(yi(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),vi(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vi(e,t)}else{if(yi(e,n))return;Yu.set(n),i.uniformMatrix3fv(this.addr,!1,Yu),vi(e,n)}}function M1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vi(e,t)}else{if(yi(e,n))return;Ku.set(n),i.uniformMatrix4fv(this.addr,!1,Ku),vi(e,n)}}function B1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yi(e,t))return;i.uniform2iv(this.addr,t),vi(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yi(e,t))return;i.uniform3iv(this.addr,t),vi(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yi(e,t))return;i.uniform4iv(this.addr,t),vi(e,t)}}function T1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yi(e,t))return;i.uniform2uiv(this.addr,t),vi(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yi(e,t))return;i.uniform3uiv(this.addr,t),vi(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yi(e,t))return;i.uniform4uiv(this.addr,t),vi(e,t)}}function Xc(i){return i.version===0&&(i.compareFunction=xA,i.needsUpdate=!0),i}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(uf):r=hf,e.setTexture2D(t||r,s)}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(ff):r=gf,e.setTextureCube(t||r,s)}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||df,s)}function k1(i){switch(i){case 5126:return C1;case 35664:return _1;case 35665:return E1;case 35666:return x1;case 35674:return y1;case 35675:return v1;case 35676:return M1;case 5124:case 35670:return B1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return R1;case 36295:return D1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return U1}}function P1(i,t){i.uniform1fv(this.addr,t)}function O1(i,t){let e=fa(t,this.size,2);i.uniform2fv(this.addr,e)}function G1(i,t){let e=fa(t,this.size,3);i.uniform3fv(this.addr,e)}function z1(i,t){let e=fa(t,this.size,4);i.uniform4fv(this.addr,e)}function H1(i,t){let e=fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function V1(i,t){let e=fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K1(i,t){let e=fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Y1(i,t){i.uniform1iv(this.addr,t)}function W1(i,t){i.uniform2iv(this.addr,t)}function q1(i,t){i.uniform3iv(this.addr,t)}function J1(i,t){i.uniform4iv(this.addr,t)}function X1(i,t){i.uniform1uiv(this.addr,t)}function Z1(i,t){i.uniform2uiv(this.addr,t)}function j1(i,t){i.uniform3uiv(this.addr,t)}function $1(i,t){i.uniform4uiv(this.addr,t)}function tI(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);yi(n,r)||(i.uniform1iv(this.addr,r),vi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xc(uf):a=hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function eI(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);yi(n,r)||(i.uniform1iv(this.addr,r),vi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pf,r[a])}function iI(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);yi(n,r)||(i.uniform1iv(this.addr,r),vi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xc(ff):a=gf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function nI(i,t,e){let n=this.cache,s=t.length,r=Jc(e,s);yi(n,r)||(i.uniform1iv(this.addr,r),vi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||df,r[a])}function sI(i){switch(i){case 5126:return P1;case 35664:return O1;case 35665:return G1;case 35666:return z1;case 35674:return H1;case 35675:return V1;case 35676:return K1;case 5124:case 35670:return Y1;case 35667:case 35671:return W1;case 35668:case 35672:return q1;case 35669:case 35673:return J1;case 5125:return X1;case 36294:return Z1;case 36295:return j1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return tI;case 35679:case 36299:case 36307:return eI;case 35680:case 36300:case 36308:case 36293:return iI;case 36289:case 36303:case 36311:case 36292:return nI}}var QA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},FA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sI(e.type)}},LA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},TA=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function rI(i,t,e){let n=i.name,s=n.length;for(TA.lastIndex=0;;){let r=TA.exec(n),a=TA.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){qu(e,l===void 0?new QA(o,i,t):new FA(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new LA(o),qu(e,h)),e=h}}}var Aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);rI(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ju(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var aI=37297,oI=0;function cI(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xu=new ne;function lI(i){_e._getMatrix(Xu,_e.workingColorSpace,i);let t=`mat3( ${Xu.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case Qe:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cI(i.getShaderSource(t),o)}else return r}function AI(i,t){let e=lI(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hI={[lA]:"Linear",[AA]:"Reinhard",[hA]:"Cineon",[uA]:"ACESFilmic",[fA]:"AgX",[dA]:"Neutral",[Ja]:"Custom"};function uI(i,t){let e=hI[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kc=new Y;function fI(){_e.getLuminanceCoefficients(Kc);let i=Kc.x.toFixed(4),t=Kc.y.toFixed(4),e=Kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dI(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function pI(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gI(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function io(i){return i!==""}function ju(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $u(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mI=/^[ \t]*#include +<([\w\d./]+)>/gm;function NA(i){return i.replace(mI,II)}function II(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return NA(e)}var CI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(CI,_I)}function _I(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ef(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var EI={[nr]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function xI(i){return EI[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yI={[Us]:"ENVMAP_MODE_REFRACTION"};function vI(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yI[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MI={[xc]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function BI(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":MI[i.combine]||"ENVMAP_BLENDING_NONE"}function bI(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=xI(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vI(e),h=BI(e),A=dI(e),f=pI(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(io).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(io).join(`
`),p.length>0&&(p+=`
`)):(m=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[ef(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Ie.tonemapping_pars_fragment:"",e.toneMapping!==On?uI("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,AI("linearToOutputTexel",e.outputColorSpace),fI(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=NA(a),a=ju(a,e),a=$u(a,e),o=NA(o),o=ju(o,e),o=$u(o,e),a=tf(a),o=tf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===yA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=g+m+a,x=g+p+o,y=Ju(s,s.VERTEX_SHADER,I),M=Ju(s,s.FRAGMENT_SHADER,x);s.attachShader(d,y),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function v(T){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",P=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(M)||"",N=L.trim(),K=P.trim(),$=O.trim(),J=!0,rt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,M);else{let G=Zu(s,y,"vertex"),j=Zu(s,M,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+G+`
`+j)}else N!==""?ae("WebGLProgram: Program Info Log:",N):(K===""||$==="")&&(rt=!1);rt&&(T.diagnostics={runnable:J,programLog:N,vertexShader:{log:K,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(y),s.deleteShader(M),C=new Aa(s,d),B=gI(s,d)}let C;this.getUniforms=function(){return C===void 0&&v(this),C};let B;this.getAttributes=function(){return B===void 0&&v(this),B};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(d,aI)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oI++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=M,this}var SI=0,UA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kA(t),e.set(t,n)),n}},kA=class{constructor(t){this.id=SI++,this.code=t,this.usedTimes=0}};function wI(i){return i===$i||i===Ar||i===hr}function TI(i,t,e,n,s,r){let a=new Fa,o=new UA,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(C){return c.add(C),C===0?"uv":`uv${C}`}function d(C,B,w,T,L,P){let O=T.fog,N=L.geometry,K=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?T.environment:null,$=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,J=t.get(C.envMap||K,$),rt=A[C.type],G=n.precision;C.precision!==null&&(G=n.getMaxPrecision(C.precision),G!==C.precision&&ae("WebGLProgram.getParameters:",C.precision,"not supported, using",G,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=j!==void 0?j.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let Tt,tt,xt,st;if(rt){let Z=Vn[rt];Tt=Z.vertexShader,tt=Z.fragmentShader}else{Tt=C.vertexShader,tt=C.fragmentShader;let Z=o.getVertexShaderStage(C),ft=o.getFragmentShaderStage(C);o.update(C,Z,ft),xt=Z.id,st=ft.id}let Vt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Yt=L.isInstancedMesh===!0,he=L.isBatchedMesh===!0,zt=!!C.map,me=!!C.matcap,ye=!!J,ie=ye&&J.isPMREMTexture===!0,Ue=!!C.aoMap,Ot=!!C.lightMap,ve=!!C.bumpMap&&C.wireframe===!1,Ce=!!C.normalMap,He=!!C.displacementMap,Ge=!!C.emissiveMap,ci=!!C.metalnessMap,Ii=!!C.roughnessMap,Qi=C.anisotropy>0,W=C.clearcoat>0,si=C.diffuseRoughness>0,Re=C.dispersion>0,ke=C.retroreflectivity>0,Mt=C.iridescence>0,ei=C.sheen>0,Zt=C.transmission>0,Ct=Qi&&!!C.anisotropyMap,F=W&&!!C.clearcoatMap,S=W&&!!C.clearcoatNormalMap,X=W&&!!C.clearcoatRoughnessMap,gt=si&&!!C.diffuseRoughnessMap,lt=Mt&&!!C.iridescenceMap,Bt=Mt&&!!C.iridescenceThicknessMap,Rt=ei&&!!C.sheenColorMap,At=ei&&!!C.sheenRoughnessMap,ht=!!C.specularMap,_t=!!C.specularColorMap,Gt=!!C.specularIntensityMap,z=Zt&&!!C.transmissionMap,at=Zt&&!!C.thicknessMap,pt=!!C.gradientMap,vt=!!C.alphaMap,Ft=C.alphaTest>0,Ut=!!C.alphaHash,jt=!!C.extensions,mt=On;C.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(mt=i.toneMapping);let V=ie?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,U={shaderID:rt,shaderType:C.type,shaderName:C.name,vertexShader:Tt,fragmentShader:tt,defines:C.defines,customVertexShaderID:xt,customFragmentShaderID:st,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:G,batching:he,batchingColor:he&&L._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&L.instanceColor!==null,instancingMorph:Yt&&L.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!C.alphaToCoverage,map:zt,matcap:me,envMap:ye,envMapMode:ye&&J.mapping,envMapPMREM:ie,envMapMaxLod:ie?V.length-1:null,envMapSize:ie?V[0].width:null,aoMap:Ue,lightMap:Ot,bumpMap:ve,normalMap:Ce,displacementMap:He,emissiveMap:Ge,normalMapObjectSpace:Ce&&C.normalMapType===yu,normalMapTangentSpace:Ce&&C.normalMapType===$a,packedNormalMap:Ce&&C.normalMapType===$a&&wI(C.normalMap.format),metalnessMap:ci,roughnessMap:Ii,anisotropy:Qi,anisotropyMap:Ct,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:X,diffuseRoughness:si,diffuseRoughnessMap:gt,dispersion:Re,retroreflection:ke,iridescence:Mt,iridescenceMap:lt,iridescenceThicknessMap:Bt,sheen:ei,sheenColorMap:Rt,sheenRoughnessMap:At,specularMap:ht,specularColorMap:_t,specularIntensityMap:Gt,transmission:Zt,transmissionMap:z,thicknessMap:at,gradientMap:pt,opaque:C.transparent===!1&&C.blending===Fs&&C.alphaToCoverage===!1,alphaMap:vt,alphaTest:Ft,alphaHash:Ut,combine:C.combine,mapUv:zt&&f(C.map.channel),aoMapUv:Ue&&f(C.aoMap.channel),lightMapUv:Ot&&f(C.lightMap.channel),bumpMapUv:ve&&f(C.bumpMap.channel),normalMapUv:Ce&&f(C.normalMap.channel),displacementMapUv:He&&f(C.displacementMap.channel),emissiveMapUv:Ge&&f(C.emissiveMap.channel),metalnessMapUv:ci&&f(C.metalnessMap.channel),roughnessMapUv:Ii&&f(C.roughnessMap.channel),anisotropyMapUv:Ct&&f(C.anisotropyMap.channel),clearcoatMapUv:F&&f(C.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(C.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(C.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(C.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&f(C.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(C.sheenColorMap.channel),sheenRoughnessMapUv:At&&f(C.sheenRoughnessMap.channel),specularMapUv:ht&&f(C.specularMap.channel),specularColorMapUv:_t&&f(C.specularColorMap.channel),specularIntensityMapUv:Gt&&f(C.specularIntensityMap.channel),transmissionMapUv:z&&f(C.transmissionMap.channel),thicknessMapUv:at&&f(C.thicknessMap.channel),alphaMapUv:vt&&f(C.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ce||Qi),vertexNormals:!!N.attributes.normal,vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(zt||vt),fog:!!O,useFog:C.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:C.wireframe===!1&&(C.flatShading===!0||N.attributes.normal===void 0&&Ce===!1&&(C.isMeshLambertMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isMeshPhysicalMaterial)),sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:dt,numSunLights:B.sun.length,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numSunLightShadows:B.sunShadowMap.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:zt&&C.map.isVideoTexture===!0&&_e.getTransfer(C.map.colorSpace)===Qe,decodeVideoTextureEmissive:Ge&&C.emissiveMap.isVideoTexture===!0&&_e.getTransfer(C.emissiveMap.colorSpace)===Qe,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Se,flipSided:C.side===Ni,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:jt&&C.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&C.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U}function m(C){let B=[];if(C.shaderID?B.push(C.shaderID):(B.push(C.customVertexShaderID),B.push(C.customFragmentShaderID)),C.defines!==void 0)for(let w in C.defines)B.push(w),B.push(C.defines[w]);return C.isRawShaderMaterial===!1&&(p(B,C),g(B,C)),B.push(C.customProgramCacheKey),B.join()}function p(C,B){C.push(B.precision),C.push(B.outputColorSpace),C.push(B.envMapMode),C.push(B.envMapPMREM),C.push(B.envMapMaxLod),C.push(B.envMapSize),C.push(B.mapUv),C.push(B.alphaMapUv),C.push(B.lightMapUv),C.push(B.aoMapUv),C.push(B.bumpMapUv),C.push(B.normalMapUv),C.push(B.displacementMapUv),C.push(B.emissiveMapUv),C.push(B.metalnessMapUv),C.push(B.roughnessMapUv),C.push(B.anisotropyMapUv),C.push(B.clearcoatMapUv),C.push(B.clearcoatNormalMapUv),C.push(B.clearcoatRoughnessMapUv),C.push(B.diffuseRoughnessMapUv),C.push(B.iridescenceMapUv),C.push(B.iridescenceThicknessMapUv),C.push(B.sheenColorMapUv),C.push(B.sheenRoughnessMapUv),C.push(B.specularMapUv),C.push(B.specularColorMapUv),C.push(B.specularIntensityMapUv),C.push(B.transmissionMapUv),C.push(B.thicknessMapUv),C.push(B.combine),C.push(B.fogExp2),C.push(B.sizeAttenuation),C.push(B.morphTargetsCount),C.push(B.numSunLights),C.push(B.numDirLights),C.push(B.numPointLights),C.push(B.numSpotLights),C.push(B.numSpotLightMaps),C.push(B.numHemiLights),C.push(B.numRectAreaLights),C.push(B.numSunLightShadows),C.push(B.numDirLightShadows),C.push(B.numPointLightShadows),C.push(B.numSpotLightShadows),C.push(B.numSpotLightShadowsWithMaps),C.push(B.numLightProbeGrids),C.push(B.shadowMapType),C.push(B.toneMapping),C.push(B.numClippingPlanes),C.push(B.numClipIntersection),C.push(B.depthPacking)}function g(C,B){a.disableAll(),B.instancing&&a.enable(0),B.instancingColor&&a.enable(1),B.instancingMorph&&a.enable(2),B.matcap&&a.enable(3),B.envMap&&a.enable(4),B.normalMapObjectSpace&&a.enable(5),B.normalMapTangentSpace&&a.enable(6),B.clearcoat&&a.enable(7),B.iridescence&&a.enable(8),B.alphaTest&&a.enable(9),B.vertexColors&&a.enable(10),B.vertexAlphas&&a.enable(11),B.vertexUv1s&&a.enable(12),B.vertexUv2s&&a.enable(13),B.vertexUv3s&&a.enable(14),B.vertexTangents&&a.enable(15),B.anisotropy&&a.enable(16),B.alphaHash&&a.enable(17),B.batching&&a.enable(18),B.dispersion&&a.enable(19),B.retroreflection&&a.enable(24),B.diffuseRoughness&&a.enable(25),B.batchingColor&&a.enable(20),B.gradientMap&&a.enable(21),B.packedNormalMap&&a.enable(22),B.vertexNormals&&a.enable(23),C.push(a.mask),a.disableAll(),B.fog&&a.enable(0),B.useFog&&a.enable(1),B.flatShading&&a.enable(2),B.logarithmicDepthBuffer&&a.enable(3),B.reversedDepthBuffer&&a.enable(4),B.skinning&&a.enable(5),B.morphTargets&&a.enable(6),B.morphNormals&&a.enable(7),B.morphColors&&a.enable(8),B.premultipliedAlpha&&a.enable(9),B.shadowMapEnabled&&a.enable(10),B.doubleSided&&a.enable(11),B.flipSided&&a.enable(12),B.useDepthPacking&&a.enable(13),B.dithering&&a.enable(14),B.transmission&&a.enable(15),B.sheen&&a.enable(16),B.opaque&&a.enable(17),B.pointsUvs&&a.enable(18),B.decodeVideoTexture&&a.enable(19),B.decodeVideoTextureEmissive&&a.enable(20),B.alphaToCoverage&&a.enable(21),B.numLightProbeGrids>0&&a.enable(22),B.hasPositionAttribute&&a.enable(23),C.push(a.mask)}function I(C){let B=A[C.type],w;if(B){let T=Vn[B];w=Nu.clone(T.uniforms)}else w=C.uniforms;return w}function x(C,B){let w=u.get(B);return w!==void 0?++w.usedTimes:(w=new bI(i,B,C,s),l.push(w),u.set(B,w)),w}function y(C){if(--C.usedTimes===0){let B=l.indexOf(C);l[B]=l[l.length-1],l.pop(),u.delete(C.cacheKey),C.destroy()}}function M(C){o.remove(C)}function v(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:I,acquireProgram:x,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:v}}function RI(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function DI(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function nf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(A){let f=0;return A.isInstancedMesh&&(f+=2),A.isSkinnedMesh&&(f+=1),f}function o(A,f,d,m,p,g){let I=i[t];return I===void 0?(I={id:A.id,object:A,geometry:f,material:d,materialVariant:a(A),groupOrder:m,renderOrder:A.renderOrder,z:p,group:g},i[t]=I):(I.id=A.id,I.object=A,I.geometry=f,I.material=d,I.materialVariant=a(A),I.groupOrder=m,I.renderOrder=A.renderOrder,I.z=p,I.group=g),t++,I}function c(A,f,d,m,p,g,I){I.reversedDepth===!0&&(p=-p);let x=o(A,f,d,m,p,g);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(A,f,d,m,p,g){let I=o(A,f,d,m,p,g);d.transmission>0?n.unshift(I):d.transparent===!0?s.unshift(I):e.unshift(I)}function u(A,f){e.length>1&&e.sort(A||DI),n.length>1&&n.sort(f||nf),s.length>1&&s.sort(f||nf)}function h(){for(let A=t,f=i.length;A<f;A++){let d=i[A];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function QI(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new sf,i.set(n,[a])):s>=r.length?(a=new sf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function FI(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new St};break;case"SpotLight":e={position:new Y,direction:new Y,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function LI(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var NI=0;function UI(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kI(i){let t=new FI,e=LI(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new de,a=new de;function o(l){let u=0,h=0,A=0,f=0,d=0,m=0,p=0,g=0,I=0,x=0,y=0,M=0,v=0,C=0,B=0,w=0;l.sort(UI);for(let L=0,P=l.length;L<P;L++){let O=l[L],N=O.color,K=O.intensity,$=O.distance,J=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===$i?J=O.shadow.map.texture:J=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=N.r*K,h+=N.g*K,A+=N.b*K;else if(O.isSunLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,j=e.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[d]=j,n.sunShadowMap[d]=J;let ct=G.getViewportCount();for(let dt=0;dt<ct;dt++)n.sunShadowMatrix[m+dt]=G.getMatrix(dt),n.sunShadowCascade[m+dt]=G._cascadeData[dt];m+=ct,d++}n.sun[f]=rt,f++}else if(O.isDirectionalLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let G=O.shadow,j=e.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=O.shadow.matrix,M++}n.directional[p]=rt,p++}else if(O.isSpotLight){let rt=t.get(O);rt.position.setFromMatrixPosition(O.matrixWorld),rt.color.copy(N).multiplyScalar(K),rt.distance=$,rt.coneCos=Math.cos(O.angle),rt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),rt.decay=O.decay,n.spot[I]=rt;let G=O.shadow;if(O.map&&(n.spotLightMap[B]=O.map,B++,G.updateMatrices(O),O.castShadow&&w++),n.spotLightMatrix[I]=G.matrix,O.castShadow){let j=e.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,n.spotShadow[I]=j,n.spotShadowMap[I]=J,C++}I++}else if(O.isRectAreaLight){let rt=t.get(O);rt.color.copy(N).multiplyScalar(K),rt.halfWidth.set(O.width*.5,0,0),rt.halfHeight.set(0,O.height*.5,0),n.rectArea[x]=rt,x++}else if(O.isPointLight){let rt=t.get(O);if(rt.color.copy(O.color).multiplyScalar(O.intensity),rt.distance=O.distance,rt.decay=O.decay,O.castShadow){let G=O.shadow,j=e.get(O);j.shadowIntensity=G.intensity,j.shadowBias=G.bias,j.shadowNormalBias=G.normalBias,j.shadowRadius=G.radius,j.shadowMapSize=G.mapSize,j.shadowCameraNear=G.camera.near,j.shadowCameraFar=G.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=O.shadow.matrix,v++}n.point[g]=rt,g++}else if(O.isHemisphereLight){let rt=t.get(O);rt.skyColor.copy(O.color).multiplyScalar(K),rt.groundColor.copy(O.groundColor).multiplyScalar(K),n.hemi[y]=rt,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=A;let T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==I||T.rectAreaLength!==x||T.hemiLength!==y||T.numSunShadows!==d||T.numDirectionalShadows!==M||T.numPointShadows!==v||T.numSpotShadows!==C||T.numSpotMaps!==B)&&(n.sun.length=f,n.directional.length=p,n.spot.length=I,n.rectArea.length=x,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+B-w,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=w,T.sunLength=f,T.directionalLength=p,T.pointLength=g,T.spotLength=I,T.rectAreaLength=x,T.hemiLength=y,T.numSunShadows=d,T.numDirectionalShadows=M,T.numPointShadows=v,T.numSpotShadows=C,T.numSpotMaps=B,n.version=NI++)}function c(l,u){let h=0,A=0,f=0,d=0,m=0,p=0,g=u.matrixWorldInverse;for(let I=0,x=l.length;I<x;I++){let y=l[I];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let M=n.directional[A];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),A++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function rf(i){let t=new kI(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function c(){t.setup(e),s.sort((h,A)=>h.priority-A.priority||h.id-A.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function PI(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new rf(i),t.set(s,[o])):r>=a.length?(o=new rf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var OI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GI=`uniform sampler2D shadow_pass;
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
}`,zI=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],HI=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],af=new de,eo=new Y,RA=new Y;function VI(i,t,e){let n=new Ms,s=new le,r=new le,a=new Fe,o=new as,c=new hc,l={},u=e.maxTextureSize,h={[Qs]:Ni,[Ni]:Qs,[Se]:Se},A=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:OI,fragmentShader:GI}),f=A.clone();f.defines.HORIZONTAL_PASS=1;let d=new _i;d.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new pe(d,A),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let g=this.type;this.render=function(v,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===nu&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(sr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let O=g!==this.type;O&&C.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(K=>K.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,K=v.length;N<K;N++){let $=v[N],J=$.shadow;if(J===void 0){ae("WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let rt=J.getFrameExtents();s.multiply(rt),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,J.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=G,J.map===null||O===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Xr){if($.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new an(s.x,s.y,{format:$i,type:li,minFilter:Le,magFilter:Le,generateMipmaps:!1}),J.map.texture.name=$.name+".shadowMap",J.map.depthTexture=new rs(s.x,s.y,xi),J.map.depthTexture.name=$.name+".shadowMapDepth",J.map.depthTexture.format=Nn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ve,J.map.depthTexture.magFilter=Ve}else $.isPointLight?(J.map=new no(s.x),J.map.depthTexture=new Oa(s.x,Bn)):(J.map=new an(s.x,s.y),J.map.depthTexture=new rs(s.x,s.y,Bn)),J.map.depthTexture.name=$.name+".shadowMap",J.map.depthTexture.format=Nn,this.type===nr?(J.map.depthTexture.compareFunction=G?EA:_A,J.map.depthTexture.minFilter=Le,J.map.depthTexture.magFilter=Le):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Ve,J.map.depthTexture.magFilter=Ve);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let j=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();$.isPointLight!==!0&&J.updateMatrices($,B);let ct=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:B.layers;for(let dt=0;dt<j;dt++){let Tt=J.getCamera(dt);if($.isPointLight){let tt=J.camera,xt=J.matrix,st=$.distance||tt.far;st!==tt.far&&(tt.far=st,tt.updateProjectionMatrix()),eo.setFromMatrixPosition($.matrixWorld),tt.position.copy(eo),RA.copy(tt.position),RA.add(zI[dt]),tt.up.copy(HI[dt]),tt.lookAt(RA),tt.updateMatrixWorld(),xt.makeTranslation(-eo.x,-eo.y,-eo.z),af.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),J._frustum.setFromProjectionMatrix(af,tt.coordinateSystem,tt.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(J.map),i.clear());let tt=J.getViewport(dt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),P.viewport(a)}n=J.getFrustum(dt),y(C,B,Tt,$,ct,this.type)}J.isPointLightShadow!==!0&&this.type===Xr&&I(J,B),J.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(w,T,L)};function I(v,C){let B=t.update(m);A.defines.VSM_SAMPLES!==v.blurSamples&&(A.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,A.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new an(s.x,s.y,{format:$i,type:li}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),A.uniforms.shadow_pass.value=v.map.depthTexture,A.uniforms.resolution.value.set(v.map.width,v.map.height),A.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(C,null,B,A,m,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(C,null,B,f,m,null)}function x(v,C,B,w){let T=null,L=B.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)T=L;else if(T=B.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let P=T.uuid,O=C.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let K=N[O];K===void 0&&(K=T.clone(),N[O]=K,C.addEventListener("dispose",M)),T=K}if(T.visible=C.visible,T.wireframe=C.wireframe,w===Xr?T.side=C.shadowSide!==null?C.shadowSide:C.side:T.side=C.shadowSide!==null?C.shadowSide:h[C.side],T.alphaMap=C.alphaMap,T.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,T.map=C.map,T.clipShadows=C.clipShadows,T.clippingPlanes=C.clippingPlanes,T.clipIntersection=C.clipIntersection,T.displacementMap=C.displacementMap,T.displacementScale=C.displacementScale,T.displacementBias=C.displacementBias,T.wireframeLinewidth=C.wireframeLinewidth,T.linewidth=C.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let P=i.properties.get(T);P.light=B}return T}function y(v,C,B,w,T,L){if(v.visible===!1)return;if(v.layers.test(T)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Xr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld);let N=t.update(v),K=v.material;if(Array.isArray(K)){let $=N.groups;for(let J=0,rt=$.length;J<rt;J++){let G=$[J],j=K[G.materialIndex];if(j&&j.visible){let ct=x(v,j,w,L);v.onBeforeShadow(i,v,C,B,N,ct,G),i.renderBufferDirect(B,null,N,ct,v,G),v.onAfterShadow(i,v,C,B,N,ct,G)}}}else if(K.visible){let $=x(v,K,w,L);v.onBeforeShadow(i,v,C,B,N,$,null),i.renderBufferDirect(B,null,N,$,v,null),v.onAfterShadow(i,v,C,B,N,$,null)}}let O=v.children;for(let N=0,K=O.length;N<K;N++)y(O[N],C,B,w,T,L)}function M(v){v.target.removeEventListener("dispose",M);for(let B in l){let w=l[B],T=v.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function KI(i,t){function e(){let z=!1,at=new Fe,pt=null,vt=new Fe(0,0,0,0);return{setMask:function(Ft){pt!==Ft&&!z&&(i.colorMask(Ft,Ft,Ft,Ft),pt=Ft)},setLocked:function(Ft){z=Ft},setClear:function(Ft,Ut,jt,mt,V){V===!0&&(Ft*=mt,Ut*=mt,jt*=mt),at.set(Ft,Ut,jt,mt),vt.equals(at)===!1&&(i.clearColor(Ft,Ut,jt,mt),vt.copy(at))},reset:function(){z=!1,pt=null,vt.set(-1,0,0,0)}}}function n(){let z=!1,at=!1,pt=null,vt=null,Ft=null;return{setReversed:function(Ut){if(at!==Ut){let jt=t.get("EXT_clip_control");Ut?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),at=Ut;let mt=Ft;Ft=null,this.setClear(mt)}},getReversed:function(){return at},setTest:function(Ut){Ut?wt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Ut){pt!==Ut&&!z&&(i.depthMask(Ut),pt=Ut)},setFunc:function(Ut){if(at&&(Ut=Fu[Ut]),vt!==Ut){switch(Ut){case qo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ut}},setLocked:function(Ut){z=Ut},setClear:function(Ut){Ft!==Ut&&(Ft=Ut,at&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){z=!1,pt=null,vt=null,Ft=null,at=!1}}}function s(){let z=!1,at=null,pt=null,vt=null,Ft=null,Ut=null,jt=null,mt=null,V=null;return{setTest:function(U){z||(U?wt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(U){at!==U&&!z&&(i.stencilMask(U),at=U)},setFunc:function(U,Z,ft){(pt!==U||vt!==Z||Ft!==ft)&&(i.stencilFunc(U,Z,ft),pt=U,vt=Z,Ft=ft)},setOp:function(U,Z,ft){(Ut!==U||jt!==Z||mt!==ft)&&(i.stencilOp(U,Z,ft),Ut=U,jt=Z,mt=ft)},setLocked:function(U){z=U},setClear:function(U){V!==U&&(i.clearStencil(U),V=U)},reset:function(){z=!1,at=null,pt=null,vt=null,Ft=null,Ut=null,jt=null,mt=null,V=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,u={},h={},A={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,v=null,C=null,B=new St(0,0,0),w=0,T=!1,L=null,P=null,O=null,N=null,K=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,rt=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(G)[1]),J=rt>=1):G.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),J=rt>=2);let j=null,ct={},dt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),tt=new Fe().fromArray(dt),xt=new Fe().fromArray(Tt);function st(z,at,pt,vt){let Ft=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(z,Ut),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<pt;jt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(at+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Ut}let Vt={};Vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(Or),Ce(!1),He(rA),wt(i.CULL_FACE),Ot(sr);function wt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Yt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function he(z,at){return z===i.FRAMEBUFFER?A[i.DRAW_FRAMEBUFFER]===at&&A[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),A[i.DRAW_FRAMEBUFFER]=at,A[i.READ_FRAMEBUFFER]=at,!0):A[z]===at?!1:(i.bindFramebuffer(z,at),A[z]=at,!0)}function zt(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),A[z]||null}function me(z,at){let pt=d,vt=!1;if(z){pt=f.get(at),pt===void 0&&(pt=[],f.set(at,pt));let Ft=z.textures;if(pt.length!==Ft.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,jt=Ft.length;Ut<jt;Ut++)pt[Ut]=i.COLOR_ATTACHMENT0+Ut;pt.length=Ft.length,vt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,vt=!0);vt&&i.drawBuffers(pt)}function ye(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let ie={[cn]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};ie[au]=i.MIN,ie[ou]=i.MAX;let Ue={[Ns]:i.ZERO,[Pn]:i.ONE,[cu]:i.SRC_COLOR,[cA]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[uu]:i.DST_COLOR,[Au]:i.DST_ALPHA,[lu]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[hu]:i.ONE_MINUS_DST_ALPHA,[pu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(z,at,pt,vt,Ft,Ut,jt,mt,V,U){if(z===sr){p===!0&&(Yt(i.BLEND),p=!1);return}if(p===!1&&(wt(i.BLEND),p=!0),z!==Ls){if(z!==g||U!==T){if((I!==cn||M!==cn)&&(i.blendEquation(i.FUNC_ADD),I=cn,M=cn),U)switch(z){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFunc(i.ONE,i.ONE);break;case aA:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",z);break}else switch(z){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case aA:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oA:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",z);break}x=null,y=null,v=null,C=null,B.set(0,0,0),w=0,g=z,T=U}return}Ft=Ft||at,Ut=Ut||pt,jt=jt||vt,(at!==I||Ft!==M)&&(i.blendEquationSeparate(ie[at],ie[Ft]),I=at,M=Ft),(pt!==x||vt!==y||Ut!==v||jt!==C)&&(i.blendFuncSeparate(Ue[pt],Ue[vt],Ue[Ut],Ue[jt]),x=pt,y=vt,v=Ut,C=jt),(mt.equals(B)===!1||V!==w)&&(i.blendColor(mt.r,mt.g,mt.b,V),B.copy(mt),w=V),g=z,T=!1}function ve(z,at){z.side===Se?Yt(i.CULL_FACE):wt(i.CULL_FACE);let pt=z.side===Ni;at&&(pt=!pt),Ce(pt),z.blending===Fs&&z.transparent===!1?Ot(sr):Ot(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let vt=z.stencilWrite;o.setTest(vt),vt&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ci(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(z){L!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),L=z)}function He(z){z!==eu?(wt(i.CULL_FACE),z!==P&&(z===rA?i.cullFace(i.BACK):z===iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),P=z}function Ge(z){z!==O&&(J&&i.lineWidth(z),O=z)}function ci(z,at,pt){z?(wt(i.POLYGON_OFFSET_FILL),(N!==at||K!==pt)&&(N=at,K=pt,a.getReversed()&&(at=-at,pt=-pt),i.polygonOffset(at,pt))):Yt(i.POLYGON_OFFSET_FILL)}function Ii(z){z?wt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Qi(z){z===void 0&&(z=i.TEXTURE0+$-1),j!==z&&(i.activeTexture(z),j=z)}function W(z,at,pt){pt===void 0&&(j===null?pt=i.TEXTURE0+$-1:pt=j);let vt=ct[pt];vt===void 0&&(vt={type:void 0,texture:void 0},ct[pt]=vt),(vt.type!==z||vt.texture!==at)&&(j!==pt&&(i.activeTexture(pt),j=pt),i.bindTexture(z,at||Vt[z]),vt.type=z,vt.texture=at)}function si(){let z=ct[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function Mt(){try{i.texSubImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function ei(){try{i.texSubImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function F(){try{i.texStorage2D(...arguments)}catch(z){re("WebGLState:",z)}}function S(){try{i.texStorage3D(...arguments)}catch(z){re("WebGLState:",z)}}function X(){try{i.texImage2D(...arguments)}catch(z){re("WebGLState:",z)}}function gt(){try{i.texImage3D(...arguments)}catch(z){re("WebGLState:",z)}}function lt(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function Bt(z,at){h[z]!==at&&(i.pixelStorei(z,at),h[z]=at)}function Rt(z){tt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),tt.copy(z))}function At(z){xt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),xt.copy(z))}function ht(z,at){let pt=l.get(at);pt===void 0&&(pt=new WeakMap,l.set(at,pt));let vt=pt.get(z);vt===void 0&&(vt=i.getUniformBlockIndex(at,z.name),i.uniformBlockBinding(at,vt,vt),pt.set(z,vt))}function _t(z,at,pt){let Ft=l.get(at).get(z);c[Ft]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,pt),c[Ft]=pt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},j=null,ct={},A={},c={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,v=null,C=null,B=new St(0,0,0),w=0,T=!1,L=null,P=null,O=null,N=null,K=null,tt.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Yt,bindFramebuffer:he,getBoundFramebuffer:zt,drawBuffers:me,useProgram:ye,setBlending:Ot,setMaterial:ve,setFlipSided:Ce,setCullFace:He,setLineWidth:Ge,setPolygonOffset:ci,setScissorTest:Ii,activeTexture:Qi,bindTexture:W,unbindTexture:si,compressedTexImage2D:Re,compressedTexImage3D:ke,texImage2D:X,texImage3D:gt,pixelStorei:Bt,getParameter:lt,updateUBOMapping:ht,uniformBlockBinding:_t,texStorage2D:F,texStorage3D:S,texSubImage2D:Mt,texSubImage3D:ei,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Ct,scissor:Rt,viewport:At,reset:Gt}}function YI(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,u=new WeakMap,h=new Set,A,f=new WeakMap,d=new Set,m=new FinalizationRegistry(F=>d.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,S){return p?new OffscreenCanvas(F,S):Qa("canvas")}function I(F,S,X){let gt=1,lt=Ct(F);if((lt.width>X||lt.height>X)&&(gt=X/Math.max(lt.width,lt.height)),gt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Bt=Math.floor(gt*lt.width),Rt=Math.floor(gt*lt.height);A===void 0&&(A=g(Bt,Rt));let At=S?g(Bt,Rt):A;return At.width=Bt,At.height=Rt,At.getContext("2d").drawImage(F,0,0,Bt,Rt),ae("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Bt+"x"+Rt+")."),At}else return"data"in F&&ae("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function x(F){return F.type===xi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(F,S,X,gt,lt,Bt=!1){if(F!==null){if(i[F]!==void 0)return i[F];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Rt;gt&&(Rt=t.get("EXT_texture_norm16"),Rt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let At=S;if(S===i.RED&&(X===i.FLOAT&&(At=i.R32F),X===i.HALF_FLOAT&&(At=i.R16F),X===i.UNSIGNED_BYTE&&(At=i.R8),X===i.UNSIGNED_SHORT&&Rt&&(At=Rt.R16_EXT),X===i.SHORT&&Rt&&(At=Rt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(At=i.R8UI),X===i.UNSIGNED_SHORT&&(At=i.R16UI),X===i.UNSIGNED_INT&&(At=i.R32UI),X===i.BYTE&&(At=i.R8I),X===i.SHORT&&(At=i.R16I),X===i.INT&&(At=i.R32I)),S===i.RG&&(X===i.FLOAT&&(At=i.RG32F),X===i.HALF_FLOAT&&(At=i.RG16F),X===i.UNSIGNED_BYTE&&(At=i.RG8),X===i.UNSIGNED_SHORT&&Rt&&(At=Rt.RG16_EXT),X===i.SHORT&&Rt&&(At=Rt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(At=i.RG8UI),X===i.UNSIGNED_SHORT&&(At=i.RG16UI),X===i.UNSIGNED_INT&&(At=i.RG32UI),X===i.BYTE&&(At=i.RG8I),X===i.SHORT&&(At=i.RG16I),X===i.INT&&(At=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(At=i.RGB8UI),X===i.UNSIGNED_SHORT&&(At=i.RGB16UI),X===i.UNSIGNED_INT&&(At=i.RGB32UI),X===i.BYTE&&(At=i.RGB8I),X===i.SHORT&&(At=i.RGB16I),X===i.INT&&(At=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(At=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(At=i.RGBA16UI),X===i.UNSIGNED_INT&&(At=i.RGBA32UI),X===i.BYTE&&(At=i.RGBA8I),X===i.SHORT&&(At=i.RGBA16I),X===i.INT&&(At=i.RGBA32I)),S===i.RGB&&(X===i.UNSIGNED_SHORT&&Rt&&(At=Rt.RGB16_EXT),X===i.SHORT&&Rt&&(At=Rt.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(At=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(At=i.R11F_G11F_B10F)),S===i.RGBA){let ht=Bt?Gr:_e.getTransfer(lt);X===i.FLOAT&&(At=i.RGBA32F),X===i.HALF_FLOAT&&(At=i.RGBA16F),X===i.UNSIGNED_BYTE&&(At=ht===Qe?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Rt&&(At=Rt.RGBA16_EXT),X===i.SHORT&&Rt&&(At=Rt.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(At=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(At=i.RGB5_A1)}return(At===i.R16F||At===i.R32F||At===i.RG16F||At===i.RG32F||At===i.RGBA16F||At===i.RGBA32F)&&t.get("EXT_color_buffer_float"),At}function C(F,S){let X;return F?S===null||S===Bn||S===rr?X=i.DEPTH24_STENCIL8:S===xi?X=i.DEPTH32F_STENCIL8:S===cs&&(X=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bn||S===rr?X=i.DEPTH_COMPONENT24:S===xi?X=i.DEPTH_COMPONENT32F:S===cs&&(X=i.DEPTH_COMPONENT16),X}function B(F,S){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Ve&&F.minFilter!==Le?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function w(F){let S=new WeakRef(F);n.get(F).__ref=S,d.add(S),m.register(F,S,S)}function T(F){let S=n.get(F).__ref;S!==void 0&&(d.delete(S),m.unregister(S))}function L(F){O(F.target)}function P(F){N(F.target)}function O(F){F.removeEventListener("dispose",L),T(F),$(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function N(F){F.removeEventListener("dispose",P),T(F),rt(F)}function K(){for(let F of d){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):O(S))}d.clear(),h.clear()}function $(F){let S=n.get(F);if(S.__webglInit===void 0)return;let X=F.source,gt=f.get(X);if(gt){let lt=gt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&J(F),Object.keys(gt).length===0&&f.delete(X)}n.remove(F)}function J(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let X=F.source,gt=f.get(X);delete gt[S.__cacheKey],a.memory.textures--}function rt(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let X=F.depthTexture;if(X&&X.renderTarget===F&&O(X),F.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let Bt=0;Bt<S.__webglFramebuffer[lt].length;Bt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][Bt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let gt=F.textures;for(let lt=0,Bt=gt.length;lt<Bt;lt++){let Rt=n.get(gt[lt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(gt[lt])}n.remove(F)}let G=0;function j(){G=0}function ct(){return G}function dt(F){G=F}function Tt(){let F=G;return F>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,F}function tt(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function xt(F,S){let X=n.get(F);if(F.isVideoTexture&&ei(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&X.__version!==F.version){let gt=F.image;if(gt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(X,F,S);return}}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function st(F,S){let X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Ot(X,F,S);return}else F.isExternalTexture&&(X.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function Vt(F,S){let X=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&X.__version!==F.version){Ot(X,F,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function wt(F,S){let X=n.get(F);if(F.version>0&&X.__version!==F.version){ve(X,F,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}let Yt={[rn]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},he={[Ve]:i.NEAREST,[Zr]:i.NEAREST_MIPMAP_NEAREST,[gA]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Eu]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},zt={[Mu]:i.NEVER,[xA]:i.ALWAYS,[Bu]:i.LESS,[_A]:i.LEQUAL,[bu]:i.EQUAL,[EA]:i.GEQUAL,[Su]:i.GREATER,[wu]:i.NOTEQUAL};function me(F,S){let X=S.magFilter,gt=S.minFilter;if(S.type===xi&&S.format!==Nn&&S.format!==zn&&t.has("OES_texture_float_linear")===!1&&((X!==Ve||gt!==Ve&&gt!==Zr)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ve,gt=gt!==Ve&&gt!==Le&&S.mipmaps.length>0?Zr:Ve),i.texParameteri(F,i.TEXTURE_WRAP_S,Yt[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Yt[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Yt[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,he[X]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,he[gt]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ve||S.minFilter!==gA&&S.minFilter!==ai||S.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ye(F,S){let X=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",L),w(S));let gt=S.source,lt=f.get(gt);lt===void 0&&(lt={},f.set(gt,lt));let Bt=tt(S);if(Bt!==F.__cacheKey){lt[Bt]===void 0&&(lt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),lt[Bt].usedTimes++;let Rt=lt[F.__cacheKey];Rt!==void 0&&(lt[F.__cacheKey].usedTimes--,Rt.usedTimes===0&&J(S)),F.__cacheKey=Bt,F.__webglTexture=lt[Bt].texture}return X}function ie(F,S,X){return Math.floor(Math.floor(F/X)/S)}function Ue(F,S,X,gt){let Bt=F.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,X,gt,S.data);else{Bt.sort((Gt,z)=>Gt.start-z.start);let Rt=0;for(let Gt=1;Gt<Bt.length;Gt++){let z=Bt[Rt],at=Bt[Gt],pt=z.start+z.count,vt=ie(at.start,S.width,4),Ft=ie(z.start,S.width,4);at.start<=pt+1&&vt===Ft&&ie(at.start+at.count-1,S.width,4)===vt?z.count=Math.max(z.count,at.start+at.count-z.start):(++Rt,Bt[Rt]=at)}Bt.length=Rt+1;let At=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Gt=0,z=Bt.length;Gt<z;Gt++){let at=Bt[Gt],pt=Math.floor(at.start/4),vt=Math.ceil(at.count/4),Ft=pt%S.width,Ut=Math.floor(pt/S.width),jt=vt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Ut,jt,mt,X,gt,S.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,At),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Ot(F,S,X){let gt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=i.TEXTURE_3D);let lt=ye(F,S),Bt=S.source;e.bindTexture(gt,F.__webglTexture,i.TEXTURE0+X);let Rt=n.get(Bt);if(Bt.version!==Rt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let mt=_e.getPrimaries(_e.workingColorSpace),V=S.colorSpace===wi?null:_e.getPrimaries(S.colorSpace),U=S.colorSpace===wi||mt===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ht=I(S.image,!1,s.maxTextureSize);ht=Zt(S,ht);let _t=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type),z=v(S.internalFormat,_t,Gt,S.normalized,S.colorSpace,S.isVideoTexture);me(gt,S);let at,pt=S.mipmaps,vt=S.isVideoTexture!==!0,Ft=Rt.__version===void 0||lt===!0,Ut=Bt.dataReady,jt=B(S,ht);if(S.isDepthTexture)z=C(S.format===zn,S.type),Ft&&(vt?e.texStorage2D(i.TEXTURE_2D,1,z,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,z,ht.width,ht.height,0,_t,Gt,null));else if(S.isDataTexture)if(pt.length>0){vt&&Ft&&e.texStorage2D(i.TEXTURE_2D,jt,z,pt[0].width,pt[0].height);for(let mt=0,V=pt.length;mt<V;mt++)at=pt[mt],vt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,_t,Gt,at.data):e.texImage2D(i.TEXTURE_2D,mt,z,at.width,at.height,0,_t,Gt,at.data);S.generateMipmaps=!1}else vt?(Ft&&e.texStorage2D(i.TEXTURE_2D,jt,z,ht.width,ht.height),Ut&&Ue(S,ht,_t,Gt)):e.texImage2D(i.TEXTURE_2D,0,z,ht.width,ht.height,0,_t,Gt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,z,pt[0].width,pt[0].height,ht.depth);for(let mt=0,V=pt.length;mt<V;mt++)if(at=pt[mt],S.format!==Ke)if(_t!==null)if(vt){if(Ut)if(S.layerUpdates.size>0){let U=wA(at.width,at.height,S.format,S.type);for(let Z of S.layerUpdates){let ft=at.data.subarray(Z*U/at.data.BYTES_PER_ELEMENT,(Z+1)*U/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Z,at.width,at.height,1,_t,ft)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,ht.depth,_t,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,z,at.width,at.height,ht.depth,0,at.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,at.width,at.height,ht.depth,_t,Gt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,z,at.width,at.height,ht.depth,0,_t,Gt,at.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&Ft&&e.texStorage2D(i.TEXTURE_2D,jt,z,pt[0].width,pt[0].height);for(let mt=0,V=pt.length;mt<V;mt++)at=pt[mt],S.format!==Ke?_t!==null?vt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,_t,at.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,z,at.width,at.height,0,at.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,at.width,at.height,_t,Gt,at.data):e.texImage2D(i.TEXTURE_2D,mt,z,at.width,at.height,0,_t,Gt,at.data)}else if(S.isDataArrayTexture)if(vt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,z,ht.width,ht.height,ht.depth),Ut)if(S.layerUpdates.size>0){let mt=wA(ht.width,ht.height,S.format,S.type);for(let V of S.layerUpdates){let U=ht.data.subarray(V*mt/ht.data.BYTES_PER_ELEMENT,(V+1)*mt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,V,ht.width,ht.height,1,_t,Gt,U)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,_t,Gt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ht.width,ht.height,ht.depth,0,_t,Gt,ht.data);else if(S.isData3DTexture)vt?(Ft&&e.texStorage3D(i.TEXTURE_3D,jt,z,ht.width,ht.height,ht.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,_t,Gt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,z,ht.width,ht.height,ht.depth,0,_t,Gt,ht.data);else if(S.isFramebufferTexture){if(Ft)if(vt)e.texStorage2D(i.TEXTURE_2D,jt,z,ht.width,ht.height);else{let mt=ht.width,V=ht.height;for(let U=0;U<jt;U++)e.texImage2D(i.TEXTURE_2D,U,z,mt,V,0,_t,Gt,null),mt>>=1,V>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==mt){mt.appendChild(ht),h.add(S),mt.onpaint=ft=>{let nt=ft.changedElements;for(let yt of h)nt.includes(yt.image)&&(yt.needsUpdate=!0)},mt.requestPaint();return}let V;try{V=mt.getElementImageDefaultSize(ht)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;mt.requestPaint();return}let U=Math.ceil(V.width),Z=Math.ceil(V.height);if(U===0||Z===0)return;(Ft||F.__width!==U||F.__height!==Z)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,U,Z,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=U,F.__height=Z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ht,{width:U,height:Z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(vt&&Ft){let mt=Ct(pt[0]);e.texStorage2D(i.TEXTURE_2D,jt,z,mt.width,mt.height)}for(let mt=0,V=pt.length;mt<V;mt++)at=pt[mt],vt?Ut&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,_t,Gt,at):e.texImage2D(i.TEXTURE_2D,mt,z,_t,Gt,at);S.generateMipmaps=!1}else if(vt){if(Ft){let mt=Ct(ht);e.texStorage2D(i.TEXTURE_2D,jt,z,mt.width,mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Gt,ht)}else e.texImage2D(i.TEXTURE_2D,0,z,_t,Gt,ht);x(S)&&S.mipmapsAutoUpdate===!0&&y(gt),Rt.__version=Bt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function ve(F,S,X){if(S.image.length!==6)return;let gt=ye(F,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+X);let Bt=n.get(lt);if(lt.version!==Bt.__version||gt===!0){e.activeTexture(i.TEXTURE0+X);let Rt=_e.getPrimaries(_e.workingColorSpace),At=S.colorSpace===wi?null:_e.getPrimaries(S.colorSpace),ht=S.colorSpace===wi||Rt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,Gt=S.image[0]&&S.image[0].isDataTexture,z=[];for(let Z=0;Z<6;Z++)!_t&&!Gt?z[Z]=I(S.image[Z],!0,s.maxCubemapSize):z[Z]=Gt?S.image[Z].image:S.image[Z],z[Z]=Zt(S,z[Z]);let at=z[0],pt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Ft=v(S.internalFormat,pt,vt,S.normalized,S.colorSpace),Ut=S.isVideoTexture!==!0,jt=Bt.__version===void 0||gt===!0,mt=lt.dataReady,V=B(S,at);me(i.TEXTURE_CUBE_MAP,S);let U;if(S.isDepthTexture){if(Ft=C(S.format===zn,S.type),jt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,at.width,at.height);else for(let Z=0;Z<6;Z++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,at.width,at.height,0,pt,vt,null)}else if(_t){Ut&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Ft,at.width,at.height);for(let Z=0;Z<6;Z++){U=z[Z].mipmaps;for(let ft=0;ft<U.length;ft++){let nt=U[ft];S.format!==Ke?pt!==null?Ut?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,nt.width,nt.height,pt,nt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,Ft,nt.width,nt.height,0,nt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,0,0,nt.width,nt.height,pt,vt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft,Ft,nt.width,nt.height,0,pt,vt,nt.data)}}}else{if(U=S.mipmaps,Ut&&jt){U.length>0&&V++;let Z=Ct(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,V,Ft,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Gt){Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,z[Z].width,z[Z].height,pt,vt,z[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,z[Z].width,z[Z].height,0,pt,vt,z[Z].data);for(let ft=0;ft<U.length;ft++){let yt=U[ft].image[Z].image;Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,yt.width,yt.height,pt,vt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,Ft,yt.width,yt.height,0,pt,vt,yt.data)}}else{Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pt,vt,z[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,pt,vt,z[Z]);for(let ft=0;ft<U.length;ft++){let nt=U[ft];Ut?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,0,0,pt,vt,nt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ft+1,Ft,pt,vt,nt.image[Z])}}}x(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Bt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Ce(F,S,X,gt,lt,Bt){let Rt=r.convert(X.format,X.colorSpace),At=r.convert(X.type),ht=v(X.internalFormat,Rt,At,X.normalized,X.colorSpace),_t=n.get(S),Gt=n.get(X);if(Gt.__renderTarget=S,!_t.__hasExternalTextures){let z=Math.max(1,S.width>>Bt),at=Math.max(1,S.height>>Bt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Bt,ht,z,at,S.depth,0,Rt,At,null):e.texImage2D(lt,Bt,ht,z,at,0,Rt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,lt,Gt.__webglTexture,0,ke(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,lt,Gt.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(F,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let gt=S.depthTexture,lt=gt&&gt.isDepthTexture?gt.type:null,Bt=C(S.stencilBuffer,lt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(S),Bt,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(S),Bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,F)}else{let gt=S.textures;for(let lt=0;lt<gt.length;lt++){let Bt=gt[lt],Rt=r.convert(Bt.format,Bt.colorSpace),At=r.convert(Bt.type),ht=v(Bt.internalFormat,Rt,At,Bt.normalized,Bt.colorSpace);Mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(S),ht,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(S),ht,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ht,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(F,S,X){let gt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(S.depthTexture);lt.__renderTarget=S;let Bt=gt?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||Bt.width!==S.width||Bt.height!==S.height)&&(Bt.width=S.width,Bt.height=S.height,S.depthTexture.needsUpdate=!0),gt?wt(S.depthTexture,0):xt(S.depthTexture,0);let Rt=lt.__webglTexture,At=ke(S),ht=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,_t=S.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Nn)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ht,Rt,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ht,Rt,0);else if(S.depthTexture.format===zn)Mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ht,Rt,0,At):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ht,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ci(F){let S=n.get(F),X=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let gt=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",lt)};gt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=gt}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(X)for(let gt=0;gt<6;gt++)Ge(S.__webglFramebuffer[gt],F,gt);else F.texture.mipmaps.length>0?Ge(S.__webglFramebuffer[0],F,0):Ge(S.__webglFramebuffer,F,0);else if(X){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=i.createRenderbuffer(),He(S.__webglDepthbuffer[gt],F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=S.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Bt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),He(S.__webglDepthbuffer,F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ii(F,S,X){let gt=n.get(F);S!==void 0&&Ce(gt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ci(F)}function Qi(F){let S=F.texture,X=n.get(F),gt=n.get(S);F.addEventListener("dispose",P),w(F);let lt=F.textures,Bt=F.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=S.version,a.memory.textures++),Bt){X.__webglFramebuffer=[];for(let At=0;At<6;At++)if(S.mipmaps.length>0){X.__webglFramebuffer[At]=[];for(let ht=0;ht<S.mipmaps.length;ht++)X.__webglFramebuffer[At][ht]=i.createFramebuffer()}else X.__webglFramebuffer[At]=i.createFramebuffer()}else{if(S.mipmaps.length>0){X.__webglFramebuffer=[];for(let At=0;At<S.mipmaps.length;At++)X.__webglFramebuffer[At]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let At=0,ht=lt.length;At<ht;At++){let _t=n.get(lt[At]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Mt(F)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let At=0;At<lt.length;At++){let ht=lt[At];X.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[At]);let _t=r.convert(ht.format,ht.colorSpace),Gt=r.convert(ht.type),z=v(ht.internalFormat,_t,Gt,ht.normalized,ht.colorSpace,F.isXRRenderTarget===!0),at=ke(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,z,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,X.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),He(X.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let At=0;At<6;At++)if(S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Ce(X.__webglFramebuffer[At][ht],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,ht);else Ce(X.__webglFramebuffer[At],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);x(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let At=0,ht=lt.length;At<ht;At++){let _t=lt[At],Gt=n.get(_t),z=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(z=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Gt.__webglTexture),me(z,_t),Ce(X.__webglFramebuffer,F,_t,i.COLOR_ATTACHMENT0+At,z,0),x(_t)&&y(z)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(At=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),me(At,S),S.mipmaps.length>0)for(let ht=0;ht<S.mipmaps.length;ht++)Ce(X.__webglFramebuffer[ht],F,S,i.COLOR_ATTACHMENT0,At,ht);else Ce(X.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,At,0);x(S)?y(At):S.mipmaps.length>0&&i.texParameteri(At,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&ci(F)}function W(F){let S=F.textures;for(let X=0,gt=S.length;X<gt;X++){let lt=S[X];if(x(lt)&&lt.mipmapsAutoUpdate===!0){let Bt=M(F),Rt=n.get(lt).__webglTexture;e.bindTexture(Bt,Rt),y(Bt),e.unbindTexture()}}}let si=[];function Re(F){if(F.samples>0){if(Mt(F)===!1){let S=F.textures,X=F.width,gt=F.height,lt=i.COLOR_BUFFER_BIT,Bt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(F),At=S.length>1;if(At)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let Gt=n.get(S[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,X,gt,0,0,X,gt,lt,i.NEAREST),c===!0&&(si.length=0,si.push(i.COLOR_ATTACHMENT0+_t),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&si.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,si))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[_t]);let Gt=n.get(S[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ke(F){return Math.min(s.maxSamples,F.samples)}function Mt(F){let S=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ei(F){let S=a.render.frame;u.get(F)!==S&&(u.set(F,S),F.update())}function Zt(F,S){let X=F.colorSpace,gt=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||X!==Zs&&X!==wi&&(_e.getTransfer(X)===Qe?(gt!==Ke||lt!==oe)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",X)),S}function Ct(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Tt,this.resetTextureUnits=j,this.getTextureUnits=ct,this.setTextureUnits=dt,this.setTexture2D=xt,this.setTexture2DArray=st,this.setTexture3D=Vt,this.setTextureCube=wt,this.rebindTextures=Ii,this.setupRenderTarget=Qi,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ci,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Mt,this.dispose=K}function WI(i,t){function e(n,s=wi){let r,a=_e.getTransfer(s);if(n===oe)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$r)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mA)return i.BYTE;if(n===IA)return i.SHORT;if(n===cs)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===xi)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===CA)return i.ALPHA;if(n===ar)return i.RGB;if(n===Ke)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===pn)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Sc)return i.RGBA_INTEGER;if(n===ks||n===ls||n===ja||n===As)if(a===Qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ls)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ta||n===wc||n===Ps||n===or)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ps)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===or)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ea||n===cr||n===lr||n===ia||n===na||n===Ar||n===sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ea||n===cr)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lr)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ia)return r.COMPRESSED_R11_EAC;if(n===na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===sa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===hs||n===Tc||n===Rc||n===Dc||n===Os||n===Qc||n===Fc||n===Lc||n===Nc||n===Uc||n===kc||n===Pc||n===Oc||n===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hs)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Os)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gc)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gs||n===zc||n===ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gs)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===aa||n===oa||n===hr||n===ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===aa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JI=`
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

}`,PA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Si({vertexShader:qI,fragmentShader:JI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},OA=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,A=null,f=null,d=null,m=typeof XRWebGLBinding<"u",p=new PA,g={},I=e.getContextAttributes(),x=null,y=null,M=[],v=[],C=new le,B=null,w=null,T=new Bi;T.viewport=new Fe;let L=new Bi;L.viewport=new Fe;let P=[T,L],O=new Ec,N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let xt=M[tt];return xt===void 0&&(xt=new Yr,M[tt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(tt){let xt=M[tt];return xt===void 0&&(xt=new Yr,M[tt]=xt),xt.getGripSpace()},this.getHand=function(tt){let xt=M[tt];return xt===void 0&&(xt=new Yr,M[tt]=xt),xt.getHandSpace()};function $(tt){let xt=v.indexOf(tt.inputSource);if(xt===-1)return;let st=M[xt];st!==void 0&&(st.update(tt.inputSource,tt.frame,l||a),st.dispatchEvent({type:tt.type,data:tt.inputSource}))}function J(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",rt);for(let tt=0;tt<M.length;tt++){let xt=v[tt];xt!==null&&(v[tt]=null,M[tt].disconnect(xt))}N=null,K=null,p.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(x),f=null,A=null,h=null,s=null,y=null,Tt.stop(),n.isPresenting=!1,t.setPixelRatio(B),t.setSize(C.width,C.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return A!==null?A:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",J),s.addEventListener("inputsourceschange",rt),I.xrCompatible!==!0&&await e.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Vt=null,wt=null;I.depth&&(wt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=I.stencil?zn:Nn,Vt=I.stencil?rr:Bn);let Yt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};h=this.getBinding(),A=h.createProjectionLayer(Yt),s.updateRenderState({layers:[A]}),t.setPixelRatio(1),t.setSize(A.textureWidth,A.textureHeight,!1),y=new an(A.textureWidth,A.textureHeight,{format:Ke,type:oe,depthTexture:new rs(A.textureWidth,A.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:A.ignoreDepthValues===!1,resolveStencilBuffer:A.ignoreDepthValues===!1,storeMultisampledDepthBuffer:A.ignoreDepthValues===!1,storeMultisampledStencilBuffer:A.ignoreDepthValues===!1})}else{let st={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new an(f.framebufferWidth,f.framebufferHeight,{format:Ke,type:oe,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(tt){for(let xt=0;xt<tt.removed.length;xt++){let st=tt.removed[xt],Vt=v.indexOf(st);Vt>=0&&(v[Vt]=null,M[Vt].disconnect(st))}for(let xt=0;xt<tt.added.length;xt++){let st=tt.added[xt],Vt=v.indexOf(st);if(Vt===-1){for(let Yt=0;Yt<M.length;Yt++)if(Yt>=v.length){v.push(st),Vt=Yt;break}else if(v[Yt]===null){v[Yt]=st,Vt=Yt;break}if(Vt===-1)break}let wt=M[Vt];wt&&wt.connect(st)}}function G(tt,xt){xt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(xt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let xt=tt.near,st=tt.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(st=p.depthFar)),O.near=L.near=T.near=xt,O.far=L.far=T.far=st,(N!==O.near||K!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),N=O.near,K=O.far),O.layers.mask=tt.layers.mask|6,T.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let Vt=tt.parent,wt=O.cameras;G(O,Vt);for(let Yt=0;Yt<wt.length;Yt++)G(wt[Yt],Vt);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&tt.isPerspectiveCamera&&(w={camera:tt,fov:tt.fov,zoom:tt.zoom}),j(tt,O,Vt)};function j(tt,xt,st){st===null?tt.matrix.copy(xt.matrixWorld):(tt.matrix.copy(st.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(xt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(xt.projectionMatrix),tt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=nc*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(A===null&&f===null))return c},this.setFoveation=function(tt){c=tt,A!==null&&(A.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(tt){return g[tt]};let ct=null;function dt(tt,xt){if(u=xt.getViewerPose(l||a),d=xt,u!==null){let st=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Vt=!1;st.length!==O.cameras.length&&(O.cameras.length=0,Vt=!0);for(let zt=0;zt<st.length;zt++){let me=st[zt],ye=null;if(f!==null)ye=f.getViewport(me);else{let Ue=h.getViewSubImage(A,me);ye=Ue.viewport,zt===0&&(t.setRenderTargetTextures(y,Ue.colorTexture,Ue.depthStencilTexture),t.setRenderTarget(y))}let ie=P[zt];ie===void 0&&(ie=new Bi,ie.layers.enable(zt),ie.viewport=new Fe,P[zt]=ie),ie.matrix.fromArray(me.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(me.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ye.x,ye.y,ye.width,ye.height),zt===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Vt===!0&&O.cameras.push(ie)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let zt=h.getDepthInformation(st[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(wt&&wt.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let zt=0;zt<st.length;zt++){let me=st[zt].camera;if(me){let ye=g[me];ye||(ye=new Ga,g[me]=ye);let ie=h.getCameraImage(me);ye.sourceTexture=ie}}}}for(let st=0;st<M.length;st++){let Vt=v[st],wt=M[st];Vt!==null&&wt!==void 0&&wt.update(Vt,xt,l||a)}ct&&ct(tt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),d=null}let Tt=new of;Tt.setAnimationLoop(dt),this.setAnimationLoop=function(tt){ct=tt},this.dispose=function(){}}},XI=new de,mf=new ne;mf.set(-1,0,0,0,1,0,0,0,1);function ZI(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,BA(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,I,x,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),A(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,I,x):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ni&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ni&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let I=t.get(g),x=I.envMap,y=I.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(XI.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,I,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*I,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function A(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,I){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ni&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let I=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jI(i,t,e,n){let s={},r={};function a(I,x){let y=x.program;n.uniformBlockBinding(I,y,s[I.id])}function o(I,x){let y=s[I.id];y===void 0&&(d(I),y=c(I),s[I.id]=y,I.addEventListener("dispose",p));let M=x.program;n.updateUBOMapping(I,M);let v=t.render.frame;r[I.id]!==v&&(l(I),r[I.id]=v)}function c(I){let x=i.createBuffer(),y=I.__size,M=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(I){let x=s[I.id],y=I.uniforms,M=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let v=0,C=y.length;v<C;v++){let B=y[v];if(Array.isArray(B))for(let w=0,T=B.length;w<T;w++)u(B[w],v,w,M);else u(B,v,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(I,x,y,M){if(A(I,x,y,M)===!0){let v=I.__offset,C=I.value;if(Array.isArray(C)){let B=0;for(let w=0;w<C.length;w++){let T=C[w],L=m(T,!0);h(T,I.__data,B),B+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(C,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,I.__data)}}function h(I,x,y){typeof I=="number"||typeof I=="boolean"?x[y]=I:I.isMatrix3?(x[y]=I.elements[0],x[y+1]=I.elements[1],x[y+2]=I.elements[2],x[y+3]=0,x[y+4]=I.elements[3],x[y+5]=I.elements[4],x[y+6]=I.elements[5],x[y+7]=0,x[y+8]=I.elements[6],x[y+9]=I.elements[7],x[y+10]=I.elements[8],x[y+11]=0):ArrayBuffer.isView(I)?x.set(I.subarray(0,x.length-y),y):I.toArray(x,y)}function A(I,x,y,M){let v=I.value,C=x+"_"+y;if(Array.isArray(v)){M[C]===void 0&&(M[C]=[]);let B=M[C],w=!1;for(let T=0;T<v.length;T++)f(v[T],B,T)===!0&&(w=!0);return w}return f(v,M,C)}function f(I,x,y){if(x[y]===void 0)return typeof I=="number"||typeof I=="boolean"?x[y]=I:ArrayBuffer.isView(I)?x[y]=I.slice():x[y]=I.clone(),!0;{let M=x[y];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return x[y]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(M.equals(I)===!1)return M.copy(I),!0}}return!1}function d(I){let x=I.uniforms,y=0,M=16;for(let C=0,B=x.length;C<B;C++){let w=Array.isArray(x[C])?x[C]:[x[C]];for(let T=0,L=w.length;T<L;T++){let P=w[T],O=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(x[C])||Array.isArray(P.value),K=y;for(let J=0,rt=O.length;J<rt;J++){let G=O[J],j=m(G,N),ct=y%M,dt=ct%j.boundary,Tt=ct+dt;y+=dt,Tt!==0&&M-Tt<j.storage&&(y+=M-Tt),J===0&&(K=y),y+=j.storage}let $=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new $((y-K)/Float32Array.BYTES_PER_ELEMENT),P.__offset=K}}let v=y%M;return v>0&&(y+=M-v),I.__size=y,I.__cache={},this}function m(I,x){let y={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(y.boundary=4,y.storage=4):I.isVector2?(y.boundary=8,y.storage=8):I.isVector3||I.isColor?(y.boundary=16,y.storage=12):I.isVector4?(y.boundary=16,y.storage=16):I.isMatrix3?(y.boundary=16,y.storage=48):I.isMatrix4?(y.boundary=16,y.storage=64):I.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(y.boundary=16,y.storage=I.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",I),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(I){let x=I.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:a,update:o,dispose:g}}var $I=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function tC(){return Hn===null&&(Hn=new Mn($I,16,16,$i,li),Hn.name="DFG_LUT",Hn.minFilter=Le,Hn.magFilter=Le,Hn.wrapS=yn,Hn.wrapT=yn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var qc=class{constructor(t={}){let{canvas:e=Ru(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:A=!1,outputBufferType:f=oe}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=f,p=new Set([Sc,bc,Bc]),g=new Set([oe,Bn,cs,rr,vc,Mc]),I=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,v=null,C=[],B=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,L=!1,P=null,O=null,N=null,K=null;this._outputColorSpace=Ze;let $=0,J=0,rt=null,G=-1,j=null,ct=new Fe,dt=new Fe,Tt=null,tt=new St(0),xt=0,st=e.width,Vt=e.height,wt=1,Yt=null,he=null,zt=new Fe(0,0,st,Vt),me=new Fe(0,0,st,Vt),ye=!1,ie=new Ms,Ue=new cc,Ot=!1,ve=!1,Ce=new de,He=new Y,Ge=new Fe,ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ii=!1;function Qi(){return rt===null?wt:1}let W=n;function si(E,b){return e.getContext(E,b)}let Re,ke,Mt,ei,Zt,Ct,F,S,X,gt,lt,Bt,Rt,At,ht,_t,Gt,z,at,pt,vt,Ft,Ut;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",V,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",Z,!1),W===null){let b="webgl2";if(W=si(b,E),W===null)throw si(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(E){throw e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),re("WebGLRenderer: "+E.message),E}function jt(){Re=new h1(W),Re.init(),vt=new WI(W,Re),ke=new t1(W,Re,t,vt),Mt=new KI(W,Re),ke.reversedDepthBuffer&&A&&Mt.buffers.depth.setReversed(!0),O=W.createFramebuffer(),N=W.createFramebuffer(),K=W.createFramebuffer(),ei=new d1(W),Zt=new RI,Ct=new YI(W,Re,Mt,Zt,ke,vt,ei),F=new A1(T),S=new f0(W),Ft=new jm(W,S),X=new u1(W,S,ei,Ft),gt=new g1(W,X,S,Ft,ei),z=new p1(W,ke,Ct),ht=new e1(Zt),lt=new TI(T,F,Re,ke,Ft,ht),Bt=new ZI(T,Zt),Rt=new QI,At=new PI(Re),Gt=new Zm(T,F,Mt,gt,d,c),_t=new VI(T,gt,ke),Ut=new jI(W,ei,ke,Mt),at=new $m(W,Re,ei),pt=new f1(W,Re,ei),ei.programs=lt.programs,T.capabilities=ke,T.extensions=Re,T.properties=Zt,T.renderLists=Rt,T.shadowMap=_t,T.state=Mt,T.info=ei}m!==oe&&(w=new I1(m,e.width,e.height,o,s,r));let mt=new OA(T,W);this.xr=mt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E===void 0||E===wt||(wt=E,this.setSize(st,Vt,!1))},this.getSize=function(E){return E.set(st,Vt)},this.setSize=function(E,b,R=!0){if(mt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,Vt=b,e.width=Math.floor(E*wt),e.height=Math.floor(b*wt),R===!0&&(e.style.width=E+"px",e.style.height=b+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.getDrawingBufferSize=function(E){return E.set(st*wt,Vt*wt).floor()},this.setDrawingBufferSize=function(E,b,R){st=E,Vt=b,wt=R,e.width=Math.floor(E*R),e.height=Math.floor(b*R),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.setEffects=function(E){if(m===oe){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let b=0;b<E.length;b++)if(E[b].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,b,R,D){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,b,R,D),Mt.viewport(ct.copy(zt).multiplyScalar(Qi()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,b,R,D){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,b,R,D),Mt.scissor(dt.copy(me).multiplyScalar(Qi()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){Mt.setScissorTest(ye=E)},this.setOpaqueSort=function(E){Yt=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(E=!0,b=!0,R=!0){let D=0;if(E){let Q=!1;if(rt!==null){let q=rt.texture.format;Q=p.has(q)}if(Q){let q=rt.texture.type,et=g.has(q),it=Gt.getClearColor(),ot=Gt.getClearAlpha(),Qt=it.r,Nt=it.g,Et=it.b;et?(I[0]=Qt,I[1]=Nt,I[2]=Et,I[3]=ot,W.clearBufferuiv(W.COLOR,0,I)):(x[0]=Qt,x[1]=Nt,x[2]=Et,x[3]=ot,W.clearBufferiv(W.COLOR,0,x))}else D|=W.COLOR_BUFFER_BIT}b&&(D|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(D|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&W.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){e.removeEventListener("webglcontextlost",V,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),w!==null&&w.dispose(),Gt.dispose(),Rt.dispose(),At.dispose(),Ct.dispose(),Zt.dispose(),F.dispose(),gt.dispose(),X.dispose(),Ft.dispose(),Ut.dispose(),lt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Pe),mt.removeEventListener("sessionend",Oe),ce.stop()};function V(E){E.preventDefault(),vA("WebGLRenderer: Context Lost."),L=!0}function U(){vA("WebGLRenderer: Context Restored."),L=!1;let E=ei.autoReset,b=_t.enabled,R=_t.autoUpdate,D=_t.needsUpdate,Q=_t.type;jt(),ei.autoReset=E,_t.enabled=b,_t.autoUpdate=R,_t.needsUpdate=D,_t.type=Q}function Z(E){re("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let b=E.target;b.removeEventListener("dispose",ft),nt(b)}function nt(E){yt(E),Zt.remove(E)}function yt(E){let b=Zt.get(E).programs;b!==void 0&&(b.forEach(function(R){lt.releaseProgram(R)}),(E.isShaderMaterial||E.isNodeMaterial)&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,b,R,D,Q,q){b===null&&(b=ci);let et=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,it=$e(E,b,R,D,Q);Mt.setMaterial(D,et);let ot=R.index,Qt=1;if(D.wireframe===!0){if(ot=X.getWireframeAttribute(R),ot===void 0)return;Qt=2}let Nt=R.drawRange,Et=R.attributes.position,ut=Nt.start*Qt,Kt=(Nt.start+Nt.count)*Qt;q!==null&&(ut=Math.max(ut,q.start*Qt),Kt=Math.min(Kt,(q.start+q.count)*Qt)),ot!==null?(ut=Math.max(ut,0),Kt=Math.min(Kt,ot.count)):Et!=null&&(ut=Math.max(ut,0),Kt=Math.min(Kt,Et.count));let fe=Kt-ut;if(fe<0||fe===1/0)return;Ft.setup(Q,D,it,R,ot);let se,Be=at;if(ot!==null&&(se=S.get(ot),Be=pt,Be.setIndex(se)),Q.isMesh)D.wireframe===!0?(Mt.setLineWidth(D.wireframeLinewidth*Qi()),Be.setMode(W.LINES)):Be.setMode(W.TRIANGLES);else if(Q.isLine){let ui=D.linewidth;ui===void 0&&(ui=1),Mt.setLineWidth(ui*Qi()),Q.isLineSegments?Be.setMode(W.LINES):Q.isLineLoop?Be.setMode(W.LINE_LOOP):Be.setMode(W.LINE_STRIP)}else Q.isPoints?Be.setMode(W.POINTS):Q.isSprite&&Be.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Be.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ui=Q._multiDrawStarts,Wt=Q._multiDrawCounts,qi=Q._multiDrawCount,De=ot?S.get(ot).bytesPerElement:1,Vs=Zt.get(D).currentProgram.getUniforms();for(let Oi=0;Oi<qi;Oi++)Vs.setValue(W,"_gl_DrawID",Oi),Be.render(ui[Oi]/De,Wt[Oi])}else if(Q.isInstancedMesh)Be.renderInstances(ut,fe,Q.count);else if(R.isInstancedBufferGeometry){let ui=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Wt=Math.min(R.instanceCount,ui);Be.renderInstances(ut,fe,Wt)}else Be.render(ut,fe)};function kt(E,b,R,D){P!==null&&E.isNodeMaterial&&P.setObject(D,E),Ot===!0&&ht.setState(E,R,!1),E.transparent===!0&&E.side===Se&&E.forceSinglePass===!1?(E.side=Ni,E.needsUpdate=!0,Dt(E,b,D),E.side=Qs,E.needsUpdate=!0,Dt(E,b,D),E.side=Se):Dt(E,b,D)}this.compile=function(E,b,R=null){R===null&&(R=E),P!==null&&P.renderStart(E,b,R),v=At.get(R),v.init(b),B.push(v),R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(b.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),E!==R&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(b.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))}),v.setupLights(),P!==null&&P.updateLights(v.state.lightsArray),ve=this.localClippingEnabled,Ot=ht.init(this.clippingPlanes,ve),Ot===!0&&ht.setGlobalState(this.clippingPlanes,b),P!==null&&_t.render(v.state.shadowsArray,R,b);let D=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let q=Q.material;if(q)if(Array.isArray(q))for(let et=0;et<q.length;et++){let it=q[et];kt(it,R,b,Q),D.add(it)}else kt(q,R,b,Q),D.add(q)}),v=B.pop(),P!==null&&P.renderEnd(),D},this.compileAsync=function(E,b,R=null){let D=this.compile(E,b,R);return new Promise(Q=>{function q(){if(D.forEach(function(et){let ot=Zt.get(et).currentProgram;(ot===void 0||ot.isReady())&&D.delete(et)}),D.size===0){Q(E);return}setTimeout(q,10)}Re.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let $t=null;function ge(E){$t&&$t(E)}function Pe(){ce.stop()}function Oe(){ce.start()}let ce=new of;ce.setAnimationLoop(ge),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(E){$t=E,mt.setAnimationLoop(E),E===null?ce.stop():ce.start()},mt.addEventListener("sessionstart",Pe),mt.addEventListener("sessionend",Oe),this.render=function(E,b){if(b!==void 0&&b.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;P!==null&&P.renderStart(E,b);let R=mt.enabled===!0&&mt.isPresenting===!0,D=w!==null&&(rt===null||R)&&w.begin(T,rt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(b),b=mt.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,b,rt),v=At.get(E,B.length),v.init(b),v.state.textureUnits=Ct.getTextureUnits(),B.push(v),Ce.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?Ue.setFromArrayCamera(b):ie.setFromProjectionMatrix(Ce,dn,b.reversedDepth),ve=this.localClippingEnabled,Ot=ht.init(this.clippingPlanes,ve),M=Rt.get(E,C.length),M.init(),C.push(M),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let et=T.xr.getDepthSensingMesh();et!==null&&je(et,b,-1/0,T.sortObjects)}je(E,b,0,T.sortObjects),M.finish(),P!==null&&P.updateLights(v.state.lightsArray),T.sortObjects===!0&&M.sort(Yt,he),Ii=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ii&&Gt.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&ht.beginShadows();let Q=v.state.shadowsArray;if(_t.render(Q,E,b),Ot===!0&&ht.endShadows(),(D&&w.hasRenderPass())===!1){let et=M.opaque,it=M.transmissive;if(v.setupLights(),b.isArrayCamera){let ot=b.cameras;if(it.length>0)for(let Qt=0,Nt=ot.length;Qt<Nt;Qt++){let Et=ot[Qt];Fi(et,it,E,Et)}Ii&&Gt.render(E);for(let Qt=0,Nt=ot.length;Qt<Nt;Qt++){let Et=ot[Qt];Pi(M,E,Et,Et.viewport)}}else it.length>0&&Fi(et,it,E,b),Ii&&Gt.render(E),Pi(M,E,b)}rt!==null&&J===0&&(Ct.updateMultisampleRenderTarget(rt),Ct.updateRenderTargetMipmap(rt)),D&&w.end(T),E.isScene===!0&&E.onAfterRender(T,E,b),Ft.resetDefaultState(),G=-1,j=null,B.pop(),B.length>0?(v=B[B.length-1],Ct.setTextureUnits(v.state.textureUnits),Ot===!0&&ht.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,P!==null&&P.renderEnd()};function je(E,b,R,D){if(E.visible===!1)return;if(E.layers.test(b.layers)){if(E.isGroup)R=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(b);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let et=b.isArrayCamera?Ue:ie;if(!E.frustumCulled||E.intersectsFrustum(et)){D&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let it=gt.update(E),ot=E.material;ot.visible&&M.push(E,it,ot,R,Ge.z,null,b)}}else if(E.isMesh||E.isLine||E.isPoints){let et=b.isArrayCamera?Ue:ie;if(!E.frustumCulled||E.intersectsFrustum(et)){let it=gt.update(E),ot=E.material;if(D&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Ge.copy(it.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(ot)){let Qt=it.groups;for(let Nt=0,Et=Qt.length;Nt<Et;Nt++){let ut=Qt[Nt],Kt=ot[ut.materialIndex];Kt&&Kt.visible&&M.push(E,it,Kt,R,Ge.z,ut,b)}}else ot.visible&&M.push(E,it,ot,R,Ge.z,null,b)}}}let q=E.children;for(let et=0,it=q.length;et<it;et++)je(q[et],b,R,D)}function Pi(E,b,R,D){let{opaque:Q,transmissive:q,transparent:et}=E;v.setupLightsView(R),Ot===!0&&ht.setGlobalState(T.clippingPlanes,R),D&&Mt.viewport(ct.copy(D)),Q.length>0&&hi(Q,b,R),q.length>0&&hi(q,b,R),et.length>0&&hi(et,b,R),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Fi(E,b,R,D){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[D.id]===void 0){let ut=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[D.id]=new an(1,1,{generateMipmaps:!0,type:ut?li:oe,minFilter:ai,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let q=v.state.transmissionRenderTarget[D.id],et=D.viewport||ct;q.setSize(et.z*T.transmissionResolutionScale,et.w*T.transmissionResolutionScale);let it=T.getRenderTarget(),ot=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(q),T.getClearColor(tt),xt=T.getClearAlpha(),xt<1&&T.setClearColor(16777215,.5),T.clear(),Ii&&Gt.render(R);let Nt=T.toneMapping;T.toneMapping=On;let Et=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),v.setupLightsView(D),Ot===!0&&ht.setGlobalState(T.clippingPlanes,D),hi(E,R,D),Ct.updateMultisampleRenderTarget(q),Ct.updateRenderTargetMipmap(q),Re.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Kt=0,fe=b.length;Kt<fe;Kt++){let se=b[Kt],{object:Be,geometry:ui,material:Wt,group:qi}=se;if(Wt.side===Se&&Be.layers.test(D.layers)){let De=Wt.side;Wt.side=Ni,Wt.needsUpdate=!0,bt(Be,R,D,ui,Wt,qi),Wt.side=De,Wt.needsUpdate=!0,ut=!0}}ut===!0&&(Ct.updateMultisampleRenderTarget(q),Ct.updateRenderTargetMipmap(q))}T.setRenderTarget(it,ot,Qt),T.setClearColor(tt,xt),Et!==void 0&&(D.viewport=Et),T.toneMapping=Nt}function hi(E,b,R){let D=b.isScene===!0?b.overrideMaterial:null;for(let Q=0,q=E.length;Q<q;Q++){let et=E[Q],{object:it,geometry:ot,group:Qt}=et,Nt=et.material;Nt.allowOverride===!0&&D!==null&&(Nt=D),it.layers.test(R.layers)&&bt(it,b,R,ot,Nt,Qt)}}function bt(E,b,R,D,Q,q){P!==null&&Q.isNodeMaterial&&P.setObject(E,Q),E.onBeforeRender(T,b,R,D,Q,q),E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(T,b,R,D,E,q),Q.transparent===!0&&Q.side===Se&&Q.forceSinglePass===!1?(Q.side=Ni,Q.needsUpdate=!0,T.renderBufferDirect(R,b,D,Q,E,q),Q.side=Qs,Q.needsUpdate=!0,T.renderBufferDirect(R,b,D,Q,E,q),Q.side=Se):T.renderBufferDirect(R,b,D,Q,E,q),E.onAfterRender(T,b,R,D,Q,q)}function Lt(E){let b=0;for(let R of E)R.texture!==null&&b++;return b}function Dt(E,b,R){b.isScene!==!0&&(b=ci);let D=Zt.get(E),Q=v.state.lights,q=v.state.shadowsArray,et=Q.state.version,it=lt.getParameters(E,Q.state,q,b,R,v.state.lightProbeGridArray),ot=lt.getProgramCacheKey(it),Qt=D.programs;D.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?b.environment:null,D.fog=b.fog;let Nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;D.envMap=F.get(E.envMap||D.environment,Nt),D.envMapRotation=D.environment!==null&&E.envMap===null?b.environmentRotation:E.envMapRotation,Qt===void 0&&(E.addEventListener("dispose",ft),Qt=new Map,D.programs=Qt,D.programVariants=new Map);let Et=Qt.get(ot);if(Et!==void 0){if(D.currentProgram===Et&&D.lightsStateVersion===et)return Me(E,it),Et}else it.uniforms=lt.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,R,it),E.onBeforeCompile(it,T),Et=lt.acquireProgram(it,ot),Qt.set(ot,Et),D.uniforms=it.uniforms;let ut=D.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ut.clippingPlanes=ht.uniform),Me(E,it),D.needsLights=_(E),D.lightsStateVersion=et,D.needsLights&&(ut.ambientLightColor.value=Q.state.ambient,ut.sunLights.value=Q.state.sun,ut.sunLightShadows.value=Q.state.sunShadow,ut.directionalLights.value=Q.state.directional,ut.directionalLightShadows.value=Q.state.directionalShadow,ut.spotLights.value=Q.state.spot,ut.spotLightShadows.value=Q.state.spotShadow,ut.rectAreaLights.value=Q.state.rectArea,ut.ltc_1.value=Q.state.rectAreaLTC1,ut.ltc_2.value=Q.state.rectAreaLTC2,ut.pointLights.value=Q.state.point,ut.pointLightShadows.value=Q.state.pointShadow,ut.hemisphereLights.value=Q.state.hemi,ut.sunShadowMatrix.value=Q.state.sunShadowMatrix,ut.sunShadowCascade.value=Q.state.sunShadowCascade,ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ut.spotLightMatrix.value=Q.state.spotLightMatrix,ut.spotLightMap.value=Q.state.spotLightMap,ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),D.numLightProbeGrids=Lt(v.state.lightProbeGridArray),D.currentProgram=Et,D.uniformsList=null,Et}function qt(E,b,R,D,Q){let q=Zt.get(E),et=q.currentProgram.id+","+D+","+Q,it=q.programVariants.get(et);return it===void 0?(it=Dt(E,b,R),q.programVariants.set(et,it)):(q.currentProgram=it,q.uniformsList=null,q.outputColorSpace=D,q.toneMapping=Q),it}function Ht(E){if(E.uniformsList===null){let b=E.currentProgram.getUniforms();E.uniformsList=Aa.seqWithValue(b.seq,E.uniforms)}return E.uniformsList}function Me(E,b){let R=Zt.get(E);R.outputColorSpace=b.outputColorSpace,R.batching=b.batching,R.batchingColor=b.batchingColor,R.instancing=b.instancing,R.instancingColor=b.instancingColor,R.instancingMorph=b.instancingMorph,R.skinning=b.skinning,R.morphTargets=b.morphTargets,R.morphNormals=b.morphNormals,R.morphColors=b.morphColors,R.morphTargetsCount=b.morphTargetsCount,R.numClippingPlanes=b.numClippingPlanes,R.numIntersection=b.numClipIntersection,R.vertexAlphas=b.vertexAlphas,R.vertexTangents=b.vertexTangents,R.toneMapping=b.toneMapping}function $e(E,b,R,D,Q){b.isScene!==!0&&(b=ci),Ct.resetTextureUnits();let q=b.fog,et=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?b.environment:null,it=rt===null?T.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:_e.workingColorSpace,ot=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,Qt=F.get(D.envMap||et,ot),Nt=D.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,Et=!!R.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),ut=!!R.morphAttributes.position,Kt=!!R.morphAttributes.normal,fe=!!R.morphAttributes.color,se=On;D.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(se=T.toneMapping);let Be=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ui=Be!==void 0?Be.length:0,Wt=Zt.get(D),qi=v.state.lights;if(Ot===!0&&(ve===!0||E!==j)){let Je=E===j&&D.id===G;ht.setState(D,E,Je)}let De=!1,Vs=!1;D.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==qi.state.version||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Qt||D.fog===!0&&Wt.fog!==q||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==Nt||Wt.vertexTangents!==Et||Wt.morphTargets!==ut||Wt.morphNormals!==Kt||Wt.morphColors!==fe||Wt.morphTargetsCount!==ui||Wt.numLightProbeGrids!==Lt(v.state.lightProbeGridArray)?De=!0:(Wt.outputColorSpace!==it||Wt.toneMapping!==se)&&(Vs=!0):(De=!0,Wt.__version=D.version);let Oi=Wt.currentProgram;(De===!0||Vs===!0)&&(Oi=Vs===!0?qt(D,b,Q,it,se):Dt(D,b,Q),P&&D.isNodeMaterial&&P.onUpdateProgram(D,Oi,Wt));let Co=!1,Cs=!1,Ks=!1,be=Oi.getUniforms(),Mi=Wt.uniforms;if(Mt.useProgram(Oi.program)&&(Co=!0,Cs=!0,Ks=!0),D.id!==G&&(G=D.id,Cs=!0),Co||j!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(W,"projectionMatrix",E.projectionMatrix),be.setValue(W,"viewMatrix",E.matrixWorldInverse);let Ci=be.map.cameraPosition;Ci!==void 0&&Ci.setValue(W,He.setFromMatrixPosition(E.matrixWorld)),ke.logarithmicDepthBuffer&&be.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&be.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Cs=!0,Ks=!0)}if(Wt.needsLights&&(qi.state.sunShadowMap.length>0&&be.setValue(W,"sunShadowMap",qi.state.sunShadowMap,Ct),qi.state.directionalShadowMap.length>0&&be.setValue(W,"directionalShadowMap",qi.state.directionalShadowMap,Ct),qi.state.spotShadowMap.length>0&&be.setValue(W,"spotShadowMap",qi.state.spotShadowMap,Ct),qi.state.pointShadowMap.length>0&&be.setValue(W,"pointShadowMap",qi.state.pointShadowMap,Ct)),Q.isSkinnedMesh){be.setOptional(W,Q,"bindMatrix"),be.setOptional(W,Q,"bindMatrixInverse");let Je=Q.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),be.setValue(W,"boneTexture",Je.boneTexture,Ct))}Q.isBatchedMesh&&(be.setOptional(W,Q,"batchingTexture"),be.setValue(W,"batchingTexture",Q._matricesTexture,Ct),be.setOptional(W,Q,"batchingIdTexture"),be.setValue(W,"batchingIdTexture",Q._indirectTexture,Ct),be.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&be.setValue(W,"batchingColorTexture",Q._colorsTexture,Ct));let mn=R.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&z.update(Q,R,Oi),(Cs||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,be.setValue(W,"receiveShadow",Q.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&b.environment!==null&&(Mi.envMapIntensity.value=b.environmentIntensity),Mi.dfgLUT!==void 0&&(Mi.dfgLUT.value=tC()),Cs){if(be.setValue(W,"toneMappingExposure",T.toneMappingExposure),Wt.needsLights&&Wi(Mi,Ks),q&&D.fog===!0&&Bt.refreshFogUniforms(Mi,q),Bt.refreshMaterialUniforms(Mi,D,wt,Vt,v.state.transmissionRenderTarget[E.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Je=y,Ci=0;for(let Dn of v.state.lightProbeGridArray)Dn.texture!==null&&(Je.textures[Ci]=Dn.texture,Je.min[Ci]=Dn.boundingBox.min,Je.max[Ci]=Dn.boundingBox.max,Je.resolution[Ci]=Dn.resolution,Je.intensity[Ci]=Dn.intensity,Ci++);for(let Dn in Je)Je[Dn].length=Ci;Mi.probesSH.value=Je.textures,Mi.probesMin.value=Je.min,Mi.probesMax.value=Je.max,Mi.probesResolution.value=Je.resolution,Mi.probesIntensity.value=Je.intensity}Aa.upload(W,Ht(Wt),Mi,Ct)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(Aa.upload(W,Ht(Wt),Mi,Ct),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&be.setValue(W,"center",Q.center),be.setValue(W,"modelViewMatrix",Q.modelViewMatrix),be.setValue(W,"normalMatrix",Q.normalMatrix),be.setValue(W,"modelMatrix",Q.matrixWorld),D.uniformsGroups!==void 0){let Je=D.uniformsGroups;for(let Ci=0,Dn=Je.length;Ci<Dn;Ci++){let Mh=Je[Ci];Ut.update(Mh,Oi),Ut.bind(Mh,Oi)}}return Oi}function Wi(E,b){E.ambientLightColor.needsUpdate=b,E.sunLights.needsUpdate=b,E.sunLightShadows.needsUpdate=b,E.directionalLights.needsUpdate=b,E.directionalLightShadows.needsUpdate=b,E.pointLights.needsUpdate=b,E.pointLightShadows.needsUpdate=b,E.spotLights.needsUpdate=b,E.spotLightShadows.needsUpdate=b,E.rectAreaLights.needsUpdate=b,E.hemisphereLights.needsUpdate=b}function _(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(E,b,R){let D=Zt.get(E);D.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),Zt.get(E.texture).__webglTexture=b,Zt.get(E.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:R,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,b){let R=Zt.get(E);R.__webglFramebuffer=b,R.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(E,b=0,R=0){rt=E,$=b,J=R;let D=null,Q=!1,q=!1;if(E){let it=Zt.get(E);if(it.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(W.FRAMEBUFFER,it.__webglFramebuffer),ct.copy(E.viewport),dt.copy(E.scissor),Tt=E.scissorTest,Mt.viewport(ct),Mt.scissor(dt),Mt.setScissorTest(Tt),G=-1;return}else if(it.__webglFramebuffer===void 0)Ct.setupRenderTarget(E);else if(it.__hasExternalTextures)Ct.rebindTextures(E,Zt.get(E.texture).__webglTexture,Zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Nt=E.depthTexture;if(it.__boundDepthTexture!==Nt){if(Nt!==null&&Zt.has(Nt)&&(E.width!==Nt.image.width||E.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(E)}}let ot=E.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(q=!0);let Qt=Zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qt[b])?D=Qt[b][R]:D=Qt[b],Q=!0):E.samples>0&&Ct.useMultisampledRTT(E)===!1?D=Zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Qt)?D=Qt[R]:D=Qt,ct.copy(E.viewport),dt.copy(E.scissor),Tt=E.scissorTest}else ct.copy(zt).multiplyScalar(wt).round(),dt.copy(me).multiplyScalar(wt).round(),Tt=ye;if(R!==0&&(D=O),Mt.bindFramebuffer(W.FRAMEBUFFER,D)&&Mt.drawBuffers(E,D),Mt.viewport(ct),Mt.scissor(dt),Mt.setScissorTest(Tt),Q){let it=Zt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+b,it.__webglTexture,R)}else if(q){let it=b;for(let ot=0;ot<E.textures.length;ot++){let Qt=Zt.get(E.textures[ot]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ot,Qt.__webglTexture,R,it)}}else if(E!==null&&R!==0){let it=Zt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,it.__webglTexture,R)}G=-1};function k(E){let b=Zt.get(E);return(b.__readFormat!==E.format||b.__readType!==E.type)&&(b.__readFormat=E.format,b.__readType=E.type,b.__formatReadable=ke.textureFormatReadable(E.format),b.__typeReadable=ke.textureTypeReadable(E.type)),b}this.readRenderTargetPixels=function(E,b,R,D,Q,q,et,it=0){if(!(E&&E.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(ot=ot[et]),Array.isArray(ot)&&(ot=ot[0]),ot){let Qt=Mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,ot);try{let Nt=E.textures[it],Et=Nt.format,ut=Nt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+it);let Kt=k(Nt);if(Kt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=E.width-D&&R>=0&&R<=E.height-Q&&W.readPixels(b,R,D,Q,vt.convert(Et),vt.convert(ut),q)}finally{Mt.bindFramebuffer(W.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(E,b,R,D,Q,q,et,it=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(ot=ot[et]),Array.isArray(ot)&&(ot=ot[0]),ot)if(b>=0&&b<=E.width-D&&R>=0&&R<=E.height-Q){let Qt=Mt.getBoundFramebuffer(W.READ_FRAMEBUFFER);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,ot);let Nt=E.textures[it],Et=Nt.format,ut=Nt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+it);let Kt=k(Nt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,fe),W.bufferData(W.PIXEL_PACK_BUFFER,q.byteLength,W.STREAM_READ),W.readPixels(b,R,D,Q,vt.convert(Et),vt.convert(ut),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(W.READ_FRAMEBUFFER,Qt);let se=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Qu(W,se,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,fe),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,q),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(fe),W.deleteSync(se),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,b=null,R=0){let D=Math.pow(2,-R),Q=Math.floor(E.image.width*D),q=Math.floor(E.image.height*D),et=b!==null?b.x:0,it=b!==null?b.y:0;Ct.setTexture2D(E,0),Mt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,R,0,0,et,it,Q,q),Mt.unbindTexture()},this.copyTextureToTexture=function(E,b,R=null,D=null,Q=0,q=0){let et,it,ot,Qt,Nt,Et,ut,Kt,fe,se=E.isCompressedTexture?E.mipmaps[q]:E.image;if(R!==null)et=R.max.x-R.min.x,it=R.max.y-R.min.y,ot=R.isBox3?R.max.z-R.min.z:1,Qt=R.min.x,Nt=R.min.y,Et=R.isBox3?R.min.z:0;else{let be=Math.pow(2,-Q);et=Math.floor(E.width*be),it=Math.floor(E.height*be),E.isDataArrayTexture?ot=se.depth:E.isData3DTexture?ot=Math.floor(se.depth*be):ot=1,Qt=0,Nt=0,Et=0}D!==null?(ut=D.x,Kt=D.y,fe=D.z):(ut=0,Kt=0,fe=0);let Be=vt.convert(b.format),ui=vt.convert(b.type),Wt;b.isData3DTexture?(Ct.setTexture3D(b,0),Wt=W.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Ct.setTexture2DArray(b,0),Wt=W.TEXTURE_2D_ARRAY):(Ct.setTexture2D(b,0),Wt=W.TEXTURE_2D),Mt.activeTexture(W.TEXTURE0),Mt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,b.flipY),Mt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),Mt.pixelStorei(W.UNPACK_ALIGNMENT,b.unpackAlignment);let qi=Mt.getParameter(W.UNPACK_ROW_LENGTH),De=Mt.getParameter(W.UNPACK_IMAGE_HEIGHT),Vs=Mt.getParameter(W.UNPACK_SKIP_PIXELS),Oi=Mt.getParameter(W.UNPACK_SKIP_ROWS),Co=Mt.getParameter(W.UNPACK_SKIP_IMAGES);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,se.width),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,se.height),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Qt),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Nt),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Et);let Cs=E.isDataArrayTexture||E.isData3DTexture,Ks=b.isDataArrayTexture||b.isData3DTexture;if(E.isDepthTexture){let be=Zt.get(E),Mi=Zt.get(b),mn=Zt.get(be.__renderTarget),Je=Zt.get(Mi.__renderTarget);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,mn.__webglFramebuffer),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Je.__webglFramebuffer);for(let Ci=0;Ci<ot;Ci++)Cs&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get(E).__webglTexture,Q,Et+Ci),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.get(b).__webglTexture,q,fe+Ci)),W.blitFramebuffer(Qt,Nt,Qt+et,Nt+it,ut,Kt,ut+et,Kt+it,W.DEPTH_BUFFER_BIT,W.NEAREST);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Zt.has(E)){let be=Zt.get(E),Mi=Zt.get(b);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,N),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,K);for(let mn=0;mn<ot;mn++)Cs?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,be.__webglTexture,Q,Et+mn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,be.__webglTexture,Q),Ks?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mi.__webglTexture,q,fe+mn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mi.__webglTexture,q),Q!==0?W.blitFramebuffer(Qt,Nt,Qt+et,Nt+it,ut,Kt,ut+et,Kt+it,W.COLOR_BUFFER_BIT,W.NEAREST):Ks?W.copyTexSubImage3D(Wt,q,ut,Kt,fe+mn,Qt,Nt,et,it):W.copyTexSubImage2D(Wt,q,ut,Kt,Qt,Nt,et,it);Mt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ks?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Wt,q,ut,Kt,fe,et,it,ot,Be,ui,se.data):b.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,q,ut,Kt,fe,se.width,se.height,ot,Be,se.data):W.texSubImage3D(Wt,q,ut,Kt,fe,et,it,ot,Be,ui,se):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,ut,Kt,et,it,Be,ui,se.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,ut,Kt,se.width,se.height,Be,se.data):W.texSubImage2D(W.TEXTURE_2D,q,ut,Kt,et,it,Be,ui,se);Mt.pixelStorei(W.UNPACK_ROW_LENGTH,qi),Mt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,De),Mt.pixelStorei(W.UNPACK_SKIP_PIXELS,Vs),Mt.pixelStorei(W.UNPACK_SKIP_ROWS,Oi),Mt.pixelStorei(W.UNPACK_SKIP_IMAGES,Co),q===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),Mt.unbindTexture()},this.initRenderTarget=function(E){Zt.get(E).__webglFramebuffer===void 0&&Ct.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ct.setTextureCube(E,0):E.isData3DTexture?Ct.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ct.setTexture2DArray(E,0):Ct.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){$=0,J=0,rt=null,Mt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var us={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],sandikvur:[46.5168,1.8228],kulp:[48.4595,.927],kilit:[49.5065,.7692],gicir:[50.3957,1.5],sandikac:[52.0156,1.9386],sikke0:[54.0743,.22],sikke1:[54.4143,.22],sikke2:[54.7543,.22],sikkeler:[55.0943,1.6098],gok:[56.824,4.6],d_ruzgar:[61.694,6.5],d_kus:[68.594,8],d_gece:[76.994,4.5],d_ordu:[81.894,3.2],d_yagmur:[85.494,4.5]};var oi=null,da=null,dr=null,pa=!0,GA=0,If="",zA={},HA={},VA={},eC={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Ai={kur(i,t){If=i,pa=t;let e=()=>{pa&&Ai.uyan()};for(let n of["pointerup","touchend","keydown"])addEventListener(n,e,{passive:!0});document.addEventListener("visibilitychange",()=>{if(oi){let n=document.hidden?oi.suspend():pa&&oi.resume();n&&n.catch&&n.catch(()=>{})}})},uyan(){try{if(!oi){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;oi=new i,dr=oi.createGain();let t=oi.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,dr.gain.value=.85,dr.connect(t),t.connect(oi.destination)}if(oi.state!=="running"){let i=oi.resume();i&&i.catch&&i.catch(()=>{})}if(!GA){GA=1;let i=t=>fetch(If,t).then(e=>{if(!e.ok)throw new Error("ses y\xFCklenemedi");return e.arrayBuffer()}).then(e=>new Promise((n,s)=>{let r=oi.decodeAudioData(e,n,s);r&&r.catch&&r.catch(()=>{})}));i().catch(()=>new Promise(t=>setTimeout(t,1500)).then(()=>i({cache:"reload"}))).then(t=>{da=t;for(let e in VA)Ai.dongu(e,VA[e])}).catch(t=>{console.error(t),setTimeout(()=>GA=0,5e3)})}}catch(i){console.error(i)}},acik:()=>pa,ayar(i){pa=i,i&&Ai.uyan(),dr&&dr.gain.setTargetAtTime(i?.85:0,oi.currentTime,.08)},cal(i,t=1,e=0,n=1){if(!da||!pa||!us[i]||t<.02)return;let s=i.replace(/\d+$/,""),r=oi.currentTime;if(zA[s]&&r-zA[s]<(eC[s]||.03))return;zA[s]=r;let a=oi.createBufferSource(),o=oi.createGain();a.buffer=da,a.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=t;let c=o;oi.createStereoPanner&&e&&(c=oi.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(dr),a.start(0,us[i][0],us[i][1]+.05)},dongu(i,t){if(VA[i]=t,!da)return;let e=HA[i];if(!e){if(t<.01)return;let n=oi.createBufferSource(),s=oi.createGain();n.buffer=da,n.loop=!0,n.loopStart=us[i][0],n.loopEnd=us[i][0]+us[i][1],s.gain.value=0,n.connect(s),s.connect(dr),n.start(0,us[i][0]+Math.random()*us[i][1]),e=HA[i]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,oi.currentTime,.5))},durum:()=>({ac:oi&&oi.state,buf:!!da,d:Object.fromEntries(Object.entries(HA).map(([i,t])=>[i,t.v]))})};var Cf=(i,t,e)=>i+(t-i)*e,Mf=(i,t,e)=>Math.max(t,Math.min(e,i)),so=(i,t,e)=>(e=Mf((e-i)/(t-i),0,1),e*e*(3-2*e)),ee={yag:0,sis:0,bul:0,alt:0,sim:0,is:0,gun:new Y(-46,88,62).normalize(),surum:0,zor:null},Ki={uIs:{value:0},uYg:{value:0},uBl:{value:0},uAl:{value:0},uGok:{value:new St("#c5dfeb")}},iC=24*6e4,nC=i=>{let t=Math.imul(i^1540483477,668265261);return t^=t>>>15,t=Math.imul(t,2246822507),t^=t>>>13,(t>>>0)/4294967296};function sC(i,t){if(ee.zor)return ee.zor;let e=nC(Math.floor(i/iC));return t>4.5&&t<8.5&&e>.7&&e<.86?"sis":e<.55?"acik":e<.7?"bulut":e<.87?"yagmur":e<.92?"firtina":"sis"}var _f={acik:[0,0,0],bulut:[0,.08,.55],yagmur:[.65,.3,.8],firtina:[1,.4,1],sis:[0,1,.5]},KA=[[0,0,47],[5,0,47],[6.4,-38,24],[9,-20,38],[12.5,0,49],[16,16,40],[18.7,34,22],[20.5,0,47],[24,0,47]],rC=i=>{let t=1;for(;KA[t][0]<i;)t++;let e=KA[t-1],n=KA[t],s=so(0,1,(i-e[0])/(n[0]-e[0]));return[Cf(e[1],n[1],s),Cf(e[2],n[2],s)]},Ef=1,YA=9,WA=-1,qA=[0,0],xf=0,Yx=new Y;function Bf(i,t,e=0,n=0){let s=sC(Date.now(),t),r=_f[s]||_f.acik,a=Ef?1:1-Math.exp(-i/(ee.zor?.6:9));Ef=0,ee.ad=s;let o=r[0]*(1-n);ee.yag+=(o-ee.yag)*a,ee.sis+=(r[1]*(1-n*.45)-ee.sis)*a,ee.bul+=(r[2]*(1-n*.4)-ee.bul)*a,ee.is+=(Math.max(ee.yag*(1-e),0)-ee.is)*(ee.zor?a:1-Math.exp(-i/(ee.yag>ee.is?5:40))),ee.alt=Math.max(so(5.3,6.5,t)*(1-so(7.2,9,t)),so(16.6,18.2,t)*(1-so(19.4,20.4,t)))*(1-ee.bul*.65),Ki.uIs.value=ee.is,Ki.uBl.value=ee.bul,Ki.uAl.value=ee.alt,Ki.uYg.value=ee.yag*(1-e);let[c,l]=rC(t);if(Math.abs(c-qA[0])+Math.abs(l-qA[1])>.7){qA=[c,l];let u=Math.atan2(62,-46)-c*Math.PI/180,h=l*Math.PI/180;ee.gun.set(Math.cos(u)*Math.cos(h),Math.sin(h),Math.sin(u)*Math.cos(h)),ee.surum++}if(s==="firtina"&&ee.yag>.5&&e<.5&&(YA-=i,YA<0&&(YA=7+Math.random()*16,ee.simT=0,WA=.5+Math.random()*1.8)),ee.simT!=null){ee.simT+=i;let u=ee.simT;ee.sim=Math.max(0,1-u/.09)+.8*Math.max(0,1-Math.abs(u-.17)/.09),u>.3&&(ee.simT=null,ee.sim=0)}WA>0&&(WA-=i)<=0&&Ai.cal("gok",.55,Math.random()*1.2-.6),(xf-=i)<0&&(xf=.5,Ai.dongu("d_yagmur",ee.yag*(1-e)*.5))}var aC=new St("#ff9a4c"),oC=new St("#efbd98"),cC=new St("#8d86c4"),yf=new St("#8e9aa4"),vf=new St("#1a2434"),lC=new St("#d8b98c"),JA=new St;function bf(i,t,e=0){let{sun:n,hemi:s,fill:r,sc:a}=i,o=ee.alt,c=ee.bul;n.color.lerp(aC,o*.85*(1-.4*e)),n.intensity*=(1-.62*c)*(1+1.15*o)*(1-.25*ee.sis),s.color.lerp(cC,o*.35).lerp(JA.copy(yf).lerp(vf,t),c*.5),s.intensity*=(1-.12*o)*(1+.12*c*(1-t)),r.intensity*=1-.7*c;let l=a.fog.color;l.lerp(oC,o*.75*(1-t*.6)).lerp(JA.copy(yf).lerp(vf,t),c*.75),e>0&&l.lerp(JA.copy(lC).multiplyScalar(1-t*.8),e*ee.sis*.8),a.background.lerp(l,Math.max(o*.7,c*.9,ee.sis)),Ki.uGok.value.copy(l)}function Sf(i,t){i.intensity=t+ee.sim*3.2}function wf(i,t,e=1){let n={uT:{value:0},uC:{value:new Y},uK:{value:1},uYg:Ki.uYg,uN:{value:0},uKam:{value:new Y}},s=(()=>{let u=11;return()=>(u=u*16807%2147483647)/2147483647})(),r=(u,h,A,f)=>{let d=new Ji;d.index=h.index,d.setAttribute("position",h.attributes.position),d.setAttribute("uv",h.attributes.uv);let m=new Float32Array(u*4);for(let g=0;g<m.length;g++)m[g]=s();d.setAttribute("ip",new ri(m,4)),d.instanceCount=u;let p=new pe(d,new Si({uniforms:n,vertexShader:A,fragmentShader:f,transparent:!0,depthWrite:!1,side:Se}));return p.frustumCulled=!1,p.renderOrder=6,p.visible=!1,i.add(p),p},a=t?1500:800,o=new Ei(1,1),c=r(a,o,"attribute vec4 ip; uniform float uT,uK,uYg; uniform vec3 uC,uKam; varying vec2 vU; varying float vA; void main(){ vec3 B=vec3(92.,46.,92.)*uK; vec3 d=normalize(vec3(.20,-1.,.09)); vec3 c=ip.xyz*B+d*mod(uT*(44.+ip.w*16.)*uK,B.y*40.); vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vec3 k=uKam-c; float u=length(k); vec3 s=normalize(cross(d,k)); c+=d*position.y*(2.2+ip.w*2.)*uK+s*position.x*max(.035,u*.0013); vU=uv; vA=step(ip.w,uYg*.9+.1)*smoothstep(0.,2.*uK,c.y-uC.y+uK)*uYg; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }","varying vec2 vU; varying float vA; uniform float uN; void main(){ float a=(1.-abs(vU.x*2.-1.))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y); gl_FragColor=vec4(mix(vec3(.80,.87,.95),vec3(.42,.50,.66),uN),a*vA*.72); }"),l=null;return e&&(l=r(t?420:220,new Ei(1,1).rotateX(-Math.PI/2),"attribute vec4 ip; uniform float uT,uYg; uniform vec3 uC; varying vec2 vU; varying float vA,vF; void main(){ float t=uT*(1.5+ip.w)+ip.x*7.,n=floor(t); vF=fract(t); vec2 r=fract(sin(vec2(n*12.9898+ip.y*78.2,n*39.35+ip.z*11.1))*43758.55); vec3 c=vec3(uC.x+(r.x-.5)*70.,.07,uC.z+(r.y-.5)*70.); c.xz+=position.xz*(.25+vF*1.1); vU=uv; vA=uYg*(1.-vF); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }","varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); float a=smoothstep(.62,.82,d)*smoothstep(1.,.86,d)+smoothstep(.3,0.,d)*step(vF,.25)*1.5; gl_FragColor=vec4(mix(vec3(.86,.92,.97),vec3(.4,.48,.62),uN),a*vA*.8); }")),{kare(u,h,A,f,d,m,p){let g=Ki.uYg.value>.02;c.visible=g,l&&(l.visible=g),g&&(n.uT.value=u%3600,n.uC.value.set(h,A,f),n.uK.value=Mf(d/100,.35,2.2),n.uKam.value.copy(m.position),n.uN.value=p)}}}var fs=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Zc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var Jt=Object.fromEntries(fs.map((i,t)=>[i,fs.indexOf(i)])),AC={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},ro=fs.map(i=>AC[i]||1),Te=(i,t=1)=>{let e=Zc[Jt[i]].map(n=>n*t);return e.m=Jt[i],e},XA=new Set([Jt.ahsap,Jt.kalas,Jt.kabuk]),jc=new Set([Jt.turkuaz,Jt.toprakis]),Qf=new Map,Ri=(i,...t)=>t.forEach(e=>Qf.set(e.toLowerCase(),Jt[i])),hC=i=>{let t={h:0,s:0,l:0},e=new St(i),[n,s,r]=[1,3,5].map(u=>parseInt(i.slice(u,u+2),16)/255),a=Math.max(n,s,r),o=Math.min(n,s,r),c=a?(a-o)/a:0,l=a===o?0:a===n?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?Jt.ahsap:0},Sn=i=>{let t=i*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Tf=new Map,$c=new St,Ee=i=>{if(Array.isArray(i))return i;let t=Tf.get(i);return t||($c.set(i),Tf.set(i,t=[$c.r,$c.g,$c.b]),t.m=Qf.get(i.toLowerCase())??(i.length===7?hC(i):0)),t},tl=(i,t)=>{let e=[i[0]*t,i[1]*t,i[2]*t];return e.m=i.m,e},Ae=(i,t,e)=>{i=Ee(i),t=Ee(t);let n=[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];return n.m=i.m,n},pi=(i,t,e)=>new Y(i,t,e),Rf=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Df={},uC=i=>Df[i]||(Df[i]=(()=>{let t=new za(1,i).attributes.position,e=[];for(let n=0;n<t.count;n++)e.push([t.getX(n),t.getY(n),t.getZ(n)]);return e})()),fC={cam:["#54381f",1],run:["#3fae52",1.5],isik:["#e8a53a",1.4],kor:["#ff6212",1.6],kesik:["#d9ae74",0],halkaa:["#a5794a",0],kirmizi:["#b4342b",0],beyaz:["#f0e0bb",0],boya:["#8a5a3c",0],e1:["#a88a3e",0,.26],e2:["#d3b566",0,.26]},dC=new Set(["kkiremit","kmoloz","ksiva","ktugla","kpervaz","kahsap"]),ue={};async function ZA(i){let t=await fetch(i);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n;for(let a in s)ue[a]=s[a].map(([o,c,l,u,h])=>{let A=new Int16Array(e,r+h,c*3),f=new Int16Array(e,r+h+c*6,c*2),d=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(A,m=>m/32767*l),u:Float32Array.from(f,m=>m/32767*u),n:Float32Array.from(d,m=>m/127)}})}var Ti=class{kit(t,e=0,n=0,s=0,r=0,a=1,o=null,c={}){let l=ue[t];if(!l)return;this.push(e,n,s,r,a);let u=this.m.elements,h=new ne().getNormalMatrix(this.m).elements,A=1+(this.r()-.5)*.1;for(let f of l){let d=fC[f.ly],m=f.ly==="cam",p=o&&o[f.ly],g=d?0:p&&p.m!=null&&!dC.has(f.ly)?p.m:Jt[f.ly],I=d?p||Ee(d[0]):p||Te(f.ly),x=f.ly==="kkiremit"?1:this.kind;if(!(m&&c.cam===0))for(let y=0;y<f.c;y++){let M=y*3,v=f.p[M],C=f.p[M+1],B=f.p[M+2],w=f.n[M],T=f.n[M+1],L=f.n[M+2],P=u[1]*v+u[5]*C+u[9]*B+u[13],O=h[0]*w+h[3]*T+h[6]*L,N=h[1]*w+h[4]*T+h[7]*L,K=h[2]*w+h[5]*T+h[8]*L,$=Math.hypot(O,N,K)||1;N/=$;let J=A*(this.ao&&N<.75?.66+.34*Rf(-.1,1.5,P):1);this.p.push(u[0]*v+u[4]*C+u[8]*B+u[12],P,u[2]*v+u[6]*C+u[10]*B+u[14]),this.n.push(O/$,N,K/$),this.c.push(I[0]*J,I[1]*J,I[2]*J),this.a.push(d?d[1]:0,d&&d[2]?C*d[2]:0,d&&d[2]?2:x),this.uv.push(f.u[y*2],f.u[y*2+1],g),P>this.top&&(this.top=P)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=Sn(t),this.m=new de,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=Sn(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let n=this.mat;return this.mat=typeof t=="string"?Jt[t]:t,e(),this.mat=n,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,n=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new de().compose(pi(t,e,n),new ze().setFromEuler(new ji(a,s,o,"YXZ")),Array.isArray(r)?pi(...r):pi(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,n){return pi(t,e,n).applyMatrix4(this.m)}j(t,e){if(t=Ee(t),!e)return t;let n=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*n*(1+s),t[1]*n,t[2]*n*(1-s)];return r.m=t.m,r}tri(t,e,n,s,r,a,o,c){let l=[t,e,n].map(f=>pi(f[0],f[1],f[2]).applyMatrix4(this.m)),u;if(r){let f=new ne().getNormalMatrix(this.m);u=[r,a,o].map(d=>pi(d[0],d[1],d[2]).applyMatrix3(f).normalize())}else{let f=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(f.lengthSq()<1e-12)return;f.normalize(),u=[f,f,f]}let h=this.mat??s.m??s[0].m??0,A=ro[h];if(this.UV)for(let f of this.UV)this.uv.push(f[0],f[1],h);else if(this.cy){let[f,d,m,p,g]=this.cy,I=this.sc(),x=[t,e,n].map(v=>Math.atan2(v[0]-f,v[2]-d)),y=Math.atan2(x.reduce((v,C)=>v+Math.sin(C),0),x.reduce((v,C)=>v+Math.cos(C),0)),M=Math.max(1,Math.round(6.2832*m*I/(g?g*I:A)));[t,e,n].forEach((v,C)=>{let B=x[C]-y;B=Math.atan2(Math.sin(B),Math.cos(B)),Math.hypot(v[0]-f,v[2]-d)<1e-4&&(B=0);let w=(y+B)/6.2832*M;Math.abs(u[C].y)>.9&&!g?this.uv.push(l[C].x/A,l[C].z/A,h):this.uv.push(w+this.o[0],g?(v[1]-p)/g:(v[1]-p)*I/A+this.o[1],h)})}else{let f=u[0],d,m;if(this.gr&&XA.has(h)){let g=this.m.elements,I=this.gr,x=pi(g[0]*I[0]+g[4]*I[1]+g[8]*I[2],g[1]*I[0]+g[5]*I[1]+g[9]*I[2],g[2]*I[0]+g[6]*I[1]+g[10]*I[2]).normalize();m=x.addScaledVector(f,-x.dot(f)),m.length()>.3?(m.normalize(),d=m.clone().cross(f)):d=null}d||(Math.abs(f.y)>.97?(d=pi(1,0,0),m=pi(0,0,-1)):(d=pi(f.z,0,-f.x).normalize(),m=f.clone().cross(d)));let p=this.bd&&jc.has(h)&&Math.abs(f.y)<.6;for(let g of l)p?this.uv.push(g.dot(d)/this.bd[1],(g.y-this.bd[0])/this.bd[1],h):this.uv.push(g.dot(d)/A+this.o[0],g.dot(m)/A+this.o[1],h)}for(let f=0;f<3;f++){let d=l[f],m=d.y,p=this.ao&&u[f].y<.75?.6+.4*Rf(-.1,1.5,m):1,g=Array.isArray(s[0])?s[f]:s;this.p.push(d.x,d.y,d.z),this.n.push(u[f].x,u[f].y,u[f].z),this.c.push(g[0]*p,g[1]*p,g[2]*p),this.a.push(this.em,c?c[f]:0,this.kind),m>this.top&&(this.top=m)}}quad(t,e,n,s,r,a,o){r=Ee(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,n,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,n,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,n,s,r,a,o,c={}){let l=this.j(o,c.j??.05),u=this.gr,h=this.o,A=this.bd,f=this.mat??l.m;if(XA.has(f)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,n,c.ry||0,1,c.rx||0,c.rz||0),t=e=n=0),jc.has(f)){let x=this.m.elements,y=Math.hypot(x[4],x[5],x[6]);this.bd=[pi(t,e,n).applyMatrix4(this.m).y,r*y]}let d=c.tp??1,m=c.tz??d,p=s/2,g=a/2,I=[[t-p,e,n-g],[t+p,e,n-g],[t+p,e,n+g],[t-p,e,n+g],[t-p*d,e+r,n-g*m],[t+p*d,e+r,n-g*m],[t+p*d,e+r,n+g*m],[t-p*d,e+r,n+g*m]];this.quad(I[3],I[2],I[6],I[7],l),this.quad(I[1],I[0],I[4],I[5],l),this.quad(I[2],I[1],I[5],I[6],l),this.quad(I[0],I[3],I[7],I[4],l),this.quad(I[7],I[6],I[5],I[4],c.top?Ee(c.top):l),c.bot&&this.quad(I[0],I[1],I[2],I[3],l),this.gr=u,this.o=h,this.bd=A,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,n,s,r={}){let a=pi(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new de().compose(pi(...t),new ze().setFromUnitVectors(pi(0,1,0),a.normalize()),pi(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,n/2,n/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,n,o+2*c,r.d||n,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,n,s,r,a,o,c,l={}){c=Ee(c);let u=this.cy,h=this.o,A=this.mat??c.m;this.cy=[t,n,Math.max(.05,(s+r)/2),e,jc.has(A)?a:0],XA.has(A)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let f=l.smooth,d=l.rot||0,m=(s-r)/(a||1),p=(g,I,x)=>{let y=g/o*6.2832+d;return[t+Math.sin(y)*I,x,n+Math.cos(y)*I]};for(let g=0;g<o;g++){let I=l.j?this.j(c,l.j):c,x=p(g,s,e),y=p(g+1,s,e),M=p(g+1,r,e+a),v=p(g,r,e+a);if(f){let C=g/o*6.2832+d,B=(g+1)/o*6.2832+d,w=[Math.sin(C),m,Math.cos(C)],T=[Math.sin(B),m,Math.cos(B)];this.tri(x,y,M,I,w,T,T),r&&this.tri(x,M,v,I,w,T,w)}else this.tri(x,y,M,I),r&&this.tri(x,M,v,I);l.cap&&r&&this.tri(p(g,r,e+a),p(g+1,r,e+a),[t,e+a,n],l.top?Ee(l.top):c),l.bot&&this.tri(p(g+1,s,e),p(g,s,e),[t,e,n],c)}this.cy=u,this.o=h}ball(t,e,n,s,r,a={}){let o=uC(a.d??1),c=a.rough??0,l=a.sy??1,u=this.r()*99,h=f=>1+c*(Math.sin(f[0]*3.1+u)*Math.cos(f[1]*2.7+u*1.3)+Math.sin(f[2]*3.7-u));r=Ee(r);let A=a.c2?Ee(a.c2):null;for(let f=0;f<o.length;f+=3){let d=[0,1,2].map(p=>{let g=o[f+p],I=s*h(g);return[t+g[0]*I,e+g[1]*I*l,n+g[2]*I]}),m=A?[0,1,2].map(p=>Ae(r,A,(o[f+p][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(d[0],d[1],d[2],m,o[f],o[f+1],o[f+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(d[0],d[1],d[2],m,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,n,s,r,a,o,c,l=.85,u=0){let h=this.mat,A=this.kind;this.mat=Jt.yaprak,this.kind=5;for(let f=0;f<o;f++){let d=1-1.75*(f+.5)/o,m=f*2.39996+this.q()*.5,p=Math.sqrt(Math.max(0,1-d*d)),g=[Math.sin(m)*p,d,Math.cos(m)*p],I=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,n+g[2]*s*1.02],x=this.q()*6.283,y=pi(Math.cos(x),.25,Math.sin(x)).cross(pi(...g)).normalize(),M=pi(...g).cross(y),v=.55+this.q()*.5,C=c*(.7+this.q()*.6),B=Ae(r,a,Math.min(1,(d+1)/2+.12)),w=tl(B,.78),T=[I[0]+(y.x+g[0]*v)*C,I[1]+(y.y+g[1]*v)*C-C*.1,I[2]+(y.z+g[2]*v)*C],L=[I[0]+M.x*C*.5,I[1]+M.y*C*.5,I[2]+M.z*C*.5],P=[I[0]-M.x*C*.5,I[1]-M.y*C*.5,I[2]-M.z*C*.5],O=[u,u,u];this.tri(P,L,T,[w,w,B],g,g,g,O),this.tri(L,P,T,[w,w,B],g,g,g,O)}this.mat=h,this.kind=A}lathe(t,e,n,s,r,a,o={}){a=Ee(a);let c=this.mat??a.m??0,l=this.sc()/ro[c],u=Math.max(...s.map(m=>m[0])),h=Math.max(1,Math.round(6.2832*u*l)),A=0,f=s.map((m,p)=>A+=p?Math.hypot(m[0]-s[p-1][0],m[1]-s[p-1][1])*l:0),d=this.UV;for(let m=0;m<s.length-1;m++){let[p,g]=s[m],[I,x]=s[m+1],y=C=>{let B=s[Math.max(0,C-1)],w=s[Math.min(s.length-1,C+1)],T=Math.hypot(w[0]-B[0],w[1]-B[1])||1;return[(w[1]-B[1])/T,-(w[0]-B[0])/T]},M=y(m),v=y(m+1);for(let C=0;C<r;C++){let B=C/r*6.2832,w=(C+1)/r*6.2832,T=(J,rt,G)=>[t+Math.sin(J)*rt,e+G,n+Math.cos(J)*rt],L=(J,rt)=>[Math.sin(J)*rt[0],rt[1],Math.cos(J)*rt[0]],P=o.rib&&C%2?tl(a,.93):a,O=C/r*h,N=(C+1)/r*h,K=f[m],$=f[m+1];this.UV=[[O,K],[N,K],[N,$]],p&&this.tri(T(B,p,g),T(w,p,g),T(w,I,x),P,L(B,M),L(w,M),L(w,v)),this.UV=[[O,K],[N,$],[O,$]],I&&this.tri(T(B,p,g),T(w,I,x),T(B,I,x),P,L(B,M),L(w,v),L(B,v))}}this.UV=d}slope(t,e,n,s,r,a,o,c={}){if(this.skel){let L=(N,K,$)=>[N[0]+(K[0]-N[0])*$,N[1]+(K[1]-N[1])*$,N[2]+(K[2]-N[2])*$],P=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),O=Math.max(2,Math.round(P/.72));for(let N=0;N<=O;N++)this.beam(L(t,e,N/O),L(s,n,N/O),.13,"#8c6844");for(let N of[.04,.5])this.beam(L(t,s,N),L(e,n,N),.12,"#7a5a3c");return}o=Ee(o);let l=(L,P,O)=>[L[0]+(P[0]-L[0])*O,L[1]+(P[1]-L[1])*O,L[2]+(P[2]-L[2])*O],u=c.sag||0,h=pi(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(pi(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),A=(L,P)=>[L[0]+h.x*P,L[1]+h.y*P,L[2]+h.z*P],f=this.mat??o.m??0,d=f===Jt.saz,m=this.sc(),p=ro[f]/m,g=(c.th||(d?.17:.075))/Math.sqrt(m),I=(L,P)=>{let O=l(l(t,e,L),l(s,n,L),P);return A(O,-u*Math.sin(P*Math.PI))},x=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),y=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),M=Math.max(2,Math.round(x/(p*.25))),v=Math.max(1,Math.round(y/1.1)),C=this.kind,B=Math.floor(this.q()*4)*.25,w=this.q()*5,T=d?.05:.014;this.kind=c.kind??(d?3:1);for(let L=0;L<M;L++){let P=L/M,O=Math.min(1,(L+1.06)/M),N=Array.from({length:v+1},()=>(this.q()-.5)*2*T/x),K=B+L*.25;for(let $=0;$<v;$++){let J=$/v,rt=($+1)/v,G=A(I(J,Math.max(0,P+N[$])),g),j=A(I(rt,Math.max(0,P+N[$+1])),g),ct=A(I(rt,O),.005),dt=A(I(J,O),.005),Tt=w+J*y/p,tt=w+rt*y/p;this.quad(G,j,ct,dt,o,0,[[Tt,K],[tt,K],[tt,K+.265],[Tt,K+.265]]);let xt=A(G,-g-.05),st=A(j,-g-.05);this.quad(xt,st,j,G,tl(o,d?.62:.5),0,[[Tt,K-.05],[tt,K-.05],[tt,K+.02],[Tt,K+.02]])}}if(c.ice!==0&&y>1.2){let L=Math.round(y/.42);this.kind=6,this.with(Jt.duz,()=>{for(let P=0;P<L;P++){if(this.q()<.4)continue;let O=(P+this.q())/L,N=A(I(Math.min(.98,O),0),g*.3),K=(.22+this.q()*.5)/m,$=.055/m,J=Ee("#cfe6f2"),rt=[0,2.1,4.2].map(j=>[N[0]+Math.cos(j)*$,N[1]-.02,N[2]+Math.sin(j)*$]),G=[N[0],N[1]-K,N[2]];for(let j=0;j<3;j++)this.tri(rt[j],rt[(j+1)%3],G,J)}})}this.kind=C,this.with(Jt.ahsap,()=>this.quad(A(s,-.04),A(n,-.04),A(e,-.04),A(t,-.04),"#3a2a1c")),this.kind=C}gable(t,e,n,s,r,a,o,c={}){let l=c.e??.35,u=s/2+(c.ex??l),h=r/2+l,A=e-a*l/(r/2),f=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),d=e+a,m=c.tw||.42,p=c.lift||0;this.push(t,0,n),this.slope([-u,A,h],[u,A,h],[u,d,0],[-u,d,0],f,m,o,c),this.slope([u,A,-h],[-u,A,-h],[-u,d,0],[u,d,0],f,m,o,c);let g=Ee(c.trim||"#5b3a1e");jc.has(g.m)&&(g=Ee("#8a6544"));for(let I of[-1,1])for(let x of[-1,1])this.beam([I*(u+.03),A-.06,x*(h+.03)],[I*(u+.03),d+.08,0],.16,g,{d:.2});if(this.beam([-u-.08,d+.1,0],[u+.08,d+.1,0],.24,g),c.bat){let I=Math.max(2,Math.round(s/2));for(let x=1;x<I;x++)for(let y of[-1,1])this.beam([-s/2+x*s/I,A+.12,y*(h+.02)],[-s/2+x*s/I,d+.13,0],.13,g,{d:.16})}if(Ee(o).m===Jt.saz&&c.pole!==0){let I=Math.max(2,Math.round(s/1.3));for(let x=0;x<I;x++){let y=-s/2+(x+.5)*s/I;for(let M of[-1,1])this.beam([y-.1*M,d+.42,-.26*M],[y+.1*M,d-a*.34,M*h*.36+.1*M],.09,g,{n:5})}}this.pop()}vault(t,e,n,s,r,a,o,c){o=Ee(o),this.push(t,e,n);let l=9,u=(m,p=0)=>{let g=Math.PI*(1-m/l);return[Math.cos(g)*(r/2+p),Math.pow(Math.sin(g),.8)*(a+p)]},h=s/2+.35,A=ro[o.m??0]/this.sc(),f=Math.max(1,Math.round(s/1.1));if(!this.skel){let m=this.kind;this.kind=3;let p=0;for(let g=0;g<l;g++){let[I,x]=u(g),[y,M]=u(g+1),v=Math.hypot(y-I,M-x)/A;for(let C=0;C<f;C++){let B=-h+C/f*2*h,w=-h+(C+1)/f*2*h;g<l/2?this.quad([B,x,I],[B,M,y],[w,M,y],[w,x,I].slice(),o,0,[[B/A,p],[B/A,p+v],[w/A,p+v],[w/A,p]]):this.quad([B,x,I],[B,M,y],[w,M,y],[w,x,I],o,0,[[B/A,p+v],[B/A,p],[w/A,p],[w/A,p+v]])}p+=v}this.kind=m}let d=Math.max(2,Math.round(s/1.5));for(let m=0;m<=d;m++){let p=-h+m/d*2*h;for(let g=0;g<l;g++){let I=u(g,.06),x=u(g+1,.06);this.beam([p,I[1],I[0]],[p,x[1],x[0]],m%d?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let m of[2.5,6.5]){let p=u(m,.07);this.beam([-h,p[1],p[0]],[h,p[1],p[0]],.1,c)}this.pop()}vfill(t,e,n,s,r,a,o){a=Ee(a);let l=u=>{let h=Math.PI*(1-u/9);return[t,e+Math.pow(Math.sin(h),.8)*r,n+Math.cos(h)*s/2]};for(let u=0;u<9;u++){let h=l(u),A=l(u+1);this.tri([t,e,n],A,h,a),this.tri([t,e,n],h,A,a)}}gfill(t,e,n,s,r,a,o){let c=[t,e,n-s/2],l=[t,e,n+s/2],u=[t,e+r,n];o>0?this.tri(l,c,u,Ee(a)):this.tri(c,l,u,Ee(a))}croof(t,e,n,s,r,a,o,c={}){if(o=Ee(o),this.skel){r*=o.m===Jt.saz?1.05:1.45;let M=c.n||10,v=c.rot||0,C=Math.max(.05,c.r1||0),B=(w,T)=>[t+Math.sin(w)*(s+(C-s)*T),e+r*T,n+Math.cos(w)*(s+(C-s)*T)];for(let w=0;w<M;w++){let T=w/M*6.2832+v,L=(w+1)/M*6.2832+v;this.beam(B(T,0),B(T,1),.13,"#8c6844");for(let P of[0,.5])this.beam(B(T,P),B(L,P),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,u=l===Jt.saz,h=this.sc(),A=ro[l]/h;r*=u?1.05:1.45;let f=c.r1||0,d=Math.max(2,Math.round(Math.hypot(s-f,r)/(A*.25))),m=this.kind,p=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,I=u?.16:.07,x=u?.05:.01;this.kind=u?3:1;let y=M=>f+(s-f)*(c.bell?Math.pow(1-M,u?1.25:1.12):1-M);for(let M=0;M<d;M++){let v=M/d,C=Math.min(1,(M+1.05)/d),B=y(v)+I,w=y(C),T=Math.max(1,Math.round(6.2832*(B+w)/2/A*2)/2),L=Array.from({length:p},()=>(this.q()-.5)*2*x),P=M%4*.25,O=this.q();for(let N=0;N<p;N++){let K=N/p*6.2832+g,$=(N+1)/p*6.2832+g,J=(tt,xt,st)=>[t+Math.sin(tt)*xt,st,n+Math.cos(tt)*xt],rt=L[N],G=L[(N+1)%p],j=J(K,B+rt,e+r*v+I*.5),ct=J($,B+G,e+r*v+I*.5),dt=O+N/p*T,Tt=O+(N+1)/p*T;this.quad(j,ct,J($,w,e+r*C+.01),J(K,w,e+r*C+.01),o,0,[[dt,P],[Tt,P],[Tt,P+.262],[dt,P+.262]]),this.quad(J(K,B-.1,e+r*v-.07),J($,B-.1,e+r*v-.07),ct,j,tl(o,u?.62:.5),0,[[dt,P-.05],[Tt,P-.05],[Tt,P+.02],[dt,P+.02]])}}this.kind=m}done(){let t=new _i;return t.setAttribute("position",new ti(this.p,3)),t.setAttribute("normal",new ti(this.n,3)),t.setAttribute("color",new ti(this.c,3)),t.setAttribute("fx",new ti(this.a,3)),t.setAttribute("uvm",new ti(this.uv,3)),t.computeBoundingSphere(),t}};var jA=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var $A=[[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.942,1.02,.528,.042],[.948,1.108,.248,.052],[.971,1.31,.556,.164],[.971,1.153,.63,.121],[.971,2.187,.449,.318],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.971,1.067,.51,.07],[.971,1.014,.422,.066],[.649,.912,.5,.044],[.83,1.091,.301,.081],[.676,.96,.459,.048]];var el=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var pr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},ty=new Uint8Array([0]),Xi=[171,75,84,88,32,50,48,187,13,10,26,10];function Ff(i){return new TextDecoder().decode(i)}function Lf(i){let t=new Uint8Array(i.buffer,i.byteOffset,Xi.length);if(t[0]!==Xi[0]||t[1]!==Xi[1]||t[2]!==Xi[2]||t[3]!==Xi[3]||t[4]!==Xi[4]||t[5]!==Xi[5]||t[6]!==Xi[6]||t[7]!==Xi[7]||t[8]!==Xi[8]||t[9]!==Xi[9]||t[10]!==Xi[10]||t[11]!==Xi[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new pr(i,Xi.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),c=s._nextUint32(),l=s._nextUint64(),u=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,A=new pr(i,Xi.length+n,h,!0);for(let ct=0,dt=Math.max(e.levelCount,1);ct<dt;ct++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+A._nextUint64(),A._nextUint64()),uncompressedByteLength:A._nextUint64()});let f=new pr(i,r,a,!0);f._skip(4);let d=f._nextUint16(),m=f._nextUint16(),p=f._nextUint16(),g=f._nextUint16(),I={vendorId:d,descriptorType:m,versionNumber:p,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},x=(g/4-6)/4;for(let ct=0;ct<x;ct++){let dt={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&dt.channelType?(dt.sampleLower=f._nextInt32(),dt.sampleUpper=f._nextInt32()):(dt.sampleLower=f._nextUint32(),dt.sampleUpper=f._nextUint32()),I.samples[ct]=dt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(I);let y=new pr(i,o,c,!0);for(;y._offset<c;){let ct=y._nextUint32(),dt=y._scan(ct),Tt=Ff(dt);if(e.keyValue[Tt]=y._nextUint8Array(ct-dt.byteLength-1),Tt.match(/^ktx/i)){let tt=Ff(e.keyValue[Tt]);e.keyValue[Tt]=tt.substring(0,tt.lastIndexOf("\0"))}y._skip(ct%4?4-ct%4:0)}if(u<=0)return e;let M=new pr(i,l,u,!0),v=M._nextUint16(),C=M._nextUint16(),B=M._nextUint32(),w=M._nextUint32(),T=M._nextUint32(),L=M._nextUint32(),P=[];for(let ct=0,dt=Math.max(e.levelCount,1);ct<dt;ct++)P.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let O=l+M._offset,N=O+B,K=N+w,$=K+T,J=new Uint8Array(i.buffer,i.byteOffset+O,B),rt=new Uint8Array(i.buffer,i.byteOffset+N,w),G=new Uint8Array(i.buffer,i.byteOffset+K,T),j=new Uint8Array(i.buffer,i.byteOffset+$,L);return e.globalData={endpointCount:v,selectorCount:C,imageDescs:P,endpointsData:J,selectorsData:rt,tablesData:G,extendedData:j},e}var ao,Ye,ga,Kn,th={env:{emscripten_notify_memory_growth:i=>{ga=new Uint8Array(Ye.exports.memory.buffer),Kn=new DataView(ga.buffer)}}},Uf=class{init(){return ao||(typeof fetch<"u"?ao=fetch(`data:application/wasm;base64,${Nf}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,th)).then(this._init):ao=WebAssembly.instantiate(Buffer.from(Nf,"base64"),th).then(this._init),ao)}_init(i){Ye=i.instance,th.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!Ye)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=Ye.exports.malloc(e);if(ga.set(i,n),t===0&&(t=Number(Ye.exports.ZSTD_findDecompressedSize(n,e))),t===-1){Ye.exports.free(n);let o=[];for(let h of this.decodeStreaming([i]))o.push(h);if(o.length===1)return o[0];let c=o.reduce((h,A)=>h+A.byteLength,0),l=new Uint8Array(c),u=0;for(let h of o)l.set(h,u),u+=h.byteLength;return l}let s=Ye.exports.malloc(t),r=Ye.exports.ZSTD_decompress(s,t,n,e),a=ga.slice(s,s+r);return Ye.exports.free(n),Ye.exports.free(s),a}*decodeStreaming(i){if(!Ye)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Ye.exports.ZSTD_DStreamInSize(),e=Ye.exports.malloc(t),n=Ye.exports.ZSTD_DStreamOutSize(),s=Ye.exports.malloc(n),r=Ye.exports.ZSTD_createDCtx(),a=4,o=4,c=Ye.exports.malloc(12),l=Ye.exports.malloc(12),u=0;for(let h of i){let A=Ye.exports.malloc(h.byteLength);for(ga.set(h,A),Kn.setInt32(c,A,!0),Kn.setInt32(c+a,h.byteLength,!0),Kn.setInt32(c+a+o,0,!0);Kn.getUint32(c+a+o,!0)<Kn.getUint32(c+a,!0);){Kn.setInt32(l,s,!0),Kn.setInt32(l+a,n,!0),Kn.setInt32(l+a+o,0,!0),u=Ye.exports.ZSTD_decompressStream(r,l,c);let f=Kn.getUint32(l+a+o,!0);yield ga.slice(s,s+f)}Ye.exports.free(A)}if(Ye.exports.ZSTD_freeDCtx(r),Ye.exports.free(e),Ye.exports.free(s),Ye.exports.free(c),Ye.exports.free(l),u!==0)throw new Error("Incomplete stream, more data expected.")}},Nf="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var kf="display-p3",Pf="display-p3-linear";var ry={..._e.spaces[Ze],outputColorSpaceConfig:{drawingBufferColorSpace:Ze,toneMappingMode:"extended"}};var EC=new URL("../libs/basis/basis_transcoder.wasm",location.href).toString(),xC=new URL("../libs/basis/basis_transcoder.js",location.href).toString(),eh=new WeakMap,ih=0,nh,ds=class i extends tr{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new el,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new er(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new er(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(xC),s=e.loadAsync(EC)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,a])=>{let o=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),u=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:u},[u]),l})}),ih>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),ih++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new er(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(eh.has(t))return eh.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:a,height:o,format:c,type:l,dfdFlags:u}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new Wr(r,c,l);else{let A=r[0].mipmaps;h=e.layerCount>1?new ka(A,a,o,e.layerCount,c,l):new Bs(A,a,o,c,l)}return h.minFilter=r[0].mipmaps.length===1?Le:ai,h.magFilter=Le,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=wd(e),h.premultiplyAlpha=!!(u&1),h}async _createTexture(t,e={}){let n=Lf(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return MC(n);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,n));return eh.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),ih--}};ds.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ds.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ds.EngineFormat={RGBAFormat:Ke,RGBA_ASTC_4x4_Format:hs,RGB_BPTC_UNSIGNED_Format:ra,RGBA_BPTC_Format:Gs,RGBA_ETC2_EAC_Format:lr,RGBA_PVRTC_4BPPV1_Format:Ps,RGBA_S3TC_DXT5_Format:As,RGB_ETC1_Format:ea,RGB_ETC2_Format:cr,RGB_PVRTC_4BPPV1_Format:ta,RGBA_S3TC_DXT1_Format:ls};ds.EngineType={UnsignedByteType:oe,HalfFloatType:li,FloatType:xi};ds.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,o(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:I,height:x,hasAlpha:y,format:M,type:v,dfdFlags:C}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:I,height:x,hasAlpha:y,format:M,type:v,dfdFlags:C}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function o(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=a.UASTC;else if(m.isETC1S())g=a.ETC1S;else if(m.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let I=m.getWidth(),x=m.getHeight(),y=m.getLayers()||1,M=m.getLevels(),v=m.getFaces(),C=m.getHasAlpha(),B=m.getDFDFlags(),{transcoderFormat:w,engineFormat:T,engineType:L}=h(g,I,x,C);if(!I||!x||!M)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let P=[],O=[];for(let N=0;N<v;N++){let K=[];for(let $=0;$<M;$++){let J=[],rt,G;for(let ct=0;ct<y;ct++){let dt=m.getImageLevelInfo($,ct,N);N===0&&$===0&&ct===0&&(dt.origWidth%4!==0||dt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?(rt=dt.origWidth,G=dt.origHeight):(rt=dt.width,G=dt.height);let Tt=new Uint8Array(m.getImageTranscodedSizeInBytes($,ct,0,w)),tt=m.transcodeImage(Tt,$,ct,N,w,0,-1,-1);if(L===s.HalfFloatType&&(Tt=new Uint16Array(Tt.buffer,Tt.byteOffset,Tt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!tt)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");J.push(Tt)}let j=f(J);K.push({data:j,width:rt,height:G}),O.push(j.buffer)}P.push({mipmaps:K,width:I,height:x,format:T,type:L})}return p(),{faces:P,buffers:O,width:I,height:x,hasAlpha:C,dfdFlags:B,format:T,type:L}}let l=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],u={[a.ETC1S]:l.filter(d=>d.basisFormat.includes(a.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[a.UASTC]:l.filter(d=>d.basisFormat.includes(a.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[a.UASTC_HDR]:l.filter(d=>d.basisFormat.includes(a.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function h(d,m,p,g){let I=u[d];for(let x=0;x<I.length;x++){let y=I[x];if(y.if&&!i[y.if]||!y.basisFormat.includes(d)||g&&y.transcoderFormat.length<2||y.needsPowerOfTwo&&!(A(m)&&A(p)))continue;let M=y.transcoderFormat[g?1:0],v=y.engineFormat[g?1:0],C=y.engineType[0];return{transcoderFormat:M,engineFormat:v,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function A(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let m=0;for(let I=0;I<d.length;I++){let x=d[I];m+=x.byteLength}let p=new Uint8Array(m),g=0;for(let I=0;I<d.length;I++){let x=d[I];p.set(x,g),g+=x.byteLength}return p}};var yC=new Set([Ke,ar,$i,pn]),vC=new Set([91]),sh={109:Ke,103:$i,100:pn,97:Ke,83:$i,76:pn,91:Ke,43:Ke,37:Ke,22:$i,16:$i,15:pn,9:pn,123:ar,122:ar,152:lr,148:cr,153:ia,154:na,155:Ar,156:sa,1000066e3:hs,158:hs,157:hs,1000066004:Os,166:Os,165:Os,134:ls,133:ls,132:ks,131:ks,138:As,137:As,140:oa,139:aa,142:ca,141:hr,146:Gs,145:Gs,1000054005:Ps,1000054001:Ps,1000054004:or,1000054e3:or},gr={109:xi,103:xi,100:xi,97:li,83:li,76:li,91:cs,43:oe,37:oe,22:oe,16:oe,15:oe,9:oe,123:jr,122:$r,152:oe,148:oe,153:oe,154:oe,155:oe,156:oe,1000066e3:li,158:oe,157:oe,1000066004:li,166:oe,165:oe,134:oe,133:oe,132:oe,131:oe,138:oe,137:oe,140:oe,139:oe,142:oe,141:oe,146:oe,145:oe,1000054005:oe,1000054001:oe,1000054004:oe,1000054e3:oe};async function MC(i){let{vkFormat:t}=i;if(sh[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);gr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(nh||(nh=new Promise((a,o)=>{let c=new Uf;c.init().then(()=>a(c),o)})),e=await nh);let n=[];for(let a=0;a<i.levels.length;a++){let o=Math.max(1,i.pixelWidth>>a),c=Math.max(1,i.pixelHeight>>a),l=i.pixelDepth?Math.max(1,i.pixelDepth>>a):0,u=i.levels[a],h;if(i.supercompressionScheme===0)h=u.levelData;else if(i.supercompressionScheme===2)h=e.decode(u.levelData,u.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let A;gr[t]===xi?A=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):gr[t]===li||gr[t]===cs?A=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):gr[t]===jr||gr[t]===$r?A=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):A=h,n.push({data:A,width:o,height:c,depth:l})}let s=i.levelCount===0||n.length>1,r;if(yC.has(sh[t]))r=i.pixelDepth===0?new Mn(n[0].data,i.pixelWidth,i.pixelHeight):new Kr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?Zr:Ve,r.magFilter=Ve,r.generateMipmaps=i.levelCount===0,r.normalized=vC.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let a=[];for(let o=0;o<6;o++){let c=[];for(let l of n){let u=l.data.length/6;c.push({data:l.data.subarray(o*u,(o+1)*u),width:l.width,height:l.height})}a.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new Wr(a)}else r=new Bs(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?ai:Le,r.magFilter=Le}return r.type=gr[t],r.format=sh[t],r.colorSpace=wd(i),r.needsUpdate=!0,r}function wd(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Ze:Zs:t.colorPrimaries===10?t.transferFunction===2?kf:Pf:t.colorPrimaries===0?wi:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),wi)}var oo=null,BC=i=>{if(oo)return oo;let t=document.createElement("canvas").getContext("webgl2");if(!t)throw new Error("webgl2 yok");let e=s=>!!t.getExtension(s);oo=new ds().setTranscoderPath(i+"basis/").setWorkerLimit(2),oo.workerConfig={astcSupported:e("WEBGL_compressed_texture_astc"),astcHDRSupported:!1,etc1Supported:e("WEBGL_compressed_texture_etc1"),etc2Supported:e("WEBGL_compressed_texture_etc"),dxtSupported:e("WEBGL_compressed_texture_s3tc")&&e("WEBGL_compressed_texture_s3tc_srgb"),bptcSupported:e("EXT_texture_compression_bptc"),pvrtcSupported:e("WEBGL_compressed_texture_pvrtc")||e("WEBKIT_WEBGL_compressed_texture_pvrtc")};let n=t.getExtension("WEBGL_lose_context");return n&&n.loseContext(),oo},mr=i=>!!i&&typeof WebAssembly=="object"&&typeof Worker=="function",Yn=async(i,t,e,n=!0)=>{let s=await new Promise((r,a)=>{let o=0,c=0,l=0,u=performance.now(),h=setInterval(()=>{let A=performance.now(),f=document.hidden?0:Math.min(1.5,(A-u)/1e3);u=A,o+=f,c+=f,(c>(l<1?18:30)||l<1&&o>25&&o/Math.max(l,.01)>60)&&(clearInterval(h),a(new Error("s\xFCre doldu: "+t)))},1e3);BC(i).load(i+t+".ktx2?v="+e,A=>{clearInterval(h),r(A)},A=>{c=0,A.total>0?l=Math.min(1,A.loaded/A.total):l=Math.max(l,.5)},A=>{clearInterval(h),a(A)})});return s.wrapS=s.wrapT=rn,s.magFilter=Le,s.minFilter=ai,s.anisotropy=globalThis.ANI||4,s.colorSpace=n?Ze:wi,s.needsUpdate=!0,s};var co={},Ir={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Cr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},lo={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Cr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Cr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Cr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Cr.kart=[["kar0","kar1"],["#ffffff"]];function nl(i,t,e,n,s,r,a){let o=[],c=(l,u,h,A,f)=>{for(let d=0;d<u;d++){let m=d*2.4+r()*1.2,p=h*s*Math.sqrt((d+.15)/u),g=t+Math.cos(m)*p,I=n+Math.sin(m)*p,x=s*A*(1-.5*d/u)*(.85+r()*.3);o.push([l,g,(a?a(g,I):e)-x*f,I,x,1,1])}};return i==="kayalar"?c("kaya3",5,.42,.42,.12):i==="kutukler"?c("kutuk",3,.16,1,0):i==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):i==="buz"||i==="cukur"?c("buzk",4,.36,.5,.16):c("kart",i==="yigin"?1:2,.3,1.15,0),o}var il=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],oh={};function sl(i,t){let e=i+(t?"c":"");if(oh[e])return oh[e];let n=co[il[i][0]].clone();return n.scale(il[i][1],il[i][1],il[i][1]),t&&n.attributes.kat.array.fill(15),oh[e]=n}var Ao={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Td=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,Rd=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Dd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",ch=i=>{let t=new di({color:"#fff",side:Se,alphaTest:.5,alphaToCoverage:!0,blending:Ls,blendEquation:cn,blendSrc:Pn,blendDst:Ns,blendSrcAlpha:Ns,blendDstAlpha:Pn});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ir,i?{uS:i}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Td).replace("#include <begin_vertex>",Rd).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Dd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},lh=ch(),Ah=ch({value:1}),hh=ch({value:0}),_r=new as({depthPacking:la,side:Se});_r.onBeforeCompile=i=>{Object.assign(i.uniforms,Ir),i.vertexShader=i.vertexShader.replace("#include <common>",Td).replace("#include <begin_vertex>",Rd),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Dd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};_r.customProgramCacheKey=()=>"dogad";var Qd=(i,t=0)=>new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>t<2?setTimeout(()=>Qd(i,t+1).then(e,n),900*(t+1)):n(new Error("doku y\xFCklenemedi: "+i)),s.src=i}),bC=null;function Fd(i,t,e,n=1){return bC||=(async()=>{Ir.uT=e.time,Ir.uS=e.snow,Ir.uN=e.night;let[s,r]=await Promise.all([(mr(n)?Yn(i,"doga",t):Promise.reject()).catch(h=>(h&&console.warn("HD a\u011Fa\xE7 dokusu a\xE7\u0131lamad\u0131",h),null)),fetch(i+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);if(s)Ir.tD.value=s;else{let h=await Qd(i+"doga.webp?v="+t),A=n?512:256,f=document.createElement("canvas"),d=f.getContext("2d",{willReadFrequently:!0}),m=h.naturalWidth/8,p=new Uint8Array(A*A*4*16);f.width=f.height=A;for(let I=0;I<16;I++){let x=Math.floor(I/4)*m,y=I%4*m;d.drawImage(h,y+4*m,x,m,m,0,0,A,A);let M=d.getImageData(0,0,A,A).data;d.drawImage(h,y,x,m,m,0,0,A,A);let v=d.getImageData(0,0,A,A).data;for(let C=0;C<A*A*4;C+=4)v[C+3]=M[C];p.set(v,I*A*A*4)}let g=new vn(p,A,A,16);g.format=Ke,g.colorSpace=Ze,g.wrapS=g.wrapT=rn,g.minFilter=ai,g.magFilter=Le,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,Ir.tD.value=g}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),u=4+c;for(let h in l){let[A,f]=l[h],d=new Float32Array(A*3),m=new Float32Array(A*3),p=new Float32Array(A),g=new Float32Array(A),I=new Float32Array(A*2);for(let M=0;M<A;M++,u+=16){for(let v=0;v<3;v++)d[M*3+v]=o.getInt16(u+v*2,!0)/16e3,m[M*3+v]=o.getInt8(u+8+v)/127;g[M]=o.getInt16(u+6,!0),p[M]=a[u+11]/255,I[M*2]=o.getInt16(u+12,!0)/2700,I[M*2+1]=o.getInt16(u+14,!0)/2700}let x=new Uint16Array(f);for(let M=0;M<f;M++,u+=2)x[M]=o.getUint16(u,!0);f*2%4&&(u+=2);let y=new _i;y.setAttribute("position",new we(d,3)),y.setAttribute("normal",new we(m,3)),y.setAttribute("uv",new we(I,2)),y.setAttribute("kat",new we(g,1)),y.setAttribute("ao",new we(p,1)),y.setIndex(new we(x,1)),co[h]=y}for(let[h,A]of[["buz0","kaya1"],["buz1","sivri1"]])(co[h]=co[A].clone()).attributes.kat.array.fill(14)})()}function Er(i,t,e=!0,n=lh){let s={},r=[],a=new de,o=new ze,c=new Y(0,1,0),l=new St;for(let u of i){let h=Cr[u[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([u,h[1][Math.floor(t()*h[1].length)]])}for(let u in s){let h=new Li(co[u],n,s[u].length);s[u].forEach(([A,f],d)=>{let m=A[4],p=.92+t()*.18;h.setMatrixAt(d,a.compose(new Y(A[1],A[2],A[3]),o.setFromAxisAngle(c,t()*6.283),new Y(m*p,m,m*p))),h.setColorAt(d,l.set(f).multiplyScalar((A[6]??1)*1.15))}),h.customDepthMaterial=_r,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}var rl={},Ld={},Ud="",kd="",Pd=(i,t)=>{Ud=i,kd=t},uh=class{constructor(t,e){Object.assign(this,structuredClone(t.meta)),this.G=e,this.subs=(t.meta.subs||[]).map((n,s)=>({g:{done:()=>Nd(e[s+1])},p:new Y(...n.p),ax:n.ax,sp:n.sp,m:new de().fromArray(n.m)})),this.oak||delete this.oak}done(){return Nd(this.G[0])}},Nd=i=>{let t=new _i;for(let e in i.a)t.setAttribute(e,new we(i.a[e][0],i.a[e][1],i.a[e][2]));return t.setIndex(new we(i.i,1)),t.boundingSphere=i.bs.clone(),i.m>i.a0&&(t.userData.lod=[i.a0,i.m-i.a0]),t.setDrawRange(0,i.a0),t},al=(i,t)=>i.traverse(e=>{let n=e.geometry&&e.geometry.userData.lod;n&&(t?e.geometry.setDrawRange(n[0],n[1]):e.geometry.setDrawRange(0,n[0]))});function SC(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new Uint8Array(i),r=e.P.map(a=>{let o=a.v,c=w=>{let T=[];for(let L=0;L<w;L++){let P=new Int16Array(o),O=0;for(let N=0;N<o;N++)P[N]=O=O+s[n+N]+(s[n+o+N]<<8)<<16>>16;n+=2*o,T.push(P)}return T},l=w=>{let T=[];for(let L=0;L<w;L++){let P=new Uint8Array(o),O=0;for(let N=0;N<o;N++)P[N]=O=O+s[n+N]&255;n+=o,T.push(P)}return T},u=c(3),h=l(3),A=l(3),f=s.subarray(n,n+=o),d=l(3),m=c(2),p=a.i,g=o>65535?new Uint32Array(p):new Uint16Array(p);for(let w=0,T=-1;w<p;w++){let L=s[n+w]|s[n+p+w]<<8|s[n+2*p+w]<<16,P=T+1-(L>8388607?L-16777216:L);g[w]=P,P>T&&(T=P)}n+=3*p;let I=new Float32Array(o*3),x=new Int8Array(o*4),y=new Float32Array(o*3),M=new Float32Array(o*3),v=new Float32Array(o*3);for(let w=0;w<o;w++){for(let T=0;T<3;T++){let L=w*3+T;I[L]=u[T][w]*a.s,x[w*4+T]=h[T][w];let P=A[T][w]/255;y[L]=P*P*1.6,M[L]=T<2?d[T][w]/100:d[T][w]}v[w*3]=m[0][w]*a.us,v[w*3+1]=m[1][w]*a.us,v[w*3+2]=f[w]}let C={a:{position:[I,3],normal:[x,4,!0],color:[y,3],fx:[M,3],uvm:[v,3]},i:g,a0:a.a??p,m:p},B=new _i;return B.setAttribute("position",new we(I,3)),B.computeBoundingSphere(),C.bs=B.boundingSphere,C});return{h:e,G:r}}var fh=0,Od=i=>{fh++;try{return i()}finally{fh--}},ma=i=>{if(globalThis.HAM||fh)return null;let t=rl[i];return t?new uh(t.h,t.G):null},dh=i=>!!rl[i],ol=i=>Promise.all([...new Set(i)].map(t=>rl[t]||(Ld[t]||=(async()=>{try{let e=await fetch(Ud+"y/"+t+".y?v="+kd);if(!e.ok)throw new Error(e.status);let n=await e.arrayBuffer();new Uint8Array(n,0,2)[0]===31&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),rl[t]=SC(n)}catch(e){console.warn("yap\u0131 gelmedi",t,e.message||e),setTimeout(()=>delete Ld[t],15e3)}})())));Ri("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");Ri("tas","#949b9f","#7b8287","#949a8e","#7a8073");Ri("arduvaz","#5a6a80","#6d747b");Ri("padavra","#7d6246","#b9714f","#a9684a","#c07a57");Ri("saz","#b0955f","#9c8656","#a78c55");Ri("kumtasi","#e0c49c","#dbbd92","#bf7a60");Ri("siva","#ddd3b6","#d9cdae");Ri("turkuaz","#3f9f9d");Ri("toprakis","#c98467");Ri("saz","#c2a158","#c4a55c");Ri("arduvaz","#3b8a8c");Ri("siva","#c98a6c");Ri("kumtasi","#a2614a");Ri("kaya","#ab6a50","#9c644c","#94604a","#93604a");Ri("altin","#d6a748","#b97f4e");Ri("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");Ri("kabuk","#6e5539");var wn=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],It=Math.PI;var ln=i=>i<1?0:i<4?1:i<8?2:i<13?3:i<18?4:5,gn=(i,t)=>t<2?i.low:t<3?i.low2:i.roof,Xt=(i,t,e=1)=>{let n=[...Ee(i)].map(s=>s*e);return n.m=t==null?Ee(i).m:Jt[t],n};var H={arch(i,t,e,n,s,r,a,o,c={}){i.push(t,e,n,a);let l=8,u=r-s/2,h=[];for(let f=0;f<=l;f++){let d=It-f/l*It;h.push([Math.cos(d)*s/2,u+Math.sin(d)*s/2*(c.pt||1),0])}let A=i.em;i.em=c.em||0,o=Ee(o),i.quad([-s/2,0,0],[s/2,0,0],[s/2,u,0],[-s/2,u,0],o);for(let f=0;f<l;f++)i.tri([0,u,0],h[f+1],h[f],o);if(i.em=A,c.fr){let f=Ee(c.fr),d=c.fw||.1;for(let m=0;m<l;m++)i.beam([h[m][0]*1.08,u+(h[m][1]-u)*1.08,0],[h[m+1][0]*1.08,u+(h[m+1][1]-u)*1.08,0],d,f);for(let m of[-1,1])i.beam([m*s*.54,0,0],[m*s*.54,u,0],d,f)}i.pop()},win(i,t,e,n,s,r,a,o=.5,c=.62){if(e===1&&ue.sPen)return i.kit("sPen",n,s+.02,r,a,[o*.98,c*1.02,.85],{siva:Xt(t.wall,"siva",1.12)});if(e===2&&ue.Window_Wide_Round1){let u=o/1.2,h=c/1.45;return i.kit("Window_Wide_Round1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[u,h,.6])}if(e===0&&ue.Window_Wide_Flat1){let u=o/1.25,h=c/1.4;return i.kit("Window_Wide_Flat1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[u,h,.5])}if(e===1)return H.arch(i,n,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){H.arch(i,n,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),i.push(n,s,r+0,a),i.em=1.5;let u="#3fae52",h=o*.22;i.beam([0,.08,.03],[0,c*1.05,.03],.045,u),i.beam([0,c*.8,.03],[h,c*.55,.03],.04,u),i.beam([0,c*.55,.03],[-h,c*.3,.03],.04,u),i.beam([0,c*.55,.03],[-h,c*.8,.03],.04,u),i.beam([0,c*.3,.03],[h,c*.12,.03],.04,u),i.em=0,i.pop();return}i.push(n,s,r,a),i.em=1,i.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),i.em=0;let l=e===2?t.trim:t.dark;for(let u of[-1,1])i.box(u*o/2,-.04,.03,.08,c+.08,.1,l);i.box(0,-.08,.04,o+.2,.09,.16,l),i.box(0,c,.04,o+.2,.09,.14,l),i.box(0,0,.03,.05,c,.05,l),i.beam([0,.05,.04],[0,c-.05,.04],.04,l),i.pop()},door(i,t,e,n,s,r,a,o=.9,c=1.35){if(e===1&&ue.sKapi){let l=o/1.2;return i.kit("sKapi",n,s,r-.06,a,[l*.92,c*1.05/2.1,.62],{siva:Xt(t.wall,"siva",1.1),ahsap:Xt("#6b4426","ahsap")})}if(e!==1&&ue.Door_1_Round){let l=o/1.12,u=c/2.25;i.push(n,s,r,a),i.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,u,.6]),i.kit("Door_1_Round",-.51*l,0,.04,0,[l,u,.6]),i.pop();return}if(e===1){H.arch(i,n,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}i.push(n,s,r,a);for(let l=0;l<4;l++)i.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])i.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);i.box(0,c,.06,o+.42,.17,.2,t.dark),i.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),i.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),i.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),i.pop()},steps(i,t,e,n,s,r){for(let a=0;a<s;a++)i.box(t,0,e+(s-a)*.28-.14,n,.16*(a+1),.3,r,{j:.08})},banner(i,t,e,n,s=3.2,r=1,a=0){i.beam([e,a,n],[e,a+s,n],.11,t.dark,{n:5}),i.ball(e,a+s+.06,n,.1,t.trim,{d:0}),i.beam([e-.42*r,a+s-.15,n+.02],[e+.42*r,a+s-.15,n+.02],.07,t.dark),H.cloth(i,e,a+s-.18,n+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(i,t,e,n,s,r,a,o){let l=i.kind;i.kind=0;for(let u=0;u<5;u++){let h=u/5,A=(u+1)/5,f=h*.5,d=A*.5,m=s/2,p=e-h*r,g=e-A*r,I=(y,M,v,C,B=g,w=g)=>{i.quad([t+y,B,n+C],[t+M,w,n+C],[t+M,p,n+C],[t+y,p,n+C],v,[d,d,f,f]),i.quad([t+M,w,n-C-.01],[t+y,B,n-C-.01],[t+y,p,n-C-.01],[t+M,p,n-C-.01],v,[d,d,f,f])},x=u===4;I(-m,0,a,.01,x?g+r*.12:g,x?g-r*.1:g),I(0,m,a,.01,x?g-r*.1:g,x?g+r*.12:g),o&&(I(-m,-m+s*.12,o,.02,x?g+r*.12:g,x?g+r*.07:g),I(m-s*.12,m,o,.02,x?g+r*.07:g,x?g+r*.12:g),(u===1||u===2)&&I(-s*.16,s*.16,o,.02))}i.kind=l},flag(i,t,e,n,s,r,a,o=0){i.push(t,e,n,o);let c=4;for(let l=0;l<c;l++){let u=l/c,h=(l+1)/c,A=m=>r/2*(1-m*.85),f=u*.6,d=h*.6;for(let m of[1,-1]){let p=[u*s,-A(u),m*.008],g=[h*s,-A(h),m*.008],I=[h*s,A(h),m*.008],x=[u*s,A(u),m*.008];m>0?i.quad(p,g,I,x,a,[f,d,d,f]):i.quad(g,p,x,I,a,[d,f,f,d])}}i.pop()},barrel(i,t,e,n=1,s=0){if(ue.fici)return i.kit("fici",t,s,e,i.r()*6,n,{ahsap:Xt("#8a5a30","ahsap")});i.lathe(t,s,e,[[.26*n,0],[.32*n,.2*n],[.33*n,.4*n],[.27*n,.68*n],[0,.68*n]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])i.cyl(t,s+r*n,e,.335*n,.335*n,.06*n,9,"#4b4d52")},crate(i,t,e,n=.7,s=0,r=0,a="#a5753f"){if(ue.kasa)return i.kit("kasa",t,r,e,s,n,{ahsap:Xt(a,"ahsap"),duz:Xt("#3a2413")});i.push(t,r,e,s),i.box(0,0,0,n,n,n,a,{j:.1});let o=n/2,c=Ae(a,"#3a2413",.45);for(let l of[-1,1]){for(let u of[-1,1])i.box(l*o,0,u*o,.09,n+.02,.09,c);i.box(0,n-.06,l*o,n,.09,.08,c),i.box(0,0,l*o,n,.09,.08,c),i.box(l*o,n-.06,0,.08,.09,n,c)}i.pop()},sack(i,t,e,n=.4,s=0,r="#cdb07c"){if(ue.cuval)return i.kit("cuval",t,s,e,i.r()*6,n*1.45,{kumas:Xt(r,"kumas",1.05),ahsap:Xt("#6d4c2a")});i.ball(t,s+n*.62,e,n*.72,r,{sy:1,d:1,rough:.1,j:.05}),i.cyl(t,s+n*1.18,e,n*.16,n*.3,n*.25,5,Ae(r,"#5a4020",.3))},logs(i,t,e,n,s=2.2,r=0,a=.2,o="#8a5c34"){if(ue.tomruk){i.push(t,0,e,r);let h=a,A=n,f=0;for(;A>0;){for(let d=0;d<A;d++){let m=(d-(A-1)/2)*a*2.02,p=(i.r()-.5)*.25;i.push(m,h,p,0,1,0,i.r()*6),i.kit("tomruk",0,0,0,0,[a,a,s],{kabuk:Xt(Ae(o,"#5a4029",i.r()*.6),"kabuk",1.05)}),i.pop()}if(h+=a*1.75,A--,++f>5)break}i.pop();return}i.push(t,0,e,r);let c=a,l=n,u=0;for(;l>0;){for(let h=0;h<l;h++){let A=(h-(l-1)/2)*a*2.02,f=(i.r()-.5)*.25;i.push(A,c,-s/2+f,0,1,It/2),i.cyl(0,0,0,a,a,s,7,i.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),i.pop()}if(c+=a*1.75,l--,++u>5)break}i.pop()},fence(i,t,e,n=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let u=l/c,h=r[0]+(a[0]-r[0])*u,A=r[1]+(a[1]-r[1])*u;(l<c||s===t.length-2)&&i.box(h,0,A,.13,n*(1+i.r()*.14),.13,e,{j:.15,ry:i.r()})}for(let l of[.36,.72])i.beam([r[0],n*l,r[1]],[a[0],n*(l+(i.r()-.5)*.06),a[1]],.07,i.j(e,.1),{d:.05})}},brazier(i,t,e,n=1,s=1,r=0){if(ue.mangal){i.kit("mangal",t,r,e,i.r()*6,[s,n,s],{demir:Xt("#4a4340","demir"),duz:Xt("#241a16")}),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s]);return}for(let a=0;a<3;a++){let o=a/3*6.283;i.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+n,e+Math.cos(o)*.1*s],.07*s,"#34302f")}i.lathe(t,r+n-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s])},lamp(i,t,e,n,s=0,r=2.1){if(ue.fener){i.kit("fener",e,0,n,s,[1,r/2.1,1],{ahsap:Xt(t.post,"ahsap"),demir:Xt("#33302e","demir"),kaya:Xt(t.stone,"kaya")}),i.push(e,0,n,s),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop();return}i.push(e,0,n,s),i.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),i.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),i.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),i.em=1.4,i.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),i.em=0,i.box(.5,r-.24,0,.28,.07,.28,"#33291f"),i.box(.5,r-.55,0,.25,.06,.25,"#33291f"),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop()},chim(i,t,e,n,s,r,a){i.box(t,e,n,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)i.box(t+(i.r()-.5)*.3*r,e+i.r()*(s-.2),n+(i.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});i.box(t,e+s,n,.72*r,.13,.72*r,Ae(a,"#222",.25)),i.box(t,e+s+.1,n,.34*r,.06,.34*r,"#1c1613"),i.smokes.push(i.at(t,e+s+.2,n).toArray())},rocks(i,t,e,n,s,r,a=.4){if(ue.kaya0){for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,u=a*(.55+i.r());i.kit("kaya"+(i.r()*4|0),t+Math.sin(c)*l,u*.2,e+Math.cos(c)*l,i.r()*6.28,[u*1.1,u*.85,u*1.1],{kaya:Xt(Ae(r,"#ffffff",i.r()*.12),"kaya",.85+i.r()*.3)})}return}i.with("kaya",()=>{for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,u=a*(.5+i.r());i.ball(t+Math.sin(c)*l,u*.25,e+Math.cos(c)*l,u,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(i,t,e,n,s,r,a=0){s=Math.round(s*.3);let o=i.mat;i.mat=Jt.kaya,r=Ae(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=i.r()*4|0,u=i.r()-.5,h=.26+i.r()*.3,A=.15+i.r()*.14,f=a+i.r()*Math.max(.01,e-A);l<2?i.box(u*(t-h),f,(l?1:-1)*n/2,h,A,.09,r,{j:.2}):i.box((l===2?1:-1)*t/2,f,u*(n-h),.09,A,h,r,{j:.2})}i.mat=o},rstones(i,t,e,n,s,r=0,a=t){n=Math.round(n*.22);let o=i.mat;i.mat=Jt.kaya;for(let c=0;c<n;c++){let l=i.r()*6.283,u=r+i.r()*(e-.2),h=t+(a-t)*(u-r)/e;i.box(Math.sin(l)*h,u,Math.cos(l)*h,.3+i.r()*.34,.16+i.r()*.18,.12,s,{j:.22,ry:l})}i.mat=o},anvil(i,t,e){if(ue.ors)return i.kit("ors",t,0,e,0,1,{demir:Xt("#565b63","demir"),kabuk:Xt("#6d4727","kabuk")});i.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),i.box(t,.42,e,.2,.12,.16,"#3e4249"),i.box(t,.52,e,.56,.14,.2,"#565b63")},rack(i,t,e,n,s){if(ue.silahlik)return i.kit("silahlik",e,0,n,s,1,{ahsap:Xt(t.post,"ahsap",1.1),demir:Xt("#aab2b9","demir")});i.push(e,0,n,s);for(let r of[-1,1])i.box(r*.75,0,0,.1,1.15,.1,t.post);i.box(0,.95,0,1.6,.09,.09,t.post),i.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;i.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?i.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):i.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}i.pop()},target(i,t,e,n){if(ue.hedef)return i.kit("hedef",t,0,e,n,1,{ahsap:Xt("#6d4727","ahsap"),saz:Xt("#c9a45c","saz")});i.push(t,0,e,n);for(let s of[-1,1])i.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");i.push(0,.85,.06,0,1,It/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>i.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),i.pop(),i.pop()},dummy(i,t,e,n){i.push(t,0,e,n),i.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),i.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),i.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),i.ball(0,1.42,0,.19,"#d8bb7c"),i.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),i.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),i.pop()},hay(i,t,e,n=1){i.lathe(t,0,e,[[.62*n,0],[.72*n,.3*n],[.52*n,.75*n],[.12*n,1.1*n],[0,1.12*n]],9,"#c4a55c",{rib:1})},bale(i,t,e,n,s=0){i.box(t,s,e,.9,.5,.5,"#c2a158",{ry:n,j:.1}),i.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:n})},horse(i,t,e,n,s="#7a4a28",r){i.push(t,0,e,n,.95);let a=Ae(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])i.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),i.box(c,0,l+.02,.12,.12,.14,a);i.push(0,.92,0,0,[.62,.72,1.5]),i.ball(0,0,0,.42,s,{d:1,j:.03}),i.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(i.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),i.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])i.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);i.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),i.beam([0,1.1,-.62],[0,.5,-.86],.12,a),i.pop()},cart(i,t,e,n,s){i.push(t,0,e,n);for(let r of[-1,1])H.wheel(i,r*.62,.42,0,.42);i.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])i.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(i.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),i.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),i.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)H.sack(i,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")H.crate(i,-.2,-.4,.5,.1,.6),H.crate(i,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)i.ball((i.r()-.5)*.7,.72+i.r()*.15,(i.r()-.5)*1.2,.2,s,{d:0,j:.15});i.pop()},wheel(i,t,e,n,s){if(ue.teker)return i.kit("teker",t,e,n,0,[.62,s,s],{ahsap:Xt("#6f4a2a","ahsap"),demir:Xt("#46474b","demir")});i.push(t,e,n,0,1,0,It/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;i.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&i.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}i.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),i.pop()},well(i,t,e,n){i.push(e,0,n),i.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),i.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),i.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])i.box(s*.7,.6,0,.12,1.25,.12,t.post);i.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),i.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),i.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),i.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),i.pop()},crenel(i,t,e,n,s,r=.36,a=.3){if(ue.sKren&&Ee(s).m!==Jt.kaya){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let u=Math.max(2,Math.round(o/(r+a*1.1)));for(let h=0;h<=u;h++){if(l&&(h===0||h===u))continue;let A=-o/2+h*o/u,f=r/.36;for(let d of[-1,1])i.kit("sKren",l?d*c/2:A,n-.01,l?A:d*c/2,l?It/2:0,[f,f,1],{siva:Xt(s,"siva",1.1)})}}return}for(let[o,c,l]of[[t,e,0],[e,t,1]]){let u=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=u;h++){if(l&&(h===0||h===u))continue;let A=-o/2+h*o/u;for(let f of[-1,1])l?i.box(f*c/2,n,A,.2,.3,r,s,{j:.05}):i.box(A,n,f*c/2,r,.3,.2,s,{j:.05})}}},dome(i,t,e,n,s,r,a={}){if(ue.sKubbe&&!i.skel){let u=r==="#d6a748",h=s>1.1,A=u?Te("altin",1.12):r==="#3f9f9d"?Xt("#2f8f95","altin",1.1):r==="#e0c49c"?Xt("#cf9672","siva"):Xt(r),f=i.kind;i.kind=2,i.kit(h?"sKubbe":"sKubbeK",t,e-.02,n,0,[s*.97,s*.97*(a.h||1.05)/1.05,s*.97],{altin:A,siva:Xt(u?"#2f8f95":"#e0c49c","siva")}),i.kind=f;return}if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),i.skel){i.cyl(t,e-.02,n,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=i.kind;i.kind=2,s>.5&&i.cyl(t,e-.02,n,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let u=0;u<=9;u++){let h=u/9,A=s*Math.cos(h*It/2)*(1+.1*Math.sin(h*It)*(a.on??1));c.push([u===9?0:A,l*Math.sin(h*It/2)+(h>.7?(h-.7)*s*.5:0)])}i.lathe(t,e,n,c,a.n||18,r,{rib:a.rib??1}),i.beam([t,e+l+s*.12,n],[t,e+l+s*.12+.34*Math.sqrt(s),n],.06,"#d6a748"),i.ball(t,e+l+s*.15+.14,n,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),i.kind=o},finial(i,t,e,n,s,r){if(ue.kEjder)return i.kit("kEjder",t-.1*s,e-.1,n,s<0?It:0,.92,{ahsap:Xt(r.trim,"ahsap"),altin:Te("altin")});let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)i.beam([t+a[o][0]*s,e+a[o][1],n],[t+a[o+1][0]*s,e+a[o+1][1],n],.17-o*.03,r.trim);i.beam([t+.34*s,e+.74,n],[t+.2*s,e+1.02,n],.07,r.trim)},antler(i,t,e,n,s,r=0){if(ue.yBoynuz)return i.kit("yBoynuz",t,e,n,r,s,{siva:Xt("#cdb893","siva")});i.push(t,e,n,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)i.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,u,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])i.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+u)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}i.pop()},awning(i,t,e,n,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(i.skel)return;i.push(e,0,n,o);for(let d of[-1,1])i.beam([d*(s/2-.06),0,r/2],[d*(s/2-.06),a,r/2],.1,t.dark,{n:5});let u=i.kind;i.kind=4;let h=6,A=4,f=d=>a+.55*(1-d)-.22*Math.sin(d*It);for(let d=0;d<h;d++)for(let m=0;m<A;m++){let p=-s/2+d*s/h,g=p+s/h,I=m/A,x=(m+1)/A,y=-r/2+I*r*1.06,M=-r/2+x*r*1.06,v=d%2?c:l;i.quad([p,f(x),M],[g,f(x),M],[g,f(I),y],[p,f(I),y],v),i.quad([g,f(x)-.03,M],[p,f(x)-.03,M],[p,f(I)-.03,y],[g,f(I)-.03,y],Ae(v,"#2a1c10",.5))}i.kind=u,i.pop()},pot(i,t,e,n=1,s="#b8734f",r=0){if(ue.kup)return i.kit("kup",t,r,e,i.r()*6,n,{ksiva:Xt(s,"siva")});i.with("siva",()=>{i.lathe(t,r,e,[[.18*n,0],[.34*n,.22*n],[.36*n,.42*n],[.24*n,.62*n],[.27*n,.72*n],[.2*n,.72*n],[.17*n,.6*n]],10,s)})},shield(i,t,e,n,s="#8a5a3c"){if(ue.kalkan){i.push(t,.42,e,n,1,It/2-.28),i.kit("kalkan",0,0,0,0,.96,{boya:Xt(s),demir:Xt("#8d949a","demir")}),i.pop();return}i.push(t,.42,e,n,1,It/2-.28),i.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),i.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),i.ball(0,.08,0,.11,"#aab0b5",{d:0}),i.pop()},low(i,t,e,n=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);i.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,n,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);i.with("kaya",()=>{for(let u=0;u<l;u++)i.box(r[0]+(a[0]-r[0])*(u+.5)/l,n-.04,r[1]+(a[1]-r[1])*(u+.5)/l,.54,.16+i.r()*.1,.58,Ae(t.stone,"#7f9a58",.3*i.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)i.box(s[0],0,s[1],.72,n+.5,.72,t.stone,{j:.05}),i.with("kaya",()=>i.box(s[0],n+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(i,t,e,n,s,r){let a="#efe6cd",o="#d6a748",c=i.kind;i.push(e,0,n),i.kind=4;let l=8;i.with("kumas",()=>{for(let u=0;u<l;u++){let h=u/l*6.283,A=(u+1)/l*6.283,f=(d,m,p)=>[Math.sin(d)*m,p,Math.cos(d)*m];u!==l-1&&i.quad(f(h,s*1.05,0),f(A,s*1.05,0),f(A,s*.92,r*.55),f(h,s*.92,r*.55),u%2?a:Ae(a,"#c9b58a",.25)),i.quad(f(h,s*1.12,r*.52),f(A,s*1.12,r*.52),f(A,s*.3,r*.88),f(h,s*.3,r*.88),u%2?a:Ae(a,"#c9b58a",.25)),i.tri(f(h,s*.3,r*.88),f(A,s*.3,r*.88),[0,r*1.15,0],Ee(a)),i.quad(f(h,s*1.13,r*.42),f(A,s*1.13,r*.42),f(A,s*1.13,r*.54),f(h,s*1.13,r*.54),"#c89a42")}}),i.kind=0,i.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),i.beam([0,r,0],[0,r*1.35,0],.06,t.dark),i.ball(0,r*1.38,0,.08,o,{d:0}),i.kind=c,i.pop()},scaf(i,t,e,n){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])i.beam([a*e*.92,0,o],[a*e*.92,n,o],.12,r,{n:5});for(let o of[n*.42,n*.82])i.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});i.beam([a*e*.92,.1,-e*.5],[a*e*.92,n*.8,e*.75],.08,r)}H.logs(i,-e*.45,e*1.02,4,2,1.5,.16),i.with("kaya",()=>{for(let a=0;a<7;a++)i.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])i.workers.push([a*e*.55,e*(a?.92:1.15),It+a*.5,1]);i.workers.push([-e*.92,e*.3,It/2,1,n*.82+.08],[e*.92,-e*.2,-It/2,1,n*.42+.08],[e*.92,e*.45,-It/2,1,n*.82+.08])},tree(i,t,e,n,s){if(i.skel)return;i.oak=[...i.at(t,e-.95,n).toArray(),7.6*s]},rune(i,t,e,n,s,r){if(ue.yRun)return i.kit("yRun",e,0,n,r,[1,s/1.9,1],{kaya:Xt(t.stone,"kaya")});i.push(e,0,n,r),i.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=i.em;i.em=1.5;for(let o=0;o<3;o++)i.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),i.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});i.em=a,i.pop()}},cl=(i,t)=>{let e=[...i];return e.m=Jt[t],e},gh=i=>i<2?cl([.2,.115,.062],"kkiremit"):i<3?cl([.235,.1,.062],"kkiremit"):cl([.098,.142,.205],"kkiremit"),wC={4:3.42,6:4.62,8:5.66},Ia;function ll(i,t,e,n,s,r,a,o,c,l={}){let u=i;Ia&&(i={kit:(m,p,g,I,x,y)=>u.kit(m,p,g,I,x,y,Ia)});let h=t/a/2,A=n/3.06,f=Math.min(h,.75),d=r?"UnevenBrick":"Plaster";for(let m=0;m<a;m++){let p=(m+.5)*t/a-t/2,g=o(m),I=[h,A,f];if(g==="kapi"){i.kit("Wall_"+d+"_Door_Flat",p,e,s,0,I);let x=[Math.min(h*1.15,.62),A,f];i.kit("DoorFrame_Flat_WoodDark",p,e,s,0,x),i.kit("Door_1_Flat",p-.51*x[0],e,s+.02,0,x)}else g==="pen"?(i.kit("Wall_"+d+"_Window_Wide_Flat",p,e,s,0,I),i.kit("Window_Wide_Flat1",p,e,s,0,I),l.kep&&i.kit("WindowShutters_Wide_Flat_Open",p,e,s-.1*f,0,[h*.78,A,f])):g==="kemer"?(i.kit("Wall_"+d+"_Window_Wide_Round",p,e,s,0,I),i.kit("Window_Wide_Round1",p,e,s,0,I)):g==="kemerkapi"?(i.kit("Wall_"+d+"_Door_Round",p,e,s,0,I),i.kit("DoorFrame_Round_WoodDark",p,e,s,0,I),i.kit("Door_1_Round",p-.51*h,e,s+.02,0,I)):i.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+d+"_Straight",p,e,s,0,I)}}function TC(i,t,e,n,s,r,a={}){let o=a.sp||(n<3?4:n<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,A)=>Math.abs(A-o*e/n)<Math.abs(h-o*e/n)?A:h),u=s/wC[o];if(i.skel){i.gable(0,t,0,e,n,s,"#5a6a80",{e:.3});return}i.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,It/2,[n/o,u,e/l],{kkiremit:gh(r)});for(let h of[-1,1])i.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*It/2,[n/o,u,.6])}function RC(i,t,e,n,s,r,a){let o=a.base??.4,c=i.r,l=a.fl||(r>2.95?2:1),u=r/l,h=Math.max(1,Math.round(n/1.45)),A=Math.max(1,Math.round(s/1.45));if(o&&i.with("kmoloz",()=>{i.box(0,0,0,n+.26,o,s+.26,Te("kmoloz",.95),{j:.03}),i.with("kpervaz",()=>{for(let g of[-1,1])i.box(0,o-.1,g*(s/2+.06),n+.36,.12,.2,Te("kpervaz",1.05),{j:.03}),i.box(g*(n/2+.06),o-.1,0,.2,.12,s+.36,Te("kpervaz",1.05),{j:.03})})}),i.box(0,o,0,n-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let f=a.door===0?-1:DC(Math.round(((a.dx||0)+n/2)/n*h-.5),h);for(let g=0;g<l;g++){let I=a.tas??(g===0&&e>2&&(l>1||r>1.9)),x=o+g*u,y=g&&!a.duz?.1:0,M=n+y*2,v=s+y*2;for(let[B,w,T,L,P]of[[M,h,v/2,0,1],[M,h,v/2,It,0],[v,A,M/2,It/2,0],[v,A,M/2,-It/2,2]]){let O=(w-1)/2,N=c()*9|0;i.push(0,0,0,L),ll(i,B,x,u,T,I,w,K=>g===0&&P===1&&K===f?"kapi":g===0&&P===2&&a.gd?Math.abs(K-O)<.6?"kemerkapi":"duz":a.win===0?w>2&&K===0?"L":w>2&&K===w-1?"R":"izgara":w>2&&(K===0||K===w-1)?g||w>3&&(K+N)%2?K?"R":"L":"pen":w<3?w===1||(K+N)%2?"pen":"izgara":Math.abs(K-O)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&P===1}),i.pop()}let C=Math.min(1,u/2.2);for(let B of[-1,1])for(let w of[-1,1])i.kit("Corner_ExteriorWide_Wood",B*M/2,x,w*v/2,0,[.85*C,u/3,.85*C]);y&&i.with("kahsap",()=>{for(let B of[-1,1]){i.box(0,x-.1,B*v/2,M+.16,.16,.18,Te("kahsap",.9),{j:.04}),i.box(B*M/2,x-.1,0,.18,.16,v+.16,Te("kahsap",.9),{j:.04});let w=Math.max(2,h);for(let T=0;T<=w;T++)i.beam([(T/w-.5)*n,x-.42,B*(s/2+.02)],[(T/w-.5)*n,x-.08,B*(v/2+.04)],.1,Te("kahsap",.8))}})}let d=o+r,m=l>1&&!a.duz?.2:0,p=(a.rh??s*.62)*1.12;if(!a.noroof){if(TC(i,d,n+m,s+m,p,e,a),e>2&&!a.nofin)for(let g of a.fin?[a.fin]:[-1,1])H.finial(i,g*(n/2+.32),d+p+.02,0,g,t);if(e>3&&n>4&&a.cum!==0&&!i.skel)for(let g of n>5.5?[-.24,.24]:[0])i.kit("Roof_Dormer_RoundTile",g*n,d+p*.2,s*.3,-It/2,[s*.2,s*.2,s*.2],{kkiremit:gh(e)})}o>.3&&f>=0&&H.steps(i,(f+.5)*n/h-n/2,s/2+.08,1.3,2,t.stone),a.chim&&(i.kit("Prop_Chimney2",n*.28,o+r*.6,-s*.22,0,[.62,(r*.4+p*.95)/3,.62]),i.smokes.push(i.at(n*.28,o+r+p*.98,-s*.22).toArray()))}var DC=(i,t)=>Math.max(0,Math.min(t-1,i));function QC(i,t,e,n,s,r){let a=n*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));i.with("kmoloz",()=>{i.box(0,0,0,a+.42,.45,a+.42,Te("kmoloz",.9),{j:.03}),i.box(0,.4,0,a,o-.4,a,Te("kmoloz",1),{j:.02,tp:.96})}),i.with("kpervaz",()=>{for(let f of[-1,1])for(let d of[-1,1])for(let m=0;m<o/.36;m++)i.box(f*a/2*.985,.42+m*.36,d*a/2*.985,m%2?.4:.26,.33,m%2?.26:.4,Te("kpervaz",1.02),{j:.08})});for(let f=0;f<4;f++)for(let d=0;d<c;d++)(f+d)%2===0&&!(r.door&&f===0&&d===0)&&(i.push(0,0,0,f*It/2),H.win(i,t,0,0,.7+(d+.35)*(o-.6)/c,a/2*.985,0,.4,.55),i.pop());let l=a*1.24,u=Math.max(1.1,s*.3);i.with("kahsap",()=>{for(let f=0;f<4;f++){i.push(0,0,0,f*It/2);for(let d of[-.42,0,.42])i.beam([d*a,o-.5,a/2*.95],[d*l,o+.04,l/2],.13,Te("kahsap",.8));i.pop()}i.box(0,o-.02,0,l+.1,.16,l+.1,Te("kahsap",.85),{j:.03})}),i.box(0,o+.1,0,l-.25,u,l-.25,"#1d130c",{j:0});for(let f=0;f<4;f++)i.push(0,0,0,f*It/2),ll(i,l,o+.12,u,l/2,0,l>2.7?2:1,()=>"pen"),i.pop();for(let f of[-1,1])for(let d of[-1,1])i.kit("Corner_ExteriorWide_Wood",f*l/2,o+.12,d*l/2,0,[.7,u/3,.7]);let h=o+.12+u,A=l/4.1;i.skel?i.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:It/4}):i.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[A,A*.8,A],{kkiremit:gh(e)}),i.beam([0,h+3*A,0],[0,h+5.4*A+.9,0],.08,t.dark),H.flag(i,0,h+5.4*A+.65,0,1,.5,t.ban,.4),H.cloth(i,0,o-.35,a/2+.04,n*.62,s*.34,t.ban,t.gold),r.fire!==0&&i.lamps.push([...i.at(0,o+u*.5,0).toArray(),1.1])}var Gd={get kmoloz(){return cl([.3,.29,.245],"kmoloz")}};function ho(i,t,e,n,s,r,a,o={}){Ia=Gd;let c=2*t*Math.tan(It/s)*1.01;for(let l=0;l<s;l++){let u=l/s*2*It;if(i.push(0,0,0,u),ll(i,c,e,n,t,r,1,()=>a(l),0,{}),i.pop(),o.direk!==0){let h=u+It/s,A=t/Math.cos(It/s);i.with("kahsap",()=>i.box(Math.sin(h)*A,e-.02,Math.cos(h)*A,o.dk||.22,n+.04,o.dk||.22,Te("kahsap",.72),{ry:h,j:.05}))}}Ia=null}function FC(i,t,e,n,s,r,a,o){let c=(n+s)/4,l=n/(2*c),u=s/(2*c),h=r*.9,A=a.base??.4,f=c>3,d=f?14:c>1.7?10:8;if(i.push(0,0,0,0,[l,1,u]),i.with("kmoloz",()=>i.cyl(0,0,0,c+.34,c+.22,A,18,Te("kmoloz",.88),{cap:1,j:.04})),ho(i,c*.985,A,h,d,1,m=>{if(m===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let p=Math.min(m,d-m);return p===(f?2:1)+(d<10,0)||p===(f?5:3)?"kemer":"duz"},{dk:f?.32:.22}),i.with("kahsap",()=>{i.cyl(0,A+h-.1,0,c+.2,c+.2,.2,d,Te("kahsap",.8),{rot:It/d});for(let m=0;m<d*2;m++){let p=(m+.5)/d*It,g=c+.5;i.beam([Math.sin(p)*c*.9,A+h+.02,Math.cos(p)*c*.9],[Math.sin(p)*g,A+h-.12,Math.cos(p)*g],.11,Te("kahsap",.75))}}),!a.noroof){let m=a.rh??c*.82;i.croof(0,A+h+.02,0,c+.72,m*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),i.cyl(0,A+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),i.with("kmoloz",()=>i.cyl(0,A+h+m-.1,0,c*.25,c*.2,.32,9,Te("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&i.smokes.push(i.at(0,A+h+m+.3,0).toArray())}if(i.pop(),a.door!==0&&!a.open){let m=s/2+.1;i.em=1.5;for(let p of[-1,1])i.beam([p*.16,A+h*.84,m+.02],[0,A+h*.96,m+.02],.045,"#3fae52");i.em=0,A>.3&&H.steps(i,0,m+.02,1.3,2,t.stone)}}function LC(i,t,e,n,s,r,a,o){Ia=Gd;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,u=c+l,h=Math.max(1,Math.round(n/1.4)),A=Math.max(1,Math.round(s/1.4)),f=l>2.9?2:1,d=t.dark;if(i.with("kmoloz",()=>i.box(0,0,0,n+.3,c,s+.3,Te("kmoloz",.9),{j:.04})),i.with("kpervaz",()=>{for(let p of[-1,1])i.box(0,c-.1,p*(s/2+.08),n+.4,.12,.2,Te("kpervaz",1),{j:.03}),i.box(p*(n/2+.08),c-.1,0,.2,.12,s+.4,Te("kpervaz",1),{j:.03})}),!a.open){let p=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/n*h+(h-1)/2))),g=l*(f>1?.5:1);for(let I=0;I<f;I++)for(let[x,y,M,v,C]of[[n,h,s/2,0,1],[n,h,s/2,It,0],[s,A,n/2,It/2,2],[s,A,n/2,-It/2,2]]){let B=(y-1)/2;i.push(0,0,0,v),ll(i,x,c+I*g,g,M,I?0:1,y,w=>!I&&C===1&&w===p?"kemerkapi":a.win===0?"duz":I?(w+C)%2?"kemer":"izgara":C===2?Math.abs(w-B)<.6?"kemer":"duz":(w-Math.max(p,0))%2?"kemer":"duz",0,{}),i.pop()}if(p>=0){let I=(p+.5)*n/h-n/2;i.em=1.5;for(let x of[-1,1])i.beam([I+x*.16,c+g*.86,s/2+.12],[I,c+g*.97,s/2+.12],.045,"#3fae52");i.em=0,c>.3&&H.steps(i,I,s/2+.1,1.3,2,t.stone)}}i.with("kahsap",()=>{let p=Te("kahsap",.74);for(let g of[-1,1])for(let I of[-1,1])i.box(g*n/2,c,I*s/2,.3,l,.3,p,{j:.05});for(let g of[-1,1]){i.box(0,u-.14,g*s/2,n+.3,.2,.24,p,{j:.04}),i.box(g*n/2,u-.14,0,.24,.2,s+.3,p,{j:.04});for(let x=1;x<h;x++)a.open||i.box(-n/2+x*n/h,c,g*(s/2+.02),.17,l,.16,p,{j:.06});let I=Math.max(3,h*2);for(let x=0;x<=I;x++)i.beam([(x/I-.5)*n,u+.08,g*s*.4],[(x/I-.5)*n,u-.12,g*(s/2+.42)],.1,p)}});let m=(a.rh??s*.5)*1.25;if(!a.noroof){for(let p of[-1,1])i.with("ksiva",()=>i.gfill(p*(n/2-.03),u,0,s,m,Te("ksiva",.98),p)),i.with("kahsap",()=>{let g=Te("kahsap",.74);for(let I of[-1,1])i.beam([p*(n/2+.02),u,I*s*.27],[p*(n/2+.02),u+m*.8,0],.14,g),i.beam([p*(n/2+.02),u+m*.36,I*s*.3],[p*(n/2+.02),u+m*.36,0],.13,g);i.box(p*(n/2+.02),u,0,.16,m,.16,g)});i.gable(0,u,0,n,s,m,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&H.antler(i,n/2+.5,u+m+.05,0,.66,It/2)}a.chim&&i.kit("Prop_Chimney2",n*.28,u+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&i.smokes.push(i.at(n*.28,u+(a.rh??s*.5)*.3+2,-s*.16).toArray()),Ia=null}function We(i,t,e,n,s,r,a,o,c,l={}){if(i.push(s,l.y||0,r,l.ry||0),e===0&&ue.Wall_Plaster_Straight){RC(i,t,l.t??n,a,o,c,l),i.pop();return}let u=gn(t,l.t??n),h=l.base??.4;if(e===2&&ue.Wall_Plaster_Straight){(l.long??a/o>1.18?LC:FC)(i,t,l.t??n,a,o,c,l,u),i.pop();return}if(e===0){h&&(i.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),H.stones(i,a+.24,h,o+.24,(a+o)*5|0,t.stone));let m=Math.max(3,Math.round(c/.34)),p=c/m,g=Ee("#2a1a0f");if(i.box(0,h,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let y=0;y<m;y++){let M=Ae(t.wood,t.wood2,i.r()),v=h+y*p;for(let C of[-1,1])i.box(0,v+.015,C*(o/2-.06),a+(y%2?.3:0),p-.03,.16,M,{j:.09}),i.box(C*(a/2-.06),v+.015,0,.16,p-.03,o+(y%2?0:.3),M,{j:.09})}for(let y of[-1,1])for(let M of[-1,1])i.box(y*a/2,h,M*o/2,.26,c+.05,.26,t.dark,{j:.1});let I=l.rh??o*.62,x=h+c;if(!l.noroof){for(let y of[-1,1]){i.gfill(y*(a/2-.02),x,0,o,I,t.wood2,y);for(let M=0;M<4;M++){let v=(M-1.5)*o/5;i.box(y*(a/2+.02),x,v,.06,Math.max(.1,I*(1-Math.abs(v)/(o/2))-.08),.07,t.dark)}i.box(y*(a/2+.02),x-.06,0,.14,.16,o,t.dark)}if(i.gable(0,x,0,a,o,I,u,{trim:n>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),n>2&&!l.nofin)for(let y of[-1,1])H.finial(i,y*(a/2+.4),x+I+.1,0,y,t)}}else if(e===1){let m=t.wall;i.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),i.box(0,h,0,a,c,o,m,{tp:.96,j:.03});for(let g=0;g<0;g++){let I=i.r()*4|0,x=i.r()-.5,y=.3+i.r()*.3,M=h+i.r()*(c-.3),v=1-.04*(M-h)/c;I<2?i.box(x*(a-y)*v,M,(I?1:-1)*o/2*v,y,.17,.05,m,{j:.14}):i.box((I===2?1:-1)*a/2*v,M,x*(o-y)*v,.05,.17,y,m,{j:.14})}let p=h+c;if(!l.open){let g=Math.round(a/.8);for(let I=0;I<g;I++)for(let x of[1])i.beam([(I-(g-1)/2)*.8,p-.5,x*o/2*.9],[(I-(g-1)/2)*.8,p-.5,x*(o/2+.22)],.13,t.wood,{n:5})}if(i.box(0,p-.3,0,a*.963+.06,.3,o*.963+.06,n>2?t.trim:t.acc,{j:.02}),i.box(0,p-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),i.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){i.box(0,p+.02,0,a*.96,.1,o*.96,Ae(m,"#8a5f36",.3),{j:.02}),i.push(0,0,0);for(let[g,I,x,y]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])i.box(g*(a*.48-.1),p,I*(o*.48-.1),x,.32,y,m,{j:.04});if(n>1&&!l.nocren&&H.crenel(i,a*.96-.2,o*.96-.2,p+.3,m),i.pop(),ue.sKorn&&!i.skel){for(let[g,I,x,y]of[[0,o*.48,0,a*.96],[0,-o*.48,It,a*.96],[a*.48,0,It/2,o*.96],[-a*.48,0,-It/2,o*.96]]){let M=Math.max(1,Math.round(y));i.push(g,p-.06,I,x);for(let v=0;v<M;v++)i.kit("sKorn",(v-(M-1)/2)*y/M,0,0,0,[y/M,.9,.9],{siva:Xt(t.wall,"siva",1.1)});i.pop()}if(n>1&&a>3&&o>2.6&&i.kit("sRuz",-a*.3,p,-o*.26,0,[.72,.6,.72],{siva:Xt(t.wall,"siva",1.08)}),n>2&&a>3.6&&l.win!==0){let g=p+.1;i.push(a*.2,g,o*.06),H.awning(i,t,0,0,a*.3,o*.4,.95,0,t.ban,"#f3e6c6"),i.with("kumas",()=>{i.box(0,.01,o*.05,a*.24,.025,o*.3,"#a8432f",{j:0}),i.box(0,.02,o*.05,a*.2,.025,o*.24,"#d99a2b",{j:0})}),H.pot(i,-a*.2,o*.12,.6),H.pot(i,-a*.25,-o*.02,.45,"#a8653f"),i.pop()}n>2&&c>2.4&&l.win!==0&&l.cum!==0&&i.kit("sBalk",a*.3,h+c*.44,o/2*.98,0,[.92,Math.min(.92,c*.34),.85],{ahsap:Xt("#7a4e2c","ahsap")})}}}else if(l.long??a/o>1.18){let m=Math.max(h,.5);i.box(0,0,0,a+.2,m,o+.2,t.stone,{j:.04}),H.stones(i,a+.2,m,o+.2,30,t.stone);let p=h+c-m;l.open||i.box(0,m,0,a-.06,p,o-.06,t.wall,{j:.02});let g=t.dark,I=m,x=m+p;for(let v of[-1,1])for(let C of[-1,1])i.box(v*a/2,I,C*o/2,.24,p,.24,g);let y=Math.max(2,Math.round(a/1.5));for(let v of[-1,1]){for(let C of[I,x-.16,I+p*.5])C!==I+p*.5&&(i.box(0,C,v*o/2,a+.12,.17,.16,g),i.box(v*a/2,C,0,.16,.17,o+.12,g));for(let C=1;C<y;C++)i.box(-a/2+C*a/y,I,v*o/2,.15,p,.13,g);for(let C of[-1,1])i.beam([C*(a/2-.1),I+.1,v*o/2],[C*(a/2-a/y+.1),x-.1,v*o/2],.12,g),i.beam([v*a/2,I+.1,C*(o/2-.1)],[v*a/2,x-.1,C*.2],.12,g)}let M=(l.rh??o*.5)*1.25;if(!l.noroof){for(let v of[-1,1]){i.gfill(v*(a/2-.03),x,0,o,M,t.wall,v);for(let C of[-1,1])i.beam([v*a/2,x,C*o*.25],[v*a/2,x+M*.75,0],.12,g);i.box(v*a/2,x,0,.14,M,.14,g),i.box(v*(a/2+.01),x-.05,0,.17,.18,o+.1,g)}i.gable(0,x,0,a,o,M,u,{trim:t.trim,e:.5,sag:-.12,ex:.55}),n>2&&!l.nofin&&H.antler(i,a/2+.45,x+M+.05,0,.62,It/2)}}else{let m=(a+o)/4,p=a/(2*m),g=o/(2*m);i.push(0,0,0,0,[p,1,g]);let I=c*.9;i.cyl(0,0,0,m+.12,m,h+I,16,t.stone,{j:.1}),l.open||H.rstones(i,m+.06,h+I,m*24|0,t.stone,0,m);for(let x=0;x<12;x++){let y=(x+.5)/12*6.283;i.box(Math.sin(y)*(m+.02),h*.3,Math.cos(y)*(m+.02),.2,h*.7+I,.2,t.dark,{ry:y,j:.1})}if(i.cyl(0,h+I-.06,0,m+.16,m+.16,.16,16,t.wood2),!l.noroof){let x=l.rh??m*.82;i.croof(0,h+I+.02,0,m+.62,x,Math.round(m*9),u,{r1:m*.22,bell:1,kind:3,j:.16}),i.cyl(0,h+I-.05,0,m+.7,m+.66,.12,18,n>2?t.trim:t.wood2,{cap:0}),i.cyl(0,h+I+x-.1,0,m*.25,m*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&i.smokes.push(i.at(0,h+I+x+.3,0).toArray())}i.pop()}let A=e===2&&(l.long??a/o>1.18),f=A?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,d=h;if(l.door!==0&&!l.open&&(H.door(i,t,e,l.dx||0,e===2&&!A?.1:d,f,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&H.steps(i,l.dx||0,f-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let m=d+c*.42,p=Math.min(.55,c*.3);if(e===2&&!A)for(let g of[-.95,.95,-1.75,1.75])H.win(i,t,e,Math.sin(g)*(a/2+.08),m,Math.cos(g)*(o/2+.08),g,p,p*1.1);else{let g=Math.floor((a-1.4)/1.5),I=l.fl||1;for(let x=0;x<I;x++)for(let y=0;y<g;y++){let M=y%2?1:-1,v=M*(1.1+(y>>1)*1.45);Math.abs(v)<a/2-.3&&H.win(i,t,e,v,d+c/I*(x+.4),f,0,p,p*1.15)}for(let x of[-1,1])for(let y=0;y<I;y++)o>2&&H.win(i,t,e,x*(a/2+.03)*(e===1?.985:1),d+c/I*(y+.4),0,x*It/2,p,p*1.15)}}l.chim&&(e!==2||A)&&H.chim(i,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),i.pop()}function Wn(i,t,e,n,s,r,a,o,c={}){if(i.push(s,c.y||0,r),e===0&&ue.Wall_Plaster_Straight){QC(i,t,n,a,o,c),c.door&&H.door(i,t,0,0,.05,a*.97,0,.8,1.3),i.pop();return}if(e===0){i.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),H.stones(i,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,u=o*.2;for(let h of[-1,1])for(let A of[-1,1])i.beam([h*l,u,A*l],[h*l*.82,o,A*l*.82],.2,t.dark);for(let h=0;h<3;h++){let A=u+(o-u)*h/3,f=u+(o-u)*(h+1)/3,d=1-.18*h/3,m=1-.18*(h+1)/3;for(let[p,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let I=(x,y,M)=>p?[g*l*M,y,x*l*M]:[x*l*M,y,g*l*M];i.beam(I(-1,A,d),I(1,f,m),.1,t.wood2),i.beam(I(1,A,d),I(-1,f,m),.1,t.wood2),i.beam(I(-1,f,m),I(1,f,m),.13,t.wood)}}i.box(0,u,0,l*1.86,o-u,l*1.86,t.wall,{tp:.82,j:.02}),i.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let A of[-1,1])i.box(h*a*1.05,o,A*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])i.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),i.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});i.croof(0,o+1.5,0,a*2.15,a*1.05,4,gn(t,n),{n:4,rot:It/4});for(let h=0;h<4;h++){let A=It/4+h*It/2;i.beam([Math.sin(A)*a*2.28,o+1.52,Math.cos(A)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}i.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),H.flag(i,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),H.cloth(i,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&H.brazier(i,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),u=a*1.25;i.box(0,0,0,u*2.1,.45,u*2.1,t.stone2,{j:.03}),i.box(0,.3,0,u*2,l,u*2,t.wall,{tp:.97,j:.02}),i.box(0,l+.28,0,u*2.06,.12,u*2.06,t.wall),H.crenel(i,u*1.85,u*1.85,l+.4,t.wall,.3,.22);for(let A=0;A<4;A++)H.win(i,t,e,Math.sin(A*It/2)*u*1,l*.62,Math.cos(A*It/2)*u*1,A*It/2,.34,.45);let h=a*.78;i.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:It/8});for(let A=0;A<4;A++)H.win(i,t,e,Math.sin(A*It/2)*h*.86,o*.74,Math.cos(A*It/2)*h*.86,A*It/2,.3,.42);i.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:It/8});for(let A=0;A<16;A++){let f=A/16*6.283;i.cyl(Math.sin(f)*h*1.22,o+.38,Math.cos(f)*h*1.22,.05,.05,.34,5,t.wall)}i.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:It/8,bot:1});for(let A=0;A<8;A++){let f=A/8*6.283;i.cyl(Math.sin(f)*h*.8,o+.7,Math.cos(f)*h*.8,.09,.08,1.05,6,t.wall)}i.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),i.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),H.dome(i,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(i.fires.push([...i.at(0,o+.8,0).toArray(),.5]),i.lamps.push([...i.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,u=t.dark;if(ue.Wall_Plaster_Straight){i.with("kmoloz",()=>{i.cyl(0,0,0,a*1.22,a*1.1,.35,12,Te("kmoloz",.85),{cap:1,j:.04}),i.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,Te("kmoloz",.9),{cap:1,j:.04})});let A=Math.max(1,Math.round((l-.3)/1.5));for(let f=0;f<A;f++)ho(i,a*1.02,.3+f*(l-.3)/A,(l-.3)/A,8,1,d=>d===0&&!f&&c.door?"kemerkapi":(d+f)%4===2?"kemer":"duz",{direk:0})}else i.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),H.rstones(i,a*1.1,l,60,t.stone,0,a*.96);for(let A=0;A<4;A++){let f=It/4+A*It/2,d=Math.sin(f),m=Math.cos(f);i.beam([d*a*1.75,-.1,m*a*1.75],[d*a*1.32,o*.45,m*a*1.32],.3,"#6e5539",{n:6,tp:.8}),i.beam([d*a*1.32,o*.43,m*a*1.32],[d*a*1.42,o,m*a*1.42],.24,"#6e5539",{n:6});let p=f+It/2;i.beam([d*a*1.34,o*.5,m*a*1.34],[Math.sin(p)*a*1.38,o*.92,Math.cos(p)*a*1.38],.13,t.wood,{n:5}),i.beam([Math.sin(p)*a*1.34,o*.5,Math.cos(p)*a*1.34],[d*a*1.38,o*.92,m*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;i.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let A of[-1,1]){i.box(0,o+.14,A*h*1.1,h*2.3,.5,.1,t.wood),i.box(A*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),i.box(0,o+.62,A*h*1.1,h*2.4,.1,.16,u),i.box(A*h*1.1,o+.62,0,.16,.1,h*2.4,u);for(let f of[-1,1])i.box(A*h,o,f*h,.16,1.75,.16,u)}c.fire!==0&&H.brazier(i,0,0,.35,1.1,o+.14),i.croof(0,o+1.65,0,h*1.95,h*1.35,4,gn(t,n),{n:4,rot:It/4}),n>1&&H.antler(i,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&ue.Wall_Plaster_Straight)&&H.door(i,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),i.pop()}var NC={main(i,t,e,n){i.push(0,.02,-.8);let s=.8+n*.056;if(i.push(0,0,0,0,s),e===0){let r=n>2?4.2:2.6,a=n>2?2:1;if(We(i,t,0,n,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),i.push(0,0,2.7,It/2),We(i,t,0,n,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0,fin:-1}),i.pop(),H.steps(i,0,4.35,2.4,3,t.stone),n>2&&(i.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),i.with("kahsap",()=>{i.box(0,.52+r/2,4.5,3,.1,.8,Te("kahsap",.85));for(let o of[-1.3,1.3])i.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,Te("kahsap",.8))})),i.push(0,r+1.75,4.56,0,1,It/2),i.with("kumas",()=>i.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),i.cyl(0,-.02,0,.47,.47,.08,6,t.gold),i.pop(),n>1)for(let o of[-1,1])H.cloth(i,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(n>3)for(let o of[-1,1])i.push(o*5.2,0,.3,It/2),We(i,t,0,n,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),i.pop();if(n>4)for(let o of[-1,1])Wn(i,t,0,n,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=n>2?10:7,a=n>2?7.4:5.6,o=(h,A,f,d,m)=>{if(ue.sPan){for(let p=0;p<d;p++)i.push(h,.5,A,f),i.kit("sPan",(p-(d-1)/2)*m,.02,0,0,[m/1.2,1.76/1.98,1],{siva:Xt(t.wall,"siva",1.12)}),i.pop();return}for(let p=0;p<d;p++){let g=(p-(d-1)/2)*m;i.push(h,.5,A,f),H.arch(i,g,0,.03,m*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let I of[-1,1])i.cyl(g+I*m*.42,0,.1,.1,.08,1.15,7,t.wall);i.pop()}},c=(h,A,f,d)=>{if(ue.sFen)return i.kit("sFen",h,f,A,0,d*1.12,{siva:Xt(t.wall,"siva",1.12),altin:Te("altin",1.12)});i.push(h,f,A,0,d),i.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let m=0;m<4;m++)H.arch(i,Math.sin(m*It/2)*.5,.15,Math.cos(m*It/2)*.5,.3,.6,m*It/2,"#3b2a1d",{em:.25});i.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),H.dome(i,0,1.06,0,.56,t.gold,{n:12}),i.pop()};i.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),i.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),i.box(0,2.3,0,r+.07,.36,a+.07,t.trim),i.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,A,f,d]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])i.box(h,2.86,A,f,.22,d,t.wall);let l=n>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(n>2?0:1),1.15),o(h*r/2,0,h*It/2,n>2?5:4,1.2);if(i.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),i.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),i.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),ue.sKapi){i.kit("sKapi",0,.5,a/2+.42,0,[1.36,1.3,1.2],{siva:Xt(t.wall,"siva",1.12),ahsap:Xt("#6b4426","ahsap")});for(let[h,A,f,d]of[[0,a/2+.02,0,r],[0,-a/2-.02,It,r],[r/2+.02,0,It/2,a],[-r/2-.02,0,-It/2,a]]){let m=Math.round(d);i.push(h,2.62,A,f);for(let p=0;p<m;p++){let g=(p-(m-1)/2)*d/m;!f&&Math.abs(g)<1.8||i.kit("sKorn",g,0,0,0,[d/m,1,1.1],{siva:Xt(t.wall,"siva",1.12)})}i.pop()}H.crenel(i,r+.1,a+.1,3.05,t.wall,.34,.2);for(let h of[-1,1])i.kit("sRuz",h*(r/2-2.5),2.8,-a/2+.95,0,[.8,.62,.8],{siva:Xt(t.wall,"siva",1.1)})}else H.arch(i,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),H.arch(i,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2});H.steps(i,0,a/2+.5,2.8,3,t.stone),i.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),i.box(0,3.95,-.2,5.07,.32,4.47,t.trim),i.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let u=4.4;i.cyl(0,u,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)H.arch(i,Math.sin(h*.6283)*1.98,u+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(H.dome(i,0,u+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][n],t.gold,{n:26,h:1.1}),n>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(n>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),i.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),H.dome(i,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(n>3)for(let h of[-1,1])for(let A of[-2,1.6])c(h*2.1,A,4.38,.85);if(n>4)for(let h of[-1,1])Wn(i,t,1,n,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])H.palmPot(i,h*2,a/2+1.1),H.palmPot(i,h*4.2,a/2+.8)}else{We(i,t,2,n,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[It/2,4.1,0],[-It/2,-4.1,0]]){i.push(a,0,o,r),i.push(0,0,0,It/2),i.gable(0,2,0,2.6,2.7,1.5,gn(t,n),{trim:t.trim,pole:0,e:.35}),i.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),i.pop();for(let c of[-1,1])i.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),i.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);i.em=1.4,H.arch(i,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),i.em=0,H.steps(i,0,1.2,2,3,t.stone),n>1&&H.antler(i,0,3.45,1.45,1),i.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;i.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&i.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}i.kind=3,i.with("yosun",()=>i.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),i.kind=0,H.tree(i,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][n]);for(let r of[-1,1])for(let a=0;a<(n>2?3:1);a++)H.rune(i,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(n>4)for(let r of[-1,1])Wn(i,t,2,n,r*5.7,-3.2,.95,3.8,{})}i.pop(),i.pop();for(let r of[-1,1])H.brazier(i,r*3.1,6.6,1.05,1.15,0),n>1&&H.banner(i,t,r*4.4,5.3,3.8,1.15,0),n>3&&H.banner(i,t,r*6,3.4,3.8,1.15,0)},palace(i,t,e,n){let s=.78+n*.05;if(i.push(0,0,0,0,s),e===0){We(i,t,0,n,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),i.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])i.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)i.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);i.box(-.6,2.95,2.8,3,.09,.1,t.dark),Wn(i,t,0,n,2.9,-.3,.95,n>2?5.4:3.8,{}),n>3&&(i.push(-3.9,0,.2,It/2),We(i,t,0,n,0,0,3.6,2.4,1.8,{door:0}),i.pop())}else if(e===1){We(i,t,1,n,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),i.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;ue.sKol?i.kit("sKol",a,.5,2.4,0,1,{siva:Xt("#f1dcb4","siva",1.05)}):(i.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),i.box(a,2.35,2.4,.36,.14,.36,t.trim),i.box(a,.5,2.4,.34,.12,.34,t.trim))}if(i.box(0,2.48,1.9,5.5,.22,1.5,t.wall),i.box(0,2.7,1.9,5.6,.1,1.6,t.trim),H.arch(i,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),H.steps(i,0,2.8,2.2,3,t.stone),H.dome(i,0,3.7,-.6,1.25,t.trim,{n:18}),n>2)for(let r of[-1,1])i.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),H.dome(i,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else We(i,t,2,n,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Wn(i,t,2,n,2.3,-.8,1.25,n>2?5.6:4,{fire:n>3?1:0}),n>2&&We(i,t,2,n,-3.4,1.4,2.4,2.4,1.5,{});if(i.pop(),n>1)for(let r of[-1,1])H.banner(i,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])H.lamp(i,t,r*3.4,3.2,r<0?0:It)},tower(i,t,e,n){Wn(i,t,e,n,0,0,1.15+n*.06,3.6+n*.75,{door:1}),H.barrel(i,1.7,.8),H.crate(i,-1.7,.7,.6,.3),n>2&&H.banner(i,t,-1.5,1.7,2.6,.8)},acad(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),We(i,t,e,n,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=n>2?4.2:3;e===0?(i.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),H.push,i.push(2.7,0,-.4),H.rstones(i,1.22,r,34,t.stone,0,1.12),i.pop(),i.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(i.push(2.7,0,-.4),i.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&ue.Wall_Plaster_Straight?(ho(i,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),ho(i,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):H.rstones(i,1.22,r,24,e===1?t.wall:t.stone,0,1.1),i.pop(),i.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)H.win(i,t,e,2.7+Math.sin(c*It/2+.3)*1.2,r*.62,-.4+Math.cos(c*It/2+.3)*1.2,c*It/2+.3,.36,.5);let a=i.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,u,h)=>{a.push(0,0,0,0,1,l,u);for(let A=0;A<18;A++){let f=A/18*6.283,d=(A+1)/18*6.283;a.beam([Math.sin(f)*c,0,Math.cos(f)*c],[Math.sin(d)*c,0,Math.cos(d)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,It/2,0,"#c9912f"),o(.82,.5,It/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),i.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),i.pop(),i.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])i.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);i.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),i.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),i.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),H.lamp(i,t,1.4,2.9,0),n>2&&H.banner(i,t,-3.3,1.8,2.7,.85)},embassy(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),We(i,t,e,n,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])i.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});i.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),i.push(0,0,0),i.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,gn(t,n),{}),i.pop()}i.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+n;a++){let o=-1.15+a*2.3/(1+n),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;i.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),i.ball(c,3.45,l,.1,t.trim,{d:0}),H.flag(i,c,3,l,1.15,.75,r[a%6],.25)}H.lamp(i,t,-1.6,3,It)},market(i,t,e,n){let s=2+n,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];n>2&&(i.push(0,0,-1.9,0,.72),We(i,t,e,n,0,0,4.6,2.8,2.2,{}),i.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;i.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let A of[-1,1])for(let f of[-1,1])i.box(A*.75,0,f*.5,.09,f<0?1.9:1.5,.09,t.dark);i.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),i.box(0,.66,.45,1.6,.07,.6,t.wood);let u=i.kind;i.kind=4;for(let A=0;A<6;A++){let f=-.95+A*.3167,d=f+.3167;i.quad([f,1.42,.95],[d,1.42,.95],[d,2.05,-.6],[f,2.05,-.6],l[A%2]),i.quad([d,1.38,.95],[f,1.38,.95],[f,2.01,-.6],[d,2.01,-.6],Ae(l[A%2],"#000",.4)),i.quad([f,1.2,.97],[d,1.2,.97],[d,1.42,.95],[f,1.42,.95],l[A%2])}i.kind=u;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let A=0;A<14;A++)i.ball(-.6+A%7*.2,.79,.32+(A/7|0)*.22,.09,h,{d:0,j:.2});i.pop()}H.crate(i,-1,1.1,.55,.4),H.barrel(i,.9,1.2,.9),H.sack(i,.2,1.6,.36),H.sack(i,-.25,1.3,.32),n>1&&H.cart(i,.1,3.2,.7,"#c07a35"),H.lamp(i,t,-3.3,1.6,0)},smith(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),We(i,t,e,n,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){i.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),H.dome(i,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])i.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),i.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),i.smokes.push(i.at(r,4.4,-1.6).toArray())}if(e===1){i.push(1.9,0,.2),i.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])i.box(a*.7,0,o,.3,.5,.3,"#8a8177");i.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),i.with("altin",()=>i.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),H.arch(i,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),i.fires.push([...i.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];i.with("altin",()=>{for(let a=0;a<3;a++)i.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),i.pop(),H.awning(i,t,3.1,-1,1.7,1.9,1.7,It/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])H.pot(i,a,o,c,c>1?"#a8653f":"#b8734f")}else{i.push(1.8,0,-.7),i.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),H.stones(i,2.2,.85,1.9,34,t.stone),i.em=2.2,i.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&i.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),i.em=0;for(let r=0;r<12;r++)i.ball((i.r()-.5)*1.1,.9,.35+(i.r()-.5)*.7,.11,"#2a2220",{d:0});i.box(0,.85,-.6,1.9,1.1,.7,t.stone2),i.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),H.chim(i,0,2.4,-.45,1.3+n*.22,1.3,t.stone),e!==2&&i.fires.push([...i.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])i.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(H.arch(i,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),i.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,gn(t,n)),i.pop(),e===0)H.shield(i,3.3,1.2,.5),H.shield(i,3.6,.4,.8,"#a8432f");else{H.rune(i,t,-2.9,2.2,1.7,.4),i.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])i.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}i.pop(),H.anvil(i,1.3,1.9),i.workers.push([1.3,2.5,It,1]),H.barrel(i,2.7,2,.95),e!==1&&H.rack(i,t,-1.3,2.4,.1),n>2&&(e===0&&H.rack(i,t,-2.9,1.7,.7),i.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),i.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),We(i,t,e,n,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),n>3&&We(i,t,e,n,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0,fin:1}),i.pop();let r=2+n*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?H.crate(i,c,l,.62,i.r()):H.barrel(i,c,l),a>5&&H.crate(i,c-o*.1,l,.5,i.r(),.62)}H.logs(i,-3,.5,Math.min(4,1+n),2,0),e===1&&(H.awning(i,t,2.9,2.4,2.4,1.6,1.5,0),H.pot(i,-2.9,2.2,1.1)),n>1&&H.cart(i,.4,3.4,1.1,"c")},gran(i,t,e,n){let s=Math.min(4,1+Math.ceil(n/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+n*.05,u=a?1.9:2.5+n*.16;i.push(o,0,c);for(let h=0;h<6;h++){let A=h/6*6.283;i.beam([Math.sin(A)*l*.8,0,Math.cos(A)*l*.8],[Math.sin(A)*l*.8,.6,Math.cos(A)*l*.8],.2,t.dark)}if(i.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let A=h/14*6.283;i.box(Math.sin(A)*l,.69,Math.cos(A)*l,l*.46,u,.14,t.wood2,{ry:A,j:.16})}i.cyl(0,.69,0,l,l,u,12,t.dark);for(let h of[.3,.72])i.cyl(0,.69+u*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else i.cyl(0,.69,0,l,l*(e===1?.9:1),u,14,e===1?t.wall:t.stone,{j:.05}),e===2&&ue.Wall_Plaster_Straight?ho(i,l*1.02,.69,u,8,1,()=>"duz",{dk:.16}):e===2?H.rstones(i,l+.02,u,34,t.stone,.69):i.cyl(0,.69+u*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?H.dome(i,0,.69+u,0,l*.95,t.wall,{n:14}):i.croof(0,.66+u,0,l+.5,l*1.15,16,gn(t,n),{bell:1,kind:e===2?3:1}),H.door(i,t,e,0,.75,l+.08,0,.6,.95),i.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),i.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let A=h/5;i.beam([-.22,.72*(1-A),l+.1+.85*A],[.22,.72*(1-A),l+.1+.85*A],.06,t.wood)}i.pop()}for(let a=0;a<2+n;a++)H.sack(i,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);n>1&&H.cart(i,-1.7,3,-.8,"g")},barr(i,t,e,n){let s=.82+n*.04;if(e===1){i.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+n*.12,l=(h,A,f,d)=>{i.push(h,0,A,d),i.box(0,0,0,f,.42,.74,t.stone2),i.box(0,.4,0,f,c,.62,t.wall,{j:.02}),i.box(0,.4+c,.22,f,.22,.16,t.wall);let m=Math.round(f/.62);for(let p=0;p<m;p++)i.box(-f/2+(p+.5)*f/m,.62+c,.22,.32,.28,.2,t.wall,{j:.04});i.pop()},u=(h,A,f,d)=>{i.push(h,0,A),i.box(0,0,0,f*2+.14,.5,f*2+.14,t.stone2),i.box(0,.45,0,f*2,d,f*2,t.wall,{tp:.97,j:.02}),i.box(0,d+.4,0,f*2+.12,.14,f*2+.12,t.wall),H.crenel(i,f*1.9,f*1.9,d+.5,t.wall,.32,.24);for(let m=0;m<4;m++)H.win(i,t,1,Math.sin(m*It/2)*f*.99,d*.62,Math.cos(m*It/2)*f*.99,m*It/2,.38,.5);i.pop()};l(0,a,2*r,It),l(-r,(a+o)/2,o-a,-It/2),l(r,(a+o)/2,o-a,It/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);u(-1.6,-3,1.5,n>2?4.3:3);for(let h of[-1,1])u(h*r,o,.85,c+.8),u(h*r,a,n>1?1:.8,c+1.1);i.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),H.arch(i,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),i.box(0,c+1.35,o,2.85,.13,1.15,t.wall),H.crenel(i,2.6,.9,c+1.45,t.wall),H.tent(i,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])H.cloth(i,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");H.dummy(i,-2.6,1.2,.3),H.target(i,3.4,1.7,-.6),H.rack(i,t,-.6,.2,.1),i.pop(),i.workers.push([-1.8*s,1.5*s,-1.2,1]),H.brazier(i,1.7,4.4,.9);return}if(e===2){i.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;i.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){i.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])i.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}i.vault(0,.55,0,r,a,o,t.roof,t.trim),i.push(.4,0,a/2-.1),i.push(0,0,0,It/2),i.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),i.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),i.pop();for(let c of[-1,1])i.box(c*.8,0,.7,.2,2,.2,t.dark);H.arch(i,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),H.steps(i,0,.75,1.5,2,t.stone),i.push(0,2.35,.82,0,1,It/2),i.em=1.5,i.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),i.em=0,i.pop(),i.pop();for(let c of[-2,2.3])H.win(i,t,2,c,1.05,a/2+.02,0,.5,.6);i.pop(),H.low(i,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),H.low(i,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),H.target(i,3.5,.1,-.55),H.target(i,3.6,1.3,-.7),n>1&&H.target(i,3.5,2.5,-.9),H.dummy(i,-2.6,2.4,.3),H.rack(i,t,-.9,1.3,.1),H.banner(i,t,-1.2,4.7,2.9,.9),n>1&&H.banner(i,t,4.3,-.3,3.2,.9),i.workers.push([1.6,2.4,1.2,1]),n>3&&Wn(i,t,2,n,-4,-3,.85,4,{});return}if(i.push(0,0,0,0,s),We(i,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),i.push(-.6,3.5,-.65,It/2),i.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),i.gfill(-.75,0,0,1.3,.8,t.wood,-1),i.pop(),n>1&&(i.push(-4.2,0,-1.8,0),i.box(0,0,0,1.4,.4,2.4,t.stone2),i.box(0,.4,0,1.3,1.3,2.3,t.wood),i.push(0,0,0,-It/2),i.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),i.pop(),i.pop()),n>2&&Wn(i,t,0,1,3.8,-2,.85,4,{}),n>1)for(let r of[-2.4,1.3])H.cloth(i,r,2.5,.02,.55,1.5,t.ban,t.gold);if(i.pop(),H.fence(i,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),H.fence(i,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),H.dummy(i,-2.9,1.7,.3),H.dummy(i,-1.7,2.6,-.2),H.target(i,3.2,1,-.5),n>1&&H.target(i,2,.9,-.2),H.rack(i,t,.3,.9,0),n>2&&H.rack(i,t,-3.3,3.2,.7),i.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),H.brazier(i,3.6,3.2,.9),n>1)for(let r of[-1,1])H.banner(i,t,r*1.05,4.3,2.9,.85)},stab(i,t,e,n){let s=2+Math.ceil(n/2),r=s*1.35;i.push(0,0,-1.7,0,.95),i.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;i.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),i.box(c,0,.95,.2,2.05,.2,t.dark),i.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;i.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&H.horse(i,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),i.box(c,.75,.98,1.1,.1,.08,t.wood2)}i.gable(0,2,0,r+.3,2.5,1.25,gn(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])i.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);i.pop(),H.fence(i,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),H.horse(i,-1.7,1.9,1.1,"#96602e"),n>2&&H.horse(i,1.7,2.1,-.7,"#3b2a20"),n>1&&H.hay(i,3,.6,.95),H.bale(i,-3.1,.5,.4),H.bale(i,-3.2,1.1,.1),i.box(.2,0,3.1,1.5,.36,.5,t.wood2),i.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(i,t,e,n){let s=.85+n*.04;i.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])i.box(r,0,a,.24,2.3,.24,t.dark);i.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),i.box(-2,0,-.6,.14,1.4,1.6,t.wood2),i.gable(0,2.3,0,4.4,3.2,1.6,gn(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])i.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);i.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])i.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);if(H.wheel(i,-.4,.95,-.5,.3),H.wheel(i,1.4,.5,-1.1,.5),i.pop(),i.push(1.9,0,1.6,-.5,.95+n*.05),ue.mancinik)i.kit("mancinik",0,0,0,0,1,{ahsap:Xt(t.wood,"ahsap",1.1),demir:Xt("#5a5e64","demir"),saz:Xt("#c0a570","duz"),kaya:Xt("#8b8f92","kaya")});else{for(let r of[-1,1]){i.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])H.wheel(i,r*.78,.42,a,.42);i.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),i.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}i.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),i.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),i.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),i.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),i.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),i.box(0,.75,.85,.6,.5,.5,"#5e5f62")}i.pop(),H.logs(i,-3.2,2,Math.min(4,2+(n>>1)),2.2,.3),i.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])i.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),i.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(i.workers.push([-.6,3.1,It,1]),n>3){i.push(3.4,0,-1.4,.2),i.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])H.wheel(i,r*.6,.34,a,.34);i.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),i.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),i.pop()}},cranny(i,t,e,n){let s=.8+n*.06;i.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";i.kind=e===2?3:1,i.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>i.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),i.kind=0,H.rocks(i,0,-.4,9,2.4,t.stone2,.5),i.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),H.push,i.push(0,0,1.2),H.stones(i,2,1.7,.9,30,t.stone),i.pop(),i.box(0,1.65,1.35,2.4,.26,1.2,t.stone),H.door(i,t,0,0,.05,1.68,0,1,1.35),i.pop(),H.barrel(i,1.7,1.4,.8),H.lamp(i,t,-1.6,1.7,It,1.6),n>2&&H.crate(i,1.9,.5,.5,.5)},treas(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),e===0?We(i,t,0,n,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(We(i,t,1,n,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),H.dome(i,0,3.2,-.4,1.2,t.gold,{n:18})):We(i,t,2,n,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),n>1)for(let a of[-1,1])for(let o of[-1.9,1.2])i.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),i.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),n>3&&(e===1?H.dome(i,a*2.05,3.2,o,.5,t.gold,{n:12}):i.croof(a*2.05,3.15,o,.62,.7,8,gn(t,n)));i.pop(),i.kind=2;let r=14+n*14;i.lathe(-1.9,0,2.5,[[.6+n*.05,0],[.4+n*.04,.2+n*.02],[.12,.4+n*.05],[0,.44+n*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=i.r()*6.28,c=Math.sqrt(i.r())*(.7+n*.06),l=Math.max(.02,(.42+n*.05)*(1-c/(.62+n*.05)));i.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,i.j("#f5c53c",.15),{cap:1})}i.kind=0,i.push(1.7,0,2.5,-.3),i.box(0,0,0,.95,.42,.6,"#7a4a26"),i.kind=2,i.box(0,.4,0,.82,.1,.48,"#f0bd38"),i.kind=0,i.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])i.box(a*.4,0,.01,.08,.44,.64,t.trim);i.pop();for(let a of[-1,1])H.brazier(i,a*1.05,2.3,.85,.8)},rally(i,t,e,n){i.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Ae(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;i.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;i.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}i.em=1.6,i.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),i.em=0,i.fires.push([...i.at(0,.3,0).toArray(),1.7+n*.12]),i.smokes.push(i.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;i.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),i.push(-.55,.16,0,0,1,0,-It/2),i.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop()}let s=1+n;for(let r=0;r<s;r++){let a=It+(r-(s-1)/2)*.52;H.banner(i,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,n-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;i.push(o,0,c,a+It);let l=i.kind;i.kind=4;let u=r%2?"#e8dcc0":t.ban,h=.95,A=1.15,f=1.5;for(let d of[-1,1]){let m=[d*h,0,A],p=[d*h,0,-A],g=[0,f,-A],I=[0,f,A];i.quad(m,p,g,I,i.j(u,.03)),i.quad(I,g,p,m,i.j(u,.03))}i.tri([h,0,-A],[0,f,-A],[-h,0,-A],Ae(u,"#000",.2)),i.tri([-h,0,A],[-.18,0,A],[0,f,A],Ee(u)),i.tri([.18,0,A],[h,0,A],[0,f,A],Ee(u)),i.tri([-.18,0,A-.02],[.18,0,A-.02],[0,f,A-.02],Ee("#2a1c12")),i.kind=l,i.pop()}},trap(i,t,e,n){i.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),i.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+n*3;s++){let r=i.r()*6.28,a=Math.sqrt(i.r())*1.2;i.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+i.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;i.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(i,t,e,n){let s=.85+n*.04;i.push(0,0,0,0,s),We(i,t,e,n,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),i.pop();let r=i.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,u=1.55;r.beam([a,Math.sin(c)*u,Math.cos(c)*u],[a,Math.sin(l)*u,Math.cos(l)*u],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*u,Math.cos(c)*u],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}i.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),i.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),H.logs(i,2.4,1.6,Math.min(5,2+n),2.4,.15),n>1&&H.logs(i,.2,3,Math.min(4,1+n),2,1.6,.17),i.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),i.box(1.6,0,3.4,.9,.5,.5,t.dark),i.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),i.push(1.7,.6,3.4,0,1,0,It/2),i.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),i.pop(),i.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)i.cyl(-1.4+i.r()*1.5,0,2+i.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(i,t,e,n){for(let s=0;s<12;s++)i.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])i.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});i.push(1.6,0,-1,0,.7+n*.035),We(i,t,e===1?1:e,n,0,0,2.8,2.4,1.6,{}),i.pop(),i.push(-.5,0,-1),i.beam([0,0,0],[0,3,0],.26,t.dark),i.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),i.beam([0,2,0],[-1,3.1,0],.1,t.dark),i.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),i.push(-1.6,1.2,-.8,0,1,It/2),i.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop(),H.logs(i,1.7,1.9,Math.min(5,2+n),2.6,1.5),n>2&&H.logs(i,2.9,-.3,3,2,.2),i.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)i.push(-3.4-s*.36,-.42,2.2,0,1,It/2),i.cyl(0,0,0,.17,.17,2.6,6,i.j("#8a5c34",.1),{cap:1,bot:1}),i.pop();H.lamp(i,t,-5.6,1.1,It,1.7)},f2(i,t,e,n){let s="#a2614a";i.push(-.8,0,-.6,0,.85+n*.04),i.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),H.rstones(i,1.55,.8,30,"#ab6a50"),H.arch(i,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),i.fires.push([...i.at(0,.15,1.55).toArray(),.6]),i.smokes.push(i.at(0,3.2,0).toArray()),i.pop();let r=(a,o,c,l)=>{i.push(a,0,o,l);for(let u=0;u<c;u++)for(let h=0;h<4;h++)for(let A=0;A<2;A++)i.box((h-1.5)*.34,u*.19,(A-.5)*.5,.3,.17,.46,s,{j:.16});i.pop()};r(1.6,.4,2+n,.1),r(1.9,1.7,1+n,-.2),n>2&&r(.4,2.3,n,.4),i.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])i.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);i.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,gn(t,n),{kind:e===2?3:1}),r(2.4,-1.6,3,0),i.workers.push([.6,1.1,1.8,1])},f3(i,t,e,n){i.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),i.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),i.push(0,0,0);for(let s of[-1,1])i.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),i.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);i.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),i.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),i.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),i.pop(),i.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),i.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;i.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}i.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1,d:2}),i.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1,d:2}),H.cart(i,1.2,3.1,1.3,"#9c644c"),n>1&&(i.push(-2.6,0,-2,.4,.6+n*.03),We(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop()),i.workers.push([2.2,1.6,1,1]);for(let s=0;s<n;s++)i.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(i,t,e,n){let s=e===1?"#b98a58":"#75777a";i.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])ue.kaya0?i.kit("kaya"+(r*7+o*3+40|0)%4,r,a,o,r*2+o,c*1.04,{kaya:Xt(s,"kaya")}):i.with("kaya",()=>i.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));i.kind=0,i.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])i.box(r*.95,0,1.15,.28,2,.28,t.dark);i.box(0,1.95,1.15,2.5,.3,.34,t.dark),i.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),i.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),i.em=1.2,i.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),i.em=0,i.lamps.push([...i.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])i.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)i.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);i.push(0,.1,2.7),i.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])i.push(r*.38,.16,a,0,1,0,It/2),i.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),i.pop();for(let r=0;r<9;r++)ue.cevher?i.kit(r%3?"kaya"+r%4:"cevher",(i.r()-.5)*.6,.74,(i.r()-.5)*.8,i.r()*6,.2,{kaya:Xt("#6f7f92","kaya"),boya:Xt("#c4d0dc","demir",1.1)}):i.ball((i.r()-.5)*.6,.76,(i.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});i.pop();for(let r=0;r<4+n*3;r++){let a=1.9+(i.r()-.5)*1.1,o=.15+i.r()*.15*n,c=1.9+(i.r()-.5)*1.1;ue.cevher?i.kit(r%3?"kaya"+r%4:"cevher",a,o,c,i.r()*6,.27,{kaya:Xt("#6d7c8f","kaya"),boya:Xt("#c4d0dc","demir",1.1)}):i.ball(a,o,c,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15})}i.workers.push([-1.6,1.8,2.8,1]),n>2&&(i.push(-2.8,0,1.7,.4,.55),We(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop())},f5(i,t,e,n){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];i.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,u=-2.7+o*1.05,h=l+(i.r()-.5)*.2,A=a+i.r()*.45;if(ue.blok0){let f=Math.max(1,Math.round(A/.85));for(let d=0;d<f;d++)i.kit("blok"+(i.r()*3|0),h+(i.r()-.5)*.08,-.2+d*A/f,u+(i.r()-.5)*.1,(i.r()<.5?0:It)+(i.r()-.5)*.08,[1.24,A/f+.02,1.25],{kaya:Xt(s,"kaya",.9+i.r()*.2)})}else i.box(h,-.2,u,1.24,A,1.25,s,{j:.08})}}),i.kind=0,H.rocks(i,0,.9,10,3,s,.35);for(let a=0;a<2+n*2;a++)ue.blok0?i.kit("blok"+a%3,-1.9+a%4*.8,(a/4|0)*.5,2.3,(i.r()-.5)*.1,[.72,.49,.6],{kaya:Xt(Ae(s,"#ffffff",.18),"kaya")}):i.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Ae(s,"#fff",.18),{j:.06,ry:(i.r()-.5)*.1});i.push(2.3,0,1.1,-.5),i.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])i.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);i.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),i.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),i.box(-1.85,1.45,0,.6,.45,.5,Ae(s,"#fff",.2)),H.wheel(i,.1,1,.25,.5),i.pop(),i.workers.push([-.4,1.5,It,1],[.9,1.8,2.6,1]),n>2&&H.cart(i,.8,3.3,1.4,s)},f6(i,t,e,n){ph(i,t,e,n,4.4,3.4,0)},f7(i,t,e,n){ph(i,t,e,n,4.2,3.4,1)},f8(i,t,e,n){ph(i,t,e,n,4.4,3.2,2)}};H.palmPot=(i,t,e)=>{i.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let n=0;n<7;n++){let s=n*.9;i.beam([t,.4,e],[t+Math.sin(s)*.5,.95+n%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function ph(i,t,e,n,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",u=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];i.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,A=.55+n*.09;for(let d=0;d<h;d++){let m=-c+.95+d*(c*2-1.3)/(h-1);if(i.box(0,.04,m,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08}),ue.ekin0){{let g=a===2?1:.95,I=Math.round(o*2/g);for(let x=0;x<I;x++){let y=-o+.6+x*(o*2-1.2)/(I-1);if(a===0&&y<-o+3.2&&m<-c+3||a===1&&y>-1.9&&y<3.8&&m<-c+3.2)continue;let M=Xt(Ae(u[0],u[1],i.r()),"duz",1.05),v=Xt(Ae(Ae(u[0],u[1],i.r()),l,.42),"duz");i.kit(a===2?"ekin1":"ekin0",y,.06,m,(i.r()-.5)*.7+(i.r()<.5?It:0),[1.12,(.62+n*.075)*(.88+i.r()*.24),a===2?.8:.85],{e1:v,e2:a===2?Xt("#c4622c","duz"):M})}}continue}let p=Math.round(o*2/.26*A);for(let g=0;g<p;g++){let I=-o+.25+(g+i.r()*.7)*(o*2-.5)/p;if(a===0&&I<-o+3&&m<-c+3||a===1&&I>-1.7&&I<3.6&&m<-c+3.2)continue;let x=(.55+n*.06)*(.8+i.r()*.4),y=i.r()*3,M=Math.cos(y)*.13,v=Math.sin(y)*.13,C=Ae(u[0],u[1],i.r()),B=Ae(C,l,.5);for(let[w,T]of[[M,v],[-v,M]]){let L=[I-w,.1,m-T],P=[I+w,.1,m+T],O=[I+w*1.25,.1+x,m+T*1.25],N=[I-w*1.25,.1+x,m-T*1.25],K=[0,1,.25],$=i.ao,J=i.kind;i.ao=0,i.kind=2,i.tri(L,P,O,[B,B,C],K,K,K,[0,0,.28]),i.tri(L,O,N,[B,C,C],K,K,K,[0,.28,.28]),i.tri(P,L,N,[B,B,C],K,K,K,[0,0,.28]),i.tri(P,N,O,[B,C,C],K,K,K,[0,.28,.28]),i.ao=$,i.kind=J}}}if(H.fence(i,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),H.fence(i,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)i.push(-o+1.3,0,-c+1.1,.2,.62+n*.03),We(i,t,e,n,0,0,3.2,2.7,1.7,{chim:1}),i.pop(),H.hay(i,o-.8,-c+.5,1);else if(a===1){let d=2.7+n*.3;i.push(0,0,-c+1.2),e===0?i.cyl(0,0,0,1.25,.85,d,8,t.wood2,{j:.12}):(i.cyl(0,0,0,1.3,.9,d,12,t.wall,{j:.04}),e===2&&H.rstones(i,1.28,d,40,t.stone,0,.9)),H.door(i,t,e,0,0,1.22,0,.7,1.15),H.win(i,t,e,0,d*.6,1.05,0,.36,.45),e===1?H.dome(i,0,d,0,.95,t.trim,{n:12}):i.croof(0,d-.05,0,1.2,1.2,12,gn(t,n),{bell:1,kind:e===2?3:1});let m=i.sub([0,d*.97,1.35],[0,0,1],.7);for(let p=0;p<4;p++){m.push(0,0,0,0,1,0,p*It/2+.3),m.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let I=0;I<6;I++)m.box(.24,.55+I*.3,.02,.5,.05,.04,t.wood);let g=m.kind;m.kind=4,m.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),m.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),m.kind=g,m.pop()}if(m.ball(0,0,.05,.16,t.trim,{d:0}),i.beam([0,d*.97,.6],[0,d*.97,1.35],.16,t.dark,{n:6}),n>2){if(i.push(2.5,0,.1),e===0){for(let p=0;p<12;p++){let g=p/12*6.283;i.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}i.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let p of[.5,1.5])i.cyl(0,p,0,.89,.89,.11,12,t.dark);i.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)i.cyl(0,0,0,.82,.8,.6,14,t.stone2),i.cyl(0,.6,0,.8,.78,1.8,14,t.wall),i.cyl(0,2.1,0,.81,.81,.3,14,t.acc),H.dome(i,0,2.4,0,.78,t.wall,{n:14});else{for(let p=0;p<4;p++){let g=p*1.571+.8;i.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}i.with("saz",()=>i.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),i.croof(0,2.25,0,1.15,.65,12,t.low2)}i.pop()}i.pop()}else for(let d=0;d<2+(n>>1);d++)H.hay(i,o-.9-d*1.3,-c+.4,.8);let f=a===1?2.6:1.2;i.beam([f,0,.6],[f,1.7,.6],.08,t.dark),i.beam([f-.55,1.2,.6],[f+.55,1.2,.6],.07,t.dark),i.box(f,.7,.6,.42,.62,.26,t.acc,{tp:.8}),i.box(f-.42,1.08,.6,.4,.2,.18,t.acc),i.box(f+.42,1.08,.6,.4,.2,.18,t.acc),i.ball(f,1.55,.6,.18,"#d8bb7c"),i.cyl(f,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),i.cyl(f,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),i.workers.push([-1.2,c-.4,2.6,1]),n>1&&H.sack(i,1.5,c+.9,.36)}function UC(i,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;i.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),i.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}i.box(0,0,e*.4,.1,1,.1,t.post),i.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),i.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),i.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),H.logs(i,-e*.35,-e*.1,2,1.4,.5,.13),H.crate(i,e*.4,-.2,.45,.3)}function Ca(i,t,e,n,s){let r=!s&&ln(e)&&ma(`${i}_${t}_${ln(e)}`);if(r)return r;let a=wn[t],o=new Ti(i.length*31+i.charCodeAt(0)*7+i.charCodeAt(i.length-1)+t*101);o.workers=[],o.subs=[],o.sub=(u,h,A)=>{let f=new Ti(5);return f.ao=0,o.subs.push({g:f,p:o.at(...u),ax:h,sp:A,m:o.m.clone()}),f};let c=ln(e),l=Hd(i);return o.t=c,l&&(PC(o,a,t,i,n),o.push(0,l,0)),!c&&i[0]!=="f"?(UC(o,a,n*.62),o.workers=[]):(o.skel=!!s,NC[i](o,a,t,Math.max(1,c)),s&&(o.skel=!1,o.fires=[],o.smokes=[],o.workers=[],o.subs=[],H.scaf(o,a,n,Math.min(4.6,Math.max(2.6,o.top*.62))))),o.workers.forEach(u=>u[3]=l+(u[4]||0)),o}var zd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},kC=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],Hd=i=>i==="main"?.34:zd[i]?.2:0;function PC(i,t,e,n,s){let r=kC[e][zd[n]];e===0&&n==="market"&&(r="z0c"),e===1&&n==="embassy"&&(r="z1a"),e===2&&n==="market"&&(r="z2b");let a=Hd(n),o=n==="main"?7.3:s*.94,c=4,l=i.ao,u=Te(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;i.ao=0,i.kind=2;for(let A=0;A<c;A++)for(let f=0;f<c;f++){let d=-o+A*2*o/c,m=d+2*o/c,p=-o+f*2*o/c,g=p+2*o/c,I=Math.max(1,Math.round(2*o/4.6)),x=A/c*I,y=(A+1)/c*I,M=(1-f/c)*I,v=(1-(f+1)/c)*I;i.quad([d,a,g],[m,a,g],[m,a,p],[d,a,p],u,0,[[x,v],[y,v],[y,M],[x,M]])}i.kind=0;for(let[A,f,d]of[[0,o,0],[o,0,It/2],[0,-o,It],[-o,0,-It/2]]){i.push(A,0,f,d);let m=Math.round(2*o/1.05);for(let p=0;p<m;p++){let g=2*o/m;i.with(e===1?r==="z1a"&&p%1===0?"siva":"kumtasi":"kaya",()=>i.box(-o+(p+.5)*g,-.1,-.04,g-.04,a+.08+i.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&n==="main"&&i.box(0,.02,.13,2*o,a*.7,.06,t.trim),i.pop()}if(r==="z2d"){i.em=1.5;for(let[A,f]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let d=0;d<4;d++){let m=d*1.571+.4;i.box(A*o+Math.sin(m)*.13,a-.02,f*o+Math.cos(m)*.13,.15,.05,.15,"#58d66c",{ry:m,j:0})}i.em=0}if(n==="tower"){if(e===1)for(let A=0;A<3;A++)i.box(0,0,o+.55-A*.25,1.7,.08+A*.07,.28,t.stone);else H.rocks(i,0,0,9,o*.1,t.stone,.1);i.with("kaya",()=>{for(let A=0;A<9;A++){let f=A*.7+.3,d=o*(1+i.r()*.15);i.ball(Math.sin(f)*d,.1,Math.cos(f)*d,.28+i.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}i.ao=l}function Vd(i,t,e,n){let s=ln(t)&&ma(`wall_${i}_${ln(t)}`);if(s)return s;let r=wn[i],a=new Ti(77+i),o=ln(t),c=e.n,l=n;a.workers=[],a.subs=[];let u=p=>e.at(p),h=120,A=e.gate,f=[];for(let p=0;p<=h;p++){let g=A+e.gap+(6.28318-2*e.gap)*p/h,I=u(g);f.push([I[0],l(I[0],I[1]),I[1],g])}let d=[.9,2.1,2.5,3,3.4,3.8][o],m=o<3&&i!==1||!o;for(let p=0;p<h;p++){let g=f[p],I=f[p+1],x=I[0]-g[0],y=I[2]-g[2],M=Math.hypot(x,y),v=Math.atan2(-y,x),C=Math.min(g[1],I[1])-.3;if(a.push((g[0]+I[0])/2,C,(g[2]+I[2])/2,v),o)if(m){let B=Math.round(M/.42);for(let w=0;w<B;w++){let T=-M/2+(w+.5)*M/B,L=d+.3+a.r()*.25;a.cyl(T,0,0,.23,.2,L,6,a.j(r.wood,.16)),a.cyl(T,L,0,.2,0,.36,6,r.wood2)}a.box(0,d*.45,-.2,M,.14,.1,r.dark),a.box(0,d*.85,-.2,M,.14,.1,r.dark),a.box(0,d*.45,.22,M,.12,.08,r.dark),o>1&&(a.box(0,d*.62,-.62,M+.05,.12,.8,r.wood2,{j:.1}),a.box(0,.2,-.9,.14,d*.62,.14,r.dark))}else{let B=i===1?r.wall:r.stone,w=2.1;a.box(0,0,0,M+.12,d+.3,w,B,{j:.05,tz:.86,tp:1});for(let L=0;L<(i===1?5:11);L++){let P=(a.r()-.5)*(M-.3),O=.2+a.r()*(d-.3);for(let N of[1,-1])a.r()<.7&&a.box(P,O,N*w/2*(1-.14*O/d),.3+a.r()*.35,.17+a.r()*.15,.1,B,{j:.2})}i===1&&a.box(0,d*.78,0,M+.1,.16,w*.96,r.trim),a.box(0,d+.28,0,M+.1,.12,w*.95,i===1?r.stone:r.stone2);let T=Math.max(1,Math.round(M/.8));for(let L=0;L<T;L++){let P=-M/2+(L+.5)*M/T;i===0?(a.cyl(P-.2,d+.3,w*.38,.16,.13,.85,5,a.j(r.wood,.15)),a.cyl(P-.2,d+1.15,w*.38,.13,0,.25,5,r.wood2),a.cyl(P+.18,d+.3,w*.38,.16,.13,.75,5,a.j(r.wood,.15)),a.cyl(P+.18,d+1.05,w*.38,.13,0,.25,5,r.wood2)):i===1?a.box(P,d+.36,w*.38,.44,.5,.26,B,{tp:.7}):a.box(P,d+.36,w*.38,.5,.42,.3,B,{j:.12})}a.box(0,d+.36,-w*.4,M,.3,.1,i===1?B:r.wood,{})}else if(a.box(-M/2,0,0,.16,1.3,.16,r.wood2,{j:.15}),p%9)for(let B of[.7,1.1])a.box(0,B,0,M,.1,.08,r.wood2,{j:.12});a.pop()}if(o){let p=o<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let g of p){let I=g/8*6.28318,x=u(I),y=l(x[0],x[1])-.3;if(a.push(x[0],y,x[1],0),m)Wn(a,r,0,2,0,0,.95,d+1.5,{fire:1});else if(i===0){a.cyl(0,0,0,1.45,1.3,d+1.3,12,r.stone,{j:.08}),H.rstones(a,1.42,d+1.2,54,r.stone,0,1.3),a.cyl(0,d+1.2,0,1.6,1.6,.2,12,r.dark,{cap:1});for(let M=0;M<8;M++){let v=M/8*6.283;a.box(Math.sin(v)*1.35,d+1.4,Math.cos(v)*1.35,.16,1.1,.16,r.dark)}a.cyl(0,d+1.4,0,1.45,1.45,.45,12,r.wood,{j:.12}),a.croof(0,d+2.4,0,2,1.7,18,r.roof,{bell:1}),H.flag(a,0,d+4.6,0,1.1,.5,r.ban,.5),a.beam([0,d+3.9,0],[0,d+4.9,0],.07,r.trim),a.lamps.push([...a.at(0,d+1.9,0).toArray(),1.1])}else Wn(a,r,i,o,0,0,i===1?1.35:1.3,d+(i===1?2.2:1.5),{wall:1});a.pop()}}if(o){let p=u(A),g=l(p[0],p[1])-.3,I=2.2;a.push(p[0],g,p[1]);let x=m?r.wood:i===1?r.wall:r.stone,y=d+1.6;for(let M of[-1,1]){if(a.push(M*(I+.5),0,0),i===2&&!m)a.cyl(0,0,0,1.45,1.25,y,14,x,{j:.08}),H.rstones(a,1.42,y,60,x,0,1.25),a.cyl(0,y,0,1.5,1.5,.25,14,r.wood2,{cap:1}),H.brazier(a,0,0,.5,1.5,y+.2);else{if(a.box(0,0,0,2.2,y,2.3,x,{j:.04,tp:.94}),m)for(let v=0;v<6;v++)for(let C of[-1.12,1.12])a.box(-.95+v*.38,0,C,.3,y,.14,r.wood2,{j:.14});else H.stones(a,2.2,y,2.3,i===1?26:60,x);if(i===1&&!m)a.box(0,y-.7,0,2.24,.2,2.34,r.trim),H.crenel(a,2,2.1,y,x),H.dome(a,0,y,0,.72,r.gold,{n:14});else{a.box(0,y,0,2.5,.16,2.6,r.wood2);for(let v of[-1,1])for(let C of[-1,1])a.box(v*1.05,y,C*1.1,.16,1.2,.16,r.dark);for(let v of[-1.2,1.2])a.box(0,y+.1,v,2.4,.5,.1,r.wood);a.croof(0,y+1.2,0,1.95,1.5,16,m?r.low:r.roof,{bell:1,kind:1})}}H.cloth(a,0,y-.5,1.32,1,2,r.ban,r.trim),a.pop(),H.brazier(a,M*1.75,2.3,1.1,1.1,.3)}a.box(0,2.6,0,I*2-.8,y-2.9,1.5,x,{bot:1,j:.03}),i===0||m?a.gable(0,y-.3,0,I*2-1,2,1.1,m?r.low:r.roof,{trim:r.trim,e:.25}):H.crenel(a,I*2-1,1.4,y-.3,x);for(let M of[-1,1]){a.push(M*(I-.75),.3,-.7,M*-1.25);for(let v=0;v<4;v++)a.box(-M*(.2+v*.34),0,0,.32,2.35,.12,r.door,{j:.12});a.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),a.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),a.pop()}for(let M=0;M<6;M++)a.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");a.pop()}return a}var mh=Ie,Kd="vec3 CustomToneMapping( vec3 color ) { return color; }";mh.tonemapping_pars_fragment.includes(Kd)&&(mh.tonemapping_pars_fragment=mh.tonemapping_pars_fragment.replace(Kd,`vec3 CustomToneMapping( vec3 color ) {
  vec3 c = ACESFilmicToneMapping( color * vec3( 1.02, 1.0, .985 ) ); float l = dot( c, vec3( .2126, .7152, .0722 ) );
  c = mix( vec3( l ), c, 1.13 ); c *= mix( vec3( .955, .985, 1.06 ), vec3( 1.03, 1.0, .955 ), smoothstep( .02, .62, l ) ); c = pow( max( c, 0. ), vec3( .955 ) ) ; return clamp( c, 0., 1. ); }`));var Yd=(i,t=.95)=>{i.toneMapping=Ja,i.toneMappingExposure=t};var OC=["#e8b48a","#c98c5c","#dfa87c"],Ih=class extends Ti{part(t,e){let n=this.fxv;this.fxv=t,e(),this.fxv=n}tri(t,e,n,s,r,a,o){let c=this.fxv||0;super.tri(t,e,n,s,r,a,o,[c,c,c])}};function GC(i,t){let e=new Ih(3+t),n=wn[t],s=n.ban,r=OC[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=Jt.duz;let c=(d,m)=>{for(let[p,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(p*.11,.1,0,.15,.44,.17,d,{j:0}),e.box(p*.11,0,.03,.17,.13,.27,m,{j:0})})},l=(d,m,p)=>{for(let[g,I,x]of[[-1,3,m],[1,4,p]])e.part(I,()=>{e.box(g*.3,.62,0,.13,.38,.15,d,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),x&&x(g*.3)})},u=(d=1.3)=>{e.ball(0,d,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,d-.03,.19,.05,.06,.05,Ae(r,"#a05a30",.3),{j:0})},h=(d,m=o)=>{e.box(0,.5,0,.42,.56,.28,d,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,m,{j:0})},A=(d=1.36)=>{if(t===0)e.cyl(0,d,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,d-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,d-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,d-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,d+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,d,0,.23,.1,.2,9,a,{cap:1});for(let m of[-1,1])e.beam([m*.2,d+.06,0],[m*.36,d+.16,0],.08,"#efe6cf"),e.beam([m*.36,d+.16,0],[m*.38,d+.34,0],.06,"#efe6cf",{tp:.3})}},f=d=>{e.push(d-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,n.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(i==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.56,.05],[d,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(d,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),u(),A(),e.box(0,.62,-.19,.4,.5,.04,Ae(s,"#000",.2),{j:0});else if(i==="spr")c("#6d5a45",o),h(Ae(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.1,.12],[d,1.95,.12],.05,"#8a5c34"),e.box(d,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(d,1.7,.12,.02,.2,.02,s,{j:0})}),u(),A();else if(i==="arc"){c("#7d6a4c","#5b3f28"),h(Ae(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",d=>{for(let p=0;p<6;p++){let g=(p/6-.5)*2.4,I=((p+1)/6-.5)*2.4;e.beam([d,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[d,.62+Math.sin(I)*.55,.1+Math.cos(I)*.24],.05,"#7a4a24")}e.beam([d,.11,.18],[d,1.13,.18],.015,"#efe6cf")}),u(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let d=0;d<3;d++)e.beam([-.1+d*.04,1.1,-.22],[-.16+d*.05,1.28,-.23],.03,"#f3e6c6")}else if(i==="cav"){let d=["#8a5a34","#c9b190","#5a3a26"][t],m=Ae(d,"#1c120a",.55);for(let[p,g,I]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(I,()=>{e.beam([p,.78,g],[p,.1,g],.15,d,{tp:.7}),e.box(p,0,g+.02,.15,.13,.18,m,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,d,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,d,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,d,{d:.27,tp:.7});for(let p of[-1,1])e.box(p*.07,1.78,.92,.05,.14,.05,d,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,m,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,m),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,n.trim,{j:0}),e.push(0,.72,-.05);for(let p of[-1,1])e.box(p*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),f(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),u(),A(),e.pop()}else if(i==="sheep"){for(let[d,m,p]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(p,()=>e.box(d,0,m,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let d=+i[1];e.kind=9,d===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),d===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,d===2?m=>{e.kind=0,e.beam([m,.56,-.2],[m,.56,.55],.05,"#8a5c34"),e.box(m,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,u(),d===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function zC(i,t,e,n,s){let r=new Li(t,e,n),a=new Float32Array(n*4);return t.setAttribute("an",new ri(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(ur),r.count=0,r.receiveShadow=!0,i.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var Wd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},qd={},HC=i=>qd[i]||(qd[i]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new St(i)));function Jd(i,t,e,{blobG:n,blobM:s,quad:r,WALL:a,HS:o,asker:c,yas:l,YOLLAR:u=[]}){let h=Sn(5+t),A=[],f=new de,d=new ze,m=new Y(0,1,0),p=new Y,g=new Y,I={},x={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let G in x){let j=GC(G,t);G[0],I[G]=zC(i,j,e,x[G]),I[G].list=[]}let y=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],M=new St,v=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],C=G=>{let j=[],ct=0;for(let dt=0;dt<G.length;dt++){let Tt=G[dt],tt=G[(dt+1)%G.length],xt=Math.hypot(tt[0]-Tt[0],tt[1]-Tt[1]);j.push([Tt,tt,xt,ct]),ct+=xt}return{o:j,s:ct}},B=v.map(C),w=(G,j)=>{j=(j%G.s+G.s)%G.s;for(let[ct,dt,Tt,tt]of G.o)if(j<=tt+Tt){let xt=(j-tt)/Tt;return[ct[0]+(dt[0]-ct[0])*xt,ct[1]+(dt[1]-ct[1])*xt,Math.atan2(dt[0]-ct[0],dt[1]-ct[1])]}return[G.o[0][0][0],G.o[0][0][1],0]},T=(G,j)=>(I[G].list.push(j),A.push(j),j.k=G,j.ph=h()*6.28,j.s=j.s||1,j),L=1.12;for(let G=0;G<34;G++){let j=B[G%B.length];T(["v0","v1","v0"][G%3],{lp:j,d:h()*j.s,v:(.9+h()*.5)*(h()<.5?1:-1),off:(h()-.5)*1.1,s:L*(.94+h()*.1),c:y[G%5]})}for(let G of u){let j=C([...G.p,...G.p.slice(1,-1).reverse()]);for(let ct=0;ct<G.n;ct++)T("v0",{lp:j,d:j.s*(ct+h()*.5)/G.n,v:G.y==="araba"?1.05:1.2+h()*.15,off:.55,s:L,c:y[(ct+G.p.length)%5],yuk:G.y})}for(let G=0;G<16;G++){let j=G>>1,ct=G%2?.62:-.62;T(G<4?"cav":G<10?"inf":"spr",{lp:B[0],d:-(j*(G<4?2.3:1.35))-(G>=4?1.9:0)+20,v:1.55,off:ct,s:G<4?1.2:1.25,sync:1})}for(let G=0;G<20;G++)T(G<12?"inf":"arc",{x:-20+G%4*1.35-(G<12,0),z:28.4+(G>>2)*1.25,ry:0,drill:G<12?1:0,s:1.22,sync:1});for(let G=0;G<9;G++)T("cav",{x:-31.4+G%3*1.9,z:28.6+(G/3|0)*2.5,ry:0,s:1.15});for(let G=0;G<12;G++)T("spr",{x:15.6+G%4*1.35,z:28.6+(G>>2)*1.35,ry:0,s:1.22,sync:1});for(let G=0;G<18;G++){let j=(G+.5)/18*6.283,ct=a.at(j);Math.abs(ct[0])<6&&ct[1]>30||T(G%3?"spr":"arc",{wall:j,v:.0022*(G%2?1:-1),s:1.15})}for(let G of[-1,1])T("spr",{x:G*2.1,z:40.4,ry:0,s:1.25}),T("inf",{x:G*3.3,z:7.9,ry:0,s:1.25});for(let G=0;G<8;G++)T("sheep",{x:24.5+h()*8.5,z:26.5+h()*7.5,ry:h()*6,s:1,gr:1});let P=0,O=[],N=300,K=new Float32Array(N*4);n.index=r.index,n.setAttribute("position",r.attributes.position),n.setAttribute("uv",r.attributes.uv),n.setAttribute("ip",new ri(K,4));let $=new pe(n,s);$.frustumCulled=!1,$.renderOrder=2,i.add($);let J=0;return{workers(G){I.v2.list=I.v2.list.filter(j=>!j.wk),A.splice(0,A.length,...A.filter(j=>!j.wk)),G.forEach(([j,ct,dt,Tt,tt],xt)=>T("v2",{x:j,z:ct,ry:dt,y:Tt,tar:tt,wk:1,s:L,c:y[xt%5]}))},wallH(G){J=G},tick(G,j){let ct=0;l&&l.bas();for(let dt in I){let Tt=I[dt],tt=Tt.list,xt=Wd[dt]&&c?c(Wd[dt]):null;if(Tt.m.count=xt?0:tt.length,xt&&xt.bas(),tt.forEach((st,Vt)=>{let wt=st.x,Yt=st.z,he=st.ry||0,zt=st.y||0,me=0,ye=0,ie=0;if(st.lp){st.d+=st.v*j;let Ot=w(st.lp,st.d),ve=st.v<0?Math.PI:0;st.a==null&&(st.a=Ot[2]+ve);let Ce=Ot[2]+ve-st.a;Ce=Math.atan2(Math.sin(Ce),Math.cos(Ce)),st.a+=Ce*Math.min(1,j*5),he=st.a,wt=Ot[0]+Math.cos(Ot[2])*st.off,Yt=Ot[1]-Math.sin(Ot[2])*st.off,me=.55,ie=Math.abs(st.v)*(dt==="cav"?4.6:5.6)}else if(st.wall!=null){st.wall+=st.v*j;let Ot=a.at(st.wall),ve=a.at(st.wall+.002*Math.sign(st.v));Math.abs(Ot[0])<6&&Ot[1]>30&&(st.v=-st.v),wt=Ot[0],Yt=Ot[1],he=Math.atan2(ve[0]-Ot[0],ve[1]-Ot[1]),zt=J,me=.4,ie=5}else if(st.wk){if(ye=1,st.yr=0,st.tar){let Ot=(G+st.ph*4)/8,ve=Math.floor(Ot),Ce=Ot-ve,He=[0,1,2,3,2,1],Ge=He[ve%6],ci=He[(ve+1)%6],Ii=Ce<.7?0:(Ce-.7)/.3;wt+=(Ge+(ci-Ge)*Ii-1.5)*1.25,Ii&&(st.yr=1,ye=0,me=.5,ie=5,he=ci>Ge?1.571:-1.571)}}else st.drill?ye=.7:st.gr&&(me=0);if(zt+=st.wk||st.drill||st.lp?0:Math.abs(Math.sin(G*1.6+st.ph))*.02,xt){let Ot=st.ph*.4,ve=st.wk?0:st.drill||dt==="arc"&&!st.lp&&st.wall==null?(G+(st.drill?0:(Vt>>2)*.35))%2.5:9;xt.ekle(wt,(st.y||0)+(st.wall!=null?J:0)+.04,Yt,he,st.s*.86,st.yr?"yur":st.wk?"sal":st.lp||st.wall!=null?"yur":ve<1.35?"sal":st.drill?"haz":"dur",st.lp||st.wall!=null?G*Math.max(.75,Math.abs(st.v)*.62)+(st.sync?0:Ot):st.wk?G+st.ph:ve<1.35?ve:G+Ot,st.c?HC(st.c):null)}st.yuk&&l&&l.ekle(st,wt,Yt,he,G),xt||Tt.m.setMatrixAt(Vt,f.compose(p.set(wt,zt+.04,Yt),d.setFromAxisAngle(m,he),g.setScalar(st.s)));let Ue=st.sync?0:st.ph;Tt.an[Vt*4]=Ue,Tt.an[Vt*4+1]=ie,Tt.an[Vt*4+2]=me,Tt.an[Vt*4+3]=ye,st.c&&!st.cs&&Tt.m.setColorAt(Vt,M.set(st.c)),ct<N&&zt<1&&(K[ct*4+3]=zt+.1,K[ct*4]=wt+.12,K[ct*4+1]=Yt-.06,K[ct*4+2]=(dt==="cav"?2.1:1.05)*st.s,ct++)}),xt){xt.son();continue}Tt.m.instanceMatrix.needsUpdate=!0,Tt.attr.needsUpdate=!0,Tt.m.instanceColor&&(Tt.m.instanceColor.needsUpdate=!0)}l&&l.son(),n.instanceCount=ct,n.attributes.ip.needsUpdate=!0},dispose(){for(let G in I)i.remove(I[G].m),I[G].m.geometry.dispose(),I[G].m.dispose();i.remove($)}}}var Ch=Math.PI,Zd=[{y:"kutuk",p:[[-11.2,-15.6],[-8.6,-15],[-8.4,-8.4],[8.4,-8.4],[8.4,14.2],[23.6,14.2],[23.6,12.6]],n:3},{y:"cuval",p:[[-20,-24.6],[-8.8,-23.6],[-8.4,-8.4],[8.4,-8.4],[8.4,14.2],[13.2,14.2],[13.2,16.2]],n:3},{y:"tas",p:[[29.4,-14.6],[34.6,-12.8],[34.6,1.2],[34.6,14.2],[25.2,14.2],[25.2,12.6]],n:3},{y:"sepet",p:[[14,-26],[14,-24.4],[1.4,-24.4],[1.4,-8.4],[8.4,-8.4],[8.4,14.2],[22.4,14.2],[22.4,12.6]],n:2},{y:"araba",p:[[14,13.2],[14,14.2],[6.9,14.2],[6.9,23.6],[2.8,27.4],[2.6,35.5]],n:2},{y:"araba",p:[[30,-14.4],[34.6,-12.6],[34.6,14.2],[26.4,14.2],[26.4,12.8]],n:1}],Xd={kutuk:i=>{i.mat=Jt.kabuk;for(let[t,e]of[[-.1,0],[.1,0],[0,.17]])i.beam([t-.75,e,0],[t+.75,e,0],.19,"#7a5638",{n:7});i.mat=Jt.duz;for(let t of[-1,1])for(let[e,n]of[[-.1,0],[.1,0],[0,.17]])i.beam([e+t*.75,n,0],[e+t*.76,n,0],.17,"#d9ae74",{n:7})},cuval:i=>{i.mat=Jt.kumas,i.ball(0,.05,0,.33,"#cdb27c",{d:2,sy:.82,rough:.08,smooth:1,j:.04}),i.ball(.28,.12,0,.1,"#b89a62",{d:1,j:0}),i.mat=Jt.duz,i.beam([.21,.03,0],[.21,.2,0],.06,"#6d4a2a",{n:5})},tas:i=>{i.mat=Jt.kaya,i.box(0,-.12,0,.62,.36,.44,"#a5a9ad",{j:.06,tp:.94}),i.mat=Jt.duz;for(let t of[-.16,.16])i.box(t,-.14,0,.05,.4,.47,"#6d4a2a",{j:0})},sepet:i=>{i.mat=Jt.saz,i.cyl(0,-.2,0,.22,.31,.46,9,"#b88a48",{cap:1}),i.mat=Jt.duz;for(let t=0;t<6;t++)i.ball(Math.sin(t*1.05)*.17,.26,Math.cos(t*1.05)*.17,.11,"#a2583a",{d:1,j:.1,rough:.12});i.ball(0,.31,0,.13,"#b0654a",{d:1,j:.1,rough:.12})},araba:i=>{i.mat=Jt.kalas,i.box(0,.52,0,.86,.07,1.25,"#8a6440",{j:.05});for(let t of[-1,1])i.box(t*.44,.56,0,.06,.34,1.25,"#7a5636",{j:.06}),i.beam([t*.3,.56,-.6],[t*.3,.82,-1.35],.07,"#5e3f26");for(let t of[-1,1])i.box(0,.56,t*.62,.86,.32,.06,"#7a5636",{j:.06});i.mat=Jt.kumas;for(let[t,e,n,s]of[[-.2,.78,.3,.28],[.2,.76,.26,.27],[-.18,.77,-.25,.27],[.2,.79,-.28,.28],[0,1.05,0,.28]])i.ball(t,e,n,s,"#cdb27c",{d:1,sy:.8,rough:.08,smooth:1,j:.06});i.mat=Jt.ahsap,i.beam([-.56,.36,.1],[.56,.36,.1],.07,"#4a3222")},teker:i=>{i.mat=Jt.ahsap;for(let t=0;t<10;t++){let e=t*Ch/5,n=e+Ch/5;i.beam([0,Math.sin(e)*.34,Math.cos(e)*.34],[0,Math.sin(n)*.34,Math.cos(n)*.34],.08,"#5e3f26"),t%2&&i.beam([0,0,0],[0,Math.sin(e)*.33,Math.cos(e)*.33],.05,"#7a5636")}i.beam([-.07,0,0],[.07,0,0],.13,"#3d3a38",{n:6})}};function jd(i,t,{U:e,HU:n,spr:s}){let r=new de,a=new ze,o=new ze,c=new Y,l=new Y(1,1,1),u=new Y(0,1,0),h=new Y(1,0,0),A={};for(let I in Xd){let x=new Ti(9);x.ao=0,Xd[I](x);let y=new Li(x.done(),t.inst,I==="teker"?6:4);y.count=0,y.frustumCulled=!1,y.receiveShadow=!0,y.instanceMatrix.setUsage(ur),i.add(y),A[I]=y}let f=22,d=new Ji,m=new Float32Array([0,0,.5,0,0,-.35,1,0,-.1,0,0,.5,0,0,-.35,-1,0,-.1,1,0,-.1,.55,0,.28,0,0,.5,-1,0,-.1,-.55,0,.28,0,0,.5]);d.setAttribute("position",new we(m,3));let p=new Float32Array(f*4);for(let I=0;I<f;I++){let x=I<13?0:1,y=x?I-13:I,M=y%2?1:-1,v=y+1>>1;p.set([x,M*v*1.9+Math.sin(I*7.1)*.5,-v*1.7+Math.cos(I*5.3)*.5,I*.73],I*4)}d.setAttribute("ip",new ri(p,4)),d.instanceCount=f;let g=new pe(d,new Si({uniforms:{uT:e.time,uN:e.night},side:Se,vertexShader:"attribute vec4 ip; uniform float uT; varying float vS; void main(){ float w=ip.x<.5?.105:-.085, a=uT*w+ip.x*2.4, R=ip.x<.5?22.:34.; vec2 m=ip.x<.5?vec2(4.,-6.):vec2(-8.,10.); float d=sign(w); vec3 ile=vec3(-sin(a)*d,0.,cos(a)*d), yan=vec3(cos(a),0.,sin(a)); float sz=smoothstep(-.1,.5,sin(uT*.5+ip.w*.5)); float k=sin(uT*(8.+ip.w*.12)+ip.w*4.)*.75*sz+.12; vec3 p=position; p.y+=abs(p.x)*k; p.x*=1.-.25*abs(k); vec3 c=vec3(m.x,17.+ip.x*5.,m.y)+yan*(R*(1.+.18*sin(uT*.11+ip.x*3.)))+ile*ip.z*(1.+.15*sin(uT*.6+ip.w))+yan*ip.y; c.y+=sin(uT*.7+ip.w*2.)*.5; vec3 q=c+(yan*p.x+ile*p.z+vec3(0.,p.y,0.))*.5; vS=.5+.5*abs(position.x); gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }",fragmentShader:`varying float vS; uniform float uN; void main(){ gl_FragColor=vec4(mix(vec3(.74,.75,.76),vec3(.20,.21,.24),smoothstep(.75,1.,vS))*mix(1.,.3,uN),1.);
#include <colorspace_fragment>
}`}));return g.frustumCulled=!1,i.add(g),{bas(){for(let I in A)A[I].count=0},ekle(I,x,y,M,v){let C=A[I.yuk];if(!C||C.count>=C.instanceMatrix.count)return;let B=I.yuk==="araba",w=I.d%I.lp.s<I.lp.s/2;if(!B&&!w)return;let T=Math.sin(M),L=Math.cos(M),P=B?1.62:-.3,O=B?.04:1.42+Math.abs(Math.sin(v*5.2+I.ph))*.045;if(a.setFromAxisAngle(u,M),B||a.multiply(o.setFromAxisAngle(h,.25)),C.setMatrixAt(C.count++,r.compose(c.set(x+T*P,O,y+L*P),a,l)),B){let N=A.teker;for(let K of[-.54,.54])a.setFromAxisAngle(u,M).multiply(o.setFromAxisAngle(h,v*I.v/.38)),N.setMatrixAt(N.count++,r.compose(c.set(x+T*(P+.1)+L*K,.4,y+L*(P+.1)-T*K),a,l))}},son(){for(let I in A)A[I].visible=A[I].count>0,A[I].instanceMatrix.needsUpdate=!0;g.visible=e.night.value<.55&&n.uYg.value<.35}}}var VC={};function $d(i,t,e,n){let s=wn[i],r=VC[i]||=(()=>{let A=f=>{let d=new Ti(3);return d.ao=0,f(d),d.done()};return{d:A(f=>{f.mat=Jt.ahsap,f.beam([0,0,0],[0,1,0],.26,s.dark)}),a:A(f=>{f.mat=Jt.ahsap;for(let[d,m]of[[.8,0],[-.8,0],[0,.8],[0,-.8]])f.beam([d,0,m],[0,.95,0],.13,s.dark);f.box(0,0,0,1.7,.1,.2,s.dark),f.box(0,0,0,.2,.1,1.7,s.dark)}),k:A(f=>{f.mat=Jt.ahsap,f.beam([0,0,-1.3],[0,.55,2.7],.2,s.wood2||s.wood),f.beam([0,-.75,0],[0,.3,1.5],.12,s.dark),f.mat=Jt.kaya,f.box(0,-.3,-1.25,.55,.5,.5,s.stone,{j:.08}),f.mat=Jt.demir,f.cyl(0,.4,2.62,.12,.12,.14,8,"#6a6e74",{cap:1,bot:1})}),i:A(f=>{f.mat=Jt.duz,f.beam([0,0,0],[0,-1,0],.045,"#cdb27c")}),t:A(f=>{f.mat=Jt.kaya,f.box(0,-.46,0,.62,.42,.5,"#a5a9ad",{j:.06}),f.mat=Jt.duz;for(let d of[-.18,.18])f.beam([d,-.02,0],[0,.24,0],.04,"#cdb27c");f.box(-.18,-.48,0,.05,.46,.53,"#8a6a42",{j:0}),f.box(.18,-.48,0,.05,.46,.53,"#8a6a42",{j:0})})}})(),a=new Zi,o=(A,f)=>{let d=new pe(A,n);return d.userData.ortak=1,d.castShadow=!1,d.receiveShadow=!0,f.add(d),d},c=new Zi,l=e+1.5;a.position.set(t*.98,0,t*.98),o(r.d,a).scale.y=l,o(r.a,a),c.position.y=l-.1,a.add(c),o(r.k,c);let u=o(r.i,c),h=o(r.t,c);return u.position.set(0,.5,2.62),h.position.set(0,0,2.62),{o:a,kare(A){let f=A/11%1,d=f<.4?f/.4:f<.55?1:f<.7?1-(f-.55)/.3:f<.85?.5-(f-.7)/.3:0,m=d*d*(3-2*d),p=f>.4&&f<.55?(f-.4)/.15:f>=.55&&f<.7?1:f>=.7&&f<.85?1-(f-.7)/.15:0,g=p*p*(3-2*p);c.rotation.y=.5-Ch*.75*0-g*2.6+Math.sin(A*.8)*.02;let I=.9+(l-1.4)*(1-m);u.scale.y=I,h.position.y=.5-I-.24,h.rotation.y=Math.sin(A*.9)*.3,h.visible=f<.57||f>.93}}}var Al=class extends ns{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new bs;t.deleteAttribute("uv");let e=new Ss({side:Ni}),n=new Ss,s=new Ds(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Li(t,n,6),o=new Hi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new pe(t,_a(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new pe(t,_a(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new pe(t,_a(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new pe(t,_a(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let A=new pe(t,_a(20));A.position.set(3.235,11.486,-12.541),A.scale.set(2.5,2,.1),this.add(A);let f=new pe(t,_a(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function _a(i){return new di({color:0,emissive:16777215,emissiveIntensity:i})}var KC=null,ip=i=>KC||=new ha(i).fromScene(new Al,.03).texture,tn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new Y(0,1,0)}},tp=null,ul=i=>tp||=(async()=>{let[t,e=""]=i.split(/canli\.webp(?:\?v=)?/);if(mr(1))try{tn.tC.value=await Yn(t,"canli",e,!1);return}catch(n){console.warn("HD birlik dokusu a\xE7\u0131lamad\u0131",n)}await YC(i)})().catch(t=>{throw tp=null,t});async function YC(i){if(tn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+i)),l.src=i}),e=512,n=document.createElement("canvas"),s=n.getContext("2d",{willReadFrequently:!0});n.width=n.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new vn(r,e,e,12);a.format=Ke,a.wrapS=a.wrapT=rn,a.minFilter=ai,a.magFilter=Le,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,tn.tC.value=a}async function Ea(i){let t=await fetch(i);if(!t.ok)throw new Error("model y\xFCklenemedi: "+i);let e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),WC(e)}function WC(i){let t=new DataView(i),e=t.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,e))),s=8+e,r=(u,h)=>{let[A,f]=n.off[u];return new h(i.slice(s+A,s+A+f*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",n.i32?Uint32Array:Uint16Array)};if(n.uv&&(a.uv=r("uv",Uint16Array)),!n.fr)return{H:n,g:a};let o=r("an",Uint16Array),c=n.nb*3,l=new Mn(o,c,n.fr,Ke,li);return l.minFilter=l.magFilter=Le,l.generateMipmaps=!1,l.needsUpdate=!0,{H:n,g:a,tb:l}}var _h=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec4 iD; attribute vec4 iE; varying float vSm; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
/* ayak yerle\u015Ftirme: her ayak alt\u0131ndaki e\u011Fime oturur, g\xF6vde dik kal\u0131r (iD: e\u011Fim x, z, bacak boyu) */ vec3 bas(vec3 w){ w.y+=dot(iD.xy,w.xz)*(iD.z>0.?1.-smoothstep(iD.z*.1,iD.z,w.y):1.); return w; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,Eh=`vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw; mat3 HB=mat3(1.); vSm=0.;
if(abs(iE.x)>.01){ /* bak\u0131\u015F: ba\u015F hedefe d\xF6ner */ vec3 jj=floor(rb.xyz*255.+.5); float hw=dot(vec3(equal(jj,vec3(5.))),rw.xyz)/kw; if(hw>.01){ vec3 pv=(kem(5.,iB.y)*vec4(0.,1.53,0.,1.)).xyz; HB=don(iE.x*hw); q=pv+HB*(q-pv); } }
if(iE.y>.01){ /* nesne ba\u015F\u0131na hareket bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 uzuv ve silah geride kalan y\xFCzlerinden ge\xE7en kareye uzar */ vec3 q9=(isk(iB.y-iE.y)*vec4(bp,1.)).xyz/kw,dv=q9-q; float dl=length(dv); if(dl>.05){ float tk=smoothstep(-.1,.7,dot(normalize(mat3(K)*rn.xyz),dv)/dl)*smoothstep(.05,.2,dl); q+=dv*tk*min(1.,.65/dl); vSm=tk*smoothstep(.1,.4,dl); } }`,np={v:i=>i.replace("#include <common>",`#include <common>
`+_h).replace("#include <beginnormal_vertex>",Eh+`
vec3 objectNormal=Y*(HB*(mat3(K)*rn.xyz));`).replace("#include <begin_vertex>","vec3 transformed=bas(Y*q*iB.x)+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},sp=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function qC(i,{gl:t="#ff7a20",ts:e,kb:n=.05,boya:s=0}={}){let r={tB:{value:i.tb},uQ:{value:new Fe(...i.H.lo,i.H.s)},uW:{value:new le(i.H.nb*3,i.H.fr)},uGl:{value:new St(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new di({shadowSide:Se});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,tn),c.vertexShader=np.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+sp).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${n.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+n;let o=new as({depthPacking:la,side:Se});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+_h).replace("#include <begin_vertex>",Eh+"vec3 transformed=bas(Y*q*iB.x)+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var JC=`vec3 pnG(vec3 p,vec3 N,vec2 u,float k){ vec3 q0=dFdx(p),q1=dFdy(p); vec2 s0=dFdx(u),s1=dFdy(u); vec3 a=cross(q1,N),b=cross(N,q0); vec3 t=a*s0.x+b*s1.x,c=a*s0.y+b*s1.y; float d=max(dot(t,t),dot(c,c)); if(d<=0.)return N; float e=inversesqrt(d); vec3 m=texture2D(tUn,u).xyz*2.-1.; m.xy*=k; return normalize(t*(m.x*e)+c*(m.y*e)+N*m.z); }
`;function XC(i,{tU:t=null,tUn:e=null,gl:n="#ffb347",kb:s=.01,ts:r,dz:a=null}={}){a&&(e=1);let o={tB:{value:i.tb},uQ:{value:new Fe(...i.H.lo,i.H.s)},uW:{value:new le((i.nb??i.H.nb)*3,i.fr??i.H.fr)},uGl:{value:new St(n)},uTs:{value:r||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:a?a.a:{value:t},tUn:a?a.n:{value:e}},c=A=>a?A.replace("vI.rgb*dot(al,vec3(.4))*2.6","vI.rgb*dot(al,vec3(.4))*4.4").replace("uniform sampler2D tU,tUn;","uniform highp sampler2DArray tU,tUn; flat varying float vLy;").replaceAll("texture2D(tU,vUg)","texture(tU,vec3(vUg,vLy))").replaceAll("texture2D(tUn,u)","texture(tUn,vec3(u,vLy))"):A,l=!!i.H.uv,u=new Ss({shadowSide:Se,alphaToCoverage:!!(t||a),side:Se,roughness:.8,metalness:0});u.onBeforeCompile=A=>{Object.assign(A.uniforms,o,tn),A.vertexShader=np.v(A.vertexShader),l&&(A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;"+(a?" vLy=floor(rw.w*255.+.5);":""))),a&&(A.vertexShader=A.vertexShader.replace("varying vec2 vUg;","varying vec2 vUg; flat varying float vLy;")),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU,tUn; varying vec2 vUg; varying float vSm; float gR,gMt;
`+(l&&e?JC:"")+sp).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${l?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a); diffuseColor.a*=1.-.62*vSm;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?${l&&e?"(gM>14.5&&gM<15.5?normalize(vNormal):pnG(-vViewPosition,normalize(vNormal),vUg,gM<12.5?.8:gM>13.5&&gM<14.5?.9:1.15))":"normalize(vNormal)"}:kab(-vViewPosition,normal,gTx.g,gM>9.5?${(s*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(s*.5).toFixed(4)}:${(s*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); }  totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;"),A.fragmentShader=A.fragmentShader.replace("#include <opaque_fragment>",`if(gM>11.5&&gM<12.5){ /* deri alt\u0131nda da\u011F\u0131lan \u0131\u015F\u0131k: g\xF6lge s\u0131n\u0131r\u0131 k\u0131zar\u0131r, kulak ve burun arkadan ge\xE7en \u0131\u015F\u0131kla parlar */
#if NUM_DIR_LIGHTS>0
{ vec3 L=directionalLights[0].direction,N=normalize(normal),Vv=normalize(vViewPosition); float nl=dot(N,L); vec3 dg=clamp((nl+vec3(.55,.22,.12))/(1.+vec3(.55,.22,.12)),0.,1.); dg=dg*dg-clamp(nl,0.,1.)*clamp(nl,0.,1.); float ince=smoothstep(.02,.35,length(fwidth(N))/max(length(fwidth(vViewPosition)),1e-5)*.012); outgoingLight+=diffuseColor.rgb*directionalLights[0].color*RECIPROCAL_PI*max(dg,vec3(0.))*vec3(1.,.55,.42)*.85; outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.55,.13,.06)*pow(clamp(dot(Vv,-normalize(L+N*.35)),0.,1.),3.)*(.12+.5*ince); }
#endif
}
#include <opaque_fragment>`),A.fragmentShader=c(A.fragmentShader)},u.customProgramCacheKey=()=>"canliG"+(a?"d":"")+(l?1:0)+(l&&e?"n":"")+s;let h=new as({depthPacking:la,side:Se});return h.onBeforeCompile=A=>{Object.assign(A.uniforms,o),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
`+_h).replace("#include <begin_vertex>",Eh+"vec3 transformed=bas(Y*q*iB.x)+iA.xyz;")},h.customProgramCacheKey=()=>"canliD",{m:u,d:h}}var hl={a:{value:null},n:{value:null}},ep=null,ZC=i=>ep||=(async()=>{if(!mr(1))throw new Error("asker: desteklenmiyor");let[t,e]=await Promise.all([Yn("","asker",i,!1),Yn("","askern",i,!1)]);return hl.a.value=t,hl.n.value=e,hl})().catch(t=>{throw ep=null,t}),rp=(i,t)=>i[0]==="u"?ZC(t).then(()=>Ea("w"+i.slice(1)+".bin?v="+t)).then(e=>({M:e,g:{g:1,dz:hl,ts:void 0,kb:.01}})).catch(e=>(console.warn("yeni asker a\xE7\u0131lamad\u0131",e),Ea(i+".bin?v="+t).then(n=>({M:n,g:{}})))):Ea(i+".bin?v="+t).then(e=>({M:e,g:{}})),jC=new Set(["sal","kos"]),xr=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let n=new Ji,s=t.g,r=(l,u,h)=>new we(l,u,h);n.setAttribute("position",r(s.p,4,!0)),n.setAttribute("rp",n.attributes.position),n.setAttribute("rn",r(s.nm,4,!1)),n.setAttribute("rc",r(s.c,4,!0)),n.setAttribute("rb",r(s.bi,4,!0)),n.setAttribute("rw",r(s.bw,4,!0)),n.setIndex(r(s.ix,1)),n.attributes.rn.normalized=!0,n.setAttribute("normal",n.attributes.rn),this.a=["iA","iB","iC","iD","iE"].map(l=>{let u=new ri(new Float32Array(this.max*4),4);return u.setUsage(ur),n.setAttribute(l,u),u}),n.instanceCount=0,s.uv&&n.setAttribute("ru",r(s.uv,2,!0)),e.ar&&n.setDrawRange(e.ar[0],e.ar[1]),this.kd=-1,e.ar||this.kademe(e.kad??1,n);let{m:a,d:o}=e.mz?e.mz(t,e):e.g?XC(t,e):qC(t,e);this.mesh=new pe(n,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0;let c=t.H.lod;c&&!e.ar&&(this.mesh.onBeforeShadow=()=>{this.kd>0&&n.setDrawRange(c[2][0],c[2][1])},this.mesh.onAfterShadow=()=>n.setDrawRange(c[this.kd][0],c[this.kd][1]))}kademe(t,e=this.mesh.geometry){let n=this.M.H.lod;!n||t===this.kd||(this.kd=t,e.setDrawRange(n[t][0],n[t][1]))}bas(){this.n=0}kare(t,e){let n=this.M.H.clip[t];return n[0]+(n[3]?(e/n[2]%1+1)%1:Math.min(1,Math.max(0,e/n[2])))*n[1]}ekle(t,e,n,s,r,a,o,c,l,u,h,A=0,f=0,d=0,m=0){if(this.n>=this.max)return;let p=this.n++*4,[g,I,x,y,M]=this.a;if(M.array[p]=this.yb||0,jC.has(a)){let v=this.M.H.clip[a],C=v[1]/v[2];M.array[p+1]=Math.min(C*.042,v[3]?9:Math.max(0,Math.min(o,v[2])*C))*(v[3]&&o/v[2]%1*v[1]<C*.042||!v[3]&&o>v[2]?0:1)}else M.array[p+1]=0;y.array[p]=f,y.array[p+1]=d,y.array[p+2]=m,g.array[p]=t,g.array[p+1]=e,g.array[p+2]=n,g.array[p+3]=s,I.array[p]=r,I.array[p+1]=this.kare(a,o),I.array[p+2]=u>0?this.kare(c,l):0,I.array[p+3]=u||0,x.array[p]=h?h[0]:1,x.array[p+1]=h?h[1]:1,x.array[p+2]=h?h[2]:1,x.array[p+3]=A}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},ap=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var An={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},en="e217ea6",po=38,uo=6,gi=(i,t,e)=>Math.max(t,Math.min(e,i)),mi=(i,t,e)=>(e=gi((e-i)/(t-i),0,1),e*e*(3-2*e)),op=(()=>{let i=po-uo,t=Math.PI*uo/2,e=2*i+t,n=e*4;return{gate:0,gap:3.5/n*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*n,a=Math.floor((r+i)/e)%4,o=r+i-Math.floor((r+i)/e)*e,c,l;if(o<2*i)c=o-i,l=po;else{let u=(o-2*i)/uo;c=i+Math.sin(u)*uo,l=i+Math.cos(u)*uo}for(let u=0;u<a;u++)[c,l]=[l,-c];return[c,l]}}})(),ms=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Is=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(ms(e,n)*(1-a)+ms(e+1,n)*a)*(1-o)+(ms(e,n+1)*(1-a)+ms(e+1,n+1)*a)*o},hn=(i,t)=>Is(i,t)*.55+Is(i*2.1+9,t*2.1)*.3+Is(i*4.3,t*4.3+5)*.15,Ui=[-23.6,-14.4,5.4,8],fl=[-66,44,21,26],gs=(i,t,e,n=1)=>{let s=Math.atan2(t-e[1],i-e[0]);return Math.hypot((i-e[0])/e[2],(t-e[1])/e[3])-1-n*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},dl=(i,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(i-e)-5.2)/5},ps=(i,t)=>{let e=Math.max(Math.abs(i),Math.abs(t)),n=Math.hypot(i,t),s=mi(43,62,e),r=s*((hn(i*.05+3,t*.05)-.42)*9)+mi(78,135,n)*(hn(i*.035,t*.035+8)*40-4)+(hn(i*.2,t*.2)-.5)*.5*s,a=Math.abs(i+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=mi(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=mi(.45,-.35,c);r=r*(1-mi(1.1,.2,c))-l*2.4};return o(gs(i,t,Ui)),o(gs(i,t,fl)),o(dl(i,t)),r};var cp=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],lp=(i,t,e,n)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*n);for(let c=0;c<n;c++){let l=i.naturalWidth/t;r.drawImage(i,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new vn(a,e,e,n);return o.format=Ke,o.colorSpace=Ze,o.wrapS=o.wrapT=rn,o.minFilter=ai,o.magFilter=Le,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o},pl=(i,t=0)=>new Promise((e,n)=>{let s=new Image;s.onload=()=>e(s),s.onerror=()=>t<2?setTimeout(()=>pl(i,t+1).then(e,n),900*(t+1)):n(new Error("doku y\xFCklenemedi: "+i)),s.src=i}),t_={kkiremit:.34,arduvaz:.32,demir:.6,turkuaz:.7,toprakis:.4,z0a:.22,z0b:.1,z0c:.25,z0d:.2,z1a:.3,z1b:.15,z1d:.2,z2a:.15,z2b:.12,z2d:.15,kpervaz:.18,tas:.2,kmoloz:.14,kaya:.14,ahsap:.12,kahsap:.14,kalas:.1,kumtasi:.1,siva:.05,ksiva:.05,padavra:.1,altin:0},e_=fs.map(i=>t_[i]??.08),i_=(()=>{let i=new Uint8Array(65536),t=Sn(77);for(let n=0;n<65536;n++)i[n]=t()*256;let e=new Mn(i,256,256,pn);return e.wrapS=e.wrapT=rn,e.minFilter=e.magFilter=Le,e.needsUpdate=!0,e})(),ii={tNz:{value:i_},tN:{value:null},tA:{value:null},tG:{value:null},mA:{value:Zc.map(i=>new Y(...i))},mG:{value:jA.map(i=>new Y(...i))},uSD:{value:new Y(0,1,0)}},xa=(i,t,e)=>ln(e)?`${i}_${t}_${ln(e)}`:null,hp=(i,t,e=9e3)=>Promise.race([ol(Object.keys(An).filter(n=>n!=="trap"||i===2).map(n=>xa(n,i,t(n))).filter(Boolean)),new Promise(n=>setTimeout(n,e))]);async function up(i="",t=1){if(Pd(i,en),ii.tA.value)return;let e=[null,null,null],n=mr(t)?Promise.all([Yn(i,"doku",en),Yn(i,"zemin",en),Yn(i,"kabart",en,!1)]).then(l=>e=l).catch(l=>console.warn("HD doku a\xE7\u0131lamad\u0131, eskisi kullan\u0131l\u0131yor",l.message||l)):null,s=[pl(i+"agac.webp?v="+en),ZA(i+"kit.bin?v="+en),ZA(i+"kit2.bin?v="+en),Fd(i,en,te,t)];await n,ii.tN.value=e[2];let[r,a,o]=await Promise.all([e[0]?null:pl(i+"doku.webp?v="+en),e[1]?null:pl(i+"zemin.webp?v="+en),...s]),c=qn.tT.value=new bi(o);c.colorSpace=Ze,c.generateMipmaps=!0,c.minFilter=ai,c.anisotropy=4,c.premultiplyAlpha=!1,c.needsUpdate=!0,ii.tA.value=e[0]||lp(r,5,t?512:256,fs.length),ii.tG.value=e[1]||lp(a,2,t?1024:512,jA.length)}var te={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},yr=(i,t,e=te.snow,n=0)=>{n&&(i.kes={value:.3}),i.onBeforeCompile=s=>{i.kes&&(s.uniforms.uKes=i.kes),Object.assign(s.uniforms,{uT:te.time,uN:te.night,uS:e,tNz:ii.tNz,tA:ii.tA,tN:ii.tN,mP:{value:e_},mA:ii.mA,uSD:ii.uSD,uIs:Ki.uIs});let r=t==="std"&&ii.tN.value,a=t==="inst"||t==="char";s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx; attribute vec3 uvm; varying vec3 vUvm; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uT; ${t==="char"?"attribute vec4 an; mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t==="char"?`float lc=floor(fx.y+.5); float sw=sin(uT*an.y+an.x); float A=0.; float pv=.52;
if(lc==1.)A=sw*an.z; else if(lc==2.)A=-sw*an.z; else if(lc==3.){A=-sw*an.z*.8;pv=.98;} else if(lc==4.){pv=.98; A= an.w>0. ? -1.5+1.15*pow(.5+.5*sin(uT*3.4*an.w+an.x),3.) : sw*an.z*.8;} else if(lc==5.||lc==8.){pv=.72;A=sw*an.z*1.1;} else if(lc==6.||lc==7.){pv=.72;A=-sw*an.z*1.1;}
objectNormal.yz=rot(A)*objectNormal.yz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx; vUvm=uvm; ${t==="char"?"if(lc>0.){vec2 q=transformed.yz-vec2(pv,0.);transformed.yz=rot(A)*q+vec2(pv,0.);} transformed.y+=abs(sw)*an.z*.07; vFx.y=0.;":""}
${t==="inst"?"vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float wv=sin(uT*1.5+ip.x*.35+ip.z*.27)+.5*sin(uT*2.9+ip.x); transformed.x+=wv*fx.y*.09; transformed.z+=wv*fx.y*.05;":""}
${t==="std"?"if(fx.y>0.){float ww=uT*3.4+position.x*.9+position.z*.7+position.y*1.1; transformed.x+=sin(ww)*fx.y*.28; transformed.z+=cos(ww*.9)*fx.y*.42;}":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal; ${a?"wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;":""} wq=modelMatrix*wq; vWp=wq.xyz; vNy=normalize(mat3(modelMatrix)*wn).y;}`),r&&(s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform float uIs; uniform sampler2DArray tN; uniform float mP[${fs.length}]; float pPay;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ int kl=int(vUvm.z+.5); vec4 nm=texture(tN,vec3(vUvm.xy,float(kl))); pPay=mP[kl]; vec2 nd=(nm.ra*2.-1.)*(vFx.x>.05?0.:1.1); vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vUvm.xy),s1=dFdy(vUvm.xy); vec3 N0=normal,q1p=cross(q1,N0),q0p=cross(N0,q0),T0=q1p*s0.x+q0p*s1.x,B0=q1p*s0.y+q0p*s1.y; float dt=max(dot(T0,T0),dot(B0,B0)); if(dt>0.&&pPay>=0.) normal=normalize(N0+(T0*nd.x+B0*nd.y)*inversesqrt(dt)); }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)), gn=clamp(dot(reflectedLight.directDiffuse,vec3(.5)),0.,1.); outgoingLight+=vec3(1.,.95,.85)*(pow(nh,38.)*.9+pow(nh,9.)*.12)*pPay*(.35+1.3*tx.g)*gn*(1.-uN*.7); float fr=pow(1.-max(0.,dot(normalize(normal),V)),4.); outgoingLight+=vec3(.55,.68,.85)*fr*(.10+.16*uIs)*(1.-uN*.85); outgoingLight*=1.-.2*uIs; }
#include <opaque_fragment>`)),t==="char"&&(s.vertexShader=s.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
if(fx.z>8.) vColor.rgb*=instanceColor.rgb;
#endif`)),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vUvm; uniform sampler2DArray tA; uniform sampler2D tNz; uniform vec3 mA[${fs.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=texture2D(tNz,vec2(vWp.x*1.3+vWp.y*.9,vWp.z*1.3-vWp.y*.7)/64.).r; nz=.5+(nz-.5)*.9;
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${Jt.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${Jt.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${Jt.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)};{let s=i.onBeforeCompile;i.onBeforeCompile=r=>{s(r),i.kes&&(r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uKes;`).replace("#include <color_fragment>",`if(vWp.y>uKes)discard;
#include <color_fragment>`).replace("void main() {",`void main() {
if(vWp.y>uKes)discard;`))}}return i.customProgramCacheKey=()=>"rr"+t+(i.kes?"k":""),i},fo={std:yr(new di({vertexColors:!0,shadowSide:Se}),"std"),inst:yr(new di({vertexColors:!0}),"inst"),char:yr(new di({vertexColors:!0}),"char")},qn={uF:{value:new le(170,460)},uB:{value:1},tT:{value:null},ag:{value:$A.map(i=>new Fe(...i))},uT:te.time,uN:te.night,uS:te.snow,fg:{value:new St}},va={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},n_={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},fp=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${$A.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,s_=new Si({uniforms:qn,side:Se,alphaToCoverage:!0,blending:Ls,blendEquation:cn,blendSrc:Pn,blendDst:Ns,blendSrcAlpha:Ns,blendDstAlpha:Pn,vertexShader:fp.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),r_=new Si({uniforms:qn,side:Se,vertexShader:fp.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function xh(i){let t=new Ji,e=new Ei(1,1),n=i.length,s=new Float32Array(n*4),r=new Float32Array(n*4);t.index=e.index,t.setAttribute("position",e.attributes.position),i.forEach(([o,c,l,u,h,A,f,d],m)=>{let p=n_[o],g=ms(c,u);p&&g>.45&&(o=p[Math.floor((g-.45)/.5501*p.length)]),s.set([c,l,u,h],m*4),r.set([va[o][d?1:0],va[o][1],A,f],m*4)}),t.setAttribute("it",new ri(s,4)),t.setAttribute("iu",new ri(r,4)),t.instanceCount=n;let a=new pe(t,s_);return a.customDepthMaterial=r_,a.castShadow=!0,a.frustumCulled=!1,a}var Ap={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function a_(i,t){let e=new Ti(t*7+i.length*13);e.ao=0;let n=(s,r,a,o,c)=>{e.kind=5,e.mat=Jt.yaprak,e.ball(s,r,a,o,Ae(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Ae(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Ap[i]){let s=Ap[i];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>n(...a,s))}else if(i==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=Jt.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=Ae("#33583a","#6b8f4f",a*.8),u=9,h=e.r();for(let A=0;A<u;A++){let f=(A+h)/u*6.283,d=(A+1+h)/u*6.283,m=(f+d)/2,p=c*.3;e.tri([Math.sin(f)*o*.84,c+.12,Math.cos(f)*o*.84],[Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[0,c+1.3,0],[Ae(l,"#1d3a24",.35),Ae(l,"#1d3a24",.3),l],0,0,0,[p,p,p+.3]),e.tri([Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[0,c+1.3,0],[Ae(l,"#1d3a24",.3),Ae(l,"#1d3a24",.35),Ae(l,"#ffffff",.05)],0,0,0,[p,p,p+.3])}}}else if(i==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(i==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let u=s+o*l*.13,h=r+.56;e.beam([s,r,0],[u,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=u,r=h}let c=10;for(let l=0;l<c;l++){let u=l/c*6.283+t,h=l%2?.45:.15,A=Ae("#4b7a35","#8fae4e",e.r()),f=[s,r,0],d=.1;for(let m=1;m<=5;m++){let p=m/5,g=p*2.1,I=r+h*Math.sin(p*2.2)*1.2-p*p*1.25,x=[s+Math.sin(u)*g,I,Math.cos(u)*g],y=m===5?.02:.34*Math.sin(p*2.4+.4),M=Math.cos(u),v=-Math.sin(u),C=1.1+p*.9;for(let B of[-1,1]){let w=f,T=x,L=[x[0]+M*y*B,x[1]-.14,x[2]+v*y*B],P=[f[0]+M*d*B,f[1]-.06,f[2]+v*d*B],O=B>0?A:Ae(A,"#2a5a20",.25);e.quad(w,T,L,P,O,[C,C,C,C]),e.quad(P,L,T,w,Ae(O,"#1f4a1a",.35),[C,C,C,C])}f=x,d=y}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(i==="bush")e.kind=5,e.mat=Jt.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(i==="rock")e.mat=Jt.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(i==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,u=.5*Math.sin(c*2.3),h=.2*(1-c*.8),A=Math.sin(r)*l,f=Math.cos(r)*l,d=Ae("#3f6a2a","#8fb04a",c);for(let m of[-1,1]){let p=[A+Math.cos(r)*h*m+Math.sin(r)*.07,u-.03,f-Math.sin(r)*h*m+Math.cos(r)*.07],g=[A-Math.sin(r)*.06,u,f-Math.cos(r)*.06],I=[A+Math.sin(r)*.07,u+.02,f+Math.cos(r)*.07],x=[0,1,.1];e.tri(g,p,I,d,x,x,x,[.3,.3,.3]),e.tri(I,p,g,d,x,x,x,[.3,.3,.3])}}}else if(i==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,u=Math.sin(r)*.25,h=Math.cos(r)*.25,A=[0,1,0],f=Ee("#4f6a2c"),d=Ee("#9fae55");for(let m of[1,-1])e.tri([o-Math.cos(r)*.05*m,0,c+Math.sin(r)*.05*m],[o+Math.cos(r)*.05*m,0,c-Math.sin(r)*.05*m],[o+u,l,c+h],[f,f,d],A,A,A,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(i==="stump"){e.mat=Jt.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=Jt.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(i==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,u=Math.sin(r)*.16,h=Math.cos(r)*.16,A=.045,f=[0,1,0],d=Ee("#4f6e2a"),m=Ee("#9db458");for(let p of[1,-1]){let g=[o-Math.cos(r)*A*p,0,c+Math.sin(r)*A*p],I=[o+Math.cos(r)*A*p,0,c-Math.sin(r)*A*p];e.tri(g,I,[o+u,l,c+h],[d,d,m],f,f,f,[0,0,.9])}}else if(i==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var dp=100,ya=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function o_(i,t,e){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=e/dp,a=Sn(12+i);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,u,h,A,f)=>{let d=s.createRadialGradient(l,u,0,l,u,h),m=p=>`rgb(${[0,1,2].map(g=>g===A?Math.round(p*255):0).join()})`;d.addColorStop(0,m(f)),d.addColorStop(.55,m(f*.72)),d.addColorStop(1,m(0)),s.fillStyle=d,s.fillRect(l-h,u-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,u,h,A]of ya)s.fillRect(l,u,h-l,A-u);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[u,h,A]=t[l];if(l==="wall")continue;let f=l[0]==="f";for(let d=0;d<12;d++)o(u+(a()-.5)*A*1.5,h+(a()-.5)*A*1.5,A*(.55+a()*.5),2,f?.34:.26);if(!(["main","rally","trap"].includes(l)||f))for(let d=0;d<34;d++){let m=a()*4|0,p=(a()-.5)*2*A;o(u+(m<2?p:m===2?A:-A),h+(m<2?m?A:-A:p),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,u,h,A]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let f=0;f<60;f++)o(l+a()*(h-l),u+a()*(A-u),1.3+a()*1.5,2,.4);for(let[l,u,h,A]of ya)for(let f=0;f<(h-l+A-u)*.8;f++){let d=a()*4|0;o(d<2?l+a()*(h-l):d===2?l:h,d<2?d?A:u:u+a()*(A-u),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let u=-3*Math.sin((l-40)*.06);o(u+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(u+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let u=l/90*6.283,h=1;for(let A=.8;A<1.5;A+=.01)if(gs(Ui[0]+Math.cos(u)*A*Ui[2],Ui[1]+Math.sin(u)*A*Ui[3],Ui)>.06){h=A;break}o(Ui[0]+Math.cos(u)*h*Ui[2],Ui[1]+Math.sin(u)*h*Ui[3],1+a()*.5,2,.8)}let c=new $s(n);return c.colorSpace=wi,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=ai,c}function c_(i){let t=new Ti(8+i),e=wn[i];t.ao=0;let n=(r,a,o)=>ya.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(i===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,i===1?"#d9bf98":i===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));ya.forEach(([r,a,o,c],l)=>{for(let[u,h,A,f,d]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let m=Math.hypot(A-u,f-h),p=0;for(;p<m-.2;){let g=Math.min(m-p,.62+t.r()*.6),I=(p+g/2)/m,x=u+(A-u)*I,y=h+(f-h)*I;!n(x,y,l)&&t.r()>.03&&s(x,y,d,g-.06),p+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;ya.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function pp(i,t={}){let e=t.q??1,n=new qc({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});n.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),n.shadowMap.enabled=!0,n.shadowMap.type=nr,n.shadowMap.autoUpdate=!1,Yd(n);let s=new ns,r=new Bi(28,1,4,700);s.fog=new js("#c5dfeb",170,460),s.background=new St("#a9d3ee");let a=new os("#fff0d0",3.1),o=new ir("#cfe6ff","#a08c5c",1.75),c=new os("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(n.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let u=new Ds("#ff9a3c",0,26,1.6),h=new Ds("#ffb860",0,30,1.6);u.position.set(0,2.4,19),h.position.set(0,4,8),s.add(u,h);let A=te.tr.value=t.tr??0,f=t.lv||(()=>1),d={},m=null,p=null,g=0,I=!0,x=()=>{let V={...An};return A!==2&&delete V.trap,V},y=(V,U,Z,ft={})=>new Si({vertexShader:V,fragmentShader:U,uniforms:Z,transparent:!0,depthWrite:!1,...ft}),M={tMap:{value:null},c0:{value:new St},c1:{value:new St},c2:{value:new St},rk:{value:new St},hi:{value:new St},sh:{value:new St("#d8c391")}},v=new di({color:"#fff"});v.onBeforeCompile=V=>{Object.assign(V.uniforms,M,{tNz:ii.tNz,uS:te.snow,uT:te.time,tG:ii.tG,mG:ii.mG,uTr:te.tr,uIs:Ki.uIs,uGok:Ki.uGok}),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT,uIs; uniform vec3 uGok; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}`).replace("#include <opaque_fragment>",`if(uIs>.01){ vec2 w9=vWp.xz; float bu9=smoothstep(.53,.60,n2(w9*.34+21.)*.7+n2(w9*1.3+5.)*.3)*smoothstep(.06,.01,1.-vNw.y)*step(-.05,vWp.y)*smoothstep(.25,.9,uIs); vec3 v9=normalize(cameraPosition-vWp); float fr9=.22+.6*pow(1.-max(v9.y,0.),2.); outgoingLight*=1.-.30*uIs; outgoingLight=mix(outgoingLight,outgoingLight*.5+uGok*fr9*(.85+.3*n2(w9*2.+uT*vec2(.9,.6))),bu9*.85); }
#include <opaque_fragment>`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${dp.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let C=e?160:120,B=new Ei(300,300,C,C).rotateX(-Math.PI/2),w=B.attributes.position,T=V=>{let U=Math.sign(V),Z=Math.abs(V)/150;return U*150*(Z*.55+Z*Z*.45)};for(let V=0;V<w.count;V++){let U=T(w.getX(V)),Z=T(w.getZ(V));w.setXYZ(V,U,ps(U,Z),Z)}B.computeVertexNormals();let L=new pe(B,v);L.receiveShadow=!0,L.frustumCulled=!1,s.add(L);let P={tNz:ii.tNz,uT:te.time,w0:{value:new St},w1:{value:new St},uN:te.night,uF:qn.uF,uBl:Ki.uBl,uYg:Ki.uYg,uAl:Ki.uAl,uGn:{value:ee.gun},uGok:Ki.uGok,fg:{value:new St},uS:te.snow},O=y("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec2 uF; uniform float uBl,uYg,uAl; uniform vec3 uGok,uGn,w0,w1,fg; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; mat2 m=mat2(.8,-.6,.6,.8), m2=mat2(.906,.423,-.423,.906);
#define DW(q) (n2(m2*(q)*.7+vec2(uT*.30,uT*.18))*.52+n2(m*(q)*1.45-vec2(uT*.36,-uT*.24))*.33+n2(m2*m*(q)*3.1+vec2(-uT*.5,uT*.45))*.15)
float uz=distance(cameraPosition,vP),yk=1.-smoothstep(70.,240.,uz); vec2 e=vec2(.38,0.); float a=DW(p),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float ey=mix(.7,1.9,yk)*(1.-uS*.6); vec3 n=normalize(vec3((a-DW(p+e))*ey,1.,(a-DW(p+e.yx))*ey)); vec3 v=normalize(cameraPosition-vP); float d=smoothstep(0.,1.9,vD);
vec3 k=mix(w1*vec3(.62,.86,.80),w0*vec3(.42,.60,.66),d)*(.86+.28*c); float cz=1.-abs(n2(p*1.5+uT*.22)-n2(m*p*1.5-uT*.19))*2.; k+=pow(max(cz,0.),14.)*vec3(.30,.36,.28)*(1.-d)*(1.-uN)*(1.-uBl*.7)*.6;
float fr=pow(1.-max(dot(n,v),0.),2.6); k=mix(k,uGok*vec3(.80,.93,1.06),clamp(fr*.95,0.,.8)); vec3 hv=normalize(v+uGn); float pa=pow(max(dot(n,hv),0.),160.)*2.4+pow(max(dot(n,hv),0.),24.)*.16; k+=pa*mix(vec3(1.,.96,.86),vec3(1.,.62,.30),uAl)*(1.-uN*.75)*(1.-uBl*.9);
if(uYg>.02){ vec2 rq=p*1.1,rg=floor(rq); float hl=0.; for(int y=0;y<=1;y++)for(int x=0;x<=1;x++){ vec2 o=rg+vec2(float(x),float(y))-step(fract(rq),vec2(.5)); float h0=h2(o),f0=fract(uT*(1.1+h0*.6)+h0*9.); vec2 c0=o+.5+.3*vec2(h2(o+3.)-.5,h2(o+7.)-.5); float q0=length(rq-c0)-f0*.55; hl+=smoothstep(.06,.0,abs(q0))*(1.-f0); } k+=hl*.30*uYg*mix(1.,.3,uN); }
float ds=n2(p*.45+3.)*1.3, dg=fract(vD*1.35+uT*.16+ds), kg=smoothstep(.72,.96,dg)*smoothstep(1.,.965,dg)*smoothstep(1.25,.2,vD)*smoothstep(.30,.62,b+.18*a); float f=smoothstep(.30,.0,vD+.07*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.30)*(.55+.45*smoothstep(.3,.6,n2(p*4.3+uT*.2))); f=max(f,kg*.75); k=mix(k,vec3(.90,.95,.97)*(1.-.35*uBl),f*.82); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k=mix(k,k*.42+uGok*uGok*.30,uBl*.85); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(uF.x,uF.y,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,max(mix(.50,.96,d),max(f*.9,uS*.9)));
#include <colorspace_fragment>
}`,P),N=(V,U,Z,ft,nt,yt)=>{let kt=new Ei(Z-V,ft-U,nt,yt).rotateX(-Math.PI/2).translate((V+Z)/2,-.42,(U+ft)/2),$t=kt.attributes.position,ge=new Float32Array($t.count);for(let Oe=0;Oe<$t.count;Oe++)ge[Oe]=-.42-ps($t.getX(Oe),$t.getZ(Oe));kt.setAttribute("dp",new we(ge,1));let Pe=new pe(kt,O);Pe.renderOrder=1,s.add(Pe)};N(-31,-25,-16.5,-4,48,64),N(-94,10,-40,78,60,70),N(42,-150,74,150,32,200);let K=new Ei(1,1),$=(V,U,Z)=>{let ft=new Ji;ft.index=K.index,ft.setAttribute("position",K.attributes.position),ft.setAttribute("uv",K.attributes.uv),ft.instanceCount=0;let nt=new pe(ft,y(V,U,{uT:te.time,uN:te.night},{blending:Z?Wa:Fs}));return nt.frustumCulled=!1,nt.renderOrder=3,s.add(nt),{g:ft,m:nt,set(yt){let kt=new Float32Array(yt.flat());ft.setAttribute("ip",new ri(kt,4)),ft.instanceCount=yt.length}}},J="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",rt="float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}",G=$(J+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; ${rt} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),j=$(J+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; float g=pow(f,.8); vec3 c=ip.xyz+vec3(f*f*3.4+.3*sin(f*7.+s*20.+uT*.3)*f,g*5.2,f*f*-1.4); float z=.5+f*2.6; vA=smoothstep(0.,.06,f)*pow(1.-f,1.15); bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; ${rt} void main(){vec2 p=vU*2.-1.; float n=n2(p*1.7+vF*37.+vec2(uT*.13,-uT*.21))*.6+n2(p*4.1+vF*19.-uT*.3)*.4; float d=length(p)+(n-.5)*.95; float a=smoothstep(1.,.25,d); vec3 c=mix(vec3(.40,.40,.44),vec3(.93,.92,.90),clamp(vU.y*.8+vU.x*-.3+n*.4,0.,1.))*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),ct=$(J+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),dt=$("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Tt={value:new Y},tt=$(J.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);tt.m.material.uniforms.uS=te.snow,tt.m.material.uniforms.uC=Tt,tt.m.material.uniforms.tT=qn.tT;{let V=Sn(4);tt.set(Array.from({length:e?900:420},()=>[V(),V(),V(),V()]))}let xt=$(J+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),st=new Ji,Vt=y("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),wt=(V,U)=>{let Z=new pe(V.done(),fo.std);return Z.castShadow=Z.receiveShadow=!0,U&&Z.position.set(...U),Z},Yt=!0,he={};function zt(V){let U=d[V];U&&(s.remove(U.grp),U.grp.traverse(ce=>ce.geometry&&!ce.userData.ortak&&ce.geometry.dispose()));let[Z,ft,nt,yt]=An[V],kt=f(V),$t=new Zi,ge;V==="wall"?ge=Vd(A,kt,op,()=>0):(ge=Ca(V,A,kt,nt,he[V]),$t.position.set(Z,.02,ft),$t.rotation.y=yt),$t.add(wt(ge));let Pe=[];for(let ce of ge.subs){let je=wt(ce.g);je.position.copy(ce.p);let Pi=new ze,Fi=new Y,hi=new Y;ce.m.decompose(Fi,Pi,hi),je.scale.copy(hi),je.quaternion.copy(Pi),je.receiveShadow=!1,$t.add(je),Pe.push([je,new Y(...ce.ax),ce.sp])}if(ge.oak)for(let ce of Er([["ulu",ge.oak[0],ge.oak[1]+.1,ge.oak[2],ge.oak[3]*.92,1,1]],()=>.1))$t.add(ce);s.add($t);let Oe=ce=>[ce[0]+(V==="wall"?0:Z),ce[1],ce[2]+(V==="wall"?0:ft),ce[3]];if(d[V]={grp:$t,spin:Pe,l:kt,top:V==="wall"?6:ge.top,fires:ge.fires.map(Oe),smokes:ge.smokes.map(Oe),lamps:ge.lamps.map(Oe),workers:ge.workers.map(ce=>[ce[0]+Z,ce[1]+ft,ce[2]+yt,ce[3]||0,V==="f6"||V==="f7"||V==="f8"?1:0]),born:0},he[V]&&V!=="wall"){let ce=Math.min(4.6,Math.max(2.6,ge.top*.62)),je=$d(A,nt,ce,fo.std);$t.add(je.o),d[V].vinc=je;let Pi=xa(V,A,kt+1);Pi&&ol([Pi]).then(()=>{let Fi=d[V];if(!Fi||Fi.grp!==$t||!he[V])return;let hi=Ca(V,A,kt+1,nt),bt=wt(hi);bt.material=yr(new di({vertexColors:!0,shadowSide:Se,side:Se}),"std",te.snow,1),bt.castShadow=!1,$t.add(bt),Fi.yuk={m:bt,top:hi.top||ge.top},al($t,Yt)})}al($t,Yt)}let me=0,ye=()=>{let V=Object.keys(d).filter(Z=>!he[Z]&&d[Z].l&&xa(Z,A,d[Z].l)&&!d[Z].hz&&!dh(xa(Z,A,d[Z].l)));if(!V.length)return;let U=++me;ol(V.map(Z=>xa(Z,A,d[Z].l))).then(()=>{if(U!==me)return;let Z=0;for(let ft of V)d[ft]&&!he[ft]&&dh(xa(ft,A,d[ft].l))&&(zt(ft),Z=1);Z&&ie()})};function ie(){ye();let V=[],U=[],Z=[],ft=[];for(let nt in d){for(let yt of d[nt].fires)V.push(yt),Z.push([yt[0],yt[1]+yt[3]*.6,yt[2],yt[3]*1.5]),yt[1]<4&&ft.push([yt[0],0,yt[2],5+yt[3]*5]);d[nt].smokes.forEach((yt,kt)=>{for(let $t=0;$t<11;$t++)U.push([yt[0],yt[1],yt[2],($t/11+ms(yt[0],yt[2]+kt))%1])});for(let yt of d[nt].lamps)Z.push([yt[0],yt[1],yt[2],yt[3]*.9]),yt[1]<4&&ft.push([yt[0],0,yt[2],7*yt[3]]);nt!=="wall"&&d[nt].l&&nt!=="rally"&&ft.push([An[nt][0]+1,0,An[nt][1]+An[nt][2]*.7,An[nt][2]*2.1])}G.set(V.length?V:[[0,-50,0,0]]),j.set(U.length?U:[[0,-50,0,0]]),ct.set(Z),dt.set(ft),p&&p.wallH(d.wall?[0,1.6,1.9,3.15,3.55,3.95][ln(d.wall.l)]:0),p&&p.workers(Object.values(d).flatMap(nt=>nt.workers)),n.shadowMap.needsUpdate=!0}let Ue=[],Ot=null;function ve(){Ue.forEach(bt=>{s.remove(bt),bt.userData.ortak||bt.geometry.dispose(),bt.dispose&&bt.dispose()});let V=[],U=[],Z=[[],[],[],[],[]];Ue=[];let ft=cp[A],nt=Sn(99+A),yt={},kt=(bt,Lt,Dt,qt,Ht)=>{if(lo[bt]){U.push(...nl(bt,Lt,Ht??ps(Lt,Dt),Dt,qt*lo[bt],nt,ps));return}if(va[bt]){V.push([bt,Lt,Ht??ps(Lt,Dt)-.04,Dt,qt*va[bt][2]*(.92+nt()*.16),nt()<.5?1:-1,.9+nt()*.16]);return}if(Ao[bt]){U.push([bt,Lt,Ht??ps(Lt,Dt)-.03,Dt,qt*Ao[bt]*(.85+nt()*.3),1,.9+nt()*.2]);return}if(bt==="rock"||bt==="dikili"){let Wi=bt==="dikili"?4:[0,1,2,3,1,0][Math.floor(nt()*6)];Z[Wi].push([Lt,Ht??ps(Lt,Dt)-.05,Dt,qt*(bt==="rock"?1.9:1.55),nt()*6.28]);return}let Me=nt()<.5?0:1,$e=bt+Me;(yt[$e]=yt[$e]||[]).push([Lt,Ht??ps(Lt,Dt)-.04,Dt,qt,nt()*6.28])},$t=x(),ge=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Pe=(bt,Lt,Dt)=>{if(ge.some(qt=>bt>qt[0]-Dt*.3&&bt<qt[2]+Dt*.3&&Lt>qt[1]-Dt*.3&&Lt<qt[3]+Dt*.3))return!1;for(let qt in $t){let[Ht,Me,$e]=$t[qt];if(qt!=="wall"&&Math.abs(bt-Ht)<$e+Dt&&Math.abs(Lt-Me)<$e+Dt)return!1}return!0},Oe=(bt,Lt,Dt)=>[...ya,[-5.6,13.4,5.6,24.6]].some(Ht=>bt>Ht[0]-Dt&&bt<Ht[2]+Dt&&Lt>Ht[1]-Dt&&Lt<Ht[3]+Dt);for(let bt=0;bt<7;bt++){let Lt=bt/7*6.283+.2,Dt=28.4+Math.sin(Lt)*3.1,qt=27.8+Math.cos(Lt)*3.1;Z[bt%2?4:3].push([Dt,0,qt,bt%2?1.35:1.8,Lt+Math.PI])}Z[0].push([28.4,0,27.8,3.4,.4]);for(let bt=0;bt<22;bt++){let Lt=nt()*6.283,Dt=48+nt()*55,qt=Math.cos(Lt)*Dt,Ht=Math.sin(Lt)*Dt;if(!(Math.max(Math.abs(qt),Math.abs(Ht))<45||dl(qt,Ht)<.5||gs(qt,Ht,fl)<.2||Ht>36&&Math.abs(qt)<6)){kt("dikili",qt,Ht,1+nt()*1.1);for(let Me=0;Me<3;Me++)kt("rock",qt+(nt()-.5)*5,Ht+(nt()-.5)*5,.7+nt()*.8)}}for(let[bt,Lt]of[[4.6,40.6],[-4.6,40.6]])kt("dikili",bt,Lt,.95);{let bt=(Lt,Dt,qt,Ht,Me)=>{for(let $e=0,Wi=0;$e<Lt*14&&Wi<Lt;$e++){let _=nt()*6.283,k=qt+nt()*(Ht-qt),E=Ht<50,b=E?(nt()-.5)*68:Math.cos(_)*k,R=E?(nt()-.5)*68:Math.sin(_)*k;(E?!Pe(b,R,1.1)||Oe(b,R,.8)||gs(b,R,Ui)<.25:Math.max(Math.abs(b),Math.abs(R))<45||dl(b,R)<.5||gs(b,R,fl)<.2||R>36&&Math.abs(b)<6)||(kt(Dt[Math.floor(nt()*Dt.length)],b,R,Me*(.8+nt()*.4)),Wi++)}};bt(9,["kayalar","kutukler"],0,1,.8),bt(A===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),bt(26,["kayalar","kayalar","kutukler"],48,110,1.1),A!==1&&bt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),A===0&&(kt("magara",-52,-30,1.6),kt("magara",48,34,1.4),kt("buz",-29.2,-21.5,.62),kt("buz",-18.6,-5.6,.55))}let ce=po-2.9;for(let bt=-ce+2;bt<=ce-2;bt+=2.7){let Lt=()=>(nt()-.5)*.5,Dt=ft.row[Math.floor((bt+60)/9.5)%3];kt(Dt,bt+Lt(),-ce+Lt(),.6+nt()*.14),kt(Dt,-ce+Lt(),bt+Lt(),.6+nt()*.14),Math.abs(bt)>5&&kt(nt()<.35?ft.row[2]:"bush",bt+Lt(),ce+Lt()-.2,nt()<.5?.5:.6),kt(nt()<.35?ft.row[1]:"bush",ce+Lt()-.2,bt+Lt(),.52)}for(let[bt,Lt,Dt]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let qt=Lt;qt<Dt;qt+=2.6)for(let Ht of[-1,1]){let Me=bt?Ht*3.1:qt,$e=bt?qt:Ht*3.1;Pe(Me,$e,-.4)&&kt("bush",Me,$e,.8)}for(let bt=0;bt<260;bt++){let Lt=(nt()-.5)*70,Dt=(nt()-.5)*70;!Pe(Lt,Dt,.9)||Oe(Lt,Dt,1)||gs(Lt,Dt,Ui)<.3||hn(Lt*.16+5,Dt*.16)>.52&&kt(nt()<.7?ft.trees[Math.floor(nt()*8)]:"bush",Lt,Dt,.6+nt()*.22)}for(let bt=0;bt<(e?1500:600);bt++){let Lt=(nt()-.5)*90,Dt=(nt()-.5)*90;if(!Pe(Lt,Dt,.12)||Oe(Lt,Dt,.1)||gs(Lt,Dt,Ui)<.12||Math.abs(Math.max(Math.abs(Lt),Math.abs(Dt))-po)<1.9)continue;let qt=nt();qt<.82?kt("grass",Lt,Dt,.8+nt()*.6):qt<.92?kt(A===1?"grass":"flower",Lt,Dt,.7+nt()*.4):qt<.965?kt("rock",Lt,Dt,.4+nt()*.5):A===1?kt("rock",Lt,Dt,.6+nt()*.4):kt("fern",Lt,Dt,.8+nt()*.5)}if(A!==1)for(let[bt,Lt]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Pe(bt,Lt,.3)&&kt("stump",bt,Lt,.95);for(let bt=0;bt<26;bt++){let Lt=nt()*6.283,Dt=Ui[0]+Math.cos(Lt)*Ui[2]*1.16,qt=Ui[1]+Math.sin(Lt)*Ui[3]*1.12;if(Pe(Dt,qt,-.6)){let Ht=nt();kt(Ht<.4?"rock":Ht<.8?"reed":"bush",Dt,qt,Ht<.4||Ht>=.8?.4+nt()*.4:.8+nt()*.4)}}for(let bt=0;bt<(e?1500:800);bt++){let Lt=nt()*6.283,Dt=47+Math.pow(nt(),.8)*95,qt=Math.cos(Lt)*Dt*1.02,Ht=Math.sin(Lt)*Dt;if(Math.max(Math.abs(qt),Math.abs(Ht))<45||dl(qt,Ht)<.5||gs(qt,Ht,fl)<.2||Ht>36&&Math.abs(qt+3*Math.sin((Ht-40)*.06))<5||hn(qt*.06,Ht*.06+20)<.43&&nt()<.85)continue;let $e=ps(qt,Ht);$e>17||kt(nt()<.9?ft.trees[Math.floor(nt()*8)]:nt()<.5?"rock":"bush",qt,Ht,.85+nt()*.5,$e-.1)}let je=new de,Pi=new ze,Fi=new Y(0,1,0),hi=new St;{let bt=e?60:44,Lt=V.filter(Ht=>Cr[Ht[0]]&&Math.hypot(Ht[1],Ht[3])<bt),Dt=V.filter(Ht=>!Lt.includes(Ht)),qt=xh(Dt);for(let Ht of[...Er(Lt,nt),...Er(U.filter(Me=>Me[0]==="bush"||!Ao[Me[0]]),nt),...Er(U.filter(Me=>Me[0]!=="bush"&&Ao[Me[0]]),nt,!1)])s.add(Ht),Ue.push(Ht);s.add(qt),Ue.push(qt),xt.set(A===2?V.filter(Ht=>Ht[0]==="kiraz"&&Math.abs(Ht[1])<40&&Math.abs(Ht[3])<40).flatMap(Ht=>[0,1,2,3].map(Me=>[Ht[1]+(ms(Me,Ht[1])-.5)*3,ms(Ht[3],Me),Ht[3]+(ms(Ht[1],Me)-.5)*3,3+Me*.4])):[[0,0,0,-50]])}Z.forEach((bt,Lt)=>{if(!bt.length)return;let Dt=new Li(sl(Lt,A===1),lh,bt.length),qt=new St(A===1?"#fff0d8":A===2?"#e8efdf":"#e6edf5");Dt.customDepthMaterial=_r,Dt.userData.ortak=1,bt.forEach(([Ht,Me,$e,Wi,_],k)=>{Dt.setMatrixAt(k,je.compose(new Y(Ht,Me,$e),Pi.setFromAxisAngle(Fi,_),new Y(Wi,Wi*(.9+nt()*.25),Wi))),Dt.setColorAt(k,hi.copy(qt).multiplyScalar(.95+nt()*.3))}),Dt.castShadow=Dt.receiveShadow=!0,Dt.frustumCulled=!1,s.add(Dt),Ue.push(Dt)});for(let bt in yt){let Lt=bt.slice(0,-1),Dt=new Li(a_(Lt,+bt.slice(-1)),fo.inst,yt[bt].length);yt[bt].forEach(([qt,Ht,Me,$e,Wi],_)=>{Dt.setMatrixAt(_,je.compose(new Y(qt,Ht,Me),Pi.setFromAxisAngle(Fi,Wi),new Y($e,$e*(.92+nt()*.2),$e)));let k=.86+nt()*.26;Dt.setColorAt(_,Lt==="grass"||Lt==="reed"?hi.set((Ae(ft.g1,"#ffffff",.25).map,"#fff")).setRGB(A===1?1.25:k,A===1?1:k,A===1?.7:k):Lt==="rock"?hi.set(ft.rock).multiplyScalar(1.9):hi.setRGB(k,k,k*.95))}),Dt.castShadow=!["grass","flower","fern","reed"].includes(Lt),Dt.receiveShadow=!0,Dt.frustumCulled=!1,s.add(Dt),Ue.push(Dt)}}let Ce=1,He="",Ge=-1,ci=wf(s,e),Ii=(V,U)=>{let Z=te.night.value;Bf(V,t.saat?t.saat():12,te.snow.value,A===1?1:0);let ft=[ee.alt,ee.bul,ee.sis].map(yt=>Math.round(yt*60)).join();ft!==He&&(He=ft,si()),Sf(o,Ce),Ge!==ee.surum&&(Ge=ee.surum,a.position.copy(ee.gun).multiplyScalar(117),n.shadowMap.needsUpdate=!0);let nt=ee.sis;s.fog.near=170*(1-nt)+Ct.d*.32*nt,s.fog.far=460*(1-nt)+(Ct.d*1.45+40)*nt,qn.uF.value.set(s.fog.near,s.fog.far),ci.kare(U,Ct.x,0,Ct.z,Ct.d,r,Z),tt.g.instanceCount=Math.round(W*(.55+.45*Qi(ee.ad)))},Qi=V=>V==="firtina"||V==="yagmur"?1:V==="sis"?.7:0,W=tt.g.instanceCount;function si(){let V=cp[A],U=te.night.value;M.c0.value.set(V.g0),M.c1.value.set(V.g1),M.c2.value.set(V.g2),M.rk.value.set(V.rock),M.hi.value.set(V.hi),P.w0.value.set(V.w0),P.w1.value.set(V.w1);let Z=new St(V.sky).lerp(new St("#0e1a35"),U),ft=new St(V.fog).lerp(new St("#142240"),U);s.background.copy(Z.lerp(ft,.6)),s.fog.color.copy(ft),P.fg.value.copy(ft),qn.fg.value.copy(ft),a.color.set("#fff0d2").lerp(new St("#7fa4ff"),U),a.intensity=3.1*(1-U)+.95*U,o.intensity=1.75*(1-U)+.62*U,o.color.set("#d2e8ff").lerp(new St("#5a76c8"),U),o.groundColor.set(A===1?"#c09a5c":"#9a9a5c").lerp(new St("#28305a"),U),c.intensity=.5*(1-U)+.06*U,u.intensity=26*(.25+U*2.2),h.intensity=60*U,bf({sun:a,hemi:o,fill:c,sc:s},U,A===1?1:0),Ce=o.intensity,P.fg.value.copy(s.fog.color),qn.fg.value.copy(s.fog.color)}let Re=jd(s,fo,{U:te,HU:Ki,spr:$}),ke=0,Mt={},ei=V=>{let U="u"+A+V;return Mt[U]?Mt[U].mesh?Mt[U]:null:(Mt[U]={},Promise.all([rp(U,en),ul("canli.webp?v="+en)]).then(([{M:Z,g:ft}])=>{ft.g&&!s.environment&&(s.environment=ip(n));let nt=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+U[1]],yt=new xr(Z,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1,...ft}),kt=yt.ekle;yt.ekle=($t,ge,Pe,Oe,ce,je,Pi,Fi)=>kt.call(yt,$t,ge,Pe,Oe,ce,je,Pi,0,0,0,Fi||nt,0),s.add(yt.mesh),Mt[U]=yt}).catch(Z=>{console.error(Z)}),null)};function Zt(){for(let V in Mt)Mt[V].mesh&&(Mt[V].mesh.visible=!1);M.tMap.value&&M.tMap.value.dispose(),M.tMap.value=o_(A,x(),e?2048:1024),Ot&&(s.remove(Ot),Ot.geometry.dispose()),Ot=wt(c_(A)),s.add(Ot);for(let V in d)V in x()||(s.remove(d[V].grp),delete d[V]);for(let V in x())zt(V);ve(),p&&p.dispose(),p=Jd(s,A,fo.char,{blobG:st,blobM:Vt,quad:K,WALL:op,HS:po,asker:ei,yas:Re,YOLLAR:Zd}),ie(),si()}let Ct={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},F=()=>{Ct.td=gi(Ct.td,34,210),Ct.tx=gi(Ct.tx,-36,36),Ct.tz=gi(Ct.tz,-36,40),Ct.tp=gi(Ct.tp,.42,1.2)},S=()=>{let V=Math.cos(Ct.p)*Ct.d;r.position.set(Ct.x+Math.sin(Ct.a)*V,Math.sin(Ct.p)*Ct.d,Ct.z+Math.cos(Ct.a)*V),r.lookAt(Ct.x,1,Ct.z)},X=new Map,gt=0,lt=0,Bt=0,Rt=0,At=(V,U)=>{let Z=2*Math.tan(r.fov*Math.PI/360)*Ct.d/i.clientHeight,ft=-V*Z,nt=-U*Z/Math.sin(Ct.p),yt=Math.sin(Ct.a),kt=Math.cos(Ct.a);return[ft*kt+nt*yt,-ft*yt+nt*kt]},ht=null;i.addEventListener("pointerdown",V=>{if(!ht){try{i.setPointerCapture(V.pointerId)}catch{}X.set(V.pointerId,[V.clientX,V.clientY]),X.size===1&&(gt=0),lt=Bt=0,t.touch&&t.touch()}}),i.addEventListener("pointermove",V=>{let U=X.get(V.pointerId);if(!U)return;let Z=[V.clientX,V.clientY];if(X.size===1){let ft=Z[0]-U[0],nt=Z[1]-U[1];if(gt+=Math.abs(ft)+Math.abs(nt),gt<7)return;if(V.buttons===2||V.shiftKey)Ct.ta-=ft*.006,Ct.tp+=nt*.004;else{let[yt,kt]=At(ft,nt);Ct.tx+=yt,Ct.tz+=kt,Ct.x+=yt,Ct.z+=kt,lt=yt,Bt=kt}}else{gt=99;let ft=[...X.entries()].find(([ce])=>ce!==V.pointerId)[1],nt=Math.hypot(U[0]-ft[0],U[1]-ft[1]),yt=Math.hypot(Z[0]-ft[0],Z[1]-ft[1]),kt=Math.atan2(U[1]-ft[1],U[0]-ft[0]),$t=Math.atan2(Z[1]-ft[1],Z[0]-ft[0]);nt>8&&yt>8&&(Ct.td*=nt/yt);let ge=$t-kt;ge>3&&(ge-=6.283),ge<-3&&(ge+=6.283),Ct.ta+=ge;let[Pe,Oe]=At((Z[0]-U[0])/2,(Z[1]-U[1])/2);Ct.tx+=Pe,Ct.tz+=Oe}X.set(V.pointerId,Z),F()});let _t=V=>{if(X.has(V.pointerId)){if(X.delete(V.pointerId),V.type==="pointerup"&&gt<7&&!X.size){let U=i.getBoundingClientRect(),Z=at(V.clientX-U.left,V.clientY-U.top);t.tap&&t.tap(Z)}X.size&&(gt=99)}};i.addEventListener("pointerup",_t),i.addEventListener("pointercancel",_t),i.addEventListener("contextmenu",V=>V.preventDefault()),i.addEventListener("wheel",V=>{V.preventDefault(),!ht&&(Ct.td*=Math.exp(V.deltaY*.0012),F())},{passive:!1});let Gt=new Y,z=(V,U,Z)=>(Gt.set(V,U,Z).project(r),[(Gt.x*.5+.5)*i.clientWidth,(-Gt.y*.5+.5)*i.clientHeight,Gt.z]);function at(V,U){let Z=null,ft=1;for(let nt in d){let[yt,kt,$t]=An[nt],ge=Math.min(d[nt].top,9),Pe=z(yt,ge*.4,kt),Oe=z(yt+Math.cos(Ct.a)*$t,ge*.4,kt-Math.sin(Ct.a)*$t),ce=Math.hypot(Oe[0]-Pe[0],Oe[1]-Pe[1]),je=Math.hypot((V-Pe[0])/ce,(U-Pe[1])/(ce*.9));je<ft&&(ft=je,Z=nt)}return Z}let pt=()=>{let V=i.clientWidth,U=i.clientHeight;!V||!U||(n.setSize(V,U,!1),r.aspect=V/U,r.updateProjectionMatrix())};new ResizeObserver(pt).observe(i),pt(),Zt(),S();let vt=performance.now(),Ft=0,Ut=0,jt=0;function mt(V){if(t.elle||(g=requestAnimationFrame(mt)),!I)return;let U=Math.min(.1,(V-Rt)/1e3||.016);Rt=V;let Z=te.time.value=(V-vt)/1e3;if(jt++,ht){ht.kare(U,V,Z);return}if(ii.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(ke-=U)<0){ke=.3+Math.random()*.4;let nt=te.night.value,yt=te.snow.value;if(Ai.dongu("d_ruzgar",.08+yt*.24),Ai.dongu("d_kus",(1-yt)*(1-nt)*.34),Ai.dongu("d_gece",(1-yt)*nt*.3),nt<.5&&Math.random()<.5){let kt=Object.keys(he).filter(ge=>he[ge]),$t=An[kt.length&&Math.random()<.6?kt[Math.random()*kt.length|0]:"smith"];if($t){let ge=Math.hypot($t[0]-Ct.x,$t[1]-Ct.z);Ai.cal("cekic",.22*Math.max(0,1-ge/(Ct.d*.6+10)),0,1)}}}Ii(U,Z),tn.uT.value=Z,s.environment&&(s.environmentIntensity=.5*(1-.72*te.night.value)),tn.uN.value=te.night.value,tn.uSD.value.copy(ii.uSD.value),X.size||(Ct.tx+=lt,Ct.tz+=Bt,lt*=.92,Bt*=.92,F());let ft=1-Math.exp(-U*11);for(let nt of["x","z","d","a","p"])Ct[nt]+=(Ct["t"+nt]-Ct[nt])*ft;S();{let nt=Yt?Ct.d>84:Ct.d>92;if(nt!==Yt){Yt=nt;for(let yt in d)al(d[yt].grp,Yt)}for(let yt in Mt)Mt[yt].kademe&&Mt[yt].kademe(Yt?2:1)}if(Math.abs(Ft-te.night.value)>.002&&(te.night.value+=(Ft-te.night.value)*Math.min(1,U*2.2),si()),Math.abs(Ut-te.snow.value)>.002){let nt=te.snow.value;te.snow.value+=(Ut-nt)*Math.min(1,U*1.6),nt>.5!=te.snow.value>.5&&(n.shadowMap.needsUpdate=!0)}for(let nt in d){let yt=d[nt];for(let[kt,$t,ge]of yt.spin)kt.rotateOnAxis($t,ge*U);if(yt.born){let kt=Math.max(0,(V-yt.born)/620);if(kt<1){let $t=1+.16*Math.sin(kt*Math.PI)*(1-kt)-Math.pow(1-kt,4)*.5;yt.grp.scale.set(2-$t,$t,2-$t)}else yt.grp.scale.set(1,1,1),yt.born=0}}for(let nt in he){let yt=d[nt];if(!(!he[nt]||!yt)&&(yt.vinc&&yt.vinc.kare(Z+yt.grp.position.x),yt.yuk)){let kt=he[nt],$t=Array.isArray(kt)?gi((Date.now()-kt[0])/(kt[1]-kt[0]),0,1):typeof kt=="number"&&kt!==1?kt:.55;yt.yuk.m.material.kes.value=.25+yt.yuk.top*(.12+.9*$t)}}u.intensity=26*(.25+te.night.value*2.2)*(1+.14*Math.sin(Z*11)*Math.sin(Z*7.3)),Tt.value.set(Ct.x+Math.sin(Ct.a)*8,0,Ct.z+Math.cos(Ct.a)*8),tt.m.visible=te.snow.value>.02,p&&p.tick(Z,U),n.render(s,r),t.frame&&t.frame(z,V)}return t.elle||(g=requestAnimationFrame(mt)),{kare:mt,sc:s,yeni(V){A=V,te.tr.value=V;for(let U in he)delete he[U];Zt()},ic:{wm:O,WU:P,smat:y,look:si},alt(V){ht=V,X.clear(),lt=Bt=0,V||(si(),pt(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0)},size:pt,C:Ct,S:d,re:n,SLOT:An,scr:z,pick:at,stage:ln,lim:F,set(V){if(V.lv&&(f=V.lv),V.tr!=null&&V.tr!==A)A=V.tr,te.tr.value=A,Zt();else if(V.lv){let U=0;for(let Z in x())(!d[Z]||d[Z].l!==f(Z))&&((d[Z]?ln(d[Z].l):-1)!==ln(f(Z))&&!he[Z]?(zt(Z),d[Z].born=performance.now(),U=1):d[Z].l=f(Z));U&&ie()}V.night!=null&&(Ft=+V.night),V.snow!=null&&(Ut=V.snow?1:0)},insa(V,U,Z){["wall","rally","trap"].includes(V)||!d[V]||!!he[V]==!!U||(he[V]=U?Z||1:0,zt(V),d[V].born=performance.now(),ie())},focus(V,U){let[Z,ft,nt]=An[V];Ct.tx=Z+.5,Ct.tz=ft+.5,Ct.td=U||Math.max(46,nt*11),lt=Bt=0,F()},live(V){I=V},frames:()=>jt,info:()=>n.info.render}}var ni=150,Yi=6.28318,Jn=(i,t,e)=>new Y(i,t,e),Rn=(i,t,e)=>i+(t-i)*e,Di=[{id:"ev",tip:"koy",ad:"K\xF6y\xFCm",x:0,z:2,R:14,tr:0,l:12,ben:1},{id:"k1",tip:"koy",ad:"Kuzgun Yurdu",x:-50,z:-80,R:13,tr:0,l:9},{id:"k2",tip:"koy",ad:"Ayaz Kalesi",x:72,z:-92,R:13,tr:0,l:17},{id:"k3",tip:"koy",ad:"Serap Vahas\u0131",x:-66,z:88,R:13,tr:1,l:11},{id:"k4",tip:"koy",ad:"Kumkap\u0131",x:26,z:84,R:13,tr:1,l:18},{id:"k5",tip:"koy",ad:"Ye\u015Fil Vadi",x:-48,z:0,R:13,tr:2,l:8},{id:"k6",tip:"koy",ad:"Me\u015Fe Kalesi",x:88,z:16,R:13,tr:2,l:15},{id:"k7",tip:"koy",ad:"Alt\u0131n Kum",x:86,z:78,R:13,tr:1,l:7},{id:"b0",tip:"boss",b:0,ad:"Fafnir",tur:"Runik Ejder",l:40,x:106,z:-36,R:17,s:1.8},{id:"b1",tip:"boss",b:1,ad:"Gorgoroth",tur:"Kaya Titan\u0131",l:30,x:-92,z:-42,R:15,s:1.8},{id:"b2",tip:"boss",b:2,ad:"Jormung",tur:"Buz Devi",l:35,x:6,z:-112,R:15,s:1.8},{id:"b3",tip:"boss",b:3,ad:"Azazel",tur:"\xC7\xF6l Deh\u015Feti",l:25,x:-14,z:116,R:15,s:1.75},{id:"b4",tip:"boss",b:4,ad:"Kelpie",tur:"Deniz Canavar\u0131",l:20,x:-78,z:36,R:0,s:1.85,sy:-.25},{id:"n0",tip:"kay",k:"f6",ad:"Bu\u011Fday Tarlas\u0131",r:"tah\u0131l",x:24,z:14,R:6,l:4},{id:"n1",tip:"kay",k:"f7",ad:"Vadi Tarlas\u0131",r:"tah\u0131l",x:-22,z:22,R:6,l:3},{id:"n2",tip:"kay",k:"f0",ad:"Orman Kamp\u0131",r:"odun",x:-24,z:-24,R:6,l:5},{id:"n3",tip:"kay",k:"f5",ad:"Ta\u015F Oca\u011F\u0131",r:"ta\u015F",x:24,z:-28,R:6,l:5},{id:"n4",tip:"kay",k:"f4",ad:"Demir Madeni",r:"demir",x:68,z:-20,R:6,l:7},{id:"n5",tip:"kay",k:"f5",ad:"Buz Oca\u011F\u0131",r:"ta\u015F",x:-18,z:-74,R:6,l:6,tr:0},{id:"n6",tip:"kay",k:"f4",ad:"Kum Madeni",r:"demir",x:-34,z:66,R:6,l:6,tr:1},{id:"n7",tip:"kay",k:"f8",ad:"Vaha Tarlas\u0131",r:"tah\u0131l",x:58,z:98,R:6,l:6,tr:1},{id:"n8",tip:"kay",k:"f0",ad:"\xC7am Kamp\u0131",r:"odun",x:60,z:-62,R:6,l:6,tr:0},{id:"c0",tip:"kamp",ad:"Haydut Kamp\u0131",x:14,z:38,R:6,l:6},{id:"c1",tip:"kamp",ad:"Ya\u011Fmac\u0131 Kamp\u0131",x:-4,z:-42,R:6,l:9},{id:"c2",tip:"kamp",ad:"\xC7\xF6l Haydutlar\u0131",x:60,z:52,R:6,l:14},{id:"c3",tip:"kamp",ad:"Buzul Ya\u011Fmac\u0131lar\u0131",x:-88,z:-102,R:6,l:18}],zs=[-93,36,25,20],El=(i,t)=>{let e=Math.atan2(t-zs[1],i-zs[0]);return Math.hypot((i-zs[0])/zs[2],(t-zs[1])/zs[3])-1-.07*Math.sin(e*3+1)-.05*Math.sin(e*5)},Ma=i=>46+13*Math.sin(i*.029+.7)+5*Math.sin(i*.083),xl=(i,t)=>(Math.abs(i-Ma(t))-3.4)/3.2,yl=[-58,-14,40,92],Tn=(i,t)=>{let e=t+26*(hn(i*.018+3,t*.018+7)-.5);return[1-mi(-58,-42,e),mi(42,58,e)]},gl=(i,t)=>1-mi(14,25,Math.hypot(i-106,t+36)+7*(Is(i*.12,t*.12)-.5)),gp=[];var mo=null,Ne=121,Hs=2*ni/(Ne-1),vh=(i,t)=>{let e=1-Math.abs(2*Is(i*.021+7.3,t*.021+2.1)-1),n=Math.max(Math.abs(i),Math.abs(t)),s=mi(.8,.97,e)*mi(.38,.55,Is(i*.012+40,t*.012))+mi(118,148,n+10*(Is(i*.05,t*.05)-.5))*1.25;for(let r of Di){let a=r.tip==="boss"&&r.b===4?22:r.R+3,o=Math.hypot(i-r.x,t-r.z);o<a+16&&(s*=mi(a,a+15,o))}return s*=mi(.4,3,xl(i,t))*mi(.15,.7,El(i,t)),s},Il=(i,t)=>{if(!mo)return 0;let e=gi((i+ni)/Hs,0,Ne-1.001),n=gi((t+ni)/Hs,0,Ne-1.001),s=e|0,r=n|0,a=e-s,o=n-r,c=(l,u)=>mo[l+u*Ne];return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-o)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*o},Io=(i,t)=>1-Math.abs(2*Is(i,t)-1),un=(i,t)=>{let e=vh(i,t)*(1-.88*Il(i,t)),n=Math.max(0,(hn(i*.035+3,t*.035)-.42)*5)+(e>.002?e*(3+17*Math.pow(Io(i*.043+9,t*.043+3),1.5)+7*Io(i*.11+2,t*.11)+2.6*Io(i*.27,t*.27+7)):0)+(hn(i*.25,t*.25)-.5)*.5,s=0;for(let a of Di)if(a.R){let o=Math.hypot(i-a.x,t-a.z);o<a.R+8&&(s=Math.max(s,1-mi(a.R,a.R+8,o)))}n*=1-s;let r=a=>{let o=mi(.35,-.4,a);n=n*(1-mi(1.4,.15,a))-o*2.2};return r(xl(i,t)),r(El(i,t)*5),n},l_=(i,t)=>{for(let e of yl){let n=i-Ma(e);if(Math.abs(t-e)<2.2&&Math.abs(n)<8.4)return .5+1.15*Math.sqrt(Math.max(0,1-(n/8.4)**2))}return-9},go=(i,t)=>Math.max(un(i,t),l_(i,t),-.75),vr=null,Cl=(i,t)=>[gi(Math.round((i+ni)/Hs),1,Ne-2),gi(Math.round((t+ni)/Hs),1,Ne-2)];function A_(){vr=new Float32Array(Ne*Ne);for(let i=0;i<Ne;i++)for(let t=0;t<Ne;t++){let e=-ni+t*Hs,n=-ni+i*Hs,r=1+vh(e,n)*26;xl(e,n)<.55&&(r=yl.some(a=>Math.abs(n-a)<1.8)?1:900),El(e,n)<.05&&(r=900),Math.max(Math.abs(e),Math.abs(n))>126&&(r+=40);for(let a of Di)a.R&&Math.hypot(e-a.x,n-a.z)<a.R-1&&(r+=7);vr[t+i*Ne]=r}}function ml(i,t){let[e,n]=Cl(...i),[s,r]=Cl(...t),a=Ne*Ne,o=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),l=[],u=e+n*Ne,h=s+r*Ne,A=p=>Math.hypot(p%Ne-s,(p/Ne|0)-r)*.28,f=(p,g)=>{l.push([g,p]);let I=l.length-1;for(;I;){let x=I-1>>1;if(l[x][0]<=l[I][0])break;[l[x],l[I]]=[l[I],l[x]],I=x}},d=()=>{let p=l[0],g=l.pop();if(l.length){l[0]=g;let I=0;for(;;){let x=2*I+1;if(x>=l.length||(x+1<l.length&&l[x+1][0]<l[x][0]&&x++,l[I][0]<=l[x][0]))break;[l[x],l[I]]=[l[I],l[x]],I=x}}return p};for(o[u]=0,f(u,A(u));l.length;){let[p,g]=d();if(g===h)break;if(p>o[g]+A(g)+.001)continue;let I=g%Ne,x=g/Ne|0;for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){if(!y&&!M)continue;let v=I+y,C=x+M;if(v<1||C<1||v>Ne-2||C>Ne-2)continue;let B=v+C*Ne,w=o[g]+(y&&M?1.414:1)*(vr[g]+vr[B])/2;w<o[B]&&(o[B]=w,c[B]=g,f(B,w+A(B)))}}let m=[];for(let p=h;p!==-1;p=c[p])m.push([-ni+p%Ne*Hs,-ni+(p/Ne|0)*Hs]);m.reverse(),m[0]=[...i],m[m.length-1]=[...t];for(let p=0;p<4;p++)m=m.map((g,I)=>I&&I<m.length-1&&!yl.some(x=>Math.abs(g[1]-x)<3&&Math.abs(g[0]-Ma(x))<10)?[(m[I-1][0]+2*g[0]+m[I+1][0])/4,(m[I-1][1]+2*g[1]+m[I+1][1])/4]:g);return m}var _l=class i{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:n}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=(t-n[s-1])/(n[s]-n[s-1]||1),a=e[s-1],o=e[s];return[Rn(a[0],o[0],r),Rn(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let n=0;n<this.L.length;n++)this.d[n]<t&&e.push(this.L[n]);return e.push(this.at(t).slice(0,2)),new i(e)}ters(){return new i([...this.L].reverse())}};function mp(i,t,e){let n=ma(`${e?"kale":"sehir"}_${i}_${t<8?2:t<13?3:t<18?4:5}`);if(n)return n;let s=Od(()=>Ca("main",i,t,7.4)),r=wn[i],a=t<8?2:t<13?3:t<18?4:5,o=13.2;s.ao=0;let c=7,l=i===1?r.wall:t<8?r.wood:r.stone,u=1.9+a*.28;s.push(0,0,0);for(let f=0;f<c;f++){let d=.62+f/(c-1)*(Yi-1.24),m=10.1;We(s,r,i,Math.max(1,a-1),Math.sin(d)*m,Math.cos(d)*m,2.5,2.1,1.35,{ry:d+Math.PI,rh:i===1?.8:1.3})}let h=34,A=.2;for(let f=0;f<h;f++){let d=A+(Yi-2*A)*(f+.5)/h,m=Yi*o/h*.96;s.push(Math.sin(d)*o,0,Math.cos(d)*o,d),s.with(i===1?"siva":t<8?"kalas":"kaya",()=>{s.box(0,-.5,0,m,u+.5,.8,l,{j:.05,tz:.85});for(let p of[-1,1])s.box(p*m*.25,u,.18,m*.26,.42,.32,l,{j:.06})}),s.box(0,u*.72,.4,m,.14,.08,i===1?r.trim:r.wood2),s.pop()}for(let f=0;f<8;f++){let d=f<2?(f?1:-1)*A*1.05:A+(Yi-2*A)*(f-1)/7,m=Math.sin(d)*o,p=Math.cos(d)*o;s.push(m,0,p,d),s.with(i===1?"siva":"kaya",()=>s.cyl(0,-.5,0,1.05,.92,u+1.7,9,l===r.wood?r.stone:l,{j:.06})),i===1?H.dome(s,0,u+1.2,0,.85,f<2?r.gold:r.roof,{n:10}):(s.cyl(0,u+1.15,0,1.15,1.15,.22,9,r.dark,{cap:1}),s.croof(0,u+1.35,0,1.35,1.5,9,r.roof,{bell:1})),f<2&&H.flag(s,0,u+3,0,1.3,.7,r.ban,.5),s.pop()}return s.pop(),s}function h_(i){let t=ma("kamp_"+i);if(t)return t;let e=new Ti(31),n=wn[i];e.workers=[],e.subs=[];for(let s=0;s<4;s++){let r=s*1.45+2.2,a=4.1;e.push(Math.sin(r)*a,0,Math.cos(r)*a,r),e.with("kumas",()=>{e.cyl(0,0,0,1.5,0,2.3,8,s%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let o=0;o<4;o++)e.beam([0,2,0],[Math.sin(o*1.57+.4)*.5,2.8,Math.cos(o*1.57+.4)*.5],.08,n.wood2);e.pop()}for(let s=0;s<12;s++){let r=s/12*Yi+.1;s>9||(e.push(Math.sin(r+1)*6.2,0,Math.cos(r+1)*6.2,r+1),e.beam([0,-.2,0],[0,1.6,.7],.22,n.wood,{tp:.3}),e.beam([.5,-.2,0],[.5,1.4,.6],.2,n.wood2,{tp:.3}),e.pop())}return H.logs,e.with("kaya",()=>{for(let s=0;s<7;s++)e.box(Math.sin(s*.9)*.75,0,Math.cos(s*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:s})}),H.flag(e,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),e.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,n.wood),e}function u_(){let i=new Ti(8);i.ao=0;let t=14,e=8.4;return i.with("kaya",()=>{for(let n=0;n<t;n++){let s=-e+2*e*n/t,r=s+2*e/t,a=(s+r)/2,o=.4+1.15*Math.sqrt(1-(a/e)**2);i.box(a,o-.55,0,2*e/t+.06,.6,4.2,"#a9aaa2",{j:.08});for(let c of[-1,1])i.box(a,o,c*2,2*e/t+.04,.6,.34,"#b8b8ae",{j:.12})}for(let n of[-2.8,2.8])i.box(n,-3,0,1.1,4.2,3.6,"#8f918c",{j:.06});for(let n of[-e,e])for(let s of[-1,1])i.box(n,-.3,s*2.1,.8,1.9,.8,"#b0b0a6",{j:.08})}),i}var yh=class{constructor(t,e,n=520){this.n=n,this.i=0,this.p=Array.from({length:n},()=>({o:9,u:1}));let s=this.g=new Ji,r=new Ei(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new ri(new Float32Array(n*4),4),this.c=new ri(new Float32Array(n*4),4),this.e=new ri(new Float32Array(n*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new pe(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{tNz:ii.tNz},{blending:Ls,blendEquation:cn,blendSrc:Pn,blendDst:qa}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,n,s,r,a,o,c,l,u,h,A=0,f=0,d=1.2){let m=this.p[this.i=(this.i+1)%this.n];Object.assign(m,{x:t,y:e,z:n,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:A,g:f,sr:d,o:0,d:Math.random()*6}),m.c=u}kare(t){let e=0;for(let n of this.p){if(n.o>=n.u)continue;n.o+=t;let s=n.o/n.u;if(s>=1)continue;let r=Math.exp(-n.sr*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.g*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let a=e++;this.a.setXYZW(a,n.x,n.y,n.z,Rn(n.r,n.r2,Math.sqrt(s)));let o=n.c[0],c=n.c[1]||o;this.c.setXYZW(a,Rn(o.r,c.r,s),Rn(o.g,c.g,s),Rn(o.b,c.b,s),n.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,n.ek,n.d+n.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let n of[this.a,this.c,this.e])n.clearUpdateRanges(),n.addUpdateRange(0,e*n.itemSize),n.needsUpdate=!0}},qe=i=>new St(i),ki={ates:[qe("#ff9a2e"),qe("#c81e04")],duman:[qe("#5a4a44"),qe("#2a2526")],toz:[qe("#cbb48c"),qe("#a8946c")],buz:[qe("#d4f1ff"),qe("#74bfe6")],kaya:[qe("#8f8d80"),qe("#6b6a60")],yesil:[qe("#b8ffcf"),qe("#2fdc7c")],zehir:[qe("#ffe28a"),qe("#e08a1c")],su:[qe("#ffffff"),qe("#9fdfe0")],sudk:[qe("#5fd8c0"),qe("#2b8f98")],kan:[qe("#ffd8b0"),qe("#c8583a")],altin:[qe("#fff3b0"),qe("#ffc23a")],kar:[qe("#ffffff"),qe("#dbe8f4")]};function f_(i,t){let e={tNz:ii.tNz,tMap:{value:i},tC:tn.tC,uT:te.time,tG:ii.tG,mG:ii.mG,uN:te.night},n=new di({color:"#fff"});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},n}var Ip=["#6fa3e0","#35c2b8","#8cc45c"].map(qe),d_=qe("#a03028"),p_=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],g_=1.3;async function Cp(i,t){let{re:e,ic:n}=i,s=e.domElement,r=t.q??1,a=new ns,o=new Bi(30,1,3,620);a.fog=new js("#c5dfeb",150,420),a.background=new St("#a9d3ee"),await ul("canli.webp?v="+t.v);let c=_=>new Promise(k=>setTimeout(()=>k(_&&_()),0)),l=new os("#fff0d0",3.1),u=new ir("#cfe6ff","#a08c5c",1.75),h=new os("#ffe0b8",.45);l.castShadow=!0;let A=r?2048:1024;l.shadow.mapSize.set(A,A),l.shadow.bias=-7e-4,l.shadow.normalBias=.09,l.shadow.radius=2,h.position.set(60,40,10),a.add(l,l.target,u,h);let f=Di[0];f.tr=t.tr||0,await c(A_);let d=Di.filter(_=>!_.ben).sort((_,k)=>Math.hypot(_.x,_.z)-Math.hypot(k.x,k.z)),m=[],p=_=>{let k=Math.atan2(f.x-_.x,f.z-_.z),E=_.R?_.R-(_.tip==="koy"?.5:_.tip==="boss"?3:1.5):16;return _.b===4?[-64,35]:(_.tip==="koy"&&(k=0),[_.x+Math.sin(k)*E,_.z+Math.cos(k)*E])},g=[f.x,f.z+13.4];for(let _ of d){_.on=p(_);let k=ml(g,_.on);m.push(k);for(let[E,b]of k){let[R,D]=Cl(E,b),Q=R+D*Ne;vr[Q]<100&&(vr[Q]=Math.min(vr[Q],.28)),gp.push([E,b])}}await c(),mo=new Float32Array(Ne*Ne);for(let[_,k]of gp){let[E,b]=Cl(_,k);for(let R=-3;R<=3;R++)for(let D=-3;D<=3;D++){let Q=E+D+(b+R)*Ne;E+D>=0&&b+R>=0&&E+D<Ne&&b+R<Ne&&(mo[Q]=Math.max(mo[Q],1-mi(1,3.4,Math.hypot(D,R))))}}let I=(()=>{let _=document.createElement("canvas"),k=_.width=_.height=r?1536:1024,E=_.getContext("2d"),b=k/(2*ni),R=q=>(q+ni)*b;E.fillStyle="#000",E.fillRect(0,0,k,k),E.lineCap=E.lineJoin="round",E.globalCompositeOperation="lighter";let D=(q,et,it,ot)=>{let Qt=E.createRadialGradient(R(q),R(et),0,R(q),R(et),it*b);Qt.addColorStop(0,ot),Qt.addColorStop(.72,ot),Qt.addColorStop(1,"#000"),E.fillStyle=Qt,E.fillRect(R(q)-it*b,R(et)-it*b,2*it*b,2*it*b)};E.globalCompositeOperation="lighten";for(let[q,et]of[[3,"#400000"],[2.1,"#900000"],[1.3,"#ff0000"]]){E.strokeStyle=et,E.lineWidth=q*b;for(let it of m)E.beginPath(),it.forEach(([ot,Qt],Nt)=>E[Nt?"lineTo":"moveTo"](R(ot),R(Qt))),E.stroke()}for(let q of Di)q.tip==="koy"?(D(q.x,q.z,16.4,"#0000d0"),D(q.x,q.z+14,3,"#b00000")):q.tip==="kamp"?D(q.x,q.z,8.5,"#d00000"):q.tip==="kay"?D(q.x,q.z,7.4,"#900000"):q.b!==4&&D(q.x,q.z,13,q.b===0?"#300000":"#a00000");let Q=new $s(_);return Q.colorSpace=wi,Q.anisotropy=4,Q.generateMipmaps=!0,Q.minFilter=ai,Q})();await c();let x=f_(I,ni),y=5,M=2*ni/y,v=r?46:32;for(let _=0;_<y;_++){for(let k=0;k<y;k++){let E=new Ei(M,M,v,v).rotateX(-Math.PI/2).translate(-ni+M*(k+.5),0,-ni+M*(_+.5)),b=E.attributes.position,R=E.attributes.normal,D=new Float32Array(b.count*4),Q=.8;for(let et=0;et<b.count;et++){let it=b.getX(et),ot=b.getZ(et);b.setY(et,un(it,ot));let Qt=Jn(un(it-Q,ot)-un(it+Q,ot),2*Q,un(it,ot-Q)-un(it,ot+Q)).normalize();R.setXYZ(et,Qt.x,Qt.y,Qt.z);let Nt=Tn(it,ot);D[et*4]=Nt[0],D[et*4+1]=Nt[1],D[et*4+2]=gl(it,ot),D[et*4+3]=mi(.44,.56,hn(it*.05+11,ot*.05+3))}E.setAttribute("aw",new we(D,4)),E.computeBoundingSphere();let q=new pe(E,x);q.receiveShadow=!0,a.add(q)}await c()}{let E=new Ei(660,660,78,78).rotateX(-Math.PI/2),b=E.attributes.position,R=new Float32Array(b.count*4);for(let Q=0;Q<b.count;Q++){let q=b.getX(Q),et=b.getZ(Q),it=Math.max(Math.abs(q),Math.abs(et));b.setY(Q,it<147?-14:it<152?un(gi(q,-ni,ni),gi(et,-ni,ni))-.6:5+26*Math.pow(Io(q*.021+9,et*.021),1.3)+9*Io(q*.06,et*.06));let ot=Tn(q,et);R[Q*4]=ot[0],R[Q*4+1]=ot[1]}E.computeVertexNormals(),E.setAttribute("aw",new we(R,4));let D=new pe(E,x);a.add(D)}let C=(_,k,E,b,R,D)=>{let Q=new Ei(E-_,b-k,R,D).rotateX(-Math.PI/2).translate((_+E)/2,-.42,(k+b)/2),q=Q.attributes.position,et=new Float32Array(q.count);for(let ot=0;ot<q.count;ot++)et[ot]=-.42-un(q.getX(ot),q.getZ(ot));Q.setAttribute("dp",new we(et,1));let it=new pe(Q,n.wm);it.renderOrder=1,a.add(it)};for(let _=-150;_<150;_+=60){let k=[0,15,30,45,60].map(E=>Ma(_+E));C(Math.min(...k)-9,_,Math.max(...k)+9,_+60,26,44)}C(-122,12,-62,62,44,38),await c();let B={value:1},w={value:0},T=yr(new di({vertexColors:!0,shadowSide:Se}),"std",w),L=yr(new di({vertexColors:!0,shadowSide:Se}),"std",B),P=[],O=(_,k,E=0,b=1)=>{let R=new Zi,D=Tn(k.x,k.z)[0]>.5,Q=q=>{let et=new pe(q.done(),D?L:T);return et.castShadow=et.receiveShadow=!0,et};R.add(Q(_));for(let q of _.subs||[]){let et=Q(q.g);et.position.copy(q.p);let it=Jn(0,0,0),ot=new ze,Qt=Jn(1,1,1);q.m.decompose(it,ot,Qt),et.scale.copy(Qt),et.quaternion.copy(ot),R.add(et),P.push([et,new Y(...q.ax),q.sp,R])}return R.position.set(k.x,.03,k.z),R.rotation.y=E,R.scale.setScalar(b),a.add(R),k.G=R,R};for(let _ of Di)_.tip==="koy"?O(mp(_.tr,_.l),_):_.tip==="kay"?O(Ca(_.k,_.tr??2,6+_.l,4.2),_,Math.atan2(f.x-_.x,f.z-_.z)*.3,1.15):_.tip==="kamp"&&O(h_(Tn(_.x,_.z)[1]>.5?1:0),_),await c();{let k=u_().done();for(let E of yl){let b=new pe(k,Tn(Ma(E),E)[0]>.5?L:T);b.position.set(Ma(E),0,E),b.castShadow=b.receiveShadow=!0,a.add(b)}}let N=Sn(71),K=[],$=[[],[],[]].map(()=>[[],[],[],[],[]]),J=(_,k,E)=>{for(let b of Di)if(Math.hypot(_-b.x,k-b.z)<(b.b===4?9:b.R+E))return!1;return xl(_,k)>.55&&El(_,k)>.06&&Il(_,k)<.72},rt=["cam","cam","ikiz","hus","cam","egri","kuru"],G=["mese","uvez","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","mese","kiraz"],j=["hurma","palm","akasya","yuka","ilgin","hurma"];for(let _=0;_<(r?9e3:5200);_++){let k=(N()-.5)*2*(ni-6),E=(N()-.5)*2*(ni-6),b=Tn(k,E),R=hn(k*.05+11,E*.05+3);if(!J(k,E,1.2))continue;if(gl(k,E)>.25){N()<.16&&K.push(["kuru",k,un(k,E)-.1,E,4.2+N()*1.5,N()<.5?1:-1,.42]);continue}let D=b[1]>.5;if(R<(D?.55:.47)?N()>(D?.035:.07):N()>(D?.42:.78))continue;let Q=un(k,E);if(Q>(b[0]>.5?12:9.5))continue;let q=b[0]>.5,et=N(),it=q?rt:D?j:G,ot=q&&hn(k*.09,E*.09)>.56?"cam":it[Math.floor((hn(k*.06+50,E*.06)*1.7+N()*.55)%1*it.length)];ot==="kiraz"&&et>.3||ot==="ilgin"&&et>.4||K.push([ot,k,Q-.12,E,va[ot][2]*(.72+N()*.38),N()<.5?1:-1,.88+N()*.2,q?1:0])}let ct=[[],[]];for(let _=0;_<260;_++){let k=(N()-.5)*270,E=(N()-.5)*270,b=Tn(k,E);if(!J(k,E,1.5)||gl(k,E)>.3)continue;let R=b[0]>.5?["yigin","tumsek","dalga","sirt","buz"]:["kayalar","kutukler","kayalar"],D=R[Math.floor(N()*R.length)];ct[b[0]>.5?1:0].push(...nl(D,k,0,E,lo[D]*(.9+N()*.5),N,un))}for(let _ of[0,1])for(let k of Er(ct[_],N,!0,_?Ah:hh))a.add(k);{let _=xh(K);a.add(_)}let dt=(_,k,E,b,R=.05)=>{let D=Tn(_,k),Q=D[1]>.5?0:D[0]>.5?2:1;$[Q][b??[0,1,2,3,1,0][Math.floor(N()*6)]].push([_,un(_,k)-E*R,k,E,N()*Yi])};for(let _=0;_<2600;_++){let k=(N()-.5)*292,E=(N()-.5)*292,b=vh(k,E)*(1-Il(k,E));Il(k,E)>.3||!J(k,E,0)||(b>.3&&N()<.3?dt(k,E,3+N()*5.5,null,.16):N()<.1&&dt(k,E,.8+N()*1.7))}for(let _ of Di)if(_.tip==="boss"&&_.b!==4)for(let k=0;k<16;k++){let E=k/16*Yi,b=_.x+Math.sin(E)*(_.R+N()*2),R=_.z+Math.cos(E)*(_.R+N()*2);Math.hypot(b-_.on[0],R-_.on[1])<8||dt(b,R,2+N()*2.6,N()<.45?4:null)}for(let _=0;_<18;_++){let k=_/18*Yi;dt(zs[0]+Math.sin(k)*26,zs[1]+Math.cos(k)*21,1.4+N()*1.8)}{let _=new de,k=new ze,E=Jn(0,1,0),b=new St,R=["#fff0d8","#e6e9df","#e6edf5"].map(D=>new St(D));$.forEach((D,Q)=>D.forEach((q,et)=>{let it={};for(let ot of q){let Qt=Math.floor((ot[0]+ni)/60)+"_"+Math.floor((ot[2]+ni)/60);(it[Qt]=it[Qt]||[]).push(ot)}for(let ot in it){let Qt=it[ot],Nt=new Li(sl(et,Q===0),Q===2?Ah:hh,Qt.length);Nt.customDepthMaterial=_r,Qt.forEach(([Et,ut,Kt,fe,se],Be)=>{let ui=gl(Et,Kt);Nt.setMatrixAt(Be,_.compose(Jn(Et,ut,Kt),k.setFromAxisAngle(E,se),Jn(fe,fe*(.9+N()*.4),fe))),Nt.setColorAt(Be,b.copy(R[Q]).multiplyScalar((.95+N()*.3)*(1-.78*ui)))}),Nt.castShadow=Nt.receiveShadow=!0,Nt.computeBoundingSphere(),a.add(Nt)}}))}await c();let Tt=Di.filter(_=>_.tip==="kamp").map(_=>[_.x,.4,_.z,1.5]);for(let _=0;_<6;_++)Tt.push([106+Math.sin(_*1.05+.5)*14,.2,-36+Math.cos(_*1.05+.5)*14,1.2]);let tt=new yh(a,n.smat,r?620:360),xt=new Ti(2);xt.ao=0,xt.beam([0,0,-.55],[0,0,.5],.05,"#c9a878"),xt.box(0,-.04,-.5,.16,.08,.22,"#f2ead8",{j:0});let st=new Li(xt.done(),wt(),80);st.frustumCulled=!1,st.count=0,a.add(st);let Vt=[];function wt(){return new di({vertexColors:!0})}let Yt=new pe(new Ei(2,2).rotateX(-Math.PI/2),n.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){float d=length(vU),a=atan(vU.y,vU.x); float r=smoothstep(.80,.84,d)*smoothstep(.95,.91,d)*(.45+.55*step(.25,fract(a*2.5465+uT*.25)))+smoothstep(.94,.955,d)*smoothstep(1.,.98,d)*.8; gl_FragColor=vec4(uC,r*.95+smoothstep(1.,.3,d)*0.+.12*smoothstep(.98,.5,d));
#include <colorspace_fragment>
}`,{uT:te.time,uC:{value:new St("#ffe08a")}},{depthTest:!1}));Yt.renderOrder=2,Yt.visible=!1,a.add(Yt);let he=(_,k)=>{let E=new _i,b=[],R=[],D=[],Q=Math.ceil(_.u/1.2);for(let et=0;et<=Q;et++){let it=_.u*et/Q,[ot,Qt,Nt]=_.at(it),Et=Math.cos(Nt)*.55,ut=-Math.sin(Nt)*.55;for(let Kt of[-1,1]){let fe=ot+Et*Kt,se=Qt+ut*Kt;b.push(fe,go(fe,se)+.22,se),R.push(Kt*.5+.5,it)}if(et){let Kt=et*2;D.push(Kt-2,Kt-1,Kt,Kt-1,Kt+1,Kt)}}E.setAttribute("position",new ti(b,3)),E.setAttribute("uv",new ti(R,2)),E.setIndex(D);let q=new pe(E,n.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ if(vU.y<uB)discard; float f=fract((vU.y-abs(vU.x-.5)*1.3)*.42-uT*.7); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); gl_FragColor=vec4(uC,a*.85);
#include <colorspace_fragment>
}`,{uT:te.time,uC:{value:new St(k)},uB:{value:0}},{side:Se,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return q.renderOrder=2,q.frustumCulled=!1,a.add(q),q},zt={},me={},ye=(_,k)=>{let E="u"+_+k;return zt[E]?zt[E]:(me[E]||(me[E]=Ea(E+".bin?v="+t.v).then(b=>{let R=zt[E]=new xr(b,{max:100,boya:1,kb:.012,ts:p_});a.add(R.mesh)}).catch(b=>{console.error(b),setTimeout(()=>delete me[E],4e3)})),null)},ie=Di.filter(_=>_.tip==="boss");for(let _ of ie)Object.assign(_,{k:"dur",t0:0,k0:"dur",t:Math.random()*3,bl:0,a:Math.atan2(_.on[0]-_.x,_.on[1]-_.z),fl:0,can:1,y:0,next:4+Math.random()*8});let Ue=_=>{_.K||_.yk||(_.yk=1,Ea("bos"+_.b+".bin?v="+t.v).then(k=>{_.K=new xr(k,{max:1,...ap[_.b]}),a.add(_.K.mesh)}).catch(k=>{console.error(k),setTimeout(()=>_.yk=0,4e3)}))},Ot=(_,k,E=0)=>{_.k===k&&k!=="sal"&&k!=="vur"||(_.k0=_.k,_.t0=_.t,_.bl=1,_.k=k,_.t=E)},ve={sal:1.35,ol:1.7,vur:.35},Ce=(_,k,E,b,R,D={})=>({tr:_,tp:k,x:E,z:b,y:go(E,b),a:R,k:"dur",t:Math.random()*2,k0:"dur",t0:0,bl:0,hp:1,next:0,fl:0,hz:.92+Math.random()*.16,s:g_*(.96+Math.random()*.08),...D}),He=[],Ge=Di.filter(_=>_.tip==="kamp");for(let _ of Ge)_.D=[],_.can=1,ci(_);function ci(_){_.D=[],_.can=1;let k=Tn(_.x,_.z)[1]>.5?1:0;for(let E=0;E<7;E++){let b=E/7*Yi+.4,R=2.4;_.D.push(Ce(k,E%3===2?"arc":"inf",_.x+Math.sin(b)*R,_.z+Math.cos(b)*R,b+(E%2?Math.PI:0),{c:d_}))}}let Ii=(_=1)=>{let k=[],E=(b,R,D,Q)=>{for(let q=0;q<R;q++)k.push([b,(q-(R-1)/2)*Q,D])};return _?(E("cav",1,0,0),E("cav",4,3,1.75),E("eli",4,5.6,1.35),E("inf",5,7.4,1.2),E("inf",5,9,1.2),E("arc",5,10.8,1.2)):(E("cav",1,0,0),E("inf",3,2.6,1.2),E("inf",3,4.2,1.2)),k};function Qi(_,k,E,b,R={}){let D=new _l(k),Q={tr:_,y:D,s:0,hiz:6.2,dr:"git",sahip:b,col:E,U:Ii(b?1:0).map(([q,et,it])=>{let ot=D.at(-it);return Ce(_,q,ot[0],ot[1],ot[2],{w:et,b:it,c:E})}),...R};return Q.n0=Q.U.length,b&&(Q.ser=he(D,"#7fc4ff")),He.push(Q),Q}function W(_){let k=Di.find(R=>R.id===_);if(!k||k.ben||k.olu)return null;if(He.filter(R=>R.sahip).length>=3)return"dolu";let E=ml(g,k.on),b=Qi(f.tr,E,Ip[f.tr],1,{h:k,ad:["Birinci","\u0130kinci","\xDC\xE7\xFCnc\xFC"].find(R=>!He.some(D=>D.ad===R+" Ordu"))+" Ordu"});return U.iz=b,Ai.cal("boru",.5),k.tip==="boss"&&Ue(k),b}let si=_=>{_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser.material.dispose()),He.splice(He.indexOf(_),1),U.iz===_&&(U.iz=null)},Re=(_,k)=>{_.dr="don";let E=_.U.find(R=>R.hp>0),b=E?ml([E.x,E.z],g):null;if(!b)return si(_);_.y=new _l(b),_.s=0,_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser=he(_.y,"#b9e59a")),_.U=_.U.filter(R=>R.hp>0),_.topla=1};function ke(_){let k=_.h,E=k.tip==="boss",b=_.U[0],R=Math.atan2(b.x-k.x,b.z-k.z),D=E?[8.2,7,6.8,7.8,8][k.b]:5.2;k.sal=_;let Q=_.U.filter(it=>it.tp!=="arc"),q=_.U.filter(it=>it.tp==="arc"),et=(it,ot,Qt,Nt)=>it.forEach((Et,ut)=>{let Kt=it.length,fe=R+(Kt>1?(ut/(Kt-1)-.5)*Qt:0),se=ot+(Et.tp==="cav"?.6:0);for(;un(k.x+Math.sin(fe)*se,k.z+Math.cos(fe)*se)<-.35&&se<34;)se+=.5;Et.hx=k.x+Math.sin(fe)*se,Et.hz2=k.z+Math.cos(fe)*se,Et.yr=1,Et.next=.4+Math.random()*1.2});et(Q.slice(0,10),D+.4,2.5),et(Q.slice(10),D+2.7,1.9),et(q,D+8,1.15),E&&k.k==="dur"&&(k.dav="ulu",k.next=.3),_.dr="savas",_.st=0}let Mt=Jn(0,0,0),ei=new de,Zt=new ze,Ct=new ji,F=Jn(1,1,1),S=0,X=(_,k)=>{let E=Math.hypot(_-U.x,k-U.z),b=U.d*.75+12;return E>b?0:(1-(E/b)**2)*gi(1.25-U.d/170,.25,1)},gt=(_,k)=>((_-U.x)*Math.cos(U.a)-(k-U.z)*Math.sin(U.a))/(U.d*.5),lt=(_,k,E,b=1,R=1)=>ft&&Ai.cal(_,X(k,E)*b,gt(k,E),R),Bt=(_,k,E,b,R)=>t.sayi&&t.sayi(_,k,E,b,R),Rt=(_,k,E)=>{if(!(_.can<=0)&&(_.can=Math.max(0,_.can-k),_.fl=1,_.tip==="boss"&&Math.random()<.035&&_.k==="dur"&&Ot(_,"vur"),_.can<=0)){_.olu=1,_.dt=0,_.tip==="boss"&&(Ot(_,"ol"),lt("olum",_.x,_.z,1),Bt(_.x,9,_.z,_.ad+" yenildi!","z")),E.dr="zafer",E.bek=_.tip==="boss"?3.6:2;for(let b of E.U)b.hp>0&&Ot(b,"dur",Math.random())}},At=(_,k)=>{_.hp<=0||(_.hp-=k,_.fl=1,_.hp<=0?(Ot(_,"ol"),_.ob=0,lt("ah"+(Math.random()*3|0),_.x,_.z,.32)):Math.random()<.5&&Ot(_,"vur"))},ht=(_,k,E,b)=>{let R=Math.sin(_.a),D=Math.cos(_.a),Q=_.s;return[_.x+(k*D+b*R)*Q,_.y+(_.sy||0)+E*Q,_.z+(-k*R+b*D)*Q]},_t=(_=1)=>(Math.random()-.5)*2*_;function Gt(_,k,E,b){let R=Math.sin(_.a),D=Math.cos(_.a);if(_.b===0){if(k>.3&&E<=.3&&lt("sal0",_.x,_.z,.9),k>.36&&k<.84){let[q,et,it]=ht(_,0,4.3,4.1);for(_.pb=(_.pb||0)+b*110;_.pb>1;){_.pb--;let ot=_t(.26),Qt=13+Math.random()*5;tt.at(q+_t(.2),et+_t(.2),it+_t(.2),Math.sin(_.a+ot)*Qt,-9.5+_t(1.6),Math.cos(_.a+ot)*Qt,.9,4,.55+Math.random()*.45,Math.random()<.2?ki.duman:ki.ates,.42,Math.random()<.2?0:.7,-7,1.6)}}k>.55&&E<=.55&&z(_,10,2);return}let Q=[0,.5,.5,.47,.48][_.b];if(k>Q&&E<=Q){let[q,,et]=ht(_,0,0,[0,3.1,3.1,3.2,4][_.b]),it=Math.max(go(q,et),-.4);S=1,lt("sal"+_.b,_.x,_.z,1);let ot=[0,ki.kaya,ki.buz,ki.toz,ki.su][_.b],Qt=[0,ki.yesil,ki.buz,ki.zehir,ki.sudk][_.b];for(let Nt=0;Nt<34;Nt++){let Et=Nt/34*Yi,ut=7+Math.random()*5;tt.at(q,it+.3,et,Math.sin(Et)*ut,1.2+Math.random()*2,Math.cos(Et)*ut,1.1,3.4,.8+Math.random()*.5,ot,.42,0,0,2.2)}for(let Nt=0;Nt<40;Nt++){let Et=Math.random()*Yi,ut=Math.random()*5;tt.at(q+_t(),it+.4,et+_t(),Math.sin(Et)*ut,7+Math.random()*8,Math.cos(Et)*ut,.55,.25,.7+Math.random()*.6,Nt%2?Qt:ot,.9,Nt%2&&_.b!==4?.35:.05,18,.3)}z(_,9,2)}}function z(_,k,E){let b=_.sal;if(!b)return;let R=b.U.filter(Q=>Q.hp>0).map(Q=>[Math.hypot(Q.x-_.x,Q.z-_.z)+Math.abs(Math.atan2(Math.sin(Math.atan2(Q.x-_.x,Q.z-_.z)-_.a),Math.cos(Math.atan2(Q.x-_.x,Q.z-_.z)-_.a)))*6+Math.random()*3,Q]).sort((Q,q)=>Q[0]-q[0]).slice(0,E+1),D=0;for(let[,Q]of R)At(Q,.3+Math.random()*[.75,.6,.65,.55,.5][_.b]),Q.hp<=0&&D++;R.length&&Bt(R[0][1].x,3,R[0][1].z,"\u2212"+(D*40+60+(Math.random()*90|0)),"k")}function at(_,k){if(_.olu){if(_.dt+=k,_.dt>5&&(_.y=-(_.dt-5)*1.6),_.dt>1.2&&_.dt<3&&Math.random()<k*14){let Q=Math.random()*Yi,q=Math.random()*5;tt.at(_.x+Math.sin(Q)*q,1,_.z+Math.cos(Q)*q,0,2.5,0,.5,.2,1.6,ki.altin,.9,.9,-.5,.3)}_.dt>22&&(_.olu=0,_.y=0,_.can=1,_.k="dur",Ot(_,"ulu"))}if(!_.K)return;let E=_.K,b=E.sure(_.k),R=_.t/b;_.t+=k;let D=_.t/b;if(_.k==="sal"&&Gt(_,D,R,k),_.k==="ulu"&&D>.12&&R<=.12&&lt("kuk"+_.b,_.x,_.z,_.sal?.95:.7),_.k==="ulu"&&D>.25&&R<=.25&&(S=Math.max(S,_.sal||U.d<90&&Math.hypot(U.x-_.x,U.z-_.z)<25?.35:0)),!_.olu&&_.k!=="dur"&&D>=1&&Ot(_,"dur"),_.next-=k,!_.olu&&_.k==="dur"&&_.next<=0&&(_.dav?(Ot(_,_.dav),_.dav=null,_.next=3.4):_.sal?(Ot(_,"sal"),_.next=3.6+Math.random()):(Ot(_,Math.random()<.6?"ulu":"sal"),_.next=9+Math.random()*9)),_.sal&&!_.olu){let Q=0,q=0,et=0;for(let it of _.sal.U)it.hp>0&&it.tp!=="arc"&&(Q+=it.x,q+=it.z,et++);if(et){let it=Math.atan2(Q/et-_.x,q/et-_.z)-_.a;it=Math.atan2(Math.sin(it),Math.cos(it)),_.a+=it*Math.min(1,k*1.4)}}if(_.bl=Math.max(0,_.bl-k/.28),_.fl=Math.max(0,_.fl-k*5),_.t0+=k,_.b===4&&!_.olu&&Math.random()<k*5){let Q=Math.random()*Yi;tt.at(_.x+Math.sin(Q)*3.6,-.3,_.z+Math.cos(Q)*3.6,0,1.2,0,.7,1.6,.9,ki.su,.5,0,2)}E.bas(),E.ekle(_.x,_.y+(_.sy||0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,null,_.fl*.1),E.son()}let pt=(_,k,E,b,R,D)=>{let Q=k-_.x,q=E-_.z,et=Math.hypot(Q,q);if(et<.12)return D!=null&&vt(_,D,R,6),!0;let it=Math.min(et,b*R);return _.x+=Q/et*it,_.z+=q/et*it,vt(_,Math.atan2(Q,q),R,9),et<.3},vt=(_,k,E,b)=>{let R=k-_.a;R=Math.atan2(Math.sin(R),Math.cos(R)),_.a+=R*Math.min(1,E*b)};function Ft(_,k,E,b){let R=k.x,D=k.z;if(vt(_,Math.atan2(R-_.x,D-_.z),E,7),_.k==="sal"){let Q=_.t/ve.sal,q=_.tp==="arc"?.64:.5;if(Q>q&&!_.vr)if(_.vr=1,lt(_.tp==="arc"?"ok":"kilic"+(Math.random()*3|0),_.x,_.z,_.tp==="arc"?.3:.42),_.tp==="arc"){let et=Math.sin(_.a),it=Math.cos(_.a);Vt.push({x:_.x+et,y:_.y+1.9,z:_.z+it,h:k,A:b,tx:R+_t(1.4),ty:k.tip==="boss"?2.5+Math.random()*4:1.2,tz:D+_t(1.4),t:0})}else{Rt(k,k.tip==="boss"?.0043:.015,b);let et=k.tip==="boss"?1.6:1.3;Math.random()<.6&&tt.at(_.x+Math.sin(_.a)*et,_.y+1.6,_.z+Math.cos(_.a)*et,_t(2),2,_t(2),.5,.15,.3,ki.kan,.9,.6,6),Math.random()<.12&&Bt(R+_t(3),k.tip==="boss"?6:3,D+_t(3),40+(Math.random()*140|0),"b")}Q>=1&&(Ot(_,"haz"),_.next=.15+Math.random()*.9)}else _.k==="vur"?_.t>ve.vur&&Ot(_,"haz"):(Ot(_,"haz"),_.next-=E,_.next<=0&&(Ot(_,"sal"),_.vr=0))}function Ut(_,k){let E=_.U.filter(b=>b.hp>0);if(_.dr==="git"||_.dr==="don"){_.topla||(_.s+=_.hiz*k);let b=0;for(let R of _.U){if(R.hp<=0)continue;let[D,Q,q]=_.y.at(_.s-R.b),et=D+Math.cos(q)*R.w,it=Q-Math.sin(q)*R.w,ot=Math.hypot(et-R.x,it-R.z);_.topla?(pt(R,et,it,7,k,q),ot>1.2&&b++):pt(R,et,it,_.hiz*(ot>2.5?1.8:ot>.8?1.25:1.02),k),Ot(R,"kos",Math.random()*.3)}if(_.topla&&(b<2||(_.topla+=k)>5)&&(_.topla=0),_.ser&&(_.ser.material.uniforms.uB.value=_.s),_.s>=_.y.u){if(_.dr==="don"){t.olay&&t.olay("don",_),si(_);return}if(!_.sahip){_.y=_.y.ters(),_.s=-9;for(let D of _.U)D.b;return}let R=_.h;if(_.ser&&(_.ser.visible=!1),R.tip==="boss"||R.tip==="kamp"){if(R.olu||R.sal){Re(_);return}ke(_)}else{_.dr="topla",_.st=0,_.top=R.tip==="kay"?9:3.5;let D=0;for(let Q of _.U){let q=D++/_.U.length*Yi,et=R.tip==="kay"?7.2:0;Q.hx=R.tip==="kay"?R.x+Math.sin(q)*et:Q.x,Q.hz2=R.tip==="kay"?R.z+Math.cos(q)*et:Q.z}}}}else if(_.dr==="savas"){_.st+=k;let b=_.h;for(let R of _.U)R.hp<=0||(R.yr?(Ot(R,"kos",Math.random()*.3),pt(R,R.hx,R.hz2,6.4*R.hz,k)&&(R.yr=0)):Ft(R,b,k,_));E.length||(b.sal=null,b.tip==="boss"&&(b.can=1),t.olay&&t.olay("yenilgi",_),si(_))}else if(_.dr==="zafer")_.bek-=k,_.bek<=0&&(_.h.sal=null,t.olay&&t.olay("zafer",_),Re(_));else if(_.dr==="topla"){_.st+=k;for(let b of _.U)pt(b,b.hx,b.hz2,4,k,Math.atan2(_.h.x-b.x,_.h.z-b.z))?Ot(b,_.h.tip==="kay"&&b.tp!=="cav"&&b.tp!=="arc"?b.k==="sal"&&b.t<ve.sal?"sal":"haz":"dur"):Ot(b,"yur");if(_.h.tip==="kay")for(let b of _.U)b.k==="haz"&&Math.random()<k*.5&&Ot(b,"sal");_.st>_.top&&(t.olay&&t.olay(_.h.tip==="kay"?"topla":"destek",_),Re(_))}}function jt(_,k){if(_.olu){_.dt+=k;for(let b of _.D)b.hp>0&&At(b,9);_.dt>25&&(_.olu=0,ci(_))}let E=_.sal;if(E&&!_.olu){let b=Math.ceil(_.can*_.D.length),R=_.D.filter(D=>D.hp>0);R.length>b&&At(R[Math.random()*R.length|0],9);for(let D of R){if(D.hp<=0)continue;(!D.hd||D.hd.hp<=0)&&(D.hd=E.U.filter(et=>et.hp>0).sort((et,it)=>Math.hypot(et.x-D.x,et.z-D.z)-Math.hypot(it.x-D.x,it.z-D.z))[Math.random()*3|0]);let Q=D.hd;if(!Q)continue;let q=Math.hypot(Q.x-D.x,Q.z-D.z);if(vt(D,Math.atan2(Q.x-D.x,Q.z-D.z),k,7),D.tp!=="arc"&&q>2.1&&!Q.yr){Ot(D,"kos"),pt(D,Q.x,Q.z,4,k);continue}D.k==="sal"?(D.t>.6&&!D.vr&&(D.vr=1,lt("kilic"+(Math.random()*3|0),D.x,D.z,.4),Math.random()<.3&&At(Q,.3+Math.random()*.3),D.tp==="arc"&&Vt.push({x:D.x,y:D.y+1.9,z:D.z,tx:Q.x,ty:Q.y+1.2,tz:Q.z,t:0})),D.t>ve.sal&&(Ot(D,"haz"),D.next=Math.random())):D.k==="vur"&&D.t<ve.vur||(Ot(D,"haz"),D.next-=k,D.next<=0&&(Ot(D,"sal"),D.vr=0))}}else if(!_.olu)for(let b of _.D)b.hp>0&&Ot(b,"dur",Math.random())}let mt=(_,k,E)=>{_.t+=k*(_.k==="kos"?1.15*_.hz:1),_.t0+=k,_.bl=Math.max(0,_.bl-k/.2),_.fl=Math.max(0,_.fl-k*5);let b=go(_.x,_.z);if(_.y+=(b-_.y)*Math.min(1,k*12),_.hp<=0&&(_.ob+=k,_.ob>5))return!1;if(Math.abs(_.x-U.x)+Math.abs(_.z-U.z)>U.d*1.25+14)return!0;let R=ye(_.tr,_.tp);return R&&R.ekle(_.x,_.y-(_.hp<=0&&_.ob>3.4?(_.ob-3.4)*.55:0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,[_.c.r,_.c.g,_.c.b],_.fl*.5),!0},V=[["k5","n2",2],["k1","n5",0],["k6","n4",2],["k4","n7",1],["k3","n6",1]];for(let[_,k,E]of V){let b=Di.find(Q=>Q.id===_),R=Di.find(Q=>Q.id===k),D=Qi(E,ml(b.on,R.on),Ip[E],0,{hiz:4.6+Math.random()});D.s=Math.random()*D.y.u*.7;for(let Q of D.U){let q=D.y.at(D.s-Q.b);Q.x=q[0],Q.z=q[1]}}let U={x:f.x,z:f.z+6,d:190,a:.5,p:.8,tx:f.x,tz:f.z+6,td:s.clientWidth<s.clientHeight?125:100,ta:.5,tp:.86,iz:null},Z=()=>{U.td=gi(U.td,30,190),U.tx=gi(U.tx,-114,114),U.tz=gi(U.tz,-116,120),U.tp=gi(U.tp,.5,1.25)},ft=0,nt=new Map,yt=0,kt=0,$t=0,ge=(_,k)=>{let E=2*Math.tan(o.fov*Math.PI/360)*U.d/s.clientHeight,b=-_*E,R=-k*E/Math.sin(U.p),D=Math.sin(U.a),Q=Math.cos(U.a);return[b*Q+R*D,-b*D+R*Q]};s.addEventListener("pointerdown",_=>{if(ft){try{s.setPointerCapture(_.pointerId)}catch{}nt.set(_.pointerId,[_.clientX,_.clientY]),nt.size===1&&(yt=0),kt=$t=0}}),s.addEventListener("pointermove",_=>{let k=nt.get(_.pointerId);if(!k||!ft)return;let E=[_.clientX,_.clientY];if(nt.size===1){let b=E[0]-k[0],R=E[1]-k[1];if(yt+=Math.abs(b)+Math.abs(R),yt<7)return;if(U.iz=null,_.buttons===2||_.shiftKey)U.ta-=b*.006,U.tp+=R*.004;else{let[D,Q]=ge(b,R);U.tx+=D,U.tz+=Q,U.x+=D,U.z+=Q,kt=D,$t=Q}}else{yt=99;let b=[...nt.entries()].find(([it])=>it!==_.pointerId)[1],R=Math.hypot(k[0]-b[0],k[1]-b[1]),D=Math.hypot(E[0]-b[0],E[1]-b[1]),Q=Math.atan2(k[1]-b[1],k[0]-b[0]),q=Math.atan2(E[1]-b[1],E[0]-b[0]);R>8&&D>8&&(U.td*=R/D);let et=q-Q;if(et>3&&(et-=Yi),et<-3&&(et+=Yi),U.ta+=et,!U.iz){let[it,ot]=ge((E[0]-k[0])/2,(E[1]-k[1])/2);U.tx+=it,U.tz+=ot}}nt.set(_.pointerId,E),Z()});let Pe=Jn(0,0,0),Oe=(_,k,E)=>(Pe.set(_,k,E).project(o),[(Pe.x*.5+.5)*s.clientWidth,(-Pe.y*.5+.5)*s.clientHeight,Pe.z]),ce=(_,k)=>{let E=null,b=1;for(let R of Di){let D=R.tip==="boss"?4.5:1.5,Q=R.tip==="koy"?12:R.tip==="boss"?7:6,q=Oe(R.x,D,R.z);if(q[2]>1)continue;let et=Oe(R.x+Math.cos(U.a)*Q,D,R.z-Math.sin(U.a)*Q),it=Math.max(26,Math.hypot(et[0]-q[0],et[1]-q[1])),ot=Math.hypot(_-q[0],k-q[1])/it;ot<b&&(b=ot,E=R)}return E},je=_=>{if(nt.has(_.pointerId)){if(nt.delete(_.pointerId),ft&&_.type==="pointerup"&&yt<7&&!nt.size){let k=s.getBoundingClientRect(),E=ce(_.clientX-k.left,_.clientY-k.top);Fi(E)}nt.size&&(yt=99)}};s.addEventListener("pointerup",je),s.addEventListener("pointercancel",je),s.addEventListener("wheel",_=>{ft&&(U.td*=Math.exp(_.deltaY*.0012),Z())},{passive:!0});let Pi=null,Fi=_=>{if(Pi=_,Yt.visible=!!_,_){let k=_.tip==="koy"?17.5:_.tip==="boss"?9:8.6;Yt.position.set(_.x,.25,_.z),Yt.scale.set(k,1,k),Yt.material.uniforms.uC.value.set(_.tip==="boss"||_.tip==="kamp"?"#ff7a5a":"#ffe08a"),U.iz=null,U.tx=_.x,U.tz=_.z+1}t.sec&&t.sec(_)},hi=()=>{let _=s.clientWidth,k=s.clientHeight;!_||!k||(o.aspect=_/k,o.fov=_<k?34:28,o.updateProjectionMatrix())};new ResizeObserver(hi).observe(s),hi();let bt=te.night.value,Lt=()=>{let _=te.night.value,k=new St("#c9dde6").lerp(new St("#142240"),_);a.background.copy(k),a.fog.color.copy(k),qn.fg.value.copy(k),n.WU.fg.value.copy(k),n.WU.w0.value.set("#1f7a9c"),n.WU.w1.value.set("#5cc0c8"),l.color.set("#fff0d2").lerp(new St("#7fa4ff"),_),l.intensity=3.1*(1-_)+1.7*_,u.intensity=1.75*(1-_)+1.35*_,u.color.set("#d2e8ff").lerp(new St("#5a76c8"),_),u.groundColor.set("#a09a62").lerp(new St("#28305a"),_),h.intensity=.45*(1-_)+.05*_},Dt=0,qt=0,Ht=0,Me=Jn(-46,88,62).normalize();function $e(_,k,E){Math.abs(bt-te.night.value)>.002&&(te.night.value+=(bt-te.night.value)*Math.min(1,_*2.2),Lt()),tn.uT.value=E,tn.uN.value=te.night.value;for(let Et in zt)zt[Et].bas();for(let Et of ie){let ut=Math.hypot(Et.x-U.x,Et.z-U.z)<U.d*1.2+25;ut&&Ue(Et),ut||Et.sal||Et.olu?at(Et,_):Et.K&&(Et.K.mesh.visible=!1)}for(let Et of Ge){jt(Et,_);for(let ut of Et.D)mt(ut,_)}for(let Et of[...He])Ut(Et,_),Et.U=Et.U.filter(ut=>mt(ut,_));for(let Et in zt)zt[Et].son();let b=0;for(let Et=Vt.length-1;Et>=0;Et--){let ut=Vt[Et],Kt=Math.hypot(ut.tx-ut.x,ut.tz-ut.z),fe=Math.max(.25,Kt/24);if(ut.t+=_/fe,ut.t>=1){Vt.splice(Et,1),lt("okvur",ut.tx,ut.tz,.28),ut.h&&(Rt(ut.h,ut.h.tip==="boss"?.0046:.014,ut.A),tt.at(ut.tx,ut.ty,ut.tz,0,1,0,.4,.1,.25,ki.kan,.9,.5));continue}if(b>79)continue;let se=ut.t,Be=Kt*.16,ui=Rn(ut.y,ut.ty,se)+Be*4*se*(1-se),Wt=ut.ty-ut.y+Be*4*(1-2*se);Ct.set(-Math.atan2(Wt,Kt),Math.atan2(ut.tx-ut.x,ut.tz-ut.z),0,"YXZ"),st.setMatrixAt(b++,ei.compose(Mt.set(Rn(ut.x,ut.tx,se),ui,Rn(ut.z,ut.tz,se)),Zt.setFromEuler(Ct),F))}if(st.count=b,b&&(st.instanceMatrix.needsUpdate=!0),qt-=_,qt<0){qt=.055;for(let Et of Tt)Math.abs(Et[0]-U.x)+Math.abs(Et[2]-U.z)<U.d&&(tt.at(Et[0]+_t(.25),Et[1],Et[2]+_t(.25),_t(.3),2+Math.random(),_t(.3),Et[3]*.75,.2,.6,ki.ates,.8,.85,-.5,.5),Math.random()<.16&&tt.at(Et[0],Et[1]+1.6,Et[2],.7,1.7,.2,.7,2.6,2.4,ki.duman,.3,0,-.2,.2))}for(Dt+=_*(Tn(U.x,U.z)[0]>.5?26:0);Dt>1;){Dt--;let Et=U.d*.42;tt.at(U.x+_t(Et),9+Math.random()*9,U.z+_t(Et),1.2+_t(.6),-3.2,.6,.22,.22,4,ki.kar,.95,0,0,0)}tt.kare(_);for(let[Et,ut,Kt,fe]of P)Math.abs(fe.position.x-U.x)+Math.abs(fe.position.z-U.z)<U.d*1.3&&Et.rotateOnAxis(ut,Kt*_);if((Ht-=_)<0){Ht=.25;let Et=0;for(let fe of He)if(fe.dr==="git"||fe.dr==="don"){let se=fe.U[0];se&&(Et=Math.max(Et,X(se.x,se.z)*(fe.sahip?.6:.35)))}Ai.dongu("d_ordu",Et);let ut=Tn(U.x,U.z),Kt=te.night.value;Ai.dongu("d_ruzgar",gi(.12+ut[0]*.4+ut[1]*.2+(U.d-90)*.002,.05,.55)),Ai.dongu("d_kus",(1-ut[0])*(1-ut[1]*.7)*(1-Kt)*.3),Ai.dongu("d_gece",(1-ut[0])*Kt*.3)}if(U.iz){let Et=U.iz.U.filter(ut=>ut.hp>0);if(Et.length){let ut=Et[0],Kt=U.iz.dr==="savas"||U.iz.dr==="zafer"?.55:0;U.tx=Rn(ut.x,U.iz.h?.x??ut.x,Kt),U.tz=Rn(ut.z,U.iz.h?.z??ut.z,Kt)}}else nt.size||(U.tx+=kt,U.tz+=$t,kt*=.92,$t*=.92);Z();let R=1-Math.exp(-_*(U.iz?5:10));for(let Et of["x","z","d","a","p"])U[Et]+=(U["t"+Et]-U[Et])*R;S=Math.max(0,S-_*2.2);let D=Math.cos(U.p)*U.d,Q=S*S*.5,q=Math.max(0,go(U.x,U.z))*.5+1;o.position.set(U.x+Math.sin(U.a)*D+Math.sin(k*.05)*Q,q+Math.sin(U.p)*U.d+Math.cos(k*.061)*Q,U.z+Math.cos(U.a)*D),o.lookAt(U.x,q,U.z),o.updateMatrixWorld();let et=gi(U.d*.62,26,74),it=et*2/A*4,ot=Math.round(U.x/it)*it,Qt=Math.round(U.z/it)*it,Nt=l.shadow.camera;Math.abs(Nt.right-et)>2&&(Nt.left=-et,Nt.right=et,Nt.top=et,Nt.bottom=-et,Nt.near=10,Nt.far=260,Nt.updateProjectionMatrix()),l.target.position.set(ot,0,Qt),l.position.set(ot,0,Qt).addScaledVector(Me,130),ii.uSD.value.copy(Me).transformDirection(o.matrixWorldInverse),tn.uSD.value.copy(ii.uSD.value),e.render(a,o),t.kare&&t.kare(Oe,k,U)}let Wi=0;return{kare:$e,C:U,YER:Di,ORD:He,BS:ie,scr:Oe,sec:Fi,gonder:W,boyut:hi,isik:Lt,sc:a,cam:o,geriCagir(_){_.dr==="git"&&(_.ser&&(_.ser.visible=!0),Re(_))},odak(_,k=70){let E=Di.find(b=>b.id===_);U.iz=null,U.tx=E.x,U.tz=E.z,U.td=k,Z()},gece(_){bt=_},halk(_,k=f.l){if(!(_===f.tr&&k===f.l)){f.tr=_,f.l=k,a.remove(f.G),f.G.traverse(E=>E.geometry&&E.geometry.dispose()),O(mp(_,f.l),f);for(let E of["inf","arc","cav","eli"])ye(_,E)}},goster(_){if(ft=_,_||Ai.dongu("d_ordu",0),nt.clear(),kt=$t=0,_){Wi=te.snow.value,te.snow.value=0,e.shadowMap.autoUpdate=!0;for(let k of["inf","arc","cav","eli"])ye(f.tr,k);Lt(),hi(),i.alt(this)}else te.snow.value=Wi,Fi(null),i.alt(null)},secili:()=>Pi}}return Mp(m_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
