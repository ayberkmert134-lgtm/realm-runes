var Koy3D=(()=>{var ml=Object.defineProperty;var rp=Object.getOwnPropertyDescriptor;var ap=Object.getOwnPropertyNames;var op=Object.prototype.hasOwnProperty;var cp=(i,t)=>{for(var e in t)ml(i,e,{get:t[e],enumerable:!0})},lp=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of ap(t))!op.call(i,s)&&s!==e&&ml(i,s,{get:()=>t[s],enumerable:!(n=rp(t,s))||n.enumerable});return i};var Ap=i=>lp(ml({},"__esModule",{value:!0}),i);var $C={};cp($C,{HV:()=>ne,SLOT:()=>an,Ses:()=>ai,VER:()=>Ji,harita:()=>sp,mount:()=>tp,onYukle:()=>Xd,yukle:()=>Zd});var Xh=0,jl=1,Zh=2;var tr=1,jh=2,Yr=3,Ss=0,ki=1,Ne=2,er=0,ws=1,Ga=2,$l=3,tA=4,Ts=5;var sn=100,$h=101,tu=102,eu=103,iu=104,Rs=200,Un=201,nu=202,su=203,eA=204,za=205,ru=206,au=207,ou=208,cu=209,lu=210,Au=211,hu=212,uu=213,fu=214,Ko=0,Yo=1,Wo=2,Fr=3,qo=4,Jo=5,Xo=6,Zo=7,Cc=0,du=1,pu=2,Pn=0,iA=1,nA=2,sA=3,rA=4,aA=5,oA=6,Ha=7;var cA=300,kn=301,Ds=302,Va=303,Ka=304,ji=1e3,En=1001,jo=1002,Oe=1003,Wr=1004;var lA=1005;var Fe=1006,gu=1007;var ni=1008;var se=1009,AA=1010,hA=1011,ss=1012,_c=1013,Mn=1014,gi=1015,ri=1016,Ec=1017,xc=1018,ir=1020,qr=35902,Jr=35899,uA=1021,nr=1022,Ge=1023,Fn=1026,On=1027,un=1028,yc=1029,Wi=1030,Bc=1031;var Mc=1033,Qs=33776,rs=33777,Ya=33778,as=33779,Xr=35840,vc=35841,Fs=35842,sr=35843,Zr=36196,rr=37492,ar=37496,jr=37488,$r=37489,or=37490,ta=37491,os=37808,bc=37809,Sc=37810,wc=37811,Ls=37812,Tc=37813,Rc=37814,Dc=37815,Qc=37816,Fc=37817,Lc=37818,Nc=37819,Uc=37820,Pc=37821,Ns=36492,kc=36494,ea=36495,ia=36283,na=36284,cr=36285,sa=36286;var Ma=2300,$o=2301,Ho=2302,zl=2303,Hl=2400,Vl=2401,Kl=2402;var mu=3200,ra=3201;var Wa=0,Iu=1,Bi="",qe="srgb",Ws="srgb-linear",Lr="linear",Te="srgb";var Vo=7680;var Cu=519,_u=512,Eu=513,xu=514,fA=515,yu=516,Bu=517,dA=518,pA=519,Mu=35044,qa=35048;var gA="300 es",hn=2e3,Nr=2001;function hp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(up.Float16Array=Float16Array);function fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=va("canvas");return i.style.display="block",i}var Eh={},Ur=null;function mA(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function bu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=bu(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=bu(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Eh||(Eh[t]=!0,ie(...i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wu={[Ko]:Ko,[Wo]:Xo,[qo]:qo,[Fr]:Jo,[Yo]:Yo,[Xo]:Wo,[Zo]:Zo,[Jo]:Fr},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Qi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,tc=180/Math.PI;function Ja(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qi[i&255]+Qi[i>>8&255]+Qi[i>>16&255]+Qi[i>>24&255]+"-"+Qi[t&255]+Qi[t>>8&255]+"-"+Qi[t>>16&15|64]+Qi[t>>24&255]+"-"+Qi[e&63|128]+Qi[e>>8&255]+"-"+Qi[e>>16&255]+Qi[e>>24&255]+Qi[n&255]+Qi[n>>8&255]+Qi[n>>16&255]+Qi[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function dp(i,t){return(i%t+t)%t}function Cl(i,t,e){return(1-e)*i+e*t}function Oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function IA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=IA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=IA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var re=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],m=r[a+3];if(h!==m||c!==u||l!==f||A!==d){let p=c*u+l*f+A*d+h*m;p<0&&(u=-u,f=-f,d=-d,m=-m,p=-p);let g=1-o;if(p<.9995){let I=Math.acos(p),x=Math.sin(I);g=Math.sin(g*I)/x,o=Math.sin(o*I)/x,c=c*g+u*o,l=l*g+f*o,A=A*g+d*o,h=h*g+m*o}else{c=c*g+u*o,l=l*g+f*o,A=A*g+d*o,h=h*g+m*o;let I=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=I,l*=I,A*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+A*h+c*f-l*u,t[e+1]=c*d+A*u+l*h-o*f,t[e+2]=l*d+A*f+o*u-c*h,t[e+3]=A*d-o*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),A=o(s/2),h=o(r/2),u=c(n/2),f=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"YXZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"ZXY":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"ZYX":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"YZX":this._x=u*A*h+l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h-u*f*d;break;case"XZY":this._x=u*A*h-l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h+u*f*d;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+a*o+s*l-r*c,this._y=s*A+a*c+r*o-n*l,this._z=r*A+a*l+n*c-s*o,this._w=a*A-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),A=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*A,this.y=n+c*A+o*l-r*h,this.z=s+c*h+r*A-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new q,xh=new Ze,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=o,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=a,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],A=n[4],h=n[7],u=n[2],f=n[5],d=n[8],m=s[0],p=s[3],g=s[6],I=s[1],x=s[4],y=s[7],M=s[2],B=s[5],_=s[8];return r[0]=a*m+o*I+c*M,r[3]=a*p+o*x+c*B,r[6]=a*g+o*y+c*_,r[1]=l*m+A*I+h*M,r[4]=l*p+A*x+h*B,r[7]=l*g+A*y+h*_,r[2]=u*m+f*I+d*M,r[5]=u*p+f*x+d*B,r[8]=u*g+f*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8];return e*a*A-e*o*l-n*r*A+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8],h=A*a-o*l,u=o*c-A*r,f=l*r-a*c,d=e*h+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=h*m,t[1]=(s*l-A*n)*m,t[2]=(o*n-s*a)*m,t[3]=u*m,t[4]=(A*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},El=new jt,yh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Te&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Te&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:yh,fromXYZ:Bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:yh,fromXYZ:Bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var ge=mp();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cr,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cr===void 0&&(Cr=va("canvas")),Cr.width=t.width,Cr.height=t.height;let s=Cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Cr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Ja(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var Cp=0,yl=new q,yi=class i extends Ln{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=En,s=En,r=Fe,a=ni,o=Ge,c=se,l=i.DEFAULT_ANISOTROPY,A=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Ja(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=cA;yi.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],d=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+m)<.1&&Math.abs(d+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,M=(g+1)/2,B=(A+u)/4,_=(h+m)/4,v=(d+p)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=B/n,r=_/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=B/s,r=v/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=v/r),this.set(n,s,r,e),this}let I=Math.sqrt((p-d)*(p-d)+(h-m)*(h-m)+(u-A)*(u-A));return Math.abs(I)<.001&&(I=1),this.x=(p-d)/I,this.y=(h-m)/I,this.z=(u-A)/I,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$i=class extends ic{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yn=class extends yi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kr=class extends yi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p)}set(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=A,g[10]=h,g[14]=u,g[3]=f,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*A,f=a*h,d=o*A,m=o*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+d*l,e[5]=u-m*l,e[9]=-o*c,e[2]=m-u*l,e[6]=d+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u+m*o,e[4]=d*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*A,e[9]=-o,e[2]=f*o-d,e[6]=m+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u-m*o,e[4]=-a*h,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*A,e[9]=m-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*A,f=a*h,d=o*A,m=o*h;e[0]=c*A,e[4]=d*l-f,e[8]=u*l+m,e[1]=c*h,e[5]=m*l+u,e[9]=f*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*A,e[4]=m-u*h,e[8]=d*h+f,e[1]=h,e[5]=a*A,e[9]=-o*A,e[2]=-l*A,e[6]=f*h+d,e[10]=u-m*h}else if(t.order==="XZY"){let u=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+m,e[5]=a*A,e[9]=f*h-d,e[2]=d*h-f,e[6]=o*A,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,Ep)}lookAt(t,e,n){let s=this.elements;return Xi.subVectors(t,e),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Is.crossVectors(n,Xi),Is.lengthSq()===0&&(Math.abs(n.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Is.crossVectors(n,Xi)),Is.normalize(),mo.crossVectors(Xi,Is),s[0]=Is.x,s[4]=mo.x,s[8]=Xi.x,s[1]=Is.y,s[5]=mo.y,s[9]=Xi.y,s[2]=Is.z,s[6]=mo.z,s[10]=Xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],A=n[1],h=n[5],u=n[9],f=n[13],d=n[2],m=n[6],p=n[10],g=n[14],I=n[3],x=n[7],y=n[11],M=n[15],B=s[0],_=s[4],v=s[8],w=s[12],T=s[1],N=s[5],z=s[9],O=s[13],U=s[2],Y=s[6],it=s[10],L=s[14],$=s[3],X=s[7],st=s[11],ht=s[15];return r[0]=a*B+o*T+c*U+l*$,r[4]=a*_+o*N+c*Y+l*X,r[8]=a*v+o*z+c*it+l*st,r[12]=a*w+o*O+c*L+l*ht,r[1]=A*B+h*T+u*U+f*$,r[5]=A*_+h*N+u*Y+f*X,r[9]=A*v+h*z+u*it+f*st,r[13]=A*w+h*O+u*L+f*ht,r[2]=d*B+m*T+p*U+g*$,r[6]=d*_+m*N+p*Y+g*X,r[10]=d*v+m*z+p*it+g*st,r[14]=d*w+m*O+p*L+g*ht,r[3]=I*B+x*T+y*U+M*$,r[7]=I*_+x*N+y*Y+M*X,r[11]=I*v+x*z+y*it+M*st,r[15]=I*w+x*O+y*L+M*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],d=t[3],m=t[7],p=t[11],g=t[15],I=c*f-l*u,x=o*f-l*h,y=o*u-c*h,M=a*f-l*A,B=a*u-c*A,_=a*h-o*A;return e*(m*I-p*x+g*y)-n*(d*I-p*M+g*B)+s*(d*x-m*M+g*_)-r*(d*y-m*B+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],A=t[10];return e*(a*A-o*l)-n*(r*A-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],d=t[12],m=t[13],p=t[14],g=t[15],I=e*o-n*a,x=e*c-s*a,y=e*l-r*a,M=n*c-s*o,B=n*l-r*o,_=s*l-r*c,v=A*m-h*d,w=A*p-u*d,T=A*g-f*d,N=h*p-u*m,z=h*g-f*m,O=u*g-f*p,U=I*O-x*z+y*N+M*T-B*w+_*v;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/U;return t[0]=(o*O-c*z+l*N)*Y,t[1]=(s*z-n*O-r*N)*Y,t[2]=(m*_-p*B+g*M)*Y,t[3]=(u*B-h*_-f*M)*Y,t[4]=(c*T-a*O-l*w)*Y,t[5]=(e*O-s*T+r*w)*Y,t[6]=(p*y-d*_-g*x)*Y,t[7]=(A*_-u*y+f*x)*Y,t[8]=(a*z-o*T+l*v)*Y,t[9]=(n*T-e*z-r*v)*Y,t[10]=(d*B-m*y+g*I)*Y,t[11]=(h*y-A*B-f*I)*Y,t[12]=(o*w-a*N-c*v)*Y,t[13]=(e*N-n*w+s*v)*Y,t[14]=(m*x-d*M-p*I)*Y,t[15]=(A*M-h*x+u*I)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,A=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,A*o+n,A*c-s*a,0,l*c-s*o,A*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,A=a+a,h=o+o,u=r*l,f=r*A,d=r*h,m=a*A,p=a*h,g=o*h,I=c*l,x=c*A,y=c*h,M=n.x,B=n.y,_=n.z;return s[0]=(1-(m+g))*M,s[1]=(f+y)*M,s[2]=(d-x)*M,s[3]=0,s[4]=(f-y)*B,s[5]=(1-(u+g))*B,s[6]=(p+I)*B,s[7]=0,s[8]=(d+x)*_,s[9]=(p-I)*_,s[10]=(1-(u+m))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),c=_r.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let l=1/a,A=1/o,h=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=A,gn.elements[5]*=A,gn.elements[6]*=A,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=hn,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===hn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Nr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=hn,c=!1){let l=this.elements,A=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===hn)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===Nr)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_r=new q,gn=new ue,_p=new q(0,0,0),Ep=new q(1,1,1),Is=new q,mo=new q,Xi=new q,Mh=new ue,vh=new Ze,Ki=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ki.DEFAULT_ORDER="XYZ";var ba=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,bh=new q,Er=new Ze,Wn=new ue,Io=new q,Ca=new q,yp=new q,Bp=new Ze,Sh=new q(1,0,0),wh=new q(0,1,0),Th=new q(0,0,1),Rh={type:"added"},Mp={type:"removed"},xr={type:"childadded",child:null},Bl={type:"childremoved",child:null},Ml=!0,vl=!0,Yi=class i extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Ja(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Ki,n=new Ze,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new jt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ml,this.matrixWorldAutoUpdate=vl,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.multiply(Er),this}rotateOnWorldAxis(t,e){return Er.setFromAxisAngle(t,e),this.quaternion.premultiply(Er),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ca,Io,this.up):Wn.lookAt(Io,Ca,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Wn),this.quaternion.premultiply(Er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),xr.child=t,this.dispatchEvent(xr),xr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),A=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let A=o[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ml=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl=t}};Yi.DEFAULT_UP=new q(0,1,0);var xn=class extends Yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(l,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,d=.005;l.inputState.pinching&&u>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},zs={h:0,s:0,l:0};function bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=dp(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bl(a,r,t+1/3),this.g=bl(a,r,t),this.b=bl(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ge.workingToColorSpace(Fi.copy(this),t),Math.round(Ee(Fi.r*255,0,255))*65536+Math.round(Ee(Fi.g*255,0,255))*256+Math.round(Ee(Fi.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Fi.copy(this),e);let n=Fi.r,s=Fi.g,r=Fi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,A=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=A<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Fi.copy(this),e),t.r=Fi.r,t.g=Fi.g,t.b=Fi.b,t}getStyle(t=qe){ge.workingToColorSpace(Fi.copy(this),t);let e=Fi.r,n=Fi.g,s=Fi.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mn),t.getHSL(zs),mn.s===0&&(mn.h=zs.h),zs.s===0&&(zs.h=mn.h);let n=Cl(mn.h,zs.h,e),s=Cl(mn.s,zs.s,e),r=Cl(mn.l,zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fi=new yt;yt.NAMES=Tu;var qs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new yt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends Yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new q,qn=new q,Sl=new q,Jn=new q,yr=new q,Br=new q,Dh=new q,wl=new q,Tl=new q,Rl=new q,Dl=new Re,Ql=new Re,Fl=new Re,Sa=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),qn.subVectors(n,e),Sl.subVectors(t,e);let a=In.dot(In),o=In.dot(qn),c=In.dot(Sl),l=qn.dot(qn),A=qn.dot(Sl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-o*A)*u,d=(a*A-o*c)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Dl.setScalar(0),Ql.setScalar(0),Fl.setScalar(0),Dl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),Fl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Ql,r.y),a.addScaledVector(Fl,r.z),a}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),qn.subVectors(t,e),In.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),In.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,n),Br.subVectors(r,n),wl.subVectors(t,n);let c=yr.dot(wl),l=Br.dot(wl);if(c<=0&&l<=0)return e.copy(n);Tl.subVectors(t,s);let A=yr.dot(Tl),h=Br.dot(Tl);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return a=c/(c-A),e.copy(n).addScaledVector(yr,a);Rl.subVectors(t,r);let f=yr.dot(Rl),d=Br.dot(Rl);if(d>=0&&f<=d)return e.copy(r);let m=f*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Br,o);let p=A*d-f*h;if(p<=0&&h-A>=0&&f-d>=0)return Dh.subVectors(r,s),o=(h-A)/(h-A+(f-d)),e.copy(s).addScaledVector(Dh,o);let g=1/(p+m+u);return a=m*g,o=u*g,e.copy(n).addScaledVector(yr,a).addScaledVector(Br,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_a),_o.subVectors(this.max,_a),Mr.subVectors(t.a,_a),vr.subVectors(t.b,_a),br.subVectors(t.c,_a),!Ll(bp,Mr,vr,br,_o)))return!1;Cs.subVectors(vr,Mr),_s.subVectors(br,vr),Hs.subVectors(Mr,br);let e=[0,-Cs.z,Cs.y,0,-_s.z,_s.y,0,-Hs.z,Hs.y,Cs.z,0,-Cs.x,_s.z,0,-_s.x,Hs.z,0,-Hs.x,-Cs.y,Cs.x,0,-_s.y,_s.x,0,-Hs.y,Hs.x,0];return Ll(e,Mr,vr,br,_o)?(Eo.crossVectors(Cs,_s),e=[Eo.x,Eo.y,Eo.z],Ll(e,Mr,vr,br,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new q,new q,new q,new q,new q,new q,new q,new q],Cn=new q,Co=new Nn,Mr=new q,vr=new q,br=new q,Cs=new q,_s=new q,Hs=new q,_a=new q,_o=new q,Eo=new q,Vs=new q,bp=[1,0,0,0,1,0,0,0,1];function Ll(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),l=e.dot(Vs),A=n.dot(Vs);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>o)return!1}return!0}var li=new q,xo=new re,Sp=0,Qe=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?IA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):pp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var wa=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xe=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},wp=new Nn,Ea=new q,Nl=new q,xs=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ea.subVectors(t,this.center);let e=Ea.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ea.copy(t.center).add(Nl)),this.expandByPoint(Ea.copy(t.center).sub(Nl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tp=0,An=new ue,Ul=new Yi,Sr=new q,Zi=new Nn,xa=new Nn,Rn=new q,yo=new q,Bo=new q,di=class i extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ja(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hp(t)?Ta:wa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Ul.lookAt(t),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zi.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Zi.min),Bo.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Bo)):(this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(Zi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xa.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Zi.min,xa.min),Bo.addVectors(Zi.max,xa.max),Zi.expandByPoint(yo),Zi.expandByPoint(Bo)):(Zi.expandByPoint(xa.min),Zi.expandByPoint(xa.max))}Zi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,A=o.count;l<A;l++)Rn.fromBufferAttribute(o,l),c&&(Sr.fromBufferAttribute(t,l),Rn.add(Sr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new q,c[w]=new q;let A=new q,h=new q,u=new q,f=new re,d=new re,m=new re,p=new q,g=new q;function I(w,T,N){l[w]=l[T]=l[N]=1,A.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,N),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,N),h.sub(A),u.sub(A),d.sub(f),m.sub(f);let z=1/(d.x*m.y-m.x*d.y);isFinite(z)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(z),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(z),o[w].add(p),o[T].add(p),o[N].add(p),c[w].add(g),c[T].add(g),c[N].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,T=x.length;w<T;++w){let N=x[w],z=N.start,O=N.count;for(let U=z,Y=Math.min(t.count,z+O);U<Y;U+=3)I(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new q,M=new q,B=new q,_=new q;function v(w){B.fromBufferAttribute(s,w),_.copy(B);let T=o[w];y.copy(T),y.sub(B.multiplyScalar(B.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),M.crossVectors(_,T);let z=M.dot(c[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,z)}for(let w=0,T=n.count;w<T;++w)l[w]&&v(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,A=new q,h=new q;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),m=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),A.subVectors(a,r),h.subVectors(s,r),A.cross(h),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),o.add(A),c.add(A),l.add(A),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),A.subVectors(a,r),h.subVectors(s,r),A.cross(h),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(o,c){let l=o.array,A=o.itemSize,h=o.normalized,u=new l.constructor(c.length*A),f=0,d=0;for(let m=0,p=c.length;m<p;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*A;for(let g=0;g<A;g++)u[d++]=l[f++]}return new Qe(u,A,h)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,A=a.length;l<A;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pl=new q,Rp=new q,Dp=new jt,_n=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pl.subVectors(n,e).cross(Rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),s=this.coplanarPoint(Pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qp=0,ts=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ja(),this.name="",this.type="Material",this.blending=ws,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eA,this.blendDst=za,this.blendEquation=sn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zn=new q,kl=new q,Mo=new q,vo=new q,nc=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kl.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),vo.copy(this.origin).sub(kl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=vo.dot(this.direction),c=-vo.dot(Mo),l=vo.lengthSq(),A=Math.abs(1-a*a),h,u,f,d;if(A>0)if(h=a*c-o,u=a*o-c,d=r*A,h>=0)if(u>=-d)if(u<=d){let m=1/A;h*=m,u*=m,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-d?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=d?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(kl).addScaledVector(Mo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Zn.subVectors(t.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,a=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,a=(t.min.y-u.y)*A),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,A=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,m=e.y-a.y,p=e.z-a.z,g=n.x-a.x,I=n.y-a.y,x=n.z-a.z,y=Math.abs(c),M=Math.abs(l),B=Math.abs(A),_,v,w,T,N,z,O,U,Y,it,L,$;if(y>=M&&y>=B?(w=c,z=h,Y=d,$=g,c>=0?(_=l,v=A,T=u,N=f,O=m,U=p,it=I,L=x):(_=A,v=l,T=f,N=u,O=p,U=m,it=x,L=I)):M>=B?(w=l,z=u,Y=m,$=I,l>=0?(_=A,v=c,T=f,N=h,O=p,U=d,it=x,L=g):(_=c,v=A,T=h,N=f,O=d,U=p,it=g,L=x)):(w=A,z=f,Y=p,$=x,A>=0?(_=c,v=l,T=h,N=u,O=d,U=m,it=g,L=I):(_=l,v=c,T=u,N=h,O=m,U=d,it=I,L=g)),w===0)return null;let X=_/w,st=v/w,ht=1/w,ft=T-X*z,Nt=N-st*z,V=O-X*Y,xt=U-st*Y,Ft=it-X*$,Ht=L-st*$,St=Ft*xt-Ht*V,Kt=ft*Ht-Nt*Ft,me=V*Nt-xt*ft;if(s){if(St<0||Kt<0||me<0)return null}else if((St<0||Kt<0||me<0)&&(St>0||Kt>0||me>0))return null;let zt=St+Kt+me;if(zt===0)return null;let fe=ht*(St*z+Kt*Y+me*$);return(zt>0?fe<0:fe>0)?null:this.at(fe/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sc=class extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qh=new ue,Ks=new nc,bo=new xs,Fh=new q,So=new q,wo=new q,To=new q,Lh=new q,Nh=new q,Uh=new q,Ro=new re,Do=new re,Qo=new re,Ol=new Re,Fo=new Re,Ph=new q,Lo=new q,Me=class extends Yi{constructor(t=new di,e=new sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Fo.setScalar(0);for(let l=0,A=a.length;l<A;l++){let h=c[l];h!==0&&(Ol.fromBufferAttribute(a[l],e),o?Fo.addScaledVector(Ol,h):Fo.addScaledVector(Ol.sub(n),h))}n.add(Fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(r),Ks.copy(t.ray).recast(t.near),!(bo.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(bo,Fh)===null||Ks.origin.distanceToSquared(Fh)>(t.far-t.near)**2))&&(Qh.copy(r).invert(),Ks.copy(t.ray).applyMatrix4(Qh),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=u.length;d<m;d++){let p=u[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let B=o.getX(y),_=o.getX(y+1),v=o.getX(y+2);s=No(this,g,t,n,l,A,h,B,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);s=No(this,a,t,n,l,A,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=u.length;d<m;d++){let p=u[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let B=y,_=y+1,v=y+2;s=No(this,g,t,n,l,A,h,B,_,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=p,x=p+1,y=p+2;s=No(this,a,t,n,l,A,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,a,o){let c;if(t.side===ki?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ss,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lo);return l<e.near||l>e.far?null:{distance:l,point:Lo.clone(),object:i}}function No(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,So),i.getVertexAttribute("position",c,wo),i.getVertexAttribute("position",l,To);let A=Fp(i,t,e,n,So,wo,To,Ph);if(A){let h=new q;Sa.getBarycoord(Ph,So,wo,To,h),s&&(i.getVertexAttribute("uv",o,Ro),i.getVertexAttribute("uv",c,Do),i.getVertexAttribute("uv",l,Qo),A.uv=new re().addScaledVector(Ro,h.x).addScaledVector(Do,h.y).addScaledVector(Qo,h.z)),r&&(i.getVertexAttribute("uv1",o,Ro),i.getVertexAttribute("uv1",c,Do),i.getVertexAttribute("uv1",l,Qo),A.uv1=new re().addScaledVector(Ro,h.x).addScaledVector(Do,h.y).addScaledVector(Qo,h.z)),a&&(i.getVertexAttribute("normal",o,Lh),i.getVertexAttribute("normal",c,Nh),i.getVertexAttribute("normal",l,Uh),A.normal=new q().addScaledVector(Lh,h.x).addScaledVector(Nh,h.y).addScaledVector(Uh,h.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new q,materialIndex:0};Sa.getNormal(So,wo,To,u.normal),A.face=u,A.barycoord=h}return A}var Bn=class extends yi{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Oe,A=Oe,h,u){super(null,a,o,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Qe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new ue,kh=new ue,Uo=[],Oh=new Nn,Lp=new ue,ya=new Me,Ba=new xs,tn=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Oh.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(Oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Ba.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wr),kh.multiplyMatrices(n,wr),ya.matrixWorld=kh,ya.raycast(t,Uo);for(let a=0,o=Uo.length;a<o;a++){let c=Uo[a];c.instanceId=r,c.object=this,e.push(c)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bn(new Float32Array(s*this.count),s,this.count,un,gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new xs,Np=new re(.5,.5),Po=new q,ys=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],d=r[8],m=r[9],p=r[10],g=r[11],I=r[12],x=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,f-A,g-d,M-I).normalize(),s[1].setComponents(l+a,f+A,g+d,M+I).normalize(),s[2].setComponents(l+o,f+h,g+m,M+x).normalize(),s[3].setComponents(l-o,f-h,g-m,M-x).normalize(),n)s[4].setComponents(c,u,p,y).normalize(),s[5].setComponents(l-c,f-u,g-p,M-y).normalize();else if(s[4].setComponents(l-c,f-u,g-p,M-y).normalize(),e===hn)s[5].setComponents(l+c,f+u,g+p,M+y).normalize();else if(e===Nr)s[5].setComponents(c,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let e=Np.distanceTo(t.center);return Ys.radius=.7071067811865476+e,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new ue,rc=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ys),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Bs=class extends yi{constructor(t=[],e,n,s,r,a,o,c,l,A,h,u){super(null,a,o,c,l,A,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Ra=class extends Bs{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=En,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Gr=class extends Bs{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,kn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Da=class extends yi{constructor(t=[],e=kn,n,s,r,a,o,c,l,A){super(t,e,n,s,r,a,o,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends yi{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends yi{constructor(t,e,n=Mn,s,r,a,o=Oe,c=Oe,l,A=Fn,h=1){if(A!==Fn&&A!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qa=class extends es{constructor(t,e=Mn,n=kn,s,r,a=Oe,o=Oe,c,l=Fn){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zr=class i extends di{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],A=[],h=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(A,3)),this.setAttribute("uv",new Xe(h,2));function d(m,p,g,I,x,y,M,B,_,v,w){let T=y/_,N=M/v,z=y/2,O=M/2,U=B/2,Y=_+1,it=v+1,L=0,$=0,X=new q;for(let st=0;st<it;st++){let ht=st*N-O;for(let ft=0;ft<Y;ft++){let Nt=ft*T-z;X[m]=Nt*I,X[p]=ht*x,X[g]=U,l.push(X.x,X.y,X.z),X[m]=0,X[p]=0,X[g]=B>0?1:-1,A.push(X.x,X.y,X.z),h.push(ft/_),h.push(1-st/v),L+=1}}for(let st=0;st<v;st++)for(let ht=0;ht<_;ht++){let ft=u+ht+Y*st,Nt=u+ht+Y*(st+1),V=u+(ht+1)+Y*(st+1),xt=u+(ht+1)+Y*st;c.push(ft,Nt,xt),c.push(Nt,V,xt),$+=6}o.addGroup(f,$,w),f+=$,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ac=class i extends di{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),A(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(I){let x=new q,y=new q,M=new q;for(let B=0;B<e.length;B+=3)f(e[B+0],x),f(e[B+1],y),f(e[B+2],M),c(x,y,M,I)}function c(I,x,y,M){let B=M+1,_=[];for(let v=0;v<=B;v++){_[v]=[];let w=I.clone().lerp(y,v/B),T=x.clone().lerp(y,v/B),N=B-v;for(let z=0;z<=N;z++)z===0&&v===B?_[v][z]=w:_[v][z]=w.clone().lerp(T,z/N)}for(let v=0;v<B;v++)for(let w=0;w<2*(B-v)-1;w++){let T=Math.floor(w/2);w%2===0?(u(_[v][T+1]),u(_[v+1][T]),u(_[v][T])):(u(_[v][T+1]),u(_[v+1][T+1]),u(_[v+1][T]))}}function l(I){let x=new q;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(I),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function A(){let I=new q;for(let x=0;x<r.length;x+=3){I.x=r[x+0],I.y=r[x+1],I.z=r[x+2];let y=p(I)/2/Math.PI+.5,M=g(I)/Math.PI+.5;a.push(y,1-M)}d(),h()}function h(){for(let I=0;I<a.length;I+=6){let x=a[I+0],y=a[I+2],M=a[I+4],B=Math.max(x,y,M),_=Math.min(x,y,M);B>.9&&_<.1&&(x<.2&&(a[I+0]+=1),y<.2&&(a[I+2]+=1),M<.2&&(a[I+4]+=1))}}function u(I){r.push(I.x,I.y,I.z)}function f(I,x){let y=I*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function d(){let I=new q,x=new q,y=new q,M=new q,B=new re,_=new re,v=new re;for(let w=0,T=0;w<r.length;w+=9,T+=6){I.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),B.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),v.set(a[T+4],a[T+5]),M.copy(I).add(x).add(y).divideScalar(3);let N=p(M);m(B,T+0,I,N),m(_,T+2,x,N),m(v,T+4,y,N)}}function m(I,x,y,M){M<0&&I.x===1&&(a[x]=I.x-1),y.x===0&&y.z===0&&(a[x]=M/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function g(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var La=class i extends ac{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pi=class i extends di{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,A=c+1,h=t/o,u=e/c,f=[],d=[],m=[],p=[];for(let g=0;g<A;g++){let I=g*u-a;for(let x=0;x<l;x++){let y=x*h-r;d.push(y,-I,0),m.push(0,0,1),p.push(x/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let I=0;I<o;I++){let x=I+l*g,y=I+l*(g+1),M=I+1+l*(g+1),B=I+1+l*g;f.push(x,y,B),f.push(y,M,B)}this.setIndex(f),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zh(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ni(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function zh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Up(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function CA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Ru={clone:lr,merge:Ni},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Up(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oc=class extends Li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Na=class extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Si=class extends ts{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},is=class extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break i}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vl:r=t,o=2*e-n;break;case Kl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vl:a=t,c=2*n-e;break;case Kl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-u*p+2*u*m-u*d,I=(1+u)*p+(-1.5-2*u)*m+(-.5+u)*d+1,x=(-1-f)*p+(1.5+f)*m+.5*d,y=f*p-f*m;for(let M=0;M!==o;++M)r[M]=g*a[A+M]+I*a[l+M]+x*a[c+M]+y*a[h+M];return r}},Ac=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=(n-e)/(s-e),h=1-A;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*A;return r}},hc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},uc=class extends Ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=this.inTangents,h=this.outTangents;if(!A||!h){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let m=a[l+d],p=a[c+d],g=f*u+d*2,I=h[g],x=h[g+1],y=t*u+d*2,M=A[y],B=A[y+1],_=Gp(n,e,I,M,s);r[d]=Du(_,m,x,B,p)}return r}};function Du(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Du(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Op(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var en=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ko(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ko(this.settings)&&(Hh(this.settings.inTangents,t),Hh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ko(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ee("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ee("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&fp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ee("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],A=t[o+1];if(l!==A&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,u=h-n,f=h+n;for(let d=0;d!==n;++d){let m=e[h+d];if(m!==e[u+d]||m!==e[f+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ko(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=$o;var vs=class extends en{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Ma;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="color";var dc=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};dc.prototype.ValueTypeName="number";var pc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let A=l+o;l!==A;l+=4)Ze.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ua=class extends en{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}};Ua.prototype.ValueTypeName="quaternion";Ua.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends en{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Ma;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends en{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="vector";var Yl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Kh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Kh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Kh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var mc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){o++,r===!1&&s.onStart!==void 0&&s.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,s.onProgress!==void 0&&s.onProgress(A,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],d=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qu=new mc,Zs=class{constructor(t){this.manager=t!==void 0?t:Qu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var jn={},Wl=class extends Error{constructor(t,e){super(t),this.response=e}},js=class extends Zs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Yl.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(jn[t]!==void 0){jn[t].push({onLoad:e,onProgress:n,onError:s});return}jn[t]=[],jn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ie("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let A=jn[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,m=0,p=new ReadableStream({start(g){I();function I(){h.read().then(({done:x,value:y})=>{if(x)g.close();else{m+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:f});for(let B=0,_=A.length;B<_;B++){let v=A[B];v.onProgress&&v.onProgress(M)}g.enqueue(y),I()}},x=>{g.error(x)})}}});return new Response(p)}else throw new Wl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(A=>new DOMParser().parseFromString(A,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{Yl.add(`file:${t}`,l);let A=jn[t];delete jn[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let A=jn[t];if(A===void 0)throw this.manager.itemError(t),l;delete jn[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Hr=class extends Yi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},$s=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gl=new ue,Yh=new q,Wh=new q,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=se,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new q,Go=new Ze,Dn=new q,ka=class extends Yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Go,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Go,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oo,Go,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Go,Dn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new q,qh=new re,Jh=new re,xi=class extends ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Jh),e.subVectors(Jh,qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Il*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ql=class extends Pa{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Oa=class extends ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=A*this.view.offsetY,c=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends Pa{constructor(){super(new Oa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yi.DEFAULT_UP),this.updateMatrix(),this.target=new Yi,this.shadow=new Jl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nn=class extends di{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rr=-90,Dr=1,Kr=class extends Yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi(Rr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new xi(Rr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new xi(Rr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new xi(Rr,Dr,t,e);o.layers=this.layers,this.add(o);let c=new xi(Rr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new xi(Rr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ic=class extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _A="\\[\\]\\.:\\/",zp=new RegExp("["+_A+"]","g"),EA="[^"+_A+"]",Hp="[^"+_A.replace("\\.","")+"]",Vp=/((?:WC+[\/:])*)/.source.replace("WC",EA),Kp=/(WCOD+)?/.source.replace("WCOD",Hp),Yp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",EA),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",EA),qp=new RegExp("^"+Vp+Kp+Yp+Wp+"$"),Jp=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],Xl=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(e.objectIndex)||zo.includes(s)||zo.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Xl;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var Zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function xA(i,t,e,n){let s=Xp(n);switch(e){case uA:return i*t;case un:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case nr:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case Qs:case rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case as:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case sr:return Math.max(i,16)*Math.max(t,8)/4;case Xr:case Fs:return Math.max(i,8)*Math.max(t,8)/2;case Zr:case rr:case jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case or:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ls:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ns:case kc:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ia:case na:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cr:case sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xp(i){switch(i){case se:case AA:return{byteLength:1,components:1};case ss:case hA:case ri:return{byteLength:2,components:1};case Ec:case xc:return{byteLength:2,components:4};case Mn:case _c:case gi:return{byteLength:4,components:1};case qr:case Jr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ef(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jp(i){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,A,h),c.onUploadCallback();let d;if(A instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)d=i.HALF_FLOAT;else if(A instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)d=i.SHORT;else if(A instanceof Uint32Array)d=i.UNSIGNED_INT;else if(A instanceof Int32Array)d=i.INT;else if(A instanceof Int8Array)d=i.BYTE;else if(A instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:d,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,A){let h=l.array,u=l.updateRanges;if(i.bindBuffer(A,c),u.length===0)i.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let m=u[f],p=u[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,u[f]=p)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let p=u[d];i.bufferSubData(A,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,c,l),A.version=c.version}}return{get:r,remove:a,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ANISOTROPY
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
#endif`,Kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Xg=`uniform sampler2D dfgLUT;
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
}`,Zg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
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
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform float backgroundBlurriness;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`#include <common>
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
}`,rm=`#if DEPTH_PACKING == 3200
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
}`,am=`#define DISTANCE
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
}`,om=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,gm=`#define MATCAP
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
}`,mm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,Em=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,vm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:$p,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ig,alphatest_fragment:ng,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:cg,begin_vertex:lg,beginnormal_vertex:Ag,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:mg,color_fragment:Ig,color_pars_fragment:Cg,color_pars_vertex:_g,color_vertex:Eg,common:xg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Bg,displacementmap_vertex:Mg,emissivemap_fragment:vg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Dg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:Vg,envmap_vertex:Fg,fog_vertex:Lg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:Pg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:Og,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:zg,lights_pars_begin:Hg,lights_toon_fragment:Kg,lights_toon_pars_fragment:Yg,lights_phong_fragment:Wg,lights_phong_pars_fragment:qg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Xg,lights_fragment_begin:Zg,lights_fragment_maps:jg,lights_fragment_end:$g,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:c0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:A0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:g0,normal_fragment_maps:m0,normal_pars_fragment:I0,normal_pars_vertex:C0,normal_vertex:_0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:M0,opaque_fragment:v0,packing:b0,premultiplied_alpha_fragment:S0,project_vertex:w0,dithering_fragment:T0,dithering_pars_fragment:R0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:L0,shadowmap_vertex:N0,shadowmask_pars_fragment:U0,skinbase_vertex:P0,skinning_pars_vertex:k0,skinning_vertex:O0,skinnormal_vertex:G0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:K0,transmission_fragment:Y0,transmission_pars_fragment:W0,uv_pars_fragment:q0,uv_pars_vertex:J0,uv_vertex:X0,worldpos_vertex:Z0,background_vert:j0,background_frag:$0,backgroundCube_vert:tm,backgroundCube_frag:em,cube_vert:im,cube_frag:nm,depth_vert:sm,depth_frag:rm,distance_vert:am,distance_frag:om,equirect_vert:cm,equirect_frag:lm,linedashed_vert:Am,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:dm,meshlambert_frag:pm,meshmatcap_vert:gm,meshmatcap_frag:mm,meshnormal_vert:Im,meshnormal_frag:Cm,meshphong_vert:_m,meshphong_frag:Em,meshphysical_vert:xm,meshphysical_frag:ym,meshtoon_vert:Bm,meshtoon_frag:Mm,points_vert:vm,points_frag:bm,shadow_vert:Sm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Rm},ja=class extends $i{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zr(5,5,5),r=new Li({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ki,blending:er});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=Fe),new Kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Me(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===kn||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(i,t,e){return new ja(i,{minFilter:ni,generateMipmaps:t,type:ri,colorSpace:Ws,depthBuffer:e})}function oa(i,t,e){return new Li({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:ki,blending:er,depthTest:!1,depthWrite:!1})}function Fu(i){return oa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lu(i){return oa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dm=256,Nu=256,Qm=512,MA=class{constructor(t){this._cubeMapGenerator=new Hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oc(6/r),16),Dm),o=Math.min(2*a,Nu),c=2/o,l=2/a,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=Fe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fm());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===kn||t.mapping===Ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oc(s),Nu),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fm(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},zn={basic:{uniforms:Ni([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Ni([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Ni([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Ni([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Ni([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new yt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Ni([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Ni([Pt.points,Pt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Ni([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Ni([Pt.common,Pt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Ni([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Ni([Pt.sprite,Pt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Ni([Pt.common,Pt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Ni([Pt.lights,Pt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};zn.physical={uniforms:Ni([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Gc={r:0,b:0,g:0},Lm=new ue,nf=new jt;nf.set(-1,0,0,0,1,0,0,0,1);function Nm(i,t,e,n,s,r){let a=new yt(0),o=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,d=null;function m(M){let B=M.isScene===!0?M.background:null;if(B&&B.isTexture){let _=B.mapping;(_===kn||_===Ds||_===Va||_===Ka)&&M.backgroundBlurriness>0&&B.isPMREMTexture===!1?B=p(M):B=t.get(B)}return B}function p(M){let B=M.background,_=f.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(M,_));let v=M.backgroundBlurriness;if(_.texture!==B||_.version!==B.pmremVersion||_.blurriness!==v){let w=B.image;if(!(w&&(B.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;d===null&&(d=new MA(i)),_.renderTarget=d.fromTexture(B,v,_.renderTarget),_.texture!==B&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),B.addEventListener("dispose",_.onTextureDispose),_.texture=B),_.version=B.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function g(M){let B=!1,_=m(M);_===null?x(a,o):_&&_.isColor&&(x(_,1),B=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(M,B){let _=m(B);_&&_.isCubeTexture?(l===void 0&&(l=new Me(new zr(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:lr(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(B.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=ge.getTransfer(_.colorSpace)!==Te,(A!==_||h!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=_,h=_.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Me(new pi(2,2),new Li({name:"BackgroundMaterial",uniforms:lr(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=ge.getTransfer(_.colorSpace)!==Te,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(A!==_||h!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=_,h=_.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,B){M.getRGB(Gc,CA(i)),e.buffers.color.setClear(Gc.r,Gc.g,Gc.b,B,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(M,B=1){a.set(M),o=B,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:g,addToRenderList:I,dispose:y}}function Um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,z,O,U,Y){let it=!1,L=h(N,U,O,z);r!==L&&(r=L,l(r.object)),it=f(N,U,O,Y),it&&d(N,U,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,y(N,z,O,U),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function A(N){return i.deleteVertexArray(N)}function h(N,z,O,U){let Y=U.wireframe===!0,it=n[z.id];it===void 0&&(it={},n[z.id]=it);let L=N.isInstancedMesh===!0?N.id:0,$=it[L];$===void 0&&($={},it[L]=$);let X=$[O.id];X===void 0&&(X={},$[O.id]=X);let st=X[Y];return st===void 0&&(st=u(c()),X[Y]=st),st}function u(N){let z=[],O=[],U=[];for(let Y=0;Y<e;Y++)z[Y]=0,O[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:U,object:N,attributes:{},index:null}}function f(N,z,O,U){let Y=r.attributes,it=z.attributes,L=0,$=O.getAttributes();for(let X in $)if($[X].location>=0){let ht=Y[X],ft=it[X];if(ft===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ft=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ft=N.instanceColor)),ht===void 0||ht.attribute!==ft||ft&&ht.data!==ft.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function d(N,z,O,U){let Y={},it=z.attributes,L=0,$=O.getAttributes();for(let X in $)if($[X].location>=0){let ht=it[X];ht===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ht=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ht=N.instanceColor));let ft={};ft.attribute=ht,ht&&ht.data&&(ft.data=ht.data),Y[X]=ft,L++}r.attributes=Y,r.attributesNum=L,r.index=U}function m(){let N=r.newAttributes;for(let z=0,O=N.length;z<O;z++)N[z]=0}function p(N){g(N,0)}function g(N,z){let O=r.newAttributes,U=r.enabledAttributes,Y=r.attributeDivisors;O[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),Y[N]!==z&&(i.vertexAttribDivisor(N,z),Y[N]=z)}function I(){let N=r.newAttributes,z=r.enabledAttributes;for(let O=0,U=z.length;O<U;O++)z[O]!==N[O]&&(i.disableVertexAttribArray(O),z[O]=0)}function x(N,z,O,U,Y,it,L){L===!0?i.vertexAttribIPointer(N,z,O,Y,it):i.vertexAttribPointer(N,z,O,U,Y,it)}function y(N,z,O,U){m();let Y=U.attributes,it=O.getAttributes(),L=z.defaultAttributeValues;for(let $ in it){let X=it[$];if(X.location>=0){let st=Y[$];if(st===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(st=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(st=N.instanceColor)),st!==void 0){let ht=st.normalized,ft=st.itemSize,Nt=t.get(st);if(Nt===void 0)continue;let V=Nt.buffer,xt=Nt.type,Ft=Nt.bytesPerElement,Ht=xt===i.INT||xt===i.UNSIGNED_INT||st.gpuType===_c;if(st.isInterleavedBufferAttribute){let St=st.data,Kt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,me=st.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let zt=0;zt<X.locationSize;zt++)g(X.location+zt,St.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let zt=0;zt<X.locationSize;zt++)p(X.location+zt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let zt=0;zt<X.locationSize;zt++)x(X.location+zt,ft/X.locationSize,xt,ht,Kt*Ft,(me+ft/X.locationSize*zt)*Ft,Ht)}else{if(st.isInstancedBufferAttribute){for(let St=0;St<X.locationSize;St++)g(X.location+St,st.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let St=0;St<X.locationSize;St++)p(X.location+St);i.bindBuffer(i.ARRAY_BUFFER,V);for(let St=0;St<X.locationSize;St++)x(X.location+St,ft/X.locationSize,xt,ht,ft*Ft,ft/X.locationSize*St*Ft,Ht)}}else if(L!==void 0){let ht=L[$];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(X.location,ht);break;case 3:i.vertexAttrib3fv(X.location,ht);break;case 4:i.vertexAttrib4fv(X.location,ht);break;default:i.vertexAttrib1fv(X.location,ht)}}}}I()}function M(){w();for(let N in n){let z=n[N];for(let O in z){let U=z[O];for(let Y in U){let it=U[Y];for(let L in it)A(it[L].object),delete it[L];delete U[Y]}}delete n[N]}}function B(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let O in z){let U=z[O];for(let Y in U){let it=U[Y];for(let L in it)A(it[L].object),delete it[L];delete U[Y]}}delete n[N.id]}function _(N){for(let z in n){let O=n[z];for(let U in O){let Y=O[U];if(Y[N.id]===void 0)continue;let it=Y[N.id];for(let L in it)A(it[L].object),delete it[L];delete Y[N.id]}}}function v(N){for(let z in n){let O=n[z],U=N.isInstancedMesh===!0?N.id:0,Y=O[U];if(Y!==void 0){for(let it in Y){let L=Y[it];for(let $ in L)A(L[$].object),delete L[$];delete Y[it]}delete O[U],Object.keys(O).length===0&&delete n[z]}}}function w(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:B,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:p,disableUnusedAttributes:I}}function Pm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function o(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ge&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==se&&_!==gi&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(ie("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:I,maxVaryings:x,maxFragmentUniforms:y,maxSamples:M,samples:B}}function Om(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _n,o=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,m=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!p)r?A(null):l();else{let I=r?0:n,x=I*4,y=g.clippingState||null;c.value=y,y=A(d,u,x,f);for(let M=0;M!==x;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(h,u,f,d){let m=h!==null?h.length:0,p=null;if(m!==0){if(p=c.value,d!==!0||p===null){let g=f+m*4,I=u.matrixWorldInverse;o.getNormalMatrix(I),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,y=f;x!==m;++x,y+=4)a.copy(h[x]).applyMatrix4(I,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var Uu=256,Gm=3,zm=20,sf=256,rf=16,Hm=3,Vm=new q,Km=new yt,Kc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Vm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(Km));let p=new Kr(n,s,A);return p.position.copy(o),p.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=d,t.background=m,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uu,Oc(t))}_fromTexture(t,e){t.mapping===kn||t.mapping===Ds?this._setSize(t.image.length===0?Uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vc(t,!1,!1),n=Math.log2(t)-Gm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ym(),this._integrationMaterial=Wm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(sf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ym(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sf}u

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
	`)}function Wm(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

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
	`)}function qm(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zm}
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
	`)}function Jm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Va||f===Ka)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let m=new ja(d.height);return m.fromEquirectangularTexture(i,u),t.set(u,m),u.addEventListener("dispose",l),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Va||f===Ka,m=f===kn||f===Ds;if(d||m){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Kc(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let I=u.image;return d&&I&&I.height>0||m&&I&&c(I)?(n===null&&(n=new Kc(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",A),p.texture):null}}}return u}function o(u,f){return f===Va?u.mapping=kn:f===Ka&&(u.mapping=Ds),u}function c(u){let f=0,d=6;for(let m=0;m<d;m++)u[m]!==void 0&&f++;return f===d}function l(u){let f=u.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Xm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Zm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function A(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function h(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let I=m!==null?m.count:p.count-1,x=p.count>=65535?Ta:wa,y=new x(Math.ceil(I/3)*6,1),M=y.array;if(m!==null){let _=m.array;g=m.version;for(let v=0,w=0;v<I;v+=3){let T=_[v+0],N=_[v+1],z=_[v+2];M[w++]=T,M[w++]=N,M[w++]=N,M[w++]=z,M[w++]=z,M[w++]=T}}else{g=p.version;for(let _=0,v=0;_<I;_+=3){let w=_+0,T=_+1,N=_+2;M[v++]=w,M[v++]=T,M[v++]=T,M[v++]=N,M[v++]=N,M[v++]=w}}y.version=g;let B=r.get(d);B&&t.remove(B),r.set(d,y)}function u(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function jm(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),e.update(u,n,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let m=0;for(let p=0;p<f;p++)m+=u[p];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function $m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,c){let l=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=A!==void 0?A.length:0,u=n.get(o);if(u===void 0||u.count!==h){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),m===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let B=new Float32Array(y*M*4*h),_=new yn(B,y,M,h);_.type=gi,_.needsUpdate=!0;let v=x*4;for(let T=0;T<h;T++){let N=p[T],z=g[T],O=I[T],U=y*M*4*T;for(let Y=0;Y<N.count;Y++){let it=Y*v;f===!0&&(s.fromBufferAttribute(N,Y),B[U+it+0]=s.x,B[U+it+1]=s.y,B[U+it+2]=s.z,B[U+it+3]=0),d===!0&&(s.fromBufferAttribute(z,Y),B[U+it+4]=s.x,B[U+it+5]=s.y,B[U+it+6]=s.z,B[U+it+7]=0),m===!0&&(s.fromBufferAttribute(O,Y),B[U+it+8]=s.x,B[U+it+9]=s.y,B[U+it+10]=s.z,B[U+it+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:_,size:new re(y,M)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let d=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e1(i,t,e,n,s){let r=new WeakMap;function a(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function o(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:a,dispose:o}}var i1={[iA]:"LINEAR_TONE_MAPPING",[nA]:"REINHARD_TONE_MAPPING",[sA]:"CINEON_TONE_MAPPING",[rA]:"ACES_FILMIC_TONE_MAPPING",[oA]:"AGX_TONE_MAPPING",[Ha]:"NEUTRAL_TONE_MAPPING",[aA]:"CUSTOM_TONE_MAPPING"};function n1(i,t,e,n,s,r){let a=new $i(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,A=new di;A.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let h=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(A,h),f=new Oa(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,I=null,x=[],y=!1,M=performance.now();this.setSize=function(B,_){a.setSize(B,_),o!==null&&o.setSize(B,_),c!==null&&c.setSize(B,_);for(let v=0;v<x.length;v++){let w=x[v];w.setSize&&w.setSize(B,_)}},this.setEffects=function(B){x=B,y=x.length>0&&x[0].isRenderPass===!0;let _=a.width,v=a.height;x.length>0&&o===null&&(o=new $i(_,v,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new $i(_,v,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&x.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new es(_,v),r===!0&&(l.format=On,l.type=ir)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<x.length;T++){let N=x[T];N.setSize&&N.setSize(_,v),w&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(B,_){if(p||B.toneMapping===Pn&&x.length===0)return!1;if(I=_,_!==null){let v=_.width,w=_.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&B.setRenderTarget(a),g=B.toneMapping,B.toneMapping=Pn,!0},this.hasRenderPass=function(){return y},this.end=function(B){B.toneMapping=g,p=!0;let _=performance.now(),v=(_-M)/1e3;M=_;let w=a,T=o;for(let N=0;N<x.length;N++){let z=x[N];z.enabled!==!1&&(z.render(B,T,w,v),z.needsSwap!==!1&&(w=T,T=T===o?c:o))}if(d!==B.outputColorSpace||m!==B.toneMapping){d=B.outputColorSpace,m=B.toneMapping,h.defines={},ge.getTransfer(d)===Te&&(h.defines.SRGB_TRANSFER="");let N=i1[m];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,B.setRenderTarget(I),B.render(u,f),I=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var af=new yi,of=new es(1,1),cf=new Qa(1),lf=new yn,Af=new kr,hf=new Da,Pu=[],ku=[],Ou=new Float32Array(16),Gu=new Float32Array(9),zu=new Float32Array(4);function ca(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Pu[s];if(r===void 0&&(r=new Float32Array(s),Pu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ii(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=ku[t];e===void 0&&(e=new Int32Array(t),ku[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mi(e,t))return;i.uniform2fv(this.addr,t),Ii(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mi(e,t))return;i.uniform3fv(this.addr,t),Ii(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mi(e,t))return;i.uniform4fv(this.addr,t),Ii(e,t)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ii(e,t)}else{if(mi(e,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),Ii(e,n)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ii(e,t)}else{if(mi(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),Ii(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ii(e,t)}else{if(mi(e,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Ii(e,n)}}function h1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mi(e,t))return;i.uniform2iv(this.addr,t),Ii(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mi(e,t))return;i.uniform3iv(this.addr,t),Ii(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mi(e,t))return;i.uniform4iv(this.addr,t),Ii(e,t)}}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mi(e,t))return;i.uniform2uiv(this.addr,t),Ii(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mi(e,t))return;i.uniform3uiv(this.addr,t),Ii(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mi(e,t))return;i.uniform4uiv(this.addr,t),Ii(e,t)}}function qc(i){return i.version===0&&(i.compareFunction=pA,i.needsUpdate=!0),i}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qc(of):r=af,e.setTexture2D(t||r,s)}function _1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Af,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qc(cf):r=hf,e.setTextureCube(t||r,s)}function x1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||lf,s)}function y1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return a1;case 35666:return o1;case 35674:return c1;case 35675:return l1;case 35676:return A1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return g1;case 36295:return m1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return _1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return x1}}function B1(i,t){i.uniform1fv(this.addr,t)}function M1(i,t){let e=ca(t,this.size,2);i.uniform2fv(this.addr,e)}function v1(i,t){let e=ca(t,this.size,3);i.uniform3fv(this.addr,e)}function b1(i,t){let e=ca(t,this.size,4);i.uniform4fv(this.addr,e)}function S1(i,t){let e=ca(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w1(i,t){let e=ca(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T1(i,t){let e=ca(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function Q1(i,t){i.uniform3iv(this.addr,t)}function F1(i,t){i.uniform4iv(this.addr,t)}function L1(i,t){i.uniform1uiv(this.addr,t)}function N1(i,t){i.uniform2uiv(this.addr,t)}function U1(i,t){i.uniform3uiv(this.addr,t)}function P1(i,t){i.uniform4uiv(this.addr,t)}function k1(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);mi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qc(of):a=af;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function O1(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);mi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Af,r[a])}function G1(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);mi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qc(cf):a=hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z1(i,t,e){let n=this.cache,s=t.length,r=Wc(e,s);mi(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||lf,r[a])}function H1(i){switch(i){case 5126:return B1;case 35664:return M1;case 35665:return v1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return T1;case 5124:case 35670:return R1;case 35667:case 35671:return D1;case 35668:case 35672:return Q1;case 35669:case 35673:return F1;case 5125:return L1;case 36294:return N1;case 36295:return U1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return z1}}var vA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=y1(e.type)}},bA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},SA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yA=/(\w+)(\])?(\[|\.)?/g;function Hu(i,t){i.seq.push(t),i.map[t.id]=t}function V1(i,t,e){let n=i.name,s=n.length;for(yA.lastIndex=0;;){let r=yA.exec(n),a=yA.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hu(e,l===void 0?new vA(o,i,t):new bA(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new SA(o),Hu(e,h)),e=h}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);V1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var K1=37297,Y1=0;function W1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ku=new jt;function q1(i){ge._getMatrix(Ku,ge.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W1(i.getShaderSource(t),o)}else return r}function J1(i,t){let e=q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X1={[iA]:"Linear",[nA]:"Reinhard",[sA]:"Cineon",[rA]:"ACESFilmic",[oA]:"AgX",[Ha]:"Neutral",[aA]:"Custom"};function Z1(i,t){let e=X1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new q;function j1(){ge.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function tI(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eI(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Za(i){return i!==""}function Wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iI=/^[ \t]*#include +<([\w\d./]+)>/gm;function wA(i){return i.replace(iI,nI)}function nI(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wA(e)}var sI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(sI,rI)}function rI(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var aI={[tr]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function oI(i){return aI[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cI={[Ds]:"ENVMAP_MODE_REFRACTION"};function lI(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cI[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AI={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[du]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function hI(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":AI[i.combine]||"ENVMAP_BLENDING_NONE"}function uI(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=oI(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=lI(e),h=hI(e),u=$1(e),f=tI(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pn?"#define TONE_MAPPING":"",e.toneMapping!==Pn?de.tonemapping_pars_fragment:"",e.toneMapping!==Pn?Z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,J1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=wA(a),a=Wu(a,e),a=qu(a,e),o=wA(o),o=Wu(o,e),o=qu(o,e),a=Ju(a),o=Ju(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=g+m+a,x=g+p+o,y=Vu(s,s.VERTEX_SHADER,I),M=Vu(s,s.FRAGMENT_SHADER,x);s.attachShader(d,y),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function B(T){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(y)||"",O=s.getShaderInfoLog(M)||"",U=N.trim(),Y=z.trim(),it=O.trim(),L=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,M);else{let X=Yu(s,y,"vertex"),st=Yu(s,M,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+X+`
`+st)}else U!==""?ie("WebGLProgram: Program Info Log:",U):(Y===""||it==="")&&($=!1);$&&(T.diagnostics={runnable:L,programLog:U,vertexShader:{log:Y,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(y),s.deleteShader(M),_=new aa(s,d),v=eI(s,d)}let _;this.getUniforms=function(){return _===void 0&&B(this),_};let v;this.getAttributes=function(){return v===void 0&&B(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(d,K1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=M,this}var fI=0,TA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new RA(t),e.set(t,n)),n}},RA=class{constructor(t){this.id=fI++,this.code=t,this.usedTimes=0}};function dI(i){return i===Wi||i===or||i===cr}function pI(i,t,e,n,s,r){let a=new ba,o=new TA,c=new Set,l=[],A=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function d(_,v,w,T,N,z){let O=T.fog,U=N.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,it=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,L=t.get(_.envMap||Y,it),$=u[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&ie("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let st=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ht=st!==void 0?st.length:0,ft=0;U.morphAttributes.position!==void 0&&(ft=1),U.morphAttributes.normal!==void 0&&(ft=2),U.morphAttributes.color!==void 0&&(ft=3);let Nt,V,xt,Ft;if($){let nt=zn[$];Nt=nt.vertexShader,V=nt.fragmentShader}else{Nt=_.vertexShader,V=_.fragmentShader;let nt=o.getVertexShaderStage(_),j=o.getFragmentShaderStage(_);o.update(_,nt,j),xt=nt.id,Ft=j.id}let Ht=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Kt=N.isInstancedMesh===!0,me=N.isBatchedMesh===!0,zt=!!_.map,fe=!!_.matcap,ve=!!L,Wt=ve&&L.isPMREMTexture===!0,Ie=!!_.aoMap,qt=!!_.lightMap,oi=!!_.bumpMap&&_.wireframe===!1,De=!!_.normalMap,je=!!_.displacementMap,$e=!!_.emissiveMap,_i=!!_.metalnessMap,Ri=!!_.roughnessMap,bi=_.anisotropy>0,W=_.clearcoat>0,ii=_.diffuseRoughness>0,be=_.dispersion>0,pe=_.retroreflectivity>0,wt=_.iridescence>0,Ke=_.sheen>0,pt=_.transmission>0,Zt=bi&&!!_.anisotropyMap,F=W&&!!_.clearcoatMap,S=W&&!!_.clearcoatNormalMap,Z=W&&!!_.clearcoatRoughnessMap,dt=ii&&!!_.diffuseRoughnessMap,lt=wt&&!!_.iridescenceMap,Bt=wt&&!!_.iridescenceThicknessMap,vt=Ke&&!!_.sheenColorMap,at=Ke&&!!_.sheenRoughnessMap,At=!!_.specularMap,mt=!!_.specularColorMap,kt=!!_.specularIntensityMap,H=pt&&!!_.transmissionMap,ot=pt&&!!_.thicknessMap,gt=!!_.gradientMap,Et=!!_.alphaMap,Tt=_.alphaTest>0,Lt=!!_.alphaHash,Xt=!!_.extensions,P=Pn;_.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(P=i.toneMapping);let rt=Wt?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,k={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Nt,fragmentShader:V,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:Ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:me,batchingColor:me&&N._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&N.instanceColor!==null,instancingMorph:Kt&&N.morphTexture!==null,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:fe,envMap:ve,envMapMode:ve&&L.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?rt.length-1:null,envMapSize:Wt?rt[0].width:null,aoMap:Ie,lightMap:qt,bumpMap:oi,normalMap:De,displacementMap:je,emissiveMap:$e,normalMapObjectSpace:De&&_.normalMapType===Iu,normalMapTangentSpace:De&&_.normalMapType===Wa,packedNormalMap:De&&_.normalMapType===Wa&&dI(_.normalMap.format),metalnessMap:_i,roughnessMap:Ri,anisotropy:bi,anisotropyMap:Zt,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:Z,diffuseRoughness:ii,diffuseRoughnessMap:dt,dispersion:be,retroreflection:pe,iridescence:wt,iridescenceMap:lt,iridescenceThicknessMap:Bt,sheen:Ke,sheenColorMap:vt,sheenRoughnessMap:at,specularMap:At,specularColorMap:mt,specularIntensityMap:kt,transmission:pt,transmissionMap:H,thicknessMap:ot,gradientMap:gt,opaque:_.transparent===!1&&_.blending===ws&&_.alphaToCoverage===!1,alphaMap:Et,alphaTest:Tt,alphaHash:Lt,combine:_.combine,mapUv:zt&&f(_.map.channel),aoMapUv:Ie&&f(_.aoMap.channel),lightMapUv:qt&&f(_.lightMap.channel),bumpMapUv:oi&&f(_.bumpMap.channel),normalMapUv:De&&f(_.normalMap.channel),displacementMapUv:je&&f(_.displacementMap.channel),emissiveMapUv:$e&&f(_.emissiveMap.channel),metalnessMapUv:_i&&f(_.metalnessMap.channel),roughnessMapUv:Ri&&f(_.roughnessMap.channel),anisotropyMapUv:Zt&&f(_.anisotropyMap.channel),clearcoatMapUv:F&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(_.sheenRoughnessMap.channel),specularMapUv:At&&f(_.specularMap.channel),specularColorMapUv:mt&&f(_.specularColorMap.channel),specularIntensityMapUv:kt&&f(_.specularIntensityMap.channel),transmissionMapUv:H&&f(_.transmissionMap.channel),thicknessMapUv:ot&&f(_.thicknessMap.channel),alphaMapUv:Et&&f(_.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(De||bi),vertexNormals:!!U.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(zt||Et),fog:!!O,useFog:_.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||U.attributes.normal===void 0&&De===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:ft,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:P,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&ge.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:$e&&_.emissiveMap.isVideoTexture===!0&&ge.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ne,flipSided:_.side===ki,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return k.vertexUv1s=c.has(1),k.vertexUv2s=c.has(2),k.vertexUv3s=c.has(3),c.clear(),k}function m(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)v.push(w),v.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(p(v,_),g(v,_)),v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function I(_){let v=u[_.type],w;if(v){let T=zn[v];w=Ru.clone(T.uniforms)}else w=_.uniforms;return w}function x(_,v){let w=A.get(v);return w!==void 0?++w.usedTimes:(w=new uI(i,v,_,s),l.push(w),A.set(v,w)),w}function y(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),A.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function B(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:I,acquireProgram:x,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:B}}function gI(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mI(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ju(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,m,p,g){let I=i[t];return I===void 0?(I={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:p,group:g},i[t]=I):(I.id=u.id,I.object=u,I.geometry=f,I.material=d,I.materialVariant=a(u),I.groupOrder=m,I.renderOrder=u.renderOrder,I.z=p,I.group=g),t++,I}function c(u,f,d,m,p,g,I){I.reversedDepth===!0&&(p=-p);let x=o(u,f,d,m,p,g);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(u,f,d,m,p,g){let I=o(u,f,d,m,p,g);d.transmission>0?n.unshift(I):d.transparent===!0?s.unshift(I):e.unshift(I)}function A(u,f){e.length>1&&e.sort(u||mI),n.length>1&&n.sort(f||Zu),s.length>1&&s.sort(f||Zu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function II(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ju,i.set(n,[a])):s>=r.length?(a=new ju,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function CI(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new yt};break;case"SpotLight":e={position:new q,direction:new q,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function _I(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var EI=0;function xI(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function yI(i){let t=new CI,e=_I(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new ue,a=new ue;function o(l){let A=0,h=0,u=0,f=0,d=0,m=0,p=0,g=0,I=0,x=0,y=0,M=0,B=0,_=0,v=0,w=0;l.sort(xI);for(let N=0,z=l.length;N<z;N++){let O=l[N],U=O.color,Y=O.intensity,it=O.distance,L=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Wi?L=O.shadow.map.texture:L=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)A+=U.r*Y,h+=U.g*Y,u+=U.b*Y;else if(O.isSunLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,st=e.get(O);st.shadowIntensity=X.intensity,st.shadowBias=X.bias,st.shadowNormalBias=X.normalBias,st.shadowRadius=X.radius,st.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[d]=st,n.sunShadowMap[d]=L;let ht=X.getViewportCount();for(let ft=0;ft<ht;ft++)n.sunShadowMatrix[m+ft]=X.getMatrix(ft),n.sunShadowCascade[m+ft]=X._cascadeData[ft];m+=ht,d++}n.sun[f]=$,f++}else if(O.isDirectionalLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let X=O.shadow,st=e.get(O);st.shadowIntensity=X.intensity,st.shadowBias=X.bias,st.shadowNormalBias=X.normalBias,st.shadowRadius=X.radius,st.shadowMapSize=X.mapSize,n.directionalShadow[p]=st,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=O.shadow.matrix,M++}n.directional[p]=$,p++}else if(O.isSpotLight){let $=t.get(O);$.position.setFromMatrixPosition(O.matrixWorld),$.color.copy(U).multiplyScalar(Y),$.distance=it,$.coneCos=Math.cos(O.angle),$.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),$.decay=O.decay,n.spot[I]=$;let X=O.shadow;if(O.map&&(n.spotLightMap[v]=O.map,v++,X.updateMatrices(O),O.castShadow&&w++),n.spotLightMatrix[I]=X.matrix,O.castShadow){let st=e.get(O);st.shadowIntensity=X.intensity,st.shadowBias=X.bias,st.shadowNormalBias=X.normalBias,st.shadowRadius=X.radius,st.shadowMapSize=X.mapSize,n.spotShadow[I]=st,n.spotShadowMap[I]=L,_++}I++}else if(O.isRectAreaLight){let $=t.get(O);$.color.copy(U).multiplyScalar(Y),$.halfWidth.set(O.width*.5,0,0),$.halfHeight.set(0,O.height*.5,0),n.rectArea[x]=$,x++}else if(O.isPointLight){let $=t.get(O);if($.color.copy(O.color).multiplyScalar(O.intensity),$.distance=O.distance,$.decay=O.decay,O.castShadow){let X=O.shadow,st=e.get(O);st.shadowIntensity=X.intensity,st.shadowBias=X.bias,st.shadowNormalBias=X.normalBias,st.shadowRadius=X.radius,st.shadowMapSize=X.mapSize,st.shadowCameraNear=X.camera.near,st.shadowCameraFar=X.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=O.shadow.matrix,B++}n.point[g]=$,g++}else if(O.isHemisphereLight){let $=t.get(O);$.skyColor.copy(O.color).multiplyScalar(Y),$.groundColor.copy(O.groundColor).multiplyScalar(Y),n.hemi[y]=$,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=u;let T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==g||T.spotLength!==I||T.rectAreaLength!==x||T.hemiLength!==y||T.numSunShadows!==d||T.numDirectionalShadows!==M||T.numPointShadows!==B||T.numSpotShadows!==_||T.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=I,n.rectArea.length=x,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-w,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=w,T.sunLength=f,T.directionalLength=p,T.pointLength=g,T.spotLength=I,T.rectAreaLength=x,T.hemiLength=y,T.numSunShadows=d,T.numDirectionalShadows=M,T.numPointShadows=B,T.numSpotShadows=_,T.numSpotMaps=v,n.version=EI++)}function c(l,A){let h=0,u=0,f=0,d=0,m=0,p=0,g=A.matrixWorldInverse;for(let I=0,x=l.length;I<x;I++){let y=l[I];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function $u(i){let t=new yI(i),e=[],n=[],s=[];function r(h){A.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function BI(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $u(i),t.set(s,[o])):r>=a.length?(o=new $u(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var MI=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vI=`uniform sampler2D shadow_pass;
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
}`,bI=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],SI=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],tf=new ue,Xa=new q,BA=new q;function wI(i,t,e){let n=new ys,s=new re,r=new re,a=new Re,o=new is,c=new cc,l={},A=e.maxTextureSize,h={[Ss]:ki,[ki]:Ss,[Ne]:Ne},u=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:MI,fragmentShader:vI}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new di;d.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Me(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let g=this.type;this.render=function(B,_,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||B.length===0)return;this.type===jh&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(er),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=g!==this.type;O&&_.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(Y=>Y.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,Y=B.length;U<Y;U++){let it=B[U],L=it.shadow;if(L===void 0){ie("WebGLShadowMap:",it,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let $=L.getFrameExtents();s.multiply($),r.copy(L.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/$.x),s.x=r.x*$.x,L.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/$.y),s.y=r.y*$.y,L.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=X,L.map===null||O===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Yr){if(it.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new $i(s.x,s.y,{format:Wi,type:ri,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),L.map.texture.name=it.name+".shadowMap",L.map.depthTexture=new es(s.x,s.y,gi),L.map.depthTexture.name=it.name+".shadowMapDepth",L.map.depthTexture.format=Fn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Oe,L.map.depthTexture.magFilter=Oe}else it.isPointLight?(L.map=new ja(s.x),L.map.depthTexture=new Qa(s.x,Mn)):(L.map=new $i(s.x,s.y),L.map.depthTexture=new es(s.x,s.y,Mn)),L.map.depthTexture.name=it.name+".shadowMap",L.map.depthTexture.format=Fn,this.type===tr?(L.map.depthTexture.compareFunction=X?dA:fA,L.map.depthTexture.minFilter=Fe,L.map.depthTexture.magFilter=Fe):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Oe,L.map.depthTexture.magFilter=Oe);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let st=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();it.isPointLight!==!0&&L.updateMatrices(it,v);let ht=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:v.layers;for(let ft=0;ft<st;ft++){let Nt=L.getCamera(ft);if(it.isPointLight){let V=L.camera,xt=L.matrix,Ft=it.distance||V.far;Ft!==V.far&&(V.far=Ft,V.updateProjectionMatrix()),Xa.setFromMatrixPosition(it.matrixWorld),V.position.copy(Xa),BA.copy(V.position),BA.add(bI[ft]),V.up.copy(SI[ft]),V.lookAt(BA),V.updateMatrixWorld(),xt.makeTranslation(-Xa.x,-Xa.y,-Xa.z),tf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(tf,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,ft),i.clear();else{ft===0&&(i.setRenderTarget(L.map),i.clear());let V=L.getViewport(ft);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(a)}n=L.getFrustum(ft),y(_,v,Nt,it,ht,this.type)}L.isPointLightShadow!==!0&&this.type===Yr&&I(L,v),L.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(w,T,N)};function I(B,_){let v=t.update(m);u.defines.VSM_SAMPLES!==B.blurSamples&&(u.defines.VSM_SAMPLES=B.blurSamples,f.defines.VSM_SAMPLES=B.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),B.mapPass===null?B.mapPass=new $i(s.x,s.y,{format:Wi,type:ri}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),u.uniforms.shadow_pass.value=B.map.depthTexture,u.uniforms.resolution.value.set(B.map.width,B.map.height),u.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(_,null,v,u,m,null),f.uniforms.shadow_pass.value=B.mapPass.texture,f.uniforms.resolution.value.set(B.map.width,B.map.height),f.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(_,null,v,f,m,null)}function x(B,_,v,w){let T=null,N=v.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(N!==void 0)T=N;else if(T=v.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=T.uuid,O=_.uuid,U=l[z];U===void 0&&(U={},l[z]=U);let Y=U[O];Y===void 0&&(Y=T.clone(),U[O]=Y,_.addEventListener("dispose",M)),T=Y}if(T.visible=_.visible,T.wireframe=_.wireframe,w===Yr?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let z=i.properties.get(T);z.light=v}return T}function y(B,_,v,w,T,N){if(B.visible===!1)return;if(B.layers.test(T)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&N===Yr)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,B.matrixWorld);let U=t.update(B),Y=B.material;if(Array.isArray(Y)){let it=U.groups;for(let L=0,$=it.length;L<$;L++){let X=it[L],st=Y[X.materialIndex];if(st&&st.visible){let ht=x(B,st,w,N);B.onBeforeShadow(i,B,_,v,U,ht,X),i.renderBufferDirect(v,null,U,ht,B,X),B.onAfterShadow(i,B,_,v,U,ht,X)}}}else if(Y.visible){let it=x(B,Y,w,N);B.onBeforeShadow(i,B,_,v,U,it,null),i.renderBufferDirect(v,null,U,it,B,null),B.onAfterShadow(i,B,_,v,U,it,null)}}let O=B.children;for(let U=0,Y=O.length;U<Y;U++)y(O[U],_,v,w,T,N)}function M(B){B.target.removeEventListener("dispose",M);for(let v in l){let w=l[v],T=B.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function TI(i,t){function e(){let H=!1,ot=new Re,gt=null,Et=new Re(0,0,0,0);return{setMask:function(Tt){gt!==Tt&&!H&&(i.colorMask(Tt,Tt,Tt,Tt),gt=Tt)},setLocked:function(Tt){H=Tt},setClear:function(Tt,Lt,Xt,P,rt){rt===!0&&(Tt*=P,Lt*=P,Xt*=P),ot.set(Tt,Lt,Xt,P),Et.equals(ot)===!1&&(i.clearColor(Tt,Lt,Xt,P),Et.copy(ot))},reset:function(){H=!1,gt=null,Et.set(-1,0,0,0)}}}function n(){let H=!1,ot=!1,gt=null,Et=null,Tt=null;return{setReversed:function(Lt){if(ot!==Lt){let Xt=t.get("EXT_clip_control");Lt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ot=Lt;let P=Tt;Tt=null,this.setClear(P)}},getReversed:function(){return ot},setTest:function(Lt){Lt?St(i.DEPTH_TEST):Kt(i.DEPTH_TEST)},setMask:function(Lt){gt!==Lt&&!H&&(i.depthMask(Lt),gt=Lt)},setFunc:function(Lt){if(ot&&(Lt=wu[Lt]),Et!==Lt){switch(Lt){case Ko:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Jo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case Zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Lt}},setLocked:function(Lt){H=Lt},setClear:function(Lt){Tt!==Lt&&(Tt=Lt,ot&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){H=!1,gt=null,Et=null,Tt=null,ot=!1}}}function s(){let H=!1,ot=null,gt=null,Et=null,Tt=null,Lt=null,Xt=null,P=null,rt=null;return{setTest:function(k){H||(k?St(i.STENCIL_TEST):Kt(i.STENCIL_TEST))},setMask:function(k){ot!==k&&!H&&(i.stencilMask(k),ot=k)},setFunc:function(k,nt,j){(gt!==k||Et!==nt||Tt!==j)&&(i.stencilFunc(k,nt,j),gt=k,Et=nt,Tt=j)},setOp:function(k,nt,j){(Lt!==k||Xt!==nt||P!==j)&&(i.stencilOp(k,nt,j),Lt=k,Xt=nt,P=j)},setLocked:function(k){H=k},setClear:function(k){rt!==k&&(i.clearStencil(k),rt=k)},reset:function(){H=!1,ot=null,gt=null,Et=null,Tt=null,Lt=null,Xt=null,P=null,rt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,B=null,_=null,v=new yt(0,0,0),w=0,T=!1,N=null,z=null,O=null,U=null,Y=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),L=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),L=$>=2);let st=null,ht={},ft=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),V=new Re().fromArray(ft),xt=new Re().fromArray(Nt);function Ft(H,ot,gt,Et){let Tt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(H,Lt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<gt;Xt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(ot+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Lt}let Ht={};Ht[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Ht[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ht[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(Fr),De(!1),je(jl),St(i.CULL_FACE),qt(er);function St(H){A[H]!==!0&&(i.enable(H),A[H]=!0)}function Kt(H){A[H]!==!1&&(i.disable(H),A[H]=!1)}function me(H,ot){return H===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ot&&u[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),u[i.DRAW_FRAMEBUFFER]=ot,u[i.READ_FRAMEBUFFER]=ot,!0):u[H]===ot?!1:(i.bindFramebuffer(H,ot),u[H]=ot,!0)}function zt(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),u[H]||null}function fe(H,ot){let gt=d,Et=!1;if(H){gt=f.get(ot),gt===void 0&&(gt=[],f.set(ot,gt));let Tt=H.textures;if(gt.length!==Tt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Xt=Tt.length;Lt<Xt;Lt++)gt[Lt]=i.COLOR_ATTACHMENT0+Lt;gt.length=Tt.length,Et=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(gt)}function ve(H){return m!==H?(i.useProgram(H),m=H,!0):!1}let Wt={[sn]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[tu]:i.FUNC_REVERSE_SUBTRACT};Wt[eu]=i.MIN,Wt[iu]=i.MAX;let Ie={[Rs]:i.ZERO,[Un]:i.ONE,[nu]:i.SRC_COLOR,[eA]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[ou]:i.DST_COLOR,[ru]:i.DST_ALPHA,[su]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[cu]:i.ONE_MINUS_DST_COLOR,[au]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[fu]:i.ONE_MINUS_CONSTANT_ALPHA};function qt(H,ot,gt,Et,Tt,Lt,Xt,P,rt,k){if(H===er){p===!0&&(Kt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),H!==Ts){if(H!==g||k!==T){if((I!==sn||M!==sn)&&(i.blendEquation(i.FUNC_ADD),I=sn,M=sn),k)switch(H){case ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tA:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",H);break}else switch(H){case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tA:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",H);break}x=null,y=null,B=null,_=null,v.set(0,0,0),w=0,g=H,T=k}return}Tt=Tt||ot,Lt=Lt||gt,Xt=Xt||Et,(ot!==I||Tt!==M)&&(i.blendEquationSeparate(Wt[ot],Wt[Tt]),I=ot,M=Tt),(gt!==x||Et!==y||Lt!==B||Xt!==_)&&(i.blendFuncSeparate(Ie[gt],Ie[Et],Ie[Lt],Ie[Xt]),x=gt,y=Et,B=Lt,_=Xt),(P.equals(v)===!1||rt!==w)&&(i.blendColor(P.r,P.g,P.b,rt),v.copy(P),w=rt),g=H,T=!1}function oi(H,ot){H.side===Ne?Kt(i.CULL_FACE):St(i.CULL_FACE);let gt=H.side===ki;ot&&(gt=!gt),De(gt),H.blending===ws&&H.transparent===!1?qt(er):qt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Et=H.stencilWrite;o.setTest(Et),Et&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),_i(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(H){N!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),N=H)}function je(H){H!==Xh?(St(i.CULL_FACE),H!==z&&(H===jl?i.cullFace(i.BACK):H===Zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Kt(i.CULL_FACE),z=H}function $e(H){H!==O&&(L&&i.lineWidth(H),O=H)}function _i(H,ot,gt){H?(St(i.POLYGON_OFFSET_FILL),(U!==ot||Y!==gt)&&(U=ot,Y=gt,a.getReversed()&&(ot=-ot,gt=-gt),i.polygonOffset(ot,gt))):Kt(i.POLYGON_OFFSET_FILL)}function Ri(H){H?St(i.SCISSOR_TEST):Kt(i.SCISSOR_TEST)}function bi(H){H===void 0&&(H=i.TEXTURE0+it-1),st!==H&&(i.activeTexture(H),st=H)}function W(H,ot,gt){gt===void 0&&(st===null?gt=i.TEXTURE0+it-1:gt=st);let Et=ht[gt];Et===void 0&&(Et={type:void 0,texture:void 0},ht[gt]=Et),(Et.type!==H||Et.texture!==ot)&&(st!==gt&&(i.activeTexture(gt),st=gt),i.bindTexture(H,ot||Ht[H]),Et.type=H,Et.texture=ot)}function ii(){let H=ht[st];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function wt(){try{i.texSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function pt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function F(){try{i.texStorage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function S(){try{i.texStorage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function Z(){try{i.texImage2D(...arguments)}catch(H){ee("WebGLState:",H)}}function dt(){try{i.texImage3D(...arguments)}catch(H){ee("WebGLState:",H)}}function lt(H){return h[H]!==void 0?h[H]:i.getParameter(H)}function Bt(H,ot){h[H]!==ot&&(i.pixelStorei(H,ot),h[H]=ot)}function vt(H){V.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),V.copy(H))}function at(H){xt.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),xt.copy(H))}function At(H,ot){let gt=l.get(ot);gt===void 0&&(gt=new WeakMap,l.set(ot,gt));let Et=gt.get(H);Et===void 0&&(Et=i.getUniformBlockIndex(ot,H.name),i.uniformBlockBinding(ot,Et,Et),gt.set(H,Et))}function mt(H,ot,gt){let Tt=l.get(ot).get(H);c[Tt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,gt),c[Tt]=gt)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},h={},st=null,ht={},u={},c={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,B=null,_=null,v=new yt(0,0,0),w=0,T=!1,N=null,z=null,O=null,U=null,Y=null,V.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Kt,bindFramebuffer:me,getBoundFramebuffer:zt,drawBuffers:fe,useProgram:ve,setBlending:qt,setMaterial:oi,setFlipSided:De,setCullFace:je,setLineWidth:$e,setPolygonOffset:_i,setScissorTest:Ri,activeTexture:bi,bindTexture:W,unbindTexture:ii,compressedTexImage2D:be,compressedTexImage3D:pe,texImage2D:Z,texImage3D:dt,pixelStorei:Bt,getParameter:lt,updateUBOMapping:At,uniformBlockBinding:mt,texStorage2D:F,texStorage3D:S,texSubImage2D:wt,texSubImage3D:Ke,compressedTexSubImage2D:pt,compressedTexSubImage3D:Zt,scissor:vt,viewport:at,reset:kt}}function RI(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,A=new WeakMap,h=new Set,u,f=new WeakMap,d=new Set,m=new FinalizationRegistry(F=>d.delete(F)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,S){return p?new OffscreenCanvas(F,S):va("canvas")}function I(F,S,Z){let dt=1,lt=Zt(F);if((lt.width>Z||lt.height>Z)&&(dt=Z/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Bt=Math.floor(dt*lt.width),vt=Math.floor(dt*lt.height);u===void 0&&(u=g(Bt,vt));let at=S?g(Bt,vt):u;return at.width=Bt,at.height=vt,at.getContext("2d").drawImage(F,0,0,Bt,vt),ie("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Bt+"x"+vt+")."),at}else return"data"in F&&ie("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),F;return F}function x(F){return F.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function y(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(F,S,Z,dt,lt,Bt=!1){if(F!==null){if(i[F]!==void 0)return i[F];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let vt;dt&&(vt=t.get("EXT_texture_norm16"),vt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(Z===i.FLOAT&&(at=i.R32F),Z===i.HALF_FLOAT&&(at=i.R16F),Z===i.UNSIGNED_BYTE&&(at=i.R8),Z===i.UNSIGNED_SHORT&&vt&&(at=vt.R16_EXT),Z===i.SHORT&&vt&&(at=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.R8UI),Z===i.UNSIGNED_SHORT&&(at=i.R16UI),Z===i.UNSIGNED_INT&&(at=i.R32UI),Z===i.BYTE&&(at=i.R8I),Z===i.SHORT&&(at=i.R16I),Z===i.INT&&(at=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(at=i.RG32F),Z===i.HALF_FLOAT&&(at=i.RG16F),Z===i.UNSIGNED_BYTE&&(at=i.RG8),Z===i.UNSIGNED_SHORT&&vt&&(at=vt.RG16_EXT),Z===i.SHORT&&vt&&(at=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RG8UI),Z===i.UNSIGNED_SHORT&&(at=i.RG16UI),Z===i.UNSIGNED_INT&&(at=i.RG32UI),Z===i.BYTE&&(at=i.RG8I),Z===i.SHORT&&(at=i.RG16I),Z===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGB16UI),Z===i.UNSIGNED_INT&&(at=i.RGB32UI),Z===i.BYTE&&(at=i.RGB8I),Z===i.SHORT&&(at=i.RGB16I),Z===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),Z===i.UNSIGNED_INT&&(at=i.RGBA32UI),Z===i.BYTE&&(at=i.RGBA8I),Z===i.SHORT&&(at=i.RGBA16I),Z===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(Z===i.UNSIGNED_SHORT&&vt&&(at=vt.RGB16_EXT),Z===i.SHORT&&vt&&(at=vt.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let At=Bt?Lr:ge.getTransfer(lt);Z===i.FLOAT&&(at=i.RGBA32F),Z===i.HALF_FLOAT&&(at=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(at=At===Te?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&vt&&(at=vt.RGBA16_EXT),Z===i.SHORT&&vt&&(at=vt.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(F,S){let Z;return F?S===null||S===Mn||S===ir?Z=i.DEPTH24_STENCIL8:S===gi?Z=i.DEPTH32F_STENCIL8:S===ss&&(Z=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mn||S===ir?Z=i.DEPTH_COMPONENT24:S===gi?Z=i.DEPTH_COMPONENT32F:S===ss&&(Z=i.DEPTH_COMPONENT16),Z}function v(F,S){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==Oe&&F.minFilter!==Fe?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function w(F){let S=new WeakRef(F);n.get(F).__ref=S,d.add(S),m.register(F,S,S)}function T(F){let S=n.get(F).__ref;S!==void 0&&(d.delete(S),m.unregister(S))}function N(F){O(F.target)}function z(F){U(F.target)}function O(F){F.removeEventListener("dispose",N),T(F),it(F),F.isVideoTexture&&A.delete(F),F.isHTMLTexture&&h.delete(F)}function U(F){F.removeEventListener("dispose",z),T(F),$(F)}function Y(){for(let F of d){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):O(S))}d.clear(),h.clear()}function it(F){let S=n.get(F);if(S.__webglInit===void 0)return;let Z=F.source,dt=f.get(Z);if(dt){let lt=dt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&L(F),Object.keys(dt).length===0&&f.delete(Z)}n.remove(F)}function L(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let Z=F.source,dt=f.get(Z);delete dt[S.__cacheKey],a.memory.textures--}function $(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Z=F.depthTexture;if(Z&&Z.renderTarget===F&&O(Z),F.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let Bt=0;Bt<S.__webglFramebuffer[lt].length;Bt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][Bt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=F.textures;for(let lt=0,Bt=dt.length;lt<Bt;lt++){let vt=n.get(dt[lt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(F)}let X=0;function st(){X=0}function ht(){return X}function ft(F){X=F}function Nt(){let F=X;return F>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,F}function V(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function xt(F,S){let Z=n.get(F);if(F.isVideoTexture&&Ke(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&Z.__version!==F.version){let dt=F.image;if(dt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{qt(Z,F,S);return}}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function Ft(F,S){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){qt(Z,F,S);return}else F.isExternalTexture&&(Z.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function Ht(F,S){let Z=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&Z.__version!==F.version){qt(Z,F,S);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function St(F,S){let Z=n.get(F);if(F.version>0&&Z.__version!==F.version){oi(Z,F,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let Kt={[ji]:i.REPEAT,[En]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},me={[Oe]:i.NEAREST,[Wr]:i.NEAREST_MIPMAP_NEAREST,[lA]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[gu]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},zt={[_u]:i.NEVER,[pA]:i.ALWAYS,[Eu]:i.LESS,[fA]:i.LEQUAL,[xu]:i.EQUAL,[dA]:i.GEQUAL,[yu]:i.GREATER,[Bu]:i.NOTEQUAL};function fe(F,S){let Z=S.magFilter,dt=S.minFilter;if(S.type===gi&&S.format!==Fn&&S.format!==On&&t.has("OES_texture_float_linear")===!1&&((Z!==Oe||dt!==Oe&&dt!==Wr)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Oe,dt=dt!==Oe&&dt!==Fe&&S.mipmaps.length>0?Wr:Oe),i.texParameteri(F,i.TEXTURE_WRAP_S,Kt[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Kt[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Kt[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,me[Z]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,me[dt]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Oe||S.minFilter!==lA&&S.minFilter!==ni||S.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ve(F,S){let Z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",N),w(S));let dt=S.source,lt=f.get(dt);lt===void 0&&(lt={},f.set(dt,lt));let Bt=V(S);if(Bt!==F.__cacheKey){lt[Bt]===void 0&&(lt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),lt[Bt].usedTimes++;let vt=lt[F.__cacheKey];vt!==void 0&&(lt[F.__cacheKey].usedTimes--,vt.usedTimes===0&&L(S)),F.__cacheKey=Bt,F.__webglTexture=lt[Bt].texture}return Z}function Wt(F,S,Z){return Math.floor(Math.floor(F/Z)/S)}function Ie(F,S,Z,dt){let Bt=F.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,Z,dt,S.data);else{Bt.sort((kt,H)=>kt.start-H.start);let vt=0;for(let kt=1;kt<Bt.length;kt++){let H=Bt[vt],ot=Bt[kt],gt=H.start+H.count,Et=Wt(ot.start,S.width,4),Tt=Wt(H.start,S.width,4);ot.start<=gt+1&&Et===Tt&&Wt(ot.start+ot.count-1,S.width,4)===Et?H.count=Math.max(H.count,ot.start+ot.count-H.start):(++vt,Bt[vt]=ot)}Bt.length=vt+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let kt=0,H=Bt.length;kt<H;kt++){let ot=Bt[kt],gt=Math.floor(ot.start/4),Et=Math.ceil(ot.count/4),Tt=gt%S.width,Lt=Math.floor(gt/S.width),Xt=Et,P=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Lt,Xt,P,Z,dt,S.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function qt(F,S,Z){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=ve(F,S),Bt=S.source;e.bindTexture(dt,F.__webglTexture,i.TEXTURE0+Z);let vt=n.get(Bt);if(Bt.version!==vt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let P=ge.getPrimaries(ge.workingColorSpace),rt=S.colorSpace===Bi?null:ge.getPrimaries(S.colorSpace),k=S.colorSpace===Bi||P===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let At=I(S.image,!1,s.maxTextureSize);At=pt(S,At);let mt=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),H=B(S.internalFormat,mt,kt,S.normalized,S.colorSpace,S.isVideoTexture);fe(dt,S);let ot,gt=S.mipmaps,Et=S.isVideoTexture!==!0,Tt=vt.__version===void 0||lt===!0,Lt=Bt.dataReady,Xt=v(S,At);if(S.isDepthTexture)H=_(S.format===On,S.type),Tt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,H,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,H,At.width,At.height,0,mt,kt,null));else if(S.isDataTexture)if(gt.length>0){Et&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,H,gt[0].width,gt[0].height);for(let P=0,rt=gt.length;P<rt;P++)ot=gt[P],Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,ot.width,ot.height,mt,kt,ot.data):e.texImage2D(i.TEXTURE_2D,P,H,ot.width,ot.height,0,mt,kt,ot.data);S.generateMipmaps=!1}else Et?(Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,H,At.width,At.height),Lt&&Ie(S,At,mt,kt)):e.texImage2D(i.TEXTURE_2D,0,H,At.width,At.height,0,mt,kt,At.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Et&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,H,gt[0].width,gt[0].height,At.depth);for(let P=0,rt=gt.length;P<rt;P++)if(ot=gt[P],S.format!==Ge)if(mt!==null)if(Et){if(Lt)if(S.layerUpdates.size>0){let k=xA(ot.width,ot.height,S.format,S.type);for(let nt of S.layerUpdates){let j=ot.data.subarray(nt*k/ot.data.BYTES_PER_ELEMENT,(nt+1)*k/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,nt,ot.width,ot.height,1,mt,j)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,ot.width,ot.height,At.depth,mt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,H,ot.width,ot.height,At.depth,0,ot.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,ot.width,ot.height,At.depth,mt,kt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,P,H,ot.width,ot.height,At.depth,0,mt,kt,ot.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Et&&Tt&&e.texStorage2D(i.TEXTURE_2D,Xt,H,gt[0].width,gt[0].height);for(let P=0,rt=gt.length;P<rt;P++)ot=gt[P],S.format!==Ge?mt!==null?Et?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,ot.width,ot.height,mt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,P,H,ot.width,ot.height,0,ot.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,ot.width,ot.height,mt,kt,ot.data):e.texImage2D(i.TEXTURE_2D,P,H,ot.width,ot.height,0,mt,kt,ot.data)}else if(S.isDataArrayTexture)if(Et){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,H,At.width,At.height,At.depth),Lt)if(S.layerUpdates.size>0){let P=xA(At.width,At.height,S.format,S.type);for(let rt of S.layerUpdates){let k=At.data.subarray(rt*P/At.data.BYTES_PER_ELEMENT,(rt+1)*P/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,At.width,At.height,1,mt,kt,k)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,mt,kt,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,At.width,At.height,At.depth,0,mt,kt,At.data);else if(S.isData3DTexture)Et?(Tt&&e.texStorage3D(i.TEXTURE_3D,Xt,H,At.width,At.height,At.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,mt,kt,At.data)):e.texImage3D(i.TEXTURE_3D,0,H,At.width,At.height,At.depth,0,mt,kt,At.data);else if(S.isFramebufferTexture){if(Tt)if(Et)e.texStorage2D(i.TEXTURE_2D,Xt,H,At.width,At.height);else{let P=At.width,rt=At.height;for(let k=0;k<Xt;k++)e.texImage2D(i.TEXTURE_2D,k,H,P,rt,0,mt,kt,null),P>>=1,rt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let P=i.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),At.hasAttribute("drawable")||At.setAttribute("drawable",""),At.parentNode!==P){P.appendChild(At),h.add(S),P.onpaint=j=>{let It=j.changedElements;for(let Ut of h)It.includes(Ut.image)&&(Ut.needsUpdate=!0)},P.requestPaint();return}let rt;try{rt=P.getElementImageDefaultSize(At)}catch(j){if(j.name!=="InvalidStateError")throw j;P.requestPaint();return}let k=Math.ceil(rt.width),nt=Math.ceil(rt.height);if(k===0||nt===0)return;(Tt||F.__width!==k||F.__height!==nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,k,nt,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=k,F.__height=nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,At,{width:k,height:nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Et&&Tt){let P=Zt(gt[0]);e.texStorage2D(i.TEXTURE_2D,Xt,H,P.width,P.height)}for(let P=0,rt=gt.length;P<rt;P++)ot=gt[P],Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,P,0,0,mt,kt,ot):e.texImage2D(i.TEXTURE_2D,P,H,mt,kt,ot);S.generateMipmaps=!1}else if(Et){if(Tt){let P=Zt(At);e.texStorage2D(i.TEXTURE_2D,Xt,H,P.width,P.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,kt,At)}else e.texImage2D(i.TEXTURE_2D,0,H,mt,kt,At);x(S)&&S.mipmapsAutoUpdate===!0&&y(dt),vt.__version=Bt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function oi(F,S,Z){if(S.image.length!==6)return;let dt=ve(F,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+Z);let Bt=n.get(lt);if(lt.version!==Bt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Z);let vt=ge.getPrimaries(ge.workingColorSpace),at=S.colorSpace===Bi?null:ge.getPrimaries(S.colorSpace),At=S.colorSpace===Bi||vt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let mt=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,H=[];for(let nt=0;nt<6;nt++)!mt&&!kt?H[nt]=I(S.image[nt],!0,s.maxCubemapSize):H[nt]=kt?S.image[nt].image:S.image[nt],H[nt]=pt(S,H[nt]);let ot=H[0],gt=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),Tt=B(S.internalFormat,gt,Et,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,Xt=Bt.__version===void 0||dt===!0,P=lt.dataReady,rt=v(S,ot);fe(i.TEXTURE_CUBE_MAP,S);let k;if(S.isDepthTexture){if(Tt=_(S.format===On,S.type),Xt)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,ot.width,ot.height);else for(let nt=0;nt<6;nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Tt,ot.width,ot.height,0,gt,Et,null)}else if(mt){Lt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Tt,ot.width,ot.height);for(let nt=0;nt<6;nt++){k=H[nt].mipmaps;for(let j=0;j<k.length;j++){let It=k[j];S.format!==Ge?gt!==null?Lt?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j,0,0,It.width,It.height,gt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j,Tt,It.width,It.height,0,It.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j,0,0,It.width,It.height,gt,Et,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j,Tt,It.width,It.height,0,gt,Et,It.data)}}}else{if(k=S.mipmaps,Lt&&Xt){k.length>0&&rt++;let nt=Zt(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Tt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(kt){Lt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,H[nt].width,H[nt].height,gt,Et,H[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Tt,H[nt].width,H[nt].height,0,gt,Et,H[nt].data);for(let j=0;j<k.length;j++){let Ut=k[j].image[nt].image;Lt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j+1,0,0,Ut.width,Ut.height,gt,Et,Ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j+1,Tt,Ut.width,Ut.height,0,gt,Et,Ut.data)}}else{Lt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,gt,Et,H[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Tt,gt,Et,H[nt]);for(let j=0;j<k.length;j++){let It=k[j];Lt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j+1,0,0,gt,Et,It.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,j+1,Tt,gt,Et,It.image[nt])}}}x(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Bt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function De(F,S,Z,dt,lt,Bt){let vt=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),At=B(Z.internalFormat,vt,at,Z.normalized,Z.colorSpace),mt=n.get(S),kt=n.get(Z);if(kt.__renderTarget=S,!mt.__hasExternalTextures){let H=Math.max(1,S.width>>Bt),ot=Math.max(1,S.height>>Bt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,Bt,At,H,ot,S.depth,0,vt,at,null):e.texImage2D(lt,Bt,At,H,ot,0,vt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,kt.__webglTexture,0,pe(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,kt.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(F,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let dt=S.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,Bt=_(S.stencilBuffer,lt),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),Bt,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),Bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,F)}else{let dt=S.textures;for(let lt=0;lt<dt.length;lt++){let Bt=dt[lt],vt=r.convert(Bt.format,Bt.colorSpace),at=r.convert(Bt.type),At=B(Bt.internalFormat,vt,at,Bt.normalized,Bt.colorSpace);wt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(S),At,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(S),At,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,At,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $e(F,S,Z){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(S.depthTexture);lt.__renderTarget=S;let Bt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||Bt.width!==S.width||Bt.height!==S.height)&&(Bt.width=S.width,Bt.height=S.height,S.depthTexture.needsUpdate=!0),dt?St(S.depthTexture,0):xt(S.depthTexture,0);let vt=lt.__webglTexture,at=pe(S),At=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,mt=S.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Fn)wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,At,vt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,mt,At,vt,0);else if(S.depthTexture.format===On)wt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,At,vt,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,mt,At,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(F){let S=n.get(F),Z=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let dt=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=dt}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(Z)for(let dt=0;dt<6;dt++)$e(S.__webglFramebuffer[dt],F,dt);else F.texture.mipmaps.length>0?$e(S.__webglFramebuffer[0],F,0):$e(S.__webglFramebuffer,F,0);else if(Z){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),je(S.__webglDepthbuffer[dt],F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Bt)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),je(S.__webglDepthbuffer,F,!1);else{let lt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ri(F,S,Z){let dt=n.get(F);S!==void 0&&De(dt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&_i(F)}function bi(F){let S=F.texture,Z=n.get(F),dt=n.get(S);F.addEventListener("dispose",z),w(F);let lt=F.textures,Bt=F.isWebGLCubeRenderTarget===!0,vt=lt.length>1;if(vt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),Bt){Z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){Z.__webglFramebuffer[at]=[];for(let At=0;At<S.mipmaps.length;At++)Z.__webglFramebuffer[at][At]=i.createFramebuffer()}else Z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)Z.__webglFramebuffer[at]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let at=0,At=lt.length;at<At;at++){let mt=n.get(lt[at]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&wt(F)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let at=0;at<lt.length;at++){let At=lt[at];Z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[at]);let mt=r.convert(At.format,At.colorSpace),kt=r.convert(At.type),H=B(At.internalFormat,mt,kt,At.normalized,At.colorSpace,F.isXRRenderTarget===!0),ot=pe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,H,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),je(Z.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),fe(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)De(Z.__webglFramebuffer[at][At],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,At);else De(Z.__webglFramebuffer[at],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);x(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let at=0,At=lt.length;at<At;at++){let mt=lt[at],kt=n.get(mt),H=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(H=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,kt.__webglTexture),fe(H,mt),De(Z.__webglFramebuffer,F,mt,i.COLOR_ATTACHMENT0+at,H,0),x(mt)&&y(H)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(at=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,dt.__webglTexture),fe(at,S),S.mipmaps.length>0)for(let At=0;At<S.mipmaps.length;At++)De(Z.__webglFramebuffer[At],F,S,i.COLOR_ATTACHMENT0,at,At);else De(Z.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,at,0);x(S)?y(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&_i(F)}function W(F){let S=F.textures;for(let Z=0,dt=S.length;Z<dt;Z++){let lt=S[Z];if(x(lt)&&lt.mipmapsAutoUpdate===!0){let Bt=M(F),vt=n.get(lt).__webglTexture;e.bindTexture(Bt,vt),y(Bt),e.unbindTexture()}}}let ii=[];function be(F){if(F.samples>0){if(wt(F)===!1){let S=F.textures,Z=F.width,dt=F.height,lt=i.COLOR_BUFFER_BIT,Bt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(F),at=S.length>1;if(at)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let kt=n.get(S[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,lt,i.NEAREST),c===!0&&(ii.length=0,ii.push(i.COLOR_ATTACHMENT0+mt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ii.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ii))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[mt]);let kt=n.get(S[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&c){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function pe(F){return Math.min(s.maxSamples,F.samples)}function wt(F){let S=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ke(F){let S=a.render.frame;A.get(F)!==S&&(A.set(F,S),F.update())}function pt(F,S){let Z=F.colorSpace,dt=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Z!==Ws&&Z!==Bi&&(ge.getTransfer(Z)===Te?(dt!==Ge||lt!==se)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Z)),S}function Zt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=Nt,this.resetTextureUnits=st,this.getTextureUnits=ht,this.setTextureUnits=ft,this.setTexture2D=xt,this.setTexture2DArray=Ft,this.setTexture3D=Ht,this.setTextureCube=St,this.rebindTextures=Ri,this.setupRenderTarget=bi,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=De,this.useMultisampledRTT=wt,this.dispose=Y}function DI(i,t){function e(n,s=Bi){let r,a=ge.getTransfer(s);if(n===se)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jr)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===AA)return i.BYTE;if(n===hA)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===gi)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===uA)return i.ALPHA;if(n===nr)return i.RGB;if(n===Ge)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===un)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Qs||n===rs||n===Ya||n===as)if(a===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===as)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xr||n===vc||n===Fs||n===sr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zr||n===rr||n===ar||n===jr||n===$r||n===or||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zr||n===rr)return a===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ar)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jr)return r.COMPRESSED_R11_EAC;if(n===$r)return r.COMPRESSED_SIGNED_R11_EAC;if(n===or)return r.COMPRESSED_RG11_EAC;if(n===ta)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===os||n===bc||n===Sc||n===wc||n===Ls||n===Tc||n===Rc||n===Dc||n===Qc||n===Fc||n===Lc||n===Nc||n===Uc||n===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===os)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ls)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===kc||n===ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ns)return a===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ia||n===na||n===cr||n===sa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var QI=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FI=`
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

}`,DA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Li({vertexShader:QI,fragmentShader:FI,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},QA=class extends Ln{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,d=null,m=typeof XRWebGLBinding<"u",p=new DA,g={},I=e.getContextAttributes(),x=null,y=null,M=[],B=[],_=new re,v=null,w=null,T=new xi;T.viewport=new Re;let N=new xi;N.viewport=new Re;let z=[T,N],O=new Ic,U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let xt=M[V];return xt===void 0&&(xt=new Or,M[V]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(V){let xt=M[V];return xt===void 0&&(xt=new Or,M[V]=xt),xt.getGripSpace()},this.getHand=function(V){let xt=M[V];return xt===void 0&&(xt=new Or,M[V]=xt),xt.getHandSpace()};function it(V){let xt=B.indexOf(V.inputSource);if(xt===-1)return;let Ft=M[xt];Ft!==void 0&&(Ft.update(V.inputSource,V.frame,l||a),Ft.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",$);for(let V=0;V<M.length;V++){let xt=B[V];xt!==null&&(B[V]=null,M[V].disconnect(xt))}U=null,Y=null,p.reset();for(let V in g)delete g[V];if(t.setRenderTarget(x),f=null,u=null,h=null,s=null,y=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),w!==null){let V=w.camera;V.fov=w.fov,V.zoom=w.zoom,V.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",L),s.addEventListener("inputsourceschange",$),I.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Ht=null,St=null;I.depth&&(St=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=I.stencil?On:Fn,Ht=I.stencil?ir:Mn);let Kt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Kt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new $i(u.textureWidth,u.textureHeight,{format:Ge,type:se,depthTexture:new es(u.textureWidth,u.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ft={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $i(f.framebufferWidth,f.framebufferHeight,{format:Ge,type:se,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(V){for(let xt=0;xt<V.removed.length;xt++){let Ft=V.removed[xt],Ht=B.indexOf(Ft);Ht>=0&&(B[Ht]=null,M[Ht].disconnect(Ft))}for(let xt=0;xt<V.added.length;xt++){let Ft=V.added[xt],Ht=B.indexOf(Ft);if(Ht===-1){for(let Kt=0;Kt<M.length;Kt++)if(Kt>=B.length){B.push(Ft),Ht=Kt;break}else if(B[Kt]===null){B[Kt]=Ft,Ht=Kt;break}if(Ht===-1)break}let St=M[Ht];St&&St.connect(Ft)}}function X(V,xt){xt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(xt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let xt=V.near,Ft=V.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(Ft=p.depthFar)),O.near=N.near=T.near=xt,O.far=N.far=T.far=Ft,(U!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),U=O.near,Y=O.far),O.layers.mask=V.layers.mask|6,T.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Ht=V.parent,St=O.cameras;X(O,Ht);for(let Kt=0;Kt<St.length;Kt++)X(St[Kt],Ht);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&V.isPerspectiveCamera&&(w={camera:V,fov:V.fov,zoom:V.zoom}),st(V,O,Ht)};function st(V,xt,Ft){Ft===null?V.matrix.copy(xt.matrixWorld):(V.matrix.copy(Ft.matrixWorld),V.matrix.invert(),V.matrix.multiply(xt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(xt.projectionMatrix),V.projectionMatrixInverse.copy(xt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=tc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(V){return g[V]};let ht=null;function ft(V,xt){if(A=xt.getViewerPose(l||a),d=xt,A!==null){let Ft=A.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ht=!1;Ft.length!==O.cameras.length&&(O.cameras.length=0,Ht=!0);for(let zt=0;zt<Ft.length;zt++){let fe=Ft[zt],ve=null;if(f!==null)ve=f.getViewport(fe);else{let Ie=h.getViewSubImage(u,fe);ve=Ie.viewport,zt===0&&(t.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(y))}let Wt=z[zt];Wt===void 0&&(Wt=new xi,Wt.layers.enable(zt),Wt.viewport=new Re,z[zt]=Wt),Wt.matrix.fromArray(fe.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(fe.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ve.x,ve.y,ve.width,ve.height),zt===0&&(O.matrix.copy(Wt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ht===!0&&O.cameras.push(Wt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let zt=h.getDepthInformation(Ft[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(St&&St.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let zt=0;zt<Ft.length;zt++){let fe=Ft[zt].camera;if(fe){let ve=g[fe];ve||(ve=new Fa,g[fe]=ve);let Wt=h.getCameraImage(fe);ve.sourceTexture=Wt}}}}for(let Ft=0;Ft<M.length;Ft++){let Ht=B[Ft],St=M[Ft];Ht!==null&&St!==void 0&&St.update(Ht,xt,l||a)}ht&&ht(V,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),d=null}let Nt=new ef;Nt.setAnimationLoop(ft),this.setAnimationLoop=function(V){ht=V},this.dispose=function(){}}},LI=new ue,uf=new jt;uf.set(-1,0,0,0,1,0,0,0,1);function NI(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,CA(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,I,x,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),A(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,I,x):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ki&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ki&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let I=t.get(g),x=I.envMap,y=I.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(LI.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(uf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,I,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*I,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,I){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ki&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let I=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function UI(i,t,e,n){let s={},r={};function a(I,x){let y=x.program;n.uniformBlockBinding(I,y,s[I.id])}function o(I,x){let y=s[I.id];y===void 0&&(d(I),y=c(I),s[I.id]=y,I.addEventListener("dispose",p));let M=x.program;n.updateUBOMapping(I,M);let B=t.render.frame;r[I.id]!==B&&(l(I),r[I.id]=B)}function c(I){let x=i.createBuffer(),y=I.__size,M=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(I){let x=s[I.id],y=I.uniforms,M=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let B=0,_=y.length;B<_;B++){let v=y[B];if(Array.isArray(v))for(let w=0,T=v.length;w<T;w++)A(v[w],B,w,M);else A(v,B,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(I,x,y,M){if(u(I,x,y,M)===!0){let B=I.__offset,_=I.value;if(Array.isArray(_)){let v=0;for(let w=0;w<_.length;w++){let T=_[w],N=m(T,!0);h(T,I.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}function h(I,x,y){typeof I=="number"||typeof I=="boolean"?x[y]=I:I.isMatrix3?(x[y]=I.elements[0],x[y+1]=I.elements[1],x[y+2]=I.elements[2],x[y+3]=0,x[y+4]=I.elements[3],x[y+5]=I.elements[4],x[y+6]=I.elements[5],x[y+7]=0,x[y+8]=I.elements[6],x[y+9]=I.elements[7],x[y+10]=I.elements[8],x[y+11]=0):ArrayBuffer.isView(I)?x.set(I.subarray(0,x.length-y),y):I.toArray(x,y)}function u(I,x,y,M){let B=I.value,_=x+"_"+y;if(Array.isArray(B)){M[_]===void 0&&(M[_]=[]);let v=M[_],w=!1;for(let T=0;T<B.length;T++)f(B[T],v,T)===!0&&(w=!0);return w}return f(B,M,_)}function f(I,x,y){if(x[y]===void 0)return typeof I=="number"||typeof I=="boolean"?x[y]=I:ArrayBuffer.isView(I)?x[y]=I.slice():x[y]=I.clone(),!0;{let M=x[y];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return x[y]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(M.equals(I)===!1)return M.copy(I),!0}}return!1}function d(I){let x=I.uniforms,y=0,M=16;for(let _=0,v=x.length;_<v;_++){let w=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,N=w.length;T<N;T++){let z=w[T],O=Array.isArray(z.value)?z.value:[z.value],U=Array.isArray(x[_])||Array.isArray(z.value),Y=y;for(let L=0,$=O.length;L<$;L++){let X=O[L],st=m(X,U),ht=y%M,ft=ht%st.boundary,Nt=ht+ft;y+=ft,Nt!==0&&M-Nt<st.storage&&(y+=M-Nt),L===0&&(Y=y),y+=st.storage}let it=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new it((y-Y)/Float32Array.BYTES_PER_ELEMENT),z.__offset=Y}}let B=y%M;return B>0&&(y+=M-B),I.__size=y,I.__cache={},this}function m(I,x){let y={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(y.boundary=4,y.storage=4):I.isVector2?(y.boundary=8,y.storage=8):I.isVector3||I.isColor?(y.boundary=16,y.storage=12):I.isVector4?(y.boundary=16,y.storage=16):I.isMatrix3?(y.boundary=16,y.storage=48):I.isMatrix4?(y.boundary=16,y.storage=64):I.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(y.boundary=16,y.storage=I.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",I),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(I){let x=I.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:a,update:o,dispose:g}}var PI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function kI(){return Gn===null&&(Gn=new Bn(PI,16,16,Wi,ri),Gn.name="DFG_LUT",Gn.minFilter=Fe,Gn.magFilter=Fe,Gn.wrapS=En,Gn.wrapT=En,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Yc=class{constructor(t={}){let{canvas:e=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=se}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=f,p=new Set([Mc,Bc,yc]),g=new Set([se,Mn,ss,ir,Ec,xc]),I=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,B=null,_=[],v=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,N=!1,z=null,O=null,U=null,Y=null;this._outputColorSpace=qe;let it=0,L=0,$=null,X=-1,st=null,ht=new Re,ft=new Re,Nt=null,V=new yt(0),xt=0,Ft=e.width,Ht=e.height,St=1,Kt=null,me=null,zt=new Re(0,0,Ft,Ht),fe=new Re(0,0,Ft,Ht),ve=!1,Wt=new ys,Ie=new rc,qt=!1,oi=!1,De=new ue,je=new q,$e=new Re,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ri=!1;function bi(){return $===null?St:1}let W=n;function ii(E,b){return e.getContext(E,b)}let be,pe,wt,Ke,pt,Zt,F,S,Z,dt,lt,Bt,vt,at,At,mt,kt,H,ot,gt,Et,Tt,Lt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",k,!1),e.addEventListener("webglcontextcreationerror",nt,!1),W===null){let b="webgl2";if(W=ii(b,E),W===null)throw ii(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ee("WebGLRenderer: "+E.message),E}function Xt(){be=new Xm(W),be.init(),Et=new DI(W,be),pe=new km(W,be,t,Et),wt=new TI(W,be),pe.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),O=W.createFramebuffer(),U=W.createFramebuffer(),Y=W.createFramebuffer(),Ke=new $m(W),pt=new gI,Zt=new RI(W,be,wt,pt,pe,Et,Ke),F=new Jm(T),S=new jp(W),Tt=new Um(W,S),Z=new Zm(W,S,Ke,Tt),dt=new e1(W,Z,S,Tt,Ke),H=new t1(W,pe,Zt),At=new Om(pt),lt=new pI(T,F,be,pe,Tt,At),Bt=new NI(T,pt),vt=new II,at=new BI(be),kt=new Nm(T,F,wt,dt,d,c),mt=new wI(T,dt,pe),Lt=new UI(W,Ke,pe,wt),ot=new Pm(W,be,Ke),gt=new jm(W,be,Ke),Ke.programs=lt.programs,T.capabilities=pe,T.extensions=be,T.properties=pt,T.renderLists=vt,T.shadowMap=mt,T.state=wt,T.info=Ke}m!==se&&(w=new n1(m,e.width,e.height,o,s,r));let P=new QA(T,W);this.xr=P,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let E=be.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=be.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(Ft,Ht,!1))},this.getSize=function(E){return E.set(Ft,Ht)},this.setSize=function(E,b,R=!0){if(P.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=E,Ht=b,e.width=Math.floor(E*St),e.height=Math.floor(b*St),R===!0&&(e.style.width=E+"px",e.style.height=b+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.getDrawingBufferSize=function(E){return E.set(Ft*St,Ht*St).floor()},this.setDrawingBufferSize=function(E,b,R){Ft=E,Ht=b,St=R,e.width=Math.floor(E*R),e.height=Math.floor(b*R),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.setEffects=function(E){if(m===se){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let b=0;b<E.length;b++)if(E[b].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ht)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,b,R,D){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,b,R,D),wt.viewport(ht.copy(zt).multiplyScalar(bi()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,b,R,D){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,b,R,D),wt.scissor(ft.copy(fe).multiplyScalar(bi()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){wt.setScissorTest(ve=E)},this.setOpaqueSort=function(E){Kt=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(E=!0,b=!0,R=!0){let D=0;if(E){let Q=!1;if($!==null){let J=$.texture.format;Q=p.has(J)}if(Q){let J=$.texture.type,tt=g.has(J),et=kt.getClearColor(),ct=kt.getClearAlpha(),bt=et.r,Qt=et.g,_t=et.b;tt?(I[0]=bt,I[1]=Qt,I[2]=_t,I[3]=ct,W.clearBufferuiv(W.COLOR,0,I)):(x[0]=bt,x[1]=Qt,x[2]=_t,x[3]=ct,W.clearBufferiv(W.COLOR,0,x))}else D|=W.COLOR_BUFFER_BIT}b&&(D|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),R&&(D|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D!==0&&W.clear(D)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),z=E},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",k,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),w!==null&&w.dispose(),kt.dispose(),vt.dispose(),at.dispose(),Zt.dispose(),pt.dispose(),F.dispose(),dt.dispose(),Z.dispose(),Tt.dispose(),Lt.dispose(),lt.dispose(),P.dispose(),P.removeEventListener("sessionstart",Ue),P.removeEventListener("sessionend",Ae),Je.stop()};function rt(E){E.preventDefault(),mA("WebGLRenderer: Context Lost."),N=!0}function k(){mA("WebGLRenderer: Context Restored."),N=!1;let E=Ke.autoReset,b=mt.enabled,R=mt.autoUpdate,D=mt.needsUpdate,Q=mt.type;Xt(),Ke.autoReset=E,mt.enabled=b,mt.autoUpdate=R,mt.needsUpdate=D,mt.type=Q}function nt(E){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let b=E.target;b.removeEventListener("dispose",j),It(b)}function It(E){Ut(E),pt.remove(E)}function Ut(E){let b=pt.get(E).programs;b!==void 0&&(b.forEach(function(R){lt.releaseProgram(R)}),(E.isShaderMaterial||E.isNodeMaterial)&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,b,R,D,Q,J){b===null&&(b=_i);let tt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,et=Vi(E,b,R,D,Q);wt.setMaterial(D,tt);let ct=R.index,bt=1;if(D.wireframe===!0){if(ct=Z.getWireframeAttribute(R),ct===void 0)return;bt=2}let Qt=R.drawRange,_t=R.attributes.position,ut=Qt.start*bt,Gt=(Qt.start+Qt.count)*bt;J!==null&&(ut=Math.max(ut,J.start*bt),Gt=Math.min(Gt,(J.start+J.count)*bt)),ct!==null?(ut=Math.max(ut,0),Gt=Math.min(Gt,ct.count)):_t!=null&&(ut=Math.max(ut,0),Gt=Math.min(Gt,_t.count));let le=Gt-ut;if(le<0||le===1/0)return;Tt.setup(Q,D,et,R,ct);let te,ye=ot;if(ct!==null&&(te=S.get(ct),ye=gt,ye.setIndex(te)),Q.isMesh)D.wireframe===!0?(wt.setLineWidth(D.wireframeLinewidth*bi()),ye.setMode(W.LINES)):ye.setMode(W.TRIANGLES);else if(Q.isLine){let ci=D.linewidth;ci===void 0&&(ci=1),wt.setLineWidth(ci*bi()),Q.isLineSegments?ye.setMode(W.LINES):Q.isLineLoop?ye.setMode(W.LINE_LOOP):ye.setMode(W.LINE_STRIP)}else Q.isPoints?ye.setMode(W.POINTS):Q.isSprite&&ye.setMode(W.TRIANGLES);if(Q.isBatchedMesh)if(be.get("WEBGL_multi_draw"))ye.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let ci=Q._multiDrawStarts,Vt=Q._multiDrawCounts,Pi=Q._multiDrawCount,we=ct?S.get(ct).bytesPerElement:1,Os=pt.get(D).currentProgram.getUniforms();for(let Di=0;Di<Pi;Di++)Os.setValue(W,"_gl_DrawID",Di),ye.render(ci[Di]/we,Vt[Di])}else if(Q.isInstancedMesh)ye.renderInstances(ut,le,Q.count);else if(R.isInstancedBufferGeometry){let ci=R._maxInstanceCount!==void 0?R._maxInstanceCount:1/0,Vt=Math.min(R.instanceCount,ci);ye.renderInstances(ut,le,Vt)}else ye.render(ut,le)};function ce(E,b,R,D){z!==null&&E.isNodeMaterial&&z.setObject(D,E),qt===!0&&At.setState(E,R,!1),E.transparent===!0&&E.side===Ne&&E.forceSinglePass===!1?(E.side=ki,E.needsUpdate=!0,Yt(E,b,D),E.side=Ss,E.needsUpdate=!0,Yt(E,b,D),E.side=Ne):Yt(E,b,D)}this.compile=function(E,b,R=null){R===null&&(R=E),z!==null&&z.renderStart(E,b,R),B=at.get(R),B.init(b),v.push(B),R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(b.layers)&&(B.pushLight(Q),Q.castShadow&&B.pushShadow(Q))}),E!==R&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(b.layers)&&(B.pushLight(Q),Q.castShadow&&B.pushShadow(Q))}),B.setupLights(),z!==null&&z.updateLights(B.state.lightsArray),oi=this.localClippingEnabled,qt=At.init(this.clippingPlanes,oi),qt===!0&&At.setGlobalState(this.clippingPlanes,b),z!==null&&mt.render(B.state.shadowsArray,R,b);let D=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let J=Q.material;if(J)if(Array.isArray(J))for(let tt=0;tt<J.length;tt++){let et=J[tt];ce(et,R,b,Q),D.add(et)}else ce(J,R,b,Q),D.add(J)}),B=v.pop(),z!==null&&z.renderEnd(),D},this.compileAsync=function(E,b,R=null){let D=this.compile(E,b,R);return new Promise(Q=>{function J(){if(D.forEach(function(tt){let ct=pt.get(tt).currentProgram;(ct===void 0||ct.isReady())&&D.delete(tt)}),D.size===0){Q(E);return}setTimeout(J,10)}be.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let he=null;function Pe(E){he&&he(E)}function Ue(){Je.stop()}function Ae(){Je.start()}let Je=new ef;Je.setAnimationLoop(Pe),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(E){he=E,P.setAnimationLoop(E),E===null?Je.stop():Je.start()},P.addEventListener("sessionstart",Ue),P.addEventListener("sessionend",Ae),this.render=function(E,b){if(b!==void 0&&b.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(E,b);let R=P.enabled===!0&&P.isPresenting===!0,D=w!==null&&($===null||R)&&w.begin(T,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(b),b=P.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,b,$),B=at.get(E,v.length),B.init(b),B.state.textureUnits=Zt.getTextureUnits(),v.push(B),De.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?Ie.setFromArrayCamera(b):Wt.setFromProjectionMatrix(De,hn,b.reversedDepth),oi=this.localClippingEnabled,qt=At.init(this.clippingPlanes,oi),M=vt.get(E,_.length),M.init(),_.push(M),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let tt=T.xr.getDepthSensingMesh();tt!==null&&zi(tt,b,-1/0,T.sortObjects)}zi(E,b,0,T.sortObjects),M.finish(),z!==null&&z.updateLights(B.state.lightsArray),T.sortObjects===!0&&M.sort(Kt,me),Ri=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,Ri&&kt.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),qt===!0&&At.beginShadows();let Q=B.state.shadowsArray;if(mt.render(Q,E,b),qt===!0&&At.endShadows(),(D&&w.hasRenderPass())===!1){let tt=M.opaque,et=M.transmissive;if(B.setupLights(),b.isArrayCamera){let ct=b.cameras;if(et.length>0)for(let bt=0,Qt=ct.length;bt<Qt;bt++){let _t=ct[bt];Hi(tt,et,E,_t)}Ri&&kt.render(E);for(let bt=0,Qt=ct.length;bt<Qt;bt++){let _t=ct[bt];wn(M,E,_t,_t.viewport)}}else et.length>0&&Hi(tt,et,E,b),Ri&&kt.render(E),wn(M,E,b)}$!==null&&L===0&&(Zt.updateMultisampleRenderTarget($),Zt.updateRenderTargetMipmap($)),D&&w.end(T),E.isScene===!0&&E.onAfterRender(T,E,b),Tt.resetDefaultState(),X=-1,st=null,v.pop(),v.length>0?(B=v[v.length-1],Zt.setTextureUnits(B.state.textureUnits),qt===!0&&At.setGlobalState(T.clippingPlanes,B.state.camera)):B=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,z!==null&&z.renderEnd()};function zi(E,b,R,D){if(E.visible===!1)return;if(E.layers.test(b.layers)){if(E.isGroup)R=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(b);else if(E.isLight)B.pushLight(E),E.castShadow&&B.pushShadow(E);else if(E.isSprite){let tt=b.isArrayCamera?Ie:Wt;if(!E.frustumCulled||E.intersectsFrustum(tt)){D&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(De);let et=dt.update(E),ct=E.material;ct.visible&&M.push(E,et,ct,R,$e.z,null,b)}}else if(E.isMesh||E.isLine||E.isPoints){let tt=b.isArrayCamera?Ie:Wt;if(!E.frustumCulled||E.intersectsFrustum(tt)){let et=dt.update(E),ct=E.material;if(D&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),$e.copy(et.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(De)),Array.isArray(ct)){let bt=et.groups;for(let Qt=0,_t=bt.length;Qt<_t;Qt++){let ut=bt[Qt],Gt=ct[ut.materialIndex];Gt&&Gt.visible&&M.push(E,et,Gt,R,$e.z,ut,b)}}else ct.visible&&M.push(E,et,ct,R,$e.z,null,b)}}}let J=E.children;for(let tt=0,et=J.length;tt<et;tt++)zi(J[tt],b,R,D)}function wn(E,b,R,D){let{opaque:Q,transmissive:J,transparent:tt}=E;B.setupLightsView(R),qt===!0&&At.setGlobalState(T.clippingPlanes,R),D&&wt.viewport(ht.copy(D)),Q.length>0&&Mt(Q,b,R),J.length>0&&Mt(J,b,R),tt.length>0&&Mt(tt,b,R),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Hi(E,b,R,D){if((R.isScene===!0?R.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[D.id]===void 0){let ut=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[D.id]=new $i(1,1,{generateMipmaps:!0,type:ut?ri:se,minFilter:ni,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let J=B.state.transmissionRenderTarget[D.id],tt=D.viewport||ht;J.setSize(tt.z*T.transmissionResolutionScale,tt.w*T.transmissionResolutionScale);let et=T.getRenderTarget(),ct=T.getActiveCubeFace(),bt=T.getActiveMipmapLevel();T.setRenderTarget(J),T.getClearColor(V),xt=T.getClearAlpha(),xt<1&&T.setClearColor(16777215,.5),T.clear(),Ri&&kt.render(R);let Qt=T.toneMapping;T.toneMapping=Pn;let _t=D.viewport;if(D.viewport!==void 0&&(D.viewport=void 0),B.setupLightsView(D),qt===!0&&At.setGlobalState(T.clippingPlanes,D),Mt(E,R,D),Zt.updateMultisampleRenderTarget(J),Zt.updateRenderTargetMipmap(J),be.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Gt=0,le=b.length;Gt<le;Gt++){let te=b[Gt],{object:ye,geometry:ci,material:Vt,group:Pi}=te;if(Vt.side===Ne&&ye.layers.test(D.layers)){let we=Vt.side;Vt.side=ki,Vt.needsUpdate=!0,Dt(ye,R,D,ci,Vt,Pi),Vt.side=we,Vt.needsUpdate=!0,ut=!0}}ut===!0&&(Zt.updateMultisampleRenderTarget(J),Zt.updateRenderTargetMipmap(J))}T.setRenderTarget(et,ct,bt),T.setClearColor(V,xt),_t!==void 0&&(D.viewport=_t),T.toneMapping=Qt}function Mt(E,b,R){let D=b.isScene===!0?b.overrideMaterial:null;for(let Q=0,J=E.length;Q<J;Q++){let tt=E[Q],{object:et,geometry:ct,group:bt}=tt,Qt=tt.material;Qt.allowOverride===!0&&D!==null&&(Qt=D),et.layers.test(R.layers)&&Dt(et,b,R,ct,Qt,bt)}}function Dt(E,b,R,D,Q,J){z!==null&&Q.isNodeMaterial&&z.setObject(E,Q),E.onBeforeRender(T,b,R,D,Q,J),E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(T,b,R,D,E,J),Q.transparent===!0&&Q.side===Ne&&Q.forceSinglePass===!1?(Q.side=ki,Q.needsUpdate=!0,T.renderBufferDirect(R,b,D,Q,E,J),Q.side=Ss,Q.needsUpdate=!0,T.renderBufferDirect(R,b,D,Q,E,J),Q.side=Ne):T.renderBufferDirect(R,b,D,Q,E,J),E.onAfterRender(T,b,R,D,Q,J)}function Rt(E){let b=0;for(let R of E)R.texture!==null&&b++;return b}function Yt(E,b,R){b.isScene!==!0&&(b=_i);let D=pt.get(E),Q=B.state.lights,J=B.state.shadowsArray,tt=Q.state.version,et=lt.getParameters(E,Q.state,J,b,R,B.state.lightProbeGridArray),ct=lt.getProgramCacheKey(et),bt=D.programs;D.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?b.environment:null,D.fog=b.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;D.envMap=F.get(E.envMap||D.environment,Qt),D.envMapRotation=D.environment!==null&&E.envMap===null?b.environmentRotation:E.envMapRotation,bt===void 0&&(E.addEventListener("dispose",j),bt=new Map,D.programs=bt,D.programVariants=new Map);let _t=bt.get(ct);if(_t!==void 0){if(D.currentProgram===_t&&D.lightsStateVersion===tt)return ke(E,et),_t}else et.uniforms=lt.getUniforms(E),z!==null&&E.isNodeMaterial&&z.build(E,R,et),E.onBeforeCompile(et,T),_t=lt.acquireProgram(et,ct),bt.set(ct,_t),D.uniforms=et.uniforms;let ut=D.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ut.clippingPlanes=At.uniform),ke(E,et),D.needsLights=C(E),D.lightsStateVersion=tt,D.needsLights&&(ut.ambientLightColor.value=Q.state.ambient,ut.sunLights.value=Q.state.sun,ut.sunLightShadows.value=Q.state.sunShadow,ut.directionalLights.value=Q.state.directional,ut.directionalLightShadows.value=Q.state.directionalShadow,ut.spotLights.value=Q.state.spot,ut.spotLightShadows.value=Q.state.spotShadow,ut.rectAreaLights.value=Q.state.rectArea,ut.ltc_1.value=Q.state.rectAreaLTC1,ut.ltc_2.value=Q.state.rectAreaLTC2,ut.pointLights.value=Q.state.point,ut.pointLightShadows.value=Q.state.pointShadow,ut.hemisphereLights.value=Q.state.hemi,ut.sunShadowMatrix.value=Q.state.sunShadowMatrix,ut.sunShadowCascade.value=Q.state.sunShadowCascade,ut.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ut.spotLightMatrix.value=Q.state.spotLightMatrix,ut.spotLightMap.value=Q.state.spotLightMap,ut.pointShadowMatrix.value=Q.state.pointShadowMatrix),D.numLightProbeGrids=Rt(B.state.lightProbeGridArray),D.currentProgram=_t,D.uniformsList=null,_t}function Ot(E,b,R,D,Q){let J=pt.get(E),tt=J.currentProgram.id+","+D+","+Q,et=J.programVariants.get(tt);return et===void 0?(et=Yt(E,b,R),J.programVariants.set(tt,et)):(J.currentProgram=et,J.uniformsList=null,J.outputColorSpace=D,J.toneMapping=Q),et}function xe(E){if(E.uniformsList===null){let b=E.currentProgram.getUniforms();E.uniformsList=aa.seqWithValue(b.seq,E.uniforms)}return E.uniformsList}function ke(E,b){let R=pt.get(E);R.outputColorSpace=b.outputColorSpace,R.batching=b.batching,R.batchingColor=b.batchingColor,R.instancing=b.instancing,R.instancingColor=b.instancingColor,R.instancingMorph=b.instancingMorph,R.skinning=b.skinning,R.morphTargets=b.morphTargets,R.morphNormals=b.morphNormals,R.morphColors=b.morphColors,R.morphTargetsCount=b.morphTargetsCount,R.numClippingPlanes=b.numClippingPlanes,R.numIntersection=b.numClipIntersection,R.vertexAlphas=b.vertexAlphas,R.vertexTangents=b.vertexTangents,R.toneMapping=b.toneMapping}function Vi(E,b,R,D,Q){b.isScene!==!0&&(b=_i),Zt.resetTextureUnits();let J=b.fog,tt=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?b.environment:null,et=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ge.workingColorSpace,ct=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,bt=F.get(D.envMap||tt,ct),Qt=D.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,_t=!!R.attributes.tangent&&(!!D.normalMap||D.anisotropy>0),ut=!!R.morphAttributes.position,Gt=!!R.morphAttributes.normal,le=!!R.morphAttributes.color,te=Pn;D.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(te=T.toneMapping);let ye=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ci=ye!==void 0?ye.length:0,Vt=pt.get(D),Pi=B.state.lights;if(qt===!0&&(oi===!0||E!==st)){let Ye=E===st&&D.id===X;At.setState(D,E,Ye)}let we=!1,Os=!1;D.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==Pi.state.version||Q.isBatchedMesh&&Vt.batching===!1||!Q.isBatchedMesh&&Vt.batching===!0||Q.isBatchedMesh&&Vt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Vt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Vt.instancing===!1||!Q.isInstancedMesh&&Vt.instancing===!0||Q.isSkinnedMesh&&Vt.skinning===!1||!Q.isSkinnedMesh&&Vt.skinning===!0||Q.isInstancedMesh&&Vt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Vt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Vt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Vt.instancingMorph===!1&&Q.morphTexture!==null||Vt.envMap!==bt||D.fog===!0&&Vt.fog!==J||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==At.numPlanes||Vt.numIntersection!==At.numIntersection)||Vt.vertexAlphas!==Qt||Vt.vertexTangents!==_t||Vt.morphTargets!==ut||Vt.morphNormals!==Gt||Vt.morphColors!==le||Vt.morphTargetsCount!==ci||Vt.numLightProbeGrids!==Rt(B.state.lightProbeGridArray)?we=!0:(Vt.outputColorSpace!==et||Vt.toneMapping!==te)&&(Os=!0):(we=!0,Vt.__version=D.version);let Di=Vt.currentProgram;(we===!0||Os===!0)&&(Di=Os===!0?Ot(D,b,Q,et,te):Yt(D,b,Q),z&&D.isNodeMaterial&&z.onUpdateProgram(D,Di,Vt));let go=!1,ms=!1,Gs=!1,Be=Di.getUniforms(),Ei=Vt.uniforms;if(wt.useProgram(Di.program)&&(go=!0,ms=!0,Gs=!0),D.id!==X&&(X=D.id,ms=!0),go||st!==E){wt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Be.setValue(W,"projectionMatrix",E.projectionMatrix),Be.setValue(W,"viewMatrix",E.matrixWorldInverse);let fi=Be.map.cameraPosition;fi!==void 0&&fi.setValue(W,je.setFromMatrixPosition(E.matrixWorld)),pe.logarithmicDepthBuffer&&Be.setValue(W,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(D.isMeshPhongMaterial||D.isMeshToonMaterial||D.isMeshLambertMaterial||D.isMeshBasicMaterial||D.isMeshStandardMaterial||D.isShaderMaterial)&&Be.setValue(W,"isOrthographic",E.isOrthographicCamera===!0),st!==E&&(st=E,ms=!0,Gs=!0)}if(Vt.needsLights&&(Pi.state.sunShadowMap.length>0&&Be.setValue(W,"sunShadowMap",Pi.state.sunShadowMap,Zt),Pi.state.directionalShadowMap.length>0&&Be.setValue(W,"directionalShadowMap",Pi.state.directionalShadowMap,Zt),Pi.state.spotShadowMap.length>0&&Be.setValue(W,"spotShadowMap",Pi.state.spotShadowMap,Zt),Pi.state.pointShadowMap.length>0&&Be.setValue(W,"pointShadowMap",Pi.state.pointShadowMap,Zt)),Q.isSkinnedMesh){Be.setOptional(W,Q,"bindMatrix"),Be.setOptional(W,Q,"bindMatrixInverse");let Ye=Q.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Be.setValue(W,"boneTexture",Ye.boneTexture,Zt))}Q.isBatchedMesh&&(Be.setOptional(W,Q,"batchingTexture"),Be.setValue(W,"batchingTexture",Q._matricesTexture,Zt),Be.setOptional(W,Q,"batchingIdTexture"),Be.setValue(W,"batchingIdTexture",Q._indirectTexture,Zt),Be.setOptional(W,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Be.setValue(W,"batchingColorTexture",Q._colorsTexture,Zt));let pn=R.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&H.update(Q,R,Di),(ms||Vt.receiveShadow!==Q.receiveShadow)&&(Vt.receiveShadow=Q.receiveShadow,Be.setValue(W,"receiveShadow",Q.receiveShadow)),(D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial)&&D.envMap===null&&b.environment!==null&&(Ei.envMapIntensity.value=b.environmentIntensity),Ei.dfgLUT!==void 0&&(Ei.dfgLUT.value=kI()),ms){if(Be.setValue(W,"toneMappingExposure",T.toneMappingExposure),Vt.needsLights&&ln(Ei,Gs),J&&D.fog===!0&&Bt.refreshFogUniforms(Ei,J),Bt.refreshMaterialUniforms(Ei,D,St,Ht,B.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ye=y,fi=0;for(let Tn of B.state.lightProbeGridArray)Tn.texture!==null&&(Ye.textures[fi]=Tn.texture,Ye.min[fi]=Tn.boundingBox.min,Ye.max[fi]=Tn.boundingBox.max,Ye.resolution[fi]=Tn.resolution,Ye.intensity[fi]=Tn.intensity,fi++);for(let Tn in Ye)Ye[Tn].length=fi;Ei.probesSH.value=Ye.textures,Ei.probesMin.value=Ye.min,Ei.probesMax.value=Ye.max,Ei.probesResolution.value=Ye.resolution,Ei.probesIntensity.value=Ye.intensity}aa.upload(W,xe(Vt),Ei,Zt)}if(D.isShaderMaterial&&D.uniformsNeedUpdate===!0&&(aa.upload(W,xe(Vt),Ei,Zt),D.uniformsNeedUpdate=!1),D.isSpriteMaterial&&Be.setValue(W,"center",Q.center),Be.setValue(W,"modelViewMatrix",Q.modelViewMatrix),Be.setValue(W,"normalMatrix",Q.normalMatrix),Be.setValue(W,"modelMatrix",Q.matrixWorld),D.uniformsGroups!==void 0){let Ye=D.uniformsGroups;for(let fi=0,Tn=Ye.length;fi<Tn;fi++){let _h=Ye[fi];Lt.update(_h,Di),Lt.bind(_h,Di)}}return Di}function ln(E,b){E.ambientLightColor.needsUpdate=b,E.sunLights.needsUpdate=b,E.sunLightShadows.needsUpdate=b,E.directionalLights.needsUpdate=b,E.directionalLightShadows.needsUpdate=b,E.pointLights.needsUpdate=b,E.pointLightShadows.needsUpdate=b,E.spotLights.needsUpdate=b,E.spotLightShadows.needsUpdate=b,E.rectAreaLights.needsUpdate=b,E.hemisphereLights.needsUpdate=b}function C(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,b,R){let D=pt.get(E);D.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,D.__autoAllocateDepthBuffer===!1&&(D.__useRenderToTexture=!1),pt.get(E.texture).__webglTexture=b,pt.get(E.depthTexture).__webglTexture=D.__autoAllocateDepthBuffer?void 0:R,D.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,b){let R=pt.get(E);R.__webglFramebuffer=b,R.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(E,b=0,R=0){$=E,it=b,L=R;let D=null,Q=!1,J=!1;if(E){let et=pt.get(E);if(et.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(W.FRAMEBUFFER,et.__webglFramebuffer),ht.copy(E.viewport),ft.copy(E.scissor),Nt=E.scissorTest,wt.viewport(ht),wt.scissor(ft),wt.setScissorTest(Nt),X=-1;return}else if(et.__webglFramebuffer===void 0)Zt.setupRenderTarget(E);else if(et.__hasExternalTextures)Zt.rebindTextures(E,pt.get(E.texture).__webglTexture,pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(et.__boundDepthTexture!==Qt){if(Qt!==null&&pt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(E)}}let ct=E.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(J=!0);let bt=pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(bt[b])?D=bt[b][R]:D=bt[b],Q=!0):E.samples>0&&Zt.useMultisampledRTT(E)===!1?D=pt.get(E).__webglMultisampledFramebuffer:Array.isArray(bt)?D=bt[R]:D=bt,ht.copy(E.viewport),ft.copy(E.scissor),Nt=E.scissorTest}else ht.copy(zt).multiplyScalar(St).round(),ft.copy(fe).multiplyScalar(St).round(),Nt=ve;if(R!==0&&(D=O),wt.bindFramebuffer(W.FRAMEBUFFER,D)&&wt.drawBuffers(E,D),wt.viewport(ht),wt.scissor(ft),wt.setScissorTest(Nt),Q){let et=pt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+b,et.__webglTexture,R)}else if(J){let et=b;for(let ct=0;ct<E.textures.length;ct++){let bt=pt.get(E.textures[ct]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+ct,bt.__webglTexture,R,et)}}else if(E!==null&&R!==0){let et=pt.get(E.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,et.__webglTexture,R)}X=-1};function G(E){let b=pt.get(E);return(b.__readFormat!==E.format||b.__readType!==E.type)&&(b.__readFormat=E.format,b.__readType=E.type,b.__formatReadable=pe.textureFormatReadable(E.format),b.__typeReadable=pe.textureTypeReadable(E.type)),b}this.readRenderTargetPixels=function(E,b,R,D,Q,J,tt,et=0){if(!(E&&E.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&tt!==void 0&&(ct=ct[tt]),Array.isArray(ct)&&(ct=ct[0]),ct){let bt=wt.getBoundFramebuffer(W.READ_FRAMEBUFFER);wt.bindFramebuffer(W.READ_FRAMEBUFFER,ct);try{let Qt=E.textures[et],_t=Qt.format,ut=Qt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+et);let Gt=G(Qt);if(Gt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Gt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=E.width-D&&R>=0&&R<=E.height-Q&&W.readPixels(b,R,D,Q,Et.convert(_t),Et.convert(ut),J)}finally{wt.bindFramebuffer(W.READ_FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,b,R,D,Q,J,tt,et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&tt!==void 0&&(ct=ct[tt]),Array.isArray(ct)&&(ct=ct[0]),ct)if(b>=0&&b<=E.width-D&&R>=0&&R<=E.height-Q){let bt=wt.getBoundFramebuffer(W.READ_FRAMEBUFFER);wt.bindFramebuffer(W.READ_FRAMEBUFFER,ct);let Qt=E.textures[et],_t=Qt.format,ut=Qt.type;E.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+et);let Gt=G(Qt);if(Gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,le),W.bufferData(W.PIXEL_PACK_BUFFER,J.byteLength,W.STREAM_READ),W.readPixels(b,R,D,Q,Et.convert(_t),Et.convert(ut),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(W.READ_FRAMEBUFFER,bt);let te=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Su(W,te,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,le),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,J),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(le),W.deleteSync(te),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,b=null,R=0){let D=Math.pow(2,-R),Q=Math.floor(E.image.width*D),J=Math.floor(E.image.height*D),tt=b!==null?b.x:0,et=b!==null?b.y:0;Zt.setTexture2D(E,0),wt.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,R,0,0,tt,et,Q,J),wt.unbindTexture()},this.copyTextureToTexture=function(E,b,R=null,D=null,Q=0,J=0){let tt,et,ct,bt,Qt,_t,ut,Gt,le,te=E.isCompressedTexture?E.mipmaps[J]:E.image;if(R!==null)tt=R.max.x-R.min.x,et=R.max.y-R.min.y,ct=R.isBox3?R.max.z-R.min.z:1,bt=R.min.x,Qt=R.min.y,_t=R.isBox3?R.min.z:0;else{let Be=Math.pow(2,-Q);tt=Math.floor(E.width*Be),et=Math.floor(E.height*Be),E.isDataArrayTexture?ct=te.depth:E.isData3DTexture?ct=Math.floor(te.depth*Be):ct=1,bt=0,Qt=0,_t=0}D!==null?(ut=D.x,Gt=D.y,le=D.z):(ut=0,Gt=0,le=0);let ye=Et.convert(b.format),ci=Et.convert(b.type),Vt;b.isData3DTexture?(Zt.setTexture3D(b,0),Vt=W.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Zt.setTexture2DArray(b,0),Vt=W.TEXTURE_2D_ARRAY):(Zt.setTexture2D(b,0),Vt=W.TEXTURE_2D),wt.activeTexture(W.TEXTURE0),wt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,b.flipY),wt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),wt.pixelStorei(W.UNPACK_ALIGNMENT,b.unpackAlignment);let Pi=wt.getParameter(W.UNPACK_ROW_LENGTH),we=wt.getParameter(W.UNPACK_IMAGE_HEIGHT),Os=wt.getParameter(W.UNPACK_SKIP_PIXELS),Di=wt.getParameter(W.UNPACK_SKIP_ROWS),go=wt.getParameter(W.UNPACK_SKIP_IMAGES);wt.pixelStorei(W.UNPACK_ROW_LENGTH,te.width),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,te.height),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,bt),wt.pixelStorei(W.UNPACK_SKIP_ROWS,Qt),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,_t);let ms=E.isDataArrayTexture||E.isData3DTexture,Gs=b.isDataArrayTexture||b.isData3DTexture;if(E.isDepthTexture){let Be=pt.get(E),Ei=pt.get(b),pn=pt.get(Be.__renderTarget),Ye=pt.get(Ei.__renderTarget);wt.bindFramebuffer(W.READ_FRAMEBUFFER,pn.__webglFramebuffer),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let fi=0;fi<ct;fi++)ms&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.get(E).__webglTexture,Q,_t+fi),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pt.get(b).__webglTexture,J,le+fi)),W.blitFramebuffer(bt,Qt,bt+tt,Qt+et,ut,Gt,ut+tt,Gt+et,W.DEPTH_BUFFER_BIT,W.NEAREST);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||pt.has(E)){let Be=pt.get(E),Ei=pt.get(b);wt.bindFramebuffer(W.READ_FRAMEBUFFER,U),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Y);for(let pn=0;pn<ct;pn++)ms?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Be.__webglTexture,Q,_t+pn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Be.__webglTexture,Q),Gs?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ei.__webglTexture,J,le+pn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ei.__webglTexture,J),Q!==0?W.blitFramebuffer(bt,Qt,bt+tt,Qt+et,ut,Gt,ut+tt,Gt+et,W.COLOR_BUFFER_BIT,W.NEAREST):Gs?W.copyTexSubImage3D(Vt,J,ut,Gt,le+pn,bt,Qt,tt,et):W.copyTexSubImage2D(Vt,J,ut,Gt,bt,Qt,tt,et);wt.bindFramebuffer(W.READ_FRAMEBUFFER,null),wt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Gs?E.isDataTexture||E.isData3DTexture?W.texSubImage3D(Vt,J,ut,Gt,le,tt,et,ct,ye,ci,te.data):b.isCompressedArrayTexture?W.compressedTexSubImage3D(Vt,J,ut,Gt,le,te.width,te.height,ct,ye,te.data):W.texSubImage3D(Vt,J,ut,Gt,le,tt,et,ct,ye,ci,te):E.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,J,ut,Gt,tt,et,ye,ci,te.data):E.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,J,ut,Gt,te.width,te.height,ye,te.data):W.texSubImage2D(W.TEXTURE_2D,J,ut,Gt,tt,et,ye,ci,te);wt.pixelStorei(W.UNPACK_ROW_LENGTH,Pi),wt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,we),wt.pixelStorei(W.UNPACK_SKIP_PIXELS,Os),wt.pixelStorei(W.UNPACK_SKIP_ROWS,Di),wt.pixelStorei(W.UNPACK_SKIP_IMAGES,go),J===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&W.generateMipmap(Vt),wt.unbindTexture()},this.initRenderTarget=function(E){pt.get(E).__webglFramebuffer===void 0&&Zt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Zt.setTextureCube(E,0):E.isData3DTexture?Zt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Zt.setTexture2DArray(E,0):Zt.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){it=0,L=0,$=null,wt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var ls={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],sandikvur:[46.5168,1.8228],kulp:[48.4595,.927],kilit:[49.5065,.7692],gicir:[50.3957,1.5],sandikac:[52.0156,1.9386],sikke0:[54.0743,.22],sikke1:[54.4143,.22],sikke2:[54.7543,.22],sikkeler:[55.0943,1.6098],gok:[56.824,4.6],d_ruzgar:[61.694,6.5],d_kus:[68.594,8],d_gece:[76.994,4.5],d_ordu:[81.894,3.2],d_yagmur:[85.494,4.5]};var si=null,la=null,Ar=null,Aa=!0,FA=0,ff="",LA={},NA={},UA={},OI={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},ai={kur(i,t){ff=i,Aa=t;let e=()=>{Aa&&ai.uyan()};for(let n of["pointerup","touchend","keydown"])addEventListener(n,e,{passive:!0});document.addEventListener("visibilitychange",()=>{si&&(document.hidden?si.suspend():Aa&&si.resume())})},uyan(){try{if(!si){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;si=new i,Ar=si.createGain();let t=si.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Ar.gain.value=.85,Ar.connect(t),t.connect(si.destination)}si.state==="suspended"&&si.resume(),FA||(FA=1,fetch(ff).then(i=>{if(!i.ok)throw new Error("ses y\xFCklenemedi");return i.arrayBuffer()}).then(i=>new Promise((t,e)=>si.decodeAudioData(i,t,e))).then(i=>{la=i;for(let t in UA)ai.dongu(t,UA[t])}).catch(i=>{console.error(i),setTimeout(()=>FA=0,5e3)}))}catch(i){console.error(i)}},acik:()=>Aa,ayar(i){Aa=i,i&&ai.uyan(),Ar&&Ar.gain.setTargetAtTime(i?.85:0,si.currentTime,.08)},cal(i,t=1,e=0,n=1){if(!la||!Aa||!ls[i]||t<.02)return;let s=i.replace(/\d+$/,""),r=si.currentTime;if(LA[s]&&r-LA[s]<(OI[s]||.03))return;LA[s]=r;let a=si.createBufferSource(),o=si.createGain();a.buffer=la,a.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=t;let c=o;si.createStereoPanner&&e&&(c=si.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Ar),a.start(0,ls[i][0],ls[i][1]+.05)},dongu(i,t){if(UA[i]=t,!la)return;let e=NA[i];if(!e){if(t<.01)return;let n=si.createBufferSource(),s=si.createGain();n.buffer=la,n.loop=!0,n.loopStart=ls[i][0],n.loopEnd=ls[i][0]+ls[i][1],s.gain.value=0,n.connect(s),s.connect(Ar),n.start(0,ls[i][0]+Math.random()*ls[i][1]),e=NA[i]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,si.currentTime,.5))},durum:()=>({ac:si&&si.state,buf:!!la,d:Object.fromEntries(Object.entries(NA).map(([i,t])=>[i,t.v]))})};var df=(i,t,e)=>i+(t-i)*e,_f=(i,t,e)=>Math.max(t,Math.min(e,i)),$a=(i,t,e)=>(e=_f((e-i)/(t-i),0,1),e*e*(3-2*e)),ne={yag:0,sis:0,bul:0,alt:0,sim:0,is:0,gun:new q(-46,88,62).normalize(),surum:0,zor:null},fn={uIs:{value:0},uYg:{value:0},uBl:{value:0},uGok:{value:new yt("#c5dfeb")}},GI=24*6e4,zI=i=>{let t=Math.imul(i^1540483477,668265261);return t^=t>>>15,t=Math.imul(t,2246822507),t^=t>>>13,(t>>>0)/4294967296};function HI(i,t){if(ne.zor)return ne.zor;let e=zI(Math.floor(i/GI));return t>4.5&&t<8.5&&e>.7&&e<.86?"sis":e<.55?"acik":e<.7?"bulut":e<.87?"yagmur":e<.92?"firtina":"sis"}var pf={acik:[0,0,0],bulut:[0,.08,.55],yagmur:[.65,.3,.8],firtina:[1,.4,1],sis:[0,1,.5]},PA=[[0,0,47],[5,0,47],[6.4,-38,24],[9,-20,38],[12.5,0,49],[16,16,40],[18.7,34,22],[20.5,0,47],[24,0,47]],VI=i=>{let t=1;for(;PA[t][0]<i;)t++;let e=PA[t-1],n=PA[t],s=$a(0,1,(i-e[0])/(n[0]-e[0]));return[df(e[1],n[1],s),df(e[2],n[2],s)]},gf=1,kA=9,OA=-1,GA=[0,0],mf=0,Sx=new q;function Ef(i,t,e=0,n=0){let s=HI(Date.now(),t),r=pf[s]||pf.acik,a=gf?1:1-Math.exp(-i/(ne.zor?.6:9));gf=0,ne.ad=s;let o=r[0]*(1-n);ne.yag+=(o-ne.yag)*a,ne.sis+=(r[1]*(1-n*.45)-ne.sis)*a,ne.bul+=(r[2]*(1-n*.4)-ne.bul)*a,ne.is+=(Math.max(ne.yag*(1-e),0)-ne.is)*(ne.zor?a:1-Math.exp(-i/(ne.yag>ne.is?5:40))),ne.alt=Math.max($a(5.3,6.5,t)*(1-$a(7.2,9,t)),$a(16.6,18.2,t)*(1-$a(19.4,20.4,t)))*(1-ne.bul*.65),fn.uIs.value=ne.is,fn.uBl.value=ne.bul,fn.uYg.value=ne.yag*(1-e);let[c,l]=VI(t);if(Math.abs(c-GA[0])+Math.abs(l-GA[1])>.7){GA=[c,l];let A=Math.atan2(62,-46)-c*Math.PI/180,h=l*Math.PI/180;ne.gun.set(Math.cos(A)*Math.cos(h),Math.sin(h),Math.sin(A)*Math.cos(h)),ne.surum++}if(s==="firtina"&&ne.yag>.5&&e<.5&&(kA-=i,kA<0&&(kA=7+Math.random()*16,ne.simT=0,OA=.5+Math.random()*1.8)),ne.simT!=null){ne.simT+=i;let A=ne.simT;ne.sim=Math.max(0,1-A/.09)+.8*Math.max(0,1-Math.abs(A-.17)/.09),A>.3&&(ne.simT=null,ne.sim=0)}OA>0&&(OA-=i)<=0&&ai.cal("gok",.55,Math.random()*1.2-.6),(mf-=i)<0&&(mf=.5,ai.dongu("d_yagmur",ne.yag*(1-e)*.5))}var KI=new yt("#ff9a4c"),YI=new yt("#efbd98"),WI=new yt("#8d86c4"),If=new yt("#8e9aa4"),Cf=new yt("#1a2434"),qI=new yt("#d8b98c"),zA=new yt;function xf(i,t,e=0){let{sun:n,hemi:s,fill:r,sc:a}=i,o=ne.alt,c=ne.bul;n.color.lerp(KI,o*.85*(1-.4*e)),n.intensity*=(1-.62*c)*(1+1.15*o)*(1-.25*ne.sis),s.color.lerp(WI,o*.35).lerp(zA.copy(If).lerp(Cf,t),c*.5),s.intensity*=(1-.12*o)*(1+.12*c*(1-t)),r.intensity*=1-.7*c;let l=a.fog.color;l.lerp(YI,o*.75*(1-t*.6)).lerp(zA.copy(If).lerp(Cf,t),c*.75),e>0&&l.lerp(zA.copy(qI).multiplyScalar(1-t*.8),e*ne.sis*.8),a.background.lerp(l,Math.max(o*.7,c*.9,ne.sis)),fn.uGok.value.copy(l)}function yf(i,t){i.intensity=t+ne.sim*3.2}function Bf(i,t,e=1){let n={uT:{value:0},uC:{value:new q},uK:{value:1},uYg:fn.uYg,uN:{value:0},uKam:{value:new q}},s=(()=>{let A=11;return()=>(A=A*16807%2147483647)/2147483647})(),r=(A,h,u,f)=>{let d=new nn;d.index=h.index,d.setAttribute("position",h.attributes.position),d.setAttribute("uv",h.attributes.uv);let m=new Float32Array(A*4);for(let g=0;g<m.length;g++)m[g]=s();d.setAttribute("ip",new Ai(m,4)),d.instanceCount=A;let p=new Me(d,new Li({uniforms:n,vertexShader:u,fragmentShader:f,transparent:!0,depthWrite:!1,side:Ne}));return p.frustumCulled=!1,p.renderOrder=6,p.visible=!1,i.add(p),p},a=t?1500:800,o=new pi(1,1),c=r(a,o,"attribute vec4 ip; uniform float uT,uK,uYg; uniform vec3 uC,uKam; varying vec2 vU; varying float vA; void main(){ vec3 B=vec3(92.,46.,92.)*uK; vec3 d=normalize(vec3(.20,-1.,.09)); vec3 c=ip.xyz*B+d*mod(uT*(44.+ip.w*16.)*uK,B.y*40.); vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vec3 k=uKam-c; float u=length(k); vec3 s=normalize(cross(d,k)); c+=d*position.y*(2.2+ip.w*2.)*uK+s*position.x*max(.035,u*.0013); vU=uv; vA=step(ip.w,uYg*.9+.1)*smoothstep(0.,2.*uK,c.y-uC.y+uK)*uYg; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }","varying vec2 vU; varying float vA; uniform float uN; void main(){ float a=(1.-abs(vU.x*2.-1.))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.5,vU.y); gl_FragColor=vec4(mix(vec3(.80,.87,.95),vec3(.42,.50,.66),uN),a*vA*.72); }"),l=null;return e&&(l=r(t?420:220,new pi(1,1).rotateX(-Math.PI/2),"attribute vec4 ip; uniform float uT,uYg; uniform vec3 uC; varying vec2 vU; varying float vA,vF; void main(){ float t=uT*(1.5+ip.w)+ip.x*7.,n=floor(t); vF=fract(t); vec2 r=fract(sin(vec2(n*12.9898+ip.y*78.2,n*39.35+ip.z*11.1))*43758.55); vec3 c=vec3(uC.x+(r.x-.5)*70.,.07,uC.z+(r.y-.5)*70.); c.xz+=position.xz*(.25+vF*1.1); vU=uv; vA=uYg*(1.-vF); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }","varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); float a=smoothstep(.62,.82,d)*smoothstep(1.,.86,d)+smoothstep(.3,0.,d)*step(vF,.25)*1.5; gl_FragColor=vec4(mix(vec3(.86,.92,.97),vec3(.4,.48,.62),uN),a*vA*.8); }")),{kare(A,h,u,f,d,m,p){let g=fn.uYg.value>.02;c.visible=g,l&&(l.visible=g),g&&(n.uT.value=A%3600,n.uC.value.set(h,u,f),n.uK.value=_f(d/100,.35,2.2),n.uKam.value.copy(m.position),n.uN.value=p)}}}var As=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Jc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var _e=Object.fromEntries(As.map((i,t)=>[i,As.indexOf(i)])),JI={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},to=As.map(i=>JI[i]||1),Se=(i,t=1)=>{let e=Jc[_e[i]].map(n=>n*t);return e.m=_e[i],e},HA=new Set([_e.ahsap,_e.kalas,_e.kabuk]),Xc=new Set([_e.turkuaz,_e.toprakis]),Sf=new Map,Mi=(i,...t)=>t.forEach(e=>Sf.set(e.toLowerCase(),_e[i])),XI=i=>{let t={h:0,s:0,l:0},e=new yt(i),[n,s,r]=[1,3,5].map(A=>parseInt(i.slice(A,A+2),16)/255),a=Math.max(n,s,r),o=Math.min(n,s,r),c=a?(a-o)/a:0,l=a===o?0:a===n?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?_e.ahsap:0},vn=i=>{let t=i*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},Mf=new Map,Zc=new yt,Ce=i=>{if(Array.isArray(i))return i;let t=Mf.get(i);return t||(Zc.set(i),Mf.set(i,t=[Zc.r,Zc.g,Zc.b]),t.m=Sf.get(i.toLowerCase())??(i.length===7?XI(i):0)),t},jc=(i,t)=>{let e=[i[0]*t,i[1]*t,i[2]*t];return e.m=i.m,e},ae=(i,t,e)=>{i=Ce(i),t=Ce(t);let n=[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];return n.m=i.m,n},hi=(i,t,e)=>new q(i,t,e),vf=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),bf={},ZI=i=>bf[i]||(bf[i]=(()=>{let t=new La(1,i).attributes.position,e=[];for(let n=0;n<t.count;n++)e.push([t.getX(n),t.getY(n),t.getZ(n)]);return e})()),jI={cam:["#54381f",1],run:["#3fae52",1.5],isik:["#e8a53a",1.4],kor:["#ff6212",1.6],kesik:["#d9ae74",0],halkaa:["#a5794a",0],kirmizi:["#b4342b",0],beyaz:["#f0e0bb",0],boya:["#8a5a3c",0],e1:["#a88a3e",0,.26],e2:["#d3b566",0,.26]},$I=new Set(["kkiremit","kmoloz","ksiva","ktugla","kpervaz","kahsap"]),oe={};async function VA(i){let t=await fetch(i);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n;for(let a in s)oe[a]=s[a].map(([o,c,l,A,h])=>{let u=new Int16Array(e,r+h,c*3),f=new Int16Array(e,r+h+c*6,c*2),d=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(u,m=>m/32767*l),u:Float32Array.from(f,m=>m/32767*A),n:Float32Array.from(d,m=>m/127)}})}var Oi=class{kit(t,e=0,n=0,s=0,r=0,a=1,o=null,c={}){let l=oe[t];if(!l)return;this.push(e,n,s,r,a);let A=this.m.elements,h=new jt().getNormalMatrix(this.m).elements,u=1+(this.r()-.5)*.1;for(let f of l){let d=jI[f.ly],m=f.ly==="cam",p=o&&o[f.ly],g=d?0:p&&p.m!=null&&!$I.has(f.ly)?p.m:_e[f.ly],I=d?p||Ce(d[0]):p||Se(f.ly),x=f.ly==="kkiremit"?1:this.kind;if(!(m&&c.cam===0))for(let y=0;y<f.c;y++){let M=y*3,B=f.p[M],_=f.p[M+1],v=f.p[M+2],w=f.n[M],T=f.n[M+1],N=f.n[M+2],z=A[1]*B+A[5]*_+A[9]*v+A[13],O=h[0]*w+h[3]*T+h[6]*N,U=h[1]*w+h[4]*T+h[7]*N,Y=h[2]*w+h[5]*T+h[8]*N,it=Math.hypot(O,U,Y)||1;U/=it;let L=u*(this.ao&&U<.75?.66+.34*vf(-.1,1.5,z):1);this.p.push(A[0]*B+A[4]*_+A[8]*v+A[12],z,A[2]*B+A[6]*_+A[10]*v+A[14]),this.n.push(O/it,U,Y/it),this.c.push(I[0]*L,I[1]*L,I[2]*L),this.a.push(d?d[1]:0,d&&d[2]?_*d[2]:0,d&&d[2]?2:x),this.uv.push(f.u[y*2],f.u[y*2+1],g),z>this.top&&(this.top=z)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=vn(t),this.m=new ue,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=vn(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let n=this.mat;return this.mat=typeof t=="string"?_e[t]:t,e(),this.mat=n,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,n=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new ue().compose(hi(t,e,n),new Ze().setFromEuler(new Ki(a,s,o,"YXZ")),Array.isArray(r)?hi(...r):hi(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,n){return hi(t,e,n).applyMatrix4(this.m)}j(t,e){if(t=Ce(t),!e)return t;let n=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*n*(1+s),t[1]*n,t[2]*n*(1-s)];return r.m=t.m,r}tri(t,e,n,s,r,a,o,c){let l=[t,e,n].map(f=>hi(f[0],f[1],f[2]).applyMatrix4(this.m)),A;if(r){let f=new jt().getNormalMatrix(this.m);A=[r,a,o].map(d=>hi(d[0],d[1],d[2]).applyMatrix3(f).normalize())}else{let f=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(f.lengthSq()<1e-12)return;f.normalize(),A=[f,f,f]}let h=this.mat??s.m??s[0].m??0,u=to[h];if(this.UV)for(let f of this.UV)this.uv.push(f[0],f[1],h);else if(this.cy){let[f,d,m,p,g]=this.cy,I=this.sc(),x=[t,e,n].map(B=>Math.atan2(B[0]-f,B[2]-d)),y=Math.atan2(x.reduce((B,_)=>B+Math.sin(_),0),x.reduce((B,_)=>B+Math.cos(_),0)),M=Math.max(1,Math.round(6.2832*m*I/(g?g*I:u)));[t,e,n].forEach((B,_)=>{let v=x[_]-y;v=Math.atan2(Math.sin(v),Math.cos(v)),Math.hypot(B[0]-f,B[2]-d)<1e-4&&(v=0);let w=(y+v)/6.2832*M;Math.abs(A[_].y)>.9&&!g?this.uv.push(l[_].x/u,l[_].z/u,h):this.uv.push(w+this.o[0],g?(B[1]-p)/g:(B[1]-p)*I/u+this.o[1],h)})}else{let f=A[0],d,m;if(this.gr&&HA.has(h)){let g=this.m.elements,I=this.gr,x=hi(g[0]*I[0]+g[4]*I[1]+g[8]*I[2],g[1]*I[0]+g[5]*I[1]+g[9]*I[2],g[2]*I[0]+g[6]*I[1]+g[10]*I[2]).normalize();m=x.addScaledVector(f,-x.dot(f)),m.length()>.3?(m.normalize(),d=m.clone().cross(f)):d=null}d||(Math.abs(f.y)>.97?(d=hi(1,0,0),m=hi(0,0,-1)):(d=hi(f.z,0,-f.x).normalize(),m=f.clone().cross(d)));let p=this.bd&&Xc.has(h)&&Math.abs(f.y)<.6;for(let g of l)p?this.uv.push(g.dot(d)/this.bd[1],(g.y-this.bd[0])/this.bd[1],h):this.uv.push(g.dot(d)/u+this.o[0],g.dot(m)/u+this.o[1],h)}for(let f=0;f<3;f++){let d=l[f],m=d.y,p=this.ao&&A[f].y<.75?.6+.4*vf(-.1,1.5,m):1,g=Array.isArray(s[0])?s[f]:s;this.p.push(d.x,d.y,d.z),this.n.push(A[f].x,A[f].y,A[f].z),this.c.push(g[0]*p,g[1]*p,g[2]*p),this.a.push(this.em,c?c[f]:0,this.kind),m>this.top&&(this.top=m)}}quad(t,e,n,s,r,a,o){r=Ce(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,n,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,n,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,n,s,r,a,o,c={}){let l=this.j(o,c.j??.05),A=this.gr,h=this.o,u=this.bd,f=this.mat??l.m;if(HA.has(f)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,n,c.ry||0,1,c.rx||0,c.rz||0),t=e=n=0),Xc.has(f)){let x=this.m.elements,y=Math.hypot(x[4],x[5],x[6]);this.bd=[hi(t,e,n).applyMatrix4(this.m).y,r*y]}let d=c.tp??1,m=c.tz??d,p=s/2,g=a/2,I=[[t-p,e,n-g],[t+p,e,n-g],[t+p,e,n+g],[t-p,e,n+g],[t-p*d,e+r,n-g*m],[t+p*d,e+r,n-g*m],[t+p*d,e+r,n+g*m],[t-p*d,e+r,n+g*m]];this.quad(I[3],I[2],I[6],I[7],l),this.quad(I[1],I[0],I[4],I[5],l),this.quad(I[2],I[1],I[5],I[6],l),this.quad(I[0],I[3],I[7],I[4],l),this.quad(I[7],I[6],I[5],I[4],c.top?Ce(c.top):l),c.bot&&this.quad(I[0],I[1],I[2],I[3],l),this.gr=A,this.o=h,this.bd=u,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,n,s,r={}){let a=hi(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new ue().compose(hi(...t),new Ze().setFromUnitVectors(hi(0,1,0),a.normalize()),hi(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,n/2,n/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,n,o+2*c,r.d||n,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,n,s,r,a,o,c,l={}){c=Ce(c);let A=this.cy,h=this.o,u=this.mat??c.m;this.cy=[t,n,Math.max(.05,(s+r)/2),e,Xc.has(u)?a:0],HA.has(u)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let f=l.smooth,d=l.rot||0,m=(s-r)/(a||1),p=(g,I,x)=>{let y=g/o*6.2832+d;return[t+Math.sin(y)*I,x,n+Math.cos(y)*I]};for(let g=0;g<o;g++){let I=l.j?this.j(c,l.j):c,x=p(g,s,e),y=p(g+1,s,e),M=p(g+1,r,e+a),B=p(g,r,e+a);if(f){let _=g/o*6.2832+d,v=(g+1)/o*6.2832+d,w=[Math.sin(_),m,Math.cos(_)],T=[Math.sin(v),m,Math.cos(v)];this.tri(x,y,M,I,w,T,T),r&&this.tri(x,M,B,I,w,T,w)}else this.tri(x,y,M,I),r&&this.tri(x,M,B,I);l.cap&&r&&this.tri(p(g,r,e+a),p(g+1,r,e+a),[t,e+a,n],l.top?Ce(l.top):c),l.bot&&this.tri(p(g+1,s,e),p(g,s,e),[t,e,n],c)}this.cy=A,this.o=h}ball(t,e,n,s,r,a={}){let o=ZI(a.d??1),c=a.rough??0,l=a.sy??1,A=this.r()*99,h=f=>1+c*(Math.sin(f[0]*3.1+A)*Math.cos(f[1]*2.7+A*1.3)+Math.sin(f[2]*3.7-A));r=Ce(r);let u=a.c2?Ce(a.c2):null;for(let f=0;f<o.length;f+=3){let d=[0,1,2].map(p=>{let g=o[f+p],I=s*h(g);return[t+g[0]*I,e+g[1]*I*l,n+g[2]*I]}),m=u?[0,1,2].map(p=>ae(r,u,(o[f+p][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(d[0],d[1],d[2],m,o[f],o[f+1],o[f+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(d[0],d[1],d[2],m,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,n,s,r,a,o,c,l=.85,A=0){let h=this.mat,u=this.kind;this.mat=_e.yaprak,this.kind=5;for(let f=0;f<o;f++){let d=1-1.75*(f+.5)/o,m=f*2.39996+this.q()*.5,p=Math.sqrt(Math.max(0,1-d*d)),g=[Math.sin(m)*p,d,Math.cos(m)*p],I=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,n+g[2]*s*1.02],x=this.q()*6.283,y=hi(Math.cos(x),.25,Math.sin(x)).cross(hi(...g)).normalize(),M=hi(...g).cross(y),B=.55+this.q()*.5,_=c*(.7+this.q()*.6),v=ae(r,a,Math.min(1,(d+1)/2+.12)),w=jc(v,.78),T=[I[0]+(y.x+g[0]*B)*_,I[1]+(y.y+g[1]*B)*_-_*.1,I[2]+(y.z+g[2]*B)*_],N=[I[0]+M.x*_*.5,I[1]+M.y*_*.5,I[2]+M.z*_*.5],z=[I[0]-M.x*_*.5,I[1]-M.y*_*.5,I[2]-M.z*_*.5],O=[A,A,A];this.tri(z,N,T,[w,w,v],g,g,g,O),this.tri(N,z,T,[w,w,v],g,g,g,O)}this.mat=h,this.kind=u}lathe(t,e,n,s,r,a,o={}){a=Ce(a);let c=this.mat??a.m??0,l=this.sc()/to[c],A=Math.max(...s.map(m=>m[0])),h=Math.max(1,Math.round(6.2832*A*l)),u=0,f=s.map((m,p)=>u+=p?Math.hypot(m[0]-s[p-1][0],m[1]-s[p-1][1])*l:0),d=this.UV;for(let m=0;m<s.length-1;m++){let[p,g]=s[m],[I,x]=s[m+1],y=_=>{let v=s[Math.max(0,_-1)],w=s[Math.min(s.length-1,_+1)],T=Math.hypot(w[0]-v[0],w[1]-v[1])||1;return[(w[1]-v[1])/T,-(w[0]-v[0])/T]},M=y(m),B=y(m+1);for(let _=0;_<r;_++){let v=_/r*6.2832,w=(_+1)/r*6.2832,T=(L,$,X)=>[t+Math.sin(L)*$,e+X,n+Math.cos(L)*$],N=(L,$)=>[Math.sin(L)*$[0],$[1],Math.cos(L)*$[0]],z=o.rib&&_%2?jc(a,.93):a,O=_/r*h,U=(_+1)/r*h,Y=f[m],it=f[m+1];this.UV=[[O,Y],[U,Y],[U,it]],p&&this.tri(T(v,p,g),T(w,p,g),T(w,I,x),z,N(v,M),N(w,M),N(w,B)),this.UV=[[O,Y],[U,it],[O,it]],I&&this.tri(T(v,p,g),T(w,I,x),T(v,I,x),z,N(v,M),N(w,B),N(v,B))}}this.UV=d}slope(t,e,n,s,r,a,o,c={}){if(this.skel){let N=(U,Y,it)=>[U[0]+(Y[0]-U[0])*it,U[1]+(Y[1]-U[1])*it,U[2]+(Y[2]-U[2])*it],z=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),O=Math.max(2,Math.round(z/.72));for(let U=0;U<=O;U++)this.beam(N(t,e,U/O),N(s,n,U/O),.13,"#8c6844");for(let U of[.04,.5])this.beam(N(t,s,U),N(e,n,U),.12,"#7a5a3c");return}o=Ce(o);let l=(N,z,O)=>[N[0]+(z[0]-N[0])*O,N[1]+(z[1]-N[1])*O,N[2]+(z[2]-N[2])*O],A=c.sag||0,h=hi(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(hi(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(N,z)=>[N[0]+h.x*z,N[1]+h.y*z,N[2]+h.z*z],f=this.mat??o.m??0,d=f===_e.saz,m=this.sc(),p=to[f]/m,g=(c.th||(d?.17:.075))/Math.sqrt(m),I=(N,z)=>{let O=l(l(t,e,N),l(s,n,N),z);return u(O,-A*Math.sin(z*Math.PI))},x=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),y=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),M=Math.max(2,Math.round(x/(p*.25))),B=Math.max(1,Math.round(y/1.1)),_=this.kind,v=Math.floor(this.q()*4)*.25,w=this.q()*5,T=d?.05:.014;this.kind=c.kind??(d?3:1);for(let N=0;N<M;N++){let z=N/M,O=Math.min(1,(N+1.06)/M),U=Array.from({length:B+1},()=>(this.q()-.5)*2*T/x),Y=v+N*.25;for(let it=0;it<B;it++){let L=it/B,$=(it+1)/B,X=u(I(L,Math.max(0,z+U[it])),g),st=u(I($,Math.max(0,z+U[it+1])),g),ht=u(I($,O),.005),ft=u(I(L,O),.005),Nt=w+L*y/p,V=w+$*y/p;this.quad(X,st,ht,ft,o,0,[[Nt,Y],[V,Y],[V,Y+.265],[Nt,Y+.265]]);let xt=u(X,-g-.05),Ft=u(st,-g-.05);this.quad(xt,Ft,st,X,jc(o,d?.62:.5),0,[[Nt,Y-.05],[V,Y-.05],[V,Y+.02],[Nt,Y+.02]])}}if(c.ice!==0&&y>1.2){let N=Math.round(y/.42);this.kind=6,this.with(_e.duz,()=>{for(let z=0;z<N;z++){if(this.q()<.4)continue;let O=(z+this.q())/N,U=u(I(Math.min(.98,O),0),g*.3),Y=(.22+this.q()*.5)/m,it=.055/m,L=Ce("#cfe6f2"),$=[0,2.1,4.2].map(st=>[U[0]+Math.cos(st)*it,U[1]-.02,U[2]+Math.sin(st)*it]),X=[U[0],U[1]-Y,U[2]];for(let st=0;st<3;st++)this.tri($[st],$[(st+1)%3],X,L)}})}this.kind=_,this.with(_e.ahsap,()=>this.quad(u(s,-.04),u(n,-.04),u(e,-.04),u(t,-.04),"#3a2a1c")),this.kind=_}gable(t,e,n,s,r,a,o,c={}){let l=c.e??.35,A=s/2+(c.ex??l),h=r/2+l,u=e-a*l/(r/2),f=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),d=e+a,m=c.tw||.42,p=c.lift||0;this.push(t,0,n),this.slope([-A,u,h],[A,u,h],[A,d,0],[-A,d,0],f,m,o,c),this.slope([A,u,-h],[-A,u,-h],[-A,d,0],[A,d,0],f,m,o,c);let g=Ce(c.trim||"#5b3a1e");Xc.has(g.m)&&(g=Ce("#8a6544"));for(let I of[-1,1])for(let x of[-1,1])this.beam([I*(A+.03),u-.06,x*(h+.03)],[I*(A+.03),d+.08,0],.16,g,{d:.2});if(this.beam([-A-.08,d+.1,0],[A+.08,d+.1,0],.24,g),c.bat){let I=Math.max(2,Math.round(s/2));for(let x=1;x<I;x++)for(let y of[-1,1])this.beam([-s/2+x*s/I,u+.12,y*(h+.02)],[-s/2+x*s/I,d+.13,0],.13,g,{d:.16})}if(Ce(o).m===_e.saz&&c.pole!==0){let I=Math.max(2,Math.round(s/1.3));for(let x=0;x<I;x++){let y=-s/2+(x+.5)*s/I;for(let M of[-1,1])this.beam([y-.1*M,d+.42,-.26*M],[y+.1*M,d-a*.34,M*h*.36+.1*M],.09,g,{n:5})}}this.pop()}vault(t,e,n,s,r,a,o,c){o=Ce(o),this.push(t,e,n);let l=9,A=(m,p=0)=>{let g=Math.PI*(1-m/l);return[Math.cos(g)*(r/2+p),Math.pow(Math.sin(g),.8)*(a+p)]},h=s/2+.35,u=to[o.m??0]/this.sc(),f=Math.max(1,Math.round(s/1.1));if(!this.skel){let m=this.kind;this.kind=3;let p=0;for(let g=0;g<l;g++){let[I,x]=A(g),[y,M]=A(g+1),B=Math.hypot(y-I,M-x)/u;for(let _=0;_<f;_++){let v=-h+_/f*2*h,w=-h+(_+1)/f*2*h;g<l/2?this.quad([v,x,I],[v,M,y],[w,M,y],[w,x,I].slice(),o,0,[[v/u,p],[v/u,p+B],[w/u,p+B],[w/u,p]]):this.quad([v,x,I],[v,M,y],[w,M,y],[w,x,I],o,0,[[v/u,p+B],[v/u,p],[w/u,p],[w/u,p+B]])}p+=B}this.kind=m}let d=Math.max(2,Math.round(s/1.5));for(let m=0;m<=d;m++){let p=-h+m/d*2*h;for(let g=0;g<l;g++){let I=A(g,.06),x=A(g+1,.06);this.beam([p,I[1],I[0]],[p,x[1],x[0]],m%d?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let m of[2.5,6.5]){let p=A(m,.07);this.beam([-h,p[1],p[0]],[h,p[1],p[0]],.1,c)}this.pop()}vfill(t,e,n,s,r,a,o){a=Ce(a);let l=A=>{let h=Math.PI*(1-A/9);return[t,e+Math.pow(Math.sin(h),.8)*r,n+Math.cos(h)*s/2]};for(let A=0;A<9;A++){let h=l(A),u=l(A+1);this.tri([t,e,n],u,h,a),this.tri([t,e,n],h,u,a)}}gfill(t,e,n,s,r,a,o){let c=[t,e,n-s/2],l=[t,e,n+s/2],A=[t,e+r,n];o>0?this.tri(l,c,A,Ce(a)):this.tri(c,l,A,Ce(a))}croof(t,e,n,s,r,a,o,c={}){if(o=Ce(o),this.skel){r*=o.m===_e.saz?1.05:1.45;let M=c.n||10,B=c.rot||0,_=Math.max(.05,c.r1||0),v=(w,T)=>[t+Math.sin(w)*(s+(_-s)*T),e+r*T,n+Math.cos(w)*(s+(_-s)*T)];for(let w=0;w<M;w++){let T=w/M*6.2832+B,N=(w+1)/M*6.2832+B;this.beam(v(T,0),v(T,1),.13,"#8c6844");for(let z of[0,.5])this.beam(v(T,z),v(N,z),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,A=l===_e.saz,h=this.sc(),u=to[l]/h;r*=A?1.05:1.45;let f=c.r1||0,d=Math.max(2,Math.round(Math.hypot(s-f,r)/(u*.25))),m=this.kind,p=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,I=A?.16:.07,x=A?.05:.01;this.kind=A?3:1;let y=M=>f+(s-f)*(c.bell?Math.pow(1-M,A?1.25:1.12):1-M);for(let M=0;M<d;M++){let B=M/d,_=Math.min(1,(M+1.05)/d),v=y(B)+I,w=y(_),T=Math.max(1,Math.round(6.2832*(v+w)/2/u*2)/2),N=Array.from({length:p},()=>(this.q()-.5)*2*x),z=M%4*.25,O=this.q();for(let U=0;U<p;U++){let Y=U/p*6.2832+g,it=(U+1)/p*6.2832+g,L=(V,xt,Ft)=>[t+Math.sin(V)*xt,Ft,n+Math.cos(V)*xt],$=N[U],X=N[(U+1)%p],st=L(Y,v+$,e+r*B+I*.5),ht=L(it,v+X,e+r*B+I*.5),ft=O+U/p*T,Nt=O+(U+1)/p*T;this.quad(st,ht,L(it,w,e+r*_+.01),L(Y,w,e+r*_+.01),o,0,[[ft,z],[Nt,z],[Nt,z+.262],[ft,z+.262]]),this.quad(L(Y,v-.1,e+r*B-.07),L(it,v-.1,e+r*B-.07),ht,st,jc(o,A?.62:.5),0,[[ft,z-.05],[Nt,z-.05],[Nt,z+.02],[ft,z+.02]])}}this.kind=m}done(){let t=new di;return t.setAttribute("position",new Xe(this.p,3)),t.setAttribute("normal",new Xe(this.n,3)),t.setAttribute("color",new Xe(this.c,3)),t.setAttribute("fx",new Xe(this.a,3)),t.setAttribute("uvm",new Xe(this.uv,3)),t.computeBoundingSphere(),t}};var KA=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var YA=[[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.942,1.02,.528,.042],[.948,1.108,.248,.052],[.971,1.31,.556,.164],[.971,1.153,.63,.121],[.971,2.187,.449,.318],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.971,1.067,.51,.07],[.971,1.014,.422,.066],[.649,.912,.5,.044],[.83,1.091,.301,.081],[.676,.96,.459,.048]];var $c=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var hr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},Nx=new Uint8Array([0]),Gi=[171,75,84,88,32,50,48,187,13,10,26,10];function wf(i){return new TextDecoder().decode(i)}function Tf(i){let t=new Uint8Array(i.buffer,i.byteOffset,Gi.length);if(t[0]!==Gi[0]||t[1]!==Gi[1]||t[2]!==Gi[2]||t[3]!==Gi[3]||t[4]!==Gi[4]||t[5]!==Gi[5]||t[6]!==Gi[6]||t[7]!==Gi[7]||t[8]!==Gi[8]||t[9]!==Gi[9]||t[10]!==Gi[10]||t[11]!==Gi[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new hr(i,Gi.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),c=s._nextUint32(),l=s._nextUint64(),A=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new hr(i,Gi.length+n,h,!0);for(let ht=0,ft=Math.max(e.levelCount,1);ht<ft;ht++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new hr(i,r,a,!0);f._skip(4);let d=f._nextUint16(),m=f._nextUint16(),p=f._nextUint16(),g=f._nextUint16(),I={vendorId:d,descriptorType:m,versionNumber:p,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},x=(g/4-6)/4;for(let ht=0;ht<x;ht++){let ft={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&ft.channelType?(ft.sampleLower=f._nextInt32(),ft.sampleUpper=f._nextInt32()):(ft.sampleLower=f._nextUint32(),ft.sampleUpper=f._nextUint32()),I.samples[ht]=ft}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(I);let y=new hr(i,o,c,!0);for(;y._offset<c;){let ht=y._nextUint32(),ft=y._scan(ht),Nt=wf(ft);if(e.keyValue[Nt]=y._nextUint8Array(ht-ft.byteLength-1),Nt.match(/^ktx/i)){let V=wf(e.keyValue[Nt]);e.keyValue[Nt]=V.substring(0,V.lastIndexOf("\0"))}y._skip(ht%4?4-ht%4:0)}if(A<=0)return e;let M=new hr(i,l,A,!0),B=M._nextUint16(),_=M._nextUint16(),v=M._nextUint32(),w=M._nextUint32(),T=M._nextUint32(),N=M._nextUint32(),z=[];for(let ht=0,ft=Math.max(e.levelCount,1);ht<ft;ht++)z.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let O=l+M._offset,U=O+v,Y=U+w,it=Y+T,L=new Uint8Array(i.buffer,i.byteOffset+O,v),$=new Uint8Array(i.buffer,i.byteOffset+U,w),X=new Uint8Array(i.buffer,i.byteOffset+Y,T),st=new Uint8Array(i.buffer,i.byteOffset+it,N);return e.globalData={endpointCount:B,selectorCount:_,imageDescs:z,endpointsData:L,selectorsData:$,tablesData:X,extendedData:st},e}var eo,ze,ha,Hn,WA={env:{emscripten_notify_memory_growth:i=>{ha=new Uint8Array(ze.exports.memory.buffer),Hn=new DataView(ha.buffer)}}},Df=class{init(){return eo||(typeof fetch<"u"?eo=fetch(`data:application/wasm;base64,${Rf}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,WA)).then(this._init):eo=WebAssembly.instantiate(Buffer.from(Rf,"base64"),WA).then(this._init),eo)}_init(i){ze=i.instance,WA.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!ze)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=ze.exports.malloc(e);if(ha.set(i,n),t===0&&(t=Number(ze.exports.ZSTD_findDecompressedSize(n,e))),t===-1){ze.exports.free(n);let o=[];for(let h of this.decodeStreaming([i]))o.push(h);if(o.length===1)return o[0];let c=o.reduce((h,u)=>h+u.byteLength,0),l=new Uint8Array(c),A=0;for(let h of o)l.set(h,A),A+=h.byteLength;return l}let s=ze.exports.malloc(t),r=ze.exports.ZSTD_decompress(s,t,n,e),a=ha.slice(s,s+r);return ze.exports.free(n),ze.exports.free(s),a}*decodeStreaming(i){if(!ze)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=ze.exports.ZSTD_DStreamInSize(),e=ze.exports.malloc(t),n=ze.exports.ZSTD_DStreamOutSize(),s=ze.exports.malloc(n),r=ze.exports.ZSTD_createDCtx(),a=4,o=4,c=ze.exports.malloc(12),l=ze.exports.malloc(12),A=0;for(let h of i){let u=ze.exports.malloc(h.byteLength);for(ha.set(h,u),Hn.setInt32(c,u,!0),Hn.setInt32(c+a,h.byteLength,!0),Hn.setInt32(c+a+o,0,!0);Hn.getUint32(c+a+o,!0)<Hn.getUint32(c+a,!0);){Hn.setInt32(l,s,!0),Hn.setInt32(l+a,n,!0),Hn.setInt32(l+a+o,0,!0),A=ze.exports.ZSTD_decompressStream(r,l,c);let f=Hn.getUint32(l+a+o,!0);yield ha.slice(s,s+f)}ze.exports.free(u)}if(ze.exports.ZSTD_freeDCtx(r),ze.exports.free(e),ze.exports.free(s),ze.exports.free(c),ze.exports.free(l),A!==0)throw new Error("Incomplete stream, more data expected.")}},Rf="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var Qf="display-p3",Ff="display-p3-linear";var Gx={...ge.spaces[qe],outputColorSpaceConfig:{drawingBufferColorSpace:qe,toneMappingMode:"extended"}};var aC=new URL("../libs/basis/basis_transcoder.wasm",location.href).toString(),oC=new URL("../libs/basis/basis_transcoder.js",location.href).toString(),qA=new WeakMap,JA=0,XA,hs=class i extends Zs{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new $c,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new js(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new js(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(oC),s=e.loadAsync(aC)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,a])=>{let o=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),l})}),JA>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),JA++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new js(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(qA.has(t))return qA.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:a,height:o,format:c,type:l,dfdFlags:A}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new Gr(r,c,l);else{let u=r[0].mipmaps;h=e.layerCount>1?new Ra(u,a,o,e.layerCount,c,l):new Bs(u,a,o,c,l)}return h.minFilter=r[0].mipmaps.length===1?Fe:ni,h.magFilter=Fe,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=Bd(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let n=Tf(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return AC(n);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,n));return qA.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),JA--}};hs.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};hs.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};hs.EngineFormat={RGBAFormat:Ge,RGBA_ASTC_4x4_Format:os,RGB_BPTC_UNSIGNED_Format:ea,RGBA_BPTC_Format:Ns,RGBA_ETC2_EAC_Format:ar,RGBA_PVRTC_4BPPV1_Format:Fs,RGBA_S3TC_DXT5_Format:as,RGB_ETC1_Format:Zr,RGB_ETC2_Format:rr,RGB_PVRTC_4BPPV1_Format:Xr,RGBA_S3TC_DXT1_Format:rs};hs.EngineType={UnsignedByteType:se,HalfFloatType:ri,FloatType:gi};hs.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,o(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:I,height:x,hasAlpha:y,format:M,type:B,dfdFlags:_}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:I,height:x,hasAlpha:y,format:M,type:B,dfdFlags:_}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function o(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=a.UASTC;else if(m.isETC1S())g=a.ETC1S;else if(m.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let I=m.getWidth(),x=m.getHeight(),y=m.getLayers()||1,M=m.getLevels(),B=m.getFaces(),_=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:w,engineFormat:T,engineType:N}=h(g,I,x,_);if(!I||!x||!M)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let z=[],O=[];for(let U=0;U<B;U++){let Y=[];for(let it=0;it<M;it++){let L=[],$,X;for(let ht=0;ht<y;ht++){let ft=m.getImageLevelInfo(it,ht,U);U===0&&it===0&&ht===0&&(ft.origWidth%4!==0||ft.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?($=ft.origWidth,X=ft.origHeight):($=ft.width,X=ft.height);let Nt=new Uint8Array(m.getImageTranscodedSizeInBytes(it,ht,0,w)),V=m.transcodeImage(Nt,it,ht,U,w,0,-1,-1);if(N===s.HalfFloatType&&(Nt=new Uint16Array(Nt.buffer,Nt.byteOffset,Nt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!V)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");L.push(Nt)}let st=f(L);Y.push({data:st,width:$,height:X}),O.push(st.buffer)}z.push({mipmaps:Y,width:I,height:x,format:T,type:N})}return p(),{faces:z,buffers:O,width:I,height:x,hasAlpha:_,dfdFlags:v,format:T,type:N}}let l=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[a.ETC1S]:l.filter(d=>d.basisFormat.includes(a.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[a.UASTC]:l.filter(d=>d.basisFormat.includes(a.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[a.UASTC_HDR]:l.filter(d=>d.basisFormat.includes(a.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function h(d,m,p,g){let I=A[d];for(let x=0;x<I.length;x++){let y=I[x];if(y.if&&!i[y.if]||!y.basisFormat.includes(d)||g&&y.transcoderFormat.length<2||y.needsPowerOfTwo&&!(u(m)&&u(p)))continue;let M=y.transcoderFormat[g?1:0],B=y.engineFormat[g?1:0],_=y.engineType[0];return{transcoderFormat:M,engineFormat:B,engineType:_}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let m=0;for(let I=0;I<d.length;I++){let x=d[I];m+=x.byteLength}let p=new Uint8Array(m),g=0;for(let I=0;I<d.length;I++){let x=d[I];p.set(x,g),g+=x.byteLength}return p}};var cC=new Set([Ge,nr,Wi,un]),lC=new Set([91]),ZA={109:Ge,103:Wi,100:un,97:Ge,83:Wi,76:un,91:Ge,43:Ge,37:Ge,22:Wi,16:Wi,15:un,9:un,123:nr,122:nr,152:ar,148:rr,153:jr,154:$r,155:or,156:ta,1000066e3:os,158:os,157:os,1000066004:Ls,166:Ls,165:Ls,134:rs,133:rs,132:Qs,131:Qs,138:as,137:as,140:na,139:ia,142:sa,141:cr,146:Ns,145:Ns,1000054005:Fs,1000054001:Fs,1000054004:sr,1000054e3:sr},ur={109:gi,103:gi,100:gi,97:ri,83:ri,76:ri,91:ss,43:se,37:se,22:se,16:se,15:se,9:se,123:qr,122:Jr,152:se,148:se,153:se,154:se,155:se,156:se,1000066e3:ri,158:se,157:se,1000066004:ri,166:se,165:se,134:se,133:se,132:se,131:se,138:se,137:se,140:se,139:se,142:se,141:se,146:se,145:se,1000054005:se,1000054001:se,1000054004:se,1000054e3:se};async function AC(i){let{vkFormat:t}=i;if(ZA[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);ur[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(XA||(XA=new Promise((a,o)=>{let c=new Df;c.init().then(()=>a(c),o)})),e=await XA);let n=[];for(let a=0;a<i.levels.length;a++){let o=Math.max(1,i.pixelWidth>>a),c=Math.max(1,i.pixelHeight>>a),l=i.pixelDepth?Math.max(1,i.pixelDepth>>a):0,A=i.levels[a],h;if(i.supercompressionScheme===0)h=A.levelData;else if(i.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;ur[t]===gi?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):ur[t]===ri||ur[t]===ss?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):ur[t]===qr||ur[t]===Jr?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:o,height:c,depth:l})}let s=i.levelCount===0||n.length>1,r;if(cC.has(ZA[t]))r=i.pixelDepth===0?new Bn(n[0].data,i.pixelWidth,i.pixelHeight):new kr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?Wr:Oe,r.magFilter=Oe,r.generateMipmaps=i.levelCount===0,r.normalized=lC.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let a=[];for(let o=0;o<6;o++){let c=[];for(let l of n){let A=l.data.length/6;c.push({data:l.data.subarray(o*A,(o+1)*A),width:l.width,height:l.height})}a.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new Gr(a)}else r=new Bs(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?ni:Fe,r.magFilter=Fe}return r.type=ur[t],r.format=ZA[t],r.colorSpace=Bd(i),r.needsUpdate=!0,r}function Bd(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?qe:Ws:t.colorPrimaries===10?t.transferFunction===2?Qf:Ff:t.colorPrimaries===0?Bi:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Bi)}var io=null,hC=i=>{if(io)return io;let t=document.createElement("canvas").getContext("webgl2");if(!t)throw new Error("webgl2 yok");let e=s=>!!t.getExtension(s);io=new hs().setTranscoderPath(i+"basis/").setWorkerLimit(2),io.workerConfig={astcSupported:e("WEBGL_compressed_texture_astc"),astcHDRSupported:!1,etc1Supported:e("WEBGL_compressed_texture_etc1"),etc2Supported:e("WEBGL_compressed_texture_etc"),dxtSupported:e("WEBGL_compressed_texture_s3tc")&&e("WEBGL_compressed_texture_s3tc_srgb"),bptcSupported:e("EXT_texture_compression_bptc"),pvrtcSupported:e("WEBGL_compressed_texture_pvrtc")||e("WEBKIT_WEBGL_compressed_texture_pvrtc")};let n=t.getExtension("WEBGL_lose_context");return n&&n.loseContext(),io},ua=i=>!!i&&typeof WebAssembly=="object"&&typeof Worker=="function",Us=async(i,t,e,n=!0)=>{let s=await new Promise((r,a)=>{let o=setTimeout(()=>a(new Error("s\xFCre doldu: "+t)),25e3);hC(i).load(i+t+".ktx2?v="+e,c=>{clearTimeout(o),r(c)},void 0,c=>{clearTimeout(o),a(c)})});return s.wrapS=s.wrapT=ji,s.magFilter=Fe,s.minFilter=ni,s.anisotropy=globalThis.ANI||4,s.colorSpace=n?qe:Bi,s.needsUpdate=!0,s};var no={},fr={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},dr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},so={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};dr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];dr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];dr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];dr.kart=[["kar0","kar1"],["#ffffff"]];function el(i,t,e,n,s,r,a){let o=[],c=(l,A,h,u,f)=>{for(let d=0;d<A;d++){let m=d*2.4+r()*1.2,p=h*s*Math.sqrt((d+.15)/A),g=t+Math.cos(m)*p,I=n+Math.sin(m)*p,x=s*u*(1-.5*d/A)*(.85+r()*.3);o.push([l,g,(a?a(g,I):e)-x*f,I,x,1,1])}};return i==="kayalar"?c("kaya3",5,.42,.42,.12):i==="kutukler"?c("kutuk",3,.16,1,0):i==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):i==="buz"||i==="cukur"?c("buzk",4,.36,.5,.16):c("kart",i==="yigin"?1:2,.3,1.15,0),o}var tl=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],th={};function il(i,t){let e=i+(t?"c":"");if(th[e])return th[e];let n=no[tl[i][0]].clone();return n.scale(tl[i][1],tl[i][1],tl[i][1]),t&&n.attributes.kat.array.fill(15),th[e]=n}var ro={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},Md=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,vd=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,bd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",eh=i=>{let t=new Si({color:"#fff",side:Ne,alphaTest:.5,alphaToCoverage:!0,blending:Ts,blendEquation:sn,blendSrc:Un,blendDst:Rs,blendSrcAlpha:Rs,blendDstAlpha:Un});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,fr,i?{uS:i}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",Md).replace("#include <begin_vertex>",vd).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+bd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},ih=eh(),nh=eh({value:1}),sh=eh({value:0}),pr=new is({depthPacking:ra,side:Ne});pr.onBeforeCompile=i=>{Object.assign(i.uniforms,fr),i.vertexShader=i.vertexShader.replace("#include <common>",Md).replace("#include <begin_vertex>",vd),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+bd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};pr.customProgramCacheKey=()=>"dogad";var uC=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("doku y\xFCklenemedi: "+i)),n.src=i}),fC=null;function Sd(i,t,e,n=1){return fC||=(async()=>{fr.uT=e.time,fr.uS=e.snow,fr.uN=e.night;let[s,r]=await Promise.all([(ua(n)?Us(i,"doga",t):Promise.reject()).catch(h=>(h&&console.warn("HD a\u011Fa\xE7 dokusu a\xE7\u0131lamad\u0131",h),null)),fetch(i+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);if(s)fr.tD.value=s;else{let h=await uC(i+"doga.webp?v="+t),u=n?512:256,f=document.createElement("canvas"),d=f.getContext("2d",{willReadFrequently:!0}),m=h.naturalWidth/8,p=new Uint8Array(u*u*4*16);f.width=f.height=u;for(let I=0;I<16;I++){let x=Math.floor(I/4)*m,y=I%4*m;d.drawImage(h,y+4*m,x,m,m,0,0,u,u);let M=d.getImageData(0,0,u,u).data;d.drawImage(h,y,x,m,m,0,0,u,u);let B=d.getImageData(0,0,u,u).data;for(let _=0;_<u*u*4;_+=4)B[_+3]=M[_];p.set(B,I*u*u*4)}let g=new yn(p,u,u,16);g.format=Ge,g.colorSpace=qe,g.wrapS=g.wrapT=ji,g.minFilter=ni,g.magFilter=Fe,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,fr.tD.value=g}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),A=4+c;for(let h in l){let[u,f]=l[h],d=new Float32Array(u*3),m=new Float32Array(u*3),p=new Float32Array(u),g=new Float32Array(u),I=new Float32Array(u*2);for(let M=0;M<u;M++,A+=16){for(let B=0;B<3;B++)d[M*3+B]=o.getInt16(A+B*2,!0)/16e3,m[M*3+B]=o.getInt8(A+8+B)/127;g[M]=o.getInt16(A+6,!0),p[M]=a[A+11]/255,I[M*2]=o.getInt16(A+12,!0)/2700,I[M*2+1]=o.getInt16(A+14,!0)/2700}let x=new Uint16Array(f);for(let M=0;M<f;M++,A+=2)x[M]=o.getUint16(A,!0);f*2%4&&(A+=2);let y=new di;y.setAttribute("position",new Qe(d,3)),y.setAttribute("normal",new Qe(m,3)),y.setAttribute("uv",new Qe(I,2)),y.setAttribute("kat",new Qe(g,1)),y.setAttribute("ao",new Qe(p,1)),y.setIndex(new Qe(x,1)),no[h]=y}for(let[h,u]of[["buz0","kaya1"],["buz1","sivri1"]])(no[h]=no[u].clone()).attributes.kat.array.fill(14)})()}function gr(i,t,e=!0,n=ih){let s={},r=[],a=new ue,o=new Ze,c=new q(0,1,0),l=new yt;for(let A of i){let h=dr[A[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([A,h[1][Math.floor(t()*h[1].length)]])}for(let A in s){let h=new tn(no[A],n,s[A].length);s[A].forEach(([u,f],d)=>{let m=u[4],p=.92+t()*.18;h.setMatrixAt(d,a.compose(new q(u[1],u[2],u[3]),o.setFromAxisAngle(c,t()*6.283),new q(m*p,m,m*p))),h.setColorAt(d,l.set(f).multiplyScalar((u[6]??1)*1.15))}),h.customDepthMaterial=pr,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}var nl={},wd={},Rd="",Dd="",Qd=(i,t)=>{Rd=i,Dd=t},rh=class{constructor(t,e){Object.assign(this,structuredClone(t.meta)),this.G=e,this.subs=(t.meta.subs||[]).map((n,s)=>({g:{done:()=>Td(e[s+1])},p:new q(...n.p),ax:n.ax,sp:n.sp,m:new ue().fromArray(n.m)})),this.oak||delete this.oak}done(){return Td(this.G[0])}},Td=i=>{let t=new di;for(let e in i.a)t.setAttribute(e,new Qe(i.a[e][0],i.a[e][1],i.a[e][2]));return t.setIndex(new Qe(i.i,1)),t.boundingSphere=i.bs.clone(),i.m>i.a0&&(t.userData.lod=[i.a0,i.m-i.a0]),t.setDrawRange(0,i.a0),t},oh=(i,t)=>i.traverse(e=>{let n=e.geometry&&e.geometry.userData.lod;n&&(t?e.geometry.setDrawRange(n[0],n[1]):e.geometry.setDrawRange(0,n[0]))});function dC(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new Uint8Array(i),r=e.P.map(a=>{let o=a.v,c=w=>{let T=[];for(let N=0;N<w;N++){let z=new Int16Array(o),O=0;for(let U=0;U<o;U++)z[U]=O=O+s[n+U]+(s[n+o+U]<<8)<<16>>16;n+=2*o,T.push(z)}return T},l=w=>{let T=[];for(let N=0;N<w;N++){let z=new Uint8Array(o),O=0;for(let U=0;U<o;U++)z[U]=O=O+s[n+U]&255;n+=o,T.push(z)}return T},A=c(3),h=l(3),u=l(3),f=s.subarray(n,n+=o),d=l(3),m=c(2),p=a.i,g=o>65535?new Uint32Array(p):new Uint16Array(p);for(let w=0,T=-1;w<p;w++){let N=s[n+w]|s[n+p+w]<<8|s[n+2*p+w]<<16,z=T+1-(N>8388607?N-16777216:N);g[w]=z,z>T&&(T=z)}n+=3*p;let I=new Float32Array(o*3),x=new Int8Array(o*4),y=new Float32Array(o*3),M=new Float32Array(o*3),B=new Float32Array(o*3);for(let w=0;w<o;w++){for(let T=0;T<3;T++){let N=w*3+T;I[N]=A[T][w]*a.s,x[w*4+T]=h[T][w];let z=u[T][w]/255;y[N]=z*z*1.6,M[N]=T<2?d[T][w]/100:d[T][w]}B[w*3]=m[0][w]*a.us,B[w*3+1]=m[1][w]*a.us,B[w*3+2]=f[w]}let _={a:{position:[I,3],normal:[x,4,!0],color:[y,3],fx:[M,3],uvm:[B,3]},i:g,a0:a.a??p,m:p},v=new di;return v.setAttribute("position",new Qe(I,3)),v.computeBoundingSphere(),_.bs=v.boundingSphere,_});return{h:e,G:r}}var ah=0,Fd=i=>{ah++;try{return i()}finally{ah--}},fa=i=>{if(globalThis.HAM||ah)return null;let t=nl[i];return t?new rh(t.h,t.G):null},ch=i=>!!nl[i],lh=i=>Promise.all([...new Set(i)].map(t=>nl[t]||(wd[t]||=(async()=>{try{let e=await fetch(Rd+"y/"+t+".y?v="+Dd);if(!e.ok)throw new Error(e.status);let n=await e.arrayBuffer();new Uint8Array(n,0,2)[0]===31&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),nl[t]=dC(n)}catch(e){console.warn("yap\u0131 gelmedi",t,e.message||e),setTimeout(()=>delete wd[t],15e3)}})())));Mi("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");Mi("tas","#949b9f","#7b8287","#949a8e","#7a8073");Mi("arduvaz","#5a6a80","#6d747b");Mi("padavra","#7d6246","#b9714f","#a9684a","#c07a57");Mi("saz","#b0955f","#9c8656","#a78c55");Mi("kumtasi","#e0c49c","#dbbd92","#bf7a60");Mi("siva","#ddd3b6","#d9cdae");Mi("turkuaz","#3f9f9d");Mi("toprakis","#c98467");Mi("saz","#c2a158","#c4a55c");Mi("arduvaz","#3b8a8c");Mi("siva","#c98a6c");Mi("kumtasi","#a2614a");Mi("kaya","#ab6a50","#9c644c","#94604a","#93604a");Mi("altin","#d6a748","#b97f4e");Mi("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");Mi("kabuk","#6e5539");var us=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Ct=Math.PI;var rn=i=>i<1?0:i<4?1:i<8?2:i<13?3:i<18?4:5,dn=(i,t)=>t<2?i.low:t<3?i.low2:i.roof,Jt=(i,t,e=1)=>{let n=[...Ce(i)].map(s=>s*e);return n.m=t==null?Ce(i).m:_e[t],n};var K={arch(i,t,e,n,s,r,a,o,c={}){i.push(t,e,n,a);let l=8,A=r-s/2,h=[];for(let f=0;f<=l;f++){let d=Ct-f/l*Ct;h.push([Math.cos(d)*s/2,A+Math.sin(d)*s/2*(c.pt||1),0])}let u=i.em;i.em=c.em||0,o=Ce(o),i.quad([-s/2,0,0],[s/2,0,0],[s/2,A,0],[-s/2,A,0],o);for(let f=0;f<l;f++)i.tri([0,A,0],h[f+1],h[f],o);if(i.em=u,c.fr){let f=Ce(c.fr),d=c.fw||.1;for(let m=0;m<l;m++)i.beam([h[m][0]*1.08,A+(h[m][1]-A)*1.08,0],[h[m+1][0]*1.08,A+(h[m+1][1]-A)*1.08,0],d,f);for(let m of[-1,1])i.beam([m*s*.54,0,0],[m*s*.54,A,0],d,f)}i.pop()},win(i,t,e,n,s,r,a,o=.5,c=.62){if(e===1&&oe.sPen)return i.kit("sPen",n,s+.02,r,a,[o*.98,c*1.02,.85],{siva:Jt(t.wall,"siva",1.12)});if(e===2&&oe.Window_Wide_Round1){let A=o/1.2,h=c/1.45;return i.kit("Window_Wide_Round1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[A,h,.6])}if(e===0&&oe.Window_Wide_Flat1){let A=o/1.25,h=c/1.4;return i.kit("Window_Wide_Flat1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[A,h,.5])}if(e===1)return K.arch(i,n,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){K.arch(i,n,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),i.push(n,s,r+0,a),i.em=1.5;let A="#3fae52",h=o*.22;i.beam([0,.08,.03],[0,c*1.05,.03],.045,A),i.beam([0,c*.8,.03],[h,c*.55,.03],.04,A),i.beam([0,c*.55,.03],[-h,c*.3,.03],.04,A),i.beam([0,c*.55,.03],[-h,c*.8,.03],.04,A),i.beam([0,c*.3,.03],[h,c*.12,.03],.04,A),i.em=0,i.pop();return}i.push(n,s,r,a),i.em=1,i.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),i.em=0;let l=e===2?t.trim:t.dark;for(let A of[-1,1])i.box(A*o/2,-.04,.03,.08,c+.08,.1,l);i.box(0,-.08,.04,o+.2,.09,.16,l),i.box(0,c,.04,o+.2,.09,.14,l),i.box(0,0,.03,.05,c,.05,l),i.beam([0,.05,.04],[0,c-.05,.04],.04,l),i.pop()},door(i,t,e,n,s,r,a,o=.9,c=1.35){if(e===1&&oe.sKapi){let l=o/1.2;return i.kit("sKapi",n,s,r-.06,a,[l*.92,c*1.05/2.1,.62],{siva:Jt(t.wall,"siva",1.1),ahsap:Jt("#6b4426","ahsap")})}if(e!==1&&oe.Door_1_Round){let l=o/1.12,A=c/2.25;i.push(n,s,r,a),i.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,A,.6]),i.kit("Door_1_Round",-.51*l,0,.04,0,[l,A,.6]),i.pop();return}if(e===1){K.arch(i,n,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}i.push(n,s,r,a);for(let l=0;l<4;l++)i.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])i.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);i.box(0,c,.06,o+.42,.17,.2,t.dark),i.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),i.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),i.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),i.pop()},steps(i,t,e,n,s,r){for(let a=0;a<s;a++)i.box(t,0,e+(s-a)*.28-.14,n,.16*(a+1),.3,r,{j:.08})},banner(i,t,e,n,s=3.2,r=1,a=0){i.beam([e,a,n],[e,a+s,n],.11,t.dark,{n:5}),i.ball(e,a+s+.06,n,.1,t.trim,{d:0}),i.beam([e-.42*r,a+s-.15,n+.02],[e+.42*r,a+s-.15,n+.02],.07,t.dark),K.cloth(i,e,a+s-.18,n+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(i,t,e,n,s,r,a,o){let l=i.kind;i.kind=0;for(let A=0;A<5;A++){let h=A/5,u=(A+1)/5,f=h*.5,d=u*.5,m=s/2,p=e-h*r,g=e-u*r,I=(y,M,B,_,v=g,w=g)=>{i.quad([t+y,v,n+_],[t+M,w,n+_],[t+M,p,n+_],[t+y,p,n+_],B,[d,d,f,f]),i.quad([t+M,w,n-_-.01],[t+y,v,n-_-.01],[t+y,p,n-_-.01],[t+M,p,n-_-.01],B,[d,d,f,f])},x=A===4;I(-m,0,a,.01,x?g+r*.12:g,x?g-r*.1:g),I(0,m,a,.01,x?g-r*.1:g,x?g+r*.12:g),o&&(I(-m,-m+s*.12,o,.02,x?g+r*.12:g,x?g+r*.07:g),I(m-s*.12,m,o,.02,x?g+r*.07:g,x?g+r*.12:g),(A===1||A===2)&&I(-s*.16,s*.16,o,.02))}i.kind=l},flag(i,t,e,n,s,r,a,o=0){i.push(t,e,n,o);let c=4;for(let l=0;l<c;l++){let A=l/c,h=(l+1)/c,u=m=>r/2*(1-m*.85),f=A*.6,d=h*.6;for(let m of[1,-1]){let p=[A*s,-u(A),m*.008],g=[h*s,-u(h),m*.008],I=[h*s,u(h),m*.008],x=[A*s,u(A),m*.008];m>0?i.quad(p,g,I,x,a,[f,d,d,f]):i.quad(g,p,x,I,a,[d,f,f,d])}}i.pop()},barrel(i,t,e,n=1,s=0){if(oe.fici)return i.kit("fici",t,s,e,i.r()*6,n,{ahsap:Jt("#8a5a30","ahsap")});i.lathe(t,s,e,[[.26*n,0],[.32*n,.2*n],[.33*n,.4*n],[.27*n,.68*n],[0,.68*n]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])i.cyl(t,s+r*n,e,.335*n,.335*n,.06*n,9,"#4b4d52")},crate(i,t,e,n=.7,s=0,r=0,a="#a5753f"){if(oe.kasa)return i.kit("kasa",t,r,e,s,n,{ahsap:Jt(a,"ahsap"),duz:Jt("#3a2413")});i.push(t,r,e,s),i.box(0,0,0,n,n,n,a,{j:.1});let o=n/2,c=ae(a,"#3a2413",.45);for(let l of[-1,1]){for(let A of[-1,1])i.box(l*o,0,A*o,.09,n+.02,.09,c);i.box(0,n-.06,l*o,n,.09,.08,c),i.box(0,0,l*o,n,.09,.08,c),i.box(l*o,n-.06,0,.08,.09,n,c)}i.pop()},sack(i,t,e,n=.4,s=0,r="#cdb07c"){if(oe.cuval)return i.kit("cuval",t,s,e,i.r()*6,n*1.45,{kumas:Jt(r,"kumas",1.05),ahsap:Jt("#6d4c2a")});i.ball(t,s+n*.62,e,n*.72,r,{sy:1,d:1,rough:.1,j:.05}),i.cyl(t,s+n*1.18,e,n*.16,n*.3,n*.25,5,ae(r,"#5a4020",.3))},logs(i,t,e,n,s=2.2,r=0,a=.2,o="#8a5c34"){if(oe.tomruk){i.push(t,0,e,r);let h=a,u=n,f=0;for(;u>0;){for(let d=0;d<u;d++){let m=(d-(u-1)/2)*a*2.02,p=(i.r()-.5)*.25;i.push(m,h,p,0,1,0,i.r()*6),i.kit("tomruk",0,0,0,0,[a,a,s],{kabuk:Jt(ae(o,"#5a4029",i.r()*.6),"kabuk",1.05)}),i.pop()}if(h+=a*1.75,u--,++f>5)break}i.pop();return}i.push(t,0,e,r);let c=a,l=n,A=0;for(;l>0;){for(let h=0;h<l;h++){let u=(h-(l-1)/2)*a*2.02,f=(i.r()-.5)*.25;i.push(u,c,-s/2+f,0,1,Ct/2),i.cyl(0,0,0,a,a,s,7,i.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),i.pop()}if(c+=a*1.75,l--,++A>5)break}i.pop()},fence(i,t,e,n=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let A=l/c,h=r[0]+(a[0]-r[0])*A,u=r[1]+(a[1]-r[1])*A;(l<c||s===t.length-2)&&i.box(h,0,u,.13,n*(1+i.r()*.14),.13,e,{j:.15,ry:i.r()})}for(let l of[.36,.72])i.beam([r[0],n*l,r[1]],[a[0],n*(l+(i.r()-.5)*.06),a[1]],.07,i.j(e,.1),{d:.05})}},brazier(i,t,e,n=1,s=1,r=0){if(oe.mangal){i.kit("mangal",t,r,e,i.r()*6,[s,n,s],{demir:Jt("#4a4340","demir"),duz:Jt("#241a16")}),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s]);return}for(let a=0;a<3;a++){let o=a/3*6.283;i.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+n,e+Math.cos(o)*.1*s],.07*s,"#34302f")}i.lathe(t,r+n-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s])},lamp(i,t,e,n,s=0,r=2.1){if(oe.fener){i.kit("fener",e,0,n,s,[1,r/2.1,1],{ahsap:Jt(t.post,"ahsap"),demir:Jt("#33302e","demir"),kaya:Jt(t.stone,"kaya")}),i.push(e,0,n,s),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop();return}i.push(e,0,n,s),i.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),i.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),i.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),i.em=1.4,i.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),i.em=0,i.box(.5,r-.24,0,.28,.07,.28,"#33291f"),i.box(.5,r-.55,0,.25,.06,.25,"#33291f"),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop()},chim(i,t,e,n,s,r,a){i.box(t,e,n,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)i.box(t+(i.r()-.5)*.3*r,e+i.r()*(s-.2),n+(i.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});i.box(t,e+s,n,.72*r,.13,.72*r,ae(a,"#222",.25)),i.box(t,e+s+.1,n,.34*r,.06,.34*r,"#1c1613"),i.smokes.push(i.at(t,e+s+.2,n).toArray())},rocks(i,t,e,n,s,r,a=.4){if(oe.kaya0){for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,A=a*(.55+i.r());i.kit("kaya"+(i.r()*4|0),t+Math.sin(c)*l,A*.2,e+Math.cos(c)*l,i.r()*6.28,[A*1.1,A*.85,A*1.1],{kaya:Jt(ae(r,"#ffffff",i.r()*.12),"kaya",.85+i.r()*.3)})}return}i.with("kaya",()=>{for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,A=a*(.5+i.r());i.ball(t+Math.sin(c)*l,A*.25,e+Math.cos(c)*l,A,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(i,t,e,n,s,r,a=0){s=Math.round(s*.3);let o=i.mat;i.mat=_e.kaya,r=ae(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=i.r()*4|0,A=i.r()-.5,h=.26+i.r()*.3,u=.15+i.r()*.14,f=a+i.r()*Math.max(.01,e-u);l<2?i.box(A*(t-h),f,(l?1:-1)*n/2,h,u,.09,r,{j:.2}):i.box((l===2?1:-1)*t/2,f,A*(n-h),.09,u,h,r,{j:.2})}i.mat=o},rstones(i,t,e,n,s,r=0,a=t){n=Math.round(n*.22);let o=i.mat;i.mat=_e.kaya;for(let c=0;c<n;c++){let l=i.r()*6.283,A=r+i.r()*(e-.2),h=t+(a-t)*(A-r)/e;i.box(Math.sin(l)*h,A,Math.cos(l)*h,.3+i.r()*.34,.16+i.r()*.18,.12,s,{j:.22,ry:l})}i.mat=o},anvil(i,t,e){if(oe.ors)return i.kit("ors",t,0,e,0,1,{demir:Jt("#565b63","demir"),kabuk:Jt("#6d4727","kabuk")});i.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),i.box(t,.42,e,.2,.12,.16,"#3e4249"),i.box(t,.52,e,.56,.14,.2,"#565b63")},rack(i,t,e,n,s){if(oe.silahlik)return i.kit("silahlik",e,0,n,s,1,{ahsap:Jt(t.post,"ahsap",1.1),demir:Jt("#aab2b9","demir")});i.push(e,0,n,s);for(let r of[-1,1])i.box(r*.75,0,0,.1,1.15,.1,t.post);i.box(0,.95,0,1.6,.09,.09,t.post),i.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;i.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?i.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):i.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}i.pop()},target(i,t,e,n){if(oe.hedef)return i.kit("hedef",t,0,e,n,1,{ahsap:Jt("#6d4727","ahsap"),saz:Jt("#c9a45c","saz")});i.push(t,0,e,n);for(let s of[-1,1])i.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");i.push(0,.85,.06,0,1,Ct/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>i.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),i.pop(),i.pop()},dummy(i,t,e,n){i.push(t,0,e,n),i.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),i.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),i.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),i.ball(0,1.42,0,.19,"#d8bb7c"),i.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),i.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),i.pop()},hay(i,t,e,n=1){i.lathe(t,0,e,[[.62*n,0],[.72*n,.3*n],[.52*n,.75*n],[.12*n,1.1*n],[0,1.12*n]],9,"#c4a55c",{rib:1})},bale(i,t,e,n,s=0){i.box(t,s,e,.9,.5,.5,"#c2a158",{ry:n,j:.1}),i.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:n})},horse(i,t,e,n,s="#7a4a28",r){i.push(t,0,e,n,.95);let a=ae(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])i.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),i.box(c,0,l+.02,.12,.12,.14,a);i.push(0,.92,0,0,[.62,.72,1.5]),i.ball(0,0,0,.42,s,{d:1,j:.03}),i.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(i.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),i.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])i.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);i.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),i.beam([0,1.1,-.62],[0,.5,-.86],.12,a),i.pop()},cart(i,t,e,n,s){i.push(t,0,e,n);for(let r of[-1,1])K.wheel(i,r*.62,.42,0,.42);i.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])i.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(i.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),i.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),i.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)K.sack(i,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")K.crate(i,-.2,-.4,.5,.1,.6),K.crate(i,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)i.ball((i.r()-.5)*.7,.72+i.r()*.15,(i.r()-.5)*1.2,.2,s,{d:0,j:.15});i.pop()},wheel(i,t,e,n,s){if(oe.teker)return i.kit("teker",t,e,n,0,[.62,s,s],{ahsap:Jt("#6f4a2a","ahsap"),demir:Jt("#46474b","demir")});i.push(t,e,n,0,1,0,Ct/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;i.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&i.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}i.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),i.pop()},well(i,t,e,n){i.push(e,0,n),i.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),i.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),i.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])i.box(s*.7,.6,0,.12,1.25,.12,t.post);i.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),i.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),i.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),i.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),i.pop()},crenel(i,t,e,n,s,r=.36,a=.3){if(oe.sKren&&Ce(s).m!==_e.kaya){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let A=Math.max(2,Math.round(o/(r+a*1.1)));for(let h=0;h<=A;h++){if(l&&(h===0||h===A))continue;let u=-o/2+h*o/A,f=r/.36;for(let d of[-1,1])i.kit("sKren",l?d*c/2:u,n-.01,l?u:d*c/2,l?Ct/2:0,[f,f,1],{siva:Jt(s,"siva",1.1)})}}return}for(let[o,c,l]of[[t,e,0],[e,t,1]]){let A=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=A;h++){if(l&&(h===0||h===A))continue;let u=-o/2+h*o/A;for(let f of[-1,1])l?i.box(f*c/2,n,u,.2,.3,r,s,{j:.05}):i.box(u,n,f*c/2,r,.3,.2,s,{j:.05})}}},dome(i,t,e,n,s,r,a={}){if(oe.sKubbe&&!i.skel){let A=r==="#d6a748",h=s>1.1,u=A?Se("altin",1.12):r==="#3f9f9d"?Jt("#2f8f95","altin",1.1):r==="#e0c49c"?Jt("#cf9672","siva"):Jt(r),f=i.kind;i.kind=2,i.kit(h?"sKubbe":"sKubbeK",t,e-.02,n,0,[s*.97,s*.97*(a.h||1.05)/1.05,s*.97],{altin:u,siva:Jt(A?"#2f8f95":"#e0c49c","siva")}),i.kind=f;return}if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),i.skel){i.cyl(t,e-.02,n,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=i.kind;i.kind=2,s>.5&&i.cyl(t,e-.02,n,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let A=0;A<=9;A++){let h=A/9,u=s*Math.cos(h*Ct/2)*(1+.1*Math.sin(h*Ct)*(a.on??1));c.push([A===9?0:u,l*Math.sin(h*Ct/2)+(h>.7?(h-.7)*s*.5:0)])}i.lathe(t,e,n,c,a.n||18,r,{rib:a.rib??1}),i.beam([t,e+l+s*.12,n],[t,e+l+s*.12+.34*Math.sqrt(s),n],.06,"#d6a748"),i.ball(t,e+l+s*.15+.14,n,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),i.kind=o},finial(i,t,e,n,s,r){if(oe.kEjder)return i.kit("kEjder",t-.1*s,e-.1,n,s<0?Ct:0,.92,{ahsap:Jt(r.trim,"ahsap"),altin:Se("altin")});let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)i.beam([t+a[o][0]*s,e+a[o][1],n],[t+a[o+1][0]*s,e+a[o+1][1],n],.17-o*.03,r.trim);i.beam([t+.34*s,e+.74,n],[t+.2*s,e+1.02,n],.07,r.trim)},antler(i,t,e,n,s,r=0){if(oe.yBoynuz)return i.kit("yBoynuz",t,e,n,r,s,{siva:Jt("#cdb893","siva")});i.push(t,e,n,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)i.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,A,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])i.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+A)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}i.pop()},awning(i,t,e,n,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(i.skel)return;i.push(e,0,n,o);for(let d of[-1,1])i.beam([d*(s/2-.06),0,r/2],[d*(s/2-.06),a,r/2],.1,t.dark,{n:5});let A=i.kind;i.kind=4;let h=6,u=4,f=d=>a+.55*(1-d)-.22*Math.sin(d*Ct);for(let d=0;d<h;d++)for(let m=0;m<u;m++){let p=-s/2+d*s/h,g=p+s/h,I=m/u,x=(m+1)/u,y=-r/2+I*r*1.06,M=-r/2+x*r*1.06,B=d%2?c:l;i.quad([p,f(x),M],[g,f(x),M],[g,f(I),y],[p,f(I),y],B),i.quad([g,f(x)-.03,M],[p,f(x)-.03,M],[p,f(I)-.03,y],[g,f(I)-.03,y],ae(B,"#2a1c10",.5))}i.kind=A,i.pop()},pot(i,t,e,n=1,s="#b8734f",r=0){if(oe.kup)return i.kit("kup",t,r,e,i.r()*6,n,{ksiva:Jt(s,"siva")});i.with("siva",()=>{i.lathe(t,r,e,[[.18*n,0],[.34*n,.22*n],[.36*n,.42*n],[.24*n,.62*n],[.27*n,.72*n],[.2*n,.72*n],[.17*n,.6*n]],10,s)})},shield(i,t,e,n,s="#8a5a3c"){if(oe.kalkan){i.push(t,.42,e,n,1,Ct/2-.28),i.kit("kalkan",0,0,0,0,.96,{boya:Jt(s),demir:Jt("#8d949a","demir")}),i.pop();return}i.push(t,.42,e,n,1,Ct/2-.28),i.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),i.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),i.ball(0,.08,0,.11,"#aab0b5",{d:0}),i.pop()},low(i,t,e,n=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);i.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,n,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);i.with("kaya",()=>{for(let A=0;A<l;A++)i.box(r[0]+(a[0]-r[0])*(A+.5)/l,n-.04,r[1]+(a[1]-r[1])*(A+.5)/l,.54,.16+i.r()*.1,.58,ae(t.stone,"#7f9a58",.3*i.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)i.box(s[0],0,s[1],.72,n+.5,.72,t.stone,{j:.05}),i.with("kaya",()=>i.box(s[0],n+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(i,t,e,n,s,r){let a="#efe6cd",o="#d6a748",c=i.kind;i.push(e,0,n),i.kind=4;let l=8;i.with("kumas",()=>{for(let A=0;A<l;A++){let h=A/l*6.283,u=(A+1)/l*6.283,f=(d,m,p)=>[Math.sin(d)*m,p,Math.cos(d)*m];A!==l-1&&i.quad(f(h,s*1.05,0),f(u,s*1.05,0),f(u,s*.92,r*.55),f(h,s*.92,r*.55),A%2?a:ae(a,"#c9b58a",.25)),i.quad(f(h,s*1.12,r*.52),f(u,s*1.12,r*.52),f(u,s*.3,r*.88),f(h,s*.3,r*.88),A%2?a:ae(a,"#c9b58a",.25)),i.tri(f(h,s*.3,r*.88),f(u,s*.3,r*.88),[0,r*1.15,0],Ce(a)),i.quad(f(h,s*1.13,r*.42),f(u,s*1.13,r*.42),f(u,s*1.13,r*.54),f(h,s*1.13,r*.54),"#c89a42")}}),i.kind=0,i.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),i.beam([0,r,0],[0,r*1.35,0],.06,t.dark),i.ball(0,r*1.38,0,.08,o,{d:0}),i.kind=c,i.pop()},scaf(i,t,e,n){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])i.beam([a*e*.92,0,o],[a*e*.92,n,o],.12,r,{n:5});for(let o of[n*.42,n*.82])i.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});i.beam([a*e*.92,.1,-e*.5],[a*e*.92,n*.8,e*.75],.08,r)}K.logs(i,-e*.45,e*1.02,4,2,1.5,.16),i.with("kaya",()=>{for(let a=0;a<7;a++)i.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])i.workers.push([a*e*.55,e*(a?.92:1.15),Ct+a*.5,1])},tree(i,t,e,n,s){if(i.skel)return;i.oak=[...i.at(t,e-.95,n).toArray(),7.6*s]},rune(i,t,e,n,s,r){if(oe.yRun)return i.kit("yRun",e,0,n,r,[1,s/1.9,1],{kaya:Jt(t.stone,"kaya")});i.push(e,0,n,r),i.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=i.em;i.em=1.5;for(let o=0;o<3;o++)i.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),i.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});i.em=a,i.pop()}},sl=(i,t)=>{let e=[...i];return e.m=_e[t],e},hh=i=>i<2?sl([.2,.115,.062],"kkiremit"):i<3?sl([.235,.1,.062],"kkiremit"):sl([.098,.142,.205],"kkiremit"),pC={4:3.42,6:4.62,8:5.66},da;function rl(i,t,e,n,s,r,a,o,c,l={}){let A=i;da&&(i={kit:(m,p,g,I,x,y)=>A.kit(m,p,g,I,x,y,da)});let h=t/a/2,u=n/3.06,f=Math.min(h,.75),d=r?"UnevenBrick":"Plaster";for(let m=0;m<a;m++){let p=(m+.5)*t/a-t/2,g=o(m),I=[h,u,f];if(g==="kapi"){i.kit("Wall_"+d+"_Door_Flat",p,e,s,0,I);let x=[Math.min(h*1.15,.62),u,f];i.kit("DoorFrame_Flat_WoodDark",p,e,s,0,x),i.kit("Door_1_Flat",p-.51*x[0],e,s+.02,0,x)}else g==="pen"?(i.kit("Wall_"+d+"_Window_Wide_Flat",p,e,s,0,I),i.kit("Window_Wide_Flat1",p,e,s,0,I),l.kep&&i.kit("WindowShutters_Wide_Flat_Open",p,e,s-.1*f,0,[h*.78,u,f])):g==="kemer"?(i.kit("Wall_"+d+"_Window_Wide_Round",p,e,s,0,I),i.kit("Window_Wide_Round1",p,e,s,0,I)):g==="kemerkapi"?(i.kit("Wall_"+d+"_Door_Round",p,e,s,0,I),i.kit("DoorFrame_Round_WoodDark",p,e,s,0,I),i.kit("Door_1_Round",p-.51*h,e,s+.02,0,I)):i.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+d+"_Straight",p,e,s,0,I)}}function gC(i,t,e,n,s,r,a={}){let o=a.sp||(n<3?4:n<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,u)=>Math.abs(u-o*e/n)<Math.abs(h-o*e/n)?u:h),A=s/pC[o];if(i.skel){i.gable(0,t,0,e,n,s,"#5a6a80",{e:.3});return}i.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Ct/2,[n/o,A,e/l],{kkiremit:hh(r)});for(let h of[-1,1])i.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*Ct/2,[n/o,A,.6])}function mC(i,t,e,n,s,r,a){let o=a.base??.4,c=i.r,l=a.fl||(r>2.95?2:1),A=r/l,h=Math.max(1,Math.round(n/1.45)),u=Math.max(1,Math.round(s/1.45));if(o&&i.with("kmoloz",()=>{i.box(0,0,0,n+.26,o,s+.26,Se("kmoloz",.95),{j:.03}),i.with("kpervaz",()=>{for(let g of[-1,1])i.box(0,o-.1,g*(s/2+.06),n+.36,.12,.2,Se("kpervaz",1.05),{j:.03}),i.box(g*(n/2+.06),o-.1,0,.2,.12,s+.36,Se("kpervaz",1.05),{j:.03})})}),i.box(0,o,0,n-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let f=a.door===0?-1:IC(Math.round(((a.dx||0)+n/2)/n*h-.5),h);for(let g=0;g<l;g++){let I=a.tas??(g===0&&e>2&&(l>1||r>1.9)),x=o+g*A,y=g&&!a.duz?.1:0,M=n+y*2,B=s+y*2;for(let[v,w,T,N,z]of[[M,h,B/2,0,1],[M,h,B/2,Ct,0],[B,u,M/2,Ct/2,0],[B,u,M/2,-Ct/2,2]]){let O=(w-1)/2,U=c()*9|0;i.push(0,0,0,N),rl(i,v,x,A,T,I,w,Y=>g===0&&z===1&&Y===f?"kapi":g===0&&z===2&&a.gd?Math.abs(Y-O)<.6?"kemerkapi":"duz":a.win===0?w>2&&Y===0?"L":w>2&&Y===w-1?"R":"izgara":w>2&&(Y===0||Y===w-1)?g||w>3&&(Y+U)%2?Y?"R":"L":"pen":w<3?w===1||(Y+U)%2?"pen":"izgara":Math.abs(Y-O)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&z===1}),i.pop()}let _=Math.min(1,A/2.2);for(let v of[-1,1])for(let w of[-1,1])i.kit("Corner_ExteriorWide_Wood",v*M/2,x,w*B/2,0,[.85*_,A/3,.85*_]);y&&i.with("kahsap",()=>{for(let v of[-1,1]){i.box(0,x-.1,v*B/2,M+.16,.16,.18,Se("kahsap",.9),{j:.04}),i.box(v*M/2,x-.1,0,.18,.16,B+.16,Se("kahsap",.9),{j:.04});let w=Math.max(2,h);for(let T=0;T<=w;T++)i.beam([(T/w-.5)*n,x-.42,v*(s/2+.02)],[(T/w-.5)*n,x-.08,v*(B/2+.04)],.1,Se("kahsap",.8))}})}let d=o+r,m=l>1&&!a.duz?.2:0,p=(a.rh??s*.62)*1.12;if(!a.noroof){if(gC(i,d,n+m,s+m,p,e,a),e>2&&!a.nofin)for(let g of a.fin?[a.fin]:[-1,1])K.finial(i,g*(n/2+.32),d+p+.02,0,g,t);if(e>3&&n>4&&a.cum!==0&&!i.skel)for(let g of n>5.5?[-.24,.24]:[0])i.kit("Roof_Dormer_RoundTile",g*n,d+p*.2,s*.3,-Ct/2,[s*.2,s*.2,s*.2],{kkiremit:hh(e)})}o>.3&&f>=0&&K.steps(i,(f+.5)*n/h-n/2,s/2+.08,1.3,2,t.stone),a.chim&&(i.kit("Prop_Chimney2",n*.28,o+r*.6,-s*.22,0,[.62,(r*.4+p*.95)/3,.62]),i.smokes.push(i.at(n*.28,o+r+p*.98,-s*.22).toArray()))}var IC=(i,t)=>Math.max(0,Math.min(t-1,i));function CC(i,t,e,n,s,r){let a=n*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));i.with("kmoloz",()=>{i.box(0,0,0,a+.42,.45,a+.42,Se("kmoloz",.9),{j:.03}),i.box(0,.4,0,a,o-.4,a,Se("kmoloz",1),{j:.02,tp:.96})}),i.with("kpervaz",()=>{for(let f of[-1,1])for(let d of[-1,1])for(let m=0;m<o/.36;m++)i.box(f*a/2*.985,.42+m*.36,d*a/2*.985,m%2?.4:.26,.33,m%2?.26:.4,Se("kpervaz",1.02),{j:.08})});for(let f=0;f<4;f++)for(let d=0;d<c;d++)(f+d)%2===0&&!(r.door&&f===0&&d===0)&&(i.push(0,0,0,f*Ct/2),K.win(i,t,0,0,.7+(d+.35)*(o-.6)/c,a/2*.985,0,.4,.55),i.pop());let l=a*1.24,A=Math.max(1.1,s*.3);i.with("kahsap",()=>{for(let f=0;f<4;f++){i.push(0,0,0,f*Ct/2);for(let d of[-.42,0,.42])i.beam([d*a,o-.5,a/2*.95],[d*l,o+.04,l/2],.13,Se("kahsap",.8));i.pop()}i.box(0,o-.02,0,l+.1,.16,l+.1,Se("kahsap",.85),{j:.03})}),i.box(0,o+.1,0,l-.25,A,l-.25,"#1d130c",{j:0});for(let f=0;f<4;f++)i.push(0,0,0,f*Ct/2),rl(i,l,o+.12,A,l/2,0,l>2.7?2:1,()=>"pen"),i.pop();for(let f of[-1,1])for(let d of[-1,1])i.kit("Corner_ExteriorWide_Wood",f*l/2,o+.12,d*l/2,0,[.7,A/3,.7]);let h=o+.12+A,u=l/4.1;i.skel?i.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Ct/4}):i.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[u,u*.8,u],{kkiremit:hh(e)}),i.beam([0,h+3*u,0],[0,h+5.4*u+.9,0],.08,t.dark),K.flag(i,0,h+5.4*u+.65,0,1,.5,t.ban,.4),K.cloth(i,0,o-.35,a/2+.04,n*.62,s*.34,t.ban,t.gold),r.fire!==0&&i.lamps.push([...i.at(0,o+A*.5,0).toArray(),1.1])}var Ld={get kmoloz(){return sl([.3,.29,.245],"kmoloz")}};function ao(i,t,e,n,s,r,a,o={}){da=Ld;let c=2*t*Math.tan(Ct/s)*1.01;for(let l=0;l<s;l++){let A=l/s*2*Ct;if(i.push(0,0,0,A),rl(i,c,e,n,t,r,1,()=>a(l),0,{}),i.pop(),o.direk!==0){let h=A+Ct/s,u=t/Math.cos(Ct/s);i.with("kahsap",()=>i.box(Math.sin(h)*u,e-.02,Math.cos(h)*u,o.dk||.22,n+.04,o.dk||.22,Se("kahsap",.72),{ry:h,j:.05}))}}da=null}function _C(i,t,e,n,s,r,a,o){let c=(n+s)/4,l=n/(2*c),A=s/(2*c),h=r*.9,u=a.base??.4,f=c>3,d=f?14:c>1.7?10:8;if(i.push(0,0,0,0,[l,1,A]),i.with("kmoloz",()=>i.cyl(0,0,0,c+.34,c+.22,u,18,Se("kmoloz",.88),{cap:1,j:.04})),ao(i,c*.985,u,h,d,1,m=>{if(m===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let p=Math.min(m,d-m);return p===(f?2:1)+(d<10,0)||p===(f?5:3)?"kemer":"duz"},{dk:f?.32:.22}),i.with("kahsap",()=>{i.cyl(0,u+h-.1,0,c+.2,c+.2,.2,d,Se("kahsap",.8),{rot:Ct/d});for(let m=0;m<d*2;m++){let p=(m+.5)/d*Ct,g=c+.5;i.beam([Math.sin(p)*c*.9,u+h+.02,Math.cos(p)*c*.9],[Math.sin(p)*g,u+h-.12,Math.cos(p)*g],.11,Se("kahsap",.75))}}),!a.noroof){let m=a.rh??c*.82;i.croof(0,u+h+.02,0,c+.72,m*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),i.cyl(0,u+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),i.with("kmoloz",()=>i.cyl(0,u+h+m-.1,0,c*.25,c*.2,.32,9,Se("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&i.smokes.push(i.at(0,u+h+m+.3,0).toArray())}if(i.pop(),a.door!==0&&!a.open){let m=s/2+.1;i.em=1.5;for(let p of[-1,1])i.beam([p*.16,u+h*.84,m+.02],[0,u+h*.96,m+.02],.045,"#3fae52");i.em=0,u>.3&&K.steps(i,0,m+.02,1.3,2,t.stone)}}function EC(i,t,e,n,s,r,a,o){da=Ld;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,A=c+l,h=Math.max(1,Math.round(n/1.4)),u=Math.max(1,Math.round(s/1.4)),f=l>2.9?2:1,d=t.dark;if(i.with("kmoloz",()=>i.box(0,0,0,n+.3,c,s+.3,Se("kmoloz",.9),{j:.04})),i.with("kpervaz",()=>{for(let p of[-1,1])i.box(0,c-.1,p*(s/2+.08),n+.4,.12,.2,Se("kpervaz",1),{j:.03}),i.box(p*(n/2+.08),c-.1,0,.2,.12,s+.4,Se("kpervaz",1),{j:.03})}),!a.open){let p=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/n*h+(h-1)/2))),g=l*(f>1?.5:1);for(let I=0;I<f;I++)for(let[x,y,M,B,_]of[[n,h,s/2,0,1],[n,h,s/2,Ct,0],[s,u,n/2,Ct/2,2],[s,u,n/2,-Ct/2,2]]){let v=(y-1)/2;i.push(0,0,0,B),rl(i,x,c+I*g,g,M,I?0:1,y,w=>!I&&_===1&&w===p?"kemerkapi":a.win===0?"duz":I?(w+_)%2?"kemer":"izgara":_===2?Math.abs(w-v)<.6?"kemer":"duz":(w-Math.max(p,0))%2?"kemer":"duz",0,{}),i.pop()}if(p>=0){let I=(p+.5)*n/h-n/2;i.em=1.5;for(let x of[-1,1])i.beam([I+x*.16,c+g*.86,s/2+.12],[I,c+g*.97,s/2+.12],.045,"#3fae52");i.em=0,c>.3&&K.steps(i,I,s/2+.1,1.3,2,t.stone)}}i.with("kahsap",()=>{let p=Se("kahsap",.74);for(let g of[-1,1])for(let I of[-1,1])i.box(g*n/2,c,I*s/2,.3,l,.3,p,{j:.05});for(let g of[-1,1]){i.box(0,A-.14,g*s/2,n+.3,.2,.24,p,{j:.04}),i.box(g*n/2,A-.14,0,.24,.2,s+.3,p,{j:.04});for(let x=1;x<h;x++)a.open||i.box(-n/2+x*n/h,c,g*(s/2+.02),.17,l,.16,p,{j:.06});let I=Math.max(3,h*2);for(let x=0;x<=I;x++)i.beam([(x/I-.5)*n,A+.08,g*s*.4],[(x/I-.5)*n,A-.12,g*(s/2+.42)],.1,p)}});let m=(a.rh??s*.5)*1.25;if(!a.noroof){for(let p of[-1,1])i.with("ksiva",()=>i.gfill(p*(n/2-.03),A,0,s,m,Se("ksiva",.98),p)),i.with("kahsap",()=>{let g=Se("kahsap",.74);for(let I of[-1,1])i.beam([p*(n/2+.02),A,I*s*.27],[p*(n/2+.02),A+m*.8,0],.14,g),i.beam([p*(n/2+.02),A+m*.36,I*s*.3],[p*(n/2+.02),A+m*.36,0],.13,g);i.box(p*(n/2+.02),A,0,.16,m,.16,g)});i.gable(0,A,0,n,s,m,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&K.antler(i,n/2+.5,A+m+.05,0,.66,Ct/2)}a.chim&&i.kit("Prop_Chimney2",n*.28,A+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&i.smokes.push(i.at(n*.28,A+(a.rh??s*.5)*.3+2,-s*.16).toArray()),da=null}function He(i,t,e,n,s,r,a,o,c,l={}){if(i.push(s,l.y||0,r,l.ry||0),e===0&&oe.Wall_Plaster_Straight){mC(i,t,l.t??n,a,o,c,l),i.pop();return}let A=dn(t,l.t??n),h=l.base??.4;if(e===2&&oe.Wall_Plaster_Straight){(l.long??a/o>1.18?EC:_C)(i,t,l.t??n,a,o,c,l,A),i.pop();return}if(e===0){h&&(i.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),K.stones(i,a+.24,h,o+.24,(a+o)*5|0,t.stone));let m=Math.max(3,Math.round(c/.34)),p=c/m,g=Ce("#2a1a0f");if(i.box(0,h,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let y=0;y<m;y++){let M=ae(t.wood,t.wood2,i.r()),B=h+y*p;for(let _ of[-1,1])i.box(0,B+.015,_*(o/2-.06),a+(y%2?.3:0),p-.03,.16,M,{j:.09}),i.box(_*(a/2-.06),B+.015,0,.16,p-.03,o+(y%2?0:.3),M,{j:.09})}for(let y of[-1,1])for(let M of[-1,1])i.box(y*a/2,h,M*o/2,.26,c+.05,.26,t.dark,{j:.1});let I=l.rh??o*.62,x=h+c;if(!l.noroof){for(let y of[-1,1]){i.gfill(y*(a/2-.02),x,0,o,I,t.wood2,y);for(let M=0;M<4;M++){let B=(M-1.5)*o/5;i.box(y*(a/2+.02),x,B,.06,Math.max(.1,I*(1-Math.abs(B)/(o/2))-.08),.07,t.dark)}i.box(y*(a/2+.02),x-.06,0,.14,.16,o,t.dark)}if(i.gable(0,x,0,a,o,I,A,{trim:n>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),n>2&&!l.nofin)for(let y of[-1,1])K.finial(i,y*(a/2+.4),x+I+.1,0,y,t)}}else if(e===1){let m=t.wall;i.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),i.box(0,h,0,a,c,o,m,{tp:.96,j:.03});for(let g=0;g<0;g++){let I=i.r()*4|0,x=i.r()-.5,y=.3+i.r()*.3,M=h+i.r()*(c-.3),B=1-.04*(M-h)/c;I<2?i.box(x*(a-y)*B,M,(I?1:-1)*o/2*B,y,.17,.05,m,{j:.14}):i.box((I===2?1:-1)*a/2*B,M,x*(o-y)*B,.05,.17,y,m,{j:.14})}let p=h+c;if(!l.open){let g=Math.round(a/.8);for(let I=0;I<g;I++)for(let x of[1])i.beam([(I-(g-1)/2)*.8,p-.5,x*o/2*.9],[(I-(g-1)/2)*.8,p-.5,x*(o/2+.22)],.13,t.wood,{n:5})}if(i.box(0,p-.3,0,a*.963+.06,.3,o*.963+.06,n>2?t.trim:t.acc,{j:.02}),i.box(0,p-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),i.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){i.box(0,p+.02,0,a*.96,.1,o*.96,ae(m,"#8a5f36",.3),{j:.02}),i.push(0,0,0);for(let[g,I,x,y]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])i.box(g*(a*.48-.1),p,I*(o*.48-.1),x,.32,y,m,{j:.04});if(n>1&&!l.nocren&&K.crenel(i,a*.96-.2,o*.96-.2,p+.3,m),i.pop(),oe.sKorn&&!i.skel){for(let[g,I,x,y]of[[0,o*.48,0,a*.96],[0,-o*.48,Ct,a*.96],[a*.48,0,Ct/2,o*.96],[-a*.48,0,-Ct/2,o*.96]]){let M=Math.max(1,Math.round(y));i.push(g,p-.06,I,x);for(let B=0;B<M;B++)i.kit("sKorn",(B-(M-1)/2)*y/M,0,0,0,[y/M,.9,.9],{siva:Jt(t.wall,"siva",1.1)});i.pop()}if(n>1&&a>3&&o>2.6&&i.kit("sRuz",-a*.3,p,-o*.26,0,[.72,.6,.72],{siva:Jt(t.wall,"siva",1.08)}),n>2&&a>3.6&&l.win!==0){let g=p+.1;i.push(a*.2,g,o*.06),K.awning(i,t,0,0,a*.3,o*.4,.95,0,t.ban,"#f3e6c6"),i.with("kumas",()=>{i.box(0,.01,o*.05,a*.24,.025,o*.3,"#a8432f",{j:0}),i.box(0,.02,o*.05,a*.2,.025,o*.24,"#d99a2b",{j:0})}),K.pot(i,-a*.2,o*.12,.6),K.pot(i,-a*.25,-o*.02,.45,"#a8653f"),i.pop()}n>2&&c>2.4&&l.win!==0&&l.cum!==0&&i.kit("sBalk",a*.3,h+c*.44,o/2*.98,0,[.92,Math.min(.92,c*.34),.85],{ahsap:Jt("#7a4e2c","ahsap")})}}}else if(l.long??a/o>1.18){let m=Math.max(h,.5);i.box(0,0,0,a+.2,m,o+.2,t.stone,{j:.04}),K.stones(i,a+.2,m,o+.2,30,t.stone);let p=h+c-m;l.open||i.box(0,m,0,a-.06,p,o-.06,t.wall,{j:.02});let g=t.dark,I=m,x=m+p;for(let B of[-1,1])for(let _ of[-1,1])i.box(B*a/2,I,_*o/2,.24,p,.24,g);let y=Math.max(2,Math.round(a/1.5));for(let B of[-1,1]){for(let _ of[I,x-.16,I+p*.5])_!==I+p*.5&&(i.box(0,_,B*o/2,a+.12,.17,.16,g),i.box(B*a/2,_,0,.16,.17,o+.12,g));for(let _=1;_<y;_++)i.box(-a/2+_*a/y,I,B*o/2,.15,p,.13,g);for(let _ of[-1,1])i.beam([_*(a/2-.1),I+.1,B*o/2],[_*(a/2-a/y+.1),x-.1,B*o/2],.12,g),i.beam([B*a/2,I+.1,_*(o/2-.1)],[B*a/2,x-.1,_*.2],.12,g)}let M=(l.rh??o*.5)*1.25;if(!l.noroof){for(let B of[-1,1]){i.gfill(B*(a/2-.03),x,0,o,M,t.wall,B);for(let _ of[-1,1])i.beam([B*a/2,x,_*o*.25],[B*a/2,x+M*.75,0],.12,g);i.box(B*a/2,x,0,.14,M,.14,g),i.box(B*(a/2+.01),x-.05,0,.17,.18,o+.1,g)}i.gable(0,x,0,a,o,M,A,{trim:t.trim,e:.5,sag:-.12,ex:.55}),n>2&&!l.nofin&&K.antler(i,a/2+.45,x+M+.05,0,.62,Ct/2)}}else{let m=(a+o)/4,p=a/(2*m),g=o/(2*m);i.push(0,0,0,0,[p,1,g]);let I=c*.9;i.cyl(0,0,0,m+.12,m,h+I,16,t.stone,{j:.1}),l.open||K.rstones(i,m+.06,h+I,m*24|0,t.stone,0,m);for(let x=0;x<12;x++){let y=(x+.5)/12*6.283;i.box(Math.sin(y)*(m+.02),h*.3,Math.cos(y)*(m+.02),.2,h*.7+I,.2,t.dark,{ry:y,j:.1})}if(i.cyl(0,h+I-.06,0,m+.16,m+.16,.16,16,t.wood2),!l.noroof){let x=l.rh??m*.82;i.croof(0,h+I+.02,0,m+.62,x,Math.round(m*9),A,{r1:m*.22,bell:1,kind:3,j:.16}),i.cyl(0,h+I-.05,0,m+.7,m+.66,.12,18,n>2?t.trim:t.wood2,{cap:0}),i.cyl(0,h+I+x-.1,0,m*.25,m*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&i.smokes.push(i.at(0,h+I+x+.3,0).toArray())}i.pop()}let u=e===2&&(l.long??a/o>1.18),f=u?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,d=h;if(l.door!==0&&!l.open&&(K.door(i,t,e,l.dx||0,e===2&&!u?.1:d,f,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&K.steps(i,l.dx||0,f-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let m=d+c*.42,p=Math.min(.55,c*.3);if(e===2&&!u)for(let g of[-.95,.95,-1.75,1.75])K.win(i,t,e,Math.sin(g)*(a/2+.08),m,Math.cos(g)*(o/2+.08),g,p,p*1.1);else{let g=Math.floor((a-1.4)/1.5),I=l.fl||1;for(let x=0;x<I;x++)for(let y=0;y<g;y++){let M=y%2?1:-1,B=M*(1.1+(y>>1)*1.45);Math.abs(B)<a/2-.3&&K.win(i,t,e,B,d+c/I*(x+.4),f,0,p,p*1.15)}for(let x of[-1,1])for(let y=0;y<I;y++)o>2&&K.win(i,t,e,x*(a/2+.03)*(e===1?.985:1),d+c/I*(y+.4),0,x*Ct/2,p,p*1.15)}}l.chim&&(e!==2||u)&&K.chim(i,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),i.pop()}function Vn(i,t,e,n,s,r,a,o,c={}){if(i.push(s,c.y||0,r),e===0&&oe.Wall_Plaster_Straight){CC(i,t,n,a,o,c),c.door&&K.door(i,t,0,0,.05,a*.97,0,.8,1.3),i.pop();return}if(e===0){i.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),K.stones(i,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,A=o*.2;for(let h of[-1,1])for(let u of[-1,1])i.beam([h*l,A,u*l],[h*l*.82,o,u*l*.82],.2,t.dark);for(let h=0;h<3;h++){let u=A+(o-A)*h/3,f=A+(o-A)*(h+1)/3,d=1-.18*h/3,m=1-.18*(h+1)/3;for(let[p,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let I=(x,y,M)=>p?[g*l*M,y,x*l*M]:[x*l*M,y,g*l*M];i.beam(I(-1,u,d),I(1,f,m),.1,t.wood2),i.beam(I(1,u,d),I(-1,f,m),.1,t.wood2),i.beam(I(-1,f,m),I(1,f,m),.13,t.wood)}}i.box(0,A,0,l*1.86,o-A,l*1.86,t.wall,{tp:.82,j:.02}),i.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let u of[-1,1])i.box(h*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])i.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),i.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});i.croof(0,o+1.5,0,a*2.15,a*1.05,4,dn(t,n),{n:4,rot:Ct/4});for(let h=0;h<4;h++){let u=Ct/4+h*Ct/2;i.beam([Math.sin(u)*a*2.28,o+1.52,Math.cos(u)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}i.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),K.flag(i,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),K.cloth(i,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&K.brazier(i,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),A=a*1.25;i.box(0,0,0,A*2.1,.45,A*2.1,t.stone2,{j:.03}),i.box(0,.3,0,A*2,l,A*2,t.wall,{tp:.97,j:.02}),i.box(0,l+.28,0,A*2.06,.12,A*2.06,t.wall),K.crenel(i,A*1.85,A*1.85,l+.4,t.wall,.3,.22);for(let u=0;u<4;u++)K.win(i,t,e,Math.sin(u*Ct/2)*A*1,l*.62,Math.cos(u*Ct/2)*A*1,u*Ct/2,.34,.45);let h=a*.78;i.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:Ct/8});for(let u=0;u<4;u++)K.win(i,t,e,Math.sin(u*Ct/2)*h*.86,o*.74,Math.cos(u*Ct/2)*h*.86,u*Ct/2,.3,.42);i.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:Ct/8});for(let u=0;u<16;u++){let f=u/16*6.283;i.cyl(Math.sin(f)*h*1.22,o+.38,Math.cos(f)*h*1.22,.05,.05,.34,5,t.wall)}i.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:Ct/8,bot:1});for(let u=0;u<8;u++){let f=u/8*6.283;i.cyl(Math.sin(f)*h*.8,o+.7,Math.cos(f)*h*.8,.09,.08,1.05,6,t.wall)}i.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),i.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),K.dome(i,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(i.fires.push([...i.at(0,o+.8,0).toArray(),.5]),i.lamps.push([...i.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,A=t.dark;if(oe.Wall_Plaster_Straight){i.with("kmoloz",()=>{i.cyl(0,0,0,a*1.22,a*1.1,.35,12,Se("kmoloz",.85),{cap:1,j:.04}),i.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,Se("kmoloz",.9),{cap:1,j:.04})});let u=Math.max(1,Math.round((l-.3)/1.5));for(let f=0;f<u;f++)ao(i,a*1.02,.3+f*(l-.3)/u,(l-.3)/u,8,1,d=>d===0&&!f&&c.door?"kemerkapi":(d+f)%4===2?"kemer":"duz",{direk:0})}else i.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),K.rstones(i,a*1.1,l,60,t.stone,0,a*.96);for(let u=0;u<4;u++){let f=Ct/4+u*Ct/2,d=Math.sin(f),m=Math.cos(f);i.beam([d*a*1.75,-.1,m*a*1.75],[d*a*1.32,o*.45,m*a*1.32],.3,"#6e5539",{n:6,tp:.8}),i.beam([d*a*1.32,o*.43,m*a*1.32],[d*a*1.42,o,m*a*1.42],.24,"#6e5539",{n:6});let p=f+Ct/2;i.beam([d*a*1.34,o*.5,m*a*1.34],[Math.sin(p)*a*1.38,o*.92,Math.cos(p)*a*1.38],.13,t.wood,{n:5}),i.beam([Math.sin(p)*a*1.34,o*.5,Math.cos(p)*a*1.34],[d*a*1.38,o*.92,m*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;i.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let u of[-1,1]){i.box(0,o+.14,u*h*1.1,h*2.3,.5,.1,t.wood),i.box(u*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),i.box(0,o+.62,u*h*1.1,h*2.4,.1,.16,A),i.box(u*h*1.1,o+.62,0,.16,.1,h*2.4,A);for(let f of[-1,1])i.box(u*h,o,f*h,.16,1.75,.16,A)}c.fire!==0&&K.brazier(i,0,0,.35,1.1,o+.14),i.croof(0,o+1.65,0,h*1.95,h*1.35,4,dn(t,n),{n:4,rot:Ct/4}),n>1&&K.antler(i,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&oe.Wall_Plaster_Straight)&&K.door(i,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),i.pop()}var xC={main(i,t,e,n){i.push(0,.02,-.8);let s=.8+n*.056;if(i.push(0,0,0,0,s),e===0){let r=n>2?4.2:2.6,a=n>2?2:1;if(He(i,t,0,n,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),i.push(0,0,2.7,Ct/2),He(i,t,0,n,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0,fin:-1}),i.pop(),K.steps(i,0,4.35,2.4,3,t.stone),n>2&&(i.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),i.with("kahsap",()=>{i.box(0,.52+r/2,4.5,3,.1,.8,Se("kahsap",.85));for(let o of[-1.3,1.3])i.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,Se("kahsap",.8))})),i.push(0,r+1.75,4.56,0,1,Ct/2),i.with("kumas",()=>i.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),i.cyl(0,-.02,0,.47,.47,.08,6,t.gold),i.pop(),n>1)for(let o of[-1,1])K.cloth(i,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(n>3)for(let o of[-1,1])i.push(o*5.2,0,.3,Ct/2),He(i,t,0,n,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),i.pop();if(n>4)for(let o of[-1,1])Vn(i,t,0,n,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=n>2?10:7,a=n>2?7.4:5.6,o=(h,u,f,d,m)=>{if(oe.sPan){for(let p=0;p<d;p++)i.push(h,.5,u,f),i.kit("sPan",(p-(d-1)/2)*m,.02,0,0,[m/1.2,1.76/1.98,1],{siva:Jt(t.wall,"siva",1.12)}),i.pop();return}for(let p=0;p<d;p++){let g=(p-(d-1)/2)*m;i.push(h,.5,u,f),K.arch(i,g,0,.03,m*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let I of[-1,1])i.cyl(g+I*m*.42,0,.1,.1,.08,1.15,7,t.wall);i.pop()}},c=(h,u,f,d)=>{if(oe.sFen)return i.kit("sFen",h,f,u,0,d*1.12,{siva:Jt(t.wall,"siva",1.12),altin:Se("altin",1.12)});i.push(h,f,u,0,d),i.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let m=0;m<4;m++)K.arch(i,Math.sin(m*Ct/2)*.5,.15,Math.cos(m*Ct/2)*.5,.3,.6,m*Ct/2,"#3b2a1d",{em:.25});i.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),K.dome(i,0,1.06,0,.56,t.gold,{n:12}),i.pop()};i.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),i.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),i.box(0,2.3,0,r+.07,.36,a+.07,t.trim),i.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,u,f,d]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])i.box(h,2.86,u,f,.22,d,t.wall);let l=n>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(n>2?0:1),1.15),o(h*r/2,0,h*Ct/2,n>2?5:4,1.2);if(i.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),i.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),i.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),oe.sKapi){i.kit("sKapi",0,.5,a/2+.42,0,[1.36,1.3,1.2],{siva:Jt(t.wall,"siva",1.12),ahsap:Jt("#6b4426","ahsap")});for(let[h,u,f,d]of[[0,a/2+.02,0,r],[0,-a/2-.02,Ct,r],[r/2+.02,0,Ct/2,a],[-r/2-.02,0,-Ct/2,a]]){let m=Math.round(d);i.push(h,2.62,u,f);for(let p=0;p<m;p++){let g=(p-(m-1)/2)*d/m;!f&&Math.abs(g)<1.8||i.kit("sKorn",g,0,0,0,[d/m,1,1.1],{siva:Jt(t.wall,"siva",1.12)})}i.pop()}K.crenel(i,r+.1,a+.1,3.05,t.wall,.34,.2);for(let h of[-1,1])i.kit("sRuz",h*(r/2-2.5),2.8,-a/2+.95,0,[.8,.62,.8],{siva:Jt(t.wall,"siva",1.1)})}else K.arch(i,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),K.arch(i,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2});K.steps(i,0,a/2+.5,2.8,3,t.stone),i.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),i.box(0,3.95,-.2,5.07,.32,4.47,t.trim),i.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let A=4.4;i.cyl(0,A,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)K.arch(i,Math.sin(h*.6283)*1.98,A+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(K.dome(i,0,A+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][n],t.gold,{n:26,h:1.1}),n>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(n>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),i.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),K.dome(i,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(n>3)for(let h of[-1,1])for(let u of[-2,1.6])c(h*2.1,u,4.38,.85);if(n>4)for(let h of[-1,1])Vn(i,t,1,n,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])K.palmPot(i,h*2,a/2+1.1),K.palmPot(i,h*4.2,a/2+.8)}else{He(i,t,2,n,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Ct/2,4.1,0],[-Ct/2,-4.1,0]]){i.push(a,0,o,r),i.push(0,0,0,Ct/2),i.gable(0,2,0,2.6,2.7,1.5,dn(t,n),{trim:t.trim,pole:0,e:.35}),i.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),i.pop();for(let c of[-1,1])i.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),i.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);i.em=1.4,K.arch(i,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),i.em=0,K.steps(i,0,1.2,2,3,t.stone),n>1&&K.antler(i,0,3.45,1.45,1),i.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;i.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&i.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}i.kind=3,i.with("yosun",()=>i.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),i.kind=0,K.tree(i,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][n]);for(let r of[-1,1])for(let a=0;a<(n>2?3:1);a++)K.rune(i,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(n>4)for(let r of[-1,1])Vn(i,t,2,n,r*5.7,-3.2,.95,3.8,{})}i.pop(),i.pop();for(let r of[-1,1])K.brazier(i,r*3.1,6.6,1.05,1.15,0),n>1&&K.banner(i,t,r*4.4,5.3,3.8,1.15,0),n>3&&K.banner(i,t,r*6,3.4,3.8,1.15,0)},palace(i,t,e,n){let s=.78+n*.05;if(i.push(0,0,0,0,s),e===0){He(i,t,0,n,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),i.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])i.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)i.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);i.box(-.6,2.95,2.8,3,.09,.1,t.dark),Vn(i,t,0,n,2.9,-.3,.95,n>2?5.4:3.8,{}),n>3&&(i.push(-3.9,0,.2,Ct/2),He(i,t,0,n,0,0,3.6,2.4,1.8,{door:0}),i.pop())}else if(e===1){He(i,t,1,n,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),i.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;oe.sKol?i.kit("sKol",a,.5,2.4,0,1,{siva:Jt("#f1dcb4","siva",1.05)}):(i.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),i.box(a,2.35,2.4,.36,.14,.36,t.trim),i.box(a,.5,2.4,.34,.12,.34,t.trim))}if(i.box(0,2.48,1.9,5.5,.22,1.5,t.wall),i.box(0,2.7,1.9,5.6,.1,1.6,t.trim),K.arch(i,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),K.steps(i,0,2.8,2.2,3,t.stone),K.dome(i,0,3.7,-.6,1.25,t.trim,{n:18}),n>2)for(let r of[-1,1])i.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),K.dome(i,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else He(i,t,2,n,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Vn(i,t,2,n,2.3,-.8,1.25,n>2?5.6:4,{fire:n>3?1:0}),n>2&&He(i,t,2,n,-3.4,1.4,2.4,2.4,1.5,{});if(i.pop(),n>1)for(let r of[-1,1])K.banner(i,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])K.lamp(i,t,r*3.4,3.2,r<0?0:Ct)},tower(i,t,e,n){Vn(i,t,e,n,0,0,1.15+n*.06,3.6+n*.75,{door:1}),K.barrel(i,1.7,.8),K.crate(i,-1.7,.7,.6,.3),n>2&&K.banner(i,t,-1.5,1.7,2.6,.8)},acad(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),He(i,t,e,n,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=n>2?4.2:3;e===0?(i.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),K.push,i.push(2.7,0,-.4),K.rstones(i,1.22,r,34,t.stone,0,1.12),i.pop(),i.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(i.push(2.7,0,-.4),i.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&oe.Wall_Plaster_Straight?(ao(i,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),ao(i,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):K.rstones(i,1.22,r,24,e===1?t.wall:t.stone,0,1.1),i.pop(),i.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)K.win(i,t,e,2.7+Math.sin(c*Ct/2+.3)*1.2,r*.62,-.4+Math.cos(c*Ct/2+.3)*1.2,c*Ct/2+.3,.36,.5);let a=i.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,A,h)=>{a.push(0,0,0,0,1,l,A);for(let u=0;u<18;u++){let f=u/18*6.283,d=(u+1)/18*6.283;a.beam([Math.sin(f)*c,0,Math.cos(f)*c],[Math.sin(d)*c,0,Math.cos(d)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Ct/2,0,"#c9912f"),o(.82,.5,Ct/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),i.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),i.pop(),i.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])i.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);i.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),i.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),i.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),K.lamp(i,t,1.4,2.9,0),n>2&&K.banner(i,t,-3.3,1.8,2.7,.85)},embassy(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),He(i,t,e,n,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])i.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});i.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),i.push(0,0,0),i.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,dn(t,n),{}),i.pop()}i.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+n;a++){let o=-1.15+a*2.3/(1+n),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;i.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),i.ball(c,3.45,l,.1,t.trim,{d:0}),K.flag(i,c,3,l,1.15,.75,r[a%6],.25)}K.lamp(i,t,-1.6,3,Ct)},market(i,t,e,n){let s=2+n,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];n>2&&(i.push(0,0,-1.9,0,.72),He(i,t,e,n,0,0,4.6,2.8,2.2,{}),i.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;i.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let u of[-1,1])for(let f of[-1,1])i.box(u*.75,0,f*.5,.09,f<0?1.9:1.5,.09,t.dark);i.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),i.box(0,.66,.45,1.6,.07,.6,t.wood);let A=i.kind;i.kind=4;for(let u=0;u<6;u++){let f=-.95+u*.3167,d=f+.3167;i.quad([f,1.42,.95],[d,1.42,.95],[d,2.05,-.6],[f,2.05,-.6],l[u%2]),i.quad([d,1.38,.95],[f,1.38,.95],[f,2.01,-.6],[d,2.01,-.6],ae(l[u%2],"#000",.4)),i.quad([f,1.2,.97],[d,1.2,.97],[d,1.42,.95],[f,1.42,.95],l[u%2])}i.kind=A;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)i.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,h,{d:0,j:.2});i.pop()}K.crate(i,-1,1.1,.55,.4),K.barrel(i,.9,1.2,.9),K.sack(i,.2,1.6,.36),K.sack(i,-.25,1.3,.32),n>1&&K.cart(i,.1,3.2,.7,"#c07a35"),K.lamp(i,t,-3.3,1.6,0)},smith(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),He(i,t,e,n,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){i.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),K.dome(i,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])i.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),i.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),i.smokes.push(i.at(r,4.4,-1.6).toArray())}if(e===1){i.push(1.9,0,.2),i.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])i.box(a*.7,0,o,.3,.5,.3,"#8a8177");i.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),i.with("altin",()=>i.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),K.arch(i,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),i.fires.push([...i.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];i.with("altin",()=>{for(let a=0;a<3;a++)i.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),i.pop(),K.awning(i,t,3.1,-1,1.7,1.9,1.7,Ct/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])K.pot(i,a,o,c,c>1?"#a8653f":"#b8734f")}else{i.push(1.8,0,-.7),i.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),K.stones(i,2.2,.85,1.9,34,t.stone),i.em=2.2,i.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&i.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),i.em=0;for(let r=0;r<12;r++)i.ball((i.r()-.5)*1.1,.9,.35+(i.r()-.5)*.7,.11,"#2a2220",{d:0});i.box(0,.85,-.6,1.9,1.1,.7,t.stone2),i.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),K.chim(i,0,2.4,-.45,1.3+n*.22,1.3,t.stone),e!==2&&i.fires.push([...i.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])i.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(K.arch(i,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),i.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,dn(t,n)),i.pop(),e===0)K.shield(i,3.3,1.2,.5),K.shield(i,3.6,.4,.8,"#a8432f");else{K.rune(i,t,-2.9,2.2,1.7,.4),i.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])i.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}i.pop(),K.anvil(i,1.3,1.9),i.workers.push([1.3,2.5,Ct,1]),K.barrel(i,2.7,2,.95),e!==1&&K.rack(i,t,-1.3,2.4,.1),n>2&&(e===0&&K.rack(i,t,-2.9,1.7,.7),i.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),i.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),He(i,t,e,n,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),n>3&&He(i,t,e,n,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0,fin:1}),i.pop();let r=2+n*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?K.crate(i,c,l,.62,i.r()):K.barrel(i,c,l),a>5&&K.crate(i,c-o*.1,l,.5,i.r(),.62)}K.logs(i,-3,.5,Math.min(4,1+n),2,0),e===1&&(K.awning(i,t,2.9,2.4,2.4,1.6,1.5,0),K.pot(i,-2.9,2.2,1.1)),n>1&&K.cart(i,.4,3.4,1.1,"c")},gran(i,t,e,n){let s=Math.min(4,1+Math.ceil(n/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+n*.05,A=a?1.9:2.5+n*.16;i.push(o,0,c);for(let h=0;h<6;h++){let u=h/6*6.283;i.beam([Math.sin(u)*l*.8,0,Math.cos(u)*l*.8],[Math.sin(u)*l*.8,.6,Math.cos(u)*l*.8],.2,t.dark)}if(i.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let u=h/14*6.283;i.box(Math.sin(u)*l,.69,Math.cos(u)*l,l*.46,A,.14,t.wood2,{ry:u,j:.16})}i.cyl(0,.69,0,l,l,A,12,t.dark);for(let h of[.3,.72])i.cyl(0,.69+A*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else i.cyl(0,.69,0,l,l*(e===1?.9:1),A,14,e===1?t.wall:t.stone,{j:.05}),e===2&&oe.Wall_Plaster_Straight?ao(i,l*1.02,.69,A,8,1,()=>"duz",{dk:.16}):e===2?K.rstones(i,l+.02,A,34,t.stone,.69):i.cyl(0,.69+A*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?K.dome(i,0,.69+A,0,l*.95,t.wall,{n:14}):i.croof(0,.66+A,0,l+.5,l*1.15,16,dn(t,n),{bell:1,kind:e===2?3:1}),K.door(i,t,e,0,.75,l+.08,0,.6,.95),i.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),i.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let u=h/5;i.beam([-.22,.72*(1-u),l+.1+.85*u],[.22,.72*(1-u),l+.1+.85*u],.06,t.wood)}i.pop()}for(let a=0;a<2+n;a++)K.sack(i,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);n>1&&K.cart(i,-1.7,3,-.8,"g")},barr(i,t,e,n){let s=.82+n*.04;if(e===1){i.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+n*.12,l=(h,u,f,d)=>{i.push(h,0,u,d),i.box(0,0,0,f,.42,.74,t.stone2),i.box(0,.4,0,f,c,.62,t.wall,{j:.02}),i.box(0,.4+c,.22,f,.22,.16,t.wall);let m=Math.round(f/.62);for(let p=0;p<m;p++)i.box(-f/2+(p+.5)*f/m,.62+c,.22,.32,.28,.2,t.wall,{j:.04});i.pop()},A=(h,u,f,d)=>{i.push(h,0,u),i.box(0,0,0,f*2+.14,.5,f*2+.14,t.stone2),i.box(0,.45,0,f*2,d,f*2,t.wall,{tp:.97,j:.02}),i.box(0,d+.4,0,f*2+.12,.14,f*2+.12,t.wall),K.crenel(i,f*1.9,f*1.9,d+.5,t.wall,.32,.24);for(let m=0;m<4;m++)K.win(i,t,1,Math.sin(m*Ct/2)*f*.99,d*.62,Math.cos(m*Ct/2)*f*.99,m*Ct/2,.38,.5);i.pop()};l(0,a,2*r,Ct),l(-r,(a+o)/2,o-a,-Ct/2),l(r,(a+o)/2,o-a,Ct/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);A(-1.6,-3,1.5,n>2?4.3:3);for(let h of[-1,1])A(h*r,o,.85,c+.8),A(h*r,a,n>1?1:.8,c+1.1);i.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),K.arch(i,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),i.box(0,c+1.35,o,2.85,.13,1.15,t.wall),K.crenel(i,2.6,.9,c+1.45,t.wall),K.tent(i,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])K.cloth(i,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");K.dummy(i,-2.6,1.2,.3),K.target(i,3.4,1.7,-.6),K.rack(i,t,-.6,.2,.1),i.pop(),i.workers.push([-1.8*s,1.5*s,-1.2,1]),K.brazier(i,1.7,4.4,.9);return}if(e===2){i.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;i.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){i.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])i.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}i.vault(0,.55,0,r,a,o,t.roof,t.trim),i.push(.4,0,a/2-.1),i.push(0,0,0,Ct/2),i.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),i.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),i.pop();for(let c of[-1,1])i.box(c*.8,0,.7,.2,2,.2,t.dark);K.arch(i,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),K.steps(i,0,.75,1.5,2,t.stone),i.push(0,2.35,.82,0,1,Ct/2),i.em=1.5,i.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),i.em=0,i.pop(),i.pop();for(let c of[-2,2.3])K.win(i,t,2,c,1.05,a/2+.02,0,.5,.6);i.pop(),K.low(i,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),K.low(i,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),K.target(i,3.5,.1,-.55),K.target(i,3.6,1.3,-.7),n>1&&K.target(i,3.5,2.5,-.9),K.dummy(i,-2.6,2.4,.3),K.rack(i,t,-.9,1.3,.1),K.banner(i,t,-1.2,4.7,2.9,.9),n>1&&K.banner(i,t,4.3,-.3,3.2,.9),i.workers.push([1.6,2.4,1.2,1]),n>3&&Vn(i,t,2,n,-4,-3,.85,4,{});return}if(i.push(0,0,0,0,s),He(i,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),i.push(-.6,3.5,-.65,Ct/2),i.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),i.gfill(-.75,0,0,1.3,.8,t.wood,-1),i.pop(),n>1&&(i.push(-4.2,0,-1.8,0),i.box(0,0,0,1.4,.4,2.4,t.stone2),i.box(0,.4,0,1.3,1.3,2.3,t.wood),i.push(0,0,0,-Ct/2),i.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),i.pop(),i.pop()),n>2&&Vn(i,t,0,1,3.8,-2,.85,4,{}),n>1)for(let r of[-2.4,1.3])K.cloth(i,r,2.5,.02,.55,1.5,t.ban,t.gold);if(i.pop(),K.fence(i,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),K.fence(i,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),K.dummy(i,-2.9,1.7,.3),K.dummy(i,-1.7,2.6,-.2),K.target(i,3.2,1,-.5),n>1&&K.target(i,2,.9,-.2),K.rack(i,t,.3,.9,0),n>2&&K.rack(i,t,-3.3,3.2,.7),i.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),K.brazier(i,3.6,3.2,.9),n>1)for(let r of[-1,1])K.banner(i,t,r*1.05,4.3,2.9,.85)},stab(i,t,e,n){let s=2+Math.ceil(n/2),r=s*1.35;i.push(0,0,-1.7,0,.95),i.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;i.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),i.box(c,0,.95,.2,2.05,.2,t.dark),i.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;i.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&K.horse(i,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),i.box(c,.75,.98,1.1,.1,.08,t.wood2)}i.gable(0,2,0,r+.3,2.5,1.25,dn(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])i.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);i.pop(),K.fence(i,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),K.horse(i,-1.7,1.9,1.1,"#96602e"),n>2&&K.horse(i,1.7,2.1,-.7,"#3b2a20"),n>1&&K.hay(i,3,.6,.95),K.bale(i,-3.1,.5,.4),K.bale(i,-3.2,1.1,.1),i.box(.2,0,3.1,1.5,.36,.5,t.wood2),i.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(i,t,e,n){let s=.85+n*.04;i.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])i.box(r,0,a,.24,2.3,.24,t.dark);i.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),i.box(-2,0,-.6,.14,1.4,1.6,t.wood2),i.gable(0,2.3,0,4.4,3.2,1.6,dn(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])i.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);i.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])i.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);if(K.wheel(i,-.4,.95,-.5,.3),K.wheel(i,1.4,.5,-1.1,.5),i.pop(),i.push(1.9,0,1.6,-.5,.95+n*.05),oe.mancinik)i.kit("mancinik",0,0,0,0,1,{ahsap:Jt(t.wood,"ahsap",1.1),demir:Jt("#5a5e64","demir"),saz:Jt("#c0a570","duz"),kaya:Jt("#8b8f92","kaya")});else{for(let r of[-1,1]){i.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])K.wheel(i,r*.78,.42,a,.42);i.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),i.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}i.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),i.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),i.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),i.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),i.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),i.box(0,.75,.85,.6,.5,.5,"#5e5f62")}i.pop(),K.logs(i,-3.2,2,Math.min(4,2+(n>>1)),2.2,.3),i.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])i.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),i.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(i.workers.push([-.6,3.1,Ct,1]),n>3){i.push(3.4,0,-1.4,.2),i.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])K.wheel(i,r*.6,.34,a,.34);i.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),i.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),i.pop()}},cranny(i,t,e,n){let s=.8+n*.06;i.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";i.kind=e===2?3:1,i.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>i.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),i.kind=0,K.rocks(i,0,-.4,9,2.4,t.stone2,.5),i.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),K.push,i.push(0,0,1.2),K.stones(i,2,1.7,.9,30,t.stone),i.pop(),i.box(0,1.65,1.35,2.4,.26,1.2,t.stone),K.door(i,t,0,0,.05,1.68,0,1,1.35),i.pop(),K.barrel(i,1.7,1.4,.8),K.lamp(i,t,-1.6,1.7,Ct,1.6),n>2&&K.crate(i,1.9,.5,.5,.5)},treas(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),e===0?He(i,t,0,n,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(He(i,t,1,n,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),K.dome(i,0,3.2,-.4,1.2,t.gold,{n:18})):He(i,t,2,n,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),n>1)for(let a of[-1,1])for(let o of[-1.9,1.2])i.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),i.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),n>3&&(e===1?K.dome(i,a*2.05,3.2,o,.5,t.gold,{n:12}):i.croof(a*2.05,3.15,o,.62,.7,8,dn(t,n)));i.pop(),i.kind=2;let r=14+n*14;i.lathe(-1.9,0,2.5,[[.6+n*.05,0],[.4+n*.04,.2+n*.02],[.12,.4+n*.05],[0,.44+n*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=i.r()*6.28,c=Math.sqrt(i.r())*(.7+n*.06),l=Math.max(.02,(.42+n*.05)*(1-c/(.62+n*.05)));i.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,i.j("#f5c53c",.15),{cap:1})}i.kind=0,i.push(1.7,0,2.5,-.3),i.box(0,0,0,.95,.42,.6,"#7a4a26"),i.kind=2,i.box(0,.4,0,.82,.1,.48,"#f0bd38"),i.kind=0,i.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])i.box(a*.4,0,.01,.08,.44,.64,t.trim);i.pop();for(let a of[-1,1])K.brazier(i,a*1.05,2.3,.85,.8)},rally(i,t,e,n){i.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:ae(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;i.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;i.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}i.em=1.6,i.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),i.em=0,i.fires.push([...i.at(0,.3,0).toArray(),1.7+n*.12]),i.smokes.push(i.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;i.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),i.push(-.55,.16,0,0,1,0,-Ct/2),i.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop()}let s=1+n;for(let r=0;r<s;r++){let a=Ct+(r-(s-1)/2)*.52;K.banner(i,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,n-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;i.push(o,0,c,a+Ct);let l=i.kind;i.kind=4;let A=r%2?"#e8dcc0":t.ban,h=.95,u=1.15,f=1.5;for(let d of[-1,1]){let m=[d*h,0,u],p=[d*h,0,-u],g=[0,f,-u],I=[0,f,u];i.quad(m,p,g,I,i.j(A,.03)),i.quad(I,g,p,m,i.j(A,.03))}i.tri([h,0,-u],[0,f,-u],[-h,0,-u],ae(A,"#000",.2)),i.tri([-h,0,u],[-.18,0,u],[0,f,u],Ce(A)),i.tri([.18,0,u],[h,0,u],[0,f,u],Ce(A)),i.tri([-.18,0,u-.02],[.18,0,u-.02],[0,f,u-.02],Ce("#2a1c12")),i.kind=l,i.pop()}},trap(i,t,e,n){i.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),i.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+n*3;s++){let r=i.r()*6.28,a=Math.sqrt(i.r())*1.2;i.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+i.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;i.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(i,t,e,n){let s=.85+n*.04;i.push(0,0,0,0,s),He(i,t,e,n,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),i.pop();let r=i.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,A=1.55;r.beam([a,Math.sin(c)*A,Math.cos(c)*A],[a,Math.sin(l)*A,Math.cos(l)*A],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*A,Math.cos(c)*A],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}i.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),i.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),K.logs(i,2.4,1.6,Math.min(5,2+n),2.4,.15),n>1&&K.logs(i,.2,3,Math.min(4,1+n),2,1.6,.17),i.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),i.box(1.6,0,3.4,.9,.5,.5,t.dark),i.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),i.push(1.7,.6,3.4,0,1,0,Ct/2),i.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),i.pop(),i.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)i.cyl(-1.4+i.r()*1.5,0,2+i.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(i,t,e,n){for(let s=0;s<12;s++)i.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])i.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});i.push(1.6,0,-1,0,.7+n*.035),He(i,t,e===1?1:e,n,0,0,2.8,2.4,1.6,{}),i.pop(),i.push(-.5,0,-1),i.beam([0,0,0],[0,3,0],.26,t.dark),i.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),i.beam([0,2,0],[-1,3.1,0],.1,t.dark),i.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),i.push(-1.6,1.2,-.8,0,1,Ct/2),i.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop(),K.logs(i,1.7,1.9,Math.min(5,2+n),2.6,1.5),n>2&&K.logs(i,2.9,-.3,3,2,.2),i.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)i.push(-3.4-s*.36,-.42,2.2,0,1,Ct/2),i.cyl(0,0,0,.17,.17,2.6,6,i.j("#8a5c34",.1),{cap:1,bot:1}),i.pop();K.lamp(i,t,-5.6,1.1,Ct,1.7)},f2(i,t,e,n){let s="#a2614a";i.push(-.8,0,-.6,0,.85+n*.04),i.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),K.rstones(i,1.55,.8,30,"#ab6a50"),K.arch(i,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),i.fires.push([...i.at(0,.15,1.55).toArray(),.6]),i.smokes.push(i.at(0,3.2,0).toArray()),i.pop();let r=(a,o,c,l)=>{i.push(a,0,o,l);for(let A=0;A<c;A++)for(let h=0;h<4;h++)for(let u=0;u<2;u++)i.box((h-1.5)*.34,A*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});i.pop()};r(1.6,.4,2+n,.1),r(1.9,1.7,1+n,-.2),n>2&&r(.4,2.3,n,.4),i.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])i.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);i.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,dn(t,n),{kind:e===2?3:1}),r(2.4,-1.6,3,0),i.workers.push([.6,1.1,1.8,1])},f3(i,t,e,n){i.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),i.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),i.push(0,0,0);for(let s of[-1,1])i.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),i.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);i.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),i.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),i.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),i.pop(),i.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),i.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;i.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}i.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1,d:2}),i.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1,d:2}),K.cart(i,1.2,3.1,1.3,"#9c644c"),n>1&&(i.push(-2.6,0,-2,.4,.6+n*.03),He(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop()),i.workers.push([2.2,1.6,1,1]);for(let s=0;s<n;s++)i.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(i,t,e,n){let s=e===1?"#b98a58":"#75777a";i.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])oe.kaya0?i.kit("kaya"+(r*7+o*3+40|0)%4,r,a,o,r*2+o,c*1.04,{kaya:Jt(s,"kaya")}):i.with("kaya",()=>i.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));i.kind=0,i.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])i.box(r*.95,0,1.15,.28,2,.28,t.dark);i.box(0,1.95,1.15,2.5,.3,.34,t.dark),i.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),i.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),i.em=1.2,i.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),i.em=0,i.lamps.push([...i.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])i.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)i.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);i.push(0,.1,2.7),i.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])i.push(r*.38,.16,a,0,1,0,Ct/2),i.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),i.pop();for(let r=0;r<9;r++)oe.cevher?i.kit(r%3?"kaya"+r%4:"cevher",(i.r()-.5)*.6,.74,(i.r()-.5)*.8,i.r()*6,.2,{kaya:Jt("#6f7f92","kaya"),boya:Jt("#c4d0dc","demir",1.1)}):i.ball((i.r()-.5)*.6,.76,(i.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});i.pop();for(let r=0;r<4+n*3;r++){let a=1.9+(i.r()-.5)*1.1,o=.15+i.r()*.15*n,c=1.9+(i.r()-.5)*1.1;oe.cevher?i.kit(r%3?"kaya"+r%4:"cevher",a,o,c,i.r()*6,.27,{kaya:Jt("#6d7c8f","kaya"),boya:Jt("#c4d0dc","demir",1.1)}):i.ball(a,o,c,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15})}i.workers.push([-1.6,1.8,2.8,1]),n>2&&(i.push(-2.8,0,1.7,.4,.55),He(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop())},f5(i,t,e,n){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];i.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,A=-2.7+o*1.05,h=l+(i.r()-.5)*.2,u=a+i.r()*.45;if(oe.blok0){let f=Math.max(1,Math.round(u/.85));for(let d=0;d<f;d++)i.kit("blok"+(i.r()*3|0),h+(i.r()-.5)*.08,-.2+d*u/f,A+(i.r()-.5)*.1,(i.r()<.5?0:Ct)+(i.r()-.5)*.08,[1.24,u/f+.02,1.25],{kaya:Jt(s,"kaya",.9+i.r()*.2)})}else i.box(h,-.2,A,1.24,u,1.25,s,{j:.08})}}),i.kind=0,K.rocks(i,0,.9,10,3,s,.35);for(let a=0;a<2+n*2;a++)oe.blok0?i.kit("blok"+a%3,-1.9+a%4*.8,(a/4|0)*.5,2.3,(i.r()-.5)*.1,[.72,.49,.6],{kaya:Jt(ae(s,"#ffffff",.18),"kaya")}):i.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,ae(s,"#fff",.18),{j:.06,ry:(i.r()-.5)*.1});i.push(2.3,0,1.1,-.5),i.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])i.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);i.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),i.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),i.box(-1.85,1.45,0,.6,.45,.5,ae(s,"#fff",.2)),K.wheel(i,.1,1,.25,.5),i.pop(),i.workers.push([-.4,1.5,Ct,1],[.9,1.8,2.6,1]),n>2&&K.cart(i,.8,3.3,1.4,s)},f6(i,t,e,n){Ah(i,t,e,n,4.4,3.4,0)},f7(i,t,e,n){Ah(i,t,e,n,4.2,3.4,1)},f8(i,t,e,n){Ah(i,t,e,n,4.4,3.2,2)}};K.palmPot=(i,t,e)=>{i.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let n=0;n<7;n++){let s=n*.9;i.beam([t,.4,e],[t+Math.sin(s)*.5,.95+n%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function Ah(i,t,e,n,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",A=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];i.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,u=.55+n*.09;for(let d=0;d<h;d++){let m=-c+.95+d*(c*2-1.3)/(h-1);if(i.box(0,.04,m,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08}),oe.ekin0){{let g=a===2?1:.95,I=Math.round(o*2/g);for(let x=0;x<I;x++){let y=-o+.6+x*(o*2-1.2)/(I-1);if(a===0&&y<-o+3.2&&m<-c+3||a===1&&y>-1.9&&y<3.8&&m<-c+3.2)continue;let M=Jt(ae(A[0],A[1],i.r()),"duz",1.05),B=Jt(ae(ae(A[0],A[1],i.r()),l,.42),"duz");i.kit(a===2?"ekin1":"ekin0",y,.06,m,(i.r()-.5)*.7+(i.r()<.5?Ct:0),[1.12,(.62+n*.075)*(.88+i.r()*.24),a===2?.8:.85],{e1:B,e2:a===2?Jt("#c4622c","duz"):M})}}continue}let p=Math.round(o*2/.26*u);for(let g=0;g<p;g++){let I=-o+.25+(g+i.r()*.7)*(o*2-.5)/p;if(a===0&&I<-o+3&&m<-c+3||a===1&&I>-1.7&&I<3.6&&m<-c+3.2)continue;let x=(.55+n*.06)*(.8+i.r()*.4),y=i.r()*3,M=Math.cos(y)*.13,B=Math.sin(y)*.13,_=ae(A[0],A[1],i.r()),v=ae(_,l,.5);for(let[w,T]of[[M,B],[-B,M]]){let N=[I-w,.1,m-T],z=[I+w,.1,m+T],O=[I+w*1.25,.1+x,m+T*1.25],U=[I-w*1.25,.1+x,m-T*1.25],Y=[0,1,.25],it=i.ao,L=i.kind;i.ao=0,i.kind=2,i.tri(N,z,O,[v,v,_],Y,Y,Y,[0,0,.28]),i.tri(N,O,U,[v,_,_],Y,Y,Y,[0,.28,.28]),i.tri(z,N,U,[v,v,_],Y,Y,Y,[0,0,.28]),i.tri(z,U,O,[v,_,_],Y,Y,Y,[0,.28,.28]),i.ao=it,i.kind=L}}}if(K.fence(i,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),K.fence(i,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)i.push(-o+1.3,0,-c+1.1,.2,.62+n*.03),He(i,t,e,n,0,0,3.2,2.7,1.7,{chim:1}),i.pop(),K.hay(i,o-.8,-c+.5,1);else if(a===1){let d=2.7+n*.3;i.push(0,0,-c+1.2),e===0?i.cyl(0,0,0,1.25,.85,d,8,t.wood2,{j:.12}):(i.cyl(0,0,0,1.3,.9,d,12,t.wall,{j:.04}),e===2&&K.rstones(i,1.28,d,40,t.stone,0,.9)),K.door(i,t,e,0,0,1.22,0,.7,1.15),K.win(i,t,e,0,d*.6,1.05,0,.36,.45),e===1?K.dome(i,0,d,0,.95,t.trim,{n:12}):i.croof(0,d-.05,0,1.2,1.2,12,dn(t,n),{bell:1,kind:e===2?3:1});let m=i.sub([0,d*.97,1.35],[0,0,1],.7);for(let p=0;p<4;p++){m.push(0,0,0,0,1,0,p*Ct/2+.3),m.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let I=0;I<6;I++)m.box(.24,.55+I*.3,.02,.5,.05,.04,t.wood);let g=m.kind;m.kind=4,m.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),m.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),m.kind=g,m.pop()}if(m.ball(0,0,.05,.16,t.trim,{d:0}),i.beam([0,d*.97,.6],[0,d*.97,1.35],.16,t.dark,{n:6}),n>2){if(i.push(2.5,0,.1),e===0){for(let p=0;p<12;p++){let g=p/12*6.283;i.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}i.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let p of[.5,1.5])i.cyl(0,p,0,.89,.89,.11,12,t.dark);i.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)i.cyl(0,0,0,.82,.8,.6,14,t.stone2),i.cyl(0,.6,0,.8,.78,1.8,14,t.wall),i.cyl(0,2.1,0,.81,.81,.3,14,t.acc),K.dome(i,0,2.4,0,.78,t.wall,{n:14});else{for(let p=0;p<4;p++){let g=p*1.571+.8;i.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}i.with("saz",()=>i.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),i.croof(0,2.25,0,1.15,.65,12,t.low2)}i.pop()}i.pop()}else for(let d=0;d<2+(n>>1);d++)K.hay(i,o-.9-d*1.3,-c+.4,.8);let f=a===1?2.6:1.2;i.beam([f,0,.6],[f,1.7,.6],.08,t.dark),i.beam([f-.55,1.2,.6],[f+.55,1.2,.6],.07,t.dark),i.box(f,.7,.6,.42,.62,.26,t.acc,{tp:.8}),i.box(f-.42,1.08,.6,.4,.2,.18,t.acc),i.box(f+.42,1.08,.6,.4,.2,.18,t.acc),i.ball(f,1.55,.6,.18,"#d8bb7c"),i.cyl(f,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),i.cyl(f,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),i.workers.push([-1.2,c-.4,2.6,1]),n>1&&K.sack(i,1.5,c+.9,.36)}function yC(i,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;i.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),i.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}i.box(0,0,e*.4,.1,1,.1,t.post),i.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),i.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),i.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),K.logs(i,-e*.35,-e*.1,2,1.4,.5,.13),K.crate(i,e*.4,-.2,.45,.3)}function oo(i,t,e,n,s){let r=!s&&rn(e)&&fa(`${i}_${t}_${rn(e)}`);if(r)return r;let a=us[t],o=new Oi(i.length*31+i.charCodeAt(0)*7+i.charCodeAt(i.length-1)+t*101);o.workers=[],o.subs=[],o.sub=(A,h,u)=>{let f=new Oi(5);return f.ao=0,o.subs.push({g:f,p:o.at(...A),ax:h,sp:u,m:o.m.clone()}),f};let c=rn(e),l=Ud(i);return o.t=c,l&&(MC(o,a,t,i,n),o.push(0,l,0)),!c&&i[0]!=="f"?(yC(o,a,n*.62),o.workers=[]):(o.skel=!!s,xC[i](o,a,t,Math.max(1,c)),s&&(o.skel=!1,o.fires=[],o.smokes=[],o.workers=[],o.subs=[],K.scaf(o,a,n,Math.min(4.6,Math.max(2.6,o.top*.62))))),o.workers.forEach(A=>A[3]=l),o}var Nd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},BC=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],Ud=i=>i==="main"?.34:Nd[i]?.2:0;function MC(i,t,e,n,s){let r=BC[e][Nd[n]];e===0&&n==="market"&&(r="z0c"),e===1&&n==="embassy"&&(r="z1a"),e===2&&n==="market"&&(r="z2b");let a=Ud(n),o=n==="main"?7.3:s*.94,c=4,l=i.ao,A=Se(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;i.ao=0,i.kind=2;for(let u=0;u<c;u++)for(let f=0;f<c;f++){let d=-o+u*2*o/c,m=d+2*o/c,p=-o+f*2*o/c,g=p+2*o/c,I=Math.max(1,Math.round(2*o/4.6)),x=u/c*I,y=(u+1)/c*I,M=(1-f/c)*I,B=(1-(f+1)/c)*I;i.quad([d,a,g],[m,a,g],[m,a,p],[d,a,p],A,0,[[x,B],[y,B],[y,M],[x,M]])}i.kind=0;for(let[u,f,d]of[[0,o,0],[o,0,Ct/2],[0,-o,Ct],[-o,0,-Ct/2]]){i.push(u,0,f,d);let m=Math.round(2*o/1.05);for(let p=0;p<m;p++){let g=2*o/m;i.with(e===1?r==="z1a"&&p%1===0?"siva":"kumtasi":"kaya",()=>i.box(-o+(p+.5)*g,-.1,-.04,g-.04,a+.08+i.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&n==="main"&&i.box(0,.02,.13,2*o,a*.7,.06,t.trim),i.pop()}if(r==="z2d"){i.em=1.5;for(let[u,f]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let d=0;d<4;d++){let m=d*1.571+.4;i.box(u*o+Math.sin(m)*.13,a-.02,f*o+Math.cos(m)*.13,.15,.05,.15,"#58d66c",{ry:m,j:0})}i.em=0}if(n==="tower"){if(e===1)for(let u=0;u<3;u++)i.box(0,0,o+.55-u*.25,1.7,.08+u*.07,.28,t.stone);else K.rocks(i,0,0,9,o*.1,t.stone,.1);i.with("kaya",()=>{for(let u=0;u<9;u++){let f=u*.7+.3,d=o*(1+i.r()*.15);i.ball(Math.sin(f)*d,.1,Math.cos(f)*d,.28+i.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}i.ao=l}function Pd(i,t,e,n){let s=rn(t)&&fa(`wall_${i}_${rn(t)}`);if(s)return s;let r=us[i],a=new Oi(77+i),o=rn(t),c=e.n,l=n;a.workers=[],a.subs=[];let A=p=>e.at(p),h=120,u=e.gate,f=[];for(let p=0;p<=h;p++){let g=u+e.gap+(6.28318-2*e.gap)*p/h,I=A(g);f.push([I[0],l(I[0],I[1]),I[1],g])}let d=[.9,2.1,2.5,3,3.4,3.8][o],m=o<3&&i!==1||!o;for(let p=0;p<h;p++){let g=f[p],I=f[p+1],x=I[0]-g[0],y=I[2]-g[2],M=Math.hypot(x,y),B=Math.atan2(-y,x),_=Math.min(g[1],I[1])-.3;if(a.push((g[0]+I[0])/2,_,(g[2]+I[2])/2,B),o)if(m){let v=Math.round(M/.42);for(let w=0;w<v;w++){let T=-M/2+(w+.5)*M/v,N=d+.3+a.r()*.25;a.cyl(T,0,0,.23,.2,N,6,a.j(r.wood,.16)),a.cyl(T,N,0,.2,0,.36,6,r.wood2)}a.box(0,d*.45,-.2,M,.14,.1,r.dark),a.box(0,d*.85,-.2,M,.14,.1,r.dark),a.box(0,d*.45,.22,M,.12,.08,r.dark),o>1&&(a.box(0,d*.62,-.62,M+.05,.12,.8,r.wood2,{j:.1}),a.box(0,.2,-.9,.14,d*.62,.14,r.dark))}else{let v=i===1?r.wall:r.stone,w=2.1;a.box(0,0,0,M+.12,d+.3,w,v,{j:.05,tz:.86,tp:1});for(let N=0;N<(i===1?5:11);N++){let z=(a.r()-.5)*(M-.3),O=.2+a.r()*(d-.3);for(let U of[1,-1])a.r()<.7&&a.box(z,O,U*w/2*(1-.14*O/d),.3+a.r()*.35,.17+a.r()*.15,.1,v,{j:.2})}i===1&&a.box(0,d*.78,0,M+.1,.16,w*.96,r.trim),a.box(0,d+.28,0,M+.1,.12,w*.95,i===1?r.stone:r.stone2);let T=Math.max(1,Math.round(M/.8));for(let N=0;N<T;N++){let z=-M/2+(N+.5)*M/T;i===0?(a.cyl(z-.2,d+.3,w*.38,.16,.13,.85,5,a.j(r.wood,.15)),a.cyl(z-.2,d+1.15,w*.38,.13,0,.25,5,r.wood2),a.cyl(z+.18,d+.3,w*.38,.16,.13,.75,5,a.j(r.wood,.15)),a.cyl(z+.18,d+1.05,w*.38,.13,0,.25,5,r.wood2)):i===1?a.box(z,d+.36,w*.38,.44,.5,.26,v,{tp:.7}):a.box(z,d+.36,w*.38,.5,.42,.3,v,{j:.12})}a.box(0,d+.36,-w*.4,M,.3,.1,i===1?v:r.wood,{})}else if(a.box(-M/2,0,0,.16,1.3,.16,r.wood2,{j:.15}),p%9)for(let v of[.7,1.1])a.box(0,v,0,M,.1,.08,r.wood2,{j:.12});a.pop()}if(o){let p=o<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let g of p){let I=g/8*6.28318,x=A(I),y=l(x[0],x[1])-.3;if(a.push(x[0],y,x[1],0),m)Vn(a,r,0,2,0,0,.95,d+1.5,{fire:1});else if(i===0){a.cyl(0,0,0,1.45,1.3,d+1.3,12,r.stone,{j:.08}),K.rstones(a,1.42,d+1.2,54,r.stone,0,1.3),a.cyl(0,d+1.2,0,1.6,1.6,.2,12,r.dark,{cap:1});for(let M=0;M<8;M++){let B=M/8*6.283;a.box(Math.sin(B)*1.35,d+1.4,Math.cos(B)*1.35,.16,1.1,.16,r.dark)}a.cyl(0,d+1.4,0,1.45,1.45,.45,12,r.wood,{j:.12}),a.croof(0,d+2.4,0,2,1.7,18,r.roof,{bell:1}),K.flag(a,0,d+4.6,0,1.1,.5,r.ban,.5),a.beam([0,d+3.9,0],[0,d+4.9,0],.07,r.trim),a.lamps.push([...a.at(0,d+1.9,0).toArray(),1.1])}else Vn(a,r,i,o,0,0,i===1?1.35:1.3,d+(i===1?2.2:1.5),{wall:1});a.pop()}}if(o){let p=A(u),g=l(p[0],p[1])-.3,I=2.2;a.push(p[0],g,p[1]);let x=m?r.wood:i===1?r.wall:r.stone,y=d+1.6;for(let M of[-1,1]){if(a.push(M*(I+.5),0,0),i===2&&!m)a.cyl(0,0,0,1.45,1.25,y,14,x,{j:.08}),K.rstones(a,1.42,y,60,x,0,1.25),a.cyl(0,y,0,1.5,1.5,.25,14,r.wood2,{cap:1}),K.brazier(a,0,0,.5,1.5,y+.2);else{if(a.box(0,0,0,2.2,y,2.3,x,{j:.04,tp:.94}),m)for(let B=0;B<6;B++)for(let _ of[-1.12,1.12])a.box(-.95+B*.38,0,_,.3,y,.14,r.wood2,{j:.14});else K.stones(a,2.2,y,2.3,i===1?26:60,x);if(i===1&&!m)a.box(0,y-.7,0,2.24,.2,2.34,r.trim),K.crenel(a,2,2.1,y,x),K.dome(a,0,y,0,.72,r.gold,{n:14});else{a.box(0,y,0,2.5,.16,2.6,r.wood2);for(let B of[-1,1])for(let _ of[-1,1])a.box(B*1.05,y,_*1.1,.16,1.2,.16,r.dark);for(let B of[-1.2,1.2])a.box(0,y+.1,B,2.4,.5,.1,r.wood);a.croof(0,y+1.2,0,1.95,1.5,16,m?r.low:r.roof,{bell:1,kind:1})}}K.cloth(a,0,y-.5,1.32,1,2,r.ban,r.trim),a.pop(),K.brazier(a,M*1.75,2.3,1.1,1.1,.3)}a.box(0,2.6,0,I*2-.8,y-2.9,1.5,x,{bot:1,j:.03}),i===0||m?a.gable(0,y-.3,0,I*2-1,2,1.1,m?r.low:r.roof,{trim:r.trim,e:.25}):K.crenel(a,I*2-1,1.4,y-.3,x);for(let M of[-1,1]){a.push(M*(I-.75),.3,-.7,M*-1.25);for(let B=0;B<4;B++)a.box(-M*(.2+B*.34),0,0,.32,2.35,.12,r.door,{j:.12});a.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),a.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),a.pop()}for(let M=0;M<6;M++)a.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");a.pop()}return a}var vC=["#e8b48a","#c98c5c","#dfa87c"],uh=class extends Oi{part(t,e){let n=this.fxv;this.fxv=t,e(),this.fxv=n}tri(t,e,n,s,r,a,o){let c=this.fxv||0;super.tri(t,e,n,s,r,a,o,[c,c,c])}};function bC(i,t){let e=new uh(3+t),n=us[t],s=n.ban,r=vC[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=_e.duz;let c=(d,m)=>{for(let[p,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(p*.11,.1,0,.15,.44,.17,d,{j:0}),e.box(p*.11,0,.03,.17,.13,.27,m,{j:0})})},l=(d,m,p)=>{for(let[g,I,x]of[[-1,3,m],[1,4,p]])e.part(I,()=>{e.box(g*.3,.62,0,.13,.38,.15,d,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),x&&x(g*.3)})},A=(d=1.3)=>{e.ball(0,d,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,d-.03,.19,.05,.06,.05,ae(r,"#a05a30",.3),{j:0})},h=(d,m=o)=>{e.box(0,.5,0,.42,.56,.28,d,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,m,{j:0})},u=(d=1.36)=>{if(t===0)e.cyl(0,d,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,d-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,d-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,d-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,d+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,d,0,.23,.1,.2,9,a,{cap:1});for(let m of[-1,1])e.beam([m*.2,d+.06,0],[m*.36,d+.16,0],.08,"#efe6cf"),e.beam([m*.36,d+.16,0],[m*.38,d+.34,0],.06,"#efe6cf",{tp:.3})}},f=d=>{e.push(d-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,n.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(i==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.56,.05],[d,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(d,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),A(),u(),e.box(0,.62,-.19,.4,.5,.04,ae(s,"#000",.2),{j:0});else if(i==="spr")c("#6d5a45",o),h(ae(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.1,.12],[d,1.95,.12],.05,"#8a5c34"),e.box(d,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(d,1.7,.12,.02,.2,.02,s,{j:0})}),A(),u();else if(i==="arc"){c("#7d6a4c","#5b3f28"),h(ae(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",d=>{for(let p=0;p<6;p++){let g=(p/6-.5)*2.4,I=((p+1)/6-.5)*2.4;e.beam([d,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[d,.62+Math.sin(I)*.55,.1+Math.cos(I)*.24],.05,"#7a4a24")}e.beam([d,.11,.18],[d,1.13,.18],.015,"#efe6cf")}),A(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let d=0;d<3;d++)e.beam([-.1+d*.04,1.1,-.22],[-.16+d*.05,1.28,-.23],.03,"#f3e6c6")}else if(i==="cav"){let d=["#8a5a34","#c9b190","#5a3a26"][t],m=ae(d,"#1c120a",.55);for(let[p,g,I]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(I,()=>{e.beam([p,.78,g],[p,.1,g],.15,d,{tp:.7}),e.box(p,0,g+.02,.15,.13,.18,m,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,d,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,d,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,d,{d:.27,tp:.7});for(let p of[-1,1])e.box(p*.07,1.78,.92,.05,.14,.05,d,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,m,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,m),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,n.trim,{j:0}),e.push(0,.72,-.05);for(let p of[-1,1])e.box(p*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),f(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),A(),u(),e.pop()}else if(i==="sheep"){for(let[d,m,p]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(p,()=>e.box(d,0,m,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let d=+i[1];e.kind=9,d===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),d===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,d===2?m=>{e.kind=0,e.beam([m,.56,-.2],[m,.56,.55],.05,"#8a5c34"),e.box(m,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,A(),d===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function SC(i,t,e,n,s){let r=new tn(t,e,n),a=new Float32Array(n*4);return t.setAttribute("an",new Ai(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(qa),r.count=0,r.receiveShadow=!0,i.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var kd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},Od={},wC=i=>Od[i]||(Od[i]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new yt(i)));function Gd(i,t,e,{blobG:n,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=vn(5+t),A=[],h=new ue,u=new Ze,f=new q(0,1,0),d=new q,m=new q,p={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let L in g){let $=bC(L,t);L[0],p[L]=SC(i,$,e,g[L]),p[L].list=[]}let I=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],x=new yt,y=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],M=L=>{let $=[],X=0;for(let st=0;st<L.length;st++){let ht=L[st],ft=L[(st+1)%L.length],Nt=Math.hypot(ft[0]-ht[0],ft[1]-ht[1]);$.push([ht,ft,Nt,X]),X+=Nt}return{o:$,s:X}},B=y.map(M),_=(L,$)=>{$=($%L.s+L.s)%L.s;for(let[X,st,ht,ft]of L.o)if($<=ft+ht){let Nt=($-ft)/ht;return[X[0]+(st[0]-X[0])*Nt,X[1]+(st[1]-X[1])*Nt,Math.atan2(st[0]-X[0],st[1]-X[1])]}return[L.o[0][0][0],L.o[0][0][1],0]},v=(L,$)=>(p[L].list.push($),A.push($),$.k=L,$.ph=l()*6.28,$.s=$.s||1,$),w=1.12;for(let L=0;L<34;L++){let $=B[L%B.length];v(["v0","v1","v0"][L%3],{lp:$,d:l()*$.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:w*(.94+l()*.1),c:I[L%5]})}for(let L=0;L<16;L++){let $=L>>1,X=L%2?.62:-.62;v(L<4?"cav":L<10?"inf":"spr",{lp:B[0],d:-($*(L<4?2.3:1.35))-(L>=4?1.9:0)+20,v:1.55,off:X,s:L<4?1.2:1.25,sync:1})}for(let L=0;L<20;L++)v(L<12?"inf":"arc",{x:-20+L%4*1.35-(L<12,0),z:28.4+(L>>2)*1.25,ry:0,drill:L<12?1:0,s:1.22,sync:1});for(let L=0;L<9;L++)v("cav",{x:-31.4+L%3*1.9,z:28.6+(L/3|0)*2.5,ry:0,s:1.15});for(let L=0;L<12;L++)v("spr",{x:15.6+L%4*1.35,z:28.6+(L>>2)*1.35,ry:0,s:1.22,sync:1});for(let L=0;L<18;L++){let $=(L+.5)/18*6.283,X=a.at($);Math.abs(X[0])<6&&X[1]>30||v(L%3?"spr":"arc",{wall:$,v:.0022*(L%2?1:-1),s:1.15})}for(let L of[-1,1])v("spr",{x:L*2.1,z:40.4,ry:0,s:1.25}),v("inf",{x:L*3.3,z:7.9,ry:0,s:1.25});for(let L=0;L<8;L++)v("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let T=0,N=[],z=300,O=new Float32Array(z*4);n.index=r.index,n.setAttribute("position",r.attributes.position),n.setAttribute("uv",r.attributes.uv),n.setAttribute("ip",new Ai(O,4));let U=new Me(n,s);U.frustumCulled=!1,U.renderOrder=2,i.add(U);let Y=0;return{workers(L){p.v2.list=p.v2.list.filter($=>!$.wk),A.splice(0,A.length,...A.filter($=>!$.wk)),L.forEach(([$,X,st,ht],ft)=>v("v2",{x:$,z:X,ry:st,y:ht,wk:1,s:w,c:I[ft%5]}))},wallH(L){Y=L},tick(L,$){let X=0;for(let st in p){let ht=p[st],ft=ht.list,Nt=kd[st]&&c?c(kd[st]):null;if(ht.m.count=Nt?0:ft.length,Nt&&Nt.bas(),ft.forEach((V,xt)=>{let Ft=V.x,Ht=V.z,St=V.ry||0,Kt=V.y||0,me=0,zt=0,fe=0;if(V.lp){V.d+=V.v*$;let Wt=_(V.lp,V.d),Ie=V.v<0?Math.PI:0;V.a==null&&(V.a=Wt[2]+Ie);let qt=Wt[2]+Ie-V.a;qt=Math.atan2(Math.sin(qt),Math.cos(qt)),V.a+=qt*Math.min(1,$*5),St=V.a,Ft=Wt[0]+Math.cos(Wt[2])*V.off,Ht=Wt[1]-Math.sin(Wt[2])*V.off,me=.55,fe=Math.abs(V.v)*(st==="cav"?4.6:5.6)}else if(V.wall!=null){V.wall+=V.v*$;let Wt=a.at(V.wall),Ie=a.at(V.wall+.002*Math.sign(V.v));Math.abs(Wt[0])<6&&Wt[1]>30&&(V.v=-V.v),Ft=Wt[0],Ht=Wt[1],St=Math.atan2(Ie[0]-Wt[0],Ie[1]-Wt[1]),Kt=Y,me=.4,fe=5}else V.wk?zt=1:V.drill?zt=.7:V.gr&&(me=0);if(Kt+=V.wk||V.drill||V.lp?0:Math.abs(Math.sin(L*1.6+V.ph))*.02,Nt){let Wt=V.ph*.4,Ie=V.wk?0:V.drill||st==="arc"&&!V.lp&&V.wall==null?(L+(V.drill?0:(xt>>2)*.35))%2.5:9;Nt.ekle(Ft,(V.y||0)+(V.wall!=null?Y:0)+.04,Ht,St,V.s*.86,V.wk?"sal":V.lp||V.wall!=null?"yur":Ie<1.35?"sal":V.drill?"haz":"dur",V.lp||V.wall!=null?L*Math.max(.75,Math.abs(V.v)*.62)+(V.sync?0:Wt):V.wk?L+V.ph:Ie<1.35?Ie:L+Wt,V.c?wC(V.c):null)}else ht.m.setMatrixAt(xt,h.compose(d.set(Ft,Kt+.04,Ht),u.setFromAxisAngle(f,St),m.setScalar(V.s)));let ve=V.sync?0:V.ph;ht.an[xt*4]=ve,ht.an[xt*4+1]=fe,ht.an[xt*4+2]=me,ht.an[xt*4+3]=zt,V.c&&!V.cs&&ht.m.setColorAt(xt,x.set(V.c)),X<z&&Kt<1&&(O[X*4+3]=Kt+.1,O[X*4]=Ft+.12,O[X*4+1]=Ht-.06,O[X*4+2]=(st==="cav"?2.1:1.05)*V.s,X++)}),Nt){Nt.son();continue}ht.m.instanceMatrix.needsUpdate=!0,ht.attr.needsUpdate=!0,ht.m.instanceColor&&(ht.m.instanceColor.needsUpdate=!0)}n.instanceCount=X,n.attributes.ip.needsUpdate=!0},dispose(){for(let L in p)i.remove(p[L].m),p[L].m.geometry.dispose(),p[L].m.dispose();i.remove(U)}}}var qi={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new q(0,1,0)}},zd=null,al=i=>zd||=(async()=>{let[t,e=""]=i.split(/canli\.webp(?:\?v=)?/);if(ua(1))try{qi.tC.value=await Us(t,"canli",e,!1);return}catch(n){console.warn("HD birlik dokusu a\xE7\u0131lamad\u0131",n)}await TC(i)})().catch(t=>{throw zd=null,t});async function TC(i){if(qi.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+i)),l.src=i}),e=512,n=document.createElement("canvas"),s=n.getContext("2d",{willReadFrequently:!0});n.width=n.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new yn(r,e,e,12);a.format=Ge,a.wrapS=a.wrapT=ji,a.minFilter=ni,a.magFilter=Fe,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,qi.tC.value=a}async function co(i){let t=await fetch(i);if(!t.ok)throw new Error("model y\xFCklenemedi: "+i);let e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),RC(e)}function RC(i){let t=new DataView(i),e=t.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,e))),s=8+e,r=(A,h)=>{let[u,f]=n.off[A];return new h(i.slice(s+u,s+u+f*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",n.i32?Uint32Array:Uint16Array)};if(n.uv&&(a.uv=r("uv",Uint16Array)),!n.fr)return{H:n,g:a};let o=r("an",Uint16Array),c=n.nb*3,l=new Bn(o,c,n.fr,Ge,ri);return l.minFilter=l.magFilter=Fe,l.generateMipmaps=!1,l.needsUpdate=!0,{H:n,g:a,tb:l}}var fh=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,dh="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",Hd={v:i=>i.replace("#include <common>",`#include <common>
`+fh).replace("#include <beginnormal_vertex>",dh+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},Vd=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function DC(i,{gl:t="#ff7a20",ts:e,kb:n=.05,boya:s=0}={}){let r={tB:{value:i.tb},uQ:{value:new Re(...i.H.lo,i.H.s)},uW:{value:new re(i.H.nb*3,i.H.fr)},uGl:{value:new yt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new Si({shadowSide:Ne});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,qi),c.vertexShader=Hd.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+Vd).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${n.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+n;let o=new is({depthPacking:ra,side:Ne});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+fh).replace("#include <begin_vertex>",dh+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var QC=`vec3 pnG(vec3 p,vec3 N,vec2 u,float k){ vec3 q0=dFdx(p),q1=dFdy(p); vec2 s0=dFdx(u),s1=dFdy(u); vec3 a=cross(q1,N),b=cross(N,q0); vec3 t=a*s0.x+b*s1.x,c=a*s0.y+b*s1.y; float d=max(dot(t,t),dot(c,c)); if(d<=0.)return N; float e=inversesqrt(d); vec3 m=texture2D(tUn,u).xyz*2.-1.; m.xy*=k; return normalize(t*(m.x*e)+c*(m.y*e)+N*m.z); }
`;function FC(i,{tU:t=null,tUn:e=null,gl:n="#ffb347",kb:s=.01,ts:r}={}){let a={tB:{value:i.tb},uQ:{value:new Re(...i.H.lo,i.H.s)},uW:{value:new re(i.nb*3,i.fr)},uGl:{value:new yt(n)},uTs:{value:r||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:{value:t},tUn:{value:e}},o=!!i.H.uv,c=new Na({shadowSide:Ne,alphaToCoverage:!!t,side:Ne,roughness:.8,metalness:0});c.onBeforeCompile=A=>{Object.assign(A.uniforms,a,qi),A.vertexShader=Hd.v(A.vertexShader),o&&(A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;")),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU,tUn; varying vec2 vUg; float gR,gMt;
`+(o&&e?QC:"")+Vd).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${o?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?${o&&e?"(gM>14.5&&gM<15.5?normalize(vNormal):pnG(-vViewPosition,normalize(vNormal),vUg,gM<12.5?.8:gM>13.5&&gM<14.5?.9:1.15))":"normalize(vNormal)"}:kab(-vViewPosition,normal,gTx.g,gM>9.5?${(s*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(s*.5).toFixed(4)}:${(s*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); } if(gM>11.5&&gM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;")},c.customProgramCacheKey=()=>"canliG"+(o?1:0)+(o&&e?"n":"")+s;let l=new is({depthPacking:ra,side:Ne});return l.onBeforeCompile=A=>{Object.assign(A.uniforms,a),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
`+fh).replace("#include <begin_vertex>",dh+"vec3 transformed=Y*q*iB.x+iA.xyz;")},l.customProgramCacheKey=()=>"canliD",{m:c,d:l}}var mr=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let n=new nn,s=t.g,r=(l,A,h)=>new Qe(l,A,h);n.setAttribute("position",r(s.p,4,!0)),n.setAttribute("rp",n.attributes.position),n.setAttribute("rn",r(s.nm,4,!1)),n.setAttribute("rc",r(s.c,4,!0)),n.setAttribute("rb",r(s.bi,4,!0)),n.setAttribute("rw",r(s.bw,4,!0)),n.setIndex(r(s.ix,1)),n.attributes.rn.normalized=!0,n.setAttribute("normal",n.attributes.rn),this.a=["iA","iB","iC"].map(l=>{let A=new Ai(new Float32Array(this.max*4),4);return A.setUsage(qa),n.setAttribute(l,A),A}),n.instanceCount=0,s.uv&&n.setAttribute("ru",r(s.uv,2,!0)),e.ar&&n.setDrawRange(e.ar[0],e.ar[1]),this.kd=-1,e.ar||this.kademe(e.kad??1,n);let{m:a,d:o}=e.g?FC(t,e):DC(t,e);this.mesh=new Me(n,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0;let c=t.H.lod;c&&!e.ar&&(this.mesh.onBeforeShadow=()=>{this.kd>0&&n.setDrawRange(c[2][0],c[2][1])},this.mesh.onAfterShadow=()=>n.setDrawRange(c[this.kd][0],c[this.kd][1]))}kademe(t,e=this.mesh.geometry){let n=this.M.H.lod;!n||t===this.kd||(this.kd=t,e.setDrawRange(n[t][0],n[t][1]))}bas(){this.n=0}kare(t,e){let n=this.M.H.clip[t];return n[0]+(n[3]?(e/n[2]%1+1)%1:Math.min(1,Math.max(0,e/n[2])))*n[1]}ekle(t,e,n,s,r,a,o,c,l,A,h,u=0){if(this.n>=this.max)return;let f=this.n++*4,[d,m,p]=this.a;d.array[f]=t,d.array[f+1]=e,d.array[f+2]=n,d.array[f+3]=s,m.array[f]=r,m.array[f+1]=this.kare(a,o),m.array[f+2]=A>0?this.kare(c,l):0,m.array[f+3]=A||0,p.array[f]=h?h[0]:1,p.array[f+1]=h?h[1]:1,p.array[f+2]=h?h[2]:1,p.array[f+3]=u}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},Kd=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var an={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Ji="9d35901",ho=38,lo=6,Ci=(i,t,e)=>Math.max(t,Math.min(e,i)),ui=(i,t,e)=>(e=Ci((e-i)/(t-i),0,1),e*e*(3-2*e)),Yd=(()=>{let i=ho-lo,t=Math.PI*lo/2,e=2*i+t,n=e*4;return{gate:0,gap:3.5/n*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*n,a=Math.floor((r+i)/e)%4,o=r+i-Math.floor((r+i)/e)*e,c,l;if(o<2*i)c=o-i,l=ho;else{let A=(o-2*i)/lo;c=i+Math.sin(A)*lo,l=i+Math.cos(A)*lo}for(let A=0;A<a;A++)[c,l]=[l,-c];return[c,l]}}})(),ps=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},gs=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(ps(e,n)*(1-a)+ps(e+1,n)*a)*(1-o)+(ps(e,n+1)*(1-a)+ps(e+1,n+1)*a)*o},on=(i,t)=>gs(i,t)*.55+gs(i*2.1+9,t*2.1)*.3+gs(i*4.3,t*4.3+5)*.15,wi=[-23.6,-14.4,5.4,8],ol=[-66,44,21,26],ds=(i,t,e,n=1)=>{let s=Math.atan2(t-e[1],i-e[0]);return Math.hypot((i-e[0])/e[2],(t-e[1])/e[3])-1-n*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},cl=(i,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(i-e)-5.2)/5},fs=(i,t)=>{let e=Math.max(Math.abs(i),Math.abs(t)),n=Math.hypot(i,t),s=ui(43,62,e),r=s*((on(i*.05+3,t*.05)-.42)*9)+ui(78,135,n)*(on(i*.035,t*.035+8)*40-4)+(on(i*.2,t*.2)-.5)*.5*s,a=Math.abs(i+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=ui(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=ui(.45,-.35,c);r=r*(1-ui(1.1,.2,c))-l*2.4};return o(ds(i,t,wi)),o(ds(i,t,ol)),o(cl(i,t)),r};var Wd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],qd=(i,t,e,n)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*n);for(let c=0;c<n;c++){let l=i.naturalWidth/t;r.drawImage(i,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new yn(a,e,e,n);return o.format=Ge,o.colorSpace=qe,o.wrapS=o.wrapT=ji,o.minFilter=ni,o.magFilter=Fe,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o},ph=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("doku y\xFCklenemedi: "+i)),n.src=i}),NC={kkiremit:.34,arduvaz:.32,demir:.6,turkuaz:.7,toprakis:.4,z0a:.22,z0b:.1,z0c:.25,z0d:.2,z1a:.3,z1b:.15,z1d:.2,z2a:.15,z2b:.12,z2d:.15,kpervaz:.18,tas:.2,kmoloz:.14,kaya:.14,ahsap:.12,kahsap:.14,kalas:.1,kumtasi:.1,siva:.05,ksiva:.05,padavra:.1,altin:0},UC=As.map(i=>NC[i]??.08),PC=(()=>{let i=new Uint8Array(65536),t=vn(77);for(let n=0;n<65536;n++)i[n]=t()*256;let e=new Bn(i,256,256,un);return e.wrapS=e.wrapT=ji,e.minFilter=e.magFilter=Fe,e.needsUpdate=!0,e})(),ti={tNz:{value:PC},tN:{value:null},tA:{value:null},tG:{value:null},mA:{value:Jc.map(i=>new q(...i))},mG:{value:KA.map(i=>new q(...i))},uSD:{value:new q(0,1,0)}},Ao=(i,t,e)=>rn(e)?`${i}_${t}_${rn(e)}`:null,Xd=(i,t,e=9e3)=>Promise.race([lh(Object.keys(an).filter(n=>n!=="trap"||i===2).map(n=>Ao(n,i,t(n))).filter(Boolean)),new Promise(n=>setTimeout(n,e))]);async function Zd(i="",t=1){if(Qd(i,Ji),ti.tA.value)return;let e=[null,null,null],n=ua(t)?Promise.all([Us(i,"doku",Ji),Us(i,"zemin",Ji),Us(i,"kabart",Ji,!1)]).then(l=>e=l).catch(l=>console.warn("HD doku a\xE7\u0131lamad\u0131, eskisi kullan\u0131l\u0131yor",l.message||l)):null,s=[ph(i+"agac.webp?v="+Ji),VA(i+"kit.bin?v="+Ji),VA(i+"kit2.bin?v="+Ji),Sd(i,Ji,$t,t)];await n,ti.tN.value=e[2];let[r,a,o]=await Promise.all([e[0]?null:ph(i+"doku.webp?v="+Ji),e[1]?null:ph(i+"zemin.webp?v="+Ji),...s]),c=Kn.tT.value=new yi(o);c.colorSpace=qe,c.generateMipmaps=!0,c.minFilter=ni,c.anisotropy=4,c.premultiplyAlpha=!1,c.needsUpdate=!0,ti.tA.value=e[0]||qd(r,5,t?512:256,As.length),ti.tG.value=e[1]||qd(a,2,t?1024:512,KA.length)}var $t={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},pa=(i,t,e=$t.snow)=>(i.onBeforeCompile=n=>{Object.assign(n.uniforms,{uT:$t.time,uN:$t.night,uS:e,tNz:ti.tNz,tA:ti.tA,tN:ti.tN,mP:{value:UC},mA:ti.mA,uSD:ti.uSD,uIs:fn.uIs});let s=t==="std"&&ti.tN.value,r=t==="inst"||t==="char";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx; attribute vec3 uvm; varying vec3 vUvm; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uT; ${t==="char"?"attribute vec4 an; mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t==="char"?`float lc=floor(fx.y+.5); float sw=sin(uT*an.y+an.x); float A=0.; float pv=.52;
if(lc==1.)A=sw*an.z; else if(lc==2.)A=-sw*an.z; else if(lc==3.){A=-sw*an.z*.8;pv=.98;} else if(lc==4.){pv=.98; A= an.w>0. ? -1.5+1.15*pow(.5+.5*sin(uT*3.4*an.w+an.x),3.) : sw*an.z*.8;} else if(lc==5.||lc==8.){pv=.72;A=sw*an.z*1.1;} else if(lc==6.||lc==7.){pv=.72;A=-sw*an.z*1.1;}
objectNormal.yz=rot(A)*objectNormal.yz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx; vUvm=uvm; ${t==="char"?"if(lc>0.){vec2 q=transformed.yz-vec2(pv,0.);transformed.yz=rot(A)*q+vec2(pv,0.);} transformed.y+=abs(sw)*an.z*.07; vFx.y=0.;":""}
${t==="inst"?"vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float wv=sin(uT*1.5+ip.x*.35+ip.z*.27)+.5*sin(uT*2.9+ip.x); transformed.x+=wv*fx.y*.09; transformed.z+=wv*fx.y*.05;":""}
${t==="std"?"if(fx.y>0.){float ww=uT*3.4+position.x*.9+position.z*.7+position.y*1.1; transformed.x+=sin(ww)*fx.y*.28; transformed.z+=cos(ww*.9)*fx.y*.42;}":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal; ${r?"wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;":""} wq=modelMatrix*wq; vWp=wq.xyz; vNy=normalize(mat3(modelMatrix)*wn).y;}`),s&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uIs; uniform sampler2DArray tN; uniform float mP[${As.length}]; float pPay;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ int kl=int(vUvm.z+.5); vec4 nm=texture(tN,vec3(vUvm.xy,float(kl))); pPay=mP[kl]; vec2 nd=(nm.ra*2.-1.)*(vFx.x>.05?0.:1.1); vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vUvm.xy),s1=dFdy(vUvm.xy); vec3 N0=normal,q1p=cross(q1,N0),q0p=cross(N0,q0),T0=q1p*s0.x+q0p*s1.x,B0=q1p*s0.y+q0p*s1.y; float dt=max(dot(T0,T0),dot(B0,B0)); if(dt>0.&&pPay>=0.) normal=normalize(N0+(T0*nd.x+B0*nd.y)*inversesqrt(dt)); }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)), gn=clamp(dot(reflectedLight.directDiffuse,vec3(.5)),0.,1.); outgoingLight+=vec3(1.,.95,.85)*(pow(nh,38.)*.9+pow(nh,9.)*.12)*pPay*(.35+1.3*tx.g)*gn*(1.-uN*.7); float fr=pow(1.-max(0.,dot(normalize(normal),V)),4.); outgoingLight+=vec3(.55,.68,.85)*fr*(.10+.16*uIs)*(1.-uN*.85); outgoingLight*=1.-.2*uIs; }
#include <opaque_fragment>`)),t==="char"&&(n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
if(fx.z>8.) vColor.rgb*=instanceColor.rgb;
#endif`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vUvm; uniform sampler2DArray tA; uniform sampler2D tNz; uniform vec3 mA[${As.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=texture2D(tNz,vec2(vWp.x*1.3+vWp.y*.9,vWp.z*1.3-vWp.y*.7)/64.).r; nz=.5+(nz-.5)*.9;
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${_e.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${_e.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${_e.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rr"+t,i),gh={std:pa(new Si({vertexColors:!0,shadowSide:Ne}),"std"),inst:pa(new Si({vertexColors:!0}),"inst"),char:pa(new Si({vertexColors:!0}),"char")},Kn={uF:{value:new re(170,460)},uB:{value:1},tT:{value:null},ag:{value:YA.map(i=>new Re(...i))},uT:$t.time,uN:$t.night,uS:$t.snow,fg:{value:new yt}},ma={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},kC={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},jd=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${YA.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,OC=new Li({uniforms:Kn,side:Ne,alphaToCoverage:!0,blending:Ts,blendEquation:sn,blendSrc:Un,blendDst:Rs,blendSrcAlpha:Rs,blendDstAlpha:Un,vertexShader:jd.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),GC=new Li({uniforms:Kn,side:Ne,vertexShader:jd.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function mh(i){let t=new nn,e=new pi(1,1),n=i.length,s=new Float32Array(n*4),r=new Float32Array(n*4);t.index=e.index,t.setAttribute("position",e.attributes.position),i.forEach(([o,c,l,A,h,u,f,d],m)=>{let p=kC[o],g=ps(c,A);p&&g>.45&&(o=p[Math.floor((g-.45)/.5501*p.length)]),s.set([c,l,A,h],m*4),r.set([ma[o][d?1:0],ma[o][1],u,f],m*4)}),t.setAttribute("it",new Ai(s,4)),t.setAttribute("iu",new Ai(r,4)),t.instanceCount=n;let a=new Me(t,OC);return a.customDepthMaterial=GC,a.castShadow=!0,a.frustumCulled=!1,a}var Jd={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function zC(i,t){let e=new Oi(t*7+i.length*13);e.ao=0;let n=(s,r,a,o,c)=>{e.kind=5,e.mat=_e.yaprak,e.ball(s,r,a,o,ae(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,ae(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Jd[i]){let s=Jd[i];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>n(...a,s))}else if(i==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=_e.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=ae("#33583a","#6b8f4f",a*.8),A=9,h=e.r();for(let u=0;u<A;u++){let f=(u+h)/A*6.283,d=(u+1+h)/A*6.283,m=(f+d)/2,p=c*.3;e.tri([Math.sin(f)*o*.84,c+.12,Math.cos(f)*o*.84],[Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[0,c+1.3,0],[ae(l,"#1d3a24",.35),ae(l,"#1d3a24",.3),l],0,0,0,[p,p,p+.3]),e.tri([Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[0,c+1.3,0],[ae(l,"#1d3a24",.3),ae(l,"#1d3a24",.35),ae(l,"#ffffff",.05)],0,0,0,[p,p,p+.3])}}}else if(i==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(i==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let A=s+o*l*.13,h=r+.56;e.beam([s,r,0],[A,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=A,r=h}let c=10;for(let l=0;l<c;l++){let A=l/c*6.283+t,h=l%2?.45:.15,u=ae("#4b7a35","#8fae4e",e.r()),f=[s,r,0],d=.1;for(let m=1;m<=5;m++){let p=m/5,g=p*2.1,I=r+h*Math.sin(p*2.2)*1.2-p*p*1.25,x=[s+Math.sin(A)*g,I,Math.cos(A)*g],y=m===5?.02:.34*Math.sin(p*2.4+.4),M=Math.cos(A),B=-Math.sin(A),_=1.1+p*.9;for(let v of[-1,1]){let w=f,T=x,N=[x[0]+M*y*v,x[1]-.14,x[2]+B*y*v],z=[f[0]+M*d*v,f[1]-.06,f[2]+B*d*v],O=v>0?u:ae(u,"#2a5a20",.25);e.quad(w,T,N,z,O,[_,_,_,_]),e.quad(z,N,T,w,ae(O,"#1f4a1a",.35),[_,_,_,_])}f=x,d=y}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(i==="bush")e.kind=5,e.mat=_e.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(i==="rock")e.mat=_e.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(i==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,A=.5*Math.sin(c*2.3),h=.2*(1-c*.8),u=Math.sin(r)*l,f=Math.cos(r)*l,d=ae("#3f6a2a","#8fb04a",c);for(let m of[-1,1]){let p=[u+Math.cos(r)*h*m+Math.sin(r)*.07,A-.03,f-Math.sin(r)*h*m+Math.cos(r)*.07],g=[u-Math.sin(r)*.06,A,f-Math.cos(r)*.06],I=[u+Math.sin(r)*.07,A+.02,f+Math.cos(r)*.07],x=[0,1,.1];e.tri(g,p,I,d,x,x,x,[.3,.3,.3]),e.tri(I,p,g,d,x,x,x,[.3,.3,.3])}}}else if(i==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,A=Math.sin(r)*.25,h=Math.cos(r)*.25,u=[0,1,0],f=Ce("#4f6a2c"),d=Ce("#9fae55");for(let m of[1,-1])e.tri([o-Math.cos(r)*.05*m,0,c+Math.sin(r)*.05*m],[o+Math.cos(r)*.05*m,0,c-Math.sin(r)*.05*m],[o+A,l,c+h],[f,f,d],u,u,u,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(i==="stump"){e.mat=_e.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=_e.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(i==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,A=Math.sin(r)*.16,h=Math.cos(r)*.16,u=.045,f=[0,1,0],d=Ce("#4f6e2a"),m=Ce("#9db458");for(let p of[1,-1]){let g=[o-Math.cos(r)*u*p,0,c+Math.sin(r)*u*p],I=[o+Math.cos(r)*u*p,0,c-Math.sin(r)*u*p];e.tri(g,I,[o+A,l,c+h],[d,d,m],f,f,f,[0,0,.9])}}else if(i==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var $d=100,ga=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function HC(i,t,e){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=e/$d,a=vn(12+i);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,A,h,u,f)=>{let d=s.createRadialGradient(l,A,0,l,A,h),m=p=>`rgb(${[0,1,2].map(g=>g===u?Math.round(p*255):0).join()})`;d.addColorStop(0,m(f)),d.addColorStop(.55,m(f*.72)),d.addColorStop(1,m(0)),s.fillStyle=d,s.fillRect(l-h,A-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,A,h,u]of ga)s.fillRect(l,A,h-l,u-A);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[A,h,u]=t[l];if(l==="wall")continue;let f=l[0]==="f";for(let d=0;d<12;d++)o(A+(a()-.5)*u*1.5,h+(a()-.5)*u*1.5,u*(.55+a()*.5),2,f?.34:.26);if(!(["main","rally","trap"].includes(l)||f))for(let d=0;d<34;d++){let m=a()*4|0,p=(a()-.5)*2*u;o(A+(m<2?p:m===2?u:-u),h+(m<2?m?u:-u:p),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,A,h,u]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let f=0;f<60;f++)o(l+a()*(h-l),A+a()*(u-A),1.3+a()*1.5,2,.4);for(let[l,A,h,u]of ga)for(let f=0;f<(h-l+u-A)*.8;f++){let d=a()*4|0;o(d<2?l+a()*(h-l):d===2?l:h,d<2?d?u:A:A+a()*(u-A),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let A=-3*Math.sin((l-40)*.06);o(A+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(A+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let A=l/90*6.283,h=1;for(let u=.8;u<1.5;u+=.01)if(ds(wi[0]+Math.cos(A)*u*wi[2],wi[1]+Math.sin(A)*u*wi[3],wi)>.06){h=u;break}o(wi[0]+Math.cos(A)*h*wi[2],wi[1]+Math.sin(A)*h*wi[3],1+a()*.5,2,.8)}let c=new Xs(n);return c.colorSpace=Bi,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=ni,c}function VC(i){let t=new Oi(8+i),e=us[i];t.ao=0;let n=(r,a,o)=>ga.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(i===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,i===1?"#d9bf98":i===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));ga.forEach(([r,a,o,c],l)=>{for(let[A,h,u,f,d]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let m=Math.hypot(u-A,f-h),p=0;for(;p<m-.2;){let g=Math.min(m-p,.62+t.r()*.6),I=(p+g/2)/m,x=A+(u-A)*I,y=h+(f-h)*I;!n(x,y,l)&&t.r()>.03&&s(x,y,d,g-.06),p+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;ga.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function tp(i,t={}){let e=t.q??1,n=new Yc({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});n.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),n.shadowMap.enabled=!0,n.shadowMap.type=tr,n.shadowMap.autoUpdate=!1,n.toneMapping=Ha,n.toneMappingExposure=1.08;let s=new Js,r=new xi(28,1,4,700);s.fog=new qs("#c5dfeb",170,460),s.background=new yt("#a9d3ee");let a=new ns("#fff0d0",3.1),o=new $s("#cfe6ff","#a08c5c",1.75),c=new ns("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(n.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let A=new Vr("#ff9a3c",0,26,1.6),h=new Vr("#ffb860",0,30,1.6);A.position.set(0,2.4,19),h.position.set(0,4,8),s.add(A,h);let u=$t.tr.value=t.tr??0,f=t.lv||(()=>1),d={},m=null,p=null,g=0,I=!0,x=()=>{let P={...an};return u!==2&&delete P.trap,P},y=(P,rt,k,nt={})=>new Li({vertexShader:P,fragmentShader:rt,uniforms:k,transparent:!0,depthWrite:!1,...nt}),M={tMap:{value:null},c0:{value:new yt},c1:{value:new yt},c2:{value:new yt},rk:{value:new yt},hi:{value:new yt},sh:{value:new yt("#d8c391")}},B=new Si({color:"#fff"});B.onBeforeCompile=P=>{Object.assign(P.uniforms,M,{tNz:ti.tNz,uS:$t.snow,uT:$t.time,tG:ti.tG,mG:ti.mG,uTr:$t.tr,uIs:fn.uIs,uGok:fn.uGok}),P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT,uIs; uniform vec3 uGok; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}`).replace("#include <opaque_fragment>",`if(uIs>.01){ vec2 w9=vWp.xz; float bu9=smoothstep(.53,.60,n2(w9*.34+21.)*.7+n2(w9*1.3+5.)*.3)*smoothstep(.06,.01,1.-vNw.y)*step(-.05,vWp.y)*smoothstep(.25,.9,uIs); vec3 v9=normalize(cameraPosition-vWp); float fr9=.22+.6*pow(1.-max(v9.y,0.),2.); outgoingLight*=1.-.30*uIs; outgoingLight=mix(outgoingLight,outgoingLight*.5+uGok*fr9*(.85+.3*n2(w9*2.+uT*vec2(.9,.6))),bu9*.85); }
#include <opaque_fragment>`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${$d.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let _=e?160:120,v=new pi(300,300,_,_).rotateX(-Math.PI/2),w=v.attributes.position,T=P=>{let rt=Math.sign(P),k=Math.abs(P)/150;return rt*150*(k*.55+k*k*.45)};for(let P=0;P<w.count;P++){let rt=T(w.getX(P)),k=T(w.getZ(P));w.setXYZ(P,rt,fs(rt,k),k)}v.computeVertexNormals();let N=new Me(v,B);N.receiveShadow=!0,N.frustumCulled=!1,s.add(N);let z={tNz:ti.tNz,uT:$t.time,w0:{value:new yt},w1:{value:new yt},uN:$t.night,uF:Kn.uF,uBl:fn.uBl,uGok:fn.uGok,fg:{value:new yt},uS:$t.snow},O=y("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec2 uF; uniform float uBl; uniform vec3 uGok,w0,w1,fg; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k=mix(k,k*.42+uGok*uGok*.30,uBl*.85); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(uF.x,uF.y,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,z),U=(P,rt,k,nt,j,It)=>{let Ut=new pi(k-P,nt-rt,j,It).rotateX(-Math.PI/2).translate((P+k)/2,-.42,(rt+nt)/2),ce=Ut.attributes.position,he=new Float32Array(ce.count);for(let Ue=0;Ue<ce.count;Ue++)he[Ue]=-.42-fs(ce.getX(Ue),ce.getZ(Ue));Ut.setAttribute("dp",new Qe(he,1));let Pe=new Me(Ut,O);Pe.renderOrder=1,s.add(Pe)};U(-31,-25,-16.5,-4,48,64),U(-94,10,-40,78,60,70),U(42,-150,74,150,32,200);let Y=new pi(1,1),it=(P,rt,k)=>{let nt=new nn;nt.index=Y.index,nt.setAttribute("position",Y.attributes.position),nt.setAttribute("uv",Y.attributes.uv),nt.instanceCount=0;let j=new Me(nt,y(P,rt,{uT:$t.time,uN:$t.night},{blending:k?Ga:ws}));return j.frustumCulled=!1,j.renderOrder=3,s.add(j),{g:nt,m:j,set(It){let Ut=new Float32Array(It.flat());nt.setAttribute("ip",new Ai(Ut,4)),nt.instanceCount=It.length}}},L="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",X=it(L+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),st=it(L+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),ht=it(L+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),ft=it("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Nt={value:new q},V=it(L.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);V.m.material.uniforms.uS=$t.snow,V.m.material.uniforms.uC=Nt,V.m.material.uniforms.tT=Kn.tT;{let P=vn(4);V.set(Array.from({length:e?900:420},()=>[P(),P(),P(),P()]))}let xt=it(L+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),Ft=new nn,Ht=y("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),St=(P,rt)=>{let k=new Me(P.done(),gh.std);return k.castShadow=k.receiveShadow=!0,rt&&k.position.set(...rt),k},Kt=!0,me={};function zt(P){let rt=d[P];rt&&(s.remove(rt.grp),rt.grp.traverse(Ae=>Ae.geometry&&!Ae.userData.ortak&&Ae.geometry.dispose()));let[k,nt,j,It]=an[P],Ut=f(P),ce=new xn,he;P==="wall"?he=Pd(u,Ut,Yd,()=>0):(he=oo(P,u,Ut,j,me[P]),ce.position.set(k,.02,nt),ce.rotation.y=It),ce.add(St(he));let Pe=[];for(let Ae of he.subs){let Je=St(Ae.g);Je.position.copy(Ae.p);let zi=new Ze,wn=new q,Hi=new q;Ae.m.decompose(wn,zi,Hi),Je.scale.copy(Hi),Je.quaternion.copy(zi),Je.receiveShadow=!1,ce.add(Je),Pe.push([Je,new q(...Ae.ax),Ae.sp])}if(he.oak)for(let Ae of gr([["ulu",he.oak[0],he.oak[1]+.1,he.oak[2],he.oak[3]*.92,1,1]],()=>.1))ce.add(Ae);s.add(ce);let Ue=Ae=>[Ae[0]+(P==="wall"?0:k),Ae[1],Ae[2]+(P==="wall"?0:nt),Ae[3]];d[P]={grp:ce,spin:Pe,l:Ut,top:P==="wall"?6:he.top,fires:he.fires.map(Ue),smokes:he.smokes.map(Ue),lamps:he.lamps.map(Ue),workers:he.workers.map(Ae=>[Ae[0]+k,Ae[1]+nt,Ae[2]+It,Ae[3]||0]),born:0},oh(ce,Kt)}let fe=0,ve=()=>{let P=Object.keys(d).filter(k=>!me[k]&&d[k].l&&Ao(k,u,d[k].l)&&!d[k].hz&&!ch(Ao(k,u,d[k].l)));if(!P.length)return;let rt=++fe;lh(P.map(k=>Ao(k,u,d[k].l))).then(()=>{if(rt!==fe)return;let k=0;for(let nt of P)d[nt]&&!me[nt]&&ch(Ao(nt,u,d[nt].l))&&(zt(nt),k=1);k&&Wt()})};function Wt(){ve();let P=[],rt=[],k=[],nt=[];for(let j in d){for(let It of d[j].fires)P.push(It),k.push([It[0],It[1]+It[3]*.6,It[2],It[3]*1.5]),It[1]<4&&nt.push([It[0],0,It[2],5+It[3]*5]);d[j].smokes.forEach((It,Ut)=>{for(let ce=0;ce<7;ce++)rt.push([It[0],It[1],It[2],(ce/7+ps(It[0],It[2]+Ut))%1])});for(let It of d[j].lamps)k.push([It[0],It[1],It[2],It[3]*.9]),It[1]<4&&nt.push([It[0],0,It[2],7*It[3]]);j!=="wall"&&d[j].l&&j!=="rally"&&nt.push([an[j][0]+1,0,an[j][1]+an[j][2]*.7,an[j][2]*2.1])}X.set(P.length?P:[[0,-50,0,0]]),st.set(rt.length?rt:[[0,-50,0,0]]),ht.set(k),ft.set(nt),p&&p.wallH(d.wall?[0,1.6,1.9,3.15,3.55,3.95][rn(d.wall.l)]:0),p&&p.workers(Object.values(d).flatMap(j=>j.workers)),n.shadowMap.needsUpdate=!0}let Ie=[],qt=null;function oi(){Ie.forEach(Mt=>{s.remove(Mt),Mt.userData.ortak||Mt.geometry.dispose(),Mt.dispose&&Mt.dispose()});let P=[],rt=[],k=[[],[],[],[],[]];Ie=[];let nt=Wd[u],j=vn(99+u),It={},Ut=(Mt,Dt,Rt,Yt,Ot)=>{if(so[Mt]){rt.push(...el(Mt,Dt,Ot??fs(Dt,Rt),Rt,Yt*so[Mt],j,fs));return}if(ma[Mt]){P.push([Mt,Dt,Ot??fs(Dt,Rt)-.04,Rt,Yt*ma[Mt][2]*(.92+j()*.16),j()<.5?1:-1,.9+j()*.16]);return}if(ro[Mt]){rt.push([Mt,Dt,Ot??fs(Dt,Rt)-.03,Rt,Yt*ro[Mt]*(.85+j()*.3),1,.9+j()*.2]);return}if(Mt==="rock"||Mt==="dikili"){let Vi=Mt==="dikili"?4:[0,1,2,3,1,0][Math.floor(j()*6)];k[Vi].push([Dt,Ot??fs(Dt,Rt)-.05,Rt,Yt*(Mt==="rock"?1.9:1.55),j()*6.28]);return}let xe=j()<.5?0:1,ke=Mt+xe;(It[ke]=It[ke]||[]).push([Dt,Ot??fs(Dt,Rt)-.04,Rt,Yt,j()*6.28])},ce=x(),he=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Pe=(Mt,Dt,Rt)=>{if(he.some(Yt=>Mt>Yt[0]-Rt*.3&&Mt<Yt[2]+Rt*.3&&Dt>Yt[1]-Rt*.3&&Dt<Yt[3]+Rt*.3))return!1;for(let Yt in ce){let[Ot,xe,ke]=ce[Yt];if(Yt!=="wall"&&Math.abs(Mt-Ot)<ke+Rt&&Math.abs(Dt-xe)<ke+Rt)return!1}return!0},Ue=(Mt,Dt,Rt)=>[...ga,[-5.6,13.4,5.6,24.6]].some(Ot=>Mt>Ot[0]-Rt&&Mt<Ot[2]+Rt&&Dt>Ot[1]-Rt&&Dt<Ot[3]+Rt);for(let Mt=0;Mt<7;Mt++){let Dt=Mt/7*6.283+.2,Rt=28.4+Math.sin(Dt)*3.1,Yt=27.8+Math.cos(Dt)*3.1;k[Mt%2?4:3].push([Rt,0,Yt,Mt%2?1.35:1.8,Dt+Math.PI])}k[0].push([28.4,0,27.8,3.4,.4]);for(let Mt=0;Mt<22;Mt++){let Dt=j()*6.283,Rt=48+j()*55,Yt=Math.cos(Dt)*Rt,Ot=Math.sin(Dt)*Rt;if(!(Math.max(Math.abs(Yt),Math.abs(Ot))<45||cl(Yt,Ot)<.5||ds(Yt,Ot,ol)<.2||Ot>36&&Math.abs(Yt)<6)){Ut("dikili",Yt,Ot,1+j()*1.1);for(let xe=0;xe<3;xe++)Ut("rock",Yt+(j()-.5)*5,Ot+(j()-.5)*5,.7+j()*.8)}}for(let[Mt,Dt]of[[4.6,40.6],[-4.6,40.6]])Ut("dikili",Mt,Dt,.95);{let Mt=(Dt,Rt,Yt,Ot,xe)=>{for(let ke=0,Vi=0;ke<Dt*14&&Vi<Dt;ke++){let ln=j()*6.283,C=Yt+j()*(Ot-Yt),G=Ot<50,E=G?(j()-.5)*68:Math.cos(ln)*C,b=G?(j()-.5)*68:Math.sin(ln)*C;(G?!Pe(E,b,1.1)||Ue(E,b,.8)||ds(E,b,wi)<.25:Math.max(Math.abs(E),Math.abs(b))<45||cl(E,b)<.5||ds(E,b,ol)<.2||b>36&&Math.abs(E)<6)||(Ut(Rt[Math.floor(j()*Rt.length)],E,b,xe*(.8+j()*.4)),Vi++)}};Mt(9,["kayalar","kutukler"],0,1,.8),Mt(u===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Mt(26,["kayalar","kayalar","kutukler"],48,110,1.1),u!==1&&Mt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),u===0&&(Ut("magara",-52,-30,1.6),Ut("magara",48,34,1.4),Ut("buz",-29.2,-21.5,.62),Ut("buz",-18.6,-5.6,.55))}let Ae=ho-2.9;for(let Mt=-Ae+2;Mt<=Ae-2;Mt+=2.7){let Dt=()=>(j()-.5)*.5,Rt=nt.row[Math.floor((Mt+60)/9.5)%3];Ut(Rt,Mt+Dt(),-Ae+Dt(),.6+j()*.14),Ut(Rt,-Ae+Dt(),Mt+Dt(),.6+j()*.14),Math.abs(Mt)>5&&Ut(j()<.35?nt.row[2]:"bush",Mt+Dt(),Ae+Dt()-.2,j()<.5?.5:.6),Ut(j()<.35?nt.row[1]:"bush",Ae+Dt()-.2,Mt+Dt(),.52)}for(let[Mt,Dt,Rt]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let Yt=Dt;Yt<Rt;Yt+=2.6)for(let Ot of[-1,1]){let xe=Mt?Ot*3.1:Yt,ke=Mt?Yt:Ot*3.1;Pe(xe,ke,-.4)&&Ut("bush",xe,ke,.8)}for(let Mt=0;Mt<260;Mt++){let Dt=(j()-.5)*70,Rt=(j()-.5)*70;!Pe(Dt,Rt,.9)||Ue(Dt,Rt,1)||ds(Dt,Rt,wi)<.3||on(Dt*.16+5,Rt*.16)>.52&&Ut(j()<.7?nt.trees[Math.floor(j()*8)]:"bush",Dt,Rt,.6+j()*.22)}for(let Mt=0;Mt<(e?1500:600);Mt++){let Dt=(j()-.5)*90,Rt=(j()-.5)*90;if(!Pe(Dt,Rt,.12)||Ue(Dt,Rt,.1)||ds(Dt,Rt,wi)<.12||Math.abs(Math.max(Math.abs(Dt),Math.abs(Rt))-ho)<1.9)continue;let Yt=j();Yt<.82?Ut("grass",Dt,Rt,.8+j()*.6):Yt<.92?Ut(u===1?"grass":"flower",Dt,Rt,.7+j()*.4):Yt<.965?Ut("rock",Dt,Rt,.4+j()*.5):u===1?Ut("rock",Dt,Rt,.6+j()*.4):Ut("fern",Dt,Rt,.8+j()*.5)}if(u!==1)for(let[Mt,Dt]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Pe(Mt,Dt,.3)&&Ut("stump",Mt,Dt,.95);for(let Mt=0;Mt<26;Mt++){let Dt=j()*6.283,Rt=wi[0]+Math.cos(Dt)*wi[2]*1.16,Yt=wi[1]+Math.sin(Dt)*wi[3]*1.12;if(Pe(Rt,Yt,-.6)){let Ot=j();Ut(Ot<.4?"rock":Ot<.8?"reed":"bush",Rt,Yt,Ot<.4||Ot>=.8?.4+j()*.4:.8+j()*.4)}}for(let Mt=0;Mt<(e?1500:800);Mt++){let Dt=j()*6.283,Rt=47+Math.pow(j(),.8)*95,Yt=Math.cos(Dt)*Rt*1.02,Ot=Math.sin(Dt)*Rt;if(Math.max(Math.abs(Yt),Math.abs(Ot))<45||cl(Yt,Ot)<.5||ds(Yt,Ot,ol)<.2||Ot>36&&Math.abs(Yt+3*Math.sin((Ot-40)*.06))<5||on(Yt*.06,Ot*.06+20)<.43&&j()<.85)continue;let ke=fs(Yt,Ot);ke>17||Ut(j()<.9?nt.trees[Math.floor(j()*8)]:j()<.5?"rock":"bush",Yt,Ot,.85+j()*.5,ke-.1)}let Je=new ue,zi=new Ze,wn=new q(0,1,0),Hi=new yt;{let Mt=e?60:44,Dt=P.filter(Ot=>dr[Ot[0]]&&Math.hypot(Ot[1],Ot[3])<Mt),Rt=P.filter(Ot=>!Dt.includes(Ot)),Yt=mh(Rt);for(let Ot of[...gr(Dt,j),...gr(rt.filter(xe=>xe[0]==="bush"||!ro[xe[0]]),j),...gr(rt.filter(xe=>xe[0]!=="bush"&&ro[xe[0]]),j,!1)])s.add(Ot),Ie.push(Ot);s.add(Yt),Ie.push(Yt),xt.set(u===2?P.filter(Ot=>Ot[0]==="kiraz"&&Math.abs(Ot[1])<40&&Math.abs(Ot[3])<40).flatMap(Ot=>[0,1,2,3].map(xe=>[Ot[1]+(ps(xe,Ot[1])-.5)*3,ps(Ot[3],xe),Ot[3]+(ps(Ot[1],xe)-.5)*3,3+xe*.4])):[[0,0,0,-50]])}k.forEach((Mt,Dt)=>{if(!Mt.length)return;let Rt=new tn(il(Dt,u===1),ih,Mt.length),Yt=new yt(u===1?"#fff0d8":u===2?"#e8efdf":"#e6edf5");Rt.customDepthMaterial=pr,Rt.userData.ortak=1,Mt.forEach(([Ot,xe,ke,Vi,ln],C)=>{Rt.setMatrixAt(C,Je.compose(new q(Ot,xe,ke),zi.setFromAxisAngle(wn,ln),new q(Vi,Vi*(.9+j()*.25),Vi))),Rt.setColorAt(C,Hi.copy(Yt).multiplyScalar(.95+j()*.3))}),Rt.castShadow=Rt.receiveShadow=!0,Rt.frustumCulled=!1,s.add(Rt),Ie.push(Rt)});for(let Mt in It){let Dt=Mt.slice(0,-1),Rt=new tn(zC(Dt,+Mt.slice(-1)),gh.inst,It[Mt].length);It[Mt].forEach(([Yt,Ot,xe,ke,Vi],ln)=>{Rt.setMatrixAt(ln,Je.compose(new q(Yt,Ot,xe),zi.setFromAxisAngle(wn,Vi),new q(ke,ke*(.92+j()*.2),ke)));let C=.86+j()*.26;Rt.setColorAt(ln,Dt==="grass"||Dt==="reed"?Hi.set((ae(nt.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:C,u===1?1:C,u===1?.7:C):Dt==="rock"?Hi.set(nt.rock).multiplyScalar(1.9):Hi.setRGB(C,C,C*.95))}),Rt.castShadow=!["grass","flower","fern","reed"].includes(Dt),Rt.receiveShadow=!0,Rt.frustumCulled=!1,s.add(Rt),Ie.push(Rt)}}let De=1,je="",$e=-1,_i=Bf(s,e),Ri=(P,rt)=>{let k=$t.night.value;Ef(P,t.saat?t.saat():12,$t.snow.value,u===1?1:0);let nt=[ne.alt,ne.bul,ne.sis].map(It=>Math.round(It*60)).join();nt!==je&&(je=nt,ii()),yf(o,De),$e!==ne.surum&&($e=ne.surum,a.position.copy(ne.gun).multiplyScalar(117),n.shadowMap.needsUpdate=!0);let j=ne.sis;s.fog.near=170*(1-j)+pt.d*.32*j,s.fog.far=460*(1-j)+(pt.d*1.45+40)*j,Kn.uF.value.set(s.fog.near,s.fog.far),_i.kare(rt,pt.x,0,pt.z,pt.d,r,k),V.g.instanceCount=Math.round(W*(.55+.45*bi(ne.ad)))},bi=P=>P==="firtina"||P==="yagmur"?1:P==="sis"?.7:0,W=V.g.instanceCount;function ii(){let P=Wd[u],rt=$t.night.value;M.c0.value.set(P.g0),M.c1.value.set(P.g1),M.c2.value.set(P.g2),M.rk.value.set(P.rock),M.hi.value.set(P.hi),z.w0.value.set(P.w0),z.w1.value.set(P.w1);let k=new yt(P.sky).lerp(new yt("#0e1a35"),rt),nt=new yt(P.fog).lerp(new yt("#142240"),rt);s.background.copy(k.lerp(nt,.6)),s.fog.color.copy(nt),z.fg.value.copy(nt),Kn.fg.value.copy(nt),a.color.set("#fff0d2").lerp(new yt("#7fa4ff"),rt),a.intensity=3.1*(1-rt)+.95*rt,o.intensity=1.75*(1-rt)+.62*rt,o.color.set("#d2e8ff").lerp(new yt("#5a76c8"),rt),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new yt("#28305a"),rt),c.intensity=.5*(1-rt)+.06*rt,A.intensity=26*(.25+rt*2.2),h.intensity=60*rt,xf({sun:a,hemi:o,fill:c,sc:s},rt,u===1?1:0),De=o.intensity,z.fg.value.copy(s.fog.color),Kn.fg.value.copy(s.fog.color)}let be=0,pe={},wt=P=>{let rt="u"+u+P;return pe[rt]?pe[rt].mesh?pe[rt]:null:(pe[rt]={},Promise.all([co(rt+".bin?v="+Ji),al("canli.webp?v="+Ji)]).then(([k])=>{let nt=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+rt[1]],j=new mr(k,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),It=j.ekle;j.ekle=(Ut,ce,he,Pe,Ue,Ae,Je,zi)=>It.call(j,Ut,ce,he,Pe,Ue,Ae,Je,0,0,0,zi||nt,0),s.add(j.mesh),pe[rt]=j}).catch(k=>{console.error(k)}),null)};function Ke(){for(let P in pe)pe[P].mesh&&(pe[P].mesh.visible=!1);M.tMap.value&&M.tMap.value.dispose(),M.tMap.value=HC(u,x(),e?2048:1024),qt&&(s.remove(qt),qt.geometry.dispose()),qt=St(VC(u)),s.add(qt);for(let P in d)P in x()||(s.remove(d[P].grp),delete d[P]);for(let P in x())zt(P);oi(),p&&p.dispose(),p=Gd(s,u,gh.char,{blobG:Ft,blobM:Ht,quad:Y,WALL:Yd,HS:ho,asker:wt}),Wt(),ii()}let pt={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},Zt=()=>{pt.td=Ci(pt.td,34,210),pt.tx=Ci(pt.tx,-36,36),pt.tz=Ci(pt.tz,-36,40),pt.tp=Ci(pt.tp,.42,1.2)},F=()=>{let P=Math.cos(pt.p)*pt.d;r.position.set(pt.x+Math.sin(pt.a)*P,Math.sin(pt.p)*pt.d,pt.z+Math.cos(pt.a)*P),r.lookAt(pt.x,1,pt.z)},S=new Map,Z=0,dt=0,lt=0,Bt=0,vt=(P,rt)=>{let k=2*Math.tan(r.fov*Math.PI/360)*pt.d/i.clientHeight,nt=-P*k,j=-rt*k/Math.sin(pt.p),It=Math.sin(pt.a),Ut=Math.cos(pt.a);return[nt*Ut+j*It,-nt*It+j*Ut]},at=null;i.addEventListener("pointerdown",P=>{if(!at){try{i.setPointerCapture(P.pointerId)}catch{}S.set(P.pointerId,[P.clientX,P.clientY]),S.size===1&&(Z=0),dt=lt=0,t.touch&&t.touch()}}),i.addEventListener("pointermove",P=>{let rt=S.get(P.pointerId);if(!rt)return;let k=[P.clientX,P.clientY];if(S.size===1){let nt=k[0]-rt[0],j=k[1]-rt[1];if(Z+=Math.abs(nt)+Math.abs(j),Z<7)return;if(P.buttons===2||P.shiftKey)pt.ta-=nt*.006,pt.tp+=j*.004;else{let[It,Ut]=vt(nt,j);pt.tx+=It,pt.tz+=Ut,pt.x+=It,pt.z+=Ut,dt=It,lt=Ut}}else{Z=99;let nt=[...S.entries()].find(([Ae])=>Ae!==P.pointerId)[1],j=Math.hypot(rt[0]-nt[0],rt[1]-nt[1]),It=Math.hypot(k[0]-nt[0],k[1]-nt[1]),Ut=Math.atan2(rt[1]-nt[1],rt[0]-nt[0]),ce=Math.atan2(k[1]-nt[1],k[0]-nt[0]);j>8&&It>8&&(pt.td*=j/It);let he=ce-Ut;he>3&&(he-=6.283),he<-3&&(he+=6.283),pt.ta+=he;let[Pe,Ue]=vt((k[0]-rt[0])/2,(k[1]-rt[1])/2);pt.tx+=Pe,pt.tz+=Ue}S.set(P.pointerId,k),Zt()});let At=P=>{if(S.has(P.pointerId)){if(S.delete(P.pointerId),P.type==="pointerup"&&Z<7&&!S.size){let rt=i.getBoundingClientRect(),k=H(P.clientX-rt.left,P.clientY-rt.top);t.tap&&t.tap(k)}S.size&&(Z=99)}};i.addEventListener("pointerup",At),i.addEventListener("pointercancel",At),i.addEventListener("contextmenu",P=>P.preventDefault()),i.addEventListener("wheel",P=>{P.preventDefault(),!at&&(pt.td*=Math.exp(P.deltaY*.0012),Zt())},{passive:!1});let mt=new q,kt=(P,rt,k)=>(mt.set(P,rt,k).project(r),[(mt.x*.5+.5)*i.clientWidth,(-mt.y*.5+.5)*i.clientHeight,mt.z]);function H(P,rt){let k=null,nt=1;for(let j in d){let[It,Ut,ce]=an[j],he=Math.min(d[j].top,9),Pe=kt(It,he*.4,Ut),Ue=kt(It+Math.cos(pt.a)*ce,he*.4,Ut-Math.sin(pt.a)*ce),Ae=Math.hypot(Ue[0]-Pe[0],Ue[1]-Pe[1]),Je=Math.hypot((P-Pe[0])/Ae,(rt-Pe[1])/(Ae*.9));Je<nt&&(nt=Je,k=j)}return k}let ot=()=>{let P=i.clientWidth,rt=i.clientHeight;!P||!rt||(n.setSize(P,rt,!1),r.aspect=P/rt,r.updateProjectionMatrix())};new ResizeObserver(ot).observe(i),ot(),Ke(),F();let gt=performance.now(),Et=0,Tt=0,Lt=0;function Xt(P){if(t.elle||(g=requestAnimationFrame(Xt)),!I)return;let rt=Math.min(.1,(P-Bt)/1e3||.016);Bt=P;let k=$t.time.value=(P-gt)/1e3;if(Lt++,at){at.kare(rt,P,k);return}if(ti.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(be-=rt)<0){be=.3+Math.random()*.4;let j=$t.night.value,It=$t.snow.value;if(ai.dongu("d_ruzgar",.08+It*.24),ai.dongu("d_kus",(1-It)*(1-j)*.34),ai.dongu("d_gece",(1-It)*j*.3),j<.5&&Math.random()<.5){let Ut=an.smith;if(Ut){let ce=Math.hypot(Ut[0]-pt.x,Ut[1]-pt.z);ai.cal("cekic",.22*Math.max(0,1-ce/(pt.d*.6+10)),0,1)}}}Ri(rt,k),qi.uT.value=k,qi.uN.value=$t.night.value,qi.uSD.value.copy(ti.uSD.value),S.size||(pt.tx+=dt,pt.tz+=lt,dt*=.92,lt*=.92,Zt());let nt=1-Math.exp(-rt*11);for(let j of["x","z","d","a","p"])pt[j]+=(pt["t"+j]-pt[j])*nt;F();{let j=Kt?pt.d>84:pt.d>92;if(j!==Kt){Kt=j;for(let It in d)oh(d[It].grp,Kt)}for(let It in pe)pe[It].kademe&&pe[It].kademe(Kt?2:1)}if(Math.abs(Et-$t.night.value)>.002&&($t.night.value+=(Et-$t.night.value)*Math.min(1,rt*2.2),ii()),Math.abs(Tt-$t.snow.value)>.002){let j=$t.snow.value;$t.snow.value+=(Tt-j)*Math.min(1,rt*1.6),j>.5!=$t.snow.value>.5&&(n.shadowMap.needsUpdate=!0)}for(let j in d){let It=d[j];for(let[Ut,ce,he]of It.spin)Ut.rotateOnAxis(ce,he*rt);if(It.born){let Ut=(P-It.born)/620;if(Ut<1){let ce=1+.16*Math.sin(Ut*Math.PI)*(1-Ut)-Math.pow(1-Ut,4)*.5;It.grp.scale.set(2-ce,ce,2-ce)}else It.grp.scale.set(1,1,1),It.born=0}}A.intensity=26*(.25+$t.night.value*2.2)*(1+.14*Math.sin(k*11)*Math.sin(k*7.3)),Nt.value.set(pt.x+Math.sin(pt.a)*8,0,pt.z+Math.cos(pt.a)*8),V.m.visible=$t.snow.value>.02,p&&p.tick(k,rt),n.render(s,r),t.frame&&t.frame(kt,P)}return t.elle||(g=requestAnimationFrame(Xt)),{kare:Xt,sc:s,yeni(P){u=P,$t.tr.value=P;for(let rt in me)delete me[rt];Ke()},ic:{wm:O,WU:z,smat:y,look:ii},alt(P){at=P,S.clear(),dt=lt=0,P||(ii(),ot(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0)},size:ot,C:pt,S:d,re:n,SLOT:an,scr:kt,pick:H,stage:rn,lim:Zt,set(P){if(P.lv&&(f=P.lv),P.tr!=null&&P.tr!==u)u=P.tr,$t.tr.value=u,Ke();else if(P.lv){let rt=0;for(let k in x())(!d[k]||d[k].l!==f(k))&&((d[k]?rn(d[k].l):-1)!==rn(f(k))&&!me[k]?(zt(k),d[k].born=performance.now(),rt=1):d[k].l=f(k));rt&&Wt()}P.night!=null&&(Et=+P.night),P.snow!=null&&(Tt=P.snow?1:0)},insa(P,rt){["wall","rally","trap"].includes(P)||!d[P]||!!me[P]==!!rt||(me[P]=rt?1:0,zt(P),d[P].born=performance.now(),Wt())},focus(P,rt){let[k,nt,j]=an[P];pt.tx=k+.5,pt.tz=nt+.5,pt.td=rt||Math.max(46,j*11),dt=lt=0,Zt()},live(P){I=P},frames:()=>Lt,info:()=>n.info.render}}var ei=150,Ui=6.28318,Yn=(i,t,e)=>new q(i,t,e),Sn=(i,t,e)=>i+(t-i)*e,vi=[{id:"ev",tip:"koy",ad:"K\xF6y\xFCm",x:0,z:2,R:14,tr:0,l:12,ben:1},{id:"k1",tip:"koy",ad:"Kuzgun Yurdu",x:-50,z:-80,R:13,tr:0,l:9},{id:"k2",tip:"koy",ad:"Ayaz Kalesi",x:72,z:-92,R:13,tr:0,l:17},{id:"k3",tip:"koy",ad:"Serap Vahas\u0131",x:-66,z:88,R:13,tr:1,l:11},{id:"k4",tip:"koy",ad:"Kumkap\u0131",x:26,z:84,R:13,tr:1,l:18},{id:"k5",tip:"koy",ad:"Ye\u015Fil Vadi",x:-48,z:0,R:13,tr:2,l:8},{id:"k6",tip:"koy",ad:"Me\u015Fe Kalesi",x:88,z:16,R:13,tr:2,l:15},{id:"k7",tip:"koy",ad:"Alt\u0131n Kum",x:86,z:78,R:13,tr:1,l:7},{id:"b0",tip:"boss",b:0,ad:"Fafnir",tur:"Runik Ejder",l:40,x:106,z:-36,R:17,s:1.8},{id:"b1",tip:"boss",b:1,ad:"Gorgoroth",tur:"Kaya Titan\u0131",l:30,x:-92,z:-42,R:15,s:1.8},{id:"b2",tip:"boss",b:2,ad:"Jormung",tur:"Buz Devi",l:35,x:6,z:-112,R:15,s:1.8},{id:"b3",tip:"boss",b:3,ad:"Azazel",tur:"\xC7\xF6l Deh\u015Feti",l:25,x:-14,z:116,R:15,s:1.75},{id:"b4",tip:"boss",b:4,ad:"Kelpie",tur:"Deniz Canavar\u0131",l:20,x:-78,z:36,R:0,s:1.85,sy:-.25},{id:"n0",tip:"kay",k:"f6",ad:"Bu\u011Fday Tarlas\u0131",r:"tah\u0131l",x:24,z:14,R:6,l:4},{id:"n1",tip:"kay",k:"f7",ad:"Vadi Tarlas\u0131",r:"tah\u0131l",x:-22,z:22,R:6,l:3},{id:"n2",tip:"kay",k:"f0",ad:"Orman Kamp\u0131",r:"odun",x:-24,z:-24,R:6,l:5},{id:"n3",tip:"kay",k:"f5",ad:"Ta\u015F Oca\u011F\u0131",r:"ta\u015F",x:24,z:-28,R:6,l:5},{id:"n4",tip:"kay",k:"f4",ad:"Demir Madeni",r:"demir",x:68,z:-20,R:6,l:7},{id:"n5",tip:"kay",k:"f5",ad:"Buz Oca\u011F\u0131",r:"ta\u015F",x:-18,z:-74,R:6,l:6,tr:0},{id:"n6",tip:"kay",k:"f4",ad:"Kum Madeni",r:"demir",x:-34,z:66,R:6,l:6,tr:1},{id:"n7",tip:"kay",k:"f8",ad:"Vaha Tarlas\u0131",r:"tah\u0131l",x:58,z:98,R:6,l:6,tr:1},{id:"n8",tip:"kay",k:"f0",ad:"\xC7am Kamp\u0131",r:"odun",x:60,z:-62,R:6,l:6,tr:0},{id:"c0",tip:"kamp",ad:"Haydut Kamp\u0131",x:14,z:38,R:6,l:6},{id:"c1",tip:"kamp",ad:"Ya\u011Fmac\u0131 Kamp\u0131",x:-4,z:-42,R:6,l:9},{id:"c2",tip:"kamp",ad:"\xC7\xF6l Haydutlar\u0131",x:60,z:52,R:6,l:14},{id:"c3",tip:"kamp",ad:"Buzul Ya\u011Fmac\u0131lar\u0131",x:-88,z:-102,R:6,l:18}],Ps=[-93,36,25,20],dl=(i,t)=>{let e=Math.atan2(t-Ps[1],i-Ps[0]);return Math.hypot((i-Ps[0])/Ps[2],(t-Ps[1])/Ps[3])-1-.07*Math.sin(e*3+1)-.05*Math.sin(e*5)},Ia=i=>46+13*Math.sin(i*.029+.7)+5*Math.sin(i*.083),pl=(i,t)=>(Math.abs(i-Ia(t))-3.4)/3.2,gl=[-58,-14,40,92],bn=(i,t)=>{let e=t+26*(on(i*.018+3,t*.018+7)-.5);return[1-ui(-58,-42,e),ui(42,58,e)]},ll=(i,t)=>1-ui(14,25,Math.hypot(i-106,t+36)+7*(gs(i*.12,t*.12)-.5)),ep=[];var fo=null,Le=121,ks=2*ei/(Le-1),Ch=(i,t)=>{let e=1-Math.abs(2*gs(i*.021+7.3,t*.021+2.1)-1),n=Math.max(Math.abs(i),Math.abs(t)),s=ui(.8,.97,e)*ui(.38,.55,gs(i*.012+40,t*.012))+ui(118,148,n+10*(gs(i*.05,t*.05)-.5))*1.25;for(let r of vi){let a=r.tip==="boss"&&r.b===4?22:r.R+3,o=Math.hypot(i-r.x,t-r.z);o<a+16&&(s*=ui(a,a+15,o))}return s*=ui(.4,3,pl(i,t))*ui(.15,.7,dl(i,t)),s},hl=(i,t)=>{if(!fo)return 0;let e=Ci((i+ei)/ks,0,Le-1.001),n=Ci((t+ei)/ks,0,Le-1.001),s=e|0,r=n|0,a=e-s,o=n-r,c=(l,A)=>fo[l+A*Le];return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-o)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*o},po=(i,t)=>1-Math.abs(2*gs(i,t)-1),cn=(i,t)=>{let e=Ch(i,t)*(1-.88*hl(i,t)),n=Math.max(0,(on(i*.035+3,t*.035)-.42)*5)+(e>.002?e*(3+17*Math.pow(po(i*.043+9,t*.043+3),1.5)+7*po(i*.11+2,t*.11)+2.6*po(i*.27,t*.27+7)):0)+(on(i*.25,t*.25)-.5)*.5,s=0;for(let a of vi)if(a.R){let o=Math.hypot(i-a.x,t-a.z);o<a.R+8&&(s=Math.max(s,1-ui(a.R,a.R+8,o)))}n*=1-s;let r=a=>{let o=ui(.35,-.4,a);n=n*(1-ui(1.4,.15,a))-o*2.2};return r(pl(i,t)),r(dl(i,t)*5),n},KC=(i,t)=>{for(let e of gl){let n=i-Ia(e);if(Math.abs(t-e)<2.2&&Math.abs(n)<8.4)return .5+1.15*Math.sqrt(Math.max(0,1-(n/8.4)**2))}return-9},uo=(i,t)=>Math.max(cn(i,t),KC(i,t),-.75),Ir=null,ul=(i,t)=>[Ci(Math.round((i+ei)/ks),1,Le-2),Ci(Math.round((t+ei)/ks),1,Le-2)];function YC(){Ir=new Float32Array(Le*Le);for(let i=0;i<Le;i++)for(let t=0;t<Le;t++){let e=-ei+t*ks,n=-ei+i*ks,r=1+Ch(e,n)*26;pl(e,n)<.55&&(r=gl.some(a=>Math.abs(n-a)<1.8)?1:900),dl(e,n)<.05&&(r=900),Math.max(Math.abs(e),Math.abs(n))>126&&(r+=40);for(let a of vi)a.R&&Math.hypot(e-a.x,n-a.z)<a.R-1&&(r+=7);Ir[t+i*Le]=r}}function Al(i,t){let[e,n]=ul(...i),[s,r]=ul(...t),a=Le*Le,o=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),l=[],A=e+n*Le,h=s+r*Le,u=p=>Math.hypot(p%Le-s,(p/Le|0)-r)*.28,f=(p,g)=>{l.push([g,p]);let I=l.length-1;for(;I;){let x=I-1>>1;if(l[x][0]<=l[I][0])break;[l[x],l[I]]=[l[I],l[x]],I=x}},d=()=>{let p=l[0],g=l.pop();if(l.length){l[0]=g;let I=0;for(;;){let x=2*I+1;if(x>=l.length||(x+1<l.length&&l[x+1][0]<l[x][0]&&x++,l[I][0]<=l[x][0]))break;[l[x],l[I]]=[l[I],l[x]],I=x}}return p};for(o[A]=0,f(A,u(A));l.length;){let[p,g]=d();if(g===h)break;if(p>o[g]+u(g)+.001)continue;let I=g%Le,x=g/Le|0;for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){if(!y&&!M)continue;let B=I+y,_=x+M;if(B<1||_<1||B>Le-2||_>Le-2)continue;let v=B+_*Le,w=o[g]+(y&&M?1.414:1)*(Ir[g]+Ir[v])/2;w<o[v]&&(o[v]=w,c[v]=g,f(v,w+u(v)))}}let m=[];for(let p=h;p!==-1;p=c[p])m.push([-ei+p%Le*ks,-ei+(p/Le|0)*ks]);m.reverse(),m[0]=[...i],m[m.length-1]=[...t];for(let p=0;p<4;p++)m=m.map((g,I)=>I&&I<m.length-1&&!gl.some(x=>Math.abs(g[1]-x)<3&&Math.abs(g[0]-Ia(x))<10)?[(m[I-1][0]+2*g[0]+m[I+1][0])/4,(m[I-1][1]+2*g[1]+m[I+1][1])/4]:g);return m}var fl=class i{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:n}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=(t-n[s-1])/(n[s]-n[s-1]||1),a=e[s-1],o=e[s];return[Sn(a[0],o[0],r),Sn(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let n=0;n<this.L.length;n++)this.d[n]<t&&e.push(this.L[n]);return e.push(this.at(t).slice(0,2)),new i(e)}ters(){return new i([...this.L].reverse())}};function ip(i,t,e){let n=fa(`${e?"kale":"sehir"}_${i}_${t<8?2:t<13?3:t<18?4:5}`);if(n)return n;let s=Fd(()=>oo("main",i,t,7.4)),r=us[i],a=t<8?2:t<13?3:t<18?4:5,o=13.2;s.ao=0;let c=7,l=i===1?r.wall:t<8?r.wood:r.stone,A=1.9+a*.28;s.push(0,0,0);for(let f=0;f<c;f++){let d=.62+f/(c-1)*(Ui-1.24),m=10.1;He(s,r,i,Math.max(1,a-1),Math.sin(d)*m,Math.cos(d)*m,2.5,2.1,1.35,{ry:d+Math.PI,rh:i===1?.8:1.3})}let h=34,u=.2;for(let f=0;f<h;f++){let d=u+(Ui-2*u)*(f+.5)/h,m=Ui*o/h*.96;s.push(Math.sin(d)*o,0,Math.cos(d)*o,d),s.with(i===1?"siva":t<8?"kalas":"kaya",()=>{s.box(0,-.5,0,m,A+.5,.8,l,{j:.05,tz:.85});for(let p of[-1,1])s.box(p*m*.25,A,.18,m*.26,.42,.32,l,{j:.06})}),s.box(0,A*.72,.4,m,.14,.08,i===1?r.trim:r.wood2),s.pop()}for(let f=0;f<8;f++){let d=f<2?(f?1:-1)*u*1.05:u+(Ui-2*u)*(f-1)/7,m=Math.sin(d)*o,p=Math.cos(d)*o;s.push(m,0,p,d),s.with(i===1?"siva":"kaya",()=>s.cyl(0,-.5,0,1.05,.92,A+1.7,9,l===r.wood?r.stone:l,{j:.06})),i===1?K.dome(s,0,A+1.2,0,.85,f<2?r.gold:r.roof,{n:10}):(s.cyl(0,A+1.15,0,1.15,1.15,.22,9,r.dark,{cap:1}),s.croof(0,A+1.35,0,1.35,1.5,9,r.roof,{bell:1})),f<2&&K.flag(s,0,A+3,0,1.3,.7,r.ban,.5),s.pop()}return s.pop(),s}function WC(i){let t=fa("kamp_"+i);if(t)return t;let e=new Oi(31),n=us[i];e.workers=[],e.subs=[];for(let s=0;s<4;s++){let r=s*1.45+2.2,a=4.1;e.push(Math.sin(r)*a,0,Math.cos(r)*a,r),e.with("kumas",()=>{e.cyl(0,0,0,1.5,0,2.3,8,s%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let o=0;o<4;o++)e.beam([0,2,0],[Math.sin(o*1.57+.4)*.5,2.8,Math.cos(o*1.57+.4)*.5],.08,n.wood2);e.pop()}for(let s=0;s<12;s++){let r=s/12*Ui+.1;s>9||(e.push(Math.sin(r+1)*6.2,0,Math.cos(r+1)*6.2,r+1),e.beam([0,-.2,0],[0,1.6,.7],.22,n.wood,{tp:.3}),e.beam([.5,-.2,0],[.5,1.4,.6],.2,n.wood2,{tp:.3}),e.pop())}return K.logs,e.with("kaya",()=>{for(let s=0;s<7;s++)e.box(Math.sin(s*.9)*.75,0,Math.cos(s*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:s})}),K.flag(e,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),e.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,n.wood),e}function qC(){let i=new Oi(8);i.ao=0;let t=14,e=8.4;return i.with("kaya",()=>{for(let n=0;n<t;n++){let s=-e+2*e*n/t,r=s+2*e/t,a=(s+r)/2,o=.4+1.15*Math.sqrt(1-(a/e)**2);i.box(a,o-.55,0,2*e/t+.06,.6,4.2,"#a9aaa2",{j:.08});for(let c of[-1,1])i.box(a,o,c*2,2*e/t+.04,.6,.34,"#b8b8ae",{j:.12})}for(let n of[-2.8,2.8])i.box(n,-3,0,1.1,4.2,3.6,"#8f918c",{j:.06});for(let n of[-e,e])for(let s of[-1,1])i.box(n,-.3,s*2.1,.8,1.9,.8,"#b0b0a6",{j:.08})}),i}var Ih=class{constructor(t,e,n=520){this.n=n,this.i=0,this.p=Array.from({length:n},()=>({o:9,u:1}));let s=this.g=new nn,r=new pi(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Ai(new Float32Array(n*4),4),this.c=new Ai(new Float32Array(n*4),4),this.e=new Ai(new Float32Array(n*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Me(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{tNz:ti.tNz},{blending:Ts,blendEquation:sn,blendSrc:Un,blendDst:za}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,n,s,r,a,o,c,l,A,h,u=0,f=0,d=1.2){let m=this.p[this.i=(this.i+1)%this.n];Object.assign(m,{x:t,y:e,z:n,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:u,g:f,sr:d,o:0,d:Math.random()*6}),m.c=A}kare(t){let e=0;for(let n of this.p){if(n.o>=n.u)continue;n.o+=t;let s=n.o/n.u;if(s>=1)continue;let r=Math.exp(-n.sr*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.g*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let a=e++;this.a.setXYZW(a,n.x,n.y,n.z,Sn(n.r,n.r2,Math.sqrt(s)));let o=n.c[0],c=n.c[1]||o;this.c.setXYZW(a,Sn(o.r,c.r,s),Sn(o.g,c.g,s),Sn(o.b,c.b,s),n.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,n.ek,n.d+n.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let n of[this.a,this.c,this.e])n.clearUpdateRanges(),n.addUpdateRange(0,e*n.itemSize),n.needsUpdate=!0}},Ve=i=>new yt(i),Ti={ates:[Ve("#ff9a2e"),Ve("#c81e04")],duman:[Ve("#5a4a44"),Ve("#2a2526")],toz:[Ve("#cbb48c"),Ve("#a8946c")],buz:[Ve("#d4f1ff"),Ve("#74bfe6")],kaya:[Ve("#8f8d80"),Ve("#6b6a60")],yesil:[Ve("#b8ffcf"),Ve("#2fdc7c")],zehir:[Ve("#ffe28a"),Ve("#e08a1c")],su:[Ve("#ffffff"),Ve("#9fdfe0")],sudk:[Ve("#5fd8c0"),Ve("#2b8f98")],kan:[Ve("#ffd8b0"),Ve("#c8583a")],altin:[Ve("#fff3b0"),Ve("#ffc23a")],kar:[Ve("#ffffff"),Ve("#dbe8f4")]};function JC(i,t){let e={tNz:ti.tNz,tMap:{value:i},tC:qi.tC,uT:$t.time,tG:ti.tG,mG:ti.mG,uN:$t.night},n=new Si({color:"#fff"});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},n}var np=["#6fa3e0","#35c2b8","#8cc45c"].map(Ve),XC=Ve("#a03028"),ZC=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],jC=1.3;async function sp(i,t){let{re:e,ic:n}=i,s=e.domElement,r=t.q??1,a=new Js,o=new xi(30,1,3,620);a.fog=new qs("#c5dfeb",150,420),a.background=new yt("#a9d3ee"),await al("canli.webp?v="+t.v);let c=C=>new Promise(G=>setTimeout(()=>G(C&&C()),0)),l=new ns("#fff0d0",3.1),A=new $s("#cfe6ff","#a08c5c",1.75),h=new ns("#ffe0b8",.45);l.castShadow=!0;let u=r?2048:1024;l.shadow.mapSize.set(u,u),l.shadow.bias=-7e-4,l.shadow.normalBias=.09,l.shadow.radius=2,h.position.set(60,40,10),a.add(l,l.target,A,h);let f=vi[0];f.tr=t.tr||0,await c(YC);let d=vi.filter(C=>!C.ben).sort((C,G)=>Math.hypot(C.x,C.z)-Math.hypot(G.x,G.z)),m=[],p=C=>{let G=Math.atan2(f.x-C.x,f.z-C.z),E=C.R?C.R-(C.tip==="koy"?.5:C.tip==="boss"?3:1.5):16;return C.b===4?[-64,35]:(C.tip==="koy"&&(G=0),[C.x+Math.sin(G)*E,C.z+Math.cos(G)*E])},g=[f.x,f.z+13.4];for(let C of d){C.on=p(C);let G=Al(g,C.on);m.push(G);for(let[E,b]of G){let[R,D]=ul(E,b),Q=R+D*Le;Ir[Q]<100&&(Ir[Q]=Math.min(Ir[Q],.28)),ep.push([E,b])}}await c(),fo=new Float32Array(Le*Le);for(let[C,G]of ep){let[E,b]=ul(C,G);for(let R=-3;R<=3;R++)for(let D=-3;D<=3;D++){let Q=E+D+(b+R)*Le;E+D>=0&&b+R>=0&&E+D<Le&&b+R<Le&&(fo[Q]=Math.max(fo[Q],1-ui(1,3.4,Math.hypot(D,R))))}}let I=(()=>{let C=document.createElement("canvas"),G=C.width=C.height=r?1536:1024,E=C.getContext("2d"),b=G/(2*ei),R=J=>(J+ei)*b;E.fillStyle="#000",E.fillRect(0,0,G,G),E.lineCap=E.lineJoin="round",E.globalCompositeOperation="lighter";let D=(J,tt,et,ct)=>{let bt=E.createRadialGradient(R(J),R(tt),0,R(J),R(tt),et*b);bt.addColorStop(0,ct),bt.addColorStop(.72,ct),bt.addColorStop(1,"#000"),E.fillStyle=bt,E.fillRect(R(J)-et*b,R(tt)-et*b,2*et*b,2*et*b)};E.globalCompositeOperation="lighten";for(let[J,tt]of[[3,"#400000"],[2.1,"#900000"],[1.3,"#ff0000"]]){E.strokeStyle=tt,E.lineWidth=J*b;for(let et of m)E.beginPath(),et.forEach(([ct,bt],Qt)=>E[Qt?"lineTo":"moveTo"](R(ct),R(bt))),E.stroke()}for(let J of vi)J.tip==="koy"?(D(J.x,J.z,16.4,"#0000d0"),D(J.x,J.z+14,3,"#b00000")):J.tip==="kamp"?D(J.x,J.z,8.5,"#d00000"):J.tip==="kay"?D(J.x,J.z,7.4,"#900000"):J.b!==4&&D(J.x,J.z,13,J.b===0?"#300000":"#a00000");let Q=new Xs(C);return Q.colorSpace=Bi,Q.anisotropy=4,Q.generateMipmaps=!0,Q.minFilter=ni,Q})();await c();let x=JC(I,ei),y=5,M=2*ei/y,B=r?46:32;for(let C=0;C<y;C++){for(let G=0;G<y;G++){let E=new pi(M,M,B,B).rotateX(-Math.PI/2).translate(-ei+M*(G+.5),0,-ei+M*(C+.5)),b=E.attributes.position,R=E.attributes.normal,D=new Float32Array(b.count*4),Q=.8;for(let tt=0;tt<b.count;tt++){let et=b.getX(tt),ct=b.getZ(tt);b.setY(tt,cn(et,ct));let bt=Yn(cn(et-Q,ct)-cn(et+Q,ct),2*Q,cn(et,ct-Q)-cn(et,ct+Q)).normalize();R.setXYZ(tt,bt.x,bt.y,bt.z);let Qt=bn(et,ct);D[tt*4]=Qt[0],D[tt*4+1]=Qt[1],D[tt*4+2]=ll(et,ct),D[tt*4+3]=ui(.44,.56,on(et*.05+11,ct*.05+3))}E.setAttribute("aw",new Qe(D,4)),E.computeBoundingSphere();let J=new Me(E,x);J.receiveShadow=!0,a.add(J)}await c()}{let E=new pi(660,660,78,78).rotateX(-Math.PI/2),b=E.attributes.position,R=new Float32Array(b.count*4);for(let Q=0;Q<b.count;Q++){let J=b.getX(Q),tt=b.getZ(Q),et=Math.max(Math.abs(J),Math.abs(tt));b.setY(Q,et<147?-14:et<152?cn(Ci(J,-ei,ei),Ci(tt,-ei,ei))-.6:5+26*Math.pow(po(J*.021+9,tt*.021),1.3)+9*po(J*.06,tt*.06));let ct=bn(J,tt);R[Q*4]=ct[0],R[Q*4+1]=ct[1]}E.computeVertexNormals(),E.setAttribute("aw",new Qe(R,4));let D=new Me(E,x);a.add(D)}let _=(C,G,E,b,R,D)=>{let Q=new pi(E-C,b-G,R,D).rotateX(-Math.PI/2).translate((C+E)/2,-.42,(G+b)/2),J=Q.attributes.position,tt=new Float32Array(J.count);for(let ct=0;ct<J.count;ct++)tt[ct]=-.42-cn(J.getX(ct),J.getZ(ct));Q.setAttribute("dp",new Qe(tt,1));let et=new Me(Q,n.wm);et.renderOrder=1,a.add(et)};for(let C=-150;C<150;C+=60){let G=[0,15,30,45,60].map(E=>Ia(C+E));_(Math.min(...G)-9,C,Math.max(...G)+9,C+60,26,44)}_(-122,12,-62,62,44,38),await c();let v={value:1},w={value:0},T=pa(new Si({vertexColors:!0,shadowSide:Ne}),"std",w),N=pa(new Si({vertexColors:!0,shadowSide:Ne}),"std",v),z=[],O=(C,G,E=0,b=1)=>{let R=new xn,D=bn(G.x,G.z)[0]>.5,Q=J=>{let tt=new Me(J.done(),D?N:T);return tt.castShadow=tt.receiveShadow=!0,tt};R.add(Q(C));for(let J of C.subs||[]){let tt=Q(J.g);tt.position.copy(J.p);let et=Yn(0,0,0),ct=new Ze,bt=Yn(1,1,1);J.m.decompose(et,ct,bt),tt.scale.copy(bt),tt.quaternion.copy(ct),R.add(tt),z.push([tt,new q(...J.ax),J.sp,R])}return R.position.set(G.x,.03,G.z),R.rotation.y=E,R.scale.setScalar(b),a.add(R),G.G=R,R};for(let C of vi)C.tip==="koy"?O(ip(C.tr,C.l),C):C.tip==="kay"?O(oo(C.k,C.tr??2,6+C.l,4.2),C,Math.atan2(f.x-C.x,f.z-C.z)*.3,1.15):C.tip==="kamp"&&O(WC(bn(C.x,C.z)[1]>.5?1:0),C),await c();{let G=qC().done();for(let E of gl){let b=new Me(G,bn(Ia(E),E)[0]>.5?N:T);b.position.set(Ia(E),0,E),b.castShadow=b.receiveShadow=!0,a.add(b)}}let U=vn(71),Y=[],it=[[],[],[]].map(()=>[[],[],[],[],[]]),L=(C,G,E)=>{for(let b of vi)if(Math.hypot(C-b.x,G-b.z)<(b.b===4?9:b.R+E))return!1;return pl(C,G)>.55&&dl(C,G)>.06&&hl(C,G)<.72},$=["cam","cam","ikiz","hus","cam","egri","kuru"],X=["mese","uvez","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","mese","kiraz"],st=["hurma","palm","akasya","yuka","ilgin","hurma"];for(let C=0;C<(r?9e3:5200);C++){let G=(U()-.5)*2*(ei-6),E=(U()-.5)*2*(ei-6),b=bn(G,E),R=on(G*.05+11,E*.05+3);if(!L(G,E,1.2))continue;if(ll(G,E)>.25){U()<.16&&Y.push(["kuru",G,cn(G,E)-.1,E,4.2+U()*1.5,U()<.5?1:-1,.42]);continue}let D=b[1]>.5;if(R<(D?.55:.47)?U()>(D?.035:.07):U()>(D?.42:.78))continue;let Q=cn(G,E);if(Q>(b[0]>.5?12:9.5))continue;let J=b[0]>.5,tt=U(),et=J?$:D?st:X,ct=J&&on(G*.09,E*.09)>.56?"cam":et[Math.floor((on(G*.06+50,E*.06)*1.7+U()*.55)%1*et.length)];ct==="kiraz"&&tt>.3||ct==="ilgin"&&tt>.4||Y.push([ct,G,Q-.12,E,ma[ct][2]*(.72+U()*.38),U()<.5?1:-1,.88+U()*.2,J?1:0])}let ht=[[],[]];for(let C=0;C<260;C++){let G=(U()-.5)*270,E=(U()-.5)*270,b=bn(G,E);if(!L(G,E,1.5)||ll(G,E)>.3)continue;let R=b[0]>.5?["yigin","tumsek","dalga","sirt","buz"]:["kayalar","kutukler","kayalar"],D=R[Math.floor(U()*R.length)];ht[b[0]>.5?1:0].push(...el(D,G,0,E,so[D]*(.9+U()*.5),U,cn))}for(let C of[0,1])for(let G of gr(ht[C],U,!0,C?nh:sh))a.add(G);{let C=mh(Y);a.add(C)}let ft=(C,G,E,b,R=.05)=>{let D=bn(C,G),Q=D[1]>.5?0:D[0]>.5?2:1;it[Q][b??[0,1,2,3,1,0][Math.floor(U()*6)]].push([C,cn(C,G)-E*R,G,E,U()*Ui])};for(let C=0;C<2600;C++){let G=(U()-.5)*292,E=(U()-.5)*292,b=Ch(G,E)*(1-hl(G,E));hl(G,E)>.3||!L(G,E,0)||(b>.3&&U()<.3?ft(G,E,3+U()*5.5,null,.16):U()<.1&&ft(G,E,.8+U()*1.7))}for(let C of vi)if(C.tip==="boss"&&C.b!==4)for(let G=0;G<16;G++){let E=G/16*Ui,b=C.x+Math.sin(E)*(C.R+U()*2),R=C.z+Math.cos(E)*(C.R+U()*2);Math.hypot(b-C.on[0],R-C.on[1])<8||ft(b,R,2+U()*2.6,U()<.45?4:null)}for(let C=0;C<18;C++){let G=C/18*Ui;ft(Ps[0]+Math.sin(G)*26,Ps[1]+Math.cos(G)*21,1.4+U()*1.8)}{let C=new ue,G=new Ze,E=Yn(0,1,0),b=new yt,R=["#fff0d8","#e6e9df","#e6edf5"].map(D=>new yt(D));it.forEach((D,Q)=>D.forEach((J,tt)=>{let et={};for(let ct of J){let bt=Math.floor((ct[0]+ei)/60)+"_"+Math.floor((ct[2]+ei)/60);(et[bt]=et[bt]||[]).push(ct)}for(let ct in et){let bt=et[ct],Qt=new tn(il(tt,Q===0),Q===2?nh:sh,bt.length);Qt.customDepthMaterial=pr,bt.forEach(([_t,ut,Gt,le,te],ye)=>{let ci=ll(_t,Gt);Qt.setMatrixAt(ye,C.compose(Yn(_t,ut,Gt),G.setFromAxisAngle(E,te),Yn(le,le*(.9+U()*.4),le))),Qt.setColorAt(ye,b.copy(R[Q]).multiplyScalar((.95+U()*.3)*(1-.78*ci)))}),Qt.castShadow=Qt.receiveShadow=!0,Qt.computeBoundingSphere(),a.add(Qt)}}))}await c();let Nt=vi.filter(C=>C.tip==="kamp").map(C=>[C.x,.4,C.z,1.5]);for(let C=0;C<6;C++)Nt.push([106+Math.sin(C*1.05+.5)*14,.2,-36+Math.cos(C*1.05+.5)*14,1.2]);let V=new Ih(a,n.smat,r?620:360),xt=new Oi(2);xt.ao=0,xt.beam([0,0,-.55],[0,0,.5],.05,"#c9a878"),xt.box(0,-.04,-.5,.16,.08,.22,"#f2ead8",{j:0});let Ft=new tn(xt.done(),St(),80);Ft.frustumCulled=!1,Ft.count=0,a.add(Ft);let Ht=[];function St(){return new Si({vertexColors:!0})}let Kt=new Me(new pi(2,2).rotateX(-Math.PI/2),n.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){float d=length(vU),a=atan(vU.y,vU.x); float r=smoothstep(.80,.84,d)*smoothstep(.95,.91,d)*(.45+.55*step(.25,fract(a*2.5465+uT*.25)))+smoothstep(.94,.955,d)*smoothstep(1.,.98,d)*.8; gl_FragColor=vec4(uC,r*.95+smoothstep(1.,.3,d)*0.+.12*smoothstep(.98,.5,d));
#include <colorspace_fragment>
}`,{uT:$t.time,uC:{value:new yt("#ffe08a")}},{depthTest:!1}));Kt.renderOrder=2,Kt.visible=!1,a.add(Kt);let me=(C,G)=>{let E=new di,b=[],R=[],D=[],Q=Math.ceil(C.u/1.2);for(let tt=0;tt<=Q;tt++){let et=C.u*tt/Q,[ct,bt,Qt]=C.at(et),_t=Math.cos(Qt)*.55,ut=-Math.sin(Qt)*.55;for(let Gt of[-1,1]){let le=ct+_t*Gt,te=bt+ut*Gt;b.push(le,uo(le,te)+.22,te),R.push(Gt*.5+.5,et)}if(tt){let Gt=tt*2;D.push(Gt-2,Gt-1,Gt,Gt-1,Gt+1,Gt)}}E.setAttribute("position",new Xe(b,3)),E.setAttribute("uv",new Xe(R,2)),E.setIndex(D);let J=new Me(E,n.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ if(vU.y<uB)discard; float f=fract((vU.y-abs(vU.x-.5)*1.3)*.42-uT*.7); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); gl_FragColor=vec4(uC,a*.85);
#include <colorspace_fragment>
}`,{uT:$t.time,uC:{value:new yt(G)},uB:{value:0}},{side:Ne,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return J.renderOrder=2,J.frustumCulled=!1,a.add(J),J},zt={},fe={},ve=(C,G)=>{let E="u"+C+G;return zt[E]?zt[E]:(fe[E]||(fe[E]=co(E+".bin?v="+t.v).then(b=>{let R=zt[E]=new mr(b,{max:100,boya:1,kb:.012,ts:ZC});a.add(R.mesh)}).catch(b=>{console.error(b),setTimeout(()=>delete fe[E],4e3)})),null)},Wt=vi.filter(C=>C.tip==="boss");for(let C of Wt)Object.assign(C,{k:"dur",t0:0,k0:"dur",t:Math.random()*3,bl:0,a:Math.atan2(C.on[0]-C.x,C.on[1]-C.z),fl:0,can:1,y:0,next:4+Math.random()*8});let Ie=C=>{C.K||C.yk||(C.yk=1,co("bos"+C.b+".bin?v="+t.v).then(G=>{C.K=new mr(G,{max:1,...Kd[C.b]}),a.add(C.K.mesh)}).catch(G=>{console.error(G),setTimeout(()=>C.yk=0,4e3)}))},qt=(C,G,E=0)=>{C.k===G&&G!=="sal"&&G!=="vur"||(C.k0=C.k,C.t0=C.t,C.bl=1,C.k=G,C.t=E)},oi={sal:1.35,ol:1.7,vur:.35},De=(C,G,E,b,R,D={})=>({tr:C,tp:G,x:E,z:b,y:uo(E,b),a:R,k:"dur",t:Math.random()*2,k0:"dur",t0:0,bl:0,hp:1,next:0,fl:0,hz:.92+Math.random()*.16,s:jC*(.96+Math.random()*.08),...D}),je=[],$e=vi.filter(C=>C.tip==="kamp");for(let C of $e)C.D=[],C.can=1,_i(C);function _i(C){C.D=[],C.can=1;let G=bn(C.x,C.z)[1]>.5?1:0;for(let E=0;E<7;E++){let b=E/7*Ui+.4,R=2.4;C.D.push(De(G,E%3===2?"arc":"inf",C.x+Math.sin(b)*R,C.z+Math.cos(b)*R,b+(E%2?Math.PI:0),{c:XC}))}}let Ri=(C=1)=>{let G=[],E=(b,R,D,Q)=>{for(let J=0;J<R;J++)G.push([b,(J-(R-1)/2)*Q,D])};return C?(E("cav",1,0,0),E("cav",4,3,1.75),E("eli",4,5.6,1.35),E("inf",5,7.4,1.2),E("inf",5,9,1.2),E("arc",5,10.8,1.2)):(E("cav",1,0,0),E("inf",3,2.6,1.2),E("inf",3,4.2,1.2)),G};function bi(C,G,E,b,R={}){let D=new fl(G),Q={tr:C,y:D,s:0,hiz:6.2,dr:"git",sahip:b,col:E,U:Ri(b?1:0).map(([J,tt,et])=>{let ct=D.at(-et);return De(C,J,ct[0],ct[1],ct[2],{w:tt,b:et,c:E})}),...R};return Q.n0=Q.U.length,b&&(Q.ser=me(D,"#7fc4ff")),je.push(Q),Q}function W(C){let G=vi.find(R=>R.id===C);if(!G||G.ben||G.olu)return null;if(je.filter(R=>R.sahip).length>=3)return"dolu";let E=Al(g,G.on),b=bi(f.tr,E,np[f.tr],1,{h:G,ad:["Birinci","\u0130kinci","\xDC\xE7\xFCnc\xFC"].find(R=>!je.some(D=>D.ad===R+" Ordu"))+" Ordu"});return k.iz=b,ai.cal("boru",.5),G.tip==="boss"&&Ie(G),b}let ii=C=>{C.ser&&(a.remove(C.ser),C.ser.geometry.dispose(),C.ser.material.dispose()),je.splice(je.indexOf(C),1),k.iz===C&&(k.iz=null)},be=(C,G)=>{C.dr="don";let E=C.U.find(R=>R.hp>0),b=E?Al([E.x,E.z],g):null;if(!b)return ii(C);C.y=new fl(b),C.s=0,C.ser&&(a.remove(C.ser),C.ser.geometry.dispose(),C.ser=me(C.y,"#b9e59a")),C.U=C.U.filter(R=>R.hp>0),C.topla=1};function pe(C){let G=C.h,E=G.tip==="boss",b=C.U[0],R=Math.atan2(b.x-G.x,b.z-G.z),D=E?[8.2,7,6.8,7.8,8][G.b]:5.2;G.sal=C;let Q=C.U.filter(et=>et.tp!=="arc"),J=C.U.filter(et=>et.tp==="arc"),tt=(et,ct,bt,Qt)=>et.forEach((_t,ut)=>{let Gt=et.length,le=R+(Gt>1?(ut/(Gt-1)-.5)*bt:0),te=ct+(_t.tp==="cav"?.6:0);for(;cn(G.x+Math.sin(le)*te,G.z+Math.cos(le)*te)<-.35&&te<34;)te+=.5;_t.hx=G.x+Math.sin(le)*te,_t.hz2=G.z+Math.cos(le)*te,_t.yr=1,_t.next=.4+Math.random()*1.2});tt(Q.slice(0,10),D+.4,2.5),tt(Q.slice(10),D+2.7,1.9),tt(J,D+8,1.15),E&&G.k==="dur"&&(G.dav="ulu",G.next=.3),C.dr="savas",C.st=0}let wt=Yn(0,0,0),Ke=new ue,pt=new Ze,Zt=new Ki,F=Yn(1,1,1),S=0,Z=(C,G)=>{let E=Math.hypot(C-k.x,G-k.z),b=k.d*.75+12;return E>b?0:(1-(E/b)**2)*Ci(1.25-k.d/170,.25,1)},dt=(C,G)=>((C-k.x)*Math.cos(k.a)-(G-k.z)*Math.sin(k.a))/(k.d*.5),lt=(C,G,E,b=1,R=1)=>j&&ai.cal(C,Z(G,E)*b,dt(G,E),R),Bt=(C,G,E,b,R)=>t.sayi&&t.sayi(C,G,E,b,R),vt=(C,G,E)=>{if(!(C.can<=0)&&(C.can=Math.max(0,C.can-G),C.fl=1,C.tip==="boss"&&Math.random()<.035&&C.k==="dur"&&qt(C,"vur"),C.can<=0)){C.olu=1,C.dt=0,C.tip==="boss"&&(qt(C,"ol"),lt("olum",C.x,C.z,1),Bt(C.x,9,C.z,C.ad+" yenildi!","z")),E.dr="zafer",E.bek=C.tip==="boss"?3.6:2;for(let b of E.U)b.hp>0&&qt(b,"dur",Math.random())}},at=(C,G)=>{C.hp<=0||(C.hp-=G,C.fl=1,C.hp<=0?(qt(C,"ol"),C.ob=0,lt("ah"+(Math.random()*3|0),C.x,C.z,.32)):Math.random()<.5&&qt(C,"vur"))},At=(C,G,E,b)=>{let R=Math.sin(C.a),D=Math.cos(C.a),Q=C.s;return[C.x+(G*D+b*R)*Q,C.y+(C.sy||0)+E*Q,C.z+(-G*R+b*D)*Q]},mt=(C=1)=>(Math.random()-.5)*2*C;function kt(C,G,E,b){let R=Math.sin(C.a),D=Math.cos(C.a);if(C.b===0){if(G>.3&&E<=.3&&lt("sal0",C.x,C.z,.9),G>.36&&G<.84){let[J,tt,et]=At(C,0,4.3,4.1);for(C.pb=(C.pb||0)+b*110;C.pb>1;){C.pb--;let ct=mt(.26),bt=13+Math.random()*5;V.at(J+mt(.2),tt+mt(.2),et+mt(.2),Math.sin(C.a+ct)*bt,-9.5+mt(1.6),Math.cos(C.a+ct)*bt,.9,4,.55+Math.random()*.45,Math.random()<.2?Ti.duman:Ti.ates,.42,Math.random()<.2?0:.7,-7,1.6)}}G>.55&&E<=.55&&H(C,10,2);return}let Q=[0,.5,.5,.47,.48][C.b];if(G>Q&&E<=Q){let[J,,tt]=At(C,0,0,[0,3.1,3.1,3.2,4][C.b]),et=Math.max(uo(J,tt),-.4);S=1,lt("sal"+C.b,C.x,C.z,1);let ct=[0,Ti.kaya,Ti.buz,Ti.toz,Ti.su][C.b],bt=[0,Ti.yesil,Ti.buz,Ti.zehir,Ti.sudk][C.b];for(let Qt=0;Qt<34;Qt++){let _t=Qt/34*Ui,ut=7+Math.random()*5;V.at(J,et+.3,tt,Math.sin(_t)*ut,1.2+Math.random()*2,Math.cos(_t)*ut,1.1,3.4,.8+Math.random()*.5,ct,.42,0,0,2.2)}for(let Qt=0;Qt<40;Qt++){let _t=Math.random()*Ui,ut=Math.random()*5;V.at(J+mt(),et+.4,tt+mt(),Math.sin(_t)*ut,7+Math.random()*8,Math.cos(_t)*ut,.55,.25,.7+Math.random()*.6,Qt%2?bt:ct,.9,Qt%2&&C.b!==4?.35:.05,18,.3)}H(C,9,2)}}function H(C,G,E){let b=C.sal;if(!b)return;let R=b.U.filter(Q=>Q.hp>0).map(Q=>[Math.hypot(Q.x-C.x,Q.z-C.z)+Math.abs(Math.atan2(Math.sin(Math.atan2(Q.x-C.x,Q.z-C.z)-C.a),Math.cos(Math.atan2(Q.x-C.x,Q.z-C.z)-C.a)))*6+Math.random()*3,Q]).sort((Q,J)=>Q[0]-J[0]).slice(0,E+1),D=0;for(let[,Q]of R)at(Q,.3+Math.random()*[.75,.6,.65,.55,.5][C.b]),Q.hp<=0&&D++;R.length&&Bt(R[0][1].x,3,R[0][1].z,"\u2212"+(D*40+60+(Math.random()*90|0)),"k")}function ot(C,G){if(C.olu){if(C.dt+=G,C.dt>5&&(C.y=-(C.dt-5)*1.6),C.dt>1.2&&C.dt<3&&Math.random()<G*14){let Q=Math.random()*Ui,J=Math.random()*5;V.at(C.x+Math.sin(Q)*J,1,C.z+Math.cos(Q)*J,0,2.5,0,.5,.2,1.6,Ti.altin,.9,.9,-.5,.3)}C.dt>22&&(C.olu=0,C.y=0,C.can=1,C.k="dur",qt(C,"ulu"))}if(!C.K)return;let E=C.K,b=E.sure(C.k),R=C.t/b;C.t+=G;let D=C.t/b;if(C.k==="sal"&&kt(C,D,R,G),C.k==="ulu"&&D>.12&&R<=.12&&lt("kuk"+C.b,C.x,C.z,C.sal?.95:.7),C.k==="ulu"&&D>.25&&R<=.25&&(S=Math.max(S,C.sal||k.d<90&&Math.hypot(k.x-C.x,k.z-C.z)<25?.35:0)),!C.olu&&C.k!=="dur"&&D>=1&&qt(C,"dur"),C.next-=G,!C.olu&&C.k==="dur"&&C.next<=0&&(C.dav?(qt(C,C.dav),C.dav=null,C.next=3.4):C.sal?(qt(C,"sal"),C.next=3.6+Math.random()):(qt(C,Math.random()<.6?"ulu":"sal"),C.next=9+Math.random()*9)),C.sal&&!C.olu){let Q=0,J=0,tt=0;for(let et of C.sal.U)et.hp>0&&et.tp!=="arc"&&(Q+=et.x,J+=et.z,tt++);if(tt){let et=Math.atan2(Q/tt-C.x,J/tt-C.z)-C.a;et=Math.atan2(Math.sin(et),Math.cos(et)),C.a+=et*Math.min(1,G*1.4)}}if(C.bl=Math.max(0,C.bl-G/.28),C.fl=Math.max(0,C.fl-G*5),C.t0+=G,C.b===4&&!C.olu&&Math.random()<G*5){let Q=Math.random()*Ui;V.at(C.x+Math.sin(Q)*3.6,-.3,C.z+Math.cos(Q)*3.6,0,1.2,0,.7,1.6,.9,Ti.su,.5,0,2)}E.bas(),E.ekle(C.x,C.y+(C.sy||0),C.z,C.a,C.s,C.k,C.t,C.k0,C.t0,C.bl,null,C.fl*.1),E.son()}let gt=(C,G,E,b,R,D)=>{let Q=G-C.x,J=E-C.z,tt=Math.hypot(Q,J);if(tt<.12)return D!=null&&Et(C,D,R,6),!0;let et=Math.min(tt,b*R);return C.x+=Q/tt*et,C.z+=J/tt*et,Et(C,Math.atan2(Q,J),R,9),tt<.3},Et=(C,G,E,b)=>{let R=G-C.a;R=Math.atan2(Math.sin(R),Math.cos(R)),C.a+=R*Math.min(1,E*b)};function Tt(C,G,E,b){let R=G.x,D=G.z;if(Et(C,Math.atan2(R-C.x,D-C.z),E,7),C.k==="sal"){let Q=C.t/oi.sal,J=C.tp==="arc"?.64:.5;if(Q>J&&!C.vr)if(C.vr=1,lt(C.tp==="arc"?"ok":"kilic"+(Math.random()*3|0),C.x,C.z,C.tp==="arc"?.3:.42),C.tp==="arc"){let tt=Math.sin(C.a),et=Math.cos(C.a);Ht.push({x:C.x+tt,y:C.y+1.9,z:C.z+et,h:G,A:b,tx:R+mt(1.4),ty:G.tip==="boss"?2.5+Math.random()*4:1.2,tz:D+mt(1.4),t:0})}else{vt(G,G.tip==="boss"?.0043:.015,b);let tt=G.tip==="boss"?1.6:1.3;Math.random()<.6&&V.at(C.x+Math.sin(C.a)*tt,C.y+1.6,C.z+Math.cos(C.a)*tt,mt(2),2,mt(2),.5,.15,.3,Ti.kan,.9,.6,6),Math.random()<.12&&Bt(R+mt(3),G.tip==="boss"?6:3,D+mt(3),40+(Math.random()*140|0),"b")}Q>=1&&(qt(C,"haz"),C.next=.15+Math.random()*.9)}else C.k==="vur"?C.t>oi.vur&&qt(C,"haz"):(qt(C,"haz"),C.next-=E,C.next<=0&&(qt(C,"sal"),C.vr=0))}function Lt(C,G){let E=C.U.filter(b=>b.hp>0);if(C.dr==="git"||C.dr==="don"){C.topla||(C.s+=C.hiz*G);let b=0;for(let R of C.U){if(R.hp<=0)continue;let[D,Q,J]=C.y.at(C.s-R.b),tt=D+Math.cos(J)*R.w,et=Q-Math.sin(J)*R.w,ct=Math.hypot(tt-R.x,et-R.z);C.topla?(gt(R,tt,et,7,G,J),ct>1.2&&b++):gt(R,tt,et,C.hiz*(ct>2.5?1.8:ct>.8?1.25:1.02),G),qt(R,"kos",Math.random()*.3)}if(C.topla&&(b<2||(C.topla+=G)>5)&&(C.topla=0),C.ser&&(C.ser.material.uniforms.uB.value=C.s),C.s>=C.y.u){if(C.dr==="don"){t.olay&&t.olay("don",C),ii(C);return}if(!C.sahip){C.y=C.y.ters(),C.s=-9;for(let D of C.U)D.b;return}let R=C.h;if(C.ser&&(C.ser.visible=!1),R.tip==="boss"||R.tip==="kamp"){if(R.olu||R.sal){be(C);return}pe(C)}else{C.dr="topla",C.st=0,C.top=R.tip==="kay"?9:3.5;let D=0;for(let Q of C.U){let J=D++/C.U.length*Ui,tt=R.tip==="kay"?7.2:0;Q.hx=R.tip==="kay"?R.x+Math.sin(J)*tt:Q.x,Q.hz2=R.tip==="kay"?R.z+Math.cos(J)*tt:Q.z}}}}else if(C.dr==="savas"){C.st+=G;let b=C.h;for(let R of C.U)R.hp<=0||(R.yr?(qt(R,"kos",Math.random()*.3),gt(R,R.hx,R.hz2,6.4*R.hz,G)&&(R.yr=0)):Tt(R,b,G,C));E.length||(b.sal=null,b.tip==="boss"&&(b.can=1),t.olay&&t.olay("yenilgi",C),ii(C))}else if(C.dr==="zafer")C.bek-=G,C.bek<=0&&(C.h.sal=null,t.olay&&t.olay("zafer",C),be(C));else if(C.dr==="topla"){C.st+=G;for(let b of C.U)gt(b,b.hx,b.hz2,4,G,Math.atan2(C.h.x-b.x,C.h.z-b.z))?qt(b,C.h.tip==="kay"&&b.tp!=="cav"&&b.tp!=="arc"?b.k==="sal"&&b.t<oi.sal?"sal":"haz":"dur"):qt(b,"yur");if(C.h.tip==="kay")for(let b of C.U)b.k==="haz"&&Math.random()<G*.5&&qt(b,"sal");C.st>C.top&&(t.olay&&t.olay(C.h.tip==="kay"?"topla":"destek",C),be(C))}}function Xt(C,G){if(C.olu){C.dt+=G;for(let b of C.D)b.hp>0&&at(b,9);C.dt>25&&(C.olu=0,_i(C))}let E=C.sal;if(E&&!C.olu){let b=Math.ceil(C.can*C.D.length),R=C.D.filter(D=>D.hp>0);R.length>b&&at(R[Math.random()*R.length|0],9);for(let D of R){if(D.hp<=0)continue;(!D.hd||D.hd.hp<=0)&&(D.hd=E.U.filter(tt=>tt.hp>0).sort((tt,et)=>Math.hypot(tt.x-D.x,tt.z-D.z)-Math.hypot(et.x-D.x,et.z-D.z))[Math.random()*3|0]);let Q=D.hd;if(!Q)continue;let J=Math.hypot(Q.x-D.x,Q.z-D.z);if(Et(D,Math.atan2(Q.x-D.x,Q.z-D.z),G,7),D.tp!=="arc"&&J>2.1&&!Q.yr){qt(D,"kos"),gt(D,Q.x,Q.z,4,G);continue}D.k==="sal"?(D.t>.6&&!D.vr&&(D.vr=1,lt("kilic"+(Math.random()*3|0),D.x,D.z,.4),Math.random()<.3&&at(Q,.3+Math.random()*.3),D.tp==="arc"&&Ht.push({x:D.x,y:D.y+1.9,z:D.z,tx:Q.x,ty:Q.y+1.2,tz:Q.z,t:0})),D.t>oi.sal&&(qt(D,"haz"),D.next=Math.random())):D.k==="vur"&&D.t<oi.vur||(qt(D,"haz"),D.next-=G,D.next<=0&&(qt(D,"sal"),D.vr=0))}}else if(!C.olu)for(let b of C.D)b.hp>0&&qt(b,"dur",Math.random())}let P=(C,G,E)=>{C.t+=G*(C.k==="kos"?1.15*C.hz:1),C.t0+=G,C.bl=Math.max(0,C.bl-G/.2),C.fl=Math.max(0,C.fl-G*5);let b=uo(C.x,C.z);if(C.y+=(b-C.y)*Math.min(1,G*12),C.hp<=0&&(C.ob+=G,C.ob>5))return!1;if(Math.abs(C.x-k.x)+Math.abs(C.z-k.z)>k.d*1.25+14)return!0;let R=ve(C.tr,C.tp);return R&&R.ekle(C.x,C.y-(C.hp<=0&&C.ob>3.4?(C.ob-3.4)*.55:0),C.z,C.a,C.s,C.k,C.t,C.k0,C.t0,C.bl,[C.c.r,C.c.g,C.c.b],C.fl*.5),!0},rt=[["k5","n2",2],["k1","n5",0],["k6","n4",2],["k4","n7",1],["k3","n6",1]];for(let[C,G,E]of rt){let b=vi.find(Q=>Q.id===C),R=vi.find(Q=>Q.id===G),D=bi(E,Al(b.on,R.on),np[E],0,{hiz:4.6+Math.random()});D.s=Math.random()*D.y.u*.7;for(let Q of D.U){let J=D.y.at(D.s-Q.b);Q.x=J[0],Q.z=J[1]}}let k={x:f.x,z:f.z+6,d:190,a:.5,p:.8,tx:f.x,tz:f.z+6,td:s.clientWidth<s.clientHeight?125:100,ta:.5,tp:.86,iz:null},nt=()=>{k.td=Ci(k.td,30,190),k.tx=Ci(k.tx,-114,114),k.tz=Ci(k.tz,-116,120),k.tp=Ci(k.tp,.5,1.25)},j=0,It=new Map,Ut=0,ce=0,he=0,Pe=(C,G)=>{let E=2*Math.tan(o.fov*Math.PI/360)*k.d/s.clientHeight,b=-C*E,R=-G*E/Math.sin(k.p),D=Math.sin(k.a),Q=Math.cos(k.a);return[b*Q+R*D,-b*D+R*Q]};s.addEventListener("pointerdown",C=>{if(j){try{s.setPointerCapture(C.pointerId)}catch{}It.set(C.pointerId,[C.clientX,C.clientY]),It.size===1&&(Ut=0),ce=he=0}}),s.addEventListener("pointermove",C=>{let G=It.get(C.pointerId);if(!G||!j)return;let E=[C.clientX,C.clientY];if(It.size===1){let b=E[0]-G[0],R=E[1]-G[1];if(Ut+=Math.abs(b)+Math.abs(R),Ut<7)return;if(k.iz=null,C.buttons===2||C.shiftKey)k.ta-=b*.006,k.tp+=R*.004;else{let[D,Q]=Pe(b,R);k.tx+=D,k.tz+=Q,k.x+=D,k.z+=Q,ce=D,he=Q}}else{Ut=99;let b=[...It.entries()].find(([et])=>et!==C.pointerId)[1],R=Math.hypot(G[0]-b[0],G[1]-b[1]),D=Math.hypot(E[0]-b[0],E[1]-b[1]),Q=Math.atan2(G[1]-b[1],G[0]-b[0]),J=Math.atan2(E[1]-b[1],E[0]-b[0]);R>8&&D>8&&(k.td*=R/D);let tt=J-Q;if(tt>3&&(tt-=Ui),tt<-3&&(tt+=Ui),k.ta+=tt,!k.iz){let[et,ct]=Pe((E[0]-G[0])/2,(E[1]-G[1])/2);k.tx+=et,k.tz+=ct}}It.set(C.pointerId,E),nt()});let Ue=Yn(0,0,0),Ae=(C,G,E)=>(Ue.set(C,G,E).project(o),[(Ue.x*.5+.5)*s.clientWidth,(-Ue.y*.5+.5)*s.clientHeight,Ue.z]),Je=(C,G)=>{let E=null,b=1;for(let R of vi){let D=R.tip==="boss"?4.5:1.5,Q=R.tip==="koy"?12:R.tip==="boss"?7:6,J=Ae(R.x,D,R.z);if(J[2]>1)continue;let tt=Ae(R.x+Math.cos(k.a)*Q,D,R.z-Math.sin(k.a)*Q),et=Math.max(26,Math.hypot(tt[0]-J[0],tt[1]-J[1])),ct=Math.hypot(C-J[0],G-J[1])/et;ct<b&&(b=ct,E=R)}return E},zi=C=>{if(It.has(C.pointerId)){if(It.delete(C.pointerId),j&&C.type==="pointerup"&&Ut<7&&!It.size){let G=s.getBoundingClientRect(),E=Je(C.clientX-G.left,C.clientY-G.top);Hi(E)}It.size&&(Ut=99)}};s.addEventListener("pointerup",zi),s.addEventListener("pointercancel",zi),s.addEventListener("wheel",C=>{j&&(k.td*=Math.exp(C.deltaY*.0012),nt())},{passive:!0});let wn=null,Hi=C=>{if(wn=C,Kt.visible=!!C,C){let G=C.tip==="koy"?17.5:C.tip==="boss"?9:8.6;Kt.position.set(C.x,.25,C.z),Kt.scale.set(G,1,G),Kt.material.uniforms.uC.value.set(C.tip==="boss"||C.tip==="kamp"?"#ff7a5a":"#ffe08a"),k.iz=null,k.tx=C.x,k.tz=C.z+1}t.sec&&t.sec(C)},Mt=()=>{let C=s.clientWidth,G=s.clientHeight;!C||!G||(o.aspect=C/G,o.fov=C<G?34:28,o.updateProjectionMatrix())};new ResizeObserver(Mt).observe(s),Mt();let Dt=$t.night.value,Rt=()=>{let C=$t.night.value,G=new yt("#c9dde6").lerp(new yt("#142240"),C);a.background.copy(G),a.fog.color.copy(G),Kn.fg.value.copy(G),n.WU.fg.value.copy(G),n.WU.w0.value.set("#1f7a9c"),n.WU.w1.value.set("#5cc0c8"),l.color.set("#fff0d2").lerp(new yt("#7fa4ff"),C),l.intensity=3.1*(1-C)+1.7*C,A.intensity=1.75*(1-C)+1.35*C,A.color.set("#d2e8ff").lerp(new yt("#5a76c8"),C),A.groundColor.set("#a09a62").lerp(new yt("#28305a"),C),h.intensity=.45*(1-C)+.05*C},Yt=0,Ot=0,xe=0,ke=Yn(-46,88,62).normalize();function Vi(C,G,E){Math.abs(Dt-$t.night.value)>.002&&($t.night.value+=(Dt-$t.night.value)*Math.min(1,C*2.2),Rt()),qi.uT.value=E,qi.uN.value=$t.night.value;for(let _t in zt)zt[_t].bas();for(let _t of Wt){let ut=Math.hypot(_t.x-k.x,_t.z-k.z)<k.d*1.2+25;ut&&Ie(_t),ut||_t.sal||_t.olu?ot(_t,C):_t.K&&(_t.K.mesh.visible=!1)}for(let _t of $e){Xt(_t,C);for(let ut of _t.D)P(ut,C)}for(let _t of[...je])Lt(_t,C),_t.U=_t.U.filter(ut=>P(ut,C));for(let _t in zt)zt[_t].son();let b=0;for(let _t=Ht.length-1;_t>=0;_t--){let ut=Ht[_t],Gt=Math.hypot(ut.tx-ut.x,ut.tz-ut.z),le=Math.max(.25,Gt/24);if(ut.t+=C/le,ut.t>=1){Ht.splice(_t,1),lt("okvur",ut.tx,ut.tz,.28),ut.h&&(vt(ut.h,ut.h.tip==="boss"?.0046:.014,ut.A),V.at(ut.tx,ut.ty,ut.tz,0,1,0,.4,.1,.25,Ti.kan,.9,.5));continue}if(b>79)continue;let te=ut.t,ye=Gt*.16,ci=Sn(ut.y,ut.ty,te)+ye*4*te*(1-te),Vt=ut.ty-ut.y+ye*4*(1-2*te);Zt.set(-Math.atan2(Vt,Gt),Math.atan2(ut.tx-ut.x,ut.tz-ut.z),0,"YXZ"),Ft.setMatrixAt(b++,Ke.compose(wt.set(Sn(ut.x,ut.tx,te),ci,Sn(ut.z,ut.tz,te)),pt.setFromEuler(Zt),F))}if(Ft.count=b,b&&(Ft.instanceMatrix.needsUpdate=!0),Ot-=C,Ot<0){Ot=.055;for(let _t of Nt)Math.abs(_t[0]-k.x)+Math.abs(_t[2]-k.z)<k.d&&(V.at(_t[0]+mt(.25),_t[1],_t[2]+mt(.25),mt(.3),2+Math.random(),mt(.3),_t[3]*.75,.2,.6,Ti.ates,.8,.85,-.5,.5),Math.random()<.16&&V.at(_t[0],_t[1]+1.6,_t[2],.7,1.7,.2,.7,2.6,2.4,Ti.duman,.3,0,-.2,.2))}for(Yt+=C*(bn(k.x,k.z)[0]>.5?26:0);Yt>1;){Yt--;let _t=k.d*.42;V.at(k.x+mt(_t),9+Math.random()*9,k.z+mt(_t),1.2+mt(.6),-3.2,.6,.22,.22,4,Ti.kar,.95,0,0,0)}V.kare(C);for(let[_t,ut,Gt,le]of z)Math.abs(le.position.x-k.x)+Math.abs(le.position.z-k.z)<k.d*1.3&&_t.rotateOnAxis(ut,Gt*C);if((xe-=C)<0){xe=.25;let _t=0;for(let le of je)if(le.dr==="git"||le.dr==="don"){let te=le.U[0];te&&(_t=Math.max(_t,Z(te.x,te.z)*(le.sahip?.6:.35)))}ai.dongu("d_ordu",_t);let ut=bn(k.x,k.z),Gt=$t.night.value;ai.dongu("d_ruzgar",Ci(.12+ut[0]*.4+ut[1]*.2+(k.d-90)*.002,.05,.55)),ai.dongu("d_kus",(1-ut[0])*(1-ut[1]*.7)*(1-Gt)*.3),ai.dongu("d_gece",(1-ut[0])*Gt*.3)}if(k.iz){let _t=k.iz.U.filter(ut=>ut.hp>0);if(_t.length){let ut=_t[0],Gt=k.iz.dr==="savas"||k.iz.dr==="zafer"?.55:0;k.tx=Sn(ut.x,k.iz.h?.x??ut.x,Gt),k.tz=Sn(ut.z,k.iz.h?.z??ut.z,Gt)}}else It.size||(k.tx+=ce,k.tz+=he,ce*=.92,he*=.92);nt();let R=1-Math.exp(-C*(k.iz?5:10));for(let _t of["x","z","d","a","p"])k[_t]+=(k["t"+_t]-k[_t])*R;S=Math.max(0,S-C*2.2);let D=Math.cos(k.p)*k.d,Q=S*S*.5,J=Math.max(0,uo(k.x,k.z))*.5+1;o.position.set(k.x+Math.sin(k.a)*D+Math.sin(G*.05)*Q,J+Math.sin(k.p)*k.d+Math.cos(G*.061)*Q,k.z+Math.cos(k.a)*D),o.lookAt(k.x,J,k.z),o.updateMatrixWorld();let tt=Ci(k.d*.62,26,74),et=tt*2/u*4,ct=Math.round(k.x/et)*et,bt=Math.round(k.z/et)*et,Qt=l.shadow.camera;Math.abs(Qt.right-tt)>2&&(Qt.left=-tt,Qt.right=tt,Qt.top=tt,Qt.bottom=-tt,Qt.near=10,Qt.far=260,Qt.updateProjectionMatrix()),l.target.position.set(ct,0,bt),l.position.set(ct,0,bt).addScaledVector(ke,130),ti.uSD.value.copy(ke).transformDirection(o.matrixWorldInverse),qi.uSD.value.copy(ti.uSD.value),e.render(a,o),t.kare&&t.kare(Ae,G,k)}let ln=0;return{kare:Vi,C:k,YER:vi,ORD:je,BS:Wt,scr:Ae,sec:Hi,gonder:W,boyut:Mt,isik:Rt,sc:a,cam:o,geriCagir(C){C.dr==="git"&&(C.ser&&(C.ser.visible=!0),be(C))},odak(C,G=70){let E=vi.find(b=>b.id===C);k.iz=null,k.tx=E.x,k.tz=E.z,k.td=G,nt()},gece(C){Dt=C},halk(C,G=f.l){if(!(C===f.tr&&G===f.l)){f.tr=C,f.l=G,a.remove(f.G),f.G.traverse(E=>E.geometry&&E.geometry.dispose()),O(ip(C,f.l),f);for(let E of["inf","arc","cav","eli"])ve(C,E)}},goster(C){if(j=C,C||ai.dongu("d_ordu",0),It.clear(),ce=he=0,C){ln=$t.snow.value,$t.snow.value=0,e.shadowMap.autoUpdate=!0;for(let G of["inf","arc","cav","eli"])ve(f.tr,G);Rt(),Mt(),i.alt(this)}else $t.snow.value=ln,Hi(null),i.alt(null)},secili:()=>wn}}return Ap($C);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
