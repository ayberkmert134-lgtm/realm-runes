var Koy3D=(()=>{var dl=Object.defineProperty;var Od=Object.getOwnPropertyDescriptor;var Gd=Object.getOwnPropertyNames;var zd=Object.prototype.hasOwnProperty;var Hd=(i,t)=>{for(var e in t)dl(i,e,{get:t[e],enumerable:!0})},Vd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Gd(t))!zd.call(i,s)&&s!==e&&dl(i,s,{get:()=>t[s],enumerable:!(n=Od(t,s))||n.enumerable});return i};var Kd=i=>Vd(dl({},"__esModule",{value:!0}),i);var vC={};Hd(vC,{SLOT:()=>nn,Ses:()=>Ei,VER:()=>Ki,harita:()=>kd,mount:()=>Ld,onYukle:()=>Rd,yukle:()=>Dd});var zh=0,Jl=1,Hh=2;var qs=1,Vh=2,Gr=3,Es=0,Fi=1,Le=2,Js=0,xs=1,Ua=2,Xl=3,Zl=4,ys=5;var tn=100,Kh=101,Yh=102,Wh=103,qh=104,Bs=200,Dn=201,Jh=202,Xh=203,jl=204,Pa=205,Zh=206,jh=207,$h=208,tu=209,eu=210,iu=211,nu=212,su=213,ru=214,Go=0,zo=1,Ho=2,wr=3,Vo=4,Ko=5,Yo=6,Wo=7,pc=0,au=1,ou=2,Qn=0,$l=1,tA=2,eA=3,iA=4,nA=5,sA=6,ka=7;var rA=300,Fn=301,Ms=302,Oa=303,Ga=304,Xi=1e3,gn=1001,qo=1002,Ue=1003,zr=1004;var aA=1005;var Re=1006,cu=1007;var Xe=1008;var ie=1009,oA=1010,cA=1011,jn=1012,gc=1013,En=1014,li=1015,je=1016,mc=1017,Ic=1018,Xs=1020,Hr=35902,Vr=35899,lA=1021,Zs=1022,Pe=1023,wn=1026,Ln=1027,cn=1028,Cc=1029,Hi=1030,_c=1031;var Ec=1033,vs=33776,$n=33777,za=33778,ts=33779,Kr=35840,xc=35841,Ss=35842,js=35843,Yr=36196,$s=37492,tr=37496,Wr=37488,qr=37489,er=37490,Jr=37491,es=37808,yc=37809,Bc=37810,Mc=37811,bs=37812,vc=37813,Sc=37814,bc=37815,wc=37816,Tc=37817,Rc=37818,Dc=37819,Qc=37820,Fc=37821,ws=36492,Lc=36494,Xr=36495,Zr=36283,jr=36284,ir=36285,$r=36286;var Ea=2300,Jo=2301,ko=2302,kl=2303,Ol=2400,Gl=2401,zl=2402;var lu=3200,ta=3201;var Ha=0,Au=1,Ci="",Ve="srgb",Gs="srgb-linear",Tr="linear",Se="srgb";var Oo=7680;var hu=519,uu=512,fu=513,du=514,AA=515,pu=516,gu=517,hA=518,uA=519,mu=35044,Va=35048;var fA="300 es",on=2e3,Rr=2001;function Yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=xa("canvas");return i.style.display="block",i}var fh={},Dr=null;function dA(...i){let t="THREE."+i.shift();Dr?Dr("log",t,...i):console.log(t,...i)}function Cu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Cu(i);let t="THREE."+i.shift();if(Dr)Dr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Cu(i);let t="THREE."+i.shift();if(Dr)Dr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function bn(...i){let t=i.join(" ");t in fh||(fh[t]=!0,te(...i))}function _u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Eu={[Go]:Go,[Ho]:Yo,[Vo]:Vo,[wr]:Ko,[zo]:zo,[Yo]:Ho,[Wo]:Wo,[Ko]:wr},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pl=Math.PI/180,Xo=180/Math.PI;function Ka(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]+"-"+bi[t&255]+bi[t>>8&255]+"-"+bi[t>>16&15|64]+bi[t>>24&255]+"-"+bi[e&63|128]+bi[e>>8&255]+"-"+bi[e>>16&255]+bi[e>>24&255]+bi[n&255]+bi[n>>8&255]+bi[n>>16&255]+bi[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Jd(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function Nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pA(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=pA(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var se=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],A=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],d=r[a+2],m=r[a+3];if(h!==m||c!==u||l!==f||A!==d){let p=c*u+l*f+A*d+h*m;p<0&&(u=-u,f=-f,d=-d,m=-m,p=-p);let g=1-o;if(p<.9995){let I=Math.acos(p),x=Math.sin(I);g=Math.sin(g*I)/x,o=Math.sin(o*I)/x,c=c*g+u*o,l=l*g+f*o,A=A*g+d*o,h=h*g+m*o}else{c=c*g+u*o,l=l*g+f*o,A=A*g+d*o,h=h*g+m*o;let I=1/Math.sqrt(c*c+l*l+A*A+h*h);c*=I,l*=I,A*=I,h*=I}}t[e]=c,t[e+1]=l,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],A=n[s+3],h=r[a],u=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+A*h+c*f-l*u,t[e+1]=c*d+A*u+l*h-o*f,t[e+2]=l*d+A*f+o*u-c*h,t[e+3]=A*d-o*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),A=o(s/2),h=o(r/2),u=c(n/2),f=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"YXZ":this._x=u*A*h+l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"ZXY":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h-u*f*d;break;case"ZYX":this._x=u*A*h-l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h+u*f*d;break;case"YZX":this._x=u*A*h+l*f*d,this._y=l*f*h+u*A*d,this._z=l*A*d-u*f*h,this._w=l*A*h-u*f*d;break;case"XZY":this._x=u*A*h-l*f*d,this._y=l*f*h-u*A*d,this._z=l*A*d+u*f*h,this._w=l*A*h+u*f*d;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],A=e[6],h=e[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(A-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(A-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+A)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+A)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,A=e._w;return this._x=n*A+a*o+s*l-r*c,this._y=s*A+a*c+r*o-n*l,this._z=r*A+a*l+n*c-s*o,this._w=a*A-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),A=Math.sin(l);c=Math.sin(c*l)/A,e=Math.sin(e*l)/A,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),A=2*(o*e-r*s),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*A,this.y=n+c*A+o*l-r*h,this.z=s+c*h+r*A-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new X,dh=new Ye,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let A=this.elements;return A[0]=t,A[1]=s,A[2]=o,A[3]=e,A[4]=r,A[5]=c,A[6]=n,A[7]=a,A[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],A=n[4],h=n[7],u=n[2],f=n[5],d=n[8],m=s[0],p=s[3],g=s[6],I=s[1],x=s[4],y=s[7],M=s[2],B=s[5],C=s[8];return r[0]=a*m+o*I+c*M,r[3]=a*p+o*x+c*B,r[6]=a*g+o*y+c*C,r[1]=l*m+A*I+h*M,r[4]=l*p+A*x+h*B,r[7]=l*g+A*y+h*C,r[2]=u*m+f*I+d*M,r[5]=u*p+f*x+d*B,r[8]=u*g+f*y+d*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8];return e*a*A-e*o*l-n*r*A+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8],h=A*a-o*l,u=o*c-A*r,f=l*r-a*c,d=e*h+n*u+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=h*m,t[1]=(s*l-A*n)*m,t[2]=(o*n-s*a)*m,t[3]=u*m,t[4]=(A*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Il.makeScale(t,e)),this}rotate(t){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Il.makeRotation(-t)),this}translate(t,e){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Il.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Il=new Zt,ph=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Tr,toXYZ:ph,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:ph,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}var ue=jd();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,Zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{dr===void 0&&(dr=xa("canvas")),dr.width=t.width,dr.height=t.height;let s=dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=dr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$d=0,Qr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Ka(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cl(s[a].image)):r.push(Cl(s[a]))}else r=Cl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Cl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var tp=0,_l=new X,mi=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=gn,s=gn,r=Re,a=Xe,o=Pe,c=ie,l=i.DEFAULT_ANISOTROPY,A=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ka(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=rA;mi.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],A=c[4],h=c[8],u=c[1],f=c[5],d=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(A-u)<.01&&Math.abs(h-m)<.01&&Math.abs(d-p)<.01){if(Math.abs(A+u)<.1&&Math.abs(h+m)<.1&&Math.abs(d+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(f+1)/2,M=(g+1)/2,B=(A+u)/4,C=(h+m)/4,v=(d+p)/4;return x>y&&x>M?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=B/n,r=C/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=B/s,r=v/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=C/r,s=v/r),this.set(n,s,r,e),this}let I=Math.sqrt((p-d)*(p-d)+(h-m)*(h-m)+(u-A)*(u-A));return Math.abs(I)<.001&&(I=1),this.x=(p-d)/I,this.y=(h-m)/I,this.z=(u-A)/I,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},In=class extends mi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends mi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p)}set(t,e,n,s,r,a,o,c,l,A,h,u,f,d,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=A,g[10]=h,g[14]=u,g[3]=f,g[7]=d,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),a=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*A,f=a*h,d=o*A,m=o*h;e[0]=c*A,e[4]=-c*h,e[8]=l,e[1]=f+d*l,e[5]=u-m*l,e[9]=-o*c,e[2]=m-u*l,e[6]=d+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u+m*o,e[4]=d*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*A,e[9]=-o,e[2]=f*o-d,e[6]=m+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*A,f=c*h,d=l*A,m=l*h;e[0]=u-m*o,e[4]=-a*h,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*A,e[9]=m-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*A,f=a*h,d=o*A,m=o*h;e[0]=c*A,e[4]=d*l-f,e[8]=u*l+m,e[1]=c*h,e[5]=m*l+u,e[9]=f*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*A,e[4]=m-u*h,e[8]=d*h+f,e[1]=h,e[5]=a*A,e[9]=-o*A,e[2]=-l*A,e[6]=f*h+d,e[10]=u-m*h}else if(t.order==="XZY"){let u=a*c,f=a*l,d=o*c,m=o*l;e[0]=c*A,e[4]=-h,e[8]=l*A,e[1]=u*h+m,e[5]=a*A,e[9]=f*h-d,e[2]=d*h-f,e[6]=o*A,e[10]=m*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,ip)}lookAt(t,e,n){let s=this.elements;return qi.subVectors(t,e),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),hs.crossVectors(n,qi),hs.lengthSq()===0&&(Math.abs(n.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),hs.crossVectors(n,qi)),hs.normalize(),uo.crossVectors(qi,hs),s[0]=hs.x,s[4]=uo.x,s[8]=qi.x,s[1]=hs.y,s[5]=uo.y,s[9]=qi.y,s[2]=hs.z,s[6]=uo.z,s[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],A=n[1],h=n[5],u=n[9],f=n[13],d=n[2],m=n[6],p=n[10],g=n[14],I=n[3],x=n[7],y=n[11],M=n[15],B=s[0],C=s[4],v=s[8],T=s[12],R=s[1],U=s[5],G=s[9],k=s[13],P=s[2],K=s[6],nt=s[10],N=s[14],$=s[3],j=s[7],rt=s[11],ut=s[15];return r[0]=a*B+o*R+c*P+l*$,r[4]=a*C+o*U+c*K+l*j,r[8]=a*v+o*G+c*nt+l*rt,r[12]=a*T+o*k+c*N+l*ut,r[1]=A*B+h*R+u*P+f*$,r[5]=A*C+h*U+u*K+f*j,r[9]=A*v+h*G+u*nt+f*rt,r[13]=A*T+h*k+u*N+f*ut,r[2]=d*B+m*R+p*P+g*$,r[6]=d*C+m*U+p*K+g*j,r[10]=d*v+m*G+p*nt+g*rt,r[14]=d*T+m*k+p*N+g*ut,r[3]=I*B+x*R+y*P+M*$,r[7]=I*C+x*U+y*K+M*j,r[11]=I*v+x*G+y*nt+M*rt,r[15]=I*T+x*k+y*N+M*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],A=t[2],h=t[6],u=t[10],f=t[14],d=t[3],m=t[7],p=t[11],g=t[15],I=c*f-l*u,x=o*f-l*h,y=o*u-c*h,M=a*f-l*A,B=a*u-c*A,C=a*h-o*A;return e*(m*I-p*x+g*y)-n*(d*I-p*M+g*B)+s*(d*x-m*M+g*C)-r*(d*y-m*B+p*C)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],A=t[10];return e*(a*A-o*l)-n*(r*A-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],A=t[8],h=t[9],u=t[10],f=t[11],d=t[12],m=t[13],p=t[14],g=t[15],I=e*o-n*a,x=e*c-s*a,y=e*l-r*a,M=n*c-s*o,B=n*l-r*o,C=s*l-r*c,v=A*m-h*d,T=A*p-u*d,R=A*g-f*d,U=h*p-u*m,G=h*g-f*m,k=u*g-f*p,P=I*k-x*G+y*U+M*R-B*T+C*v;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/P;return t[0]=(o*k-c*G+l*U)*K,t[1]=(s*G-n*k-r*U)*K,t[2]=(m*C-p*B+g*M)*K,t[3]=(u*B-h*C-f*M)*K,t[4]=(c*R-a*k-l*T)*K,t[5]=(e*k-s*R+r*T)*K,t[6]=(p*y-d*C-g*x)*K,t[7]=(A*C-u*y+f*x)*K,t[8]=(a*G-o*R+l*v)*K,t[9]=(n*R-e*G-r*v)*K,t[10]=(d*B-m*y+g*I)*K,t[11]=(h*y-A*B-f*I)*K,t[12]=(o*T-a*U-c*v)*K,t[13]=(e*U-n*T+s*v)*K,t[14]=(m*x-d*M-p*I)*K,t[15]=(A*M-h*x+u*I)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,A=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,A*o+n,A*c-s*a,0,l*c-s*o,A*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,A=a+a,h=o+o,u=r*l,f=r*A,d=r*h,m=a*A,p=a*h,g=o*h,I=c*l,x=c*A,y=c*h,M=n.x,B=n.y,C=n.z;return s[0]=(1-(m+g))*M,s[1]=(f+y)*M,s[2]=(d-x)*M,s[3]=0,s[4]=(f-y)*B,s[5]=(1-(u+g))*B,s[6]=(p+I)*B,s[7]=0,s[8]=(d+x)*C,s[9]=(p-I)*C,s[10]=(1-(u+m))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),c=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hn.copy(this);let l=1/a,A=1/o,h=1/c;return hn.elements[0]*=l,hn.elements[1]*=l,hn.elements[2]*=l,hn.elements[4]*=A,hn.elements[5]*=A,hn.elements[6]*=A,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,e.setFromRotationMatrix(hn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=on,c=!1){let l=this.elements,A=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(c)d=r/(a-r),m=a*r/(a-r);else if(o===on)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Rr)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=on,c=!1){let l=this.elements,A=2/(e-t),h=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),d,m;if(c)d=1/(a-r),m=a/(a-r);else if(o===on)d=-2/(a-r),m=-(a+r)/(a-r);else if(o===Rr)d=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=A,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new X,hn=new le,ep=new X(0,0,0),ip=new X(1,1,1),hs=new X,uo=new X,qi=new X,mh=new le,Ih=new Ye,Oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],A=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-A,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ih.setFromEuler(this),this.setFromQuaternion(Ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},np=0,Ch=new X,gr=new Ye,Gn=new le,fo=new X,pa=new X,sp=new X,rp=new Ye,_h=new X(1,0,0),Eh=new X(0,1,0),xh=new X(0,0,1),yh={type:"added"},ap={type:"removed"},mr={type:"childadded",child:null},El={type:"childremoved",child:null},xl=!0,yl=!0,Gi=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ka(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Oi,n=new Ye,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=xl,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(Eh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return Ch.copy(t).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(Eh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(pa,fo,this.up):Gn.lookAt(fo,pa,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(Gn),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),mr.child=t,this.dispatchEvent(mr),mr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,A=c.length;l<A;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),A=a(t.images),h=a(t.shapes),u=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),A.length>0&&(n.images=A),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let A=o[l];delete A.metadata,c.push(A)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=t}};Gi.DEFAULT_UP=new X(0,1,0);var mn=class extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),g=this._getHandJoint(l,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let A=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=A.position.distanceTo(h.position),f=.02,d=.005;l.inputState.pinching&&u>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Jd(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bl(a,r,t+1/3),this.g=Bl(a,r,t),this.b=Bl(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){let n=xu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ue.workingToColorSpace(wi.copy(this),t),Math.round(me(wi.r*255,0,255))*65536+Math.round(me(wi.g*255,0,255))*256+Math.round(me(wi.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(wi.copy(this),e);let n=wi.r,s=wi.g,r=wi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,A=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=A<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=A,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(wi.copy(this),e),t.r=wi.r,t.g=wi.g,t.b=wi.b,t}getStyle(t=Ve){ue.workingToColorSpace(wi.copy(this),t);let e=wi.r,n=wi.g,s=wi.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Ns),un.s===0&&(un.h=Ns.h),Ns.s===0&&(Ns.h=un.h);let n=gl(un.h,Ns.h,e),s=gl(un.s,Ns.s,e),r=gl(un.l,Ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new Tt;Tt.NAMES=xu;var zs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new X,zn=new X,Ml=new X,Hn=new X,Ir=new X,Cr=new X,Bh=new X,vl=new X,Sl=new X,bl=new X,wl=new be,Tl=new be,Rl=new be,Ba=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),zn.subVectors(n,e),Ml.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(zn),c=fn.dot(Ml),l=zn.dot(zn),A=zn.dot(Ml),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-o*A)*u,d=(a*A-o*c)*u;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Hn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hn.x),c.addScaledVector(a,Hn.y),c.addScaledVector(o,Hn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return wl.setScalar(0),Tl.setScalar(0),Rl.setScalar(0),wl.fromBufferAttribute(t,e),Tl.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Tl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),zn.subVectors(t,e),fn.cross(zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),fn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,n),Cr.subVectors(r,n),vl.subVectors(t,n);let c=Ir.dot(vl),l=Cr.dot(vl);if(c<=0&&l<=0)return e.copy(n);Sl.subVectors(t,s);let A=Ir.dot(Sl),h=Cr.dot(Sl);if(A>=0&&h<=A)return e.copy(s);let u=c*h-A*l;if(u<=0&&c>=0&&A<=0&&c-A>0)return a=c/(c-A),e.copy(n).addScaledVector(Ir,a);bl.subVectors(t,r);let f=Ir.dot(bl),d=Cr.dot(bl);if(d>=0&&f<=d)return e.copy(r);let m=f*l-c*d;if(m<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Cr,o);let p=A*d-f*h;if(p<=0&&h-A>=0&&f-d>=0)return Bh.subVectors(r,s),o=(h-A)/(h-A+(f-d)),e.copy(s).addScaledVector(Bh,o);let g=1/(p+m+u);return a=m*g,o=u*g,e.copy(n).addScaledVector(Ir,a).addScaledVector(Cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),po.copy(n.boundingBox)),po.applyMatrix4(t.matrixWorld),this.union(po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ga),go.subVectors(this.max,ga),_r.subVectors(t.a,ga),Er.subVectors(t.b,ga),xr.subVectors(t.c,ga),!Dl(cp,_r,Er,xr,go)))return!1;us.subVectors(Er,_r),fs.subVectors(xr,Er),Us.subVectors(_r,xr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Us.z,Us.y,us.z,0,-us.x,fs.z,0,-fs.x,Us.z,0,-Us.x,-us.y,us.x,0,-fs.y,fs.x,0,-Us.y,Us.x,0];return Dl(e,_r,Er,xr,go)?(mo.crossVectors(us,fs),e=[mo.x,mo.y,mo.z],Dl(e,_r,Er,xr,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vn=[new X,new X,new X,new X,new X,new X,new X,new X],dn=new X,po=new Rn,_r=new X,Er=new X,xr=new X,us=new X,fs=new X,Us=new X,ga=new X,go=new X,mo=new X,Ps=new X,cp=[1,0,0,0,1,0,0,0,1];function Dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=t.dot(Ps),l=e.dot(Ps),A=n.dot(Ps);if(Math.max(-Math.max(c,l,A),Math.min(c,l,A))>o)return!1}return!0}var ii=new X,Io=new se,lp=0,Te=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?pA(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix3(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zd(t,this.array)}};var Ma=class extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ap=new Rn,ma=new X,Ql=new X,ps=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let e=ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Ql)),this.expandByPoint(ma.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hp=0,an=new le,Fl=new Gi,yr=new X,Ji=new Rn,Ia=new Rn,vn=new X,Co=new X,_o=new X,ci=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Ka(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yd(t)?va:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Fl.lookAt(t),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ji.setFromBufferAttribute(r),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,Ji.min),_o.addVectors(this.boundingBox.max,Ji.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Ji.min),this.boundingBox.expandByPoint(Ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Ji.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(Co.addVectors(Ji.min,Ia.min),_o.addVectors(Ji.max,Ia.max),Ji.expandByPoint(Co),Ji.expandByPoint(_o)):(Ji.expandByPoint(Ia.min),Ji.expandByPoint(Ia.max))}Ji.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)vn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(vn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,A=o.count;l<A;l++)vn.fromBufferAttribute(o,l),c&&(yr.fromBufferAttribute(t,l),vn.add(yr)),s=Math.max(s,n.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Te(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new X,c[T]=new X;let A=new X,h=new X,u=new X,f=new se,d=new se,m=new se,p=new X,g=new X;function I(T,R,U){l[T]=l[R]=l[U]=1,A.fromBufferAttribute(n,T),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,U),h.sub(A),u.sub(A),d.sub(f),m.sub(f);let G=1/(d.x*m.y-m.x*d.y);isFinite(G)&&(p.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(G),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(G),o[T].add(p),o[R].add(p),o[U].add(p),c[T].add(g),c[R].add(g),c[U].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let T=0,R=x.length;T<R;++T){let U=x[T],G=U.start,k=U.count;for(let P=G,K=Math.min(t.count,G+k);P<K;P+=3)I(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new X,M=new X,B=new X,C=new X;function v(T){B.fromBufferAttribute(s,T),C.copy(B);let R=o[T];y.copy(R),y.sub(B.multiplyScalar(B.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(C.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(C,y).normalize()),M.crossVectors(C,R);let G=M.dot(c[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,G)}for(let T=0,R=n.count;T<R;++T)l[T]&&v(T);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new X,r=new X,a=new X,o=new X,c=new X,l=new X,A=new X,h=new X;if(t)for(let u=0,f=t.count;u<f;u+=3){let d=t.getX(u+0),m=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,p),A.subVectors(a,r),h.subVectors(s,r),A.cross(h),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),o.add(A),c.add(A),l.add(A),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),A.subVectors(a,r),h.subVectors(s,r),A.cross(h),n.setXYZ(u+0,A.x,A.y,A.z),n.setXYZ(u+1,A.x,A.y,A.z),n.setXYZ(u+2,A.x,A.y,A.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)vn.fromBufferAttribute(t,e),vn.normalize(),t.setXYZ(e,vn.x,vn.y,vn.z)}toNonIndexed(){function t(o,c){let l=o.array,A=o.itemSize,h=o.normalized,u=new l.constructor(c.length*A),f=0,d=0;for(let m=0,p=c.length;m<p;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*A;for(let g=0;g<A;g++)u[d++]=l[f++]}return new Te(u,A,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let A=0,h=l.length;A<h;A++){let u=l[A],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],A=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];A.push(f.toJSON(t.data))}A.length>0&&(s[c]=A,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let A=s[l];this.setAttribute(l,A.clone(e))}let r=t.morphAttributes;for(let l in r){let A=[],h=r[l];for(let u=0,f=h.length;u<f;u++)A.push(h[u].clone(e));this.morphAttributes[l]=A}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,A=a.length;l<A;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ll=new X,up=new X,fp=new Zt,pn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ll.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dp=0,qn=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Ka(),this.name="",this.type="Material",this.blending=xs,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Pa,this.blendEquation=tn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new se().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new X,Nl=new X,Eo=new X,xo=new X,$o=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Nl.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(Nl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Eo),o=xo.dot(this.direction),c=-xo.dot(Eo),l=xo.lengthSq(),A=Math.abs(1-a*a),h,u,f,d;if(A>0)if(h=a*c-o,u=a*o-c,d=r*A,h>=0)if(u>=-d)if(u<=d){let m=1/A;h*=m,u*=m,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-d?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=d?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nl).addScaledVector(Eo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),A>=0?(r=(t.min.y-u.y)*A,a=(t.max.y-u.y)*A):(r=(t.max.y-u.y)*A,a=(t.min.y-u.y)*A),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,A=o.z,h=t.x-a.x,u=t.y-a.y,f=t.z-a.z,d=e.x-a.x,m=e.y-a.y,p=e.z-a.z,g=n.x-a.x,I=n.y-a.y,x=n.z-a.z,y=Math.abs(c),M=Math.abs(l),B=Math.abs(A),C,v,T,R,U,G,k,P,K,nt,N,$;if(y>=M&&y>=B?(T=c,G=h,K=d,$=g,c>=0?(C=l,v=A,R=u,U=f,k=m,P=p,nt=I,N=x):(C=A,v=l,R=f,U=u,k=p,P=m,nt=x,N=I)):M>=B?(T=l,G=u,K=m,$=I,l>=0?(C=A,v=c,R=f,U=h,k=p,P=d,nt=x,N=g):(C=c,v=A,R=h,U=f,k=d,P=p,nt=g,N=x)):(T=A,G=f,K=p,$=x,A>=0?(C=c,v=l,R=h,U=u,k=d,P=m,nt=g,N=I):(C=l,v=c,R=u,U=h,k=m,P=d,nt=I,N=g)),T===0)return null;let j=C/T,rt=v/T,ut=1/T,dt=R-j*G,Ft=U-rt*G,H=k-j*K,Et=P-rt*K,Qt=nt-j*$,zt=N-rt*$,St=Qt*Et-zt*H,Vt=dt*zt-Ft*Qt,fe=H*Ft-Et*dt;if(s){if(St<0||Vt<0||fe<0)return null}else if((St<0||Vt<0||fe<0)&&(St>0||Vt>0||fe>0))return null;let Gt=St+Vt+fe;if(Gt===0)return null;let Ae=ut*(St*G+Vt*K+fe*$);return(Gt>0?Ae<0:Ae>0)?null:this.at(Ae/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tc=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mh=new le,ks=new $o,yo=new ps,vh=new X,Bo=new X,Mo=new X,vo=new X,Sh=new X,bh=new X,wh=new X,So=new se,bo=new se,wo=new se,Ul=new be,To=new be,Th=new X,Ro=new X,we=class extends Gi{constructor(t=new ci,e=new tc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){To.setScalar(0);for(let l=0,A=a.length;l<A;l++){let h=c[l];h!==0&&(Ul.fromBufferAttribute(a[l],e),o?To.addScaledVector(Ul,h):To.addScaledVector(Ul.sub(n),h))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(yo.containsPoint(ks.origin)===!1&&(ks.intersectSphere(yo,vh)===null||ks.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,m=u.length;d<m;d++){let p=u[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let B=o.getX(y),C=o.getX(y+1),v=o.getX(y+2);s=Do(this,g,t,n,l,A,h,B,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=o.getX(p),x=o.getX(p+1),y=o.getX(p+2);s=Do(this,a,t,n,l,A,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,m=u.length;d<m;d++){let p=u[d],g=a[p.materialIndex],I=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=I,M=x;y<M;y+=3){let B=y,C=y+1,v=y+2;s=Do(this,g,t,n,l,A,h,B,C,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let p=d,g=m;p<g;p+=3){let I=p,x=p+1,y=p+2;s=Do(this,a,t,n,l,A,h,I,x,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function pp(i,t,e,n,s,r,a,o){let c;if(t.side===Fi?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Es,o),c===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ro);return l<e.near||l>e.far?null:{distance:l,point:Ro.clone(),object:i}}function Do(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Bo),i.getVertexAttribute("position",c,Mo),i.getVertexAttribute("position",l,vo);let A=pp(i,t,e,n,Bo,Mo,vo,Th);if(A){let h=new X;Ba.getBarycoord(Th,Bo,Mo,vo,h),s&&(i.getVertexAttribute("uv",o,So),i.getVertexAttribute("uv",c,bo),i.getVertexAttribute("uv",l,wo),A.uv=new se().addScaledVector(So,h.x).addScaledVector(bo,h.y).addScaledVector(wo,h.z)),r&&(i.getVertexAttribute("uv1",o,So),i.getVertexAttribute("uv1",c,bo),i.getVertexAttribute("uv1",l,wo),A.uv1=new se().addScaledVector(So,h.x).addScaledVector(bo,h.y).addScaledVector(wo,h.z)),a&&(i.getVertexAttribute("normal",o,Sh),i.getVertexAttribute("normal",c,bh),i.getVertexAttribute("normal",l,wh),A.normal=new X().addScaledVector(Sh,h.x).addScaledVector(bh,h.y).addScaledVector(wh,h.z),A.normal.dot(n.direction)>0&&A.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new X,materialIndex:0};Ba.getNormal(Bo,Mo,vo,u.normal),A.face=u,A.barycoord=h}return A}var Cn=class extends mi{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ue,A=Ue,h,u){super(null,a,o,c,l,A,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Br=new le,Rh=new le,Qo=[],Dh=new Rn,gp=new le,Ca=new we,_a=new ps,ji=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),Dh.copy(t.boundingBox).applyMatrix4(Br),this.boundingBox.union(Dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Br),_a.copy(t.boundingSphere).applyMatrix4(Br),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ca.geometry=this.geometry,Ca.material=this.material,Ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Br),Rh.multiplyMatrices(n,Br),Ca.matrixWorld=Rh,Ca.raycast(t,Qo);for(let a=0,o=Qo.length;a<o;a++){let c=Qo[a];c.instanceId=r,c.object=this,e.push(c)}Qo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cn(new Float32Array(s*this.count),s,this.count,cn,li));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Os=new ps,mp=new se(.5,.5),Fo=new X,gs=class{constructor(t=new pn,e=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=on,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],A=r[4],h=r[5],u=r[6],f=r[7],d=r[8],m=r[9],p=r[10],g=r[11],I=r[12],x=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,f-A,g-d,M-I).normalize(),s[1].setComponents(l+a,f+A,g+d,M+I).normalize(),s[2].setComponents(l+o,f+h,g+m,M+x).normalize(),s[3].setComponents(l-o,f-h,g-m,M-x).normalize(),n)s[4].setComponents(c,u,p,y).normalize(),s[5].setComponents(l-c,f-u,g-p,M-y).normalize();else if(s[4].setComponents(l-c,f-u,g-p,M-y).normalize(),e===on)s[5].setComponents(l+c,f+u,g+p,M+y).normalize();else if(e===Rr)s[5].setComponents(c,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=mp.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qh=new le,ec=class i{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(Qh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ms=class extends mi{constructor(t=[],e,n,s,r,a,o,c,l,A,h,u){super(null,a,o,c,l,A,s,r,h,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},Sa=class extends ms{constructor(t,e,n,s,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=gn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Nr=class extends ms{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Fn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},ba=class extends mi{constructor(t=[],e=Fn,n,s,r,a,o,c,l,A){super(t,e,n,s,r,a,o,c,l,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vs=class extends mi{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends mi{constructor(t,e,n=En,s,r,a,o=Ue,c=Ue,l,A=wn,h=1){if(A!==wn&&A!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,c,A,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wa=class extends Jn{constructor(t,e=En,n=Fn,s,r,a=Ue,o=Ue,c,l=wn){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ta=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ur=class i extends ci{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],A=[],h=[],u=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(A,3)),this.setAttribute("uv",new Ke(h,2));function d(m,p,g,I,x,y,M,B,C,v,T){let R=y/C,U=M/v,G=y/2,k=M/2,P=B/2,K=C+1,nt=v+1,N=0,$=0,j=new X;for(let rt=0;rt<nt;rt++){let ut=rt*U-k;for(let dt=0;dt<K;dt++){let Ft=dt*R-G;j[m]=Ft*I,j[p]=ut*x,j[g]=P,l.push(j.x,j.y,j.z),j[m]=0,j[p]=0,j[g]=B>0?1:-1,A.push(j.x,j.y,j.z),h.push(dt/C),h.push(1-rt/v),N+=1}}for(let rt=0;rt<v;rt++)for(let ut=0;ut<C;ut++){let dt=u+ut+K*rt,Ft=u+ut+K*(rt+1),H=u+(ut+1)+K*(rt+1),Et=u+(ut+1)+K*rt;c.push(dt,Ft,Et),c.push(Ft,H,Et),$+=6}o.addGroup(f,$,T),f+=$,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ic=class i extends ci{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),A(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(I){let x=new X,y=new X,M=new X;for(let B=0;B<e.length;B+=3)f(e[B+0],x),f(e[B+1],y),f(e[B+2],M),c(x,y,M,I)}function c(I,x,y,M){let B=M+1,C=[];for(let v=0;v<=B;v++){C[v]=[];let T=I.clone().lerp(y,v/B),R=x.clone().lerp(y,v/B),U=B-v;for(let G=0;G<=U;G++)G===0&&v===B?C[v][G]=T:C[v][G]=T.clone().lerp(R,G/U)}for(let v=0;v<B;v++)for(let T=0;T<2*(B-v)-1;T++){let R=Math.floor(T/2);T%2===0?(u(C[v][R+1]),u(C[v+1][R]),u(C[v][R])):(u(C[v][R+1]),u(C[v+1][R+1]),u(C[v+1][R]))}}function l(I){let x=new X;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(I),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function A(){let I=new X;for(let x=0;x<r.length;x+=3){I.x=r[x+0],I.y=r[x+1],I.z=r[x+2];let y=p(I)/2/Math.PI+.5,M=g(I)/Math.PI+.5;a.push(y,1-M)}d(),h()}function h(){for(let I=0;I<a.length;I+=6){let x=a[I+0],y=a[I+2],M=a[I+4],B=Math.max(x,y,M),C=Math.min(x,y,M);B>.9&&C<.1&&(x<.2&&(a[I+0]+=1),y<.2&&(a[I+2]+=1),M<.2&&(a[I+4]+=1))}}function u(I){r.push(I.x,I.y,I.z)}function f(I,x){let y=I*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function d(){let I=new X,x=new X,y=new X,M=new X,B=new se,C=new se,v=new se;for(let T=0,R=0;T<r.length;T+=9,R+=6){I.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),B.set(a[R+0],a[R+1]),C.set(a[R+2],a[R+3]),v.set(a[R+4],a[R+5]),M.copy(I).add(x).add(y).divideScalar(3);let U=p(M);m(B,R+0,I,U),m(C,R+2,x,U),m(v,R+4,y,U)}}function m(I,x,y,M){M<0&&I.x===1&&(a[x]=I.x-1),y.x===0&&y.z===0&&(a[x]=M/2/Math.PI+.5)}function p(I){return Math.atan2(I.z,-I.x)}function g(I){return Math.atan2(-I.y,Math.sqrt(I.x*I.x+I.z*I.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ra=class i extends ic{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ti=class i extends ci{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,A=c+1,h=t/o,u=e/c,f=[],d=[],m=[],p=[];for(let g=0;g<A;g++){let I=g*u-a;for(let x=0;x<l;x++){let y=x*h-r;d.push(y,-I,0),m.push(0,0,1),p.push(x/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let I=0;I<o;I++){let x=I+l*g,y=I+l*(g+1),M=I+1+l*(g+1),B=I+1+l*g;f.push(x,y,B),f.push(y,M,B)}this.setIndex(f),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fh(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ri(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gA(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var yu={clone:nr,merge:Ri},Cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new se().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},nc=class extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Da=class extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bi=class extends qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xn=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sc=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Mr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break i}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:r=t,o=2*e-n;break;case zl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gl:a=t,c=2*n-e;break;case zl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,A=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),m=d*d,p=m*d,g=-u*p+2*u*m-u*d,I=(1+u)*p+(-1.5-2*u)*m+(-.5+u)*d+1,x=(-1-f)*p+(1.5+f)*m+.5*d,y=f*p-f*m;for(let M=0;M!==o;++M)r[M]=g*a[A+M]+I*a[l+M]+x*a[c+M]+y*a[h+M];return r}},ac=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=(n-e)/(s-e),h=1-A;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*A;return r}},oc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cc=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,A=this.inTangents,h=this.outTangents;if(!A||!h){let d=(n-e)/(s-e),m=1-d;for(let p=0;p!==o;++p)r[p]=a[l+p]*m+a[c+p]*d;return r}let u=o*2,f=t-1;for(let d=0;d!==o;++d){let m=a[l+d],p=a[c+d],g=f*u+d*2,I=h[g],x=h[g+1],y=t*u+d*2,M=A[y],B=A[y+1],C=xp(n,e,I,M,s);r[d]=Bu(C,m,x,B,p)}return r}};function Bu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ep(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Bu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ep(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var $i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lo(t.settings)&&(n.settings={inTangents:Mr(t.settings.inTangents,Array),outTangents:Mr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case ko:e=this.InterpolantFactoryMethodSmooth;break;case kl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return kl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lo(this.settings)&&(Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lo(this.settings)&&(Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){$t("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&qd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],A=t[o+1];if(l!==A&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*n,u=h-n,f=h+n;for(let d=0;d!==n;++d){let m=e[h+d];if(m!==e[u+d]||m!==e[f+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=Jo;var Cs=class extends $i{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ea;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};lc.prototype.ValueTypeName="color";var Ac=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="number";var hc=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let A=l+o;l!==A;l+=4)Ye.slerpFlat(r,0,a,l-o,a,l,c);return r}},Qa=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends $i{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Ea;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}};uc.prototype.ValueTypeName="vector";var Hl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Uh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Uh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var fc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(A){o++,r===!1&&s.onStart!==void 0&&s.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,s.onProgress!==void 0&&s.onProgress(A,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(A){s.onError!==void 0&&s.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),c?c(A):A},this.setURLModifier=function(A){return c=A,this},this.addHandler=function(A,h){return l.push(A,h),this},this.removeHandler=function(A){let h=l.indexOf(A);return h!==-1&&l.splice(h,2),this},this.getHandler=function(A){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],d=l[h+1];if(f.global&&(f.lastIndex=0),f.test(A))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mu=new fc,Ks=class{constructor(t){this.manager=t!==void 0?t:Mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ks.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yn={},Vl=class extends Error{constructor(t,e){super(t),this.response=e}},Ys=class extends Ks{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=Hl.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Yn[t]!==void 0){Yn[t].push({onLoad:e,onProgress:n,onError:s});return}Yn[t]=[],Yn[t].push({onLoad:e,onProgress:n,onError:s});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let A=Yn[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,d=f!==0,m=0,p=new ReadableStream({start(g){I();function I(){h.read().then(({done:x,value:y})=>{if(x)g.close();else{m+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:d,loaded:m,total:f});for(let B=0,C=A.length;B<C;B++){let v=A[B];v.onProgress&&v.onProgress(M)}g.enqueue(y),I()}},x=>{g.error(x)})}}});return new Response(p)}else throw new Vl(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(A=>new DOMParser().parseFromString(A,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{Hl.add(`file:${t}`,l);let A=Yn[t];delete Yn[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let A=Yn[t];if(A===void 0)throw this.manager.itemError(t),l;delete Yn[t];for(let h=0,u=A.length;h<u;h++){let f=A[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=class extends Gi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ws=class extends Pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pl=new le,Ph=new X,kh=new X,Fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=ie,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},No=new X,Uo=new Ye,Sn=new X,La=class extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Uo,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Sn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(No,Uo,Sn),Sn.x===1&&Sn.y===1&&Sn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,Sn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ds=new X,Oh=new se,Gh=new se,gi=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(pl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,Oh,Gh),e.subVectors(Gh,Oh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kl=class extends Fa{constructor(){super(new gi(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Na=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=A*this.view.offsetY,c=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yl=class extends Fa{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zn=class extends Pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gi.DEFAULT_UP),this.updateMatrix(),this.target=new Gi,this.shadow=new Yl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _n=class extends ci{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var vr=-90,Sr=1,Or=class extends Gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(vr,Sr,t,e);s.layers=this.layers,this.add(s);let r=new gi(vr,Sr,t,e);r.layers=this.layers,this.add(r);let a=new gi(vr,Sr,t,e);a.layers=this.layers,this.add(a);let o=new gi(vr,Sr,t,e);o.layers=this.layers,this.add(o);let c=new gi(vr,Sr,t,e);c.layers=this.layers,this.add(c);let l=new gi(vr,Sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===on)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,A]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,u,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},dc=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mA="\\[\\]\\.:\\/",yp=new RegExp("["+mA+"]","g"),IA="[^"+mA+"]",Bp="[^"+mA.replace("\\.","")+"]",Mp=/((?:WC+[\/:])*)/.source.replace("WC",IA),vp=/(WCOD+)?/.source.replace("WCOD",Bp),Sp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",IA),bp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",IA),wp=new RegExp("^"+Mp+vp+Sp+bp+"$"),Tp=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],Wl=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(yp,"")}static parseTrackName(t){let e=wp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(n)||Po.includes(e.objectIndex)||Po.includes(s)||Po.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===l){l=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Wl;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bC=new Float32Array(1);var ql=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function CA(i,t,e,n){let s=Rp(n);switch(e){case lA:return i*t;case cn:return i*t/s.components*s.byteLength;case Cc:return i*t/s.components*s.byteLength;case Hi:return i*t*2/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Zs:return i*t*3/s.components*s.byteLength;case Pe:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case vs:case $n:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:case ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case js:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case Ss:return Math.max(i,8)*Math.max(t,8)/2;case Yr:case $s:case Wr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tr:case er:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bs:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ws:case Lc:case Xr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zr:case jr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ir:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Rp(i){switch(i){case ie:case oA:return{byteLength:1,components:1};case jn:case cA:case je:return{byteLength:2,components:1};case mc:case Ic:return{byteLength:2,components:4};case En:case gc:case li:return{byteLength:4,components:1};case Hr:case Vr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qp(i){let t=new WeakMap;function e(c,l){let A=c.array,h=c.usage,u=A.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,A,h),c.onUploadCallback();let d;if(A instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)d=i.HALF_FLOAT;else if(A instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(A instanceof Int16Array)d=i.SHORT;else if(A instanceof Uint32Array)d=i.UNSIGNED_INT;else if(A instanceof Int32Array)d=i.INT;else if(A instanceof Int8Array)d=i.BYTE;else if(A instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:f,type:d,bytesPerElement:A.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,A){let h=l.array,u=l.updateRanges;if(i.bindBuffer(A,c),u.length===0)i.bufferSubData(A,0,h);else{u.sort(s);let f=0;for(let d=1;d<u.length;d++){let m=u[f],p=u[d];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++f,u[f]=p)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let p=u[d];i.bufferSubData(A,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let A=t.get(c);if(A===void 0)t.set(c,e(c,l));else if(A.version<c.version){if(A.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(A.buffer,c,l),A.version=c.version}}return{get:r,remove:a,update:o}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Op=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ANISOTROPY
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x0=`#ifdef USE_SKINNING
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
#endif`,y0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform float backgroundBlurriness;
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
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
}`,O0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,z0=`#define DISTANCE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,q0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Z0=`#define MATCAP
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
}`,j0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,tm=`#define NORMAL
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
}`,em=`#define PHONG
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
}`,im=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,sm=`#define STANDARD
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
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
}`,om=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,Am=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,um=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Fp,alphahash_pars_fragment:Lp,alphamap_fragment:Np,alphamap_pars_fragment:Up,alphatest_fragment:Pp,alphatest_pars_fragment:kp,aomap_fragment:Op,aomap_pars_fragment:Gp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Kp,bsdfs:Yp,iridescence_fragment:Wp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:jp,color_fragment:$p,color_pars_fragment:tg,color_pars_vertex:eg,color_vertex:ig,common:ng,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:ag,emissivemap_fragment:og,emissivemap_pars_fragment:cg,colorspace_fragment:lg,colorspace_pars_fragment:Ag,envmap_fragment:hg,envmap_common_pars_fragment:ug,envmap_pars_fragment:fg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Mg,envmap_vertex:pg,fog_vertex:gg,fog_pars_vertex:mg,fog_fragment:Ig,fog_pars_fragment:Cg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:Eg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:Bg,lights_toon_fragment:vg,lights_toon_pars_fragment:Sg,lights_phong_fragment:bg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Dg,lights_fragment_maps:Qg,lights_fragment_end:Fg,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:kg,map_fragment:Og,map_pars_fragment:Gg,map_particle_fragment:zg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Yg,morphcolor_vertex:Wg,morphnormal_vertex:qg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Xg,normal_fragment_begin:Zg,normal_fragment_maps:jg,normal_pars_fragment:$g,normal_pars_vertex:t0,normal_vertex:e0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:c0,premultiplied_alpha_fragment:l0,project_vertex:A0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:f0,roughnessmap_pars_fragment:d0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:g0,shadowmap_vertex:m0,shadowmask_pars_fragment:I0,skinbase_vertex:C0,skinning_pars_vertex:_0,skinning_vertex:E0,skinnormal_vertex:x0,specularmap_fragment:y0,specularmap_pars_fragment:B0,tonemapping_fragment:M0,tonemapping_pars_fragment:v0,transmission_fragment:S0,transmission_pars_fragment:b0,uv_pars_fragment:w0,uv_pars_vertex:T0,uv_vertex:R0,worldpos_vertex:D0,background_vert:Q0,background_frag:F0,backgroundCube_vert:L0,backgroundCube_frag:N0,cube_vert:U0,cube_frag:P0,depth_vert:k0,depth_frag:O0,distance_vert:G0,distance_frag:z0,equirect_vert:H0,equirect_frag:V0,linedashed_vert:K0,linedashed_frag:Y0,meshbasic_vert:W0,meshbasic_frag:q0,meshlambert_vert:J0,meshlambert_frag:X0,meshmatcap_vert:Z0,meshmatcap_frag:j0,meshnormal_vert:$0,meshnormal_frag:tm,meshphong_vert:em,meshphong_frag:im,meshphysical_vert:nm,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:cm,shadow_vert:lm,shadow_frag:Am,sprite_vert:hm,sprite_frag:um},qa=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ur(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fi,blending:Js});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Xe&&(e.minFilter=Re),new Or(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},kc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Or(1,10,null),this._boxMesh=new we(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fn||t.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oc(i,t,e){return new qa(i,{minFilter:Xe,generateMipmaps:t,type:je,colorSpace:Gs,depthBuffer:e})}function ia(i,t,e){return new zi({name:i,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Fi,blending:Js,depthTest:!1,depthWrite:!1})}function vu(i){return ia(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Su(i){return ia(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fm=256,bu=256,dm=512,xA=class{constructor(t){this._cubeMapGenerator=new kc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Nc(6/r),16),fm),o=Math.min(2*a,bu),c=2/o,l=2/a,A=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oc(a,!1,!1),n.texture.minFilter=Re);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=pm());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(A*A),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*A/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fn||t.mapping===Ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Nc(s),bu),dm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function pm(){return ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Un={basic:{uniforms:Ri([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Ri([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Ri([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Ri([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Ri([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Ri([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Ri([Nt.points,Nt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Ri([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Ri([Nt.common,Nt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Ri([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Ri([Nt.sprite,Nt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Ri([Nt.common,Nt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Ri([Nt.lights,Nt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Un.physical={uniforms:Ri([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Uc={r:0,b:0,g:0},gm=new le,qu=new Zt;qu.set(-1,0,0,0,1,0,0,0,1);function mm(i,t,e,n,s,r){let a=new Tt(0),o=s===!0?0:1,c,l,A=null,h=0,u=null,f=new WeakMap,d=null;function m(M){let B=M.isScene===!0?M.background:null;if(B&&B.isTexture){let C=B.mapping;(C===Fn||C===Ms||C===Oa||C===Ga)&&M.backgroundBlurriness>0&&B.isPMREMTexture===!1?B=p(M):B=t.get(B)}return B}function p(M){let B=M.background,C=f.get(M);C===void 0&&(C={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){C.texture.removeEventListener("dispose",C.onTextureDispose),C.texture=null,C.renderTarget.dispose(),C.renderTarget=null}},f.set(M,C));let v=M.backgroundBlurriness;if(C.texture!==B||C.version!==B.pmremVersion||C.blurriness!==v){let T=B.image;if(!(T&&(B.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;d===null&&(d=new xA(i)),C.renderTarget=d.fromTexture(B,v,C.renderTarget),C.texture!==B&&(C.texture!==null&&C.texture.removeEventListener("dispose",C.onTextureDispose),B.addEventListener("dispose",C.onTextureDispose),C.texture=B),C.version=B.pmremVersion,C.blurriness=v}return C.renderTarget.texture}function g(M){let B=!1,C=m(M);C===null?x(a,o):C&&C.isColor&&(x(C,1),B=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(M,B){let C=m(B);C&&C.isCubeTexture?(l===void 0&&(l=new we(new Ur(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:nr(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=C,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(B.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qu),l.material.toneMapped=ue.getTransfer(C.colorSpace)!==Se,(A!==C||h!==C.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,A=C,h=C.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new we(new Ti(2,2),new zi({name:"BackgroundMaterial",uniforms:nr(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=ue.getTransfer(C.colorSpace)!==Se,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(A!==C||h!==C.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,A=C,h=C.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function x(M,B){M.getRGB(Uc,gA(i)),e.buffers.color.setClear(Uc.r,Uc.g,Uc.b,B,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(M,B=1){a.set(M),o=B,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:g,addToRenderList:I,dispose:y}}function Im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,G,k,P,K){let nt=!1,N=h(U,P,k,G);r!==N&&(r=N,l(r.object)),nt=f(U,P,k,K),nt&&d(U,P,k,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,y(U,G,k,P),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function A(U){return i.deleteVertexArray(U)}function h(U,G,k,P){let K=P.wireframe===!0,nt=n[G.id];nt===void 0&&(nt={},n[G.id]=nt);let N=U.isInstancedMesh===!0?U.id:0,$=nt[N];$===void 0&&($={},nt[N]=$);let j=$[k.id];j===void 0&&(j={},$[k.id]=j);let rt=j[K];return rt===void 0&&(rt=u(c()),j[K]=rt),rt}function u(U){let G=[],k=[],P=[];for(let K=0;K<e;K++)G[K]=0,k[K]=0,P[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:k,attributeDivisors:P,object:U,attributes:{},index:null}}function f(U,G,k,P){let K=r.attributes,nt=G.attributes,N=0,$=k.getAttributes();for(let j in $)if($[j].location>=0){let ut=K[j],dt=nt[j];if(dt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(dt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(dt=U.instanceColor)),ut===void 0||ut.attribute!==dt||dt&&ut.data!==dt.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function d(U,G,k,P){let K={},nt=G.attributes,N=0,$=k.getAttributes();for(let j in $)if($[j].location>=0){let ut=nt[j];ut===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(ut=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(ut=U.instanceColor));let dt={};dt.attribute=ut,ut&&ut.data&&(dt.data=ut.data),K[j]=dt,N++}r.attributes=K,r.attributesNum=N,r.index=P}function m(){let U=r.newAttributes;for(let G=0,k=U.length;G<k;G++)U[G]=0}function p(U){g(U,0)}function g(U,G){let k=r.newAttributes,P=r.enabledAttributes,K=r.attributeDivisors;k[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),K[U]!==G&&(i.vertexAttribDivisor(U,G),K[U]=G)}function I(){let U=r.newAttributes,G=r.enabledAttributes;for(let k=0,P=G.length;k<P;k++)G[k]!==U[k]&&(i.disableVertexAttribArray(k),G[k]=0)}function x(U,G,k,P,K,nt,N){N===!0?i.vertexAttribIPointer(U,G,k,K,nt):i.vertexAttribPointer(U,G,k,P,K,nt)}function y(U,G,k,P){m();let K=P.attributes,nt=k.getAttributes(),N=G.defaultAttributeValues;for(let $ in nt){let j=nt[$];if(j.location>=0){let rt=K[$];if(rt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(rt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(rt=U.instanceColor)),rt!==void 0){let ut=rt.normalized,dt=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;let H=Ft.buffer,Et=Ft.type,Qt=Ft.bytesPerElement,zt=Et===i.INT||Et===i.UNSIGNED_INT||rt.gpuType===gc;if(rt.isInterleavedBufferAttribute){let St=rt.data,Vt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,fe=rt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Gt=0;Gt<j.locationSize;Gt++)g(j.location+Gt,St.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Gt=0;Gt<j.locationSize;Gt++)p(j.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Gt=0;Gt<j.locationSize;Gt++)x(j.location+Gt,dt/j.locationSize,Et,ut,Vt*Qt,(fe+dt/j.locationSize*Gt)*Qt,zt)}else{if(rt.isInstancedBufferAttribute){for(let St=0;St<j.locationSize;St++)g(j.location+St,rt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let St=0;St<j.locationSize;St++)p(j.location+St);i.bindBuffer(i.ARRAY_BUFFER,H);for(let St=0;St<j.locationSize;St++)x(j.location+St,dt/j.locationSize,Et,ut,dt*Qt,dt/j.locationSize*St*Qt,zt)}}else if(N!==void 0){let ut=N[$];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(j.location,ut);break;case 3:i.vertexAttrib3fv(j.location,ut);break;case 4:i.vertexAttrib4fv(j.location,ut);break;default:i.vertexAttrib1fv(j.location,ut)}}}}I()}function M(){T();for(let U in n){let G=n[U];for(let k in G){let P=G[k];for(let K in P){let nt=P[K];for(let N in nt)A(nt[N].object),delete nt[N];delete P[K]}}delete n[U]}}function B(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let k in G){let P=G[k];for(let K in P){let nt=P[K];for(let N in nt)A(nt[N].object),delete nt[N];delete P[K]}}delete n[U.id]}function C(U){for(let G in n){let k=n[G];for(let P in k){let K=k[P];if(K[U.id]===void 0)continue;let nt=K[U.id];for(let N in nt)A(nt[N].object),delete nt[N];delete K[U.id]}}}function v(U){for(let G in n){let k=n[G],P=U.isInstancedMesh===!0?U.id:0,K=k[P];if(K!==void 0){for(let nt in K){let N=K[nt];for(let $ in N)A(N[$].object),delete N[$];delete K[nt]}delete k[P],Object.keys(k).length===0&&delete n[G]}}}function T(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:B,releaseStatesOfObject:v,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:p,disableUnusedAttributes:I}}function Cm(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,A){A!==0&&(i.drawArraysInstanced(n,c,l,A),e.update(l,n,A))}function o(c,l,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,A);let u=0;for(let f=0;f<A;f++)u+=l[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _m(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Pe&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){let v=C===je&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ie&&C!==li&&!v&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",A=c(l);A!==l&&(te("WebGLRenderer:",l,"not supported, using",A,"instead."),l=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:I,maxVaryings:x,maxFragmentUniforms:y,maxSamples:M,samples:B}}function Em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pn,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=A(h,u,0)},this.setState=function(h,u,f){let d=h.clippingPlanes,m=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||d===null||d.length===0||r&&!p)r?A(null):l();else{let I=r?0:n,x=I*4,y=g.clippingState||null;c.value=y,y=A(d,u,x,f);for(let M=0;M!==x;++M)y[M]=e[M];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function A(h,u,f,d){let m=h!==null?h.length:0,p=null;if(m!==0){if(p=c.value,d!==!0||p===null){let g=f+m*4,I=u.matrixWorldInverse;o.getNormalMatrix(I),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,y=f;x!==m;++x,y+=4)a.copy(h[x]).applyMatrix4(I,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var wu=256,xm=3,ym=20,Ju=256,Xu=16,Bm=3,Mm=new X,vm=new Tt,Gc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(vm));let p=new Or(n,s,A);return p.position.copy(o),p.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=d,t.background=m,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wu,Nc(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===Ms?this._setSize(t.image.length===0?wu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oc(t,!1,!1),n=Math.log2(t)-xm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sm(),this._integrationMaterial=bm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ju*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Sm(){return ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ju}u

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
	`)}function bm(){return ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xu}},`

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
	`)}function wm(){return ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ym}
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
	`)}function Tm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Oa||f===Ga)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let m=new qa(d.height);return m.fromEquirectangularTexture(i,u),t.set(u,m),u.addEventListener("dispose",l),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,d=f===Oa||f===Ga,m=f===Fn||f===Ms;if(d||m){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Gc(i)),p=d?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let I=u.image;return d&&I&&I.height>0||m&&I&&c(I)?(n===null&&(n=new Gc(i)),p=d?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",A),p.texture):null}}}return u}function o(u,f){return f===Oa?u.mapping=Fn:f===Ga&&(u.mapping=Ms),u}function c(u){let f=0,d=6;for(let m=0;m<d;m++)u[m]!==void 0&&f++;return f===d}function l(u){let f=u.target;f.removeEventListener("dispose",l);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function A(u){let f=u.target;f.removeEventListener("dispose",A);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Rm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&bn("WebGLRenderer: "+n+" extension not supported."),s}}}function Dm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function A(d){let m=d.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function h(d){let m=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let I=m!==null?m.count:p.count-1,x=p.count>=65535?va:Ma,y=new x(Math.ceil(I/3)*6,1),M=y.array;if(m!==null){let C=m.array;g=m.version;for(let v=0,T=0;v<I;v+=3){let R=C[v+0],U=C[v+1],G=C[v+2];M[T++]=R,M[T++]=U,M[T++]=U,M[T++]=G,M[T++]=G,M[T++]=R}}else{g=p.version;for(let C=0,v=0;C<I;C+=3){let T=C+0,R=C+1,U=C+2;M[v++]=T,M[v++]=R,M[v++]=R,M[v++]=U,M[v++]=U,M[v++]=T}}y.version=g;let B=r.get(d);B&&t.remove(B),r.set(d,y)}function u(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&h(d)}else h(d);return r.get(d)}function f(){for(let d in s){let m=s[d].deref();m!==void 0&&c(m)}}return{get:l,update:A,getWireframeAttribute:u,dispose:f}}function Qm(i,t,e){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),e.update(u,n,1)}function l(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),e.update(u,n,f))}function A(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let m=0;for(let p=0;p<f;p++)m+=u[p];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=A}function Fm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Lm(i,t,e){let n=new WeakMap,s=new be;function r(a,o,c){let l=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=A!==void 0?A.length:0,u=n.get(o);if(u===void 0||u.count!==h){let T=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],x=0;f===!0&&(x=1),d===!0&&(x=2),m===!0&&(x=3);let y=o.attributes.position.count*x,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let B=new Float32Array(y*M*4*h),C=new In(B,y,M,h);C.type=li,C.needsUpdate=!0;let v=x*4;for(let R=0;R<h;R++){let U=p[R],G=g[R],k=I[R],P=y*M*4*R;for(let K=0;K<U.count;K++){let nt=K*v;f===!0&&(s.fromBufferAttribute(U,K),B[P+nt+0]=s.x,B[P+nt+1]=s.y,B[P+nt+2]=s.z,B[P+nt+3]=0),d===!0&&(s.fromBufferAttribute(G,K),B[P+nt+4]=s.x,B[P+nt+5]=s.y,B[P+nt+6]=s.z,B[P+nt+7]=0),m===!0&&(s.fromBufferAttribute(k,K),B[P+nt+8]=s.x,B[P+nt+9]=s.y,B[P+nt+10]=s.z,B[P+nt+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:C,size:new se(y,M)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let m=0;m<l.length;m++)f+=l[m];let d=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Nm(i,t,e,n,s){let r=new WeakMap;function a(l){let A=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==A&&(t.update(u),r.set(u,A)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==A&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,A))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==A&&(f.update(),r.set(f,A))}return u}function o(){r=new WeakMap}function c(l){let A=l.target;A.removeEventListener("dispose",c),n.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:a,dispose:o}}var Um={[$l]:"LINEAR_TONE_MAPPING",[tA]:"REINHARD_TONE_MAPPING",[eA]:"CINEON_TONE_MAPPING",[iA]:"ACES_FILMIC_TONE_MAPPING",[sA]:"AGX_TONE_MAPPING",[ka]:"NEUTRAL_TONE_MAPPING",[nA]:"CUSTOM_TONE_MAPPING"};function Pm(i,t,e,n,s,r){let a=new Zi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,A=new ci;A.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let h=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(A,h),f=new Na(-1,1,1,-1,0,1),d=null,m=null,p=!1,g,I=null,x=[],y=!1,M=performance.now();this.setSize=function(B,C){a.setSize(B,C),o!==null&&o.setSize(B,C),c!==null&&c.setSize(B,C);for(let v=0;v<x.length;v++){let T=x[v];T.setSize&&T.setSize(B,C)}},this.setEffects=function(B){x=B,y=x.length>0&&x[0].isRenderPass===!0;let C=a.width,v=a.height;x.length>0&&o===null&&(o=new Zi(C,v,{type:je,depthBuffer:!1,stencilBuffer:!1}),c=new Zi(C,v,{type:je,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&x.some(R=>R.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Jn(C,v),r===!0&&(l.format=Ln,l.type=Xs)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let R=0;R<x.length;R++){let U=x[R];U.setSize&&U.setSize(C,v),T&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(B,C){if(p||B.toneMapping===Qn&&x.length===0)return!1;if(I=C,C!==null){let v=C.width,T=C.height;(a.width!==v||a.height!==T)&&this.setSize(v,T)}return y===!1&&B.setRenderTarget(a),g=B.toneMapping,B.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(B){B.toneMapping=g,p=!0;let C=performance.now(),v=(C-M)/1e3;M=C;let T=a,R=o;for(let U=0;U<x.length;U++){let G=x[U];G.enabled!==!1&&(G.render(B,R,T,v),G.needsSwap!==!1&&(T=R,R=R===o?c:o))}if(d!==B.outputColorSpace||m!==B.toneMapping){d=B.outputColorSpace,m=B.toneMapping,h.defines={},ue.getTransfer(d)===Se&&(h.defines.SRGB_TRANSFER="");let U=Um[m];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=T.texture,B.setRenderTarget(I),B.render(u,f),I=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),A.dispose(),h.dispose()}}var Zu=new mi,ju=new Jn(1,1),$u=new wa(1),tf=new In,ef=new Fr,nf=new ba,Tu=[],Ru=[],Du=new Float32Array(16),Qu=new Float32Array(9),Fu=new Float32Array(4);function na(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ai(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Ru[t];e===void 0&&(e=new Int32Array(t),Ru[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function km(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2fv(this.addr,t),hi(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ai(e,t))return;i.uniform3fv(this.addr,t),hi(e,t)}}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4fv(this.addr,t),hi(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hi(e,t)}else{if(Ai(e,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),hi(e,n)}}function Vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hi(e,t)}else{if(Ai(e,n))return;Qu.set(n),i.uniformMatrix3fv(this.addr,!1,Qu),hi(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ai(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hi(e,t)}else{if(Ai(e,n))return;Du.set(n),i.uniformMatrix4fv(this.addr,!1,Du),hi(e,n)}}function Ym(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2iv(this.addr,t),hi(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ai(e,t))return;i.uniform3iv(this.addr,t),hi(e,t)}}function Jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4iv(this.addr,t),hi(e,t)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ai(e,t))return;i.uniform2uiv(this.addr,t),hi(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ai(e,t))return;i.uniform3uiv(this.addr,t),hi(e,t)}}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ai(e,t))return;i.uniform4uiv(this.addr,t),hi(e,t)}}function Vc(i){return i.version===0&&(i.compareFunction=uA,i.needsUpdate=!0),i}function tI(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(ju):r=Zu,e.setTexture2D(t||r,s)}function eI(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function iI(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc($u):r=nf,e.setTextureCube(t||r,s)}function nI(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function sI(i){switch(i){case 5126:return km;case 35664:return Om;case 35665:return Gm;case 35666:return zm;case 35674:return Hm;case 35675:return Vm;case 35676:return Km;case 5124:case 35670:return Ym;case 35667:case 35671:return Wm;case 35668:case 35672:return qm;case 35669:case 35673:return Jm;case 5125:return Xm;case 36294:return Zm;case 36295:return jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return tI;case 35679:case 36299:case 36307:return eI;case 35680:case 36300:case 36308:case 36293:return iI;case 36289:case 36303:case 36311:case 36292:return nI}}function rI(i,t){i.uniform1fv(this.addr,t)}function aI(i,t){let e=na(t,this.size,2);i.uniform2fv(this.addr,e)}function oI(i,t){let e=na(t,this.size,3);i.uniform3fv(this.addr,e)}function cI(i,t){let e=na(t,this.size,4);i.uniform4fv(this.addr,e)}function lI(i,t){let e=na(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function AI(i,t){let e=na(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hI(i,t){let e=na(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uI(i,t){i.uniform1iv(this.addr,t)}function fI(i,t){i.uniform2iv(this.addr,t)}function dI(i,t){i.uniform3iv(this.addr,t)}function pI(i,t){i.uniform4iv(this.addr,t)}function gI(i,t){i.uniform1uiv(this.addr,t)}function mI(i,t){i.uniform2uiv(this.addr,t)}function II(i,t){i.uniform3uiv(this.addr,t)}function CI(i,t){i.uniform4uiv(this.addr,t)}function _I(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),hi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(ju):a=Zu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function EI(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),hi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function xI(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),hi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc($u):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function yI(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Ai(n,r)||(i.uniform1iv(this.addr,r),hi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function BI(i){switch(i){case 5126:return rI;case 35664:return aI;case 35665:return oI;case 35666:return cI;case 35674:return lI;case 35675:return AI;case 35676:return hI;case 5124:case 35670:return uI;case 35667:case 35671:return fI;case 35668:case 35672:return dI;case 35669:case 35673:return pI;case 5125:return gI;case 36294:return mI;case 36295:return II;case 36296:return CI;case 35678:case 36198:case 36298:case 36306:case 35682:return _I;case 35679:case 36299:case 36307:return EI;case 35680:case 36300:case 36308:case 36293:return xI;case 36289:case 36303:case 36311:case 36292:return yI}}var yA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sI(e.type)}},BA=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=BI(e.type)}},MA=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_A=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function MI(i,t,e){let n=i.name,s=n.length;for(_A.lastIndex=0;;){let r=_A.exec(n),a=_A.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Lu(e,l===void 0?new yA(o,i,t):new BA(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new MA(o),Lu(e,h)),e=h}}}var ea=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);MI(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var vI=37297,SI=0;function bI(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Uu=new Zt;function wI(i){ue._getMatrix(Uu,ue.workingColorSpace,i);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Tr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+bI(i.getShaderSource(t),o)}else return r}function TI(i,t){let e=wI(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RI={[$l]:"Linear",[tA]:"Reinhard",[eA]:"Cineon",[iA]:"ACESFilmic",[sA]:"AgX",[ka]:"Neutral",[nA]:"Custom"};function DI(i,t){let e=RI[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new X;function QI(){ue.getLuminanceCoefficients(Pc);let i=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FI(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function LI(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function NI(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wa(i){return i!==""}function ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ou(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var UI=/^[ \t]*#include +<([\w\d./]+)>/gm;function vA(i){return i.replace(UI,PI)}function PI(i,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vA(e)}var kI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(i){return i.replace(kI,OI)}function OI(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var GI={[qs]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function zI(i){return GI[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HI={[Ms]:"ENVMAP_MODE_REFRACTION"};function VI(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HI[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var KI={[pc]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function YI(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":KI[i.combine]||"ENVMAP_BLENDING_NONE"}function WI(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=zI(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=VI(e),h=YI(e),u=FI(e),f=LI(r),d=s.createProgram(),m,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wa).join(`
`),p.length>0&&(p+=`
`)):(m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?he.tonemapping_pars_fragment:"",e.toneMapping!==Qn?DI("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,TI("linearToOutputTexel",e.outputColorSpace),QI(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=vA(a),a=ku(a,e),a=Ou(a,e),o=vA(o),o=ku(o,e),o=Ou(o,e),a=Gu(a),o=Gu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fA?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fA?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=g+m+a,x=g+p+o,y=Nu(s,s.VERTEX_SHADER,I),M=Nu(s,s.FRAGMENT_SHADER,x);s.attachShader(d,y),s.attachShader(d,M),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function B(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",G=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(M)||"",P=U.trim(),K=G.trim(),nt=k.trim(),N=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,y,M);else{let j=Pu(s,y,"vertex"),rt=Pu(s,M,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+j+`
`+rt)}else P!==""?te("WebGLProgram: Program Info Log:",P):(K===""||nt==="")&&($=!1);$&&(R.diagnostics={runnable:N,programLog:P,vertexShader:{log:K,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(y),s.deleteShader(M),C=new ea(s,d),v=NI(s,d)}let C;this.getUniforms=function(){return C===void 0&&B(this),C};let v;this.getAttributes=function(){return v===void 0&&B(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(d,vI)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=SI++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=M,this}var qI=0,SA=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bA(t),e.set(t,n)),n}},bA=class{constructor(t){this.id=qI++,this.code=t,this.usedTimes=0}};function JI(i){return i===Hi||i===er||i===ir}function XI(i,t,e,n,s,r){let a=new ya,o=new SA,c=new Set,l=[],A=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(C){return c.add(C),C===0?"uv":`uv${C}`}function d(C,v,T,R,U,G){let k=R.fog,P=U.geometry,K=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?R.environment:null,nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,N=t.get(C.envMap||K,nt),$=u[C.type],j=n.precision;C.precision!==null&&(j=n.getMaxPrecision(C.precision),j!==C.precision&&te("WebGLProgram.getParameters:",C.precision,"not supported, using",j,"instead."));let rt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ut=rt!==void 0?rt.length:0,dt=0;P.morphAttributes.position!==void 0&&(dt=1),P.morphAttributes.normal!==void 0&&(dt=2),P.morphAttributes.color!==void 0&&(dt=3);let Ft,H,Et,Qt;if($){let _t=Un[$];Ft=_t.vertexShader,H=_t.fragmentShader}else{Ft=C.vertexShader,H=C.fragmentShader;let _t=o.getVertexShaderStage(C),Rt=o.getFragmentShaderStage(C);o.update(C,_t,Rt),Et=_t.id,Qt=Rt.id}let zt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),Vt=U.isInstancedMesh===!0,fe=U.isBatchedMesh===!0,Gt=!!C.map,Ae=!!C.matcap,xe=!!N,Yt=xe&&N.isPMREMTexture===!0,de=!!C.aoMap,Wt=!!C.lightMap,$e=!!C.bumpMap&&C.wireframe===!1,ye=!!C.normalMap,We=!!C.displacementMap,Be=!!C.emissiveMap,fi=!!C.metalnessMap,di=!!C.roughnessMap,Pt=C.anisotropy>0,q=C.clearcoat>0,ri=C.diffuseRoughness>0,ce=C.dispersion>0,Ie=C.retroreflectivity>0,yt=C.iridescence>0,Qe=C.sheen>0,Jt=C.transmission>0,Xt=Pt&&!!C.anisotropyMap,L=q&&!!C.clearcoatMap,w=q&&!!C.clearcoatNormalMap,tt=q&&!!C.clearcoatRoughnessMap,gt=ri&&!!C.diffuseRoughnessMap,ht=yt&&!!C.iridescenceMap,xt=yt&&!!C.iridescenceThicknessMap,Bt=Qe&&!!C.sheenColorMap,ct=Qe&&!!C.sheenRoughnessMap,At=!!C.specularMap,mt=!!C.specularColorMap,Ut=!!C.specularIntensityMap,S=Jt&&!!C.transmissionMap,z=Jt&&!!C.thicknessMap,W=!!C.gradientMap,st=!!C.alphaMap,Y=C.alphaTest>0,at=!!C.alphaHash,pt=!!C.extensions,ot=Qn;C.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Lt=Yt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Z={shaderID:$,shaderType:C.type,shaderName:C.name,vertexShader:Ft,fragmentShader:H,defines:C.defines,customVertexShaderID:Et,customFragmentShaderID:Qt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:j,batching:fe,batchingColor:fe&&U._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&U.instanceColor!==null,instancingMorph:Vt&&U.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!C.alphaToCoverage,map:Gt,matcap:Ae,envMap:xe,envMapMode:xe&&N.mapping,envMapPMREM:Yt,envMapMaxLod:Yt?Lt.length-1:null,envMapSize:Yt?Lt[0].width:null,aoMap:de,lightMap:Wt,bumpMap:$e,normalMap:ye,displacementMap:We,emissiveMap:Be,normalMapObjectSpace:ye&&C.normalMapType===Au,normalMapTangentSpace:ye&&C.normalMapType===Ha,packedNormalMap:ye&&C.normalMapType===Ha&&JI(C.normalMap.format),metalnessMap:fi,roughnessMap:di,anisotropy:Pt,anisotropyMap:Xt,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:tt,diffuseRoughness:ri,diffuseRoughnessMap:gt,dispersion:ce,retroreflection:Ie,iridescence:yt,iridescenceMap:ht,iridescenceThicknessMap:xt,sheen:Qe,sheenColorMap:Bt,sheenRoughnessMap:ct,specularMap:At,specularColorMap:mt,specularIntensityMap:Ut,transmission:Jt,transmissionMap:S,thicknessMap:z,gradientMap:W,opaque:C.transparent===!1&&C.blending===xs&&C.alphaToCoverage===!1,alphaMap:st,alphaTest:Y,alphaHash:at,combine:C.combine,mapUv:Gt&&f(C.map.channel),aoMapUv:de&&f(C.aoMap.channel),lightMapUv:Wt&&f(C.lightMap.channel),bumpMapUv:$e&&f(C.bumpMap.channel),normalMapUv:ye&&f(C.normalMap.channel),displacementMapUv:We&&f(C.displacementMap.channel),emissiveMapUv:Be&&f(C.emissiveMap.channel),metalnessMapUv:fi&&f(C.metalnessMap.channel),roughnessMapUv:di&&f(C.roughnessMap.channel),anisotropyMapUv:Xt&&f(C.anisotropyMap.channel),clearcoatMapUv:L&&f(C.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&f(C.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(C.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(C.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(C.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&f(C.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(C.sheenRoughnessMap.channel),specularMapUv:At&&f(C.specularMap.channel),specularColorMapUv:mt&&f(C.specularColorMap.channel),specularIntensityMapUv:Ut&&f(C.specularIntensityMap.channel),transmissionMapUv:S&&f(C.transmissionMap.channel),thicknessMapUv:z&&f(C.thicknessMap.channel),alphaMapUv:st&&f(C.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ye||Pt),vertexNormals:!!P.attributes.normal,vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Gt||st),fog:!!k,useFog:C.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:C.wireframe===!1&&(C.flatShading===!0||P.attributes.normal===void 0&&ye===!1&&(C.isMeshLambertMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isMeshPhysicalMaterial)),sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:dt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:Gt&&C.map.isVideoTexture===!0&&ue.getTransfer(C.map.colorSpace)===Se,decodeVideoTextureEmissive:Be&&C.emissiveMap.isVideoTexture===!0&&ue.getTransfer(C.emissiveMap.colorSpace)===Se,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Le,flipSided:C.side===Fi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:pt&&C.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pt&&C.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z}function m(C){let v=[];if(C.shaderID?v.push(C.shaderID):(v.push(C.customVertexShaderID),v.push(C.customFragmentShaderID)),C.defines!==void 0)for(let T in C.defines)v.push(T),v.push(C.defines[T]);return C.isRawShaderMaterial===!1&&(p(v,C),g(v,C)),v.push(C.customProgramCacheKey),v.join()}function p(C,v){C.push(v.precision),C.push(v.outputColorSpace),C.push(v.envMapMode),C.push(v.envMapPMREM),C.push(v.envMapMaxLod),C.push(v.envMapSize),C.push(v.mapUv),C.push(v.alphaMapUv),C.push(v.lightMapUv),C.push(v.aoMapUv),C.push(v.bumpMapUv),C.push(v.normalMapUv),C.push(v.displacementMapUv),C.push(v.emissiveMapUv),C.push(v.metalnessMapUv),C.push(v.roughnessMapUv),C.push(v.anisotropyMapUv),C.push(v.clearcoatMapUv),C.push(v.clearcoatNormalMapUv),C.push(v.clearcoatRoughnessMapUv),C.push(v.diffuseRoughnessMapUv),C.push(v.iridescenceMapUv),C.push(v.iridescenceThicknessMapUv),C.push(v.sheenColorMapUv),C.push(v.sheenRoughnessMapUv),C.push(v.specularMapUv),C.push(v.specularColorMapUv),C.push(v.specularIntensityMapUv),C.push(v.transmissionMapUv),C.push(v.thicknessMapUv),C.push(v.combine),C.push(v.fogExp2),C.push(v.sizeAttenuation),C.push(v.morphTargetsCount),C.push(v.numSunLights),C.push(v.numDirLights),C.push(v.numPointLights),C.push(v.numSpotLights),C.push(v.numSpotLightMaps),C.push(v.numHemiLights),C.push(v.numRectAreaLights),C.push(v.numSunLightShadows),C.push(v.numDirLightShadows),C.push(v.numPointLightShadows),C.push(v.numSpotLightShadows),C.push(v.numSpotLightShadowsWithMaps),C.push(v.numLightProbeGrids),C.push(v.shadowMapType),C.push(v.toneMapping),C.push(v.numClippingPlanes),C.push(v.numClipIntersection),C.push(v.depthPacking)}function g(C,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),C.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),C.push(a.mask)}function I(C){let v=u[C.type],T;if(v){let R=Un[v];T=yu.clone(R.uniforms)}else T=C.uniforms;return T}function x(C,v){let T=A.get(v);return T!==void 0?++T.usedTimes:(T=new WI(i,v,C,s),l.push(T),A.set(v,T)),T}function y(C){if(--C.usedTimes===0){let v=l.indexOf(C);l[v]=l[l.length-1],l.pop(),A.delete(C.cacheKey),C.destroy()}}function M(C){o.remove(C)}function B(){o.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:I,acquireProgram:x,releaseProgram:y,releaseShaderCache:M,programs:l,dispose:B}}function ZI(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jI(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,d,m,p,g){let I=i[t];return I===void 0?(I={id:u.id,object:u,geometry:f,material:d,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:p,group:g},i[t]=I):(I.id=u.id,I.object=u,I.geometry=f,I.material=d,I.materialVariant=a(u),I.groupOrder=m,I.renderOrder=u.renderOrder,I.z=p,I.group=g),t++,I}function c(u,f,d,m,p,g,I){I.reversedDepth===!0&&(p=-p);let x=o(u,f,d,m,p,g);d.transmission>0?n.push(x):d.transparent===!0?s.push(x):e.push(x)}function l(u,f,d,m,p,g){let I=o(u,f,d,m,p,g);d.transmission>0?n.unshift(I):d.transparent===!0?s.unshift(I):e.unshift(I)}function A(u,f){e.length>1&&e.sort(u||jI),n.length>1&&n.sort(f||Hu),s.length>1&&s.sort(f||Hu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:A}}function $I(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function t1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new Tt};break;case"SpotLight":e={position:new X,direction:new X,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function e1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var i1=0;function n1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s1(i){let t=new t1,e=e1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new le,a=new le;function o(l){let A=0,h=0,u=0,f=0,d=0,m=0,p=0,g=0,I=0,x=0,y=0,M=0,B=0,C=0,v=0,T=0;l.sort(n1);for(let U=0,G=l.length;U<G;U++){let k=l[U],P=k.color,K=k.intensity,nt=k.distance,N=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Hi?N=k.shadow.map.texture:N=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)A+=P.r*K,h+=P.g*K,u+=P.b*K;else if(k.isSunLight){let $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,rt=e.get(k);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[d]=rt,n.sunShadowMap[d]=N;let ut=j.getViewportCount();for(let dt=0;dt<ut;dt++)n.sunShadowMatrix[m+dt]=j.getMatrix(dt),n.sunShadowCascade[m+dt]=j._cascadeData[dt];m+=ut,d++}n.sun[f]=$,f++}else if(k.isDirectionalLight){let $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let j=k.shadow,rt=e.get(k);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,n.directionalShadow[p]=rt,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=k.shadow.matrix,M++}n.directional[p]=$,p++}else if(k.isSpotLight){let $=t.get(k);$.position.setFromMatrixPosition(k.matrixWorld),$.color.copy(P).multiplyScalar(K),$.distance=nt,$.coneCos=Math.cos(k.angle),$.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),$.decay=k.decay,n.spot[I]=$;let j=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,j.updateMatrices(k),k.castShadow&&T++),n.spotLightMatrix[I]=j.matrix,k.castShadow){let rt=e.get(k);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,n.spotShadow[I]=rt,n.spotShadowMap[I]=N,C++}I++}else if(k.isRectAreaLight){let $=t.get(k);$.color.copy(P).multiplyScalar(K),$.halfWidth.set(k.width*.5,0,0),$.halfHeight.set(0,k.height*.5,0),n.rectArea[x]=$,x++}else if(k.isPointLight){let $=t.get(k);if($.color.copy(k.color).multiplyScalar(k.intensity),$.distance=k.distance,$.decay=k.decay,k.castShadow){let j=k.shadow,rt=e.get(k);rt.shadowIntensity=j.intensity,rt.shadowBias=j.bias,rt.shadowNormalBias=j.normalBias,rt.shadowRadius=j.radius,rt.shadowMapSize=j.mapSize,rt.shadowCameraNear=j.camera.near,rt.shadowCameraFar=j.camera.far,n.pointShadow[g]=rt,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=k.shadow.matrix,B++}n.point[g]=$,g++}else if(k.isHemisphereLight){let $=t.get(k);$.skyColor.copy(k.color).multiplyScalar(K),$.groundColor.copy(k.groundColor).multiplyScalar(K),n.hemi[y]=$,y++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=A,n.ambient[1]=h,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==I||R.rectAreaLength!==x||R.hemiLength!==y||R.numSunShadows!==d||R.numDirectionalShadows!==M||R.numPointShadows!==B||R.numSpotShadows!==C||R.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=I,n.rectArea.length=x,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=C,n.spotShadowMap.length=C,n.spotLightMatrix.length=C+v-T,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=T,R.sunLength=f,R.directionalLength=p,R.pointLength=g,R.spotLength=I,R.rectAreaLength=x,R.hemiLength=y,R.numSunShadows=d,R.numDirectionalShadows=M,R.numPointShadows=B,R.numSpotShadows=C,R.numSpotMaps=v,n.version=i1++)}function c(l,A){let h=0,u=0,f=0,d=0,m=0,p=0,g=A.matrixWorldInverse;for(let I=0,x=l.length;I<x;I++){let y=l[I];if(y.isSunLight){let M=n.sun[h];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(y.isSpotLight){let M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let M=n.rectArea[m];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let M=n.hemi[p];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function Ku(i){let t=new s1(i),e=[],n=[],s=[];function r(h){A.camera=h,e.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){n.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function r1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ku(i),t.set(s,[o])):r>=a.length?(o=new Ku(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var a1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o1=`uniform sampler2D shadow_pass;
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
}`,c1=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],l1=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yu=new le,Ya=new X,EA=new X;function A1(i,t,e){let n=new gs,s=new se,r=new se,a=new be,o=new Xn,c=new sc,l={},A=e.maxTextureSize,h={[Es]:Fi,[Fi]:Es,[Le]:Le},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:a1,fragmentShader:o1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let d=new ci;d.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new we(d,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let g=this.type;this.render=function(B,C,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||B.length===0)return;this.type===Vh&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let T=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Js),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let k=g!==this.type;k&&C.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(K=>K.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,K=B.length;P<K;P++){let nt=B[P],N=nt.shadow;if(N===void 0){te("WebGLShadowMap:",nt,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let $=N.getFrameExtents();s.multiply($),r.copy(N.mapSize),(s.x>A||s.y>A)&&(s.x>A&&(r.x=Math.floor(A/$.x),s.x=r.x*$.x,N.mapSize.x=r.x),s.y>A&&(r.y=Math.floor(A/$.y),s.y=r.y*$.y,N.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=j,N.map===null||k===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Gr){if(nt.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Zi(s.x,s.y,{format:Hi,type:je,minFilter:Re,magFilter:Re,generateMipmaps:!1}),N.map.texture.name=nt.name+".shadowMap",N.map.depthTexture=new Jn(s.x,s.y,li),N.map.depthTexture.name=nt.name+".shadowMapDepth",N.map.depthTexture.format=wn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue}else nt.isPointLight?(N.map=new qa(s.x),N.map.depthTexture=new wa(s.x,En)):(N.map=new Zi(s.x,s.y),N.map.depthTexture=new Jn(s.x,s.y,En)),N.map.depthTexture.name=nt.name+".shadowMap",N.map.depthTexture.format=wn,this.type===qs?(N.map.depthTexture.compareFunction=j?hA:AA,N.map.depthTexture.minFilter=Re,N.map.depthTexture.magFilter=Re):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ue,N.map.depthTexture.magFilter=Ue);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let rt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();nt.isPointLight!==!0&&N.updateMatrices(nt,v);let ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let dt=0;dt<rt;dt++){let Ft=N.getCamera(dt);if(nt.isPointLight){let H=N.camera,Et=N.matrix,Qt=nt.distance||H.far;Qt!==H.far&&(H.far=Qt,H.updateProjectionMatrix()),Ya.setFromMatrixPosition(nt.matrixWorld),H.position.copy(Ya),EA.copy(H.position),EA.add(c1[dt]),H.up.copy(l1[dt]),H.lookAt(EA),H.updateMatrixWorld(),Et.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Yu.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Yu,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,dt),i.clear();else{dt===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(dt);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),G.viewport(a)}n=N.getFrustum(dt),y(C,v,Ft,nt,ut,this.type)}N.isPointLightShadow!==!0&&this.type===Gr&&I(N,v),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(T,R,U)};function I(B,C){let v=t.update(m);u.defines.VSM_SAMPLES!==B.blurSamples&&(u.defines.VSM_SAMPLES=B.blurSamples,f.defines.VSM_SAMPLES=B.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),B.mapPass===null?B.mapPass=new Zi(s.x,s.y,{format:Hi,type:je}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),u.uniforms.shadow_pass.value=B.map.depthTexture,u.uniforms.resolution.value.set(B.map.width,B.map.height),u.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(C,null,v,u,m,null),f.uniforms.shadow_pass.value=B.mapPass.texture,f.uniforms.resolution.value.set(B.map.width,B.map.height),f.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(C,null,v,f,m,null)}function x(B,C,v,T){let R=null,U=v.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(U!==void 0)R=U;else if(R=v.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let G=R.uuid,k=C.uuid,P=l[G];P===void 0&&(P={},l[G]=P);let K=P[k];K===void 0&&(K=R.clone(),P[k]=K,C.addEventListener("dispose",M)),R=K}if(R.visible=C.visible,R.wireframe=C.wireframe,T===Gr?R.side=C.shadowSide!==null?C.shadowSide:C.side:R.side=C.shadowSide!==null?C.shadowSide:h[C.side],R.alphaMap=C.alphaMap,R.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,R.map=C.map,R.clipShadows=C.clipShadows,R.clippingPlanes=C.clippingPlanes,R.clipIntersection=C.clipIntersection,R.displacementMap=C.displacementMap,R.displacementScale=C.displacementScale,R.displacementBias=C.displacementBias,R.wireframeLinewidth=C.wireframeLinewidth,R.linewidth=C.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=v}return R}function y(B,C,v,T,R,U){if(B.visible===!1)return;if(B.layers.test(R)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&U===Gr)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,B.matrixWorld);let P=t.update(B),K=B.material;if(Array.isArray(K)){let nt=P.groups;for(let N=0,$=nt.length;N<$;N++){let j=nt[N],rt=K[j.materialIndex];if(rt&&rt.visible){let ut=x(B,rt,T,U);B.onBeforeShadow(i,B,C,v,P,ut,j),i.renderBufferDirect(v,null,P,ut,B,j),B.onAfterShadow(i,B,C,v,P,ut,j)}}}else if(K.visible){let nt=x(B,K,T,U);B.onBeforeShadow(i,B,C,v,P,nt,null),i.renderBufferDirect(v,null,P,nt,B,null),B.onAfterShadow(i,B,C,v,P,nt,null)}}let k=B.children;for(let P=0,K=k.length;P<K;P++)y(k[P],C,v,T,R,U)}function M(B){B.target.removeEventListener("dispose",M);for(let v in l){let T=l[v],R=B.target.uuid;R in T&&(T[R].dispose(),delete T[R])}}}function h1(i,t){function e(){let S=!1,z=new be,W=null,st=new be(0,0,0,0);return{setMask:function(Y){W!==Y&&!S&&(i.colorMask(Y,Y,Y,Y),W=Y)},setLocked:function(Y){S=Y},setClear:function(Y,at,pt,ot,Lt){Lt===!0&&(Y*=ot,at*=ot,pt*=ot),z.set(Y,at,pt,ot),st.equals(z)===!1&&(i.clearColor(Y,at,pt,ot),st.copy(z))},reset:function(){S=!1,W=null,st.set(-1,0,0,0)}}}function n(){let S=!1,z=!1,W=null,st=null,Y=null;return{setReversed:function(at){if(z!==at){let pt=t.get("EXT_clip_control");at?pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.ZERO_TO_ONE_EXT):pt.clipControlEXT(pt.LOWER_LEFT_EXT,pt.NEGATIVE_ONE_TO_ONE_EXT),z=at;let ot=Y;Y=null,this.setClear(ot)}},getReversed:function(){return z},setTest:function(at){at?St(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(at){W!==at&&!S&&(i.depthMask(at),W=at)},setFunc:function(at){if(z&&(at=Eu[at]),st!==at){switch(at){case Go:i.depthFunc(i.NEVER);break;case zo:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case Wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=at}},setLocked:function(at){S=at},setClear:function(at){Y!==at&&(Y=at,z&&(at=1-at),i.clearDepth(at))},reset:function(){S=!1,W=null,st=null,Y=null,z=!1}}}function s(){let S=!1,z=null,W=null,st=null,Y=null,at=null,pt=null,ot=null,Lt=null;return{setTest:function(Z){S||(Z?St(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(Z){z!==Z&&!S&&(i.stencilMask(Z),z=Z)},setFunc:function(Z,_t,Rt){(W!==Z||st!==_t||Y!==Rt)&&(i.stencilFunc(Z,_t,Rt),W=Z,st=_t,Y=Rt)},setOp:function(Z,_t,Rt){(at!==Z||pt!==_t||ot!==Rt)&&(i.stencilOp(Z,_t,Rt),at=Z,pt=_t,ot=Rt)},setLocked:function(Z){S=Z},setClear:function(Z){Lt!==Z&&(i.clearStencil(Z),Lt=Z)},reset:function(){S=!1,z=null,W=null,st=null,Y=null,at=null,pt=null,ot=null,Lt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,A={},h={},u={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,B=null,C=null,v=new Tt(0,0,0),T=0,R=!1,U=null,G=null,k=null,P=null,K=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,$=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),N=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),N=$>=2);let rt=null,ut={},dt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),H=new be().fromArray(dt),Et=new be().fromArray(Ft);function Qt(S,z,W,st){let Y=new Uint8Array(4),at=i.createTexture();i.bindTexture(S,at),i.texParameteri(S,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(S,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pt=0;pt<W;pt++)S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?i.texImage3D(z,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(z+pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return at}let zt={};zt[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(i.DEPTH_TEST),a.setFunc(wr),ye(!1),We(Jl),St(i.CULL_FACE),Wt(Js);function St(S){A[S]!==!0&&(i.enable(S),A[S]=!0)}function Vt(S){A[S]!==!1&&(i.disable(S),A[S]=!1)}function fe(S,z){return S===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===z&&u[i.READ_FRAMEBUFFER]===z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,z),u[i.DRAW_FRAMEBUFFER]=z,u[i.READ_FRAMEBUFFER]=z,!0):u[S]===z?!1:(i.bindFramebuffer(S,z),u[S]=z,!0)}function Gt(S){return S===i.FRAMEBUFFER&&(S=i.DRAW_FRAMEBUFFER),u[S]||null}function Ae(S,z){let W=d,st=!1;if(S){W=f.get(z),W===void 0&&(W=[],f.set(z,W));let Y=S.textures;if(W.length!==Y.length||W[0]!==i.COLOR_ATTACHMENT0){for(let at=0,pt=Y.length;at<pt;at++)W[at]=i.COLOR_ATTACHMENT0+at;W.length=Y.length,st=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,st=!0);st&&i.drawBuffers(W)}function xe(S){return m!==S?(i.useProgram(S),m=S,!0):!1}let Yt={[tn]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};Yt[Wh]=i.MIN,Yt[qh]=i.MAX;let de={[Bs]:i.ZERO,[Dn]:i.ONE,[Jh]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[eu]:i.SRC_ALPHA_SATURATE,[$h]:i.DST_COLOR,[Zh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[tu]:i.ONE_MINUS_DST_COLOR,[jh]:i.ONE_MINUS_DST_ALPHA,[iu]:i.CONSTANT_COLOR,[nu]:i.ONE_MINUS_CONSTANT_COLOR,[su]:i.CONSTANT_ALPHA,[ru]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(S,z,W,st,Y,at,pt,ot,Lt,Z){if(S===Js){p===!0&&(Vt(i.BLEND),p=!1);return}if(p===!1&&(St(i.BLEND),p=!0),S!==ys){if(S!==g||Z!==R){if((I!==tn||M!==tn)&&(i.blendEquation(i.FUNC_ADD),I=tn,M=tn),Z)switch(S){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",S);break}else switch(S){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",S);break}x=null,y=null,B=null,C=null,v.set(0,0,0),T=0,g=S,R=Z}return}Y=Y||z,at=at||W,pt=pt||st,(z!==I||Y!==M)&&(i.blendEquationSeparate(Yt[z],Yt[Y]),I=z,M=Y),(W!==x||st!==y||at!==B||pt!==C)&&(i.blendFuncSeparate(de[W],de[st],de[at],de[pt]),x=W,y=st,B=at,C=pt),(ot.equals(v)===!1||Lt!==T)&&(i.blendColor(ot.r,ot.g,ot.b,Lt),v.copy(ot),T=Lt),g=S,R=!1}function $e(S,z){S.side===Le?Vt(i.CULL_FACE):St(i.CULL_FACE);let W=S.side===Fi;z&&(W=!W),ye(W),S.blending===xs&&S.transparent===!1?Wt(Js):Wt(S.blending,S.blendEquation,S.blendSrc,S.blendDst,S.blendEquationAlpha,S.blendSrcAlpha,S.blendDstAlpha,S.blendColor,S.blendAlpha,S.premultipliedAlpha),a.setFunc(S.depthFunc),a.setTest(S.depthTest),a.setMask(S.depthWrite),r.setMask(S.colorWrite);let st=S.stencilWrite;o.setTest(st),st&&(o.setMask(S.stencilWriteMask),o.setFunc(S.stencilFunc,S.stencilRef,S.stencilFuncMask),o.setOp(S.stencilFail,S.stencilZFail,S.stencilZPass)),fi(S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits),S.alphaToCoverage===!0?St(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(S){U!==S&&(S?i.frontFace(i.CW):i.frontFace(i.CCW),U=S)}function We(S){S!==zh?(St(i.CULL_FACE),S!==G&&(S===Jl?i.cullFace(i.BACK):S===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),G=S}function Be(S){S!==k&&(N&&i.lineWidth(S),k=S)}function fi(S,z,W){S?(St(i.POLYGON_OFFSET_FILL),(P!==z||K!==W)&&(P=z,K=W,a.getReversed()&&(z=-z,W=-W),i.polygonOffset(z,W))):Vt(i.POLYGON_OFFSET_FILL)}function di(S){S?St(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Pt(S){S===void 0&&(S=i.TEXTURE0+nt-1),rt!==S&&(i.activeTexture(S),rt=S)}function q(S,z,W){W===void 0&&(rt===null?W=i.TEXTURE0+nt-1:W=rt);let st=ut[W];st===void 0&&(st={type:void 0,texture:void 0},ut[W]=st),(st.type!==S||st.texture!==z)&&(rt!==W&&(i.activeTexture(W),rt=W),i.bindTexture(S,z||zt[S]),st.type=S,st.texture=z)}function ri(){let S=ut[rt];S!==void 0&&S.type!==void 0&&(i.bindTexture(S.type,null),S.type=void 0,S.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(S){$t("WebGLState:",S)}}function Ie(){try{i.compressedTexImage3D(...arguments)}catch(S){$t("WebGLState:",S)}}function yt(){try{i.texSubImage2D(...arguments)}catch(S){$t("WebGLState:",S)}}function Qe(){try{i.texSubImage3D(...arguments)}catch(S){$t("WebGLState:",S)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(S){$t("WebGLState:",S)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(S){$t("WebGLState:",S)}}function L(){try{i.texStorage2D(...arguments)}catch(S){$t("WebGLState:",S)}}function w(){try{i.texStorage3D(...arguments)}catch(S){$t("WebGLState:",S)}}function tt(){try{i.texImage2D(...arguments)}catch(S){$t("WebGLState:",S)}}function gt(){try{i.texImage3D(...arguments)}catch(S){$t("WebGLState:",S)}}function ht(S){return h[S]!==void 0?h[S]:i.getParameter(S)}function xt(S,z){h[S]!==z&&(i.pixelStorei(S,z),h[S]=z)}function Bt(S){H.equals(S)===!1&&(i.scissor(S.x,S.y,S.z,S.w),H.copy(S))}function ct(S){Et.equals(S)===!1&&(i.viewport(S.x,S.y,S.z,S.w),Et.copy(S))}function At(S,z){let W=l.get(z);W===void 0&&(W=new WeakMap,l.set(z,W));let st=W.get(S);st===void 0&&(st=i.getUniformBlockIndex(z,S.name),i.uniformBlockBinding(z,st,st),W.set(S,st))}function mt(S,z,W){let Y=l.get(z).get(S);c[Y]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,W),c[Y]=W)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),A={},h={},rt=null,ut={},u={},c={},f=new WeakMap,d=[],m=null,p=!1,g=null,I=null,x=null,y=null,M=null,B=null,C=null,v=new Tt(0,0,0),T=0,R=!1,U=null,G=null,k=null,P=null,K=null,H.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Vt,bindFramebuffer:fe,getBoundFramebuffer:Gt,drawBuffers:Ae,useProgram:xe,setBlending:Wt,setMaterial:$e,setFlipSided:ye,setCullFace:We,setLineWidth:Be,setPolygonOffset:fi,setScissorTest:di,activeTexture:Pt,bindTexture:q,unbindTexture:ri,compressedTexImage2D:ce,compressedTexImage3D:Ie,texImage2D:tt,texImage3D:gt,pixelStorei:xt,getParameter:ht,updateUBOMapping:At,uniformBlockBinding:mt,texStorage2D:L,texStorage3D:w,texSubImage2D:yt,texSubImage3D:Qe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:Xt,scissor:Bt,viewport:ct,reset:Ut}}function u1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,A=new WeakMap,h=new Set,u,f=new WeakMap,d=new Set,m=new FinalizationRegistry(L=>d.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return p?new OffscreenCanvas(L,w):xa("canvas")}function I(L,w,tt){let gt=1,ht=Xt(L);if((ht.width>tt||ht.height>tt)&&(gt=tt/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xt=Math.floor(gt*ht.width),Bt=Math.floor(gt*ht.height);u===void 0&&(u=g(xt,Bt));let ct=w?g(xt,Bt):u;return ct.width=xt,ct.height=Bt,ct.getContext("2d").drawImage(L,0,0,xt,Bt),te("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+xt+"x"+Bt+")."),ct}else return"data"in L&&te("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),L;return L}function x(L){return L.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(L,w,tt,gt,ht,xt=!1){if(L!==null){if(i[L]!==void 0)return i[L];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Bt;gt&&(Bt=t.get("EXT_texture_norm16"),Bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=w;if(w===i.RED&&(tt===i.FLOAT&&(ct=i.R32F),tt===i.HALF_FLOAT&&(ct=i.R16F),tt===i.UNSIGNED_BYTE&&(ct=i.R8),tt===i.UNSIGNED_SHORT&&Bt&&(ct=Bt.R16_EXT),tt===i.SHORT&&Bt&&(ct=Bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.R8UI),tt===i.UNSIGNED_SHORT&&(ct=i.R16UI),tt===i.UNSIGNED_INT&&(ct=i.R32UI),tt===i.BYTE&&(ct=i.R8I),tt===i.SHORT&&(ct=i.R16I),tt===i.INT&&(ct=i.R32I)),w===i.RG&&(tt===i.FLOAT&&(ct=i.RG32F),tt===i.HALF_FLOAT&&(ct=i.RG16F),tt===i.UNSIGNED_BYTE&&(ct=i.RG8),tt===i.UNSIGNED_SHORT&&Bt&&(ct=Bt.RG16_EXT),tt===i.SHORT&&Bt&&(ct=Bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RG16UI),tt===i.UNSIGNED_INT&&(ct=i.RG32UI),tt===i.BYTE&&(ct=i.RG8I),tt===i.SHORT&&(ct=i.RG16I),tt===i.INT&&(ct=i.RG32I)),w===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),tt===i.UNSIGNED_INT&&(ct=i.RGB32UI),tt===i.BYTE&&(ct=i.RGB8I),tt===i.SHORT&&(ct=i.RGB16I),tt===i.INT&&(ct=i.RGB32I)),w===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ct=i.RGBA32UI),tt===i.BYTE&&(ct=i.RGBA8I),tt===i.SHORT&&(ct=i.RGBA16I),tt===i.INT&&(ct=i.RGBA32I)),w===i.RGB&&(tt===i.UNSIGNED_SHORT&&Bt&&(ct=Bt.RGB16_EXT),tt===i.SHORT&&Bt&&(ct=Bt.RGB16_SNORM_EXT),tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),w===i.RGBA){let At=xt?Tr:ue.getTransfer(ht);tt===i.FLOAT&&(ct=i.RGBA32F),tt===i.HALF_FLOAT&&(ct=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ct=At===Se?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT&&Bt&&(ct=Bt.RGBA16_EXT),tt===i.SHORT&&Bt&&(ct=Bt.RGBA16_SNORM_EXT),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function C(L,w){let tt;return L?w===null||w===En||w===Xs?tt=i.DEPTH24_STENCIL8:w===li?tt=i.DEPTH32F_STENCIL8:w===jn&&(tt=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===En||w===Xs?tt=i.DEPTH_COMPONENT24:w===li?tt=i.DEPTH_COMPONENT32F:w===jn&&(tt=i.DEPTH_COMPONENT16),tt}function v(L,w){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ue&&L.minFilter!==Re?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){let w=new WeakRef(L);n.get(L).__ref=w,d.add(w),m.register(L,w,w)}function R(L){let w=n.get(L).__ref;w!==void 0&&(d.delete(w),m.unregister(w))}function U(L){k(L.target)}function G(L){P(L.target)}function k(L){L.removeEventListener("dispose",U),R(L),nt(L),L.isVideoTexture&&A.delete(L),L.isHTMLTexture&&h.delete(L)}function P(L){L.removeEventListener("dispose",G),R(L),$(L)}function K(){for(let L of d){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):k(w))}d.clear(),h.clear()}function nt(L){let w=n.get(L);if(w.__webglInit===void 0)return;let tt=L.source,gt=f.get(tt);if(gt){let ht=gt[w.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&N(L),Object.keys(gt).length===0&&f.delete(tt)}n.remove(L)}function N(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let tt=L.source,gt=f.get(tt);delete gt[w.__cacheKey],a.memory.textures--}function $(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let tt=L.depthTexture;if(tt&&tt.renderTarget===L&&k(tt),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let xt=0;xt<w.__webglFramebuffer[ht].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[ht][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)i.deleteFramebuffer(w.__webglFramebuffer[ht]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let gt=L.textures;for(let ht=0,xt=gt.length;ht<xt;ht++){let Bt=n.get(gt[ht]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(gt[ht])}n.remove(L)}let j=0;function rt(){j=0}function ut(){return j}function dt(L){j=L}function Ft(){let L=j;return L>=s.maxTextures&&te("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,L}function H(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Et(L,w){let tt=n.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){let gt=L.image;if(gt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(tt,L,w);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+w)}function Qt(L,w){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){Wt(tt,L,w);return}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+w)}function zt(L,w){let tt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){Wt(tt,L,w);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+w)}function St(L,w){let tt=n.get(L);if(L.version>0&&tt.__version!==L.version){$e(tt,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+w)}let Vt={[Xi]:i.REPEAT,[gn]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},fe={[Ue]:i.NEAREST,[zr]:i.NEAREST_MIPMAP_NEAREST,[aA]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[cu]:i.LINEAR_MIPMAP_NEAREST,[Xe]:i.LINEAR_MIPMAP_LINEAR},Gt={[uu]:i.NEVER,[uA]:i.ALWAYS,[fu]:i.LESS,[AA]:i.LEQUAL,[du]:i.EQUAL,[hA]:i.GEQUAL,[pu]:i.GREATER,[gu]:i.NOTEQUAL};function Ae(L,w){let tt=w.magFilter,gt=w.minFilter;if(w.type===li&&w.format!==wn&&w.format!==Ln&&t.has("OES_texture_float_linear")===!1&&((tt!==Ue||gt!==Ue&&gt!==zr)&&bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=Ue,gt=gt!==Ue&&gt!==Re&&w.mipmaps.length>0?zr:Ue),i.texParameteri(L,i.TEXTURE_WRAP_S,Vt[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Vt[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Vt[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,fe[tt]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,fe[gt]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ue||w.minFilter!==aA&&w.minFilter!==Xe||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function xe(L,w){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",U),T(w));let gt=w.source,ht=f.get(gt);ht===void 0&&(ht={},f.set(gt,ht));let xt=H(w);if(xt!==L.__cacheKey){ht[xt]===void 0&&(ht[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,tt=!0),ht[xt].usedTimes++;let Bt=ht[L.__cacheKey];Bt!==void 0&&(ht[L.__cacheKey].usedTimes--,Bt.usedTimes===0&&N(w)),L.__cacheKey=xt,L.__webglTexture=ht[xt].texture}return tt}function Yt(L,w,tt){return Math.floor(Math.floor(L/tt)/w)}function de(L,w,tt,gt){let xt=L.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,tt,gt,w.data);else{xt.sort((Ut,S)=>Ut.start-S.start);let Bt=0;for(let Ut=1;Ut<xt.length;Ut++){let S=xt[Bt],z=xt[Ut],W=S.start+S.count,st=Yt(z.start,w.width,4),Y=Yt(S.start,w.width,4);z.start<=W+1&&st===Y&&Yt(z.start+z.count-1,w.width,4)===st?S.count=Math.max(S.count,z.start+z.count-S.start):(++Bt,xt[Bt]=z)}xt.length=Bt+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),At=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,S=xt.length;Ut<S;Ut++){let z=xt[Ut],W=Math.floor(z.start/4),st=Math.ceil(z.count/4),Y=W%w.width,at=Math.floor(W/w.width),pt=st,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,at),e.texSubImage2D(i.TEXTURE_2D,0,Y,at,pt,ot,tt,gt,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,At),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Wt(L,w,tt){let gt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(gt=i.TEXTURE_3D);let ht=xe(L,w),xt=w.source;e.bindTexture(gt,L.__webglTexture,i.TEXTURE0+tt);let Bt=n.get(xt);if(xt.version!==Bt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+tt),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=ue.getPrimaries(ue.workingColorSpace),Lt=w.colorSpace===Ci?null:ue.getPrimaries(w.colorSpace),Z=w.colorSpace===Ci||ot===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let At=I(w.image,!1,s.maxTextureSize);At=Jt(w,At);let mt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),S=B(w.internalFormat,mt,Ut,w.normalized,w.colorSpace,w.isVideoTexture);Ae(gt,w);let z,W=w.mipmaps,st=w.isVideoTexture!==!0,Y=Bt.__version===void 0||ht===!0,at=xt.dataReady,pt=v(w,At);if(w.isDepthTexture)S=C(w.format===Ln,w.type),Y&&(st?e.texStorage2D(i.TEXTURE_2D,1,S,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,S,At.width,At.height,0,mt,Ut,null));else if(w.isDataTexture)if(W.length>0){st&&Y&&e.texStorage2D(i.TEXTURE_2D,pt,S,W[0].width,W[0].height);for(let ot=0,Lt=W.length;ot<Lt;ot++)z=W[ot],st?at&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,z.width,z.height,mt,Ut,z.data):e.texImage2D(i.TEXTURE_2D,ot,S,z.width,z.height,0,mt,Ut,z.data);w.generateMipmaps=!1}else st?(Y&&e.texStorage2D(i.TEXTURE_2D,pt,S,At.width,At.height),at&&de(w,At,mt,Ut)):e.texImage2D(i.TEXTURE_2D,0,S,At.width,At.height,0,mt,Ut,At.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,S,W[0].width,W[0].height,At.depth);for(let ot=0,Lt=W.length;ot<Lt;ot++)if(z=W[ot],w.format!==Pe)if(mt!==null)if(st){if(at)if(w.layerUpdates.size>0){let Z=CA(z.width,z.height,w.format,w.type);for(let _t of w.layerUpdates){let Rt=z.data.subarray(_t*Z/z.data.BYTES_PER_ELEMENT,(_t+1)*Z/z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,_t,z.width,z.height,1,mt,Rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,z.width,z.height,At.depth,mt,z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,S,z.width,z.height,At.depth,0,z.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,z.width,z.height,At.depth,mt,Ut,z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,S,z.width,z.height,At.depth,0,mt,Ut,z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&Y&&e.texStorage2D(i.TEXTURE_2D,pt,S,W[0].width,W[0].height);for(let ot=0,Lt=W.length;ot<Lt;ot++)z=W[ot],w.format!==Pe?mt!==null?st?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,z.width,z.height,mt,z.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,S,z.width,z.height,0,z.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?at&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,z.width,z.height,mt,Ut,z.data):e.texImage2D(i.TEXTURE_2D,ot,S,z.width,z.height,0,mt,Ut,z.data)}else if(w.isDataArrayTexture)if(st){if(Y&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,S,At.width,At.height,At.depth),at)if(w.layerUpdates.size>0){let ot=CA(At.width,At.height,w.format,w.type);for(let Lt of w.layerUpdates){let Z=At.data.subarray(Lt*ot/At.data.BYTES_PER_ELEMENT,(Lt+1)*ot/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,At.width,At.height,1,mt,Ut,Z)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,mt,Ut,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,S,At.width,At.height,At.depth,0,mt,Ut,At.data);else if(w.isData3DTexture)st?(Y&&e.texStorage3D(i.TEXTURE_3D,pt,S,At.width,At.height,At.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,mt,Ut,At.data)):e.texImage3D(i.TEXTURE_3D,0,S,At.width,At.height,At.depth,0,mt,Ut,At.data);else if(w.isFramebufferTexture){if(Y)if(st)e.texStorage2D(i.TEXTURE_2D,pt,S,At.width,At.height);else{let ot=At.width,Lt=At.height;for(let Z=0;Z<pt;Z++)e.texImage2D(i.TEXTURE_2D,Z,S,ot,Lt,0,mt,Ut,null),ot>>=1,Lt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),At.hasAttribute("drawable")||At.setAttribute("drawable",""),At.parentNode!==ot){ot.appendChild(At),h.add(w),ot.onpaint=Rt=>{let ee=Rt.changedElements;for(let Ne of h)ee.includes(Ne.image)&&(Ne.needsUpdate=!0)},ot.requestPaint();return}let Lt;try{Lt=ot.getElementImageDefaultSize(At)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;ot.requestPaint();return}let Z=Math.ceil(Lt.width),_t=Math.ceil(Lt.height);if(Z===0||_t===0)return;(Y||L.__width!==Z||L.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Z,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Z,L.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,At,{width:Z,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(W.length>0){if(st&&Y){let ot=Xt(W[0]);e.texStorage2D(i.TEXTURE_2D,pt,S,ot.width,ot.height)}for(let ot=0,Lt=W.length;ot<Lt;ot++)z=W[ot],st?at&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,mt,Ut,z):e.texImage2D(i.TEXTURE_2D,ot,S,mt,Ut,z);w.generateMipmaps=!1}else if(st){if(Y){let ot=Xt(At);e.texStorage2D(i.TEXTURE_2D,pt,S,ot.width,ot.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ut,At)}else e.texImage2D(i.TEXTURE_2D,0,S,mt,Ut,At);x(w)&&w.mipmapsAutoUpdate===!0&&y(gt),Bt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function $e(L,w,tt){if(w.image.length!==6)return;let gt=xe(L,w),ht=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+tt);let xt=n.get(ht);if(ht.version!==xt.__version||gt===!0){e.activeTexture(i.TEXTURE0+tt);let Bt=ue.getPrimaries(ue.workingColorSpace),ct=w.colorSpace===Ci?null:ue.getPrimaries(w.colorSpace),At=w.colorSpace===Ci||Bt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,S=[];for(let _t=0;_t<6;_t++)!mt&&!Ut?S[_t]=I(w.image[_t],!0,s.maxCubemapSize):S[_t]=Ut?w.image[_t].image:w.image[_t],S[_t]=Jt(w,S[_t]);let z=S[0],W=r.convert(w.format,w.colorSpace),st=r.convert(w.type),Y=B(w.internalFormat,W,st,w.normalized,w.colorSpace),at=w.isVideoTexture!==!0,pt=xt.__version===void 0||gt===!0,ot=ht.dataReady,Lt=v(w,z);Ae(i.TEXTURE_CUBE_MAP,w);let Z;if(w.isDepthTexture){if(Y=C(w.format===Ln,w.type),pt)if(at)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Y,z.width,z.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Y,z.width,z.height,0,W,st,null)}else if(mt){at&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Y,z.width,z.height);for(let _t=0;_t<6;_t++){Z=S[_t].mipmaps;for(let Rt=0;Rt<Z.length;Rt++){let ee=Z[Rt];w.format!==Pe?W!==null?at?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,0,0,ee.width,ee.height,W,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,Y,ee.width,ee.height,0,ee.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,0,0,ee.width,ee.height,W,st,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt,Y,ee.width,ee.height,0,W,st,ee.data)}}}else{if(Z=w.mipmaps,at&&pt){Z.length>0&&Lt++;let _t=Xt(S[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Y,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Ut){at?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,S[_t].width,S[_t].height,W,st,S[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Y,S[_t].width,S[_t].height,0,W,st,S[_t].data);for(let Rt=0;Rt<Z.length;Rt++){let Ne=Z[Rt].image[_t].image;at?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,0,0,Ne.width,Ne.height,W,st,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,Y,Ne.width,Ne.height,0,W,st,Ne.data)}}else{at?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,W,st,S[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Y,W,st,S[_t]);for(let Rt=0;Rt<Z.length;Rt++){let ee=Z[Rt];at?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,0,0,W,st,ee.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Rt+1,Y,W,st,ee.image[_t])}}}x(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xt.__version=ht.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ye(L,w,tt,gt,ht,xt){let Bt=r.convert(tt.format,tt.colorSpace),ct=r.convert(tt.type),At=B(tt.internalFormat,Bt,ct,tt.normalized,tt.colorSpace),mt=n.get(w),Ut=n.get(tt);if(Ut.__renderTarget=w,!mt.__hasExternalTextures){let S=Math.max(1,w.width>>xt),z=Math.max(1,w.height>>xt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,xt,At,S,z,w.depth,0,Bt,ct,null):e.texImage2D(ht,xt,At,S,z,0,Bt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ht,Ut.__webglTexture,0,Ie(w)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ht,Ut.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(L,w,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let gt=w.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,xt=C(w.stencilBuffer,ht),Bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),xt,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,L)}else{let gt=w.textures;for(let ht=0;ht<gt.length;ht++){let xt=gt[ht],Bt=r.convert(xt.format,xt.colorSpace),ct=r.convert(xt.type),At=B(xt.internalFormat,Bt,ct,xt.normalized,xt.colorSpace);yt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(w),At,w.width,w.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(w),At,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,At,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(L,w,tt){let gt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(w.depthTexture);ht.__renderTarget=w;let xt=gt?w.depthTexture.image[0]:w.depthTexture.image;(!ht.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),gt?St(w.depthTexture,0):Et(w.depthTexture,0);let Bt=ht.__webglTexture,ct=Ie(w),At=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+tt:i.TEXTURE_2D,mt=w.depthTexture.format===Ln?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===wn)yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,At,Bt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,mt,At,Bt,0);else if(w.depthTexture.format===Ln)yt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,At,Bt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,mt,At,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(L){let w=n.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let gt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),gt){let ht=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),w.__depthDisposeCallback=ht}w.__boundDepthTexture=gt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(tt)for(let gt=0;gt<6;gt++)Be(w.__webglFramebuffer[gt],L,gt);else L.texture.mipmaps.length>0?Be(w.__webglFramebuffer[0],L,0):Be(w.__webglFramebuffer,L,0);else if(tt){w.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[gt]),w.__webglDepthbuffer[gt]===void 0)w.__webglDepthbuffer[gt]=i.createRenderbuffer(),We(w.__webglDepthbuffer[gt],L,!1);else{let ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,xt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),We(w.__webglDepthbuffer,L,!1);else{let ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function di(L,w,tt){let gt=n.get(L);w!==void 0&&ye(gt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&fi(L)}function Pt(L){let w=L.texture,tt=n.get(L),gt=n.get(w);L.addEventListener("dispose",G),T(L);let ht=L.textures,xt=L.isWebGLCubeRenderTarget===!0,Bt=ht.length>1;if(Bt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=w.version,a.memory.textures++),xt){tt.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps.length>0){tt.__webglFramebuffer[ct]=[];for(let At=0;At<w.mipmaps.length;At++)tt.__webglFramebuffer[ct][At]=i.createFramebuffer()}else tt.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(w.mipmaps.length>0){tt.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)tt.__webglFramebuffer[ct]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let ct=0,At=ht.length;ct<At;ct++){let mt=n.get(ht[ct]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&yt(L)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let ct=0;ct<ht.length;ct++){let At=ht[ct];tt.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[ct]);let mt=r.convert(At.format,At.colorSpace),Ut=r.convert(At.type),S=B(At.internalFormat,mt,Ut,At.normalized,At.colorSpace,L.isXRRenderTarget===!0),z=Ie(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,z,S,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,tt.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),We(tt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)ye(tt.__webglFramebuffer[ct][At],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,At);else ye(tt.__webglFramebuffer[ct],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);x(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let ct=0,At=ht.length;ct<At;ct++){let mt=ht[ct],Ut=n.get(mt),S=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(S=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(S,Ut.__webglTexture),Ae(S,mt),ye(tt.__webglFramebuffer,L,mt,i.COLOR_ATTACHMENT0+ct,S,0),x(mt)&&y(S)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,gt.__webglTexture),Ae(ct,w),w.mipmaps.length>0)for(let At=0;At<w.mipmaps.length;At++)ye(tt.__webglFramebuffer[At],L,w,i.COLOR_ATTACHMENT0,ct,At);else ye(tt.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,ct,0);x(w)?y(ct):w.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&fi(L)}function q(L){let w=L.textures;for(let tt=0,gt=w.length;tt<gt;tt++){let ht=w[tt];if(x(ht)&&ht.mipmapsAutoUpdate===!0){let xt=M(L),Bt=n.get(ht).__webglTexture;e.bindTexture(xt,Bt),y(xt),e.unbindTexture()}}}let ri=[];function ce(L){if(L.samples>0){if(yt(L)===!1){let w=L.textures,tt=L.width,gt=L.height,ht=i.COLOR_BUFFER_BIT,xt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(L),ct=w.length>1;if(ct)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[mt]);let Ut=n.get(w[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,tt,gt,0,0,tt,gt,ht,i.NEAREST),c===!0&&(ri.length=0,ri.push(i.COLOR_ATTACHMENT0+mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ri.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ri))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[mt]);let Ut=n.get(w[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ie(L){return Math.min(s.maxSamples,L.samples)}function yt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Qe(L){let w=a.render.frame;A.get(L)!==w&&(A.set(L,w),L.update())}function Jt(L,w){let tt=L.colorSpace,gt=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==Gs&&tt!==Ci&&(ue.getTransfer(tt)===Se?(gt!==Pe||ht!==ie)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",tt)),w}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ft,this.resetTextureUnits=rt,this.getTextureUnits=ut,this.setTextureUnits=dt,this.setTexture2D=Et,this.setTexture2DArray=Qt,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=di,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=yt,this.dispose=K}function f1(i,t){function e(n,s=Ci){let r,a=ue.getTransfer(s);if(n===ie)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hr)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vr)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oA)return i.BYTE;if(n===cA)return i.SHORT;if(n===jn)return i.UNSIGNED_SHORT;if(n===gc)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===je)return i.HALF_FLOAT;if(n===lA)return i.ALPHA;if(n===Zs)return i.RGB;if(n===Pe)return i.RGBA;if(n===wn)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===cn)return i.RED;if(n===Cc)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===vs||n===$n||n===za||n===ts)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$n)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$n)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ts)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===xc||n===Ss||n===js)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ss)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===js)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===$s||n===tr||n===Wr||n===qr||n===er||n===Jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yr||n===$s)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tr)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wr)return r.COMPRESSED_R11_EAC;if(n===qr)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Jr)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===es||n===yc||n===Bc||n===Mc||n===bs||n===vc||n===Sc||n===bc||n===wc||n===Tc||n===Rc||n===Dc||n===Qc||n===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===es)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bs)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fc)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ws||n===Lc||n===Xr)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ws)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xr)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zr||n===jr||n===ir||n===$r)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$r)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`,wA=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zi({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},TA=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,A=null,h=null,u=null,f=null,d=null,m=typeof XRWebGLBinding<"u",p=new wA,g={},I=e.getContextAttributes(),x=null,y=null,M=[],B=[],C=new se,v=null,T=null,R=new gi;R.viewport=new be;let U=new gi;U.viewport=new be;let G=[R,U],k=new dc,P=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let Et=M[H];return Et===void 0&&(Et=new Lr,M[H]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(H){let Et=M[H];return Et===void 0&&(Et=new Lr,M[H]=Et),Et.getGripSpace()},this.getHand=function(H){let Et=M[H];return Et===void 0&&(Et=new Lr,M[H]=Et),Et.getHandSpace()};function nt(H){let Et=B.indexOf(H.inputSource);if(Et===-1)return;let Qt=M[Et];Qt!==void 0&&(Qt.update(H.inputSource,H.frame,l||a),Qt.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",$);for(let H=0;H<M.length;H++){let Et=B[H];Et!==null&&(B[H]=null,M[H].disconnect(Et))}P=null,K=null,p.reset();for(let H in g)delete g[H];if(t.setRenderTarget(x),f=null,u=null,h=null,s=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(C.width,C.height,!1),T!==null){let H=T.camera;H.fov=T.fov,H.zoom=T.zoom,H.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",N),s.addEventListener("inputsourceschange",$),I.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(C),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qt=null,zt=null,St=null;I.depth&&(St=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Qt=I.stencil?Ln:wn,zt=I.stencil?Xs:En);let Vt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Zi(u.textureWidth,u.textureHeight,{format:Pe,type:ie,depthTexture:new Jn(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Qt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Qt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Qt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Zi(f.framebufferWidth,f.framebufferHeight,{format:Pe,type:ie,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(H){for(let Et=0;Et<H.removed.length;Et++){let Qt=H.removed[Et],zt=B.indexOf(Qt);zt>=0&&(B[zt]=null,M[zt].disconnect(Qt))}for(let Et=0;Et<H.added.length;Et++){let Qt=H.added[Et],zt=B.indexOf(Qt);if(zt===-1){for(let Vt=0;Vt<M.length;Vt++)if(Vt>=B.length){B.push(Qt),zt=Vt;break}else if(B[Vt]===null){B[Vt]=Qt,zt=Vt;break}if(zt===-1)break}let St=M[zt];St&&St.connect(Qt)}}function j(H,Et){Et===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(Et.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let Et=H.near,Qt=H.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(Qt=p.depthFar)),k.near=U.near=R.near=Et,k.far=U.far=R.far=Qt,(P!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,K=k.far),k.layers.mask=H.layers.mask|6,R.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let zt=H.parent,St=k.cameras;j(k,zt);for(let Vt=0;Vt<St.length;Vt++)j(St[Vt],zt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),T===null&&H.isPerspectiveCamera&&(T={camera:H,fov:H.fov,zoom:H.zoom}),rt(H,k,zt)};function rt(H,Et,Qt){Qt===null?H.matrix.copy(Et.matrixWorld):(H.matrix.copy(Qt.matrixWorld),H.matrix.invert(),H.matrix.multiply(Et.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(Et.projectionMatrix),H.projectionMatrixInverse.copy(Et.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Xo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(H){c=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(H){return g[H]};let ut=null;function dt(H,Et){if(A=Et.getViewerPose(l||a),d=Et,A!==null){let Qt=A.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let zt=!1;Qt.length!==k.cameras.length&&(k.cameras.length=0,zt=!0);for(let Gt=0;Gt<Qt.length;Gt++){let Ae=Qt[Gt],xe=null;if(f!==null)xe=f.getViewport(Ae);else{let de=h.getViewSubImage(u,Ae);xe=de.viewport,Gt===0&&(t.setRenderTargetTextures(y,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(y))}let Yt=G[Gt];Yt===void 0&&(Yt=new gi,Yt.layers.enable(Gt),Yt.viewport=new be,G[Gt]=Yt),Yt.matrix.fromArray(Ae.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ae.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(xe.x,xe.y,xe.width,xe.height),Gt===0&&(k.matrix.copy(Yt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),zt===!0&&k.cameras.push(Yt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let Gt=h.getDepthInformation(Qt[0]);Gt&&Gt.isValid&&Gt.texture&&p.init(Gt,s.renderState)}if(St&&St.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let Gt=0;Gt<Qt.length;Gt++){let Ae=Qt[Gt].camera;if(Ae){let xe=g[Ae];xe||(xe=new Ta,g[Ae]=xe);let Yt=h.getCameraImage(Ae);xe.sourceTexture=Yt}}}}for(let Qt=0;Qt<M.length;Qt++){let zt=B[Qt],St=M[Qt];zt!==null&&St!==void 0&&St.update(zt,Et,l||a)}ut&&ut(H,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),d=null}let Ft=new Wu;Ft.setAnimationLoop(dt),this.setAnimationLoop=function(H){ut=H},this.dispose=function(){}}},g1=new le,sf=new Zt;sf.set(-1,0,0,0,1,0,0,0,1);function m1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,gA(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,I,x,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),A(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,I,x):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Fi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Fi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let I=t.get(g),x=I.envMap,y=I.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(g1.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,I,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*I,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,I){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=I.texture,p.transmissionSamplerSize.value.set(I.width,I.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){let I=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(I.matrixWorld),p.nearDistance.value=I.shadow.camera.near,p.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I1(i,t,e,n){let s={},r={};function a(I,x){let y=x.program;n.uniformBlockBinding(I,y,s[I.id])}function o(I,x){let y=s[I.id];y===void 0&&(d(I),y=c(I),s[I.id]=y,I.addEventListener("dispose",p));let M=x.program;n.updateUBOMapping(I,M);let B=t.render.frame;r[I.id]!==B&&(l(I),r[I.id]=B)}function c(I){let x=i.createBuffer(),y=I.__size,M=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function l(I){let x=s[I.id],y=I.uniforms,M=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let B=0,C=y.length;B<C;B++){let v=y[B];if(Array.isArray(v))for(let T=0,R=v.length;T<R;T++)A(v[T],B,T,M);else A(v,B,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(I,x,y,M){if(u(I,x,y,M)===!0){let B=I.__offset,C=I.value;if(Array.isArray(C)){let v=0;for(let T=0;T<C.length;T++){let R=C[T],U=m(R,!0);h(R,I.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(C,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}function h(I,x,y){typeof I=="number"||typeof I=="boolean"?x[y]=I:I.isMatrix3?(x[y]=I.elements[0],x[y+1]=I.elements[1],x[y+2]=I.elements[2],x[y+3]=0,x[y+4]=I.elements[3],x[y+5]=I.elements[4],x[y+6]=I.elements[5],x[y+7]=0,x[y+8]=I.elements[6],x[y+9]=I.elements[7],x[y+10]=I.elements[8],x[y+11]=0):ArrayBuffer.isView(I)?x.set(I.subarray(0,x.length-y),y):I.toArray(x,y)}function u(I,x,y,M){let B=I.value,C=x+"_"+y;if(Array.isArray(B)){M[C]===void 0&&(M[C]=[]);let v=M[C],T=!1;for(let R=0;R<B.length;R++)f(B[R],v,R)===!0&&(T=!0);return T}return f(B,M,C)}function f(I,x,y){if(x[y]===void 0)return typeof I=="number"||typeof I=="boolean"?x[y]=I:ArrayBuffer.isView(I)?x[y]=I.slice():x[y]=I.clone(),!0;{let M=x[y];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return x[y]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(M.equals(I)===!1)return M.copy(I),!0}}return!1}function d(I){let x=I.uniforms,y=0,M=16;for(let C=0,v=x.length;C<v;C++){let T=Array.isArray(x[C])?x[C]:[x[C]];for(let R=0,U=T.length;R<U;R++){let G=T[R],k=Array.isArray(G.value)?G.value:[G.value],P=Array.isArray(x[C])||Array.isArray(G.value),K=y;for(let N=0,$=k.length;N<$;N++){let j=k[N],rt=m(j,P),ut=y%M,dt=ut%rt.boundary,Ft=ut+dt;y+=dt,Ft!==0&&M-Ft<rt.storage&&(y+=M-Ft),N===0&&(K=y),y+=rt.storage}let nt=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new nt((y-K)/Float32Array.BYTES_PER_ELEMENT),G.__offset=K}}let B=y%M;return B>0&&(y+=M-B),I.__size=y,I.__cache={},this}function m(I,x){let y={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(y.boundary=4,y.storage=4):I.isVector2?(y.boundary=8,y.storage=8):I.isVector3||I.isColor?(y.boundary=16,y.storage=12):I.isVector4?(y.boundary=16,y.storage=16):I.isMatrix3?(y.boundary=16,y.storage=48):I.isMatrix4?(y.boundary=16,y.storage=64):I.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(y.boundary=16,y.storage=I.byteLength):te("WebGLRenderer: Unsupported uniform value type.",I),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(I){let x=I.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function g(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:a,update:o,dispose:g}}var C1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function _1(){return Nn===null&&(Nn=new Cn(C1,16,16,Hi,je),Nn.name="DFG_LUT",Nn.minFilter=Re,Nn.magFilter=Re,Nn.wrapS=gn,Nn.wrapT=gn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var zc=class{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ie}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=f,p=new Set([Ec,_c,Cc]),g=new Set([ie,En,jn,Xs,mc,Ic]),I=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,B=null,C=[],v=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,k=null,P=null,K=null;this._outputColorSpace=Ve;let nt=0,N=0,$=null,j=-1,rt=null,ut=new be,dt=new be,Ft=null,H=new Tt(0),Et=0,Qt=e.width,zt=e.height,St=1,Vt=null,fe=null,Gt=new be(0,0,Qt,zt),Ae=new be(0,0,Qt,zt),xe=!1,Yt=new gs,de=new ec,Wt=!1,$e=!1,ye=new le,We=new X,Be=new be,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},di=!1;function Pt(){return $===null?St:1}let q=n;function ri(E,b){return e.getContext(E,b)}let ce,Ie,yt,Qe,Jt,Xt,L,w,tt,gt,ht,xt,Bt,ct,At,mt,Ut,S,z,W,st,Y,at;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",_t,!1),q===null){let b="webgl2";if(q=ri(b,E),q===null)throw ri(b)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pt()}catch(E){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),$t("WebGLRenderer: "+E.message),E}function pt(){ce=new Rm(q),ce.init(),st=new f1(q,ce),Ie=new _m(q,ce,t,st),yt=new h1(q,ce),Ie.reversedDepthBuffer&&u&&yt.buffers.depth.setReversed(!0),k=q.createFramebuffer(),P=q.createFramebuffer(),K=q.createFramebuffer(),Qe=new Fm(q),Jt=new ZI,Xt=new u1(q,ce,yt,Jt,Ie,st,Qe),L=new Tm(R),w=new Qp(q),Y=new Im(q,w),tt=new Dm(q,w,Qe,Y),gt=new Nm(q,tt,w,Y,Qe),S=new Lm(q,Ie,Xt),At=new Em(Jt),ht=new XI(R,L,ce,Ie,Y,At),xt=new m1(R,Jt),Bt=new $I,ct=new r1(ce),Ut=new mm(R,L,yt,gt,d,c),mt=new A1(R,gt,Ie),at=new I1(q,Qe,Ie,yt),z=new Cm(q,ce,Qe),W=new Qm(q,ce,Qe),Qe.programs=ht.programs,R.capabilities=Ie,R.extensions=ce,R.properties=Jt,R.renderLists=Bt,R.shadowMap=mt,R.state=yt,R.info=Qe}m!==ie&&(T=new Pm(m,e.width,e.height,o,s,r));let ot=new TA(R,q);this.xr=ot,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=ce.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ce.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(Qt,zt,!1))},this.getSize=function(E){return E.set(Qt,zt)},this.setSize=function(E,b,D=!0){if(ot.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=E,zt=b,e.width=Math.floor(E*St),e.height=Math.floor(b*St),D===!0&&(e.style.width=E+"px",e.style.height=b+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.getDrawingBufferSize=function(E){return E.set(Qt*St,zt*St).floor()},this.setDrawingBufferSize=function(E,b,D){Qt=E,zt=b,St=D,e.width=Math.floor(E*D),e.height=Math.floor(b*D),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,b)},this.setEffects=function(E){if(m===ie){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let b=0;b<E.length;b++)if(E[b].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ut)},this.getViewport=function(E){return E.copy(Gt)},this.setViewport=function(E,b,D,Q){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,b,D,Q),yt.viewport(ut.copy(Gt).multiplyScalar(Pt()).round())},this.getScissor=function(E){return E.copy(Ae)},this.setScissor=function(E,b,D,Q){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,b,D,Q),yt.scissor(dt.copy(Ae).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(E){yt.setScissorTest(xe=E)},this.setOpaqueSort=function(E){Vt=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,b=!0,D=!0){let Q=0;if(E){let F=!1;if($!==null){let J=$.texture.format;F=p.has(J)}if(F){let J=$.texture.type,et=g.has(J),it=Ut.getClearColor(),lt=Ut.getClearAlpha(),vt=it.r,Dt=it.g,Ct=it.b;et?(I[0]=vt,I[1]=Dt,I[2]=Ct,I[3]=lt,q.clearBufferuiv(q.COLOR,0,I)):(x[0]=vt,x[1]=Dt,x[2]=Ct,x[3]=lt,q.clearBufferiv(q.COLOR,0,x))}else Q|=q.COLOR_BUFFER_BIT}b&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),T!==null&&T.dispose(),Ut.dispose(),Bt.dispose(),ct.dispose(),Xt.dispose(),Jt.dispose(),L.dispose(),gt.dispose(),tt.dispose(),Y.dispose(),at.dispose(),ht.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",wt),ot.removeEventListener("sessionend",bt),Kt.stop()};function Lt(E){E.preventDefault(),dA("WebGLRenderer: Context Lost."),U=!0}function Z(){dA("WebGLRenderer: Context Restored."),U=!1;let E=Qe.autoReset,b=mt.enabled,D=mt.autoUpdate,Q=mt.needsUpdate,F=mt.type;pt(),Qe.autoReset=E,mt.enabled=b,mt.autoUpdate=D,mt.needsUpdate=Q,mt.type=F}function _t(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Rt(E){let b=E.target;b.removeEventListener("dispose",Rt),ee(b)}function ee(E){Ne(E),Jt.remove(E)}function Ne(E){let b=Jt.get(E).programs;b!==void 0&&(b.forEach(function(D){ht.releaseProgram(D)}),(E.isShaderMaterial||E.isNodeMaterial)&&ht.releaseShaderCache(E))}this.renderBufferDirect=function(E,b,D,Q,F,J){b===null&&(b=fi);let et=F.isMesh&&F.matrixWorld.determinantAffine()<0,it=fl(E,b,D,Q,F);yt.setMaterial(Q,et);let lt=D.index,vt=1;if(Q.wireframe===!0){if(lt=tt.getWireframeAttribute(D),lt===void 0)return;vt=2}let Dt=D.drawRange,Ct=D.attributes.position,ft=Dt.start*vt,Ot=(Dt.start+Dt.count)*vt;J!==null&&(ft=Math.max(ft,J.start*vt),Ot=Math.min(Ot,(J.start+J.count)*vt)),lt!==null?(ft=Math.max(ft,0),Ot=Math.min(Ot,lt.count)):Ct!=null&&(ft=Math.max(ft,0),Ot=Math.min(Ot,Ct.count));let oe=Ot-ft;if(oe<0||oe===1/0)return;Y.setup(F,Q,it,D,lt);let jt,_e=z;if(lt!==null&&(jt=w.get(lt),_e=W,_e.setIndex(jt)),F.isMesh)Q.wireframe===!0?(yt.setLineWidth(Q.wireframeLinewidth*Pt()),_e.setMode(q.LINES)):_e.setMode(q.TRIANGLES);else if(F.isLine){let ei=Q.linewidth;ei===void 0&&(ei=1),yt.setLineWidth(ei*Pt()),F.isLineSegments?_e.setMode(q.LINES):F.isLineLoop?_e.setMode(q.LINE_LOOP):_e.setMode(q.LINE_STRIP)}else F.isPoints?_e.setMode(q.POINTS):F.isSprite&&_e.setMode(q.TRIANGLES);if(F.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))_e.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let ei=F._multiDrawStarts,Ht=F._multiDrawCounts,Qi=F._multiDrawCount,ve=lt?w.get(lt).bytesPerElement:1,Fs=Jt.get(Q).currentProgram.getUniforms();for(let Si=0;Si<Qi;Si++)Fs.setValue(q,"_gl_DrawID",Si),_e.render(ei[Si]/ve,Ht[Si])}else if(F.isInstancedMesh)_e.renderInstances(ft,oe,F.count);else if(D.isInstancedBufferGeometry){let ei=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ht=Math.min(D.instanceCount,ei);_e.renderInstances(ft,oe,Ht)}else _e.render(ft,oe)};function Yi(E,b,D,Q){G!==null&&E.isNodeMaterial&&G.setObject(Q,E),Wt===!0&&At.setState(E,D,!1),E.transparent===!0&&E.side===Le&&E.forceSinglePass===!1?(E.side=Fi,E.needsUpdate=!0,Wi(E,b,Q),E.side=Es,E.needsUpdate=!0,Wi(E,b,Q),E.side=Le):Wi(E,b,Q)}this.compile=function(E,b,D=null){D===null&&(D=E),G!==null&&G.renderStart(E,b,D),B=ct.get(D),B.init(b),v.push(B),D.traverseVisible(function(F){F.isLight&&F.layers.test(b.layers)&&(B.pushLight(F),F.castShadow&&B.pushShadow(F))}),E!==D&&E.traverseVisible(function(F){F.isLight&&F.layers.test(b.layers)&&(B.pushLight(F),F.castShadow&&B.pushShadow(F))}),B.setupLights(),G!==null&&G.updateLights(B.state.lightsArray),$e=this.localClippingEnabled,Wt=At.init(this.clippingPlanes,$e),Wt===!0&&At.setGlobalState(this.clippingPlanes,b),G!==null&&mt.render(B.state.shadowsArray,D,b);let Q=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let J=F.material;if(J)if(Array.isArray(J))for(let et=0;et<J.length;et++){let it=J[et];Yi(it,D,b,F),Q.add(it)}else Yi(J,D,b,F),Q.add(J)}),B=v.pop(),G!==null&&G.renderEnd(),Q},this.compileAsync=function(E,b,D=null){let Q=this.compile(E,b,D);return new Promise(F=>{function J(){if(Q.forEach(function(et){let lt=Jt.get(et).currentProgram;(lt===void 0||lt.isReady())&&Q.delete(et)}),Q.size===0){F(E);return}setTimeout(J,10)}ce.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let yi=null;function Mt(E){yi&&yi(E)}function wt(){Kt.stop()}function bt(){Kt.start()}let Kt=new Wu;Kt.setAnimationLoop(Mt),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(E){yi=E,ot.setAnimationLoop(E),E===null?Kt.stop():Kt.start()},ot.addEventListener("sessionstart",wt),ot.addEventListener("sessionend",bt),this.render=function(E,b){if(b!==void 0&&b.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(E,b);let D=ot.enabled===!0&&ot.isPresenting===!0,Q=T!==null&&($===null||D)&&T.begin(R,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),b.parent===null&&b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(b),b=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,b,$),B=ct.get(E,v.length),B.init(b),B.state.textureUnits=Xt.getTextureUnits(),v.push(B),ye.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),b.isArrayCamera?de.setFromArrayCamera(b):Yt.setFromProjectionMatrix(ye,on,b.reversedDepth),$e=this.localClippingEnabled,Wt=At.init(this.clippingPlanes,$e),M=Bt.get(E,C.length),M.init(),C.push(M),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let et=R.xr.getDepthSensingMesh();et!==null&&kt(et,b,-1/0,R.sortObjects)}kt(E,b,0,R.sortObjects),M.finish(),G!==null&&G.updateLights(B.state.lightsArray),R.sortObjects===!0&&M.sort(Vt,fe),di=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,di&&Ut.addToRenderList(M,E),this.info.autoReset===!0&&this.info.reset(),Wt===!0&&At.beginShadows();let F=B.state.shadowsArray;if(mt.render(F,E,b),Wt===!0&&At.endShadows(),(Q&&T.hasRenderPass())===!1){let et=M.opaque,it=M.transmissive;if(B.setupLights(),b.isArrayCamera){let lt=b.cameras;if(it.length>0)for(let vt=0,Dt=lt.length;vt<Dt;vt++){let Ct=lt[vt];Fe(et,it,E,Ct)}di&&Ut.render(E);for(let vt=0,Dt=lt.length;vt<Dt;vt++){let Ct=lt[vt];Ce(M,E,Ct,Ct.viewport)}}else it.length>0&&Fe(et,it,E,b),di&&Ut.render(E),Ce(M,E,b)}$!==null&&N===0&&(Xt.updateMultisampleRenderTarget($),Xt.updateRenderTargetMipmap($)),Q&&T.end(R),E.isScene===!0&&E.onAfterRender(R,E,b),Y.resetDefaultState(),j=-1,rt=null,v.pop(),v.length>0?(B=v[v.length-1],Xt.setTextureUnits(B.state.textureUnits),Wt===!0&&At.setGlobalState(R.clippingPlanes,B.state.camera)):B=null,C.pop(),C.length>0?M=C[C.length-1]:M=null,G!==null&&G.renderEnd()};function kt(E,b,D,Q){if(E.visible===!1)return;if(E.layers.test(b.layers)){if(E.isGroup)D=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(b);else if(E.isLight)B.pushLight(E),E.castShadow&&B.pushShadow(E);else if(E.isSprite){let et=b.isArrayCamera?de:Yt;if(!E.frustumCulled||E.intersectsFrustum(et)){Q&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let it=gt.update(E),lt=E.material;lt.visible&&M.push(E,it,lt,D,Be.z,null,b)}}else if(E.isMesh||E.isLine||E.isPoints){let et=b.isArrayCamera?de:Yt;if(!E.frustumCulled||E.intersectsFrustum(et)){let it=gt.update(E),lt=E.material;if(Q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(it.boundingSphere===null&&it.computeBoundingSphere(),Be.copy(it.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(lt)){let vt=it.groups;for(let Dt=0,Ct=vt.length;Dt<Ct;Dt++){let ft=vt[Dt],Ot=lt[ft.materialIndex];Ot&&Ot.visible&&M.push(E,it,Ot,D,Be.z,ft,b)}}else lt.visible&&M.push(E,it,lt,D,Be.z,null,b)}}}let J=E.children;for(let et=0,it=J.length;et<it;et++)kt(J[et],b,D,Q)}function Ce(E,b,D,Q){let{opaque:F,transmissive:J,transparent:et}=E;B.setupLightsView(D),Wt===!0&&At.setGlobalState(R.clippingPlanes,D),Q&&yt.viewport(ut.copy(Q)),F.length>0&&ti(F,b,D),J.length>0&&ti(J,b,D),et.length>0&&ti(et,b,D),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Fe(E,b,D,Q){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[Q.id]===void 0){let ft=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[Q.id]=new Zi(1,1,{generateMipmaps:!0,type:ft?je:ie,minFilter:Xe,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let J=B.state.transmissionRenderTarget[Q.id],et=Q.viewport||ut;J.setSize(et.z*R.transmissionResolutionScale,et.w*R.transmissionResolutionScale);let it=R.getRenderTarget(),lt=R.getActiveCubeFace(),vt=R.getActiveMipmapLevel();R.setRenderTarget(J),R.getClearColor(H),Et=R.getClearAlpha(),Et<1&&R.setClearColor(16777215,.5),R.clear(),di&&Ut.render(D);let Dt=R.toneMapping;R.toneMapping=Qn;let Ct=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),B.setupLightsView(Q),Wt===!0&&At.setGlobalState(R.clippingPlanes,Q),ti(E,D,Q),Xt.updateMultisampleRenderTarget(J),Xt.updateRenderTargetMipmap(J),ce.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ot=0,oe=b.length;Ot<oe;Ot++){let jt=b[Ot],{object:_e,geometry:ei,material:Ht,group:Qi}=jt;if(Ht.side===Le&&_e.layers.test(Q.layers)){let ve=Ht.side;Ht.side=Fi,Ht.needsUpdate=!0,Ui(_e,D,Q,ei,Ht,Qi),Ht.side=ve,Ht.needsUpdate=!0,ft=!0}}ft===!0&&(Xt.updateMultisampleRenderTarget(J),Xt.updateRenderTargetMipmap(J))}R.setRenderTarget(it,lt,vt),R.setClearColor(H,Et),Ct!==void 0&&(Q.viewport=Ct),R.toneMapping=Dt}function ti(E,b,D){let Q=b.isScene===!0?b.overrideMaterial:null;for(let F=0,J=E.length;F<J;F++){let et=E[F],{object:it,geometry:lt,group:vt}=et,Dt=et.material;Dt.allowOverride===!0&&Q!==null&&(Dt=Q),it.layers.test(D.layers)&&Ui(it,b,D,lt,Dt,vt)}}function Ui(E,b,D,Q,F,J){G!==null&&F.isNodeMaterial&&G.setObject(E,F),E.onBeforeRender(R,b,D,Q,F,J),E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(R,b,D,Q,E,J),F.transparent===!0&&F.side===Le&&F.forceSinglePass===!1?(F.side=Fi,F.needsUpdate=!0,R.renderBufferDirect(D,b,Q,F,E,J),F.side=Es,F.needsUpdate=!0,R.renderBufferDirect(D,b,Q,F,E,J),F.side=Le):R.renderBufferDirect(D,b,Q,F,E,J),E.onAfterRender(R,b,D,Q,F,J)}function ai(E){let b=0;for(let D of E)D.texture!==null&&b++;return b}function Wi(E,b,D){b.isScene!==!0&&(b=fi);let Q=Jt.get(E),F=B.state.lights,J=B.state.shadowsArray,et=F.state.version,it=ht.getParameters(E,F.state,J,b,D,B.state.lightProbeGridArray),lt=ht.getProgramCacheKey(it),vt=Q.programs;Q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?b.environment:null,Q.fog=b.fog;let Dt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Q.envMap=L.get(E.envMap||Q.environment,Dt),Q.envMapRotation=Q.environment!==null&&E.envMap===null?b.environmentRotation:E.envMapRotation,vt===void 0&&(E.addEventListener("dispose",Rt),vt=new Map,Q.programs=vt,Q.programVariants=new Map);let Ct=vt.get(lt);if(Ct!==void 0){if(Q.currentProgram===Ct&&Q.lightsStateVersion===et)return da(E,it),Ct}else it.uniforms=ht.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,D,it),E.onBeforeCompile(it,R),Ct=ht.acquireProgram(it,lt),vt.set(lt,Ct),Q.uniforms=it.uniforms;let ft=Q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ft.clippingPlanes=At.uniform),da(E,it),Q.needsLights=_(E),Q.lightsStateVersion=et,Q.needsLights&&(ft.ambientLightColor.value=F.state.ambient,ft.sunLights.value=F.state.sun,ft.sunLightShadows.value=F.state.sunShadow,ft.directionalLights.value=F.state.directional,ft.directionalLightShadows.value=F.state.directionalShadow,ft.spotLights.value=F.state.spot,ft.spotLightShadows.value=F.state.spotShadow,ft.rectAreaLights.value=F.state.rectArea,ft.ltc_1.value=F.state.rectAreaLTC1,ft.ltc_2.value=F.state.rectAreaLTC2,ft.pointLights.value=F.state.point,ft.pointLightShadows.value=F.state.pointShadow,ft.hemisphereLights.value=F.state.hemi,ft.sunShadowMatrix.value=F.state.sunShadowMatrix,ft.sunShadowCascade.value=F.state.sunShadowCascade,ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,ft.spotLightMatrix.value=F.state.spotLightMatrix,ft.spotLightMap.value=F.state.spotLightMap,ft.pointShadowMatrix.value=F.state.pointShadowMatrix),Q.numLightProbeGrids=ai(B.state.lightProbeGridArray),Q.currentProgram=Ct,Q.uniformsList=null,Ct}function Pi(E,b,D,Q,F){let J=Jt.get(E),et=J.currentProgram.id+","+Q+","+F,it=J.programVariants.get(et);return it===void 0?(it=Wi(E,b,D),J.programVariants.set(et,it)):(J.currentProgram=it,J.uniformsList=null,J.outputColorSpace=Q,J.toneMapping=F),it}function ki(E){if(E.uniformsList===null){let b=E.currentProgram.getUniforms();E.uniformsList=ea.seqWithValue(b.seq,E.uniforms)}return E.uniformsList}function da(E,b){let D=Jt.get(E);D.outputColorSpace=b.outputColorSpace,D.batching=b.batching,D.batchingColor=b.batchingColor,D.instancing=b.instancing,D.instancingColor=b.instancingColor,D.instancingMorph=b.instancingMorph,D.skinning=b.skinning,D.morphTargets=b.morphTargets,D.morphNormals=b.morphNormals,D.morphColors=b.morphColors,D.morphTargetsCount=b.morphTargetsCount,D.numClippingPlanes=b.numClippingPlanes,D.numIntersection=b.numClipIntersection,D.vertexAlphas=b.vertexAlphas,D.vertexTangents=b.vertexTangents,D.toneMapping=b.toneMapping}function fl(E,b,D,Q,F){b.isScene!==!0&&(b=fi),Xt.resetTextureUnits();let J=b.fog,et=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?b.environment:null,it=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ue.workingColorSpace,lt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,vt=L.get(Q.envMap||et,lt),Dt=Q.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Ct=!!D.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ft=!!D.morphAttributes.position,Ot=!!D.morphAttributes.normal,oe=!!D.morphAttributes.color,jt=Qn;Q.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(jt=R.toneMapping);let _e=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ei=_e!==void 0?_e.length:0,Ht=Jt.get(Q),Qi=B.state.lights;if(Wt===!0&&($e===!0||E!==rt)){let ze=E===rt&&Q.id===j;At.setState(Q,E,ze)}let ve=!1,Fs=!1;Q.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Qi.state.version||F.isBatchedMesh&&Ht.batching===!1||!F.isBatchedMesh&&Ht.batching===!0||F.isBatchedMesh&&Ht.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Ht.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Ht.instancing===!1||!F.isInstancedMesh&&Ht.instancing===!0||F.isSkinnedMesh&&Ht.skinning===!1||!F.isSkinnedMesh&&Ht.skinning===!0||F.isInstancedMesh&&Ht.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ht.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ht.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ht.instancingMorph===!1&&F.morphTexture!==null||Ht.envMap!==vt||Q.fog===!0&&Ht.fog!==J||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==At.numPlanes||Ht.numIntersection!==At.numIntersection)||Ht.vertexAlphas!==Dt||Ht.vertexTangents!==Ct||Ht.morphTargets!==ft||Ht.morphNormals!==Ot||Ht.morphColors!==oe||Ht.morphTargetsCount!==ei||Ht.numLightProbeGrids!==ai(B.state.lightProbeGridArray)?ve=!0:(Ht.outputColorSpace!==it||Ht.toneMapping!==jt)&&(Fs=!0):(ve=!0,Ht.__version=Q.version);let Si=Ht.currentProgram;(ve===!0||Fs===!0)&&(Si=Fs===!0?Pi(Q,b,F,it,jt):Wi(Q,b,F),G&&Q.isNodeMaterial&&G.onUpdateProgram(Q,Si,Ht));let ho=!1,As=!1,Ls=!1,Ee=Si.getUniforms(),pi=Ht.uniforms;if(yt.useProgram(Si.program)&&(ho=!0,As=!0,Ls=!0),Q.id!==j&&(j=Q.id,As=!0),ho||rt!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ee.setValue(q,"projectionMatrix",E.projectionMatrix),Ee.setValue(q,"viewMatrix",E.matrixWorldInverse);let oi=Ee.map.cameraPosition;oi!==void 0&&oi.setValue(q,We.setFromMatrixPosition(E.matrixWorld)),Ie.logarithmicDepthBuffer&&Ee.setValue(q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ee.setValue(q,"isOrthographic",E.isOrthographicCamera===!0),rt!==E&&(rt=E,As=!0,Ls=!0)}if(Ht.needsLights&&(Qi.state.sunShadowMap.length>0&&Ee.setValue(q,"sunShadowMap",Qi.state.sunShadowMap,Xt),Qi.state.directionalShadowMap.length>0&&Ee.setValue(q,"directionalShadowMap",Qi.state.directionalShadowMap,Xt),Qi.state.spotShadowMap.length>0&&Ee.setValue(q,"spotShadowMap",Qi.state.spotShadowMap,Xt),Qi.state.pointShadowMap.length>0&&Ee.setValue(q,"pointShadowMap",Qi.state.pointShadowMap,Xt)),F.isSkinnedMesh){Ee.setOptional(q,F,"bindMatrix"),Ee.setOptional(q,F,"bindMatrixInverse");let ze=F.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ee.setValue(q,"boneTexture",ze.boneTexture,Xt))}F.isBatchedMesh&&(Ee.setOptional(q,F,"batchingTexture"),Ee.setValue(q,"batchingTexture",F._matricesTexture,Xt),Ee.setOptional(q,F,"batchingIdTexture"),Ee.setValue(q,"batchingIdTexture",F._indirectTexture,Xt),Ee.setOptional(q,F,"batchingColorTexture"),F._colorsTexture!==null&&Ee.setValue(q,"batchingColorTexture",F._colorsTexture,Xt));let An=D.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&S.update(F,D,Si),(As||Ht.receiveShadow!==F.receiveShadow)&&(Ht.receiveShadow=F.receiveShadow,Ee.setValue(q,"receiveShadow",F.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&b.environment!==null&&(pi.envMapIntensity.value=b.environmentIntensity),pi.dfgLUT!==void 0&&(pi.dfgLUT.value=_1()),As){if(Ee.setValue(q,"toneMappingExposure",R.toneMappingExposure),Ht.needsLights&&Ao(pi,Ls),J&&Q.fog===!0&&xt.refreshFogUniforms(pi,J),xt.refreshMaterialUniforms(pi,Q,St,zt,B.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ze=y,oi=0;for(let Mn of B.state.lightProbeGridArray)Mn.texture!==null&&(ze.textures[oi]=Mn.texture,ze.min[oi]=Mn.boundingBox.min,ze.max[oi]=Mn.boundingBox.max,ze.resolution[oi]=Mn.resolution,ze.intensity[oi]=Mn.intensity,oi++);for(let Mn in ze)ze[Mn].length=oi;pi.probesSH.value=ze.textures,pi.probesMin.value=ze.min,pi.probesMax.value=ze.max,pi.probesResolution.value=ze.resolution,pi.probesIntensity.value=ze.intensity}ea.upload(q,ki(Ht),pi,Xt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ea.upload(q,ki(Ht),pi,Xt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ee.setValue(q,"center",F.center),Ee.setValue(q,"modelViewMatrix",F.modelViewMatrix),Ee.setValue(q,"normalMatrix",F.normalMatrix),Ee.setValue(q,"modelMatrix",F.matrixWorld),Q.uniformsGroups!==void 0){let ze=Q.uniformsGroups;for(let oi=0,Mn=ze.length;oi<Mn;oi++){let uh=ze[oi];at.update(uh,Si),at.bind(uh,Si)}}return Si}function Ao(E,b){E.ambientLightColor.needsUpdate=b,E.sunLights.needsUpdate=b,E.sunLightShadows.needsUpdate=b,E.directionalLights.needsUpdate=b,E.directionalLightShadows.needsUpdate=b,E.pointLights.needsUpdate=b,E.pointLightShadows.needsUpdate=b,E.spotLights.needsUpdate=b,E.spotLightShadows.needsUpdate=b,E.rectAreaLights.needsUpdate=b,E.hemisphereLights.needsUpdate=b}function _(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,b,D){let Q=Jt.get(E);Q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=b,Jt.get(E.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:D,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,b){let D=Jt.get(E);D.__webglFramebuffer=b,D.__useDefaultFramebuffer=b===void 0},this.setRenderTarget=function(E,b=0,D=0){$=E,nt=b,N=D;let Q=null,F=!1,J=!1;if(E){let it=Jt.get(E);if(it.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(q.FRAMEBUFFER,it.__webglFramebuffer),ut.copy(E.viewport),dt.copy(E.scissor),Ft=E.scissorTest,yt.viewport(ut),yt.scissor(dt),yt.setScissorTest(Ft),j=-1;return}else if(it.__webglFramebuffer===void 0)Xt.setupRenderTarget(E);else if(it.__hasExternalTextures)Xt.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(it.__boundDepthTexture!==Dt){if(Dt!==null&&Jt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(E)}}let lt=E.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(J=!0);let vt=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(vt[b])?Q=vt[b][D]:Q=vt[b],F=!0):E.samples>0&&Xt.useMultisampledRTT(E)===!1?Q=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(vt)?Q=vt[D]:Q=vt,ut.copy(E.viewport),dt.copy(E.scissor),Ft=E.scissorTest}else ut.copy(Gt).multiplyScalar(St).round(),dt.copy(Ae).multiplyScalar(St).round(),Ft=xe;if(D!==0&&(Q=k),yt.bindFramebuffer(q.FRAMEBUFFER,Q)&&yt.drawBuffers(E,Q),yt.viewport(ut),yt.scissor(dt),yt.setScissorTest(Ft),F){let it=Jt.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+b,it.__webglTexture,D)}else if(J){let it=b;for(let lt=0;lt<E.textures.length;lt++){let vt=Jt.get(E.textures[lt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+lt,vt.__webglTexture,D,it)}}else if(E!==null&&D!==0){let it=Jt.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,it.__webglTexture,D)}j=-1};function O(E){let b=Jt.get(E);return(b.__readFormat!==E.format||b.__readType!==E.type)&&(b.__readFormat=E.format,b.__readType=E.type,b.__formatReadable=Ie.textureFormatReadable(E.format),b.__typeReadable=Ie.textureTypeReadable(E.type)),b}this.readRenderTargetPixels=function(E,b,D,Q,F,J,et,it=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),Array.isArray(lt)&&(lt=lt[0]),lt){let vt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,lt);try{let Dt=E.textures[it],Ct=Dt.format,ft=Dt.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+it);let Ot=O(Dt);if(Ot.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}b>=0&&b<=E.width-Q&&D>=0&&D<=E.height-F&&q.readPixels(b,D,Q,F,st.convert(Ct),st.convert(ft),J)}finally{yt.bindFramebuffer(q.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(E,b,D,Q,F,J,et,it=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&et!==void 0&&(lt=lt[et]),Array.isArray(lt)&&(lt=lt[0]),lt)if(b>=0&&b<=E.width-Q&&D>=0&&D<=E.height-F){let vt=yt.getBoundFramebuffer(q.READ_FRAMEBUFFER);yt.bindFramebuffer(q.READ_FRAMEBUFFER,lt);let Dt=E.textures[it],Ct=Dt.format,ft=Dt.type;E.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+it);let Ot=O(Dt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,oe),q.bufferData(q.PIXEL_PACK_BUFFER,J.byteLength,q.STREAM_READ),q.readPixels(b,D,Q,F,st.convert(Ct),st.convert(ft),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),yt.bindFramebuffer(q.READ_FRAMEBUFFER,vt);let jt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await _u(q,jt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,oe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,J),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(oe),q.deleteSync(jt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,b=null,D=0){let Q=Math.pow(2,-D),F=Math.floor(E.image.width*Q),J=Math.floor(E.image.height*Q),et=b!==null?b.x:0,it=b!==null?b.y:0;Xt.setTexture2D(E,0),yt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,D,0,0,et,it,F,J),yt.unbindTexture()},this.copyTextureToTexture=function(E,b,D=null,Q=null,F=0,J=0){let et,it,lt,vt,Dt,Ct,ft,Ot,oe,jt=E.isCompressedTexture?E.mipmaps[J]:E.image;if(D!==null)et=D.max.x-D.min.x,it=D.max.y-D.min.y,lt=D.isBox3?D.max.z-D.min.z:1,vt=D.min.x,Dt=D.min.y,Ct=D.isBox3?D.min.z:0;else{let Ee=Math.pow(2,-F);et=Math.floor(E.width*Ee),it=Math.floor(E.height*Ee),E.isDataArrayTexture?lt=jt.depth:E.isData3DTexture?lt=Math.floor(jt.depth*Ee):lt=1,vt=0,Dt=0,Ct=0}Q!==null?(ft=Q.x,Ot=Q.y,oe=Q.z):(ft=0,Ot=0,oe=0);let _e=st.convert(b.format),ei=st.convert(b.type),Ht;b.isData3DTexture?(Xt.setTexture3D(b,0),Ht=q.TEXTURE_3D):b.isDataArrayTexture||b.isCompressedArrayTexture?(Xt.setTexture2DArray(b,0),Ht=q.TEXTURE_2D_ARRAY):(Xt.setTexture2D(b,0),Ht=q.TEXTURE_2D),yt.activeTexture(q.TEXTURE0),yt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,b.flipY),yt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),yt.pixelStorei(q.UNPACK_ALIGNMENT,b.unpackAlignment);let Qi=yt.getParameter(q.UNPACK_ROW_LENGTH),ve=yt.getParameter(q.UNPACK_IMAGE_HEIGHT),Fs=yt.getParameter(q.UNPACK_SKIP_PIXELS),Si=yt.getParameter(q.UNPACK_SKIP_ROWS),ho=yt.getParameter(q.UNPACK_SKIP_IMAGES);yt.pixelStorei(q.UNPACK_ROW_LENGTH,jt.width),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,jt.height),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,vt),yt.pixelStorei(q.UNPACK_SKIP_ROWS,Dt),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,Ct);let As=E.isDataArrayTexture||E.isData3DTexture,Ls=b.isDataArrayTexture||b.isData3DTexture;if(E.isDepthTexture){let Ee=Jt.get(E),pi=Jt.get(b),An=Jt.get(Ee.__renderTarget),ze=Jt.get(pi.__renderTarget);yt.bindFramebuffer(q.READ_FRAMEBUFFER,An.__webglFramebuffer),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let oi=0;oi<lt;oi++)As&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,F,Ct+oi),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Jt.get(b).__webglTexture,J,oe+oi)),q.blitFramebuffer(vt,Dt,vt+et,Dt+it,ft,Ot,ft+et,Ot+it,q.DEPTH_BUFFER_BIT,q.NEAREST);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Jt.has(E)){let Ee=Jt.get(E),pi=Jt.get(b);yt.bindFramebuffer(q.READ_FRAMEBUFFER,P),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,K);for(let An=0;An<lt;An++)As?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ee.__webglTexture,F,Ct+An):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ee.__webglTexture,F),Ls?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pi.__webglTexture,J,oe+An):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pi.__webglTexture,J),F!==0?q.blitFramebuffer(vt,Dt,vt+et,Dt+it,ft,Ot,ft+et,Ot+it,q.COLOR_BUFFER_BIT,q.NEAREST):Ls?q.copyTexSubImage3D(Ht,J,ft,Ot,oe+An,vt,Dt,et,it):q.copyTexSubImage2D(Ht,J,ft,Ot,vt,Dt,et,it);yt.bindFramebuffer(q.READ_FRAMEBUFFER,null),yt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ls?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(Ht,J,ft,Ot,oe,et,it,lt,_e,ei,jt.data):b.isCompressedArrayTexture?q.compressedTexSubImage3D(Ht,J,ft,Ot,oe,jt.width,jt.height,lt,_e,jt.data):q.texSubImage3D(Ht,J,ft,Ot,oe,et,it,lt,_e,ei,jt):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,J,ft,Ot,et,it,_e,ei,jt.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,J,ft,Ot,jt.width,jt.height,_e,jt.data):q.texSubImage2D(q.TEXTURE_2D,J,ft,Ot,et,it,_e,ei,jt);yt.pixelStorei(q.UNPACK_ROW_LENGTH,Qi),yt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ve),yt.pixelStorei(q.UNPACK_SKIP_PIXELS,Fs),yt.pixelStorei(q.UNPACK_SKIP_ROWS,Si),yt.pixelStorei(q.UNPACK_SKIP_IMAGES,ho),J===0&&b.generateMipmaps===!0&&b.mipmapsAutoUpdate===!0&&q.generateMipmap(Ht),yt.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&Xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Xt.setTextureCube(E,0):E.isData3DTexture?Xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Xt.setTexture2DArray(E,0):Xt.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){nt=0,N=0,$=null,yt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var is=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],Kc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var ge=Object.fromEntries(is.map((i,t)=>[i,is.indexOf(i)])),E1={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},Ja=is.map(i=>E1[i]||1),Me=(i,t=1)=>{let e=Kc[ge[i]].map(n=>n*t);return e.m=ge[i],e},RA=new Set([ge.ahsap,ge.kalas,ge.kabuk]),Yc=new Set([ge.turkuaz,ge.toprakis]),cf=new Map,_i=(i,...t)=>t.forEach(e=>cf.set(e.toLowerCase(),ge[i])),x1=i=>{let t={h:0,s:0,l:0},e=new Tt(i),[n,s,r]=[1,3,5].map(A=>parseInt(i.slice(A,A+2),16)/255),a=Math.max(n,s,r),o=Math.min(n,s,r),c=a?(a-o)/a:0,l=a===o?0:a===n?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?ge.ahsap:0},xn=i=>{let t=i*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},rf=new Map,Wc=new Tt,pe=i=>{if(Array.isArray(i))return i;let t=rf.get(i);return t||(Wc.set(i),rf.set(i,t=[Wc.r,Wc.g,Wc.b]),t.m=cf.get(i.toLowerCase())??(i.length===7?x1(i):0)),t},qc=(i,t)=>{let e=[i[0]*t,i[1]*t,i[2]*t];return e.m=i.m,e},re=(i,t,e)=>{i=pe(i),t=pe(t);let n=[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e];return n.m=i.m,n},ni=(i,t,e)=>new X(i,t,e),af=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),of={},y1=i=>of[i]||(of[i]=(()=>{let t=new Ra(1,i).attributes.position,e=[];for(let n=0;n<t.count;n++)e.push([t.getX(n),t.getY(n),t.getZ(n)]);return e})()),B1={cam:["#54381f",1],run:["#3fae52",1.5],isik:["#e8a53a",1.4],kor:["#ff6212",1.6],kesik:["#d9ae74",0],halkaa:["#a5794a",0],kirmizi:["#b4342b",0],beyaz:["#f0e0bb",0],boya:["#8a5a3c",0],e1:["#a88a3e",0,.26],e2:["#d3b566",0,.26]},M1=new Set(["kkiremit","kmoloz","ksiva","ktugla","kpervaz","kahsap"]),ae={};async function DA(i){let t=await fetch(i);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n;for(let a in s)ae[a]=s[a].map(([o,c,l,A,h])=>{let u=new Int16Array(e,r+h,c*3),f=new Int16Array(e,r+h+c*6,c*2),d=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(u,m=>m/32767*l),u:Float32Array.from(f,m=>m/32767*A),n:Float32Array.from(d,m=>m/127)}})}var Li=class{kit(t,e=0,n=0,s=0,r=0,a=1,o=null,c={}){let l=ae[t];if(!l)return;this.push(e,n,s,r,a);let A=this.m.elements,h=new Zt().getNormalMatrix(this.m).elements,u=1+(this.r()-.5)*.1;for(let f of l){let d=B1[f.ly],m=f.ly==="cam",p=o&&o[f.ly],g=d?0:p&&p.m!=null&&!M1.has(f.ly)?p.m:ge[f.ly],I=d?p||pe(d[0]):p||Me(f.ly),x=f.ly==="kkiremit"?1:this.kind;if(!(m&&c.cam===0))for(let y=0;y<f.c;y++){let M=y*3,B=f.p[M],C=f.p[M+1],v=f.p[M+2],T=f.n[M],R=f.n[M+1],U=f.n[M+2],G=A[1]*B+A[5]*C+A[9]*v+A[13],k=h[0]*T+h[3]*R+h[6]*U,P=h[1]*T+h[4]*R+h[7]*U,K=h[2]*T+h[5]*R+h[8]*U,nt=Math.hypot(k,P,K)||1;P/=nt;let N=u*(this.ao&&P<.75?.66+.34*af(-.1,1.5,G):1);this.p.push(A[0]*B+A[4]*C+A[8]*v+A[12],G,A[2]*B+A[6]*C+A[10]*v+A[14]),this.n.push(k/nt,P,K/nt),this.c.push(I[0]*N,I[1]*N,I[2]*N),this.a.push(d?d[1]:0,d&&d[2]?C*d[2]:0,d&&d[2]?2:x),this.uv.push(f.u[y*2],f.u[y*2+1],g),G>this.top&&(this.top=G)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=xn(t),this.m=new le,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=xn(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let n=this.mat;return this.mat=typeof t=="string"?ge[t]:t,e(),this.mat=n,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,n=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new le().compose(ni(t,e,n),new Ye().setFromEuler(new Oi(a,s,o,"YXZ")),Array.isArray(r)?ni(...r):ni(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,n){return ni(t,e,n).applyMatrix4(this.m)}j(t,e){if(t=pe(t),!e)return t;let n=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*n*(1+s),t[1]*n,t[2]*n*(1-s)];return r.m=t.m,r}tri(t,e,n,s,r,a,o,c){let l=[t,e,n].map(f=>ni(f[0],f[1],f[2]).applyMatrix4(this.m)),A;if(r){let f=new Zt().getNormalMatrix(this.m);A=[r,a,o].map(d=>ni(d[0],d[1],d[2]).applyMatrix3(f).normalize())}else{let f=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(f.lengthSq()<1e-12)return;f.normalize(),A=[f,f,f]}let h=this.mat??s.m??s[0].m??0,u=Ja[h];if(this.UV)for(let f of this.UV)this.uv.push(f[0],f[1],h);else if(this.cy){let[f,d,m,p,g]=this.cy,I=this.sc(),x=[t,e,n].map(B=>Math.atan2(B[0]-f,B[2]-d)),y=Math.atan2(x.reduce((B,C)=>B+Math.sin(C),0),x.reduce((B,C)=>B+Math.cos(C),0)),M=Math.max(1,Math.round(6.2832*m*I/(g?g*I:u)));[t,e,n].forEach((B,C)=>{let v=x[C]-y;v=Math.atan2(Math.sin(v),Math.cos(v)),Math.hypot(B[0]-f,B[2]-d)<1e-4&&(v=0);let T=(y+v)/6.2832*M;Math.abs(A[C].y)>.9&&!g?this.uv.push(l[C].x/u,l[C].z/u,h):this.uv.push(T+this.o[0],g?(B[1]-p)/g:(B[1]-p)*I/u+this.o[1],h)})}else{let f=A[0],d,m;if(this.gr&&RA.has(h)){let g=this.m.elements,I=this.gr,x=ni(g[0]*I[0]+g[4]*I[1]+g[8]*I[2],g[1]*I[0]+g[5]*I[1]+g[9]*I[2],g[2]*I[0]+g[6]*I[1]+g[10]*I[2]).normalize();m=x.addScaledVector(f,-x.dot(f)),m.length()>.3?(m.normalize(),d=m.clone().cross(f)):d=null}d||(Math.abs(f.y)>.97?(d=ni(1,0,0),m=ni(0,0,-1)):(d=ni(f.z,0,-f.x).normalize(),m=f.clone().cross(d)));let p=this.bd&&Yc.has(h)&&Math.abs(f.y)<.6;for(let g of l)p?this.uv.push(g.dot(d)/this.bd[1],(g.y-this.bd[0])/this.bd[1],h):this.uv.push(g.dot(d)/u+this.o[0],g.dot(m)/u+this.o[1],h)}for(let f=0;f<3;f++){let d=l[f],m=d.y,p=this.ao&&A[f].y<.75?.6+.4*af(-.1,1.5,m):1,g=Array.isArray(s[0])?s[f]:s;this.p.push(d.x,d.y,d.z),this.n.push(A[f].x,A[f].y,A[f].z),this.c.push(g[0]*p,g[1]*p,g[2]*p),this.a.push(this.em,c?c[f]:0,this.kind),m>this.top&&(this.top=m)}}quad(t,e,n,s,r,a,o){r=pe(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,n,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,n,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,n,s,r,a,o,c={}){let l=this.j(o,c.j??.05),A=this.gr,h=this.o,u=this.bd,f=this.mat??l.m;if(RA.has(f)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,n,c.ry||0,1,c.rx||0,c.rz||0),t=e=n=0),Yc.has(f)){let x=this.m.elements,y=Math.hypot(x[4],x[5],x[6]);this.bd=[ni(t,e,n).applyMatrix4(this.m).y,r*y]}let d=c.tp??1,m=c.tz??d,p=s/2,g=a/2,I=[[t-p,e,n-g],[t+p,e,n-g],[t+p,e,n+g],[t-p,e,n+g],[t-p*d,e+r,n-g*m],[t+p*d,e+r,n-g*m],[t+p*d,e+r,n+g*m],[t-p*d,e+r,n+g*m]];this.quad(I[3],I[2],I[6],I[7],l),this.quad(I[1],I[0],I[4],I[5],l),this.quad(I[2],I[1],I[5],I[6],l),this.quad(I[0],I[3],I[7],I[4],l),this.quad(I[7],I[6],I[5],I[4],c.top?pe(c.top):l),c.bot&&this.quad(I[0],I[1],I[2],I[3],l),this.gr=A,this.o=h,this.bd=u,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,n,s,r={}){let a=ni(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new le().compose(ni(...t),new Ye().setFromUnitVectors(ni(0,1,0),a.normalize()),ni(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,n/2,n/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,n,o+2*c,r.d||n,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,n,s,r,a,o,c,l={}){c=pe(c);let A=this.cy,h=this.o,u=this.mat??c.m;this.cy=[t,n,Math.max(.05,(s+r)/2),e,Yc.has(u)?a:0],RA.has(u)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let f=l.smooth,d=l.rot||0,m=(s-r)/(a||1),p=(g,I,x)=>{let y=g/o*6.2832+d;return[t+Math.sin(y)*I,x,n+Math.cos(y)*I]};for(let g=0;g<o;g++){let I=l.j?this.j(c,l.j):c,x=p(g,s,e),y=p(g+1,s,e),M=p(g+1,r,e+a),B=p(g,r,e+a);if(f){let C=g/o*6.2832+d,v=(g+1)/o*6.2832+d,T=[Math.sin(C),m,Math.cos(C)],R=[Math.sin(v),m,Math.cos(v)];this.tri(x,y,M,I,T,R,R),r&&this.tri(x,M,B,I,T,R,T)}else this.tri(x,y,M,I),r&&this.tri(x,M,B,I);l.cap&&r&&this.tri(p(g,r,e+a),p(g+1,r,e+a),[t,e+a,n],l.top?pe(l.top):c),l.bot&&this.tri(p(g+1,s,e),p(g,s,e),[t,e,n],c)}this.cy=A,this.o=h}ball(t,e,n,s,r,a={}){let o=y1(a.d??1),c=a.rough??0,l=a.sy??1,A=this.r()*99,h=f=>1+c*(Math.sin(f[0]*3.1+A)*Math.cos(f[1]*2.7+A*1.3)+Math.sin(f[2]*3.7-A));r=pe(r);let u=a.c2?pe(a.c2):null;for(let f=0;f<o.length;f+=3){let d=[0,1,2].map(p=>{let g=o[f+p],I=s*h(g);return[t+g[0]*I,e+g[1]*I*l,n+g[2]*I]}),m=u?[0,1,2].map(p=>re(r,u,(o[f+p][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(d[0],d[1],d[2],m,o[f],o[f+1],o[f+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(d[0],d[1],d[2],m,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,n,s,r,a,o,c,l=.85,A=0){let h=this.mat,u=this.kind;this.mat=ge.yaprak,this.kind=5;for(let f=0;f<o;f++){let d=1-1.75*(f+.5)/o,m=f*2.39996+this.q()*.5,p=Math.sqrt(Math.max(0,1-d*d)),g=[Math.sin(m)*p,d,Math.cos(m)*p],I=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,n+g[2]*s*1.02],x=this.q()*6.283,y=ni(Math.cos(x),.25,Math.sin(x)).cross(ni(...g)).normalize(),M=ni(...g).cross(y),B=.55+this.q()*.5,C=c*(.7+this.q()*.6),v=re(r,a,Math.min(1,(d+1)/2+.12)),T=qc(v,.78),R=[I[0]+(y.x+g[0]*B)*C,I[1]+(y.y+g[1]*B)*C-C*.1,I[2]+(y.z+g[2]*B)*C],U=[I[0]+M.x*C*.5,I[1]+M.y*C*.5,I[2]+M.z*C*.5],G=[I[0]-M.x*C*.5,I[1]-M.y*C*.5,I[2]-M.z*C*.5],k=[A,A,A];this.tri(G,U,R,[T,T,v],g,g,g,k),this.tri(U,G,R,[T,T,v],g,g,g,k)}this.mat=h,this.kind=u}lathe(t,e,n,s,r,a,o={}){a=pe(a);let c=this.mat??a.m??0,l=this.sc()/Ja[c],A=Math.max(...s.map(m=>m[0])),h=Math.max(1,Math.round(6.2832*A*l)),u=0,f=s.map((m,p)=>u+=p?Math.hypot(m[0]-s[p-1][0],m[1]-s[p-1][1])*l:0),d=this.UV;for(let m=0;m<s.length-1;m++){let[p,g]=s[m],[I,x]=s[m+1],y=C=>{let v=s[Math.max(0,C-1)],T=s[Math.min(s.length-1,C+1)],R=Math.hypot(T[0]-v[0],T[1]-v[1])||1;return[(T[1]-v[1])/R,-(T[0]-v[0])/R]},M=y(m),B=y(m+1);for(let C=0;C<r;C++){let v=C/r*6.2832,T=(C+1)/r*6.2832,R=(N,$,j)=>[t+Math.sin(N)*$,e+j,n+Math.cos(N)*$],U=(N,$)=>[Math.sin(N)*$[0],$[1],Math.cos(N)*$[0]],G=o.rib&&C%2?qc(a,.93):a,k=C/r*h,P=(C+1)/r*h,K=f[m],nt=f[m+1];this.UV=[[k,K],[P,K],[P,nt]],p&&this.tri(R(v,p,g),R(T,p,g),R(T,I,x),G,U(v,M),U(T,M),U(T,B)),this.UV=[[k,K],[P,nt],[k,nt]],I&&this.tri(R(v,p,g),R(T,I,x),R(v,I,x),G,U(v,M),U(T,B),U(v,B))}}this.UV=d}slope(t,e,n,s,r,a,o,c={}){if(this.skel){let U=(P,K,nt)=>[P[0]+(K[0]-P[0])*nt,P[1]+(K[1]-P[1])*nt,P[2]+(K[2]-P[2])*nt],G=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),k=Math.max(2,Math.round(G/.72));for(let P=0;P<=k;P++)this.beam(U(t,e,P/k),U(s,n,P/k),.13,"#8c6844");for(let P of[.04,.5])this.beam(U(t,s,P),U(e,n,P),.12,"#7a5a3c");return}o=pe(o);let l=(U,G,k)=>[U[0]+(G[0]-U[0])*k,U[1]+(G[1]-U[1])*k,U[2]+(G[2]-U[2])*k],A=c.sag||0,h=ni(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(ni(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),u=(U,G)=>[U[0]+h.x*G,U[1]+h.y*G,U[2]+h.z*G],f=this.mat??o.m??0,d=f===ge.saz,m=this.sc(),p=Ja[f]/m,g=(c.th||(d?.17:.075))/Math.sqrt(m),I=(U,G)=>{let k=l(l(t,e,U),l(s,n,U),G);return u(k,-A*Math.sin(G*Math.PI))},x=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),y=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),M=Math.max(2,Math.round(x/(p*.25))),B=Math.max(1,Math.round(y/1.1)),C=this.kind,v=Math.floor(this.q()*4)*.25,T=this.q()*5,R=d?.05:.014;this.kind=c.kind??(d?3:1);for(let U=0;U<M;U++){let G=U/M,k=Math.min(1,(U+1.06)/M),P=Array.from({length:B+1},()=>(this.q()-.5)*2*R/x),K=v+U*.25;for(let nt=0;nt<B;nt++){let N=nt/B,$=(nt+1)/B,j=u(I(N,Math.max(0,G+P[nt])),g),rt=u(I($,Math.max(0,G+P[nt+1])),g),ut=u(I($,k),.005),dt=u(I(N,k),.005),Ft=T+N*y/p,H=T+$*y/p;this.quad(j,rt,ut,dt,o,0,[[Ft,K],[H,K],[H,K+.265],[Ft,K+.265]]);let Et=u(j,-g-.05),Qt=u(rt,-g-.05);this.quad(Et,Qt,rt,j,qc(o,d?.62:.5),0,[[Ft,K-.05],[H,K-.05],[H,K+.02],[Ft,K+.02]])}}if(c.ice!==0&&y>1.2){let U=Math.round(y/.42);this.kind=6,this.with(ge.duz,()=>{for(let G=0;G<U;G++){if(this.q()<.4)continue;let k=(G+this.q())/U,P=u(I(Math.min(.98,k),0),g*.3),K=(.22+this.q()*.5)/m,nt=.055/m,N=pe("#cfe6f2"),$=[0,2.1,4.2].map(rt=>[P[0]+Math.cos(rt)*nt,P[1]-.02,P[2]+Math.sin(rt)*nt]),j=[P[0],P[1]-K,P[2]];for(let rt=0;rt<3;rt++)this.tri($[rt],$[(rt+1)%3],j,N)}})}this.kind=C,this.with(ge.ahsap,()=>this.quad(u(s,-.04),u(n,-.04),u(e,-.04),u(t,-.04),"#3a2a1c")),this.kind=C}gable(t,e,n,s,r,a,o,c={}){let l=c.e??.35,A=s/2+(c.ex??l),h=r/2+l,u=e-a*l/(r/2),f=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),d=e+a,m=c.tw||.42,p=c.lift||0;this.push(t,0,n),this.slope([-A,u,h],[A,u,h],[A,d,0],[-A,d,0],f,m,o,c),this.slope([A,u,-h],[-A,u,-h],[-A,d,0],[A,d,0],f,m,o,c);let g=pe(c.trim||"#5b3a1e");Yc.has(g.m)&&(g=pe("#8a6544"));for(let I of[-1,1])for(let x of[-1,1])this.beam([I*(A+.03),u-.06,x*(h+.03)],[I*(A+.03),d+.08,0],.16,g,{d:.2});if(this.beam([-A-.08,d+.1,0],[A+.08,d+.1,0],.24,g),c.bat){let I=Math.max(2,Math.round(s/2));for(let x=1;x<I;x++)for(let y of[-1,1])this.beam([-s/2+x*s/I,u+.12,y*(h+.02)],[-s/2+x*s/I,d+.13,0],.13,g,{d:.16})}if(pe(o).m===ge.saz&&c.pole!==0){let I=Math.max(2,Math.round(s/1.3));for(let x=0;x<I;x++){let y=-s/2+(x+.5)*s/I;for(let M of[-1,1])this.beam([y-.1*M,d+.42,-.26*M],[y+.1*M,d-a*.34,M*h*.36+.1*M],.09,g,{n:5})}}this.pop()}vault(t,e,n,s,r,a,o,c){o=pe(o),this.push(t,e,n);let l=9,A=(m,p=0)=>{let g=Math.PI*(1-m/l);return[Math.cos(g)*(r/2+p),Math.pow(Math.sin(g),.8)*(a+p)]},h=s/2+.35,u=Ja[o.m??0]/this.sc(),f=Math.max(1,Math.round(s/1.1));if(!this.skel){let m=this.kind;this.kind=3;let p=0;for(let g=0;g<l;g++){let[I,x]=A(g),[y,M]=A(g+1),B=Math.hypot(y-I,M-x)/u;for(let C=0;C<f;C++){let v=-h+C/f*2*h,T=-h+(C+1)/f*2*h;g<l/2?this.quad([v,x,I],[v,M,y],[T,M,y],[T,x,I].slice(),o,0,[[v/u,p],[v/u,p+B],[T/u,p+B],[T/u,p]]):this.quad([v,x,I],[v,M,y],[T,M,y],[T,x,I],o,0,[[v/u,p+B],[v/u,p],[T/u,p],[T/u,p+B]])}p+=B}this.kind=m}let d=Math.max(2,Math.round(s/1.5));for(let m=0;m<=d;m++){let p=-h+m/d*2*h;for(let g=0;g<l;g++){let I=A(g,.06),x=A(g+1,.06);this.beam([p,I[1],I[0]],[p,x[1],x[0]],m%d?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let m of[2.5,6.5]){let p=A(m,.07);this.beam([-h,p[1],p[0]],[h,p[1],p[0]],.1,c)}this.pop()}vfill(t,e,n,s,r,a,o){a=pe(a);let l=A=>{let h=Math.PI*(1-A/9);return[t,e+Math.pow(Math.sin(h),.8)*r,n+Math.cos(h)*s/2]};for(let A=0;A<9;A++){let h=l(A),u=l(A+1);this.tri([t,e,n],u,h,a),this.tri([t,e,n],h,u,a)}}gfill(t,e,n,s,r,a,o){let c=[t,e,n-s/2],l=[t,e,n+s/2],A=[t,e+r,n];o>0?this.tri(l,c,A,pe(a)):this.tri(c,l,A,pe(a))}croof(t,e,n,s,r,a,o,c={}){if(o=pe(o),this.skel){r*=o.m===ge.saz?1.05:1.45;let M=c.n||10,B=c.rot||0,C=Math.max(.05,c.r1||0),v=(T,R)=>[t+Math.sin(T)*(s+(C-s)*R),e+r*R,n+Math.cos(T)*(s+(C-s)*R)];for(let T=0;T<M;T++){let R=T/M*6.2832+B,U=(T+1)/M*6.2832+B;this.beam(v(R,0),v(R,1),.13,"#8c6844");for(let G of[0,.5])this.beam(v(R,G),v(U,G),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,A=l===ge.saz,h=this.sc(),u=Ja[l]/h;r*=A?1.05:1.45;let f=c.r1||0,d=Math.max(2,Math.round(Math.hypot(s-f,r)/(u*.25))),m=this.kind,p=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,I=A?.16:.07,x=A?.05:.01;this.kind=A?3:1;let y=M=>f+(s-f)*(c.bell?Math.pow(1-M,A?1.25:1.12):1-M);for(let M=0;M<d;M++){let B=M/d,C=Math.min(1,(M+1.05)/d),v=y(B)+I,T=y(C),R=Math.max(1,Math.round(6.2832*(v+T)/2/u*2)/2),U=Array.from({length:p},()=>(this.q()-.5)*2*x),G=M%4*.25,k=this.q();for(let P=0;P<p;P++){let K=P/p*6.2832+g,nt=(P+1)/p*6.2832+g,N=(H,Et,Qt)=>[t+Math.sin(H)*Et,Qt,n+Math.cos(H)*Et],$=U[P],j=U[(P+1)%p],rt=N(K,v+$,e+r*B+I*.5),ut=N(nt,v+j,e+r*B+I*.5),dt=k+P/p*R,Ft=k+(P+1)/p*R;this.quad(rt,ut,N(nt,T,e+r*C+.01),N(K,T,e+r*C+.01),o,0,[[dt,G],[Ft,G],[Ft,G+.262],[dt,G+.262]]),this.quad(N(K,v-.1,e+r*B-.07),N(nt,v-.1,e+r*B-.07),ut,rt,qc(o,A?.62:.5),0,[[dt,G-.05],[Ft,G-.05],[Ft,G+.02],[dt,G+.02]])}}this.kind=m}done(){let t=new ci;return t.setAttribute("position",new Ke(this.p,3)),t.setAttribute("normal",new Ke(this.n,3)),t.setAttribute("color",new Ke(this.c,3)),t.setAttribute("fx",new Ke(this.a,3)),t.setAttribute("uvm",new Ke(this.uv,3)),t.computeBoundingSphere(),t}};var QA=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var FA=[[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.824,.903,.551,.074],[.698,.894,.497,.065],[.64,.971,.517,.045],[.602,.916,.551,.078],[.971,1.001,.671,.087],[.942,1.02,.528,.042],[.948,1.108,.248,.052],[.971,1.31,.556,.164],[.971,1.153,.63,.121],[.971,2.187,.449,.318],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.766,1.052,.506,.102],[.971,1.433,.477,.142],[.884,.957,.512,.033],[.971,1.099,.506,.086],[.58,.942,.497,.04],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.807,.969,.535,.085],[.886,.971,.519,.18],[.783,.987,.49,.049],[.701,1.027,.477,.105],[.824,.924,.441,.05],[.971,1.067,.51,.07],[.971,1.014,.422,.066],[.649,.912,.5,.044],[.83,1.091,.301,.081],[.676,.96,.459,.048]];var Jc=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let n=this.workersResolve[t];if(n&&n(e),this.queue.length){let{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{let s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}};var sr=class{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let n=this._offset,s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}},nx=new Uint8Array([0]),Ni=[171,75,84,88,32,50,48,187,13,10,26,10];function lf(i){return new TextDecoder().decode(i)}function Af(i){let t=new Uint8Array(i.buffer,i.byteOffset,Ni.length);if(t[0]!==Ni[0]||t[1]!==Ni[1]||t[2]!==Ni[2]||t[3]!==Ni[3]||t[4]!==Ni[4]||t[5]!==Ni[5]||t[6]!==Ni[6]||t[7]!==Ni[7]||t[8]!==Ni[8]||t[9]!==Ni[9]||t[10]!==Ni[10]||t[11]!==Ni[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new sr(i,Ni.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32(),e.levelCount=s._nextUint32(),e.supercompressionScheme=s._nextUint32();let r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),c=s._nextUint32(),l=s._nextUint64(),A=s._nextUint64(),h=3*Math.max(e.levelCount,1)*8,u=new sr(i,Ni.length+n,h,!0);for(let ut=0,dt=Math.max(e.levelCount,1);ut<dt;ut++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});let f=new sr(i,r,a,!0);f._skip(4);let d=f._nextUint16(),m=f._nextUint16(),p=f._nextUint16(),g=f._nextUint16(),I={vendorId:d,descriptorType:m,versionNumber:p,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},x=(g/4-6)/4;for(let ut=0;ut<x;ut++){let dt={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&dt.channelType?(dt.sampleLower=f._nextInt32(),dt.sampleUpper=f._nextInt32()):(dt.sampleLower=f._nextUint32(),dt.sampleUpper=f._nextUint32()),I.samples[ut]=dt}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(I);let y=new sr(i,o,c,!0);for(;y._offset<c;){let ut=y._nextUint32(),dt=y._scan(ut),Ft=lf(dt);if(e.keyValue[Ft]=y._nextUint8Array(ut-dt.byteLength-1),Ft.match(/^ktx/i)){let H=lf(e.keyValue[Ft]);e.keyValue[Ft]=H.substring(0,H.lastIndexOf("\0"))}y._skip(ut%4?4-ut%4:0)}if(A<=0)return e;let M=new sr(i,l,A,!0),B=M._nextUint16(),C=M._nextUint16(),v=M._nextUint32(),T=M._nextUint32(),R=M._nextUint32(),U=M._nextUint32(),G=[];for(let ut=0,dt=Math.max(e.levelCount,1);ut<dt;ut++)G.push({imageFlags:M._nextUint32(),rgbSliceByteOffset:M._nextUint32(),rgbSliceByteLength:M._nextUint32(),alphaSliceByteOffset:M._nextUint32(),alphaSliceByteLength:M._nextUint32()});let k=l+M._offset,P=k+v,K=P+T,nt=K+R,N=new Uint8Array(i.buffer,i.byteOffset+k,v),$=new Uint8Array(i.buffer,i.byteOffset+P,T),j=new Uint8Array(i.buffer,i.byteOffset+K,R),rt=new Uint8Array(i.buffer,i.byteOffset+nt,U);return e.globalData={endpointCount:B,selectorCount:C,imageDescs:G,endpointsData:N,selectorsData:$,tablesData:j,extendedData:rt},e}var Xa,ke,sa,Pn,LA={env:{emscripten_notify_memory_growth:i=>{sa=new Uint8Array(ke.exports.memory.buffer),Pn=new DataView(sa.buffer)}}},uf=class{init(){return Xa||(typeof fetch<"u"?Xa=fetch(`data:application/wasm;base64,${hf}`).then(i=>i.arrayBuffer()).then(i=>WebAssembly.instantiate(i,LA)).then(this._init):Xa=WebAssembly.instantiate(Buffer.from(hf,"base64"),LA).then(this._init),Xa)}_init(i){ke=i.instance,LA.env.emscripten_notify_memory_growth(0)}decode(i,t=0){if(!ke)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=i.byteLength,n=ke.exports.malloc(e);if(sa.set(i,n),t===0&&(t=Number(ke.exports.ZSTD_findDecompressedSize(n,e))),t===-1){ke.exports.free(n);let o=[];for(let h of this.decodeStreaming([i]))o.push(h);if(o.length===1)return o[0];let c=o.reduce((h,u)=>h+u.byteLength,0),l=new Uint8Array(c),A=0;for(let h of o)l.set(h,A),A+=h.byteLength;return l}let s=ke.exports.malloc(t),r=ke.exports.ZSTD_decompress(s,t,n,e),a=sa.slice(s,s+r);return ke.exports.free(n),ke.exports.free(s),a}*decodeStreaming(i){if(!ke)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=ke.exports.ZSTD_DStreamInSize(),e=ke.exports.malloc(t),n=ke.exports.ZSTD_DStreamOutSize(),s=ke.exports.malloc(n),r=ke.exports.ZSTD_createDCtx(),a=4,o=4,c=ke.exports.malloc(12),l=ke.exports.malloc(12),A=0;for(let h of i){let u=ke.exports.malloc(h.byteLength);for(sa.set(h,u),Pn.setInt32(c,u,!0),Pn.setInt32(c+a,h.byteLength,!0),Pn.setInt32(c+a+o,0,!0);Pn.getUint32(c+a+o,!0)<Pn.getUint32(c+a,!0);){Pn.setInt32(l,s,!0),Pn.setInt32(l+a,n,!0),Pn.setInt32(l+a+o,0,!0),A=ke.exports.ZSTD_decompressStream(r,l,c);let f=Pn.getUint32(l+a+o,!0);yield sa.slice(s,s+f)}ke.exports.free(u)}if(ke.exports.ZSTD_freeDCtx(r),ke.exports.free(e),ke.exports.free(s),ke.exports.free(c),ke.exports.free(l),A!==0)throw new Error("Incomplete stream, more data expected.")}},hf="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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";var ff="display-p3",df="display-p3-linear";var cx={...ue.spaces[Ve],outputColorSpaceConfig:{drawingBufferColorSpace:Ve,toneMappingMode:"extended"}};var D1=new URL("../libs/basis/basis_transcoder.wasm",location.href).toString(),Q1=new URL("../libs/basis/basis_transcoder.js",location.href).toString(),NA=new WeakMap,UA=0,PA,ns=class i extends Ks{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Jc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new Ys(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new Ys(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=t.loadAsync(Q1),s=e.loadAsync(D1)):(t.setPath(this.transcoderPath),n=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),s=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,a])=>{let o=i.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(i.EngineFormat),"let _EngineType = "+JSON.stringify(i.EngineType),"let _TranscoderFormat = "+JSON.stringify(i.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(i.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let l=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),l})}),UA>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),UA++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new Ys(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(NA.has(t))return NA.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){let{type:n,error:s,data:{faces:r,width:a,height:o,format:c,type:l,dfdFlags:A}}=t;if(n==="error")return Promise.reject(s);let h;if(e.faceCount===6)h=new Nr(r,c,l);else{let u=r[0].mipmaps;h=e.layerCount>1?new Sa(u,a,o,e.layerCount,c,l):new ms(u,a,o,c,l)}return h.minFilter=r[0].mipmaps.length===1?Re:Xe,h.magFilter=Re,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=sd(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let n=Af(new Uint8Array(t)),s=n.vkFormat===1000066e3&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===0||s&&!this.workerConfig.astcHDRSupported))return N1(n);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(c=>this._createTextureFrom(c.data,n));return NA.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),UA--}};ns.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};ns.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};ns.EngineFormat={RGBAFormat:Pe,RGBA_ASTC_4x4_Format:es,RGB_BPTC_UNSIGNED_Format:Xr,RGBA_BPTC_Format:ws,RGBA_ETC2_EAC_Format:tr,RGBA_PVRTC_4BPPV1_Format:Ss,RGBA_S3TC_DXT5_Format:ts,RGB_ETC1_Format:Yr,RGB_ETC2_Format:$s,RGB_PVRTC_4BPPV1_Format:Kr,RGBA_S3TC_DXT1_Format:$n};ns.EngineType={UnsignedByteType:ie,HalfFloatType:je,FloatType:li};ns.BasisWorker=function(){let i,t,e,n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(d){let m=d.data;switch(m.type){case"init":i=m.config,o(m.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:I,height:x,hasAlpha:y,format:M,type:B,dfdFlags:C}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:I,height:x,hasAlpha:y,format:M,type:B,dfdFlags:C}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function o(d){t=new Promise(m=>{e={wasmBinary:d,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(d){let m=new e.KTX2File(new Uint8Array(d));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=a.UASTC;else if(m.isETC1S())g=a.ETC1S;else if(m.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let I=m.getWidth(),x=m.getHeight(),y=m.getLayers()||1,M=m.getLevels(),B=m.getFaces(),C=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:T,engineFormat:R,engineType:U}=h(g,I,x,C);if(!I||!x||!M)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let G=[],k=[];for(let P=0;P<B;P++){let K=[];for(let nt=0;nt<M;nt++){let N=[],$,j;for(let ut=0;ut<y;ut++){let dt=m.getImageLevelInfo(nt,ut,P);P===0&&nt===0&&ut===0&&(dt.origWidth%4!==0||dt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),M>1?($=dt.origWidth,j=dt.origHeight):($=dt.width,j=dt.height);let Ft=new Uint8Array(m.getImageTranscodedSizeInBytes(nt,ut,0,T)),H=m.transcodeImage(Ft,nt,ut,P,T,0,-1,-1);if(U===s.HalfFloatType&&(Ft=new Uint16Array(Ft.buffer,Ft.byteOffset,Ft.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!H)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(Ft)}let rt=f(N);K.push({data:rt,width:$,height:j}),k.push(rt.buffer)}G.push({mipmaps:K,width:I,height:x,format:R,type:U})}return p(),{faces:G,buffers:k,width:I,height:x,hasAlpha:C,dfdFlags:v,format:R,type:U}}let l=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[a.ETC1S]:l.filter(d=>d.basisFormat.includes(a.ETC1S)).sort((d,m)=>d.priorityETC1S-m.priorityETC1S),[a.UASTC]:l.filter(d=>d.basisFormat.includes(a.UASTC)).sort((d,m)=>d.priorityUASTC-m.priorityUASTC),[a.UASTC_HDR]:l.filter(d=>d.basisFormat.includes(a.UASTC_HDR)).sort((d,m)=>d.priorityHDR-m.priorityHDR)};function h(d,m,p,g){let I=A[d];for(let x=0;x<I.length;x++){let y=I[x];if(y.if&&!i[y.if]||!y.basisFormat.includes(d)||g&&y.transcoderFormat.length<2||y.needsPowerOfTwo&&!(u(m)&&u(p)))continue;let M=y.transcoderFormat[g?1:0],B=y.engineFormat[g?1:0],C=y.engineType[0];return{transcoderFormat:M,engineFormat:B,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(d){return d<=2?!0:(d&d-1)===0&&d!==0}function f(d){if(d.length===1)return d[0];let m=0;for(let I=0;I<d.length;I++){let x=d[I];m+=x.byteLength}let p=new Uint8Array(m),g=0;for(let I=0;I<d.length;I++){let x=d[I];p.set(x,g),g+=x.byteLength}return p}};var F1=new Set([Pe,Zs,Hi,cn]),L1=new Set([91]),kA={109:Pe,103:Hi,100:cn,97:Pe,83:Hi,76:cn,91:Pe,43:Pe,37:Pe,22:Hi,16:Hi,15:cn,9:cn,123:Zs,122:Zs,152:tr,148:$s,153:Wr,154:qr,155:er,156:Jr,1000066e3:es,158:es,157:es,1000066004:bs,166:bs,165:bs,134:$n,133:$n,132:vs,131:vs,138:ts,137:ts,140:jr,139:Zr,142:$r,141:ir,146:ws,145:ws,1000054005:Ss,1000054001:Ss,1000054004:js,1000054e3:js},rr={109:li,103:li,100:li,97:je,83:je,76:je,91:jn,43:ie,37:ie,22:ie,16:ie,15:ie,9:ie,123:Hr,122:Vr,152:ie,148:ie,153:ie,154:ie,155:ie,156:ie,1000066e3:je,158:ie,157:ie,1000066004:je,166:ie,165:ie,134:ie,133:ie,132:ie,131:ie,138:ie,137:ie,140:ie,139:ie,142:ie,141:ie,146:ie,145:ie,1000054005:ie,1000054001:ie,1000054004:ie,1000054e3:ie};async function N1(i){let{vkFormat:t}=i;if(kA[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);rr[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;i.supercompressionScheme===2&&(PA||(PA=new Promise((a,o)=>{let c=new uf;c.init().then(()=>a(c),o)})),e=await PA);let n=[];for(let a=0;a<i.levels.length;a++){let o=Math.max(1,i.pixelWidth>>a),c=Math.max(1,i.pixelHeight>>a),l=i.pixelDepth?Math.max(1,i.pixelDepth>>a):0,A=i.levels[a],h;if(i.supercompressionScheme===0)h=A.levelData;else if(i.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;rr[t]===li?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):rr[t]===je||rr[t]===jn?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):rr[t]===Hr||rr[t]===Vr?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:o,height:c,depth:l})}let s=i.levelCount===0||n.length>1,r;if(F1.has(kA[t]))r=i.pixelDepth===0?new Cn(n[0].data,i.pixelWidth,i.pixelHeight):new Fr(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?zr:Ue,r.magFilter=Ue,r.generateMipmaps=i.levelCount===0,r.normalized=L1.has(t);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){let a=[];for(let o=0;o<6;o++){let c=[];for(let l of n){let A=l.data.length/6;c.push({data:l.data.subarray(o*A,(o+1)*A),width:l.width,height:l.height})}a.push({mipmaps:c,width:i.pixelWidth,height:i.pixelHeight})}r=new Nr(a)}else r=new ms(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Xe:Re,r.magFilter=Re}return r.type=rr[t],r.format=kA[t],r.colorSpace=sd(i),r.needsUpdate=!0,r}function sd(i){let t=i.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?Ve:Gs:t.colorPrimaries===10?t.transferFunction===2?ff:df:t.colorPrimaries===0?Ci:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Ci)}var Za=null,U1=i=>{if(Za)return Za;let t=document.createElement("canvas").getContext("webgl2");if(!t)throw new Error("webgl2 yok");let e=s=>!!t.getExtension(s);Za=new ns().setTranscoderPath(i+"basis/").setWorkerLimit(2),Za.workerConfig={astcSupported:e("WEBGL_compressed_texture_astc"),astcHDRSupported:!1,etc1Supported:e("WEBGL_compressed_texture_etc1"),etc2Supported:e("WEBGL_compressed_texture_etc"),dxtSupported:e("WEBGL_compressed_texture_s3tc")&&e("WEBGL_compressed_texture_s3tc_srgb"),bptcSupported:e("EXT_texture_compression_bptc"),pvrtcSupported:e("WEBGL_compressed_texture_pvrtc")||e("WEBKIT_WEBGL_compressed_texture_pvrtc")};let n=t.getExtension("WEBGL_lose_context");return n&&n.loseContext(),Za},ra=i=>!!i&&typeof WebAssembly=="object"&&typeof Worker=="function",Rs=async(i,t,e,n=!0)=>{let s=await new Promise((r,a)=>{let o=setTimeout(()=>a(new Error("s\xFCre doldu: "+t)),25e3);U1(i).load(i+t+".ktx2?v="+e,c=>{clearTimeout(o),r(c)},void 0,c=>{clearTimeout(o),a(c)})});return s.wrapS=s.wrapT=Xi,s.magFilter=Re,s.minFilter=Xe,s.anisotropy=globalThis.ANI||4,s.colorSpace=n?Ve:Ci,s.needsUpdate=!0,s};var ja={},ar={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},or={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},$a={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};or.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];or.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];or.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];or.kart=[["kar0","kar1"],["#ffffff"]];function Zc(i,t,e,n,s,r,a){let o=[],c=(l,A,h,u,f)=>{for(let d=0;d<A;d++){let m=d*2.4+r()*1.2,p=h*s*Math.sqrt((d+.15)/A),g=t+Math.cos(m)*p,I=n+Math.sin(m)*p,x=s*u*(1-.5*d/A)*(.85+r()*.3);o.push([l,g,(a?a(g,I):e)-x*f,I,x,1,1])}};return i==="kayalar"?c("kaya3",5,.42,.42,.12):i==="kutukler"?c("kutuk",3,.16,1,0):i==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):i==="buz"||i==="cukur"?c("buzk",4,.36,.5,.16):c("kart",i==="yigin"?1:2,.3,1.15,0),o}var Xc=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],zA={};function jc(i,t){let e=i+(t?"c":"");if(zA[e])return zA[e];let n=ja[Xc[i][0]].clone();return n.scale(Xc[i][1],Xc[i][1],Xc[i][1]),t&&n.attributes.kat.array.fill(15),zA[e]=n}var to={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},rd=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,ad=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,od="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",HA=i=>{let t=new Bi({color:"#fff",side:Le,alphaTest:.5,alphaToCoverage:!0,blending:ys,blendEquation:tn,blendSrc:Dn,blendDst:Bs,blendSrcAlpha:Bs,blendDstAlpha:Dn});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,ar,i?{uS:i}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",rd).replace("#include <begin_vertex>",ad).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+od).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},VA=HA(),KA=HA({value:1}),YA=HA({value:0}),cr=new Xn({depthPacking:ta,side:Le});cr.onBeforeCompile=i=>{Object.assign(i.uniforms,ar),i.vertexShader=i.vertexShader.replace("#include <common>",rd).replace("#include <begin_vertex>",ad),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+od).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};cr.customProgramCacheKey=()=>"dogad";var P1=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("doku y\xFCklenemedi: "+i)),n.src=i}),k1=null;function cd(i,t,e,n=1){return k1||=(async()=>{ar.uT=e.time,ar.uS=e.snow,ar.uN=e.night;let[s,r]=await Promise.all([(ra(n)?Rs(i,"doga",t):Promise.reject()).catch(h=>(h&&console.warn("HD a\u011Fa\xE7 dokusu a\xE7\u0131lamad\u0131",h),null)),fetch(i+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);if(s)ar.tD.value=s;else{let h=await P1(i+"doga.webp?v="+t),u=n?512:256,f=document.createElement("canvas"),d=f.getContext("2d",{willReadFrequently:!0}),m=h.naturalWidth/8,p=new Uint8Array(u*u*4*16);f.width=f.height=u;for(let I=0;I<16;I++){let x=Math.floor(I/4)*m,y=I%4*m;d.drawImage(h,y+4*m,x,m,m,0,0,u,u);let M=d.getImageData(0,0,u,u).data;d.drawImage(h,y,x,m,m,0,0,u,u);let B=d.getImageData(0,0,u,u).data;for(let C=0;C<u*u*4;C+=4)B[C+3]=M[C];p.set(B,I*u*u*4)}let g=new In(p,u,u,16);g.format=Pe,g.colorSpace=Ve,g.wrapS=g.wrapT=Xi,g.minFilter=Xe,g.magFilter=Re,g.generateMipmaps=!0,g.anisotropy=4,g.needsUpdate=!0,ar.tD.value=g}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),A=4+c;for(let h in l){let[u,f]=l[h],d=new Float32Array(u*3),m=new Float32Array(u*3),p=new Float32Array(u),g=new Float32Array(u),I=new Float32Array(u*2);for(let M=0;M<u;M++,A+=16){for(let B=0;B<3;B++)d[M*3+B]=o.getInt16(A+B*2,!0)/16e3,m[M*3+B]=o.getInt8(A+8+B)/127;g[M]=o.getInt16(A+6,!0),p[M]=a[A+11]/255,I[M*2]=o.getInt16(A+12,!0)/2700,I[M*2+1]=o.getInt16(A+14,!0)/2700}let x=new Uint16Array(f);for(let M=0;M<f;M++,A+=2)x[M]=o.getUint16(A,!0);f*2%4&&(A+=2);let y=new ci;y.setAttribute("position",new Te(d,3)),y.setAttribute("normal",new Te(m,3)),y.setAttribute("uv",new Te(I,2)),y.setAttribute("kat",new Te(g,1)),y.setAttribute("ao",new Te(p,1)),y.setIndex(new Te(x,1)),ja[h]=y}for(let[h,u]of[["buz0","kaya1"],["buz1","sivri1"]])(ja[h]=ja[u].clone()).attributes.kat.array.fill(14)})()}function lr(i,t,e=!0,n=VA){let s={},r=[],a=new le,o=new Ye,c=new X(0,1,0),l=new Tt;for(let A of i){let h=or[A[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([A,h[1][Math.floor(t()*h[1].length)]])}for(let A in s){let h=new ji(ja[A],n,s[A].length);s[A].forEach(([u,f],d)=>{let m=u[4],p=.92+t()*.18;h.setMatrixAt(d,a.compose(new X(u[1],u[2],u[3]),o.setFromAxisAngle(c,t()*6.283),new X(m*p,m,m*p))),h.setColorAt(d,l.set(f).multiplyScalar((u[6]??1)*1.15))}),h.customDepthMaterial=cr,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}var $c={},ld={},hd="",ud="",fd=(i,t)=>{hd=i,ud=t},WA=class{constructor(t,e){Object.assign(this,structuredClone(t.meta)),this.G=e,this.subs=(t.meta.subs||[]).map((n,s)=>({g:{done:()=>Ad(e[s+1])},p:new X(...n.p),ax:n.ax,sp:n.sp,m:new le().fromArray(n.m)})),this.oak||delete this.oak}done(){return Ad(this.G[0])}},Ad=i=>{let t=new ci;for(let e in i.a)t.setAttribute(e,new Te(i.a[e][0],i.a[e][1],i.a[e][2]));return t.setIndex(new Te(i.i,1)),t.boundingSphere=i.bs.clone(),i.m>i.a0&&(t.userData.lod=[i.a0,i.m-i.a0]),t.setDrawRange(0,i.a0),t},JA=(i,t)=>i.traverse(e=>{let n=e.geometry&&e.geometry.userData.lod;n&&(t?e.geometry.setDrawRange(n[0],n[1]):e.geometry.setDrawRange(0,n[0]))});function O1(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=new Uint8Array(i),r=e.P.map(a=>{let o=a.v,c=T=>{let R=[];for(let U=0;U<T;U++){let G=new Int16Array(o),k=0;for(let P=0;P<o;P++)G[P]=k=k+s[n+P]+(s[n+o+P]<<8)<<16>>16;n+=2*o,R.push(G)}return R},l=T=>{let R=[];for(let U=0;U<T;U++){let G=new Uint8Array(o),k=0;for(let P=0;P<o;P++)G[P]=k=k+s[n+P]&255;n+=o,R.push(G)}return R},A=c(3),h=l(3),u=l(3),f=s.subarray(n,n+=o),d=l(3),m=c(2),p=a.i,g=o>65535?new Uint32Array(p):new Uint16Array(p);for(let T=0,R=-1;T<p;T++){let U=s[n+T]|s[n+p+T]<<8|s[n+2*p+T]<<16,G=R+1-(U>8388607?U-16777216:U);g[T]=G,G>R&&(R=G)}n+=3*p;let I=new Float32Array(o*3),x=new Int8Array(o*4),y=new Float32Array(o*3),M=new Float32Array(o*3),B=new Float32Array(o*3);for(let T=0;T<o;T++){for(let R=0;R<3;R++){let U=T*3+R;I[U]=A[R][T]*a.s,x[T*4+R]=h[R][T];let G=u[R][T]/255;y[U]=G*G*1.6,M[U]=R<2?d[R][T]/100:d[R][T]}B[T*3]=m[0][T]*a.us,B[T*3+1]=m[1][T]*a.us,B[T*3+2]=f[T]}let C={a:{position:[I,3],normal:[x,4,!0],color:[y,3],fx:[M,3],uvm:[B,3]},i:g,a0:a.a??p,m:p},v=new ci;return v.setAttribute("position",new Te(I,3)),v.computeBoundingSphere(),C.bs=v.boundingSphere,C});return{h:e,G:r}}var qA=0,dd=i=>{qA++;try{return i()}finally{qA--}},aa=i=>{if(globalThis.HAM||qA)return null;let t=$c[i];return t?new WA(t.h,t.G):null},XA=i=>!!$c[i],ZA=i=>Promise.all([...new Set(i)].map(t=>$c[t]||(ld[t]||=(async()=>{try{let e=await fetch(hd+"y/"+t+".y?v="+ud);if(!e.ok)throw new Error(e.status);let n=await e.arrayBuffer();new Uint8Array(n,0,2)[0]===31&&(n=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),$c[t]=O1(n)}catch(e){console.warn("yap\u0131 gelmedi",t,e.message||e),setTimeout(()=>delete ld[t],15e3)}})())));_i("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");_i("tas","#949b9f","#7b8287","#949a8e","#7a8073");_i("arduvaz","#5a6a80","#6d747b");_i("padavra","#7d6246","#b9714f","#a9684a","#c07a57");_i("saz","#b0955f","#9c8656","#a78c55");_i("kumtasi","#e0c49c","#dbbd92","#bf7a60");_i("siva","#ddd3b6","#d9cdae");_i("turkuaz","#3f9f9d");_i("toprakis","#c98467");_i("saz","#c2a158","#c4a55c");_i("arduvaz","#3b8a8c");_i("siva","#c98a6c");_i("kumtasi","#a2614a");_i("kaya","#ab6a50","#9c644c","#94604a","#93604a");_i("altin","#d6a748","#b97f4e");_i("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");_i("kabuk","#6e5539");var ss=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],It=Math.PI;var en=i=>i<1?0:i<4?1:i<8?2:i<13?3:i<18?4:5,ln=(i,t)=>t<2?i.low:t<3?i.low2:i.roof,qt=(i,t,e=1)=>{let n=[...pe(i)].map(s=>s*e);return n.m=t==null?pe(i).m:ge[t],n};var V={arch(i,t,e,n,s,r,a,o,c={}){i.push(t,e,n,a);let l=8,A=r-s/2,h=[];for(let f=0;f<=l;f++){let d=It-f/l*It;h.push([Math.cos(d)*s/2,A+Math.sin(d)*s/2*(c.pt||1),0])}let u=i.em;i.em=c.em||0,o=pe(o),i.quad([-s/2,0,0],[s/2,0,0],[s/2,A,0],[-s/2,A,0],o);for(let f=0;f<l;f++)i.tri([0,A,0],h[f+1],h[f],o);if(i.em=u,c.fr){let f=pe(c.fr),d=c.fw||.1;for(let m=0;m<l;m++)i.beam([h[m][0]*1.08,A+(h[m][1]-A)*1.08,0],[h[m+1][0]*1.08,A+(h[m+1][1]-A)*1.08,0],d,f);for(let m of[-1,1])i.beam([m*s*.54,0,0],[m*s*.54,A,0],d,f)}i.pop()},win(i,t,e,n,s,r,a,o=.5,c=.62){if(e===1&&ae.sPen)return i.kit("sPen",n,s+.02,r,a,[o*.98,c*1.02,.85],{siva:qt(t.wall,"siva",1.12)});if(e===2&&ae.Window_Wide_Round1){let A=o/1.2,h=c/1.45;return i.kit("Window_Wide_Round1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[A,h,.6])}if(e===0&&ae.Window_Wide_Flat1){let A=o/1.25,h=c/1.4;return i.kit("Window_Wide_Flat1",n+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[A,h,.5])}if(e===1)return V.arch(i,n,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){V.arch(i,n,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),i.push(n,s,r+0,a),i.em=1.5;let A="#3fae52",h=o*.22;i.beam([0,.08,.03],[0,c*1.05,.03],.045,A),i.beam([0,c*.8,.03],[h,c*.55,.03],.04,A),i.beam([0,c*.55,.03],[-h,c*.3,.03],.04,A),i.beam([0,c*.55,.03],[-h,c*.8,.03],.04,A),i.beam([0,c*.3,.03],[h,c*.12,.03],.04,A),i.em=0,i.pop();return}i.push(n,s,r,a),i.em=1,i.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),i.em=0;let l=e===2?t.trim:t.dark;for(let A of[-1,1])i.box(A*o/2,-.04,.03,.08,c+.08,.1,l);i.box(0,-.08,.04,o+.2,.09,.16,l),i.box(0,c,.04,o+.2,.09,.14,l),i.box(0,0,.03,.05,c,.05,l),i.beam([0,.05,.04],[0,c-.05,.04],.04,l),i.pop()},door(i,t,e,n,s,r,a,o=.9,c=1.35){if(e===1&&ae.sKapi){let l=o/1.2;return i.kit("sKapi",n,s,r-.06,a,[l*.92,c*1.05/2.1,.62],{siva:qt(t.wall,"siva",1.1),ahsap:qt("#6b4426","ahsap")})}if(e!==1&&ae.Door_1_Round){let l=o/1.12,A=c/2.25;i.push(n,s,r,a),i.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,A,.6]),i.kit("Door_1_Round",-.51*l,0,.04,0,[l,A,.6]),i.pop();return}if(e===1){V.arch(i,n,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}i.push(n,s,r,a);for(let l=0;l<4;l++)i.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])i.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);i.box(0,c,.06,o+.42,.17,.2,t.dark),i.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),i.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),i.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),i.pop()},steps(i,t,e,n,s,r){for(let a=0;a<s;a++)i.box(t,0,e+(s-a)*.28-.14,n,.16*(a+1),.3,r,{j:.08})},banner(i,t,e,n,s=3.2,r=1,a=0){i.beam([e,a,n],[e,a+s,n],.11,t.dark,{n:5}),i.ball(e,a+s+.06,n,.1,t.trim,{d:0}),i.beam([e-.42*r,a+s-.15,n+.02],[e+.42*r,a+s-.15,n+.02],.07,t.dark),V.cloth(i,e,a+s-.18,n+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(i,t,e,n,s,r,a,o){let l=i.kind;i.kind=0;for(let A=0;A<5;A++){let h=A/5,u=(A+1)/5,f=h*.5,d=u*.5,m=s/2,p=e-h*r,g=e-u*r,I=(y,M,B,C,v=g,T=g)=>{i.quad([t+y,v,n+C],[t+M,T,n+C],[t+M,p,n+C],[t+y,p,n+C],B,[d,d,f,f]),i.quad([t+M,T,n-C-.01],[t+y,v,n-C-.01],[t+y,p,n-C-.01],[t+M,p,n-C-.01],B,[d,d,f,f])},x=A===4;I(-m,0,a,.01,x?g+r*.12:g,x?g-r*.1:g),I(0,m,a,.01,x?g-r*.1:g,x?g+r*.12:g),o&&(I(-m,-m+s*.12,o,.02,x?g+r*.12:g,x?g+r*.07:g),I(m-s*.12,m,o,.02,x?g+r*.07:g,x?g+r*.12:g),(A===1||A===2)&&I(-s*.16,s*.16,o,.02))}i.kind=l},flag(i,t,e,n,s,r,a,o=0){i.push(t,e,n,o);let c=4;for(let l=0;l<c;l++){let A=l/c,h=(l+1)/c,u=m=>r/2*(1-m*.85),f=A*.6,d=h*.6;for(let m of[1,-1]){let p=[A*s,-u(A),m*.008],g=[h*s,-u(h),m*.008],I=[h*s,u(h),m*.008],x=[A*s,u(A),m*.008];m>0?i.quad(p,g,I,x,a,[f,d,d,f]):i.quad(g,p,x,I,a,[d,f,f,d])}}i.pop()},barrel(i,t,e,n=1,s=0){if(ae.fici)return i.kit("fici",t,s,e,i.r()*6,n,{ahsap:qt("#8a5a30","ahsap")});i.lathe(t,s,e,[[.26*n,0],[.32*n,.2*n],[.33*n,.4*n],[.27*n,.68*n],[0,.68*n]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])i.cyl(t,s+r*n,e,.335*n,.335*n,.06*n,9,"#4b4d52")},crate(i,t,e,n=.7,s=0,r=0,a="#a5753f"){if(ae.kasa)return i.kit("kasa",t,r,e,s,n,{ahsap:qt(a,"ahsap"),duz:qt("#3a2413")});i.push(t,r,e,s),i.box(0,0,0,n,n,n,a,{j:.1});let o=n/2,c=re(a,"#3a2413",.45);for(let l of[-1,1]){for(let A of[-1,1])i.box(l*o,0,A*o,.09,n+.02,.09,c);i.box(0,n-.06,l*o,n,.09,.08,c),i.box(0,0,l*o,n,.09,.08,c),i.box(l*o,n-.06,0,.08,.09,n,c)}i.pop()},sack(i,t,e,n=.4,s=0,r="#cdb07c"){if(ae.cuval)return i.kit("cuval",t,s,e,i.r()*6,n*1.45,{kumas:qt(r,"kumas",1.05),ahsap:qt("#6d4c2a")});i.ball(t,s+n*.62,e,n*.72,r,{sy:1,d:1,rough:.1,j:.05}),i.cyl(t,s+n*1.18,e,n*.16,n*.3,n*.25,5,re(r,"#5a4020",.3))},logs(i,t,e,n,s=2.2,r=0,a=.2,o="#8a5c34"){if(ae.tomruk){i.push(t,0,e,r);let h=a,u=n,f=0;for(;u>0;){for(let d=0;d<u;d++){let m=(d-(u-1)/2)*a*2.02,p=(i.r()-.5)*.25;i.push(m,h,p,0,1,0,i.r()*6),i.kit("tomruk",0,0,0,0,[a,a,s],{kabuk:qt(re(o,"#5a4029",i.r()*.6),"kabuk",1.05)}),i.pop()}if(h+=a*1.75,u--,++f>5)break}i.pop();return}i.push(t,0,e,r);let c=a,l=n,A=0;for(;l>0;){for(let h=0;h<l;h++){let u=(h-(l-1)/2)*a*2.02,f=(i.r()-.5)*.25;i.push(u,c,-s/2+f,0,1,It/2),i.cyl(0,0,0,a,a,s,7,i.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),i.pop()}if(c+=a*1.75,l--,++A>5)break}i.pop()},fence(i,t,e,n=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let A=l/c,h=r[0]+(a[0]-r[0])*A,u=r[1]+(a[1]-r[1])*A;(l<c||s===t.length-2)&&i.box(h,0,u,.13,n*(1+i.r()*.14),.13,e,{j:.15,ry:i.r()})}for(let l of[.36,.72])i.beam([r[0],n*l,r[1]],[a[0],n*(l+(i.r()-.5)*.06),a[1]],.07,i.j(e,.1),{d:.05})}},brazier(i,t,e,n=1,s=1,r=0){if(ae.mangal){i.kit("mangal",t,r,e,i.r()*6,[s,n,s],{demir:qt("#4a4340","demir"),duz:qt("#241a16")}),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s]);return}for(let a=0;a<3;a++){let o=a/3*6.283;i.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+n,e+Math.cos(o)*.1*s],.07*s,"#34302f")}i.lathe(t,r+n-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),i.fires.push([...i.at(t,r+n+.1*s,e).toArray(),.85*s])},lamp(i,t,e,n,s=0,r=2.1){if(ae.fener){i.kit("fener",e,0,n,s,[1,r/2.1,1],{ahsap:qt(t.post,"ahsap"),demir:qt("#33302e","demir"),kaya:qt(t.stone,"kaya")}),i.push(e,0,n,s),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop();return}i.push(e,0,n,s),i.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),i.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),i.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),i.em=1.4,i.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),i.em=0,i.box(.5,r-.24,0,.28,.07,.28,"#33291f"),i.box(.5,r-.55,0,.25,.06,.25,"#33291f"),i.lamps.push([...i.at(.5,r-.37,0).toArray(),1]),i.pop()},chim(i,t,e,n,s,r,a){i.box(t,e,n,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)i.box(t+(i.r()-.5)*.3*r,e+i.r()*(s-.2),n+(i.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});i.box(t,e+s,n,.72*r,.13,.72*r,re(a,"#222",.25)),i.box(t,e+s+.1,n,.34*r,.06,.34*r,"#1c1613"),i.smokes.push(i.at(t,e+s+.2,n).toArray())},rocks(i,t,e,n,s,r,a=.4){if(ae.kaya0){for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,A=a*(.55+i.r());i.kit("kaya"+(i.r()*4|0),t+Math.sin(c)*l,A*.2,e+Math.cos(c)*l,i.r()*6.28,[A*1.1,A*.85,A*1.1],{kaya:qt(re(r,"#ffffff",i.r()*.12),"kaya",.85+i.r()*.3)})}return}i.with("kaya",()=>{for(let o=0;o<n;o++){let c=i.r()*6.28,l=Math.sqrt(i.r())*s,A=a*(.5+i.r());i.ball(t+Math.sin(c)*l,A*.25,e+Math.cos(c)*l,A,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(i,t,e,n,s,r,a=0){s=Math.round(s*.3);let o=i.mat;i.mat=ge.kaya,r=re(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=i.r()*4|0,A=i.r()-.5,h=.26+i.r()*.3,u=.15+i.r()*.14,f=a+i.r()*Math.max(.01,e-u);l<2?i.box(A*(t-h),f,(l?1:-1)*n/2,h,u,.09,r,{j:.2}):i.box((l===2?1:-1)*t/2,f,A*(n-h),.09,u,h,r,{j:.2})}i.mat=o},rstones(i,t,e,n,s,r=0,a=t){n=Math.round(n*.22);let o=i.mat;i.mat=ge.kaya;for(let c=0;c<n;c++){let l=i.r()*6.283,A=r+i.r()*(e-.2),h=t+(a-t)*(A-r)/e;i.box(Math.sin(l)*h,A,Math.cos(l)*h,.3+i.r()*.34,.16+i.r()*.18,.12,s,{j:.22,ry:l})}i.mat=o},anvil(i,t,e){if(ae.ors)return i.kit("ors",t,0,e,0,1,{demir:qt("#565b63","demir"),kabuk:qt("#6d4727","kabuk")});i.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),i.box(t,.42,e,.2,.12,.16,"#3e4249"),i.box(t,.52,e,.56,.14,.2,"#565b63")},rack(i,t,e,n,s){if(ae.silahlik)return i.kit("silahlik",e,0,n,s,1,{ahsap:qt(t.post,"ahsap",1.1),demir:qt("#aab2b9","demir")});i.push(e,0,n,s);for(let r of[-1,1])i.box(r*.75,0,0,.1,1.15,.1,t.post);i.box(0,.95,0,1.6,.09,.09,t.post),i.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;i.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?i.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):i.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}i.pop()},target(i,t,e,n){if(ae.hedef)return i.kit("hedef",t,0,e,n,1,{ahsap:qt("#6d4727","ahsap"),saz:qt("#c9a45c","saz")});i.push(t,0,e,n);for(let s of[-1,1])i.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");i.push(0,.85,.06,0,1,It/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>i.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),i.pop(),i.pop()},dummy(i,t,e,n){i.push(t,0,e,n),i.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),i.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),i.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),i.ball(0,1.42,0,.19,"#d8bb7c"),i.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),i.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),i.pop()},hay(i,t,e,n=1){i.lathe(t,0,e,[[.62*n,0],[.72*n,.3*n],[.52*n,.75*n],[.12*n,1.1*n],[0,1.12*n]],9,"#c4a55c",{rib:1})},bale(i,t,e,n,s=0){i.box(t,s,e,.9,.5,.5,"#c2a158",{ry:n,j:.1}),i.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:n})},horse(i,t,e,n,s="#7a4a28",r){i.push(t,0,e,n,.95);let a=re(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])i.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),i.box(c,0,l+.02,.12,.12,.14,a);i.push(0,.92,0,0,[.62,.72,1.5]),i.ball(0,0,0,.42,s,{d:1,j:.03}),i.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(i.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),i.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])i.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);i.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),i.beam([0,1.1,-.62],[0,.5,-.86],.12,a),i.pop()},cart(i,t,e,n,s){i.push(t,0,e,n);for(let r of[-1,1])V.wheel(i,r*.62,.42,0,.42);i.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])i.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(i.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),i.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),i.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)V.sack(i,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")V.crate(i,-.2,-.4,.5,.1,.6),V.crate(i,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)i.ball((i.r()-.5)*.7,.72+i.r()*.15,(i.r()-.5)*1.2,.2,s,{d:0,j:.15});i.pop()},wheel(i,t,e,n,s){if(ae.teker)return i.kit("teker",t,e,n,0,[.62,s,s],{ahsap:qt("#6f4a2a","ahsap"),demir:qt("#46474b","demir")});i.push(t,e,n,0,1,0,It/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;i.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&i.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}i.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),i.pop()},well(i,t,e,n){i.push(e,0,n),i.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),i.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),i.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])i.box(s*.7,.6,0,.12,1.25,.12,t.post);i.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),i.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),i.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),i.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),i.pop()},crenel(i,t,e,n,s,r=.36,a=.3){if(ae.sKren&&pe(s).m!==ge.kaya){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let A=Math.max(2,Math.round(o/(r+a*1.1)));for(let h=0;h<=A;h++){if(l&&(h===0||h===A))continue;let u=-o/2+h*o/A,f=r/.36;for(let d of[-1,1])i.kit("sKren",l?d*c/2:u,n-.01,l?u:d*c/2,l?It/2:0,[f,f,1],{siva:qt(s,"siva",1.1)})}}return}for(let[o,c,l]of[[t,e,0],[e,t,1]]){let A=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=A;h++){if(l&&(h===0||h===A))continue;let u=-o/2+h*o/A;for(let f of[-1,1])l?i.box(f*c/2,n,u,.2,.3,r,s,{j:.05}):i.box(u,n,f*c/2,r,.3,.2,s,{j:.05})}}},dome(i,t,e,n,s,r,a={}){if(ae.sKubbe&&!i.skel){let A=r==="#d6a748",h=s>1.1,u=A?Me("altin",1.12):r==="#3f9f9d"?qt("#2f8f95","altin",1.1):r==="#e0c49c"?qt("#cf9672","siva"):qt(r),f=i.kind;i.kind=2,i.kit(h?"sKubbe":"sKubbeK",t,e-.02,n,0,[s*.97,s*.97*(a.h||1.05)/1.05,s*.97],{altin:u,siva:qt(A?"#2f8f95":"#e0c49c","siva")}),i.kind=f;return}if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),i.skel){i.cyl(t,e-.02,n,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=i.kind;i.kind=2,s>.5&&i.cyl(t,e-.02,n,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let A=0;A<=9;A++){let h=A/9,u=s*Math.cos(h*It/2)*(1+.1*Math.sin(h*It)*(a.on??1));c.push([A===9?0:u,l*Math.sin(h*It/2)+(h>.7?(h-.7)*s*.5:0)])}i.lathe(t,e,n,c,a.n||18,r,{rib:a.rib??1}),i.beam([t,e+l+s*.12,n],[t,e+l+s*.12+.34*Math.sqrt(s),n],.06,"#d6a748"),i.ball(t,e+l+s*.15+.14,n,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),i.kind=o},finial(i,t,e,n,s,r){if(ae.kEjder)return i.kit("kEjder",t-.1*s,e-.1,n,s<0?It:0,.92,{ahsap:qt(r.trim,"ahsap"),altin:Me("altin")});let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)i.beam([t+a[o][0]*s,e+a[o][1],n],[t+a[o+1][0]*s,e+a[o+1][1],n],.17-o*.03,r.trim);i.beam([t+.34*s,e+.74,n],[t+.2*s,e+1.02,n],.07,r.trim)},antler(i,t,e,n,s,r=0){if(ae.yBoynuz)return i.kit("yBoynuz",t,e,n,r,s,{siva:qt("#cdb893","siva")});i.push(t,e,n,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)i.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,A,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])i.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+A)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}i.pop()},awning(i,t,e,n,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(i.skel)return;i.push(e,0,n,o);for(let d of[-1,1])i.beam([d*(s/2-.06),0,r/2],[d*(s/2-.06),a,r/2],.1,t.dark,{n:5});let A=i.kind;i.kind=4;let h=6,u=4,f=d=>a+.55*(1-d)-.22*Math.sin(d*It);for(let d=0;d<h;d++)for(let m=0;m<u;m++){let p=-s/2+d*s/h,g=p+s/h,I=m/u,x=(m+1)/u,y=-r/2+I*r*1.06,M=-r/2+x*r*1.06,B=d%2?c:l;i.quad([p,f(x),M],[g,f(x),M],[g,f(I),y],[p,f(I),y],B),i.quad([g,f(x)-.03,M],[p,f(x)-.03,M],[p,f(I)-.03,y],[g,f(I)-.03,y],re(B,"#2a1c10",.5))}i.kind=A,i.pop()},pot(i,t,e,n=1,s="#b8734f",r=0){if(ae.kup)return i.kit("kup",t,r,e,i.r()*6,n,{ksiva:qt(s,"siva")});i.with("siva",()=>{i.lathe(t,r,e,[[.18*n,0],[.34*n,.22*n],[.36*n,.42*n],[.24*n,.62*n],[.27*n,.72*n],[.2*n,.72*n],[.17*n,.6*n]],10,s)})},shield(i,t,e,n,s="#8a5a3c"){if(ae.kalkan){i.push(t,.42,e,n,1,It/2-.28),i.kit("kalkan",0,0,0,0,.96,{boya:qt(s),demir:qt("#8d949a","demir")}),i.pop();return}i.push(t,.42,e,n,1,It/2-.28),i.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),i.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),i.ball(0,.08,0,.11,"#aab0b5",{d:0}),i.pop()},low(i,t,e,n=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);i.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,n,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);i.with("kaya",()=>{for(let A=0;A<l;A++)i.box(r[0]+(a[0]-r[0])*(A+.5)/l,n-.04,r[1]+(a[1]-r[1])*(A+.5)/l,.54,.16+i.r()*.1,.58,re(t.stone,"#7f9a58",.3*i.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)i.box(s[0],0,s[1],.72,n+.5,.72,t.stone,{j:.05}),i.with("kaya",()=>i.box(s[0],n+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(i,t,e,n,s,r){let a="#efe6cd",o="#d6a748",c=i.kind;i.push(e,0,n),i.kind=4;let l=8;i.with("kumas",()=>{for(let A=0;A<l;A++){let h=A/l*6.283,u=(A+1)/l*6.283,f=(d,m,p)=>[Math.sin(d)*m,p,Math.cos(d)*m];A!==l-1&&i.quad(f(h,s*1.05,0),f(u,s*1.05,0),f(u,s*.92,r*.55),f(h,s*.92,r*.55),A%2?a:re(a,"#c9b58a",.25)),i.quad(f(h,s*1.12,r*.52),f(u,s*1.12,r*.52),f(u,s*.3,r*.88),f(h,s*.3,r*.88),A%2?a:re(a,"#c9b58a",.25)),i.tri(f(h,s*.3,r*.88),f(u,s*.3,r*.88),[0,r*1.15,0],pe(a)),i.quad(f(h,s*1.13,r*.42),f(u,s*1.13,r*.42),f(u,s*1.13,r*.54),f(h,s*1.13,r*.54),"#c89a42")}}),i.kind=0,i.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),i.beam([0,r,0],[0,r*1.35,0],.06,t.dark),i.ball(0,r*1.38,0,.08,o,{d:0}),i.kind=c,i.pop()},scaf(i,t,e,n){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])i.beam([a*e*.92,0,o],[a*e*.92,n,o],.12,r,{n:5});for(let o of[n*.42,n*.82])i.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});i.beam([a*e*.92,.1,-e*.5],[a*e*.92,n*.8,e*.75],.08,r)}V.logs(i,-e*.45,e*1.02,4,2,1.5,.16),i.with("kaya",()=>{for(let a=0;a<7;a++)i.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])i.workers.push([a*e*.55,e*(a?.92:1.15),It+a*.5,1])},tree(i,t,e,n,s){if(i.skel)return;i.oak=[...i.at(t,e-.95,n).toArray(),7.6*s]},rune(i,t,e,n,s,r){if(ae.yRun)return i.kit("yRun",e,0,n,r,[1,s/1.9,1],{kaya:qt(t.stone,"kaya")});i.push(e,0,n,r),i.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=i.em;i.em=1.5;for(let o=0;o<3;o++)i.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),i.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});i.em=a,i.pop()}},tl=(i,t)=>{let e=[...i];return e.m=ge[t],e},$A=i=>i<2?tl([.2,.115,.062],"kkiremit"):i<3?tl([.235,.1,.062],"kkiremit"):tl([.098,.142,.205],"kkiremit"),G1={4:3.42,6:4.62,8:5.66},oa;function el(i,t,e,n,s,r,a,o,c,l={}){let A=i;oa&&(i={kit:(m,p,g,I,x,y)=>A.kit(m,p,g,I,x,y,oa)});let h=t/a/2,u=n/3.06,f=Math.min(h,.75),d=r?"UnevenBrick":"Plaster";for(let m=0;m<a;m++){let p=(m+.5)*t/a-t/2,g=o(m),I=[h,u,f];if(g==="kapi"){i.kit("Wall_"+d+"_Door_Flat",p,e,s,0,I);let x=[Math.min(h*1.15,.62),u,f];i.kit("DoorFrame_Flat_WoodDark",p,e,s,0,x),i.kit("Door_1_Flat",p-.51*x[0],e,s+.02,0,x)}else g==="pen"?(i.kit("Wall_"+d+"_Window_Wide_Flat",p,e,s,0,I),i.kit("Window_Wide_Flat1",p,e,s,0,I),l.kep&&i.kit("WindowShutters_Wide_Flat_Open",p,e,s-.1*f,0,[h*.78,u,f])):g==="kemer"?(i.kit("Wall_"+d+"_Window_Wide_Round",p,e,s,0,I),i.kit("Window_Wide_Round1",p,e,s,0,I)):g==="kemerkapi"?(i.kit("Wall_"+d+"_Door_Round",p,e,s,0,I),i.kit("DoorFrame_Round_WoodDark",p,e,s,0,I),i.kit("Door_1_Round",p-.51*h,e,s+.02,0,I)):i.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+d+"_Straight",p,e,s,0,I)}}function z1(i,t,e,n,s,r,a={}){let o=a.sp||(n<3?4:n<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,u)=>Math.abs(u-o*e/n)<Math.abs(h-o*e/n)?u:h),A=s/G1[o];if(i.skel){i.gable(0,t,0,e,n,s,"#5a6a80",{e:.3});return}i.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,It/2,[n/o,A,e/l],{kkiremit:$A(r)});for(let h of[-1,1])i.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*It/2,[n/o,A,.6])}function H1(i,t,e,n,s,r,a){let o=a.base??.4,c=i.r,l=a.fl||(r>2.95?2:1),A=r/l,h=Math.max(1,Math.round(n/1.45)),u=Math.max(1,Math.round(s/1.45));if(o&&i.with("kmoloz",()=>{i.box(0,0,0,n+.26,o,s+.26,Me("kmoloz",.95),{j:.03}),i.with("kpervaz",()=>{for(let g of[-1,1])i.box(0,o-.1,g*(s/2+.06),n+.36,.12,.2,Me("kpervaz",1.05),{j:.03}),i.box(g*(n/2+.06),o-.1,0,.2,.12,s+.36,Me("kpervaz",1.05),{j:.03})})}),i.box(0,o,0,n-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let f=a.door===0?-1:V1(Math.round(((a.dx||0)+n/2)/n*h-.5),h);for(let g=0;g<l;g++){let I=a.tas??(g===0&&e>2&&(l>1||r>1.9)),x=o+g*A,y=g&&!a.duz?.1:0,M=n+y*2,B=s+y*2;for(let[v,T,R,U,G]of[[M,h,B/2,0,1],[M,h,B/2,It,0],[B,u,M/2,It/2,0],[B,u,M/2,-It/2,2]]){let k=(T-1)/2,P=c()*9|0;i.push(0,0,0,U),el(i,v,x,A,R,I,T,K=>g===0&&G===1&&K===f?"kapi":g===0&&G===2&&a.gd?Math.abs(K-k)<.6?"kemerkapi":"duz":a.win===0?T>2&&K===0?"L":T>2&&K===T-1?"R":"izgara":T>2&&(K===0||K===T-1)?g||T>3&&(K+P)%2?K?"R":"L":"pen":T<3?T===1||(K+P)%2?"pen":"izgara":Math.abs(K-k)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&G===1}),i.pop()}let C=Math.min(1,A/2.2);for(let v of[-1,1])for(let T of[-1,1])i.kit("Corner_ExteriorWide_Wood",v*M/2,x,T*B/2,0,[.85*C,A/3,.85*C]);y&&i.with("kahsap",()=>{for(let v of[-1,1]){i.box(0,x-.1,v*B/2,M+.16,.16,.18,Me("kahsap",.9),{j:.04}),i.box(v*M/2,x-.1,0,.18,.16,B+.16,Me("kahsap",.9),{j:.04});let T=Math.max(2,h);for(let R=0;R<=T;R++)i.beam([(R/T-.5)*n,x-.42,v*(s/2+.02)],[(R/T-.5)*n,x-.08,v*(B/2+.04)],.1,Me("kahsap",.8))}})}let d=o+r,m=l>1&&!a.duz?.2:0,p=(a.rh??s*.62)*1.12;if(!a.noroof){if(z1(i,d,n+m,s+m,p,e,a),e>2&&!a.nofin)for(let g of a.fin?[a.fin]:[-1,1])V.finial(i,g*(n/2+.32),d+p+.02,0,g,t);if(e>3&&n>4&&a.cum!==0&&!i.skel)for(let g of n>5.5?[-.24,.24]:[0])i.kit("Roof_Dormer_RoundTile",g*n,d+p*.2,s*.3,-It/2,[s*.2,s*.2,s*.2],{kkiremit:$A(e)})}o>.3&&f>=0&&V.steps(i,(f+.5)*n/h-n/2,s/2+.08,1.3,2,t.stone),a.chim&&(i.kit("Prop_Chimney2",n*.28,o+r*.6,-s*.22,0,[.62,(r*.4+p*.95)/3,.62]),i.smokes.push(i.at(n*.28,o+r+p*.98,-s*.22).toArray()))}var V1=(i,t)=>Math.max(0,Math.min(t-1,i));function K1(i,t,e,n,s,r){let a=n*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));i.with("kmoloz",()=>{i.box(0,0,0,a+.42,.45,a+.42,Me("kmoloz",.9),{j:.03}),i.box(0,.4,0,a,o-.4,a,Me("kmoloz",1),{j:.02,tp:.96})}),i.with("kpervaz",()=>{for(let f of[-1,1])for(let d of[-1,1])for(let m=0;m<o/.36;m++)i.box(f*a/2*.985,.42+m*.36,d*a/2*.985,m%2?.4:.26,.33,m%2?.26:.4,Me("kpervaz",1.02),{j:.08})});for(let f=0;f<4;f++)for(let d=0;d<c;d++)(f+d)%2===0&&!(r.door&&f===0&&d===0)&&(i.push(0,0,0,f*It/2),V.win(i,t,0,0,.7+(d+.35)*(o-.6)/c,a/2*.985,0,.4,.55),i.pop());let l=a*1.24,A=Math.max(1.1,s*.3);i.with("kahsap",()=>{for(let f=0;f<4;f++){i.push(0,0,0,f*It/2);for(let d of[-.42,0,.42])i.beam([d*a,o-.5,a/2*.95],[d*l,o+.04,l/2],.13,Me("kahsap",.8));i.pop()}i.box(0,o-.02,0,l+.1,.16,l+.1,Me("kahsap",.85),{j:.03})}),i.box(0,o+.1,0,l-.25,A,l-.25,"#1d130c",{j:0});for(let f=0;f<4;f++)i.push(0,0,0,f*It/2),el(i,l,o+.12,A,l/2,0,l>2.7?2:1,()=>"pen"),i.pop();for(let f of[-1,1])for(let d of[-1,1])i.kit("Corner_ExteriorWide_Wood",f*l/2,o+.12,d*l/2,0,[.7,A/3,.7]);let h=o+.12+A,u=l/4.1;i.skel?i.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:It/4}):i.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[u,u*.8,u],{kkiremit:$A(e)}),i.beam([0,h+3*u,0],[0,h+5.4*u+.9,0],.08,t.dark),V.flag(i,0,h+5.4*u+.65,0,1,.5,t.ban,.4),V.cloth(i,0,o-.35,a/2+.04,n*.62,s*.34,t.ban,t.gold),r.fire!==0&&i.lamps.push([...i.at(0,o+A*.5,0).toArray(),1.1])}var pd={get kmoloz(){return tl([.3,.29,.245],"kmoloz")}};function eo(i,t,e,n,s,r,a,o={}){oa=pd;let c=2*t*Math.tan(It/s)*1.01;for(let l=0;l<s;l++){let A=l/s*2*It;if(i.push(0,0,0,A),el(i,c,e,n,t,r,1,()=>a(l),0,{}),i.pop(),o.direk!==0){let h=A+It/s,u=t/Math.cos(It/s);i.with("kahsap",()=>i.box(Math.sin(h)*u,e-.02,Math.cos(h)*u,o.dk||.22,n+.04,o.dk||.22,Me("kahsap",.72),{ry:h,j:.05}))}}oa=null}function Y1(i,t,e,n,s,r,a,o){let c=(n+s)/4,l=n/(2*c),A=s/(2*c),h=r*.9,u=a.base??.4,f=c>3,d=f?14:c>1.7?10:8;if(i.push(0,0,0,0,[l,1,A]),i.with("kmoloz",()=>i.cyl(0,0,0,c+.34,c+.22,u,18,Me("kmoloz",.88),{cap:1,j:.04})),eo(i,c*.985,u,h,d,1,m=>{if(m===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let p=Math.min(m,d-m);return p===(f?2:1)+(d<10,0)||p===(f?5:3)?"kemer":"duz"},{dk:f?.32:.22}),i.with("kahsap",()=>{i.cyl(0,u+h-.1,0,c+.2,c+.2,.2,d,Me("kahsap",.8),{rot:It/d});for(let m=0;m<d*2;m++){let p=(m+.5)/d*It,g=c+.5;i.beam([Math.sin(p)*c*.9,u+h+.02,Math.cos(p)*c*.9],[Math.sin(p)*g,u+h-.12,Math.cos(p)*g],.11,Me("kahsap",.75))}}),!a.noroof){let m=a.rh??c*.82;i.croof(0,u+h+.02,0,c+.72,m*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),i.cyl(0,u+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),i.with("kmoloz",()=>i.cyl(0,u+h+m-.1,0,c*.25,c*.2,.32,9,Me("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&i.smokes.push(i.at(0,u+h+m+.3,0).toArray())}if(i.pop(),a.door!==0&&!a.open){let m=s/2+.1;i.em=1.5;for(let p of[-1,1])i.beam([p*.16,u+h*.84,m+.02],[0,u+h*.96,m+.02],.045,"#3fae52");i.em=0,u>.3&&V.steps(i,0,m+.02,1.3,2,t.stone)}}function W1(i,t,e,n,s,r,a,o){oa=pd;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,A=c+l,h=Math.max(1,Math.round(n/1.4)),u=Math.max(1,Math.round(s/1.4)),f=l>2.9?2:1,d=t.dark;if(i.with("kmoloz",()=>i.box(0,0,0,n+.3,c,s+.3,Me("kmoloz",.9),{j:.04})),i.with("kpervaz",()=>{for(let p of[-1,1])i.box(0,c-.1,p*(s/2+.08),n+.4,.12,.2,Me("kpervaz",1),{j:.03}),i.box(p*(n/2+.08),c-.1,0,.2,.12,s+.4,Me("kpervaz",1),{j:.03})}),!a.open){let p=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/n*h+(h-1)/2))),g=l*(f>1?.5:1);for(let I=0;I<f;I++)for(let[x,y,M,B,C]of[[n,h,s/2,0,1],[n,h,s/2,It,0],[s,u,n/2,It/2,2],[s,u,n/2,-It/2,2]]){let v=(y-1)/2;i.push(0,0,0,B),el(i,x,c+I*g,g,M,I?0:1,y,T=>!I&&C===1&&T===p?"kemerkapi":a.win===0?"duz":I?(T+C)%2?"kemer":"izgara":C===2?Math.abs(T-v)<.6?"kemer":"duz":(T-Math.max(p,0))%2?"kemer":"duz",0,{}),i.pop()}if(p>=0){let I=(p+.5)*n/h-n/2;i.em=1.5;for(let x of[-1,1])i.beam([I+x*.16,c+g*.86,s/2+.12],[I,c+g*.97,s/2+.12],.045,"#3fae52");i.em=0,c>.3&&V.steps(i,I,s/2+.1,1.3,2,t.stone)}}i.with("kahsap",()=>{let p=Me("kahsap",.74);for(let g of[-1,1])for(let I of[-1,1])i.box(g*n/2,c,I*s/2,.3,l,.3,p,{j:.05});for(let g of[-1,1]){i.box(0,A-.14,g*s/2,n+.3,.2,.24,p,{j:.04}),i.box(g*n/2,A-.14,0,.24,.2,s+.3,p,{j:.04});for(let x=1;x<h;x++)a.open||i.box(-n/2+x*n/h,c,g*(s/2+.02),.17,l,.16,p,{j:.06});let I=Math.max(3,h*2);for(let x=0;x<=I;x++)i.beam([(x/I-.5)*n,A+.08,g*s*.4],[(x/I-.5)*n,A-.12,g*(s/2+.42)],.1,p)}});let m=(a.rh??s*.5)*1.25;if(!a.noroof){for(let p of[-1,1])i.with("ksiva",()=>i.gfill(p*(n/2-.03),A,0,s,m,Me("ksiva",.98),p)),i.with("kahsap",()=>{let g=Me("kahsap",.74);for(let I of[-1,1])i.beam([p*(n/2+.02),A,I*s*.27],[p*(n/2+.02),A+m*.8,0],.14,g),i.beam([p*(n/2+.02),A+m*.36,I*s*.3],[p*(n/2+.02),A+m*.36,0],.13,g);i.box(p*(n/2+.02),A,0,.16,m,.16,g)});i.gable(0,A,0,n,s,m,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&V.antler(i,n/2+.5,A+m+.05,0,.66,It/2)}a.chim&&i.kit("Prop_Chimney2",n*.28,A+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&i.smokes.push(i.at(n*.28,A+(a.rh??s*.5)*.3+2,-s*.16).toArray()),oa=null}function Oe(i,t,e,n,s,r,a,o,c,l={}){if(i.push(s,l.y||0,r,l.ry||0),e===0&&ae.Wall_Plaster_Straight){H1(i,t,l.t??n,a,o,c,l),i.pop();return}let A=ln(t,l.t??n),h=l.base??.4;if(e===2&&ae.Wall_Plaster_Straight){(l.long??a/o>1.18?W1:Y1)(i,t,l.t??n,a,o,c,l,A),i.pop();return}if(e===0){h&&(i.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),V.stones(i,a+.24,h,o+.24,(a+o)*5|0,t.stone));let m=Math.max(3,Math.round(c/.34)),p=c/m,g=pe("#2a1a0f");if(i.box(0,h,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let y=0;y<m;y++){let M=re(t.wood,t.wood2,i.r()),B=h+y*p;for(let C of[-1,1])i.box(0,B+.015,C*(o/2-.06),a+(y%2?.3:0),p-.03,.16,M,{j:.09}),i.box(C*(a/2-.06),B+.015,0,.16,p-.03,o+(y%2?0:.3),M,{j:.09})}for(let y of[-1,1])for(let M of[-1,1])i.box(y*a/2,h,M*o/2,.26,c+.05,.26,t.dark,{j:.1});let I=l.rh??o*.62,x=h+c;if(!l.noroof){for(let y of[-1,1]){i.gfill(y*(a/2-.02),x,0,o,I,t.wood2,y);for(let M=0;M<4;M++){let B=(M-1.5)*o/5;i.box(y*(a/2+.02),x,B,.06,Math.max(.1,I*(1-Math.abs(B)/(o/2))-.08),.07,t.dark)}i.box(y*(a/2+.02),x-.06,0,.14,.16,o,t.dark)}if(i.gable(0,x,0,a,o,I,A,{trim:n>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),n>2&&!l.nofin)for(let y of[-1,1])V.finial(i,y*(a/2+.4),x+I+.1,0,y,t)}}else if(e===1){let m=t.wall;i.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),i.box(0,h,0,a,c,o,m,{tp:.96,j:.03});for(let g=0;g<0;g++){let I=i.r()*4|0,x=i.r()-.5,y=.3+i.r()*.3,M=h+i.r()*(c-.3),B=1-.04*(M-h)/c;I<2?i.box(x*(a-y)*B,M,(I?1:-1)*o/2*B,y,.17,.05,m,{j:.14}):i.box((I===2?1:-1)*a/2*B,M,x*(o-y)*B,.05,.17,y,m,{j:.14})}let p=h+c;if(!l.open){let g=Math.round(a/.8);for(let I=0;I<g;I++)for(let x of[1])i.beam([(I-(g-1)/2)*.8,p-.5,x*o/2*.9],[(I-(g-1)/2)*.8,p-.5,x*(o/2+.22)],.13,t.wood,{n:5})}if(i.box(0,p-.3,0,a*.963+.06,.3,o*.963+.06,n>2?t.trim:t.acc,{j:.02}),i.box(0,p-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),i.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){i.box(0,p+.02,0,a*.96,.1,o*.96,re(m,"#8a5f36",.3),{j:.02}),i.push(0,0,0);for(let[g,I,x,y]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])i.box(g*(a*.48-.1),p,I*(o*.48-.1),x,.32,y,m,{j:.04});if(n>1&&!l.nocren&&V.crenel(i,a*.96-.2,o*.96-.2,p+.3,m),i.pop(),ae.sKorn&&!i.skel){for(let[g,I,x,y]of[[0,o*.48,0,a*.96],[0,-o*.48,It,a*.96],[a*.48,0,It/2,o*.96],[-a*.48,0,-It/2,o*.96]]){let M=Math.max(1,Math.round(y));i.push(g,p-.06,I,x);for(let B=0;B<M;B++)i.kit("sKorn",(B-(M-1)/2)*y/M,0,0,0,[y/M,.9,.9],{siva:qt(t.wall,"siva",1.1)});i.pop()}if(n>1&&a>3&&o>2.6&&i.kit("sRuz",-a*.3,p,-o*.26,0,[.72,.6,.72],{siva:qt(t.wall,"siva",1.08)}),n>2&&a>3.6&&l.win!==0){let g=p+.1;i.push(a*.2,g,o*.06),V.awning(i,t,0,0,a*.3,o*.4,.95,0,t.ban,"#f3e6c6"),i.with("kumas",()=>{i.box(0,.01,o*.05,a*.24,.025,o*.3,"#a8432f",{j:0}),i.box(0,.02,o*.05,a*.2,.025,o*.24,"#d99a2b",{j:0})}),V.pot(i,-a*.2,o*.12,.6),V.pot(i,-a*.25,-o*.02,.45,"#a8653f"),i.pop()}n>2&&c>2.4&&l.win!==0&&l.cum!==0&&i.kit("sBalk",a*.3,h+c*.44,o/2*.98,0,[.92,Math.min(.92,c*.34),.85],{ahsap:qt("#7a4e2c","ahsap")})}}}else if(l.long??a/o>1.18){let m=Math.max(h,.5);i.box(0,0,0,a+.2,m,o+.2,t.stone,{j:.04}),V.stones(i,a+.2,m,o+.2,30,t.stone);let p=h+c-m;l.open||i.box(0,m,0,a-.06,p,o-.06,t.wall,{j:.02});let g=t.dark,I=m,x=m+p;for(let B of[-1,1])for(let C of[-1,1])i.box(B*a/2,I,C*o/2,.24,p,.24,g);let y=Math.max(2,Math.round(a/1.5));for(let B of[-1,1]){for(let C of[I,x-.16,I+p*.5])C!==I+p*.5&&(i.box(0,C,B*o/2,a+.12,.17,.16,g),i.box(B*a/2,C,0,.16,.17,o+.12,g));for(let C=1;C<y;C++)i.box(-a/2+C*a/y,I,B*o/2,.15,p,.13,g);for(let C of[-1,1])i.beam([C*(a/2-.1),I+.1,B*o/2],[C*(a/2-a/y+.1),x-.1,B*o/2],.12,g),i.beam([B*a/2,I+.1,C*(o/2-.1)],[B*a/2,x-.1,C*.2],.12,g)}let M=(l.rh??o*.5)*1.25;if(!l.noroof){for(let B of[-1,1]){i.gfill(B*(a/2-.03),x,0,o,M,t.wall,B);for(let C of[-1,1])i.beam([B*a/2,x,C*o*.25],[B*a/2,x+M*.75,0],.12,g);i.box(B*a/2,x,0,.14,M,.14,g),i.box(B*(a/2+.01),x-.05,0,.17,.18,o+.1,g)}i.gable(0,x,0,a,o,M,A,{trim:t.trim,e:.5,sag:-.12,ex:.55}),n>2&&!l.nofin&&V.antler(i,a/2+.45,x+M+.05,0,.62,It/2)}}else{let m=(a+o)/4,p=a/(2*m),g=o/(2*m);i.push(0,0,0,0,[p,1,g]);let I=c*.9;i.cyl(0,0,0,m+.12,m,h+I,16,t.stone,{j:.1}),l.open||V.rstones(i,m+.06,h+I,m*24|0,t.stone,0,m);for(let x=0;x<12;x++){let y=(x+.5)/12*6.283;i.box(Math.sin(y)*(m+.02),h*.3,Math.cos(y)*(m+.02),.2,h*.7+I,.2,t.dark,{ry:y,j:.1})}if(i.cyl(0,h+I-.06,0,m+.16,m+.16,.16,16,t.wood2),!l.noroof){let x=l.rh??m*.82;i.croof(0,h+I+.02,0,m+.62,x,Math.round(m*9),A,{r1:m*.22,bell:1,kind:3,j:.16}),i.cyl(0,h+I-.05,0,m+.7,m+.66,.12,18,n>2?t.trim:t.wood2,{cap:0}),i.cyl(0,h+I+x-.1,0,m*.25,m*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&i.smokes.push(i.at(0,h+I+x+.3,0).toArray())}i.pop()}let u=e===2&&(l.long??a/o>1.18),f=u?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,d=h;if(l.door!==0&&!l.open&&(V.door(i,t,e,l.dx||0,e===2&&!u?.1:d,f,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&V.steps(i,l.dx||0,f-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let m=d+c*.42,p=Math.min(.55,c*.3);if(e===2&&!u)for(let g of[-.95,.95,-1.75,1.75])V.win(i,t,e,Math.sin(g)*(a/2+.08),m,Math.cos(g)*(o/2+.08),g,p,p*1.1);else{let g=Math.floor((a-1.4)/1.5),I=l.fl||1;for(let x=0;x<I;x++)for(let y=0;y<g;y++){let M=y%2?1:-1,B=M*(1.1+(y>>1)*1.45);Math.abs(B)<a/2-.3&&V.win(i,t,e,B,d+c/I*(x+.4),f,0,p,p*1.15)}for(let x of[-1,1])for(let y=0;y<I;y++)o>2&&V.win(i,t,e,x*(a/2+.03)*(e===1?.985:1),d+c/I*(y+.4),0,x*It/2,p,p*1.15)}}l.chim&&(e!==2||u)&&V.chim(i,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),i.pop()}function kn(i,t,e,n,s,r,a,o,c={}){if(i.push(s,c.y||0,r),e===0&&ae.Wall_Plaster_Straight){K1(i,t,n,a,o,c),c.door&&V.door(i,t,0,0,.05,a*.97,0,.8,1.3),i.pop();return}if(e===0){i.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),V.stones(i,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,A=o*.2;for(let h of[-1,1])for(let u of[-1,1])i.beam([h*l,A,u*l],[h*l*.82,o,u*l*.82],.2,t.dark);for(let h=0;h<3;h++){let u=A+(o-A)*h/3,f=A+(o-A)*(h+1)/3,d=1-.18*h/3,m=1-.18*(h+1)/3;for(let[p,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let I=(x,y,M)=>p?[g*l*M,y,x*l*M]:[x*l*M,y,g*l*M];i.beam(I(-1,u,d),I(1,f,m),.1,t.wood2),i.beam(I(1,u,d),I(-1,f,m),.1,t.wood2),i.beam(I(-1,f,m),I(1,f,m),.13,t.wood)}}i.box(0,A,0,l*1.86,o-A,l*1.86,t.wall,{tp:.82,j:.02}),i.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let u of[-1,1])i.box(h*a*1.05,o,u*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])i.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),i.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});i.croof(0,o+1.5,0,a*2.15,a*1.05,4,ln(t,n),{n:4,rot:It/4});for(let h=0;h<4;h++){let u=It/4+h*It/2;i.beam([Math.sin(u)*a*2.28,o+1.52,Math.cos(u)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}i.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),V.flag(i,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),V.cloth(i,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&V.brazier(i,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),A=a*1.25;i.box(0,0,0,A*2.1,.45,A*2.1,t.stone2,{j:.03}),i.box(0,.3,0,A*2,l,A*2,t.wall,{tp:.97,j:.02}),i.box(0,l+.28,0,A*2.06,.12,A*2.06,t.wall),V.crenel(i,A*1.85,A*1.85,l+.4,t.wall,.3,.22);for(let u=0;u<4;u++)V.win(i,t,e,Math.sin(u*It/2)*A*1,l*.62,Math.cos(u*It/2)*A*1,u*It/2,.34,.45);let h=a*.78;i.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:It/8});for(let u=0;u<4;u++)V.win(i,t,e,Math.sin(u*It/2)*h*.86,o*.74,Math.cos(u*It/2)*h*.86,u*It/2,.3,.42);i.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:It/8});for(let u=0;u<16;u++){let f=u/16*6.283;i.cyl(Math.sin(f)*h*1.22,o+.38,Math.cos(f)*h*1.22,.05,.05,.34,5,t.wall)}i.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:It/8,bot:1});for(let u=0;u<8;u++){let f=u/8*6.283;i.cyl(Math.sin(f)*h*.8,o+.7,Math.cos(f)*h*.8,.09,.08,1.05,6,t.wall)}i.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),i.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),V.dome(i,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(i.fires.push([...i.at(0,o+.8,0).toArray(),.5]),i.lamps.push([...i.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,A=t.dark;if(ae.Wall_Plaster_Straight){i.with("kmoloz",()=>{i.cyl(0,0,0,a*1.22,a*1.1,.35,12,Me("kmoloz",.85),{cap:1,j:.04}),i.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,Me("kmoloz",.9),{cap:1,j:.04})});let u=Math.max(1,Math.round((l-.3)/1.5));for(let f=0;f<u;f++)eo(i,a*1.02,.3+f*(l-.3)/u,(l-.3)/u,8,1,d=>d===0&&!f&&c.door?"kemerkapi":(d+f)%4===2?"kemer":"duz",{direk:0})}else i.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),V.rstones(i,a*1.1,l,60,t.stone,0,a*.96);for(let u=0;u<4;u++){let f=It/4+u*It/2,d=Math.sin(f),m=Math.cos(f);i.beam([d*a*1.75,-.1,m*a*1.75],[d*a*1.32,o*.45,m*a*1.32],.3,"#6e5539",{n:6,tp:.8}),i.beam([d*a*1.32,o*.43,m*a*1.32],[d*a*1.42,o,m*a*1.42],.24,"#6e5539",{n:6});let p=f+It/2;i.beam([d*a*1.34,o*.5,m*a*1.34],[Math.sin(p)*a*1.38,o*.92,Math.cos(p)*a*1.38],.13,t.wood,{n:5}),i.beam([Math.sin(p)*a*1.34,o*.5,Math.cos(p)*a*1.34],[d*a*1.38,o*.92,m*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;i.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let u of[-1,1]){i.box(0,o+.14,u*h*1.1,h*2.3,.5,.1,t.wood),i.box(u*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),i.box(0,o+.62,u*h*1.1,h*2.4,.1,.16,A),i.box(u*h*1.1,o+.62,0,.16,.1,h*2.4,A);for(let f of[-1,1])i.box(u*h,o,f*h,.16,1.75,.16,A)}c.fire!==0&&V.brazier(i,0,0,.35,1.1,o+.14),i.croof(0,o+1.65,0,h*1.95,h*1.35,4,ln(t,n),{n:4,rot:It/4}),n>1&&V.antler(i,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&ae.Wall_Plaster_Straight)&&V.door(i,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),i.pop()}var q1={main(i,t,e,n){i.push(0,.02,-.8);let s=.8+n*.056;if(i.push(0,0,0,0,s),e===0){let r=n>2?4.2:2.6,a=n>2?2:1;if(Oe(i,t,0,n,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),i.push(0,0,2.7,It/2),Oe(i,t,0,n,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0,fin:-1}),i.pop(),V.steps(i,0,4.35,2.4,3,t.stone),n>2&&(i.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),i.with("kahsap",()=>{i.box(0,.52+r/2,4.5,3,.1,.8,Me("kahsap",.85));for(let o of[-1.3,1.3])i.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,Me("kahsap",.8))})),i.push(0,r+1.75,4.56,0,1,It/2),i.with("kumas",()=>i.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),i.cyl(0,-.02,0,.47,.47,.08,6,t.gold),i.pop(),n>1)for(let o of[-1,1])V.cloth(i,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(n>3)for(let o of[-1,1])i.push(o*5.2,0,.3,It/2),Oe(i,t,0,n,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),i.pop();if(n>4)for(let o of[-1,1])kn(i,t,0,n,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=n>2?10:7,a=n>2?7.4:5.6,o=(h,u,f,d,m)=>{if(ae.sPan){for(let p=0;p<d;p++)i.push(h,.5,u,f),i.kit("sPan",(p-(d-1)/2)*m,.02,0,0,[m/1.2,1.76/1.98,1],{siva:qt(t.wall,"siva",1.12)}),i.pop();return}for(let p=0;p<d;p++){let g=(p-(d-1)/2)*m;i.push(h,.5,u,f),V.arch(i,g,0,.03,m*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let I of[-1,1])i.cyl(g+I*m*.42,0,.1,.1,.08,1.15,7,t.wall);i.pop()}},c=(h,u,f,d)=>{if(ae.sFen)return i.kit("sFen",h,f,u,0,d*1.12,{siva:qt(t.wall,"siva",1.12),altin:Me("altin",1.12)});i.push(h,f,u,0,d),i.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let m=0;m<4;m++)V.arch(i,Math.sin(m*It/2)*.5,.15,Math.cos(m*It/2)*.5,.3,.6,m*It/2,"#3b2a1d",{em:.25});i.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),V.dome(i,0,1.06,0,.56,t.gold,{n:12}),i.pop()};i.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),i.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),i.box(0,2.3,0,r+.07,.36,a+.07,t.trim),i.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,u,f,d]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])i.box(h,2.86,u,f,.22,d,t.wall);let l=n>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(n>2?0:1),1.15),o(h*r/2,0,h*It/2,n>2?5:4,1.2);if(i.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),i.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),i.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),ae.sKapi){i.kit("sKapi",0,.5,a/2+.42,0,[1.36,1.3,1.2],{siva:qt(t.wall,"siva",1.12),ahsap:qt("#6b4426","ahsap")});for(let[h,u,f,d]of[[0,a/2+.02,0,r],[0,-a/2-.02,It,r],[r/2+.02,0,It/2,a],[-r/2-.02,0,-It/2,a]]){let m=Math.round(d);i.push(h,2.62,u,f);for(let p=0;p<m;p++){let g=(p-(m-1)/2)*d/m;!f&&Math.abs(g)<1.8||i.kit("sKorn",g,0,0,0,[d/m,1,1.1],{siva:qt(t.wall,"siva",1.12)})}i.pop()}V.crenel(i,r+.1,a+.1,3.05,t.wall,.34,.2);for(let h of[-1,1])i.kit("sRuz",h*(r/2-2.5),2.8,-a/2+.95,0,[.8,.62,.8],{siva:qt(t.wall,"siva",1.1)})}else V.arch(i,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),V.arch(i,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2});V.steps(i,0,a/2+.5,2.8,3,t.stone),i.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),i.box(0,3.95,-.2,5.07,.32,4.47,t.trim),i.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let A=4.4;i.cyl(0,A,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)V.arch(i,Math.sin(h*.6283)*1.98,A+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(V.dome(i,0,A+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][n],t.gold,{n:26,h:1.1}),n>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(n>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),i.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),V.dome(i,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(n>3)for(let h of[-1,1])for(let u of[-2,1.6])c(h*2.1,u,4.38,.85);if(n>4)for(let h of[-1,1])kn(i,t,1,n,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])V.palmPot(i,h*2,a/2+1.1),V.palmPot(i,h*4.2,a/2+.8)}else{Oe(i,t,2,n,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[It/2,4.1,0],[-It/2,-4.1,0]]){i.push(a,0,o,r),i.push(0,0,0,It/2),i.gable(0,2,0,2.6,2.7,1.5,ln(t,n),{trim:t.trim,pole:0,e:.35}),i.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),i.pop();for(let c of[-1,1])i.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),i.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);i.em=1.4,V.arch(i,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),i.em=0,V.steps(i,0,1.2,2,3,t.stone),n>1&&V.antler(i,0,3.45,1.45,1),i.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;i.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&i.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}i.kind=3,i.with("yosun",()=>i.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),i.kind=0,V.tree(i,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][n]);for(let r of[-1,1])for(let a=0;a<(n>2?3:1);a++)V.rune(i,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(n>4)for(let r of[-1,1])kn(i,t,2,n,r*5.7,-3.2,.95,3.8,{})}i.pop(),i.pop();for(let r of[-1,1])V.brazier(i,r*3.1,6.6,1.05,1.15,0),n>1&&V.banner(i,t,r*4.4,5.3,3.8,1.15,0),n>3&&V.banner(i,t,r*6,3.4,3.8,1.15,0)},palace(i,t,e,n){let s=.78+n*.05;if(i.push(0,0,0,0,s),e===0){Oe(i,t,0,n,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),i.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])i.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)i.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);i.box(-.6,2.95,2.8,3,.09,.1,t.dark),kn(i,t,0,n,2.9,-.3,.95,n>2?5.4:3.8,{}),n>3&&(i.push(-3.9,0,.2,It/2),Oe(i,t,0,n,0,0,3.6,2.4,1.8,{door:0}),i.pop())}else if(e===1){Oe(i,t,1,n,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),i.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;ae.sKol?i.kit("sKol",a,.5,2.4,0,1,{siva:qt("#f1dcb4","siva",1.05)}):(i.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),i.box(a,2.35,2.4,.36,.14,.36,t.trim),i.box(a,.5,2.4,.34,.12,.34,t.trim))}if(i.box(0,2.48,1.9,5.5,.22,1.5,t.wall),i.box(0,2.7,1.9,5.6,.1,1.6,t.trim),V.arch(i,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),V.steps(i,0,2.8,2.2,3,t.stone),V.dome(i,0,3.7,-.6,1.25,t.trim,{n:18}),n>2)for(let r of[-1,1])i.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),V.dome(i,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else Oe(i,t,2,n,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),kn(i,t,2,n,2.3,-.8,1.25,n>2?5.6:4,{fire:n>3?1:0}),n>2&&Oe(i,t,2,n,-3.4,1.4,2.4,2.4,1.5,{});if(i.pop(),n>1)for(let r of[-1,1])V.banner(i,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])V.lamp(i,t,r*3.4,3.2,r<0?0:It)},tower(i,t,e,n){kn(i,t,e,n,0,0,1.15+n*.06,3.6+n*.75,{door:1}),V.barrel(i,1.7,.8),V.crate(i,-1.7,.7,.6,.3),n>2&&V.banner(i,t,-1.5,1.7,2.6,.8)},acad(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),Oe(i,t,e,n,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=n>2?4.2:3;e===0?(i.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),V.push,i.push(2.7,0,-.4),V.rstones(i,1.22,r,34,t.stone,0,1.12),i.pop(),i.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(i.push(2.7,0,-.4),i.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&ae.Wall_Plaster_Straight?(eo(i,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),eo(i,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):V.rstones(i,1.22,r,24,e===1?t.wall:t.stone,0,1.1),i.pop(),i.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)V.win(i,t,e,2.7+Math.sin(c*It/2+.3)*1.2,r*.62,-.4+Math.cos(c*It/2+.3)*1.2,c*It/2+.3,.36,.5);let a=i.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,A,h)=>{a.push(0,0,0,0,1,l,A);for(let u=0;u<18;u++){let f=u/18*6.283,d=(u+1)/18*6.283;a.beam([Math.sin(f)*c,0,Math.cos(f)*c],[Math.sin(d)*c,0,Math.cos(d)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,It/2,0,"#c9912f"),o(.82,.5,It/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),i.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),i.pop(),i.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])i.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);i.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),i.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),i.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),V.lamp(i,t,1.4,2.9,0),n>2&&V.banner(i,t,-3.3,1.8,2.7,.85)},embassy(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),Oe(i,t,e,n,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])i.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});i.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),i.push(0,0,0),i.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,ln(t,n),{}),i.pop()}i.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+n;a++){let o=-1.15+a*2.3/(1+n),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;i.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),i.ball(c,3.45,l,.1,t.trim,{d:0}),V.flag(i,c,3,l,1.15,.75,r[a%6],.25)}V.lamp(i,t,-1.6,3,It)},market(i,t,e,n){let s=2+n,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];n>2&&(i.push(0,0,-1.9,0,.72),Oe(i,t,e,n,0,0,4.6,2.8,2.2,{}),i.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;i.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let u of[-1,1])for(let f of[-1,1])i.box(u*.75,0,f*.5,.09,f<0?1.9:1.5,.09,t.dark);i.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),i.box(0,.66,.45,1.6,.07,.6,t.wood);let A=i.kind;i.kind=4;for(let u=0;u<6;u++){let f=-.95+u*.3167,d=f+.3167;i.quad([f,1.42,.95],[d,1.42,.95],[d,2.05,-.6],[f,2.05,-.6],l[u%2]),i.quad([d,1.38,.95],[f,1.38,.95],[f,2.01,-.6],[d,2.01,-.6],re(l[u%2],"#000",.4)),i.quad([f,1.2,.97],[d,1.2,.97],[d,1.42,.95],[f,1.42,.95],l[u%2])}i.kind=A;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let u=0;u<14;u++)i.ball(-.6+u%7*.2,.79,.32+(u/7|0)*.22,.09,h,{d:0,j:.2});i.pop()}V.crate(i,-1,1.1,.55,.4),V.barrel(i,.9,1.2,.9),V.sack(i,.2,1.6,.36),V.sack(i,-.25,1.3,.32),n>1&&V.cart(i,.1,3.2,.7,"#c07a35"),V.lamp(i,t,-3.3,1.6,0)},smith(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),Oe(i,t,e,n,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){i.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),V.dome(i,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])i.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),i.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),i.smokes.push(i.at(r,4.4,-1.6).toArray())}if(e===1){i.push(1.9,0,.2),i.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])i.box(a*.7,0,o,.3,.5,.3,"#8a8177");i.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),i.with("altin",()=>i.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),V.arch(i,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),i.fires.push([...i.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];i.with("altin",()=>{for(let a=0;a<3;a++)i.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),i.pop(),V.awning(i,t,3.1,-1,1.7,1.9,1.7,It/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])V.pot(i,a,o,c,c>1?"#a8653f":"#b8734f")}else{i.push(1.8,0,-.7),i.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),V.stones(i,2.2,.85,1.9,34,t.stone),i.em=2.2,i.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&i.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),i.em=0;for(let r=0;r<12;r++)i.ball((i.r()-.5)*1.1,.9,.35+(i.r()-.5)*.7,.11,"#2a2220",{d:0});i.box(0,.85,-.6,1.9,1.1,.7,t.stone2),i.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),V.chim(i,0,2.4,-.45,1.3+n*.22,1.3,t.stone),e!==2&&i.fires.push([...i.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])i.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(V.arch(i,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),i.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,ln(t,n)),i.pop(),e===0)V.shield(i,3.3,1.2,.5),V.shield(i,3.6,.4,.8,"#a8432f");else{V.rune(i,t,-2.9,2.2,1.7,.4),i.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])i.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}i.pop(),V.anvil(i,1.3,1.9),i.workers.push([1.3,2.5,It,1]),V.barrel(i,2.7,2,.95),e!==1&&V.rack(i,t,-1.3,2.4,.1),n>2&&(e===0&&V.rack(i,t,-2.9,1.7,.7),i.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),i.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(i,t,e,n){let s=.8+n*.045;i.push(0,0,0,0,s),Oe(i,t,e,n,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),n>3&&Oe(i,t,e,n,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0,fin:1}),i.pop();let r=2+n*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?V.crate(i,c,l,.62,i.r()):V.barrel(i,c,l),a>5&&V.crate(i,c-o*.1,l,.5,i.r(),.62)}V.logs(i,-3,.5,Math.min(4,1+n),2,0),e===1&&(V.awning(i,t,2.9,2.4,2.4,1.6,1.5,0),V.pot(i,-2.9,2.2,1.1)),n>1&&V.cart(i,.4,3.4,1.1,"c")},gran(i,t,e,n){let s=Math.min(4,1+Math.ceil(n/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+n*.05,A=a?1.9:2.5+n*.16;i.push(o,0,c);for(let h=0;h<6;h++){let u=h/6*6.283;i.beam([Math.sin(u)*l*.8,0,Math.cos(u)*l*.8],[Math.sin(u)*l*.8,.6,Math.cos(u)*l*.8],.2,t.dark)}if(i.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let u=h/14*6.283;i.box(Math.sin(u)*l,.69,Math.cos(u)*l,l*.46,A,.14,t.wood2,{ry:u,j:.16})}i.cyl(0,.69,0,l,l,A,12,t.dark);for(let h of[.3,.72])i.cyl(0,.69+A*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else i.cyl(0,.69,0,l,l*(e===1?.9:1),A,14,e===1?t.wall:t.stone,{j:.05}),e===2&&ae.Wall_Plaster_Straight?eo(i,l*1.02,.69,A,8,1,()=>"duz",{dk:.16}):e===2?V.rstones(i,l+.02,A,34,t.stone,.69):i.cyl(0,.69+A*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?V.dome(i,0,.69+A,0,l*.95,t.wall,{n:14}):i.croof(0,.66+A,0,l+.5,l*1.15,16,ln(t,n),{bell:1,kind:e===2?3:1}),V.door(i,t,e,0,.75,l+.08,0,.6,.95),i.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),i.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let u=h/5;i.beam([-.22,.72*(1-u),l+.1+.85*u],[.22,.72*(1-u),l+.1+.85*u],.06,t.wood)}i.pop()}for(let a=0;a<2+n;a++)V.sack(i,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);n>1&&V.cart(i,-1.7,3,-.8,"g")},barr(i,t,e,n){let s=.82+n*.04;if(e===1){i.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+n*.12,l=(h,u,f,d)=>{i.push(h,0,u,d),i.box(0,0,0,f,.42,.74,t.stone2),i.box(0,.4,0,f,c,.62,t.wall,{j:.02}),i.box(0,.4+c,.22,f,.22,.16,t.wall);let m=Math.round(f/.62);for(let p=0;p<m;p++)i.box(-f/2+(p+.5)*f/m,.62+c,.22,.32,.28,.2,t.wall,{j:.04});i.pop()},A=(h,u,f,d)=>{i.push(h,0,u),i.box(0,0,0,f*2+.14,.5,f*2+.14,t.stone2),i.box(0,.45,0,f*2,d,f*2,t.wall,{tp:.97,j:.02}),i.box(0,d+.4,0,f*2+.12,.14,f*2+.12,t.wall),V.crenel(i,f*1.9,f*1.9,d+.5,t.wall,.32,.24);for(let m=0;m<4;m++)V.win(i,t,1,Math.sin(m*It/2)*f*.99,d*.62,Math.cos(m*It/2)*f*.99,m*It/2,.38,.5);i.pop()};l(0,a,2*r,It),l(-r,(a+o)/2,o-a,-It/2),l(r,(a+o)/2,o-a,It/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);A(-1.6,-3,1.5,n>2?4.3:3);for(let h of[-1,1])A(h*r,o,.85,c+.8),A(h*r,a,n>1?1:.8,c+1.1);i.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),V.arch(i,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),i.box(0,c+1.35,o,2.85,.13,1.15,t.wall),V.crenel(i,2.6,.9,c+1.45,t.wall),V.tent(i,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])V.cloth(i,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");V.dummy(i,-2.6,1.2,.3),V.target(i,3.4,1.7,-.6),V.rack(i,t,-.6,.2,.1),i.pop(),i.workers.push([-1.8*s,1.5*s,-1.2,1]),V.brazier(i,1.7,4.4,.9);return}if(e===2){i.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;i.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){i.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])i.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}i.vault(0,.55,0,r,a,o,t.roof,t.trim),i.push(.4,0,a/2-.1),i.push(0,0,0,It/2),i.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),i.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),i.pop();for(let c of[-1,1])i.box(c*.8,0,.7,.2,2,.2,t.dark);V.arch(i,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),V.steps(i,0,.75,1.5,2,t.stone),i.push(0,2.35,.82,0,1,It/2),i.em=1.5,i.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),i.em=0,i.pop(),i.pop();for(let c of[-2,2.3])V.win(i,t,2,c,1.05,a/2+.02,0,.5,.6);i.pop(),V.low(i,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),V.low(i,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),V.target(i,3.5,.1,-.55),V.target(i,3.6,1.3,-.7),n>1&&V.target(i,3.5,2.5,-.9),V.dummy(i,-2.6,2.4,.3),V.rack(i,t,-.9,1.3,.1),V.banner(i,t,-1.2,4.7,2.9,.9),n>1&&V.banner(i,t,4.3,-.3,3.2,.9),i.workers.push([1.6,2.4,1.2,1]),n>3&&kn(i,t,2,n,-4,-3,.85,4,{});return}if(i.push(0,0,0,0,s),Oe(i,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),i.push(-.6,3.5,-.65,It/2),i.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),i.gfill(-.75,0,0,1.3,.8,t.wood,-1),i.pop(),n>1&&(i.push(-4.2,0,-1.8,0),i.box(0,0,0,1.4,.4,2.4,t.stone2),i.box(0,.4,0,1.3,1.3,2.3,t.wood),i.push(0,0,0,-It/2),i.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),i.pop(),i.pop()),n>2&&kn(i,t,0,1,3.8,-2,.85,4,{}),n>1)for(let r of[-2.4,1.3])V.cloth(i,r,2.5,.02,.55,1.5,t.ban,t.gold);if(i.pop(),V.fence(i,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),V.fence(i,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),V.dummy(i,-2.9,1.7,.3),V.dummy(i,-1.7,2.6,-.2),V.target(i,3.2,1,-.5),n>1&&V.target(i,2,.9,-.2),V.rack(i,t,.3,.9,0),n>2&&V.rack(i,t,-3.3,3.2,.7),i.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),V.brazier(i,3.6,3.2,.9),n>1)for(let r of[-1,1])V.banner(i,t,r*1.05,4.3,2.9,.85)},stab(i,t,e,n){let s=2+Math.ceil(n/2),r=s*1.35;i.push(0,0,-1.7,0,.95),i.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;i.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),i.box(c,0,.95,.2,2.05,.2,t.dark),i.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;i.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&V.horse(i,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),i.box(c,.75,.98,1.1,.1,.08,t.wood2)}i.gable(0,2,0,r+.3,2.5,1.25,ln(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])i.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);i.pop(),V.fence(i,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),V.horse(i,-1.7,1.9,1.1,"#96602e"),n>2&&V.horse(i,1.7,2.1,-.7,"#3b2a20"),n>1&&V.hay(i,3,.6,.95),V.bale(i,-3.1,.5,.4),V.bale(i,-3.2,1.1,.1),i.box(.2,0,3.1,1.5,.36,.5,t.wood2),i.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(i,t,e,n){let s=.85+n*.04;i.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])i.box(r,0,a,.24,2.3,.24,t.dark);i.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),i.box(-2,0,-.6,.14,1.4,1.6,t.wood2),i.gable(0,2.3,0,4.4,3.2,1.6,ln(t,n),{trim:n>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])i.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);i.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])i.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);if(V.wheel(i,-.4,.95,-.5,.3),V.wheel(i,1.4,.5,-1.1,.5),i.pop(),i.push(1.9,0,1.6,-.5,.95+n*.05),ae.mancinik)i.kit("mancinik",0,0,0,0,1,{ahsap:qt(t.wood,"ahsap",1.1),demir:qt("#5a5e64","demir"),saz:qt("#c0a570","duz"),kaya:qt("#8b8f92","kaya")});else{for(let r of[-1,1]){i.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])V.wheel(i,r*.78,.42,a,.42);i.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),i.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}i.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),i.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),i.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),i.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),i.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),i.box(0,.75,.85,.6,.5,.5,"#5e5f62")}i.pop(),V.logs(i,-3.2,2,Math.min(4,2+(n>>1)),2.2,.3),i.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])i.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),i.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(i.workers.push([-.6,3.1,It,1]),n>3){i.push(3.4,0,-1.4,.2),i.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])V.wheel(i,r*.6,.34,a,.34);i.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),i.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),i.pop()}},cranny(i,t,e,n){let s=.8+n*.06;i.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";i.kind=e===2?3:1,i.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>i.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),i.kind=0,V.rocks(i,0,-.4,9,2.4,t.stone2,.5),i.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),V.push,i.push(0,0,1.2),V.stones(i,2,1.7,.9,30,t.stone),i.pop(),i.box(0,1.65,1.35,2.4,.26,1.2,t.stone),V.door(i,t,0,0,.05,1.68,0,1,1.35),i.pop(),V.barrel(i,1.7,1.4,.8),V.lamp(i,t,-1.6,1.7,It,1.6),n>2&&V.crate(i,1.9,.5,.5,.5)},treas(i,t,e,n){let s=.8+n*.045;if(i.push(0,0,0,0,s),e===0?Oe(i,t,0,n,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(Oe(i,t,1,n,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),V.dome(i,0,3.2,-.4,1.2,t.gold,{n:18})):Oe(i,t,2,n,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),n>1)for(let a of[-1,1])for(let o of[-1.9,1.2])i.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),i.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),n>3&&(e===1?V.dome(i,a*2.05,3.2,o,.5,t.gold,{n:12}):i.croof(a*2.05,3.15,o,.62,.7,8,ln(t,n)));i.pop(),i.kind=2;let r=14+n*14;i.lathe(-1.9,0,2.5,[[.6+n*.05,0],[.4+n*.04,.2+n*.02],[.12,.4+n*.05],[0,.44+n*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=i.r()*6.28,c=Math.sqrt(i.r())*(.7+n*.06),l=Math.max(.02,(.42+n*.05)*(1-c/(.62+n*.05)));i.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,i.j("#f5c53c",.15),{cap:1})}i.kind=0,i.push(1.7,0,2.5,-.3),i.box(0,0,0,.95,.42,.6,"#7a4a26"),i.kind=2,i.box(0,.4,0,.82,.1,.48,"#f0bd38"),i.kind=0,i.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])i.box(a*.4,0,.01,.08,.44,.64,t.trim);i.pop();for(let a of[-1,1])V.brazier(i,a*1.05,2.3,.85,.8)},rally(i,t,e,n){i.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:re(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;i.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;i.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}i.em=1.6,i.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),i.em=0,i.fires.push([...i.at(0,.3,0).toArray(),1.7+n*.12]),i.smokes.push(i.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;i.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),i.push(-.55,.16,0,0,1,0,-It/2),i.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop()}let s=1+n;for(let r=0;r<s;r++){let a=It+(r-(s-1)/2)*.52;V.banner(i,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,n-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;i.push(o,0,c,a+It);let l=i.kind;i.kind=4;let A=r%2?"#e8dcc0":t.ban,h=.95,u=1.15,f=1.5;for(let d of[-1,1]){let m=[d*h,0,u],p=[d*h,0,-u],g=[0,f,-u],I=[0,f,u];i.quad(m,p,g,I,i.j(A,.03)),i.quad(I,g,p,m,i.j(A,.03))}i.tri([h,0,-u],[0,f,-u],[-h,0,-u],re(A,"#000",.2)),i.tri([-h,0,u],[-.18,0,u],[0,f,u],pe(A)),i.tri([.18,0,u],[h,0,u],[0,f,u],pe(A)),i.tri([-.18,0,u-.02],[.18,0,u-.02],[0,f,u-.02],pe("#2a1c12")),i.kind=l,i.pop()}},trap(i,t,e,n){i.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),i.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+n*3;s++){let r=i.r()*6.28,a=Math.sqrt(i.r())*1.2;i.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+i.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;i.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(i,t,e,n){let s=.85+n*.04;i.push(0,0,0,0,s),Oe(i,t,e,n,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),i.pop();let r=i.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,A=1.55;r.beam([a,Math.sin(c)*A,Math.cos(c)*A],[a,Math.sin(l)*A,Math.cos(l)*A],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*A,Math.cos(c)*A],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}i.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),i.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),V.logs(i,2.4,1.6,Math.min(5,2+n),2.4,.15),n>1&&V.logs(i,.2,3,Math.min(4,1+n),2,1.6,.17),i.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),i.box(1.6,0,3.4,.9,.5,.5,t.dark),i.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),i.push(1.7,.6,3.4,0,1,0,It/2),i.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),i.pop(),i.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)i.cyl(-1.4+i.r()*1.5,0,2+i.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(i,t,e,n){for(let s=0;s<12;s++)i.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])i.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});i.push(1.6,0,-1,0,.7+n*.035),Oe(i,t,e===1?1:e,n,0,0,2.8,2.4,1.6,{}),i.pop(),i.push(-.5,0,-1),i.beam([0,0,0],[0,3,0],.26,t.dark),i.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),i.beam([0,2,0],[-1,3.1,0],.1,t.dark),i.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),i.push(-1.6,1.2,-.8,0,1,It/2),i.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),i.pop(),i.pop(),V.logs(i,1.7,1.9,Math.min(5,2+n),2.6,1.5),n>2&&V.logs(i,2.9,-.3,3,2,.2),i.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)i.push(-3.4-s*.36,-.42,2.2,0,1,It/2),i.cyl(0,0,0,.17,.17,2.6,6,i.j("#8a5c34",.1),{cap:1,bot:1}),i.pop();V.lamp(i,t,-5.6,1.1,It,1.7)},f2(i,t,e,n){let s="#a2614a";i.push(-.8,0,-.6,0,.85+n*.04),i.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),V.rstones(i,1.55,.8,30,"#ab6a50"),V.arch(i,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),i.fires.push([...i.at(0,.15,1.55).toArray(),.6]),i.smokes.push(i.at(0,3.2,0).toArray()),i.pop();let r=(a,o,c,l)=>{i.push(a,0,o,l);for(let A=0;A<c;A++)for(let h=0;h<4;h++)for(let u=0;u<2;u++)i.box((h-1.5)*.34,A*.19,(u-.5)*.5,.3,.17,.46,s,{j:.16});i.pop()};r(1.6,.4,2+n,.1),r(1.9,1.7,1+n,-.2),n>2&&r(.4,2.3,n,.4),i.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])i.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);i.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,ln(t,n),{kind:e===2?3:1}),r(2.4,-1.6,3,0),i.workers.push([.6,1.1,1.8,1])},f3(i,t,e,n){i.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),i.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),i.push(0,0,0);for(let s of[-1,1])i.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),i.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);i.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),i.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),i.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),i.pop(),i.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),i.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;i.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}i.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1,d:2}),i.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1,d:2}),V.cart(i,1.2,3.1,1.3,"#9c644c"),n>1&&(i.push(-2.6,0,-2,.4,.6+n*.03),Oe(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop()),i.workers.push([2.2,1.6,1,1]);for(let s=0;s<n;s++)i.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(i,t,e,n){let s=e===1?"#b98a58":"#75777a";i.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])ae.kaya0?i.kit("kaya"+(r*7+o*3+40|0)%4,r,a,o,r*2+o,c*1.04,{kaya:qt(s,"kaya")}):i.with("kaya",()=>i.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));i.kind=0,i.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])i.box(r*.95,0,1.15,.28,2,.28,t.dark);i.box(0,1.95,1.15,2.5,.3,.34,t.dark),i.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),i.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),i.em=1.2,i.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),i.em=0,i.lamps.push([...i.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])i.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)i.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);i.push(0,.1,2.7),i.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])i.push(r*.38,.16,a,0,1,0,It/2),i.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),i.pop();for(let r=0;r<9;r++)ae.cevher?i.kit(r%3?"kaya"+r%4:"cevher",(i.r()-.5)*.6,.74,(i.r()-.5)*.8,i.r()*6,.2,{kaya:qt("#6f7f92","kaya"),boya:qt("#c4d0dc","demir",1.1)}):i.ball((i.r()-.5)*.6,.76,(i.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});i.pop();for(let r=0;r<4+n*3;r++){let a=1.9+(i.r()-.5)*1.1,o=.15+i.r()*.15*n,c=1.9+(i.r()-.5)*1.1;ae.cevher?i.kit(r%3?"kaya"+r%4:"cevher",a,o,c,i.r()*6,.27,{kaya:qt("#6d7c8f","kaya"),boya:qt("#c4d0dc","demir",1.1)}):i.ball(a,o,c,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15})}i.workers.push([-1.6,1.8,2.8,1]),n>2&&(i.push(-2.8,0,1.7,.4,.55),Oe(i,t,e,n,0,0,2.8,2.4,1.6,{}),i.pop())},f5(i,t,e,n){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];i.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,A=-2.7+o*1.05,h=l+(i.r()-.5)*.2,u=a+i.r()*.45;if(ae.blok0){let f=Math.max(1,Math.round(u/.85));for(let d=0;d<f;d++)i.kit("blok"+(i.r()*3|0),h+(i.r()-.5)*.08,-.2+d*u/f,A+(i.r()-.5)*.1,(i.r()<.5?0:It)+(i.r()-.5)*.08,[1.24,u/f+.02,1.25],{kaya:qt(s,"kaya",.9+i.r()*.2)})}else i.box(h,-.2,A,1.24,u,1.25,s,{j:.08})}}),i.kind=0,V.rocks(i,0,.9,10,3,s,.35);for(let a=0;a<2+n*2;a++)ae.blok0?i.kit("blok"+a%3,-1.9+a%4*.8,(a/4|0)*.5,2.3,(i.r()-.5)*.1,[.72,.49,.6],{kaya:qt(re(s,"#ffffff",.18),"kaya")}):i.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,re(s,"#fff",.18),{j:.06,ry:(i.r()-.5)*.1});i.push(2.3,0,1.1,-.5),i.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])i.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);i.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),i.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),i.box(-1.85,1.45,0,.6,.45,.5,re(s,"#fff",.2)),V.wheel(i,.1,1,.25,.5),i.pop(),i.workers.push([-.4,1.5,It,1],[.9,1.8,2.6,1]),n>2&&V.cart(i,.8,3.3,1.4,s)},f6(i,t,e,n){jA(i,t,e,n,4.4,3.4,0)},f7(i,t,e,n){jA(i,t,e,n,4.2,3.4,1)},f8(i,t,e,n){jA(i,t,e,n,4.4,3.2,2)}};V.palmPot=(i,t,e)=>{i.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let n=0;n<7;n++){let s=n*.9;i.beam([t,.4,e],[t+Math.sin(s)*.5,.95+n%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function jA(i,t,e,n,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",A=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];i.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,u=.55+n*.09;for(let d=0;d<h;d++){let m=-c+.95+d*(c*2-1.3)/(h-1);if(i.box(0,.04,m,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08}),ae.ekin0){{let g=a===2?1:.95,I=Math.round(o*2/g);for(let x=0;x<I;x++){let y=-o+.6+x*(o*2-1.2)/(I-1);if(a===0&&y<-o+3.2&&m<-c+3||a===1&&y>-1.9&&y<3.8&&m<-c+3.2)continue;let M=qt(re(A[0],A[1],i.r()),"duz",1.05),B=qt(re(re(A[0],A[1],i.r()),l,.42),"duz");i.kit(a===2?"ekin1":"ekin0",y,.06,m,(i.r()-.5)*.7+(i.r()<.5?It:0),[1.12,(.62+n*.075)*(.88+i.r()*.24),a===2?.8:.85],{e1:B,e2:a===2?qt("#c4622c","duz"):M})}}continue}let p=Math.round(o*2/.26*u);for(let g=0;g<p;g++){let I=-o+.25+(g+i.r()*.7)*(o*2-.5)/p;if(a===0&&I<-o+3&&m<-c+3||a===1&&I>-1.7&&I<3.6&&m<-c+3.2)continue;let x=(.55+n*.06)*(.8+i.r()*.4),y=i.r()*3,M=Math.cos(y)*.13,B=Math.sin(y)*.13,C=re(A[0],A[1],i.r()),v=re(C,l,.5);for(let[T,R]of[[M,B],[-B,M]]){let U=[I-T,.1,m-R],G=[I+T,.1,m+R],k=[I+T*1.25,.1+x,m+R*1.25],P=[I-T*1.25,.1+x,m-R*1.25],K=[0,1,.25],nt=i.ao,N=i.kind;i.ao=0,i.kind=2,i.tri(U,G,k,[v,v,C],K,K,K,[0,0,.28]),i.tri(U,k,P,[v,C,C],K,K,K,[0,.28,.28]),i.tri(G,U,P,[v,v,C],K,K,K,[0,0,.28]),i.tri(G,P,k,[v,C,C],K,K,K,[0,.28,.28]),i.ao=nt,i.kind=N}}}if(V.fence(i,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),V.fence(i,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)i.push(-o+1.3,0,-c+1.1,.2,.62+n*.03),Oe(i,t,e,n,0,0,3.2,2.7,1.7,{chim:1}),i.pop(),V.hay(i,o-.8,-c+.5,1);else if(a===1){let d=2.7+n*.3;i.push(0,0,-c+1.2),e===0?i.cyl(0,0,0,1.25,.85,d,8,t.wood2,{j:.12}):(i.cyl(0,0,0,1.3,.9,d,12,t.wall,{j:.04}),e===2&&V.rstones(i,1.28,d,40,t.stone,0,.9)),V.door(i,t,e,0,0,1.22,0,.7,1.15),V.win(i,t,e,0,d*.6,1.05,0,.36,.45),e===1?V.dome(i,0,d,0,.95,t.trim,{n:12}):i.croof(0,d-.05,0,1.2,1.2,12,ln(t,n),{bell:1,kind:e===2?3:1});let m=i.sub([0,d*.97,1.35],[0,0,1],.7);for(let p=0;p<4;p++){m.push(0,0,0,0,1,0,p*It/2+.3),m.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let I=0;I<6;I++)m.box(.24,.55+I*.3,.02,.5,.05,.04,t.wood);let g=m.kind;m.kind=4,m.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),m.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),m.kind=g,m.pop()}if(m.ball(0,0,.05,.16,t.trim,{d:0}),i.beam([0,d*.97,.6],[0,d*.97,1.35],.16,t.dark,{n:6}),n>2){if(i.push(2.5,0,.1),e===0){for(let p=0;p<12;p++){let g=p/12*6.283;i.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}i.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let p of[.5,1.5])i.cyl(0,p,0,.89,.89,.11,12,t.dark);i.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)i.cyl(0,0,0,.82,.8,.6,14,t.stone2),i.cyl(0,.6,0,.8,.78,1.8,14,t.wall),i.cyl(0,2.1,0,.81,.81,.3,14,t.acc),V.dome(i,0,2.4,0,.78,t.wall,{n:14});else{for(let p=0;p<4;p++){let g=p*1.571+.8;i.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}i.with("saz",()=>i.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),i.croof(0,2.25,0,1.15,.65,12,t.low2)}i.pop()}i.pop()}else for(let d=0;d<2+(n>>1);d++)V.hay(i,o-.9-d*1.3,-c+.4,.8);let f=a===1?2.6:1.2;i.beam([f,0,.6],[f,1.7,.6],.08,t.dark),i.beam([f-.55,1.2,.6],[f+.55,1.2,.6],.07,t.dark),i.box(f,.7,.6,.42,.62,.26,t.acc,{tp:.8}),i.box(f-.42,1.08,.6,.4,.2,.18,t.acc),i.box(f+.42,1.08,.6,.4,.2,.18,t.acc),i.ball(f,1.55,.6,.18,"#d8bb7c"),i.cyl(f,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),i.cyl(f,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),i.workers.push([-1.2,c-.4,2.6,1]),n>1&&V.sack(i,1.5,c+.9,.36)}function J1(i,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;i.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),i.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}i.box(0,0,e*.4,.1,1,.1,t.post),i.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),i.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),i.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),V.logs(i,-e*.35,-e*.1,2,1.4,.5,.13),V.crate(i,e*.4,-.2,.45,.3)}function io(i,t,e,n,s){let r=!s&&en(e)&&aa(`${i}_${t}_${en(e)}`);if(r)return r;let a=ss[t],o=new Li(i.length*31+i.charCodeAt(0)*7+i.charCodeAt(i.length-1)+t*101);o.workers=[],o.subs=[],o.sub=(A,h,u)=>{let f=new Li(5);return f.ao=0,o.subs.push({g:f,p:o.at(...A),ax:h,sp:u,m:o.m.clone()}),f};let c=en(e),l=md(i);return o.t=c,l&&(Z1(o,a,t,i,n),o.push(0,l,0)),!c&&i[0]!=="f"?(J1(o,a,n*.62),o.workers=[]):(o.skel=!!s,q1[i](o,a,t,Math.max(1,c)),s&&(o.skel=!1,o.fires=[],o.smokes=[],o.workers=[],o.subs=[],V.scaf(o,a,n,Math.min(4.6,Math.max(2.6,o.top*.62))))),o.workers.forEach(A=>A[3]=l),o}var gd={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},X1=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],md=i=>i==="main"?.34:gd[i]?.2:0;function Z1(i,t,e,n,s){let r=X1[e][gd[n]];e===0&&n==="market"&&(r="z0c"),e===1&&n==="embassy"&&(r="z1a"),e===2&&n==="market"&&(r="z2b");let a=md(n),o=n==="main"?7.3:s*.94,c=4,l=i.ao,A=Me(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;i.ao=0,i.kind=2;for(let u=0;u<c;u++)for(let f=0;f<c;f++){let d=-o+u*2*o/c,m=d+2*o/c,p=-o+f*2*o/c,g=p+2*o/c,I=Math.max(1,Math.round(2*o/4.6)),x=u/c*I,y=(u+1)/c*I,M=(1-f/c)*I,B=(1-(f+1)/c)*I;i.quad([d,a,g],[m,a,g],[m,a,p],[d,a,p],A,0,[[x,B],[y,B],[y,M],[x,M]])}i.kind=0;for(let[u,f,d]of[[0,o,0],[o,0,It/2],[0,-o,It],[-o,0,-It/2]]){i.push(u,0,f,d);let m=Math.round(2*o/1.05);for(let p=0;p<m;p++){let g=2*o/m;i.with(e===1?r==="z1a"&&p%1===0?"siva":"kumtasi":"kaya",()=>i.box(-o+(p+.5)*g,-.1,-.04,g-.04,a+.08+i.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&n==="main"&&i.box(0,.02,.13,2*o,a*.7,.06,t.trim),i.pop()}if(r==="z2d"){i.em=1.5;for(let[u,f]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let d=0;d<4;d++){let m=d*1.571+.4;i.box(u*o+Math.sin(m)*.13,a-.02,f*o+Math.cos(m)*.13,.15,.05,.15,"#58d66c",{ry:m,j:0})}i.em=0}if(n==="tower"){if(e===1)for(let u=0;u<3;u++)i.box(0,0,o+.55-u*.25,1.7,.08+u*.07,.28,t.stone);else V.rocks(i,0,0,9,o*.1,t.stone,.1);i.with("kaya",()=>{for(let u=0;u<9;u++){let f=u*.7+.3,d=o*(1+i.r()*.15);i.ball(Math.sin(f)*d,.1,Math.cos(f)*d,.28+i.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}i.ao=l}function Id(i,t,e,n){let s=en(t)&&aa(`wall_${i}_${en(t)}`);if(s)return s;let r=ss[i],a=new Li(77+i),o=en(t),c=e.n,l=n;a.workers=[],a.subs=[];let A=p=>e.at(p),h=120,u=e.gate,f=[];for(let p=0;p<=h;p++){let g=u+e.gap+(6.28318-2*e.gap)*p/h,I=A(g);f.push([I[0],l(I[0],I[1]),I[1],g])}let d=[.9,2.1,2.5,3,3.4,3.8][o],m=o<3&&i!==1||!o;for(let p=0;p<h;p++){let g=f[p],I=f[p+1],x=I[0]-g[0],y=I[2]-g[2],M=Math.hypot(x,y),B=Math.atan2(-y,x),C=Math.min(g[1],I[1])-.3;if(a.push((g[0]+I[0])/2,C,(g[2]+I[2])/2,B),o)if(m){let v=Math.round(M/.42);for(let T=0;T<v;T++){let R=-M/2+(T+.5)*M/v,U=d+.3+a.r()*.25;a.cyl(R,0,0,.23,.2,U,6,a.j(r.wood,.16)),a.cyl(R,U,0,.2,0,.36,6,r.wood2)}a.box(0,d*.45,-.2,M,.14,.1,r.dark),a.box(0,d*.85,-.2,M,.14,.1,r.dark),a.box(0,d*.45,.22,M,.12,.08,r.dark),o>1&&(a.box(0,d*.62,-.62,M+.05,.12,.8,r.wood2,{j:.1}),a.box(0,.2,-.9,.14,d*.62,.14,r.dark))}else{let v=i===1?r.wall:r.stone,T=2.1;a.box(0,0,0,M+.12,d+.3,T,v,{j:.05,tz:.86,tp:1});for(let U=0;U<(i===1?5:11);U++){let G=(a.r()-.5)*(M-.3),k=.2+a.r()*(d-.3);for(let P of[1,-1])a.r()<.7&&a.box(G,k,P*T/2*(1-.14*k/d),.3+a.r()*.35,.17+a.r()*.15,.1,v,{j:.2})}i===1&&a.box(0,d*.78,0,M+.1,.16,T*.96,r.trim),a.box(0,d+.28,0,M+.1,.12,T*.95,i===1?r.stone:r.stone2);let R=Math.max(1,Math.round(M/.8));for(let U=0;U<R;U++){let G=-M/2+(U+.5)*M/R;i===0?(a.cyl(G-.2,d+.3,T*.38,.16,.13,.85,5,a.j(r.wood,.15)),a.cyl(G-.2,d+1.15,T*.38,.13,0,.25,5,r.wood2),a.cyl(G+.18,d+.3,T*.38,.16,.13,.75,5,a.j(r.wood,.15)),a.cyl(G+.18,d+1.05,T*.38,.13,0,.25,5,r.wood2)):i===1?a.box(G,d+.36,T*.38,.44,.5,.26,v,{tp:.7}):a.box(G,d+.36,T*.38,.5,.42,.3,v,{j:.12})}a.box(0,d+.36,-T*.4,M,.3,.1,i===1?v:r.wood,{})}else if(a.box(-M/2,0,0,.16,1.3,.16,r.wood2,{j:.15}),p%9)for(let v of[.7,1.1])a.box(0,v,0,M,.1,.08,r.wood2,{j:.12});a.pop()}if(o){let p=o<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let g of p){let I=g/8*6.28318,x=A(I),y=l(x[0],x[1])-.3;if(a.push(x[0],y,x[1],0),m)kn(a,r,0,2,0,0,.95,d+1.5,{fire:1});else if(i===0){a.cyl(0,0,0,1.45,1.3,d+1.3,12,r.stone,{j:.08}),V.rstones(a,1.42,d+1.2,54,r.stone,0,1.3),a.cyl(0,d+1.2,0,1.6,1.6,.2,12,r.dark,{cap:1});for(let M=0;M<8;M++){let B=M/8*6.283;a.box(Math.sin(B)*1.35,d+1.4,Math.cos(B)*1.35,.16,1.1,.16,r.dark)}a.cyl(0,d+1.4,0,1.45,1.45,.45,12,r.wood,{j:.12}),a.croof(0,d+2.4,0,2,1.7,18,r.roof,{bell:1}),V.flag(a,0,d+4.6,0,1.1,.5,r.ban,.5),a.beam([0,d+3.9,0],[0,d+4.9,0],.07,r.trim),a.lamps.push([...a.at(0,d+1.9,0).toArray(),1.1])}else kn(a,r,i,o,0,0,i===1?1.35:1.3,d+(i===1?2.2:1.5),{wall:1});a.pop()}}if(o){let p=A(u),g=l(p[0],p[1])-.3,I=2.2;a.push(p[0],g,p[1]);let x=m?r.wood:i===1?r.wall:r.stone,y=d+1.6;for(let M of[-1,1]){if(a.push(M*(I+.5),0,0),i===2&&!m)a.cyl(0,0,0,1.45,1.25,y,14,x,{j:.08}),V.rstones(a,1.42,y,60,x,0,1.25),a.cyl(0,y,0,1.5,1.5,.25,14,r.wood2,{cap:1}),V.brazier(a,0,0,.5,1.5,y+.2);else{if(a.box(0,0,0,2.2,y,2.3,x,{j:.04,tp:.94}),m)for(let B=0;B<6;B++)for(let C of[-1.12,1.12])a.box(-.95+B*.38,0,C,.3,y,.14,r.wood2,{j:.14});else V.stones(a,2.2,y,2.3,i===1?26:60,x);if(i===1&&!m)a.box(0,y-.7,0,2.24,.2,2.34,r.trim),V.crenel(a,2,2.1,y,x),V.dome(a,0,y,0,.72,r.gold,{n:14});else{a.box(0,y,0,2.5,.16,2.6,r.wood2);for(let B of[-1,1])for(let C of[-1,1])a.box(B*1.05,y,C*1.1,.16,1.2,.16,r.dark);for(let B of[-1.2,1.2])a.box(0,y+.1,B,2.4,.5,.1,r.wood);a.croof(0,y+1.2,0,1.95,1.5,16,m?r.low:r.roof,{bell:1,kind:1})}}V.cloth(a,0,y-.5,1.32,1,2,r.ban,r.trim),a.pop(),V.brazier(a,M*1.75,2.3,1.1,1.1,.3)}a.box(0,2.6,0,I*2-.8,y-2.9,1.5,x,{bot:1,j:.03}),i===0||m?a.gable(0,y-.3,0,I*2-1,2,1.1,m?r.low:r.roof,{trim:r.trim,e:.25}):V.crenel(a,I*2-1,1.4,y-.3,x);for(let M of[-1,1]){a.push(M*(I-.75),.3,-.7,M*-1.25);for(let B=0;B<4;B++)a.box(-M*(.2+B*.34),0,0,.32,2.35,.12,r.door,{j:.12});a.box(-M*.7,.5,.08,1.35,.12,.06,"#45474c"),a.box(-M*.7,1.7,.08,1.35,.12,.06,"#45474c"),a.pop()}for(let M=0;M<6;M++)a.beam([-1.25+M*.5,2.2,.3],[-1.25+M*.5,3,.3],.09,"#3a3c40");a.pop()}return a}var j1=["#e8b48a","#c98c5c","#dfa87c"],th=class extends Li{part(t,e){let n=this.fxv;this.fxv=t,e(),this.fxv=n}tri(t,e,n,s,r,a,o){let c=this.fxv||0;super.tri(t,e,n,s,r,a,o,[c,c,c])}};function $1(i,t){let e=new th(3+t),n=ss[t],s=n.ban,r=j1[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=ge.duz;let c=(d,m)=>{for(let[p,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(p*.11,.1,0,.15,.44,.17,d,{j:0}),e.box(p*.11,0,.03,.17,.13,.27,m,{j:0})})},l=(d,m,p)=>{for(let[g,I,x]of[[-1,3,m],[1,4,p]])e.part(I,()=>{e.box(g*.3,.62,0,.13,.38,.15,d,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),x&&x(g*.3)})},A=(d=1.3)=>{e.ball(0,d,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,d-.03,.19,.05,.06,.05,re(r,"#a05a30",.3),{j:0})},h=(d,m=o)=>{e.box(0,.5,0,.42,.56,.28,d,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,m,{j:0})},u=(d=1.36)=>{if(t===0)e.cyl(0,d,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,d-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,d-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,d-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,d+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,d,0,.23,.1,.2,9,a,{cap:1});for(let m of[-1,1])e.beam([m*.2,d+.06,0],[m*.36,d+.16,0],.08,"#efe6cf"),e.beam([m*.36,d+.16,0],[m*.38,d+.34,0],.06,"#efe6cf",{tp:.3})}},f=d=>{e.push(d-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,n.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(i==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.56,.05],[d,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(d,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),A(),u(),e.box(0,.62,-.19,.4,.5,.04,re(s,"#000",.2),{j:0});else if(i==="spr")c("#6d5a45",o),h(re(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,f,d=>{e.beam([d,.1,.12],[d,1.95,.12],.05,"#8a5c34"),e.box(d,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(d,1.7,.12,.02,.2,.02,s,{j:0})}),A(),u();else if(i==="arc"){c("#7d6a4c","#5b3f28"),h(re(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",d=>{for(let p=0;p<6;p++){let g=(p/6-.5)*2.4,I=((p+1)/6-.5)*2.4;e.beam([d,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[d,.62+Math.sin(I)*.55,.1+Math.cos(I)*.24],.05,"#7a4a24")}e.beam([d,.11,.18],[d,1.13,.18],.015,"#efe6cf")}),A(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let d=0;d<3;d++)e.beam([-.1+d*.04,1.1,-.22],[-.16+d*.05,1.28,-.23],.03,"#f3e6c6")}else if(i==="cav"){let d=["#8a5a34","#c9b190","#5a3a26"][t],m=re(d,"#1c120a",.55);for(let[p,g,I]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(I,()=>{e.beam([p,.78,g],[p,.1,g],.15,d,{tp:.7}),e.box(p,0,g+.02,.15,.13,.18,m,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,d,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,d,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,d,{d:.27,tp:.7});for(let p of[-1,1])e.box(p*.07,1.78,.92,.05,.14,.05,d,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,m,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,m),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,n.trim,{j:0}),e.push(0,.72,-.05);for(let p of[-1,1])e.box(p*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),f(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),A(),u(),e.pop()}else if(i==="sheep"){for(let[d,m,p]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(p,()=>e.box(d,0,m,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let d=+i[1];e.kind=9,d===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),d===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,d===2?m=>{e.kind=0,e.beam([m,.56,-.2],[m,.56,.55],.05,"#8a5c34"),e.box(m,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,A(),d===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function tC(i,t,e,n,s){let r=new ji(t,e,n),a=new Float32Array(n*4);return t.setAttribute("an",new Ii(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Va),r.count=0,r.receiveShadow=!0,i.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var Cd={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},_d={},eC=i=>_d[i]||(_d[i]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Tt(i)));function Ed(i,t,e,{blobG:n,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=xn(5+t),A=[],h=new le,u=new Ye,f=new X(0,1,0),d=new X,m=new X,p={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let N in g){let $=$1(N,t);N[0],p[N]=tC(i,$,e,g[N]),p[N].list=[]}let I=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],x=new Tt,y=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],M=N=>{let $=[],j=0;for(let rt=0;rt<N.length;rt++){let ut=N[rt],dt=N[(rt+1)%N.length],Ft=Math.hypot(dt[0]-ut[0],dt[1]-ut[1]);$.push([ut,dt,Ft,j]),j+=Ft}return{o:$,s:j}},B=y.map(M),C=(N,$)=>{$=($%N.s+N.s)%N.s;for(let[j,rt,ut,dt]of N.o)if($<=dt+ut){let Ft=($-dt)/ut;return[j[0]+(rt[0]-j[0])*Ft,j[1]+(rt[1]-j[1])*Ft,Math.atan2(rt[0]-j[0],rt[1]-j[1])]}return[N.o[0][0][0],N.o[0][0][1],0]},v=(N,$)=>(p[N].list.push($),A.push($),$.k=N,$.ph=l()*6.28,$.s=$.s||1,$),T=1.12;for(let N=0;N<34;N++){let $=B[N%B.length];v(["v0","v1","v0"][N%3],{lp:$,d:l()*$.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:T*(.94+l()*.1),c:I[N%5]})}for(let N=0;N<16;N++){let $=N>>1,j=N%2?.62:-.62;v(N<4?"cav":N<10?"inf":"spr",{lp:B[0],d:-($*(N<4?2.3:1.35))-(N>=4?1.9:0)+20,v:1.55,off:j,s:N<4?1.2:1.25,sync:1})}for(let N=0;N<20;N++)v(N<12?"inf":"arc",{x:-20+N%4*1.35-(N<12,0),z:28.4+(N>>2)*1.25,ry:0,drill:N<12?1:0,s:1.22,sync:1});for(let N=0;N<9;N++)v("cav",{x:-31.4+N%3*1.9,z:28.6+(N/3|0)*2.5,ry:0,s:1.15});for(let N=0;N<12;N++)v("spr",{x:15.6+N%4*1.35,z:28.6+(N>>2)*1.35,ry:0,s:1.22,sync:1});for(let N=0;N<18;N++){let $=(N+.5)/18*6.283,j=a.at($);Math.abs(j[0])<6&&j[1]>30||v(N%3?"spr":"arc",{wall:$,v:.0022*(N%2?1:-1),s:1.15})}for(let N of[-1,1])v("spr",{x:N*2.1,z:40.4,ry:0,s:1.25}),v("inf",{x:N*3.3,z:7.9,ry:0,s:1.25});for(let N=0;N<8;N++)v("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let R=0,U=[],G=300,k=new Float32Array(G*4);n.index=r.index,n.setAttribute("position",r.attributes.position),n.setAttribute("uv",r.attributes.uv),n.setAttribute("ip",new Ii(k,4));let P=new we(n,s);P.frustumCulled=!1,P.renderOrder=2,i.add(P);let K=0;return{workers(N){p.v2.list=p.v2.list.filter($=>!$.wk),A.splice(0,A.length,...A.filter($=>!$.wk)),N.forEach(([$,j,rt,ut],dt)=>v("v2",{x:$,z:j,ry:rt,y:ut,wk:1,s:T,c:I[dt%5]}))},wallH(N){K=N},tick(N,$){let j=0;for(let rt in p){let ut=p[rt],dt=ut.list,Ft=Cd[rt]&&c?c(Cd[rt]):null;if(ut.m.count=Ft?0:dt.length,Ft&&Ft.bas(),dt.forEach((H,Et)=>{let Qt=H.x,zt=H.z,St=H.ry||0,Vt=H.y||0,fe=0,Gt=0,Ae=0;if(H.lp){H.d+=H.v*$;let Yt=C(H.lp,H.d),de=H.v<0?Math.PI:0;H.a==null&&(H.a=Yt[2]+de);let Wt=Yt[2]+de-H.a;Wt=Math.atan2(Math.sin(Wt),Math.cos(Wt)),H.a+=Wt*Math.min(1,$*5),St=H.a,Qt=Yt[0]+Math.cos(Yt[2])*H.off,zt=Yt[1]-Math.sin(Yt[2])*H.off,fe=.55,Ae=Math.abs(H.v)*(rt==="cav"?4.6:5.6)}else if(H.wall!=null){H.wall+=H.v*$;let Yt=a.at(H.wall),de=a.at(H.wall+.002*Math.sign(H.v));Math.abs(Yt[0])<6&&Yt[1]>30&&(H.v=-H.v),Qt=Yt[0],zt=Yt[1],St=Math.atan2(de[0]-Yt[0],de[1]-Yt[1]),Vt=K,fe=.4,Ae=5}else H.wk?Gt=1:H.drill?Gt=.7:H.gr&&(fe=0);if(Vt+=H.wk||H.drill||H.lp?0:Math.abs(Math.sin(N*1.6+H.ph))*.02,Ft){let Yt=H.ph*.4,de=H.wk?0:H.drill||rt==="arc"&&!H.lp&&H.wall==null?(N+(H.drill?0:(Et>>2)*.35))%2.5:9;Ft.ekle(Qt,(H.y||0)+(H.wall!=null?K:0)+.04,zt,St,H.s*.86,H.wk?"sal":H.lp||H.wall!=null?"yur":de<1.35?"sal":H.drill?"haz":"dur",H.lp||H.wall!=null?N*Math.max(.75,Math.abs(H.v)*.62)+(H.sync?0:Yt):H.wk?N+H.ph:de<1.35?de:N+Yt,H.c?eC(H.c):null)}else ut.m.setMatrixAt(Et,h.compose(d.set(Qt,Vt+.04,zt),u.setFromAxisAngle(f,St),m.setScalar(H.s)));let xe=H.sync?0:H.ph;ut.an[Et*4]=xe,ut.an[Et*4+1]=Ae,ut.an[Et*4+2]=fe,ut.an[Et*4+3]=Gt,H.c&&!H.cs&&ut.m.setColorAt(Et,x.set(H.c)),j<G&&Vt<1&&(k[j*4+3]=Vt+.1,k[j*4]=Qt+.12,k[j*4+1]=zt-.06,k[j*4+2]=(rt==="cav"?2.1:1.05)*H.s,j++)}),Ft){Ft.son();continue}ut.m.instanceMatrix.needsUpdate=!0,ut.attr.needsUpdate=!0,ut.m.instanceColor&&(ut.m.instanceColor.needsUpdate=!0)}n.instanceCount=j,n.attributes.ip.needsUpdate=!0},dispose(){for(let N in p)i.remove(p[N].m),p[N].m.geometry.dispose(),p[N].m.dispose();i.remove(P)}}}var rs={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],sandikvur:[46.5168,1.8228],kulp:[48.4595,.927],kilit:[49.5065,.7692],gicir:[50.3957,1.5],sandikac:[52.0156,1.9386],sikke0:[54.0743,.22],sikke1:[54.4143,.22],sikke2:[54.7543,.22],sikkeler:[55.0943,1.6098],gok:[56.824,4.6],d_ruzgar:[61.694,6.5],d_kus:[68.594,8],d_gece:[76.994,4.5],d_ordu:[81.894,3.2],d_yagmur:[85.494,4.5]};var Ze=null,ca=null,Ar=null,la=!0,eh=0,xd="",ih={},nh={},sh={},iC={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Ei={kur(i,t){xd=i,la=t;let e=()=>{la&&Ei.uyan()};for(let n of["pointerup","touchend","keydown"])addEventListener(n,e,{passive:!0});document.addEventListener("visibilitychange",()=>{Ze&&(document.hidden?Ze.suspend():la&&Ze.resume())})},uyan(){try{if(!Ze){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;Ze=new i,Ar=Ze.createGain();let t=Ze.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Ar.gain.value=.85,Ar.connect(t),t.connect(Ze.destination)}Ze.state==="suspended"&&Ze.resume(),eh||(eh=1,fetch(xd).then(i=>{if(!i.ok)throw new Error("ses y\xFCklenemedi");return i.arrayBuffer()}).then(i=>new Promise((t,e)=>Ze.decodeAudioData(i,t,e))).then(i=>{ca=i;for(let t in sh)Ei.dongu(t,sh[t])}).catch(i=>{console.error(i),setTimeout(()=>eh=0,5e3)}))}catch(i){console.error(i)}},acik:()=>la,ayar(i){la=i,i&&Ei.uyan(),Ar&&Ar.gain.setTargetAtTime(i?.85:0,Ze.currentTime,.08)},cal(i,t=1,e=0,n=1){if(!ca||!la||!rs[i]||t<.02)return;let s=i.replace(/\d+$/,""),r=Ze.currentTime;if(ih[s]&&r-ih[s]<(iC[s]||.03))return;ih[s]=r;let a=Ze.createBufferSource(),o=Ze.createGain();a.buffer=ca,a.playbackRate.value=n*(.96+Math.random()*.08),o.gain.value=t;let c=o;Ze.createStereoPanner&&e&&(c=Ze.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Ar),a.start(0,rs[i][0],rs[i][1]+.05)},dongu(i,t){if(sh[i]=t,!ca)return;let e=nh[i];if(!e){if(t<.01)return;let n=Ze.createBufferSource(),s=Ze.createGain();n.buffer=ca,n.loop=!0,n.loopStart=rs[i][0],n.loopEnd=rs[i][0]+rs[i][1],s.gain.value=0,n.connect(s),s.connect(Ar),n.start(0,rs[i][0]+Math.random()*rs[i][1]),e=nh[i]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,Ze.currentTime,.5))},durum:()=>({ac:Ze&&Ze.state,buf:!!ca,d:Object.fromEntries(Object.entries(nh).map(([i,t])=>[i,t.v]))})};var Vi={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new X(0,1,0)}},yd=null,il=i=>yd||=(async()=>{let[t,e=""]=i.split(/canli\.webp(?:\?v=)?/);if(ra(1))try{Vi.tC.value=await Rs(t,"canli",e,!1);return}catch(n){console.warn("HD birlik dokusu a\xE7\u0131lamad\u0131",n)}await nC(i)})().catch(t=>{throw yd=null,t});async function nC(i){if(Vi.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+i)),l.src=i}),e=512,n=document.createElement("canvas"),s=n.getContext("2d",{willReadFrequently:!0});n.width=n.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new In(r,e,e,12);a.format=Pe,a.wrapS=a.wrapT=Xi,a.minFilter=Xe,a.magFilter=Re,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,Vi.tC.value=a}async function no(i){let t=await fetch(i);if(!t.ok)throw new Error("model y\xFCklenemedi: "+i);let e=await t.arrayBuffer(),n=new Uint8Array(e,0,2);return n[0]===31&&n[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),sC(e)}function sC(i){let t=new DataView(i),e=t.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,e))),s=8+e,r=(A,h)=>{let[u,f]=n.off[A];return new h(i.slice(s+u,s+u+f*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",n.i32?Uint32Array:Uint16Array)};if(n.uv&&(a.uv=r("uv",Uint16Array)),!n.fr)return{H:n,g:a};let o=r("an",Uint16Array),c=n.nb*3,l=new Cn(o,c,n.fr,Pe,je);return l.minFilter=l.magFilter=Re,l.generateMipmaps=!1,l.needsUpdate=!0,{H:n,g:a,tb:l}}var rh=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,ah="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",Bd={v:i=>i.replace("#include <common>",`#include <common>
`+rh).replace("#include <beginnormal_vertex>",ah+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},Md=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function rC(i,{gl:t="#ff7a20",ts:e,kb:n=.05,boya:s=0}={}){let r={tB:{value:i.tb},uQ:{value:new be(...i.H.lo,i.H.s)},uW:{value:new se(i.H.nb*3,i.H.fr)},uGl:{value:new Tt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new Bi({shadowSide:Le});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,Vi),c.vertexShader=Bd.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+Md).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${n.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+n;let o=new Xn({depthPacking:ta,side:Le});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+rh).replace("#include <begin_vertex>",ah+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var aC=`vec3 pnG(vec3 p,vec3 N,vec2 u,float k){ vec3 q0=dFdx(p),q1=dFdy(p); vec2 s0=dFdx(u),s1=dFdy(u); vec3 a=cross(q1,N),b=cross(N,q0); vec3 t=a*s0.x+b*s1.x,c=a*s0.y+b*s1.y; float d=max(dot(t,t),dot(c,c)); if(d<=0.)return N; float e=inversesqrt(d); vec3 m=texture2D(tUn,u).xyz*2.-1.; m.xy*=k; return normalize(t*(m.x*e)+c*(m.y*e)+N*m.z); }
`;function oC(i,{tU:t=null,tUn:e=null,gl:n="#ffb347",kb:s=.01,ts:r}={}){let a={tB:{value:i.tb},uQ:{value:new be(...i.H.lo,i.H.s)},uW:{value:new se(i.nb*3,i.fr)},uGl:{value:new Tt(n)},uTs:{value:r||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:{value:t},tUn:{value:e}},o=!!i.H.uv,c=new Da({shadowSide:Le,alphaToCoverage:!!t,side:Le,roughness:.8,metalness:0});c.onBeforeCompile=A=>{Object.assign(A.uniforms,a,Vi),A.vertexShader=Bd.v(A.vertexShader),o&&(A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;")),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU,tUn; varying vec2 vUg; float gR,gMt;
`+(o&&e?aC:"")+Md).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${o?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?${o&&e?"(gM>14.5&&gM<15.5?normalize(vNormal):pnG(-vViewPosition,normalize(vNormal),vUg,gM<12.5?.8:gM>13.5&&gM<14.5?.9:1.15))":"normalize(vNormal)"}:kab(-vViewPosition,normal,gTx.g,gM>9.5?${(s*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(s*.5).toFixed(4)}:${(s*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); } if(gM>11.5&&gM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;")},c.customProgramCacheKey=()=>"canliG"+(o?1:0)+(o&&e?"n":"")+s;let l=new Xn({depthPacking:ta,side:Le});return l.onBeforeCompile=A=>{Object.assign(A.uniforms,a),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
`+rh).replace("#include <begin_vertex>",ah+"vec3 transformed=Y*q*iB.x+iA.xyz;")},l.customProgramCacheKey=()=>"canliD",{m:c,d:l}}var hr=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let n=new _n,s=t.g,r=(l,A,h)=>new Te(l,A,h);n.setAttribute("position",r(s.p,4,!0)),n.setAttribute("rp",n.attributes.position),n.setAttribute("rn",r(s.nm,4,!1)),n.setAttribute("rc",r(s.c,4,!0)),n.setAttribute("rb",r(s.bi,4,!0)),n.setAttribute("rw",r(s.bw,4,!0)),n.setIndex(r(s.ix,1)),n.attributes.rn.normalized=!0,n.setAttribute("normal",n.attributes.rn),this.a=["iA","iB","iC"].map(l=>{let A=new Ii(new Float32Array(this.max*4),4);return A.setUsage(Va),n.setAttribute(l,A),A}),n.instanceCount=0,s.uv&&n.setAttribute("ru",r(s.uv,2,!0)),e.ar&&n.setDrawRange(e.ar[0],e.ar[1]),this.kd=-1,e.ar||this.kademe(e.kad??1,n);let{m:a,d:o}=e.g?oC(t,e):rC(t,e);this.mesh=new we(n,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0;let c=t.H.lod;c&&!e.ar&&(this.mesh.onBeforeShadow=()=>{this.kd>0&&n.setDrawRange(c[2][0],c[2][1])},this.mesh.onAfterShadow=()=>n.setDrawRange(c[this.kd][0],c[this.kd][1]))}kademe(t,e=this.mesh.geometry){let n=this.M.H.lod;!n||t===this.kd||(this.kd=t,e.setDrawRange(n[t][0],n[t][1]))}bas(){this.n=0}kare(t,e){let n=this.M.H.clip[t];return n[0]+(n[3]?(e/n[2]%1+1)%1:Math.min(1,Math.max(0,e/n[2])))*n[1]}ekle(t,e,n,s,r,a,o,c,l,A,h,u=0){if(this.n>=this.max)return;let f=this.n++*4,[d,m,p]=this.a;d.array[f]=t,d.array[f+1]=e,d.array[f+2]=n,d.array[f+3]=s,m.array[f]=r,m.array[f+1]=this.kare(a,o),m.array[f+2]=A>0?this.kare(c,l):0,m.array[f+3]=A||0,p.array[f]=h?h[0]:1,p.array[f+1]=h?h[1]:1,p.array[f+2]=h?h[2]:1,p.array[f+3]=u}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},vd=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var nn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Ki="73b0242",ao=38,so=6,ui=(i,t,e)=>Math.max(t,Math.min(e,i)),si=(i,t,e)=>(e=ui((e-i)/(t-i),0,1),e*e*(3-2*e)),Sd=(()=>{let i=ao-so,t=Math.PI*so/2,e=2*i+t,n=e*4;return{gate:0,gap:3.5/n*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*n,a=Math.floor((r+i)/e)%4,o=r+i-Math.floor((r+i)/e)*e,c,l;if(o<2*i)c=o-i,l=ao;else{let A=(o-2*i)/so;c=i+Math.sin(A)*so,l=i+Math.cos(A)*so}for(let A=0;A<a;A++)[c,l]=[l,-c];return[c,l]}}})(),cs=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ls=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(cs(e,n)*(1-a)+cs(e+1,n)*a)*(1-o)+(cs(e,n+1)*(1-a)+cs(e+1,n+1)*a)*o},sn=(i,t)=>ls(i,t)*.55+ls(i*2.1+9,t*2.1)*.3+ls(i*4.3,t*4.3+5)*.15,Mi=[-23.6,-14.4,5.4,8],nl=[-66,44,21,26],os=(i,t,e,n=1)=>{let s=Math.atan2(t-e[1],i-e[0]);return Math.hypot((i-e[0])/e[2],(t-e[1])/e[3])-1-n*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},sl=(i,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(i-e)-5.2)/5},as=(i,t)=>{let e=Math.max(Math.abs(i),Math.abs(t)),n=Math.hypot(i,t),s=si(43,62,e),r=s*((sn(i*.05+3,t*.05)-.42)*9)+si(78,135,n)*(sn(i*.035,t*.035+8)*40-4)+(sn(i*.2,t*.2)-.5)*.5*s,a=Math.abs(i+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=si(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=si(.45,-.35,c);r=r*(1-si(1.1,.2,c))-l*2.4};return o(os(i,t,Mi)),o(os(i,t,nl)),o(sl(i,t)),r};var bd=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],wd=(i,t,e,n)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*n);for(let c=0;c<n;c++){let l=i.naturalWidth/t;r.drawImage(i,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new In(a,e,e,n);return o.format=Pe,o.colorSpace=Ve,o.wrapS=o.wrapT=Xi,o.minFilter=Xe,o.magFilter=Re,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o},oh=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("doku y\xFCklenemedi: "+i)),n.src=i}),lC={kkiremit:.34,arduvaz:.32,demir:.6,turkuaz:.7,toprakis:.4,z0a:.22,z0b:.1,z0c:.25,z0d:.2,z1a:.3,z1b:.15,z1d:.2,z2a:.15,z2b:.12,z2d:.15,kpervaz:.18,tas:.2,kmoloz:.14,kaya:.14,ahsap:.12,kahsap:.14,kalas:.1,kumtasi:.1,siva:.05,ksiva:.05,padavra:.1,altin:0},AC=is.map(i=>lC[i]??.08),hC=(()=>{let i=new Uint8Array(65536),t=xn(77);for(let n=0;n<65536;n++)i[n]=t()*256;let e=new Cn(i,256,256,cn);return e.wrapS=e.wrapT=Xi,e.minFilter=e.magFilter=Re,e.needsUpdate=!0,e})(),qe={tNz:{value:hC},tN:{value:null},tA:{value:null},tG:{value:null},mA:{value:Kc.map(i=>new X(...i))},mG:{value:QA.map(i=>new X(...i))},uSD:{value:new X(0,1,0)}},ro=(i,t,e)=>en(e)?`${i}_${t}_${en(e)}`:null,Rd=(i,t,e=9e3)=>Promise.race([ZA(Object.keys(nn).filter(n=>n!=="trap"||i===2).map(n=>ro(n,i,t(n))).filter(Boolean)),new Promise(n=>setTimeout(n,e))]);async function Dd(i="",t=1){if(fd(i,Ki),qe.tA.value)return;let e=[null,null,null],n=ra(t)?Promise.all([Rs(i,"doku",Ki),Rs(i,"zemin",Ki),Rs(i,"kabart",Ki,!1)]).then(l=>e=l).catch(l=>console.warn("HD doku a\xE7\u0131lamad\u0131, eskisi kullan\u0131l\u0131yor",l.message||l)):null,s=[oh(i+"agac.webp?v="+Ki),DA(i+"kit.bin?v="+Ki),DA(i+"kit2.bin?v="+Ki),cd(i,Ki,ne,t)];await n,qe.tN.value=e[2];let[r,a,o]=await Promise.all([e[0]?null:oh(i+"doku.webp?v="+Ki),e[1]?null:oh(i+"zemin.webp?v="+Ki),...s]),c=ur.tT.value=new mi(o);c.colorSpace=Ve,c.generateMipmaps=!0,c.minFilter=Xe,c.anisotropy=4,c.premultiplyAlpha=!1,c.needsUpdate=!0,qe.tA.value=e[0]||wd(r,5,t?512:256,is.length),qe.tG.value=e[1]||wd(a,2,t?1024:512,QA.length)}var ne={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Aa=(i,t,e=ne.snow)=>(i.onBeforeCompile=n=>{Object.assign(n.uniforms,{uT:ne.time,uN:ne.night,uS:e,tNz:qe.tNz,tA:qe.tA,tN:qe.tN,mP:{value:AC},mA:qe.mA,uSD:qe.uSD});let s=t==="std"&&qe.tN.value,r=t==="inst"||t==="char";n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx; attribute vec3 uvm; varying vec3 vUvm; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uT; ${t==="char"?"attribute vec4 an; mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}":""}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
${t==="char"?`float lc=floor(fx.y+.5); float sw=sin(uT*an.y+an.x); float A=0.; float pv=.52;
if(lc==1.)A=sw*an.z; else if(lc==2.)A=-sw*an.z; else if(lc==3.){A=-sw*an.z*.8;pv=.98;} else if(lc==4.){pv=.98; A= an.w>0. ? -1.5+1.15*pow(.5+.5*sin(uT*3.4*an.w+an.x),3.) : sw*an.z*.8;} else if(lc==5.||lc==8.){pv=.72;A=sw*an.z*1.1;} else if(lc==6.||lc==7.){pv=.72;A=-sw*an.z*1.1;}
objectNormal.yz=rot(A)*objectNormal.yz;`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx; vUvm=uvm; ${t==="char"?"if(lc>0.){vec2 q=transformed.yz-vec2(pv,0.);transformed.yz=rot(A)*q+vec2(pv,0.);} transformed.y+=abs(sw)*an.z*.07; vFx.y=0.;":""}
${t==="inst"?"vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float wv=sin(uT*1.5+ip.x*.35+ip.z*.27)+.5*sin(uT*2.9+ip.x); transformed.x+=wv*fx.y*.09; transformed.z+=wv*fx.y*.05;":""}
${t==="std"?"if(fx.y>0.){float ww=uT*3.4+position.x*.9+position.z*.7+position.y*1.1; transformed.x+=sin(ww)*fx.y*.28; transformed.z+=cos(ww*.9)*fx.y*.42;}":""}`).replace("#include <project_vertex>",`#include <project_vertex>
{vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal; ${r?"wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;":""} wq=modelMatrix*wq; vWp=wq.xyz; vNy=normalize(mat3(modelMatrix)*wn).y;}`),s&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2DArray tN; uniform float mP[${is.length}]; float pPay;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ int kl=int(vUvm.z+.5); vec4 nm=texture(tN,vec3(vUvm.xy,float(kl))); pPay=mP[kl]; vec2 nd=(nm.ra*2.-1.)*(vFx.x>.05?0.:1.1); vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition); vec2 s0=dFdx(vUvm.xy),s1=dFdy(vUvm.xy); vec3 N0=normal,q1p=cross(q1,N0),q0p=cross(N0,q0),T0=q1p*s0.x+q0p*s1.x,B0=q1p*s0.y+q0p*s1.y; float dt=max(dot(T0,T0),dot(B0,B0)); if(dt>0.&&pPay>=0.) normal=normalize(N0+(T0*nd.x+B0*nd.y)*inversesqrt(dt)); }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)), gn=clamp(dot(reflectedLight.directDiffuse,vec3(.5)),0.,1.); outgoingLight+=vec3(1.,.95,.85)*(pow(nh,38.)*.9+pow(nh,9.)*.12)*pPay*(.35+1.3*tx.g)*gn*(1.-uN*.7); float fr=pow(1.-max(0.,dot(normalize(normal),V)),4.); outgoingLight+=vec3(.55,.68,.85)*fr*.10*(1.-uN*.85); }
#include <opaque_fragment>`)),t==="char"&&(n.vertexShader=n.vertexShader.replace("#include <color_vertex>",`vColor = vec4(color,1.);
#ifdef USE_INSTANCING_COLOR
if(fx.z>8.) vColor.rgb*=instanceColor.rgb;
#endif`)),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vUvm; uniform sampler2DArray tA; uniform sampler2D tNz; uniform vec3 mA[${is.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=texture2D(tNz,vec2(vWp.x*1.3+vWp.y*.9,vWp.z*1.3-vWp.y*.7)/64.).r; nz=.5+(nz-.5)*.9;
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${ge.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${ge.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${ge.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},i.customProgramCacheKey=()=>"rr"+t,i),ch={std:Aa(new Bi({vertexColors:!0,shadowSide:Le}),"std"),inst:Aa(new Bi({vertexColors:!0}),"inst"),char:Aa(new Bi({vertexColors:!0}),"char")},ur={uF:{value:new se(170,460)},uB:{value:1},tT:{value:null},ag:{value:FA.map(i=>new be(...i))},uT:ne.time,uN:ne.night,uS:ne.snow,fg:{value:new Tt}},ua={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},uC={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},Qd=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${FA.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,fC=new zi({uniforms:ur,side:Le,alphaToCoverage:!0,blending:ys,blendEquation:tn,blendSrc:Dn,blendDst:Bs,blendSrcAlpha:Bs,blendDstAlpha:Dn,vertexShader:Qd.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),dC=new zi({uniforms:ur,side:Le,vertexShader:Qd.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function lh(i){let t=new _n,e=new Ti(1,1),n=i.length,s=new Float32Array(n*4),r=new Float32Array(n*4);t.index=e.index,t.setAttribute("position",e.attributes.position),i.forEach(([o,c,l,A,h,u,f,d],m)=>{let p=uC[o],g=cs(c,A);p&&g>.45&&(o=p[Math.floor((g-.45)/.5501*p.length)]),s.set([c,l,A,h],m*4),r.set([ua[o][d?1:0],ua[o][1],u,f],m*4)}),t.setAttribute("it",new Ii(s,4)),t.setAttribute("iu",new Ii(r,4)),t.instanceCount=n;let a=new we(t,fC);return a.customDepthMaterial=dC,a.castShadow=!0,a.frustumCulled=!1,a}var Td={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function pC(i,t){let e=new Li(t*7+i.length*13);e.ao=0;let n=(s,r,a,o,c)=>{e.kind=5,e.mat=ge.yaprak,e.ball(s,r,a,o,re(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,re(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Td[i]){let s=Td[i];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>n(...a,s))}else if(i==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=ge.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=re("#33583a","#6b8f4f",a*.8),A=9,h=e.r();for(let u=0;u<A;u++){let f=(u+h)/A*6.283,d=(u+1+h)/A*6.283,m=(f+d)/2,p=c*.3;e.tri([Math.sin(f)*o*.84,c+.12,Math.cos(f)*o*.84],[Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[0,c+1.3,0],[re(l,"#1d3a24",.35),re(l,"#1d3a24",.3),l],0,0,0,[p,p,p+.3]),e.tri([Math.sin(m)*o*1.08,c-.16,Math.cos(m)*o*1.08],[Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[0,c+1.3,0],[re(l,"#1d3a24",.3),re(l,"#1d3a24",.35),re(l,"#ffffff",.05)],0,0,0,[p,p,p+.3])}}}else if(i==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(i==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let A=s+o*l*.13,h=r+.56;e.beam([s,r,0],[A,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=A,r=h}let c=10;for(let l=0;l<c;l++){let A=l/c*6.283+t,h=l%2?.45:.15,u=re("#4b7a35","#8fae4e",e.r()),f=[s,r,0],d=.1;for(let m=1;m<=5;m++){let p=m/5,g=p*2.1,I=r+h*Math.sin(p*2.2)*1.2-p*p*1.25,x=[s+Math.sin(A)*g,I,Math.cos(A)*g],y=m===5?.02:.34*Math.sin(p*2.4+.4),M=Math.cos(A),B=-Math.sin(A),C=1.1+p*.9;for(let v of[-1,1]){let T=f,R=x,U=[x[0]+M*y*v,x[1]-.14,x[2]+B*y*v],G=[f[0]+M*d*v,f[1]-.06,f[2]+B*d*v],k=v>0?u:re(u,"#2a5a20",.25);e.quad(T,R,U,G,k,[C,C,C,C]),e.quad(G,U,R,T,re(k,"#1f4a1a",.35),[C,C,C,C])}f=x,d=y}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(i==="bush")e.kind=5,e.mat=ge.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(i==="rock")e.mat=ge.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(i==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,A=.5*Math.sin(c*2.3),h=.2*(1-c*.8),u=Math.sin(r)*l,f=Math.cos(r)*l,d=re("#3f6a2a","#8fb04a",c);for(let m of[-1,1]){let p=[u+Math.cos(r)*h*m+Math.sin(r)*.07,A-.03,f-Math.sin(r)*h*m+Math.cos(r)*.07],g=[u-Math.sin(r)*.06,A,f-Math.cos(r)*.06],I=[u+Math.sin(r)*.07,A+.02,f+Math.cos(r)*.07],x=[0,1,.1];e.tri(g,p,I,d,x,x,x,[.3,.3,.3]),e.tri(I,p,g,d,x,x,x,[.3,.3,.3])}}}else if(i==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,A=Math.sin(r)*.25,h=Math.cos(r)*.25,u=[0,1,0],f=pe("#4f6a2c"),d=pe("#9fae55");for(let m of[1,-1])e.tri([o-Math.cos(r)*.05*m,0,c+Math.sin(r)*.05*m],[o+Math.cos(r)*.05*m,0,c-Math.sin(r)*.05*m],[o+A,l,c+h],[f,f,d],u,u,u,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(i==="stump"){e.mat=ge.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=ge.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(i==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,A=Math.sin(r)*.16,h=Math.cos(r)*.16,u=.045,f=[0,1,0],d=pe("#4f6e2a"),m=pe("#9db458");for(let p of[1,-1]){let g=[o-Math.cos(r)*u*p,0,c+Math.sin(r)*u*p],I=[o+Math.cos(r)*u*p,0,c-Math.sin(r)*u*p];e.tri(g,I,[o+A,l,c+h],[d,d,m],f,f,f,[0,0,.9])}}else if(i==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var Fd=100,ha=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function gC(i,t,e){let n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=e/Fd,a=xn(12+i);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,A,h,u,f)=>{let d=s.createRadialGradient(l,A,0,l,A,h),m=p=>`rgb(${[0,1,2].map(g=>g===u?Math.round(p*255):0).join()})`;d.addColorStop(0,m(f)),d.addColorStop(.55,m(f*.72)),d.addColorStop(1,m(0)),s.fillStyle=d,s.fillRect(l-h,A-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,A,h,u]of ha)s.fillRect(l,A,h-l,u-A);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[A,h,u]=t[l];if(l==="wall")continue;let f=l[0]==="f";for(let d=0;d<12;d++)o(A+(a()-.5)*u*1.5,h+(a()-.5)*u*1.5,u*(.55+a()*.5),2,f?.34:.26);if(!(["main","rally","trap"].includes(l)||f))for(let d=0;d<34;d++){let m=a()*4|0,p=(a()-.5)*2*u;o(A+(m<2?p:m===2?u:-u),h+(m<2?m?u:-u:p),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,A,h,u]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let f=0;f<60;f++)o(l+a()*(h-l),A+a()*(u-A),1.3+a()*1.5,2,.4);for(let[l,A,h,u]of ha)for(let f=0;f<(h-l+u-A)*.8;f++){let d=a()*4|0;o(d<2?l+a()*(h-l):d===2?l:h,d<2?d?u:A:A+a()*(u-A),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let A=-3*Math.sin((l-40)*.06);o(A+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(A+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let A=l/90*6.283,h=1;for(let u=.8;u<1.5;u+=.01)if(os(Mi[0]+Math.cos(A)*u*Mi[2],Mi[1]+Math.sin(A)*u*Mi[3],Mi)>.06){h=u;break}o(Mi[0]+Math.cos(A)*h*Mi[2],Mi[1]+Math.sin(A)*h*Mi[3],1+a()*.5,2,.8)}let c=new Vs(n);return c.colorSpace=Ci,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=Xe,c}function mC(i){let t=new Li(8+i),e=ss[i];t.ao=0;let n=(r,a,o)=>ha.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(i===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,i===1?"#d9bf98":i===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));ha.forEach(([r,a,o,c],l)=>{for(let[A,h,u,f,d]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let m=Math.hypot(u-A,f-h),p=0;for(;p<m-.2;){let g=Math.min(m-p,.62+t.r()*.6),I=(p+g/2)/m,x=A+(u-A)*I,y=h+(f-h)*I;!n(x,y,l)&&t.r()>.03&&s(x,y,d,g-.06),p+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;ha.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function Ld(i,t={}){let e=t.q??1,n=new zc({canvas:i,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});n.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),n.shadowMap.enabled=!0,n.shadowMap.type=qs,n.shadowMap.autoUpdate=!1,n.toneMapping=ka,n.toneMappingExposure=1.08;let s=new Hs,r=new gi(28,1,4,700);s.fog=new zs("#c5dfeb",170,460),s.background=new Tt("#a9d3ee");let a=new Zn("#fff0d0",3.1),o=new Ws("#cfe6ff","#a08c5c",1.75),c=new Zn("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(n.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let A=new kr("#ff9a3c",0,26,1.6),h=new kr("#ffb860",0,30,1.6);A.position.set(0,2.4,19),h.position.set(0,4,8),s.add(A,h);let u=ne.tr.value=t.tr??0,f=t.lv||(()=>1),d={},m=null,p=null,g=0,I=!0,x=()=>{let S={...nn};return u!==2&&delete S.trap,S},y=(S,z,W,st={})=>new zi({vertexShader:S,fragmentShader:z,uniforms:W,transparent:!0,depthWrite:!1,...st}),M={tMap:{value:null},c0:{value:new Tt},c1:{value:new Tt},c2:{value:new Tt},rk:{value:new Tt},hi:{value:new Tt},sh:{value:new Tt("#d8c391")}},B=new Bi({color:"#fff"});B.onBeforeCompile=S=>{Object.assign(S.uniforms,M,{tNz:qe.tNz,uS:ne.snow,uT:ne.time,tG:qe.tG,mG:qe.mG,uTr:ne.tr}),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${Fd.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let C=e?160:120,v=new Ti(300,300,C,C).rotateX(-Math.PI/2),T=v.attributes.position,R=S=>{let z=Math.sign(S),W=Math.abs(S)/150;return z*150*(W*.55+W*W*.45)};for(let S=0;S<T.count;S++){let z=R(T.getX(S)),W=R(T.getZ(S));T.setXYZ(S,z,as(z,W),W)}v.computeVertexNormals();let U=new we(v,B);U.receiveShadow=!0,U.frustumCulled=!1,s.add(U);let G={tNz:qe.tNz,uT:ne.time,w0:{value:new Tt},w1:{value:new Tt},uN:ne.night,fg:{value:new Tt},uS:ne.snow},k=y("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,G),P=(S,z,W,st,Y,at)=>{let pt=new Ti(W-S,st-z,Y,at).rotateX(-Math.PI/2).translate((S+W)/2,-.42,(z+st)/2),ot=pt.attributes.position,Lt=new Float32Array(ot.count);for(let _t=0;_t<ot.count;_t++)Lt[_t]=-.42-as(ot.getX(_t),ot.getZ(_t));pt.setAttribute("dp",new Te(Lt,1));let Z=new we(pt,k);Z.renderOrder=1,s.add(Z)};P(-31,-25,-16.5,-4,48,64),P(-94,10,-40,78,60,70),P(42,-150,74,150,32,200);let K=new Ti(1,1),nt=(S,z,W)=>{let st=new _n;st.index=K.index,st.setAttribute("position",K.attributes.position),st.setAttribute("uv",K.attributes.uv),st.instanceCount=0;let Y=new we(st,y(S,z,{uT:ne.time,uN:ne.night},{blending:W?Ua:xs}));return Y.frustumCulled=!1,Y.renderOrder=3,s.add(Y),{g:st,m:Y,set(at){let pt=new Float32Array(at.flat());st.setAttribute("ip",new Ii(pt,4)),st.instanceCount=at.length}}},N="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",j=nt(N+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),rt=nt(N+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),ut=nt(N+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),dt=nt("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Ft={value:new X},H=nt(N.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);H.m.material.uniforms.uS=ne.snow,H.m.material.uniforms.uC=Ft,H.m.material.uniforms.tT=ur.tT;{let S=xn(4);H.set(Array.from({length:e?900:420},()=>[S(),S(),S(),S()]))}let Et=nt(N+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),Qt=new _n,zt=y("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),St=(S,z)=>{let W=new we(S.done(),ch.std);return W.castShadow=W.receiveShadow=!0,z&&W.position.set(...z),W},Vt=!0,fe={};function Gt(S){let z=d[S];z&&(s.remove(z.grp),z.grp.traverse(Rt=>Rt.geometry&&!Rt.userData.ortak&&Rt.geometry.dispose()));let[W,st,Y,at]=nn[S],pt=f(S),ot=new mn,Lt;S==="wall"?Lt=Id(u,pt,Sd,()=>0):(Lt=io(S,u,pt,Y,fe[S]),ot.position.set(W,.02,st),ot.rotation.y=at),ot.add(St(Lt));let Z=[];for(let Rt of Lt.subs){let ee=St(Rt.g);ee.position.copy(Rt.p);let Ne=new Ye,Yi=new X,yi=new X;Rt.m.decompose(Yi,Ne,yi),ee.scale.copy(yi),ee.quaternion.copy(Ne),ee.receiveShadow=!1,ot.add(ee),Z.push([ee,new X(...Rt.ax),Rt.sp])}if(Lt.oak)for(let Rt of lr([["ulu",Lt.oak[0],Lt.oak[1]+.1,Lt.oak[2],Lt.oak[3]*.92,1,1]],()=>.1))ot.add(Rt);s.add(ot);let _t=Rt=>[Rt[0]+(S==="wall"?0:W),Rt[1],Rt[2]+(S==="wall"?0:st),Rt[3]];d[S]={grp:ot,spin:Z,l:pt,top:S==="wall"?6:Lt.top,fires:Lt.fires.map(_t),smokes:Lt.smokes.map(_t),lamps:Lt.lamps.map(_t),workers:Lt.workers.map(Rt=>[Rt[0]+W,Rt[1]+st,Rt[2]+at,Rt[3]||0]),born:0},JA(ot,Vt)}let Ae=0,xe=()=>{let S=Object.keys(d).filter(W=>!fe[W]&&d[W].l&&ro(W,u,d[W].l)&&!d[W].hz&&!XA(ro(W,u,d[W].l)));if(!S.length)return;let z=++Ae;ZA(S.map(W=>ro(W,u,d[W].l))).then(()=>{if(z!==Ae)return;let W=0;for(let st of S)d[st]&&!fe[st]&&XA(ro(st,u,d[st].l))&&(Gt(st),W=1);W&&Yt()})};function Yt(){xe();let S=[],z=[],W=[],st=[];for(let Y in d){for(let at of d[Y].fires)S.push(at),W.push([at[0],at[1]+at[3]*.6,at[2],at[3]*1.5]),at[1]<4&&st.push([at[0],0,at[2],5+at[3]*5]);d[Y].smokes.forEach((at,pt)=>{for(let ot=0;ot<7;ot++)z.push([at[0],at[1],at[2],(ot/7+cs(at[0],at[2]+pt))%1])});for(let at of d[Y].lamps)W.push([at[0],at[1],at[2],at[3]*.9]),at[1]<4&&st.push([at[0],0,at[2],7*at[3]]);Y!=="wall"&&d[Y].l&&Y!=="rally"&&st.push([nn[Y][0]+1,0,nn[Y][1]+nn[Y][2]*.7,nn[Y][2]*2.1])}j.set(S.length?S:[[0,-50,0,0]]),rt.set(z.length?z:[[0,-50,0,0]]),ut.set(W),dt.set(st),p&&p.wallH(d.wall?[0,1.6,1.9,3.15,3.55,3.95][en(d.wall.l)]:0),p&&p.workers(Object.values(d).flatMap(Y=>Y.workers)),n.shadowMap.needsUpdate=!0}let de=[],Wt=null;function $e(){de.forEach(Mt=>{s.remove(Mt),Mt.userData.ortak||Mt.geometry.dispose(),Mt.dispose&&Mt.dispose()});let S=[],z=[],W=[[],[],[],[],[]];de=[];let st=bd[u],Y=xn(99+u),at={},pt=(Mt,wt,bt,Kt,kt)=>{if($a[Mt]){z.push(...Zc(Mt,wt,kt??as(wt,bt),bt,Kt*$a[Mt],Y,as));return}if(ua[Mt]){S.push([Mt,wt,kt??as(wt,bt)-.04,bt,Kt*ua[Mt][2]*(.92+Y()*.16),Y()<.5?1:-1,.9+Y()*.16]);return}if(to[Mt]){z.push([Mt,wt,kt??as(wt,bt)-.03,bt,Kt*to[Mt]*(.85+Y()*.3),1,.9+Y()*.2]);return}if(Mt==="rock"||Mt==="dikili"){let ti=Mt==="dikili"?4:[0,1,2,3,1,0][Math.floor(Y()*6)];W[ti].push([wt,kt??as(wt,bt)-.05,bt,Kt*(Mt==="rock"?1.9:1.55),Y()*6.28]);return}let Ce=Y()<.5?0:1,Fe=Mt+Ce;(at[Fe]=at[Fe]||[]).push([wt,kt??as(wt,bt)-.04,bt,Kt,Y()*6.28])},ot=x(),Lt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Z=(Mt,wt,bt)=>{if(Lt.some(Kt=>Mt>Kt[0]-bt*.3&&Mt<Kt[2]+bt*.3&&wt>Kt[1]-bt*.3&&wt<Kt[3]+bt*.3))return!1;for(let Kt in ot){let[kt,Ce,Fe]=ot[Kt];if(Kt!=="wall"&&Math.abs(Mt-kt)<Fe+bt&&Math.abs(wt-Ce)<Fe+bt)return!1}return!0},_t=(Mt,wt,bt)=>[...ha,[-5.6,13.4,5.6,24.6]].some(kt=>Mt>kt[0]-bt&&Mt<kt[2]+bt&&wt>kt[1]-bt&&wt<kt[3]+bt);for(let Mt=0;Mt<7;Mt++){let wt=Mt/7*6.283+.2,bt=28.4+Math.sin(wt)*3.1,Kt=27.8+Math.cos(wt)*3.1;W[Mt%2?4:3].push([bt,0,Kt,Mt%2?1.35:1.8,wt+Math.PI])}W[0].push([28.4,0,27.8,3.4,.4]);for(let Mt=0;Mt<22;Mt++){let wt=Y()*6.283,bt=48+Y()*55,Kt=Math.cos(wt)*bt,kt=Math.sin(wt)*bt;if(!(Math.max(Math.abs(Kt),Math.abs(kt))<45||sl(Kt,kt)<.5||os(Kt,kt,nl)<.2||kt>36&&Math.abs(Kt)<6)){pt("dikili",Kt,kt,1+Y()*1.1);for(let Ce=0;Ce<3;Ce++)pt("rock",Kt+(Y()-.5)*5,kt+(Y()-.5)*5,.7+Y()*.8)}}for(let[Mt,wt]of[[4.6,40.6],[-4.6,40.6]])pt("dikili",Mt,wt,.95);{let Mt=(wt,bt,Kt,kt,Ce)=>{for(let Fe=0,ti=0;Fe<wt*14&&ti<wt;Fe++){let Ui=Y()*6.283,ai=Kt+Y()*(kt-Kt),Wi=kt<50,Pi=Wi?(Y()-.5)*68:Math.cos(Ui)*ai,ki=Wi?(Y()-.5)*68:Math.sin(Ui)*ai;(Wi?!Z(Pi,ki,1.1)||_t(Pi,ki,.8)||os(Pi,ki,Mi)<.25:Math.max(Math.abs(Pi),Math.abs(ki))<45||sl(Pi,ki)<.5||os(Pi,ki,nl)<.2||ki>36&&Math.abs(Pi)<6)||(pt(bt[Math.floor(Y()*bt.length)],Pi,ki,Ce*(.8+Y()*.4)),ti++)}};Mt(9,["kayalar","kutukler"],0,1,.8),Mt(u===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Mt(26,["kayalar","kayalar","kutukler"],48,110,1.1),u!==1&&Mt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),u===0&&(pt("magara",-52,-30,1.6),pt("magara",48,34,1.4),pt("buz",-29.2,-21.5,.62),pt("buz",-18.6,-5.6,.55))}let Rt=ao-2.9;for(let Mt=-Rt+2;Mt<=Rt-2;Mt+=2.7){let wt=()=>(Y()-.5)*.5,bt=st.row[Math.floor((Mt+60)/9.5)%3];pt(bt,Mt+wt(),-Rt+wt(),.6+Y()*.14),pt(bt,-Rt+wt(),Mt+wt(),.6+Y()*.14),Math.abs(Mt)>5&&pt(Y()<.35?st.row[2]:"bush",Mt+wt(),Rt+wt()-.2,Y()<.5?.5:.6),pt(Y()<.35?st.row[1]:"bush",Rt+wt()-.2,Mt+wt(),.52)}for(let[Mt,wt,bt]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let Kt=wt;Kt<bt;Kt+=2.6)for(let kt of[-1,1]){let Ce=Mt?kt*3.1:Kt,Fe=Mt?Kt:kt*3.1;Z(Ce,Fe,-.4)&&pt("bush",Ce,Fe,.8)}for(let Mt=0;Mt<260;Mt++){let wt=(Y()-.5)*70,bt=(Y()-.5)*70;!Z(wt,bt,.9)||_t(wt,bt,1)||os(wt,bt,Mi)<.3||sn(wt*.16+5,bt*.16)>.52&&pt(Y()<.7?st.trees[Math.floor(Y()*8)]:"bush",wt,bt,.6+Y()*.22)}for(let Mt=0;Mt<(e?1500:600);Mt++){let wt=(Y()-.5)*90,bt=(Y()-.5)*90;if(!Z(wt,bt,.12)||_t(wt,bt,.1)||os(wt,bt,Mi)<.12||Math.abs(Math.max(Math.abs(wt),Math.abs(bt))-ao)<1.9)continue;let Kt=Y();Kt<.82?pt("grass",wt,bt,.8+Y()*.6):Kt<.92?pt(u===1?"grass":"flower",wt,bt,.7+Y()*.4):Kt<.965?pt("rock",wt,bt,.4+Y()*.5):u===1?pt("rock",wt,bt,.6+Y()*.4):pt("fern",wt,bt,.8+Y()*.5)}if(u!==1)for(let[Mt,wt]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Z(Mt,wt,.3)&&pt("stump",Mt,wt,.95);for(let Mt=0;Mt<26;Mt++){let wt=Y()*6.283,bt=Mi[0]+Math.cos(wt)*Mi[2]*1.16,Kt=Mi[1]+Math.sin(wt)*Mi[3]*1.12;if(Z(bt,Kt,-.6)){let kt=Y();pt(kt<.4?"rock":kt<.8?"reed":"bush",bt,Kt,kt<.4||kt>=.8?.4+Y()*.4:.8+Y()*.4)}}for(let Mt=0;Mt<(e?1500:800);Mt++){let wt=Y()*6.283,bt=47+Math.pow(Y(),.8)*95,Kt=Math.cos(wt)*bt*1.02,kt=Math.sin(wt)*bt;if(Math.max(Math.abs(Kt),Math.abs(kt))<45||sl(Kt,kt)<.5||os(Kt,kt,nl)<.2||kt>36&&Math.abs(Kt+3*Math.sin((kt-40)*.06))<5||sn(Kt*.06,kt*.06+20)<.43&&Y()<.85)continue;let Fe=as(Kt,kt);Fe>17||pt(Y()<.9?st.trees[Math.floor(Y()*8)]:Y()<.5?"rock":"bush",Kt,kt,.85+Y()*.5,Fe-.1)}let ee=new le,Ne=new Ye,Yi=new X(0,1,0),yi=new Tt;{let Mt=e?60:44,wt=S.filter(kt=>or[kt[0]]&&Math.hypot(kt[1],kt[3])<Mt),bt=S.filter(kt=>!wt.includes(kt)),Kt=lh(bt);for(let kt of[...lr(wt,Y),...lr(z.filter(Ce=>Ce[0]==="bush"||!to[Ce[0]]),Y),...lr(z.filter(Ce=>Ce[0]!=="bush"&&to[Ce[0]]),Y,!1)])s.add(kt),de.push(kt);s.add(Kt),de.push(Kt),Et.set(u===2?S.filter(kt=>kt[0]==="kiraz"&&Math.abs(kt[1])<40&&Math.abs(kt[3])<40).flatMap(kt=>[0,1,2,3].map(Ce=>[kt[1]+(cs(Ce,kt[1])-.5)*3,cs(kt[3],Ce),kt[3]+(cs(kt[1],Ce)-.5)*3,3+Ce*.4])):[[0,0,0,-50]])}W.forEach((Mt,wt)=>{if(!Mt.length)return;let bt=new ji(jc(wt,u===1),VA,Mt.length),Kt=new Tt(u===1?"#fff0d8":u===2?"#e8efdf":"#e6edf5");bt.customDepthMaterial=cr,bt.userData.ortak=1,Mt.forEach(([kt,Ce,Fe,ti,Ui],ai)=>{bt.setMatrixAt(ai,ee.compose(new X(kt,Ce,Fe),Ne.setFromAxisAngle(Yi,Ui),new X(ti,ti*(.9+Y()*.25),ti))),bt.setColorAt(ai,yi.copy(Kt).multiplyScalar(.95+Y()*.3))}),bt.castShadow=bt.receiveShadow=!0,bt.frustumCulled=!1,s.add(bt),de.push(bt)});for(let Mt in at){let wt=Mt.slice(0,-1),bt=new ji(pC(wt,+Mt.slice(-1)),ch.inst,at[Mt].length);at[Mt].forEach(([Kt,kt,Ce,Fe,ti],Ui)=>{bt.setMatrixAt(Ui,ee.compose(new X(Kt,kt,Ce),Ne.setFromAxisAngle(Yi,ti),new X(Fe,Fe*(.92+Y()*.2),Fe)));let ai=.86+Y()*.26;bt.setColorAt(Ui,wt==="grass"||wt==="reed"?yi.set((re(st.g1,"#ffffff",.25).map,"#fff")).setRGB(u===1?1.25:ai,u===1?1:ai,u===1?.7:ai):wt==="rock"?yi.set(st.rock).multiplyScalar(1.9):yi.setRGB(ai,ai,ai*.95))}),bt.castShadow=!["grass","flower","fern","reed"].includes(wt),bt.receiveShadow=!0,bt.frustumCulled=!1,s.add(bt),de.push(bt)}}function ye(){let S=bd[u],z=ne.night.value;M.c0.value.set(S.g0),M.c1.value.set(S.g1),M.c2.value.set(S.g2),M.rk.value.set(S.rock),M.hi.value.set(S.hi),G.w0.value.set(S.w0),G.w1.value.set(S.w1);let W=new Tt(S.sky).lerp(new Tt("#0e1a35"),z),st=new Tt(S.fog).lerp(new Tt("#142240"),z);s.background.copy(W.lerp(st,.6)),s.fog.color.copy(st),G.fg.value.copy(st),ur.fg.value.copy(st),a.color.set("#fff0d2").lerp(new Tt("#7fa4ff"),z),a.intensity=3.1*(1-z)+.95*z,o.intensity=1.75*(1-z)+.62*z,o.color.set("#d2e8ff").lerp(new Tt("#5a76c8"),z),o.groundColor.set(u===1?"#c09a5c":"#9a9a5c").lerp(new Tt("#28305a"),z),c.intensity=.5*(1-z)+.06*z,A.intensity=26*(.25+z*2.2),h.intensity=60*z}let We=0,Be={},fi=S=>{let z="u"+u+S;return Be[z]?Be[z].mesh?Be[z]:null:(Be[z]={},Promise.all([no(z+".bin?v="+Ki),il("canli.webp?v="+Ki)]).then(([W])=>{let st=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+z[1]],Y=new hr(W,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),at=Y.ekle;Y.ekle=(pt,ot,Lt,Z,_t,Rt,ee,Ne)=>at.call(Y,pt,ot,Lt,Z,_t,Rt,ee,0,0,0,Ne||st,0),s.add(Y.mesh),Be[z]=Y}).catch(W=>{console.error(W)}),null)};function di(){for(let S in Be)Be[S].mesh&&(Be[S].mesh.visible=!1);M.tMap.value&&M.tMap.value.dispose(),M.tMap.value=gC(u,x(),e?2048:1024),Wt&&(s.remove(Wt),Wt.geometry.dispose()),Wt=St(mC(u)),s.add(Wt);for(let S in d)S in x()||(s.remove(d[S].grp),delete d[S]);for(let S in x())Gt(S);$e(),p&&p.dispose(),p=Ed(s,u,ch.char,{blobG:Qt,blobM:zt,quad:K,WALL:Sd,HS:ao,asker:fi}),Yt(),ye()}let Pt={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},q=()=>{Pt.td=ui(Pt.td,34,210),Pt.tx=ui(Pt.tx,-36,36),Pt.tz=ui(Pt.tz,-36,40),Pt.tp=ui(Pt.tp,.42,1.2)},ri=()=>{let S=Math.cos(Pt.p)*Pt.d;r.position.set(Pt.x+Math.sin(Pt.a)*S,Math.sin(Pt.p)*Pt.d,Pt.z+Math.cos(Pt.a)*S),r.lookAt(Pt.x,1,Pt.z)},ce=new Map,Ie=0,yt=0,Qe=0,Jt=0,Xt=(S,z)=>{let W=2*Math.tan(r.fov*Math.PI/360)*Pt.d/i.clientHeight,st=-S*W,Y=-z*W/Math.sin(Pt.p),at=Math.sin(Pt.a),pt=Math.cos(Pt.a);return[st*pt+Y*at,-st*at+Y*pt]},L=null;i.addEventListener("pointerdown",S=>{if(!L){try{i.setPointerCapture(S.pointerId)}catch{}ce.set(S.pointerId,[S.clientX,S.clientY]),ce.size===1&&(Ie=0),yt=Qe=0,t.touch&&t.touch()}}),i.addEventListener("pointermove",S=>{let z=ce.get(S.pointerId);if(!z)return;let W=[S.clientX,S.clientY];if(ce.size===1){let st=W[0]-z[0],Y=W[1]-z[1];if(Ie+=Math.abs(st)+Math.abs(Y),Ie<7)return;if(S.buttons===2||S.shiftKey)Pt.ta-=st*.006,Pt.tp+=Y*.004;else{let[at,pt]=Xt(st,Y);Pt.tx+=at,Pt.tz+=pt,Pt.x+=at,Pt.z+=pt,yt=at,Qe=pt}}else{Ie=99;let st=[...ce.entries()].find(([Rt])=>Rt!==S.pointerId)[1],Y=Math.hypot(z[0]-st[0],z[1]-st[1]),at=Math.hypot(W[0]-st[0],W[1]-st[1]),pt=Math.atan2(z[1]-st[1],z[0]-st[0]),ot=Math.atan2(W[1]-st[1],W[0]-st[0]);Y>8&&at>8&&(Pt.td*=Y/at);let Lt=ot-pt;Lt>3&&(Lt-=6.283),Lt<-3&&(Lt+=6.283),Pt.ta+=Lt;let[Z,_t]=Xt((W[0]-z[0])/2,(W[1]-z[1])/2);Pt.tx+=Z,Pt.tz+=_t}ce.set(S.pointerId,W),q()});let w=S=>{if(ce.has(S.pointerId)){if(ce.delete(S.pointerId),S.type==="pointerup"&&Ie<7&&!ce.size){let z=i.getBoundingClientRect(),W=ht(S.clientX-z.left,S.clientY-z.top);t.tap&&t.tap(W)}ce.size&&(Ie=99)}};i.addEventListener("pointerup",w),i.addEventListener("pointercancel",w),i.addEventListener("contextmenu",S=>S.preventDefault()),i.addEventListener("wheel",S=>{S.preventDefault(),!L&&(Pt.td*=Math.exp(S.deltaY*.0012),q())},{passive:!1});let tt=new X,gt=(S,z,W)=>(tt.set(S,z,W).project(r),[(tt.x*.5+.5)*i.clientWidth,(-tt.y*.5+.5)*i.clientHeight,tt.z]);function ht(S,z){let W=null,st=1;for(let Y in d){let[at,pt,ot]=nn[Y],Lt=Math.min(d[Y].top,9),Z=gt(at,Lt*.4,pt),_t=gt(at+Math.cos(Pt.a)*ot,Lt*.4,pt-Math.sin(Pt.a)*ot),Rt=Math.hypot(_t[0]-Z[0],_t[1]-Z[1]),ee=Math.hypot((S-Z[0])/Rt,(z-Z[1])/(Rt*.9));ee<st&&(st=ee,W=Y)}return W}let xt=()=>{let S=i.clientWidth,z=i.clientHeight;!S||!z||(n.setSize(S,z,!1),r.aspect=S/z,r.updateProjectionMatrix())};new ResizeObserver(xt).observe(i),xt(),di(),ri();let Bt=performance.now(),ct=0,At=0,mt=0;function Ut(S){if(t.elle||(g=requestAnimationFrame(Ut)),!I)return;let z=Math.min(.1,(S-Jt)/1e3||.016);Jt=S;let W=ne.time.value=(S-Bt)/1e3;if(mt++,L){L.kare(z,S,W);return}if(qe.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(We-=z)<0){We=.3+Math.random()*.4;let Y=ne.night.value,at=ne.snow.value;if(Ei.dongu("d_ruzgar",.08+at*.24),Ei.dongu("d_kus",(1-at)*(1-Y)*.34),Ei.dongu("d_gece",(1-at)*Y*.3),Y<.5&&Math.random()<.5){let pt=nn.smith;if(pt){let ot=Math.hypot(pt[0]-Pt.x,pt[1]-Pt.z);Ei.cal("cekic",.22*Math.max(0,1-ot/(Pt.d*.6+10)),0,1)}}}Vi.uT.value=W,Vi.uN.value=ne.night.value,Vi.uSD.value.copy(qe.uSD.value),ce.size||(Pt.tx+=yt,Pt.tz+=Qe,yt*=.92,Qe*=.92,q());let st=1-Math.exp(-z*11);for(let Y of["x","z","d","a","p"])Pt[Y]+=(Pt["t"+Y]-Pt[Y])*st;ri();{let Y=Vt?Pt.d>84:Pt.d>92;if(Y!==Vt){Vt=Y;for(let at in d)JA(d[at].grp,Vt)}for(let at in Be)Be[at].kademe&&Be[at].kademe(Vt?2:1)}if(Math.abs(ct-ne.night.value)>.002&&(ne.night.value+=(ct-ne.night.value)*Math.min(1,z*2.2),ye()),Math.abs(At-ne.snow.value)>.002){let Y=ne.snow.value;ne.snow.value+=(At-Y)*Math.min(1,z*1.6),Y>.5!=ne.snow.value>.5&&(n.shadowMap.needsUpdate=!0)}for(let Y in d){let at=d[Y];for(let[pt,ot,Lt]of at.spin)pt.rotateOnAxis(ot,Lt*z);if(at.born){let pt=(S-at.born)/620;if(pt<1){let ot=1+.16*Math.sin(pt*Math.PI)*(1-pt)-Math.pow(1-pt,4)*.5;at.grp.scale.set(2-ot,ot,2-ot)}else at.grp.scale.set(1,1,1),at.born=0}}A.intensity=26*(.25+ne.night.value*2.2)*(1+.14*Math.sin(W*11)*Math.sin(W*7.3)),Ft.value.set(Pt.x+Math.sin(Pt.a)*8,0,Pt.z+Math.cos(Pt.a)*8),H.m.visible=ne.snow.value>.02,p&&p.tick(W,z),n.render(s,r),t.frame&&t.frame(gt,S)}return t.elle||(g=requestAnimationFrame(Ut)),{kare:Ut,sc:s,yeni(S){u=S,ne.tr.value=S;for(let z in fe)delete fe[z];di()},ic:{wm:k,WU:G,smat:y,look:ye},alt(S){L=S,ce.clear(),yt=Qe=0,S||(ye(),xt(),n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0)},size:xt,C:Pt,S:d,re:n,SLOT:nn,scr:gt,pick:ht,stage:en,lim:q,set(S){if(S.lv&&(f=S.lv),S.tr!=null&&S.tr!==u)u=S.tr,ne.tr.value=u,di();else if(S.lv){let z=0;for(let W in x())(!d[W]||d[W].l!==f(W))&&((d[W]?en(d[W].l):-1)!==en(f(W))&&!fe[W]?(Gt(W),d[W].born=performance.now(),z=1):d[W].l=f(W));z&&Yt()}S.night!=null&&(ct=+S.night),S.snow!=null&&(At=S.snow?1:0)},insa(S,z){["wall","rally","trap"].includes(S)||!d[S]||!!fe[S]==!!z||(fe[S]=z?1:0,Gt(S),d[S].born=performance.now(),Yt())},focus(S,z){let[W,st,Y]=nn[S];Pt.tx=W+.5,Pt.tz=st+.5,Pt.td=z||Math.max(46,Y*11),yt=Qe=0,q()},live(S){I=S},frames:()=>mt,info:()=>n.info.render}}var Je=150,Di=6.28318,On=(i,t,e)=>new X(i,t,e),Bn=(i,t,e)=>i+(t-i)*e,xi=[{id:"ev",tip:"koy",ad:"K\xF6y\xFCm",x:0,z:2,R:14,tr:0,l:12,ben:1},{id:"k1",tip:"koy",ad:"Kuzgun Yurdu",x:-50,z:-80,R:13,tr:0,l:9},{id:"k2",tip:"koy",ad:"Ayaz Kalesi",x:72,z:-92,R:13,tr:0,l:17},{id:"k3",tip:"koy",ad:"Serap Vahas\u0131",x:-66,z:88,R:13,tr:1,l:11},{id:"k4",tip:"koy",ad:"Kumkap\u0131",x:26,z:84,R:13,tr:1,l:18},{id:"k5",tip:"koy",ad:"Ye\u015Fil Vadi",x:-48,z:0,R:13,tr:2,l:8},{id:"k6",tip:"koy",ad:"Me\u015Fe Kalesi",x:88,z:16,R:13,tr:2,l:15},{id:"k7",tip:"koy",ad:"Alt\u0131n Kum",x:86,z:78,R:13,tr:1,l:7},{id:"b0",tip:"boss",b:0,ad:"Fafnir",tur:"Runik Ejder",l:40,x:106,z:-36,R:17,s:1.8},{id:"b1",tip:"boss",b:1,ad:"Gorgoroth",tur:"Kaya Titan\u0131",l:30,x:-92,z:-42,R:15,s:1.8},{id:"b2",tip:"boss",b:2,ad:"Jormung",tur:"Buz Devi",l:35,x:6,z:-112,R:15,s:1.8},{id:"b3",tip:"boss",b:3,ad:"Azazel",tur:"\xC7\xF6l Deh\u015Feti",l:25,x:-14,z:116,R:15,s:1.75},{id:"b4",tip:"boss",b:4,ad:"Kelpie",tur:"Deniz Canavar\u0131",l:20,x:-78,z:36,R:0,s:1.85,sy:-.25},{id:"n0",tip:"kay",k:"f6",ad:"Bu\u011Fday Tarlas\u0131",r:"tah\u0131l",x:24,z:14,R:6,l:4},{id:"n1",tip:"kay",k:"f7",ad:"Vadi Tarlas\u0131",r:"tah\u0131l",x:-22,z:22,R:6,l:3},{id:"n2",tip:"kay",k:"f0",ad:"Orman Kamp\u0131",r:"odun",x:-24,z:-24,R:6,l:5},{id:"n3",tip:"kay",k:"f5",ad:"Ta\u015F Oca\u011F\u0131",r:"ta\u015F",x:24,z:-28,R:6,l:5},{id:"n4",tip:"kay",k:"f4",ad:"Demir Madeni",r:"demir",x:68,z:-20,R:6,l:7},{id:"n5",tip:"kay",k:"f5",ad:"Buz Oca\u011F\u0131",r:"ta\u015F",x:-18,z:-74,R:6,l:6,tr:0},{id:"n6",tip:"kay",k:"f4",ad:"Kum Madeni",r:"demir",x:-34,z:66,R:6,l:6,tr:1},{id:"n7",tip:"kay",k:"f8",ad:"Vaha Tarlas\u0131",r:"tah\u0131l",x:58,z:98,R:6,l:6,tr:1},{id:"n8",tip:"kay",k:"f0",ad:"\xC7am Kamp\u0131",r:"odun",x:60,z:-62,R:6,l:6,tr:0},{id:"c0",tip:"kamp",ad:"Haydut Kamp\u0131",x:14,z:38,R:6,l:6},{id:"c1",tip:"kamp",ad:"Ya\u011Fmac\u0131 Kamp\u0131",x:-4,z:-42,R:6,l:9},{id:"c2",tip:"kamp",ad:"\xC7\xF6l Haydutlar\u0131",x:60,z:52,R:6,l:14},{id:"c3",tip:"kamp",ad:"Buzul Ya\u011Fmac\u0131lar\u0131",x:-88,z:-102,R:6,l:18}],Ds=[-93,36,25,20],Al=(i,t)=>{let e=Math.atan2(t-Ds[1],i-Ds[0]);return Math.hypot((i-Ds[0])/Ds[2],(t-Ds[1])/Ds[3])-1-.07*Math.sin(e*3+1)-.05*Math.sin(e*5)},fa=i=>46+13*Math.sin(i*.029+.7)+5*Math.sin(i*.083),hl=(i,t)=>(Math.abs(i-fa(t))-3.4)/3.2,ul=[-58,-14,40,92],yn=(i,t)=>{let e=t+26*(sn(i*.018+3,t*.018+7)-.5);return[1-si(-58,-42,e),si(42,58,e)]},rl=(i,t)=>1-si(14,25,Math.hypot(i-106,t+36)+7*(ls(i*.12,t*.12)-.5)),Nd=[];var co=null,De=121,Qs=2*Je/(De-1),hh=(i,t)=>{let e=1-Math.abs(2*ls(i*.021+7.3,t*.021+2.1)-1),n=Math.max(Math.abs(i),Math.abs(t)),s=si(.8,.97,e)*si(.38,.55,ls(i*.012+40,t*.012))+si(118,148,n+10*(ls(i*.05,t*.05)-.5))*1.25;for(let r of xi){let a=r.tip==="boss"&&r.b===4?22:r.R+3,o=Math.hypot(i-r.x,t-r.z);o<a+16&&(s*=si(a,a+15,o))}return s*=si(.4,3,hl(i,t))*si(.15,.7,Al(i,t)),s},ol=(i,t)=>{if(!co)return 0;let e=ui((i+Je)/Qs,0,De-1.001),n=ui((t+Je)/Qs,0,De-1.001),s=e|0,r=n|0,a=e-s,o=n-r,c=(l,A)=>co[l+A*De];return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-o)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*o},lo=(i,t)=>1-Math.abs(2*ls(i,t)-1),rn=(i,t)=>{let e=hh(i,t)*(1-.88*ol(i,t)),n=Math.max(0,(sn(i*.035+3,t*.035)-.42)*5)+(e>.002?e*(3+17*Math.pow(lo(i*.043+9,t*.043+3),1.5)+7*lo(i*.11+2,t*.11)+2.6*lo(i*.27,t*.27+7)):0)+(sn(i*.25,t*.25)-.5)*.5,s=0;for(let a of xi)if(a.R){let o=Math.hypot(i-a.x,t-a.z);o<a.R+8&&(s=Math.max(s,1-si(a.R,a.R+8,o)))}n*=1-s;let r=a=>{let o=si(.35,-.4,a);n=n*(1-si(1.4,.15,a))-o*2.2};return r(hl(i,t)),r(Al(i,t)*5),n},IC=(i,t)=>{for(let e of ul){let n=i-fa(e);if(Math.abs(t-e)<2.2&&Math.abs(n)<8.4)return .5+1.15*Math.sqrt(Math.max(0,1-(n/8.4)**2))}return-9},oo=(i,t)=>Math.max(rn(i,t),IC(i,t),-.75),fr=null,cl=(i,t)=>[ui(Math.round((i+Je)/Qs),1,De-2),ui(Math.round((t+Je)/Qs),1,De-2)];function CC(){fr=new Float32Array(De*De);for(let i=0;i<De;i++)for(let t=0;t<De;t++){let e=-Je+t*Qs,n=-Je+i*Qs,r=1+hh(e,n)*26;hl(e,n)<.55&&(r=ul.some(a=>Math.abs(n-a)<1.8)?1:900),Al(e,n)<.05&&(r=900),Math.max(Math.abs(e),Math.abs(n))>126&&(r+=40);for(let a of xi)a.R&&Math.hypot(e-a.x,n-a.z)<a.R-1&&(r+=7);fr[t+i*De]=r}}function al(i,t){let[e,n]=cl(...i),[s,r]=cl(...t),a=De*De,o=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),l=[],A=e+n*De,h=s+r*De,u=p=>Math.hypot(p%De-s,(p/De|0)-r)*.28,f=(p,g)=>{l.push([g,p]);let I=l.length-1;for(;I;){let x=I-1>>1;if(l[x][0]<=l[I][0])break;[l[x],l[I]]=[l[I],l[x]],I=x}},d=()=>{let p=l[0],g=l.pop();if(l.length){l[0]=g;let I=0;for(;;){let x=2*I+1;if(x>=l.length||(x+1<l.length&&l[x+1][0]<l[x][0]&&x++,l[I][0]<=l[x][0]))break;[l[x],l[I]]=[l[I],l[x]],I=x}}return p};for(o[A]=0,f(A,u(A));l.length;){let[p,g]=d();if(g===h)break;if(p>o[g]+u(g)+.001)continue;let I=g%De,x=g/De|0;for(let y=-1;y<=1;y++)for(let M=-1;M<=1;M++){if(!y&&!M)continue;let B=I+y,C=x+M;if(B<1||C<1||B>De-2||C>De-2)continue;let v=B+C*De,T=o[g]+(y&&M?1.414:1)*(fr[g]+fr[v])/2;T<o[v]&&(o[v]=T,c[v]=g,f(v,T+u(v)))}}let m=[];for(let p=h;p!==-1;p=c[p])m.push([-Je+p%De*Qs,-Je+(p/De|0)*Qs]);m.reverse(),m[0]=[...i],m[m.length-1]=[...t];for(let p=0;p<4;p++)m=m.map((g,I)=>I&&I<m.length-1&&!ul.some(x=>Math.abs(g[1]-x)<3&&Math.abs(g[0]-fa(x))<10)?[(m[I-1][0]+2*g[0]+m[I+1][0])/4,(m[I-1][1]+2*g[1]+m[I+1][1])/4]:g);return m}var ll=class i{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:n}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<n.length-1&&n[s]<t;)s++;let r=(t-n[s-1])/(n[s]-n[s-1]||1),a=e[s-1],o=e[s];return[Bn(a[0],o[0],r),Bn(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let n=0;n<this.L.length;n++)this.d[n]<t&&e.push(this.L[n]);return e.push(this.at(t).slice(0,2)),new i(e)}ters(){return new i([...this.L].reverse())}};function Ud(i,t,e){let n=aa(`${e?"kale":"sehir"}_${i}_${t<8?2:t<13?3:t<18?4:5}`);if(n)return n;let s=dd(()=>io("main",i,t,7.4)),r=ss[i],a=t<8?2:t<13?3:t<18?4:5,o=13.2;s.ao=0;let c=7,l=i===1?r.wall:t<8?r.wood:r.stone,A=1.9+a*.28;s.push(0,0,0);for(let f=0;f<c;f++){let d=.62+f/(c-1)*(Di-1.24),m=10.1;Oe(s,r,i,Math.max(1,a-1),Math.sin(d)*m,Math.cos(d)*m,2.5,2.1,1.35,{ry:d+Math.PI,rh:i===1?.8:1.3})}let h=34,u=.2;for(let f=0;f<h;f++){let d=u+(Di-2*u)*(f+.5)/h,m=Di*o/h*.96;s.push(Math.sin(d)*o,0,Math.cos(d)*o,d),s.with(i===1?"siva":t<8?"kalas":"kaya",()=>{s.box(0,-.5,0,m,A+.5,.8,l,{j:.05,tz:.85});for(let p of[-1,1])s.box(p*m*.25,A,.18,m*.26,.42,.32,l,{j:.06})}),s.box(0,A*.72,.4,m,.14,.08,i===1?r.trim:r.wood2),s.pop()}for(let f=0;f<8;f++){let d=f<2?(f?1:-1)*u*1.05:u+(Di-2*u)*(f-1)/7,m=Math.sin(d)*o,p=Math.cos(d)*o;s.push(m,0,p,d),s.with(i===1?"siva":"kaya",()=>s.cyl(0,-.5,0,1.05,.92,A+1.7,9,l===r.wood?r.stone:l,{j:.06})),i===1?V.dome(s,0,A+1.2,0,.85,f<2?r.gold:r.roof,{n:10}):(s.cyl(0,A+1.15,0,1.15,1.15,.22,9,r.dark,{cap:1}),s.croof(0,A+1.35,0,1.35,1.5,9,r.roof,{bell:1})),f<2&&V.flag(s,0,A+3,0,1.3,.7,r.ban,.5),s.pop()}return s.pop(),s}function _C(i){let t=aa("kamp_"+i);if(t)return t;let e=new Li(31),n=ss[i];e.workers=[],e.subs=[];for(let s=0;s<4;s++){let r=s*1.45+2.2,a=4.1;e.push(Math.sin(r)*a,0,Math.cos(r)*a,r),e.with("kumas",()=>{e.cyl(0,0,0,1.5,0,2.3,8,s%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let o=0;o<4;o++)e.beam([0,2,0],[Math.sin(o*1.57+.4)*.5,2.8,Math.cos(o*1.57+.4)*.5],.08,n.wood2);e.pop()}for(let s=0;s<12;s++){let r=s/12*Di+.1;s>9||(e.push(Math.sin(r+1)*6.2,0,Math.cos(r+1)*6.2,r+1),e.beam([0,-.2,0],[0,1.6,.7],.22,n.wood,{tp:.3}),e.beam([.5,-.2,0],[.5,1.4,.6],.2,n.wood2,{tp:.3}),e.pop())}return V.logs,e.with("kaya",()=>{for(let s=0;s<7;s++)e.box(Math.sin(s*.9)*.75,0,Math.cos(s*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:s})}),V.flag(e,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),e.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,n.wood),e}function EC(){let i=new Li(8);i.ao=0;let t=14,e=8.4;return i.with("kaya",()=>{for(let n=0;n<t;n++){let s=-e+2*e*n/t,r=s+2*e/t,a=(s+r)/2,o=.4+1.15*Math.sqrt(1-(a/e)**2);i.box(a,o-.55,0,2*e/t+.06,.6,4.2,"#a9aaa2",{j:.08});for(let c of[-1,1])i.box(a,o,c*2,2*e/t+.04,.6,.34,"#b8b8ae",{j:.12})}for(let n of[-2.8,2.8])i.box(n,-3,0,1.1,4.2,3.6,"#8f918c",{j:.06});for(let n of[-e,e])for(let s of[-1,1])i.box(n,-.3,s*2.1,.8,1.9,.8,"#b0b0a6",{j:.08})}),i}var Ah=class{constructor(t,e,n=520){this.n=n,this.i=0,this.p=Array.from({length:n},()=>({o:9,u:1}));let s=this.g=new _n,r=new Ti(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Ii(new Float32Array(n*4),4),this.c=new Ii(new Float32Array(n*4),4),this.e=new Ii(new Float32Array(n*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new we(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; uniform highp sampler2D tNz; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(tNz,(i+f+.5)/256.,0.).r;} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{tNz:qe.tNz},{blending:ys,blendEquation:tn,blendSrc:Dn,blendDst:Pa}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,n,s,r,a,o,c,l,A,h,u=0,f=0,d=1.2){let m=this.p[this.i=(this.i+1)%this.n];Object.assign(m,{x:t,y:e,z:n,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:u,g:f,sr:d,o:0,d:Math.random()*6}),m.c=A}kare(t){let e=0;for(let n of this.p){if(n.o>=n.u)continue;n.o+=t;let s=n.o/n.u;if(s>=1)continue;let r=Math.exp(-n.sr*t);n.vx*=r,n.vz*=r,n.vy=n.vy*r-n.g*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let a=e++;this.a.setXYZW(a,n.x,n.y,n.z,Bn(n.r,n.r2,Math.sqrt(s)));let o=n.c[0],c=n.c[1]||o;this.c.setXYZW(a,Bn(o.r,c.r,s),Bn(o.g,c.g,s),Bn(o.b,c.b,s),n.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,n.ek,n.d+n.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let n of[this.a,this.c,this.e])n.clearUpdateRanges(),n.addUpdateRange(0,e*n.itemSize),n.needsUpdate=!0}},Ge=i=>new Tt(i),vi={ates:[Ge("#ff9a2e"),Ge("#c81e04")],duman:[Ge("#5a4a44"),Ge("#2a2526")],toz:[Ge("#cbb48c"),Ge("#a8946c")],buz:[Ge("#d4f1ff"),Ge("#74bfe6")],kaya:[Ge("#8f8d80"),Ge("#6b6a60")],yesil:[Ge("#b8ffcf"),Ge("#2fdc7c")],zehir:[Ge("#ffe28a"),Ge("#e08a1c")],su:[Ge("#ffffff"),Ge("#9fdfe0")],sudk:[Ge("#5fd8c0"),Ge("#2b8f98")],kan:[Ge("#ffd8b0"),Ge("#c8583a")],altin:[Ge("#fff3b0"),Ge("#ffc23a")],kar:[Ge("#ffffff"),Ge("#dbe8f4")]};function xC(i,t){let e={tNz:qe.tNz,tMap:{value:i},tC:Vi.tC,uT:ne.time,tG:qe.tG,mG:qe.mG,uN:ne.night},n=new Bi({color:"#fff"});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},n}var Pd=["#6fa3e0","#35c2b8","#8cc45c"].map(Ge),yC=Ge("#a03028"),BC=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],MC=1.3;async function kd(i,t){let{re:e,ic:n}=i,s=e.domElement,r=t.q??1,a=new Hs,o=new gi(30,1,3,620);a.fog=new zs("#c5dfeb",150,420),a.background=new Tt("#a9d3ee"),await il("canli.webp?v="+t.v);let c=_=>new Promise(O=>setTimeout(()=>O(_&&_()),0)),l=new Zn("#fff0d0",3.1),A=new Ws("#cfe6ff","#a08c5c",1.75),h=new Zn("#ffe0b8",.45);l.castShadow=!0;let u=r?2048:1024;l.shadow.mapSize.set(u,u),l.shadow.bias=-7e-4,l.shadow.normalBias=.09,l.shadow.radius=2,h.position.set(60,40,10),a.add(l,l.target,A,h);let f=xi[0];f.tr=t.tr||0,await c(CC);let d=xi.filter(_=>!_.ben).sort((_,O)=>Math.hypot(_.x,_.z)-Math.hypot(O.x,O.z)),m=[],p=_=>{let O=Math.atan2(f.x-_.x,f.z-_.z),E=_.R?_.R-(_.tip==="koy"?.5:_.tip==="boss"?3:1.5):16;return _.b===4?[-64,35]:(_.tip==="koy"&&(O=0),[_.x+Math.sin(O)*E,_.z+Math.cos(O)*E])},g=[f.x,f.z+13.4];for(let _ of d){_.on=p(_);let O=al(g,_.on);m.push(O);for(let[E,b]of O){let[D,Q]=cl(E,b),F=D+Q*De;fr[F]<100&&(fr[F]=Math.min(fr[F],.28)),Nd.push([E,b])}}await c(),co=new Float32Array(De*De);for(let[_,O]of Nd){let[E,b]=cl(_,O);for(let D=-3;D<=3;D++)for(let Q=-3;Q<=3;Q++){let F=E+Q+(b+D)*De;E+Q>=0&&b+D>=0&&E+Q<De&&b+D<De&&(co[F]=Math.max(co[F],1-si(1,3.4,Math.hypot(Q,D))))}}let I=(()=>{let _=document.createElement("canvas"),O=_.width=_.height=r?1536:1024,E=_.getContext("2d"),b=O/(2*Je),D=J=>(J+Je)*b;E.fillStyle="#000",E.fillRect(0,0,O,O),E.lineCap=E.lineJoin="round",E.globalCompositeOperation="lighter";let Q=(J,et,it,lt)=>{let vt=E.createRadialGradient(D(J),D(et),0,D(J),D(et),it*b);vt.addColorStop(0,lt),vt.addColorStop(.72,lt),vt.addColorStop(1,"#000"),E.fillStyle=vt,E.fillRect(D(J)-it*b,D(et)-it*b,2*it*b,2*it*b)};E.globalCompositeOperation="lighten";for(let[J,et]of[[3,"#400000"],[2.1,"#900000"],[1.3,"#ff0000"]]){E.strokeStyle=et,E.lineWidth=J*b;for(let it of m)E.beginPath(),it.forEach(([lt,vt],Dt)=>E[Dt?"lineTo":"moveTo"](D(lt),D(vt))),E.stroke()}for(let J of xi)J.tip==="koy"?(Q(J.x,J.z,16.4,"#0000d0"),Q(J.x,J.z+14,3,"#b00000")):J.tip==="kamp"?Q(J.x,J.z,8.5,"#d00000"):J.tip==="kay"?Q(J.x,J.z,7.4,"#900000"):J.b!==4&&Q(J.x,J.z,13,J.b===0?"#300000":"#a00000");let F=new Vs(_);return F.colorSpace=Ci,F.anisotropy=4,F.generateMipmaps=!0,F.minFilter=Xe,F})();await c();let x=xC(I,Je),y=5,M=2*Je/y,B=r?46:32;for(let _=0;_<y;_++){for(let O=0;O<y;O++){let E=new Ti(M,M,B,B).rotateX(-Math.PI/2).translate(-Je+M*(O+.5),0,-Je+M*(_+.5)),b=E.attributes.position,D=E.attributes.normal,Q=new Float32Array(b.count*4),F=.8;for(let et=0;et<b.count;et++){let it=b.getX(et),lt=b.getZ(et);b.setY(et,rn(it,lt));let vt=On(rn(it-F,lt)-rn(it+F,lt),2*F,rn(it,lt-F)-rn(it,lt+F)).normalize();D.setXYZ(et,vt.x,vt.y,vt.z);let Dt=yn(it,lt);Q[et*4]=Dt[0],Q[et*4+1]=Dt[1],Q[et*4+2]=rl(it,lt),Q[et*4+3]=si(.44,.56,sn(it*.05+11,lt*.05+3))}E.setAttribute("aw",new Te(Q,4)),E.computeBoundingSphere();let J=new we(E,x);J.receiveShadow=!0,a.add(J)}await c()}{let E=new Ti(660,660,78,78).rotateX(-Math.PI/2),b=E.attributes.position,D=new Float32Array(b.count*4);for(let F=0;F<b.count;F++){let J=b.getX(F),et=b.getZ(F),it=Math.max(Math.abs(J),Math.abs(et));b.setY(F,it<147?-14:it<152?rn(ui(J,-Je,Je),ui(et,-Je,Je))-.6:5+26*Math.pow(lo(J*.021+9,et*.021),1.3)+9*lo(J*.06,et*.06));let lt=yn(J,et);D[F*4]=lt[0],D[F*4+1]=lt[1]}E.computeVertexNormals(),E.setAttribute("aw",new Te(D,4));let Q=new we(E,x);a.add(Q)}let C=(_,O,E,b,D,Q)=>{let F=new Ti(E-_,b-O,D,Q).rotateX(-Math.PI/2).translate((_+E)/2,-.42,(O+b)/2),J=F.attributes.position,et=new Float32Array(J.count);for(let lt=0;lt<J.count;lt++)et[lt]=-.42-rn(J.getX(lt),J.getZ(lt));F.setAttribute("dp",new Te(et,1));let it=new we(F,n.wm);it.renderOrder=1,a.add(it)};for(let _=-150;_<150;_+=60){let O=[0,15,30,45,60].map(E=>fa(_+E));C(Math.min(...O)-9,_,Math.max(...O)+9,_+60,26,44)}C(-122,12,-62,62,44,38),await c();let v={value:1},T={value:0},R=Aa(new Bi({vertexColors:!0,shadowSide:Le}),"std",T),U=Aa(new Bi({vertexColors:!0,shadowSide:Le}),"std",v),G=[],k=(_,O,E=0,b=1)=>{let D=new mn,Q=yn(O.x,O.z)[0]>.5,F=J=>{let et=new we(J.done(),Q?U:R);return et.castShadow=et.receiveShadow=!0,et};D.add(F(_));for(let J of _.subs||[]){let et=F(J.g);et.position.copy(J.p);let it=On(0,0,0),lt=new Ye,vt=On(1,1,1);J.m.decompose(it,lt,vt),et.scale.copy(vt),et.quaternion.copy(lt),D.add(et),G.push([et,new X(...J.ax),J.sp,D])}return D.position.set(O.x,.03,O.z),D.rotation.y=E,D.scale.setScalar(b),a.add(D),O.G=D,D};for(let _ of xi)_.tip==="koy"?k(Ud(_.tr,_.l),_):_.tip==="kay"?k(io(_.k,_.tr??2,6+_.l,4.2),_,Math.atan2(f.x-_.x,f.z-_.z)*.3,1.15):_.tip==="kamp"&&k(_C(yn(_.x,_.z)[1]>.5?1:0),_),await c();{let O=EC().done();for(let E of ul){let b=new we(O,yn(fa(E),E)[0]>.5?U:R);b.position.set(fa(E),0,E),b.castShadow=b.receiveShadow=!0,a.add(b)}}let P=xn(71),K=[],nt=[[],[],[]].map(()=>[[],[],[],[],[]]),N=(_,O,E)=>{for(let b of xi)if(Math.hypot(_-b.x,O-b.z)<(b.b===4?9:b.R+E))return!1;return hl(_,O)>.55&&Al(_,O)>.06&&ol(_,O)<.72},$=["cam","cam","ikiz","hus","cam","egri","kuru"],j=["mese","uvez","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","mese","kiraz"],rt=["hurma","palm","akasya","yuka","ilgin","hurma"];for(let _=0;_<(r?9e3:5200);_++){let O=(P()-.5)*2*(Je-6),E=(P()-.5)*2*(Je-6),b=yn(O,E),D=sn(O*.05+11,E*.05+3);if(!N(O,E,1.2))continue;if(rl(O,E)>.25){P()<.16&&K.push(["kuru",O,rn(O,E)-.1,E,4.2+P()*1.5,P()<.5?1:-1,.42]);continue}let Q=b[1]>.5;if(D<(Q?.55:.47)?P()>(Q?.035:.07):P()>(Q?.42:.78))continue;let F=rn(O,E);if(F>(b[0]>.5?12:9.5))continue;let J=b[0]>.5,et=P(),it=J?$:Q?rt:j,lt=J&&sn(O*.09,E*.09)>.56?"cam":it[Math.floor((sn(O*.06+50,E*.06)*1.7+P()*.55)%1*it.length)];lt==="kiraz"&&et>.3||lt==="ilgin"&&et>.4||K.push([lt,O,F-.12,E,ua[lt][2]*(.72+P()*.38),P()<.5?1:-1,.88+P()*.2,J?1:0])}let ut=[[],[]];for(let _=0;_<260;_++){let O=(P()-.5)*270,E=(P()-.5)*270,b=yn(O,E);if(!N(O,E,1.5)||rl(O,E)>.3)continue;let D=b[0]>.5?["yigin","tumsek","dalga","sirt","buz"]:["kayalar","kutukler","kayalar"],Q=D[Math.floor(P()*D.length)];ut[b[0]>.5?1:0].push(...Zc(Q,O,0,E,$a[Q]*(.9+P()*.5),P,rn))}for(let _ of[0,1])for(let O of lr(ut[_],P,!0,_?KA:YA))a.add(O);{let _=lh(K);a.add(_)}let dt=(_,O,E,b,D=.05)=>{let Q=yn(_,O),F=Q[1]>.5?0:Q[0]>.5?2:1;nt[F][b??[0,1,2,3,1,0][Math.floor(P()*6)]].push([_,rn(_,O)-E*D,O,E,P()*Di])};for(let _=0;_<2600;_++){let O=(P()-.5)*292,E=(P()-.5)*292,b=hh(O,E)*(1-ol(O,E));ol(O,E)>.3||!N(O,E,0)||(b>.3&&P()<.3?dt(O,E,3+P()*5.5,null,.16):P()<.1&&dt(O,E,.8+P()*1.7))}for(let _ of xi)if(_.tip==="boss"&&_.b!==4)for(let O=0;O<16;O++){let E=O/16*Di,b=_.x+Math.sin(E)*(_.R+P()*2),D=_.z+Math.cos(E)*(_.R+P()*2);Math.hypot(b-_.on[0],D-_.on[1])<8||dt(b,D,2+P()*2.6,P()<.45?4:null)}for(let _=0;_<18;_++){let O=_/18*Di;dt(Ds[0]+Math.sin(O)*26,Ds[1]+Math.cos(O)*21,1.4+P()*1.8)}{let _=new le,O=new Ye,E=On(0,1,0),b=new Tt,D=["#fff0d8","#e6e9df","#e6edf5"].map(Q=>new Tt(Q));nt.forEach((Q,F)=>Q.forEach((J,et)=>{let it={};for(let lt of J){let vt=Math.floor((lt[0]+Je)/60)+"_"+Math.floor((lt[2]+Je)/60);(it[vt]=it[vt]||[]).push(lt)}for(let lt in it){let vt=it[lt],Dt=new ji(jc(et,F===0),F===2?KA:YA,vt.length);Dt.customDepthMaterial=cr,vt.forEach(([Ct,ft,Ot,oe,jt],_e)=>{let ei=rl(Ct,Ot);Dt.setMatrixAt(_e,_.compose(On(Ct,ft,Ot),O.setFromAxisAngle(E,jt),On(oe,oe*(.9+P()*.4),oe))),Dt.setColorAt(_e,b.copy(D[F]).multiplyScalar((.95+P()*.3)*(1-.78*ei)))}),Dt.castShadow=Dt.receiveShadow=!0,Dt.computeBoundingSphere(),a.add(Dt)}}))}await c();let Ft=xi.filter(_=>_.tip==="kamp").map(_=>[_.x,.4,_.z,1.5]);for(let _=0;_<6;_++)Ft.push([106+Math.sin(_*1.05+.5)*14,.2,-36+Math.cos(_*1.05+.5)*14,1.2]);let H=new Ah(a,n.smat,r?620:360),Et=new Li(2);Et.ao=0,Et.beam([0,0,-.55],[0,0,.5],.05,"#c9a878"),Et.box(0,-.04,-.5,.16,.08,.22,"#f2ead8",{j:0});let Qt=new ji(Et.done(),St(),80);Qt.frustumCulled=!1,Qt.count=0,a.add(Qt);let zt=[];function St(){return new Bi({vertexColors:!0})}let Vt=new we(new Ti(2,2).rotateX(-Math.PI/2),n.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){float d=length(vU),a=atan(vU.y,vU.x); float r=smoothstep(.80,.84,d)*smoothstep(.95,.91,d)*(.45+.55*step(.25,fract(a*2.5465+uT*.25)))+smoothstep(.94,.955,d)*smoothstep(1.,.98,d)*.8; gl_FragColor=vec4(uC,r*.95+smoothstep(1.,.3,d)*0.+.12*smoothstep(.98,.5,d));
#include <colorspace_fragment>
}`,{uT:ne.time,uC:{value:new Tt("#ffe08a")}},{depthTest:!1}));Vt.renderOrder=2,Vt.visible=!1,a.add(Vt);let fe=(_,O)=>{let E=new ci,b=[],D=[],Q=[],F=Math.ceil(_.u/1.2);for(let et=0;et<=F;et++){let it=_.u*et/F,[lt,vt,Dt]=_.at(it),Ct=Math.cos(Dt)*.55,ft=-Math.sin(Dt)*.55;for(let Ot of[-1,1]){let oe=lt+Ct*Ot,jt=vt+ft*Ot;b.push(oe,oo(oe,jt)+.22,jt),D.push(Ot*.5+.5,it)}if(et){let Ot=et*2;Q.push(Ot-2,Ot-1,Ot,Ot-1,Ot+1,Ot)}}E.setAttribute("position",new Ke(b,3)),E.setAttribute("uv",new Ke(D,2)),E.setIndex(Q);let J=new we(E,n.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ if(vU.y<uB)discard; float f=fract((vU.y-abs(vU.x-.5)*1.3)*.42-uT*.7); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); gl_FragColor=vec4(uC,a*.85);
#include <colorspace_fragment>
}`,{uT:ne.time,uC:{value:new Tt(O)},uB:{value:0}},{side:Le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return J.renderOrder=2,J.frustumCulled=!1,a.add(J),J},Gt={},Ae={},xe=(_,O)=>{let E="u"+_+O;return Gt[E]?Gt[E]:(Ae[E]||(Ae[E]=no(E+".bin?v="+t.v).then(b=>{let D=Gt[E]=new hr(b,{max:100,boya:1,kb:.012,ts:BC});a.add(D.mesh)}).catch(b=>{console.error(b),setTimeout(()=>delete Ae[E],4e3)})),null)},Yt=xi.filter(_=>_.tip==="boss");for(let _ of Yt)Object.assign(_,{k:"dur",t0:0,k0:"dur",t:Math.random()*3,bl:0,a:Math.atan2(_.on[0]-_.x,_.on[1]-_.z),fl:0,can:1,y:0,next:4+Math.random()*8});let de=_=>{_.K||_.yk||(_.yk=1,no("bos"+_.b+".bin?v="+t.v).then(O=>{_.K=new hr(O,{max:1,...vd[_.b]}),a.add(_.K.mesh)}).catch(O=>{console.error(O),setTimeout(()=>_.yk=0,4e3)}))},Wt=(_,O,E=0)=>{_.k===O&&O!=="sal"&&O!=="vur"||(_.k0=_.k,_.t0=_.t,_.bl=1,_.k=O,_.t=E)},$e={sal:1.35,ol:1.7,vur:.35},ye=(_,O,E,b,D,Q={})=>({tr:_,tp:O,x:E,z:b,y:oo(E,b),a:D,k:"dur",t:Math.random()*2,k0:"dur",t0:0,bl:0,hp:1,next:0,fl:0,hz:.92+Math.random()*.16,s:MC*(.96+Math.random()*.08),...Q}),We=[],Be=xi.filter(_=>_.tip==="kamp");for(let _ of Be)_.D=[],_.can=1,fi(_);function fi(_){_.D=[],_.can=1;let O=yn(_.x,_.z)[1]>.5?1:0;for(let E=0;E<7;E++){let b=E/7*Di+.4,D=2.4;_.D.push(ye(O,E%3===2?"arc":"inf",_.x+Math.sin(b)*D,_.z+Math.cos(b)*D,b+(E%2?Math.PI:0),{c:yC}))}}let di=(_=1)=>{let O=[],E=(b,D,Q,F)=>{for(let J=0;J<D;J++)O.push([b,(J-(D-1)/2)*F,Q])};return _?(E("cav",1,0,0),E("cav",4,3,1.75),E("eli",4,5.6,1.35),E("inf",5,7.4,1.2),E("inf",5,9,1.2),E("arc",5,10.8,1.2)):(E("cav",1,0,0),E("inf",3,2.6,1.2),E("inf",3,4.2,1.2)),O};function Pt(_,O,E,b,D={}){let Q=new ll(O),F={tr:_,y:Q,s:0,hiz:6.2,dr:"git",sahip:b,col:E,U:di(b?1:0).map(([J,et,it])=>{let lt=Q.at(-it);return ye(_,J,lt[0],lt[1],lt[2],{w:et,b:it,c:E})}),...D};return F.n0=F.U.length,b&&(F.ser=fe(Q,"#7fc4ff")),We.push(F),F}function q(_){let O=xi.find(D=>D.id===_);if(!O||O.ben||O.olu)return null;if(We.filter(D=>D.sahip).length>=3)return"dolu";let E=al(g,O.on),b=Pt(f.tr,E,Pd[f.tr],1,{h:O,ad:["Birinci","\u0130kinci","\xDC\xE7\xFCnc\xFC"].find(D=>!We.some(Q=>Q.ad===D+" Ordu"))+" Ordu"});return Z.iz=b,Ei.cal("boru",.5),O.tip==="boss"&&de(O),b}let ri=_=>{_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser.material.dispose()),We.splice(We.indexOf(_),1),Z.iz===_&&(Z.iz=null)},ce=(_,O)=>{_.dr="don";let E=_.U.find(D=>D.hp>0),b=E?al([E.x,E.z],g):null;if(!b)return ri(_);_.y=new ll(b),_.s=0,_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser=fe(_.y,"#b9e59a")),_.U=_.U.filter(D=>D.hp>0),_.topla=1};function Ie(_){let O=_.h,E=O.tip==="boss",b=_.U[0],D=Math.atan2(b.x-O.x,b.z-O.z),Q=E?[8.2,7,6.8,7.8,8][O.b]:5.2;O.sal=_;let F=_.U.filter(it=>it.tp!=="arc"),J=_.U.filter(it=>it.tp==="arc"),et=(it,lt,vt,Dt)=>it.forEach((Ct,ft)=>{let Ot=it.length,oe=D+(Ot>1?(ft/(Ot-1)-.5)*vt:0),jt=lt+(Ct.tp==="cav"?.6:0);for(;rn(O.x+Math.sin(oe)*jt,O.z+Math.cos(oe)*jt)<-.35&&jt<34;)jt+=.5;Ct.hx=O.x+Math.sin(oe)*jt,Ct.hz2=O.z+Math.cos(oe)*jt,Ct.yr=1,Ct.next=.4+Math.random()*1.2});et(F.slice(0,10),Q+.4,2.5),et(F.slice(10),Q+2.7,1.9),et(J,Q+8,1.15),E&&O.k==="dur"&&(O.dav="ulu",O.next=.3),_.dr="savas",_.st=0}let yt=On(0,0,0),Qe=new le,Jt=new Ye,Xt=new Oi,L=On(1,1,1),w=0,tt=(_,O)=>{let E=Math.hypot(_-Z.x,O-Z.z),b=Z.d*.75+12;return E>b?0:(1-(E/b)**2)*ui(1.25-Z.d/170,.25,1)},gt=(_,O)=>((_-Z.x)*Math.cos(Z.a)-(O-Z.z)*Math.sin(Z.a))/(Z.d*.5),ht=(_,O,E,b=1,D=1)=>Rt&&Ei.cal(_,tt(O,E)*b,gt(O,E),D),xt=(_,O,E,b,D)=>t.sayi&&t.sayi(_,O,E,b,D),Bt=(_,O,E)=>{if(!(_.can<=0)&&(_.can=Math.max(0,_.can-O),_.fl=1,_.tip==="boss"&&Math.random()<.035&&_.k==="dur"&&Wt(_,"vur"),_.can<=0)){_.olu=1,_.dt=0,_.tip==="boss"&&(Wt(_,"ol"),ht("olum",_.x,_.z,1),xt(_.x,9,_.z,_.ad+" yenildi!","z")),E.dr="zafer",E.bek=_.tip==="boss"?3.6:2;for(let b of E.U)b.hp>0&&Wt(b,"dur",Math.random())}},ct=(_,O)=>{_.hp<=0||(_.hp-=O,_.fl=1,_.hp<=0?(Wt(_,"ol"),_.ob=0,ht("ah"+(Math.random()*3|0),_.x,_.z,.32)):Math.random()<.5&&Wt(_,"vur"))},At=(_,O,E,b)=>{let D=Math.sin(_.a),Q=Math.cos(_.a),F=_.s;return[_.x+(O*Q+b*D)*F,_.y+(_.sy||0)+E*F,_.z+(-O*D+b*Q)*F]},mt=(_=1)=>(Math.random()-.5)*2*_;function Ut(_,O,E,b){let D=Math.sin(_.a),Q=Math.cos(_.a);if(_.b===0){if(O>.3&&E<=.3&&ht("sal0",_.x,_.z,.9),O>.36&&O<.84){let[J,et,it]=At(_,0,4.3,4.1);for(_.pb=(_.pb||0)+b*110;_.pb>1;){_.pb--;let lt=mt(.26),vt=13+Math.random()*5;H.at(J+mt(.2),et+mt(.2),it+mt(.2),Math.sin(_.a+lt)*vt,-9.5+mt(1.6),Math.cos(_.a+lt)*vt,.9,4,.55+Math.random()*.45,Math.random()<.2?vi.duman:vi.ates,.42,Math.random()<.2?0:.7,-7,1.6)}}O>.55&&E<=.55&&S(_,10,2);return}let F=[0,.5,.5,.47,.48][_.b];if(O>F&&E<=F){let[J,,et]=At(_,0,0,[0,3.1,3.1,3.2,4][_.b]),it=Math.max(oo(J,et),-.4);w=1,ht("sal"+_.b,_.x,_.z,1);let lt=[0,vi.kaya,vi.buz,vi.toz,vi.su][_.b],vt=[0,vi.yesil,vi.buz,vi.zehir,vi.sudk][_.b];for(let Dt=0;Dt<34;Dt++){let Ct=Dt/34*Di,ft=7+Math.random()*5;H.at(J,it+.3,et,Math.sin(Ct)*ft,1.2+Math.random()*2,Math.cos(Ct)*ft,1.1,3.4,.8+Math.random()*.5,lt,.42,0,0,2.2)}for(let Dt=0;Dt<40;Dt++){let Ct=Math.random()*Di,ft=Math.random()*5;H.at(J+mt(),it+.4,et+mt(),Math.sin(Ct)*ft,7+Math.random()*8,Math.cos(Ct)*ft,.55,.25,.7+Math.random()*.6,Dt%2?vt:lt,.9,Dt%2&&_.b!==4?.35:.05,18,.3)}S(_,9,2)}}function S(_,O,E){let b=_.sal;if(!b)return;let D=b.U.filter(F=>F.hp>0).map(F=>[Math.hypot(F.x-_.x,F.z-_.z)+Math.abs(Math.atan2(Math.sin(Math.atan2(F.x-_.x,F.z-_.z)-_.a),Math.cos(Math.atan2(F.x-_.x,F.z-_.z)-_.a)))*6+Math.random()*3,F]).sort((F,J)=>F[0]-J[0]).slice(0,E+1),Q=0;for(let[,F]of D)ct(F,.3+Math.random()*[.75,.6,.65,.55,.5][_.b]),F.hp<=0&&Q++;D.length&&xt(D[0][1].x,3,D[0][1].z,"\u2212"+(Q*40+60+(Math.random()*90|0)),"k")}function z(_,O){if(_.olu){if(_.dt+=O,_.dt>5&&(_.y=-(_.dt-5)*1.6),_.dt>1.2&&_.dt<3&&Math.random()<O*14){let F=Math.random()*Di,J=Math.random()*5;H.at(_.x+Math.sin(F)*J,1,_.z+Math.cos(F)*J,0,2.5,0,.5,.2,1.6,vi.altin,.9,.9,-.5,.3)}_.dt>22&&(_.olu=0,_.y=0,_.can=1,_.k="dur",Wt(_,"ulu"))}if(!_.K)return;let E=_.K,b=E.sure(_.k),D=_.t/b;_.t+=O;let Q=_.t/b;if(_.k==="sal"&&Ut(_,Q,D,O),_.k==="ulu"&&Q>.12&&D<=.12&&ht("kuk"+_.b,_.x,_.z,_.sal?.95:.7),_.k==="ulu"&&Q>.25&&D<=.25&&(w=Math.max(w,_.sal||Z.d<90&&Math.hypot(Z.x-_.x,Z.z-_.z)<25?.35:0)),!_.olu&&_.k!=="dur"&&Q>=1&&Wt(_,"dur"),_.next-=O,!_.olu&&_.k==="dur"&&_.next<=0&&(_.dav?(Wt(_,_.dav),_.dav=null,_.next=3.4):_.sal?(Wt(_,"sal"),_.next=3.6+Math.random()):(Wt(_,Math.random()<.6?"ulu":"sal"),_.next=9+Math.random()*9)),_.sal&&!_.olu){let F=0,J=0,et=0;for(let it of _.sal.U)it.hp>0&&it.tp!=="arc"&&(F+=it.x,J+=it.z,et++);if(et){let it=Math.atan2(F/et-_.x,J/et-_.z)-_.a;it=Math.atan2(Math.sin(it),Math.cos(it)),_.a+=it*Math.min(1,O*1.4)}}if(_.bl=Math.max(0,_.bl-O/.28),_.fl=Math.max(0,_.fl-O*5),_.t0+=O,_.b===4&&!_.olu&&Math.random()<O*5){let F=Math.random()*Di;H.at(_.x+Math.sin(F)*3.6,-.3,_.z+Math.cos(F)*3.6,0,1.2,0,.7,1.6,.9,vi.su,.5,0,2)}E.bas(),E.ekle(_.x,_.y+(_.sy||0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,null,_.fl*.1),E.son()}let W=(_,O,E,b,D,Q)=>{let F=O-_.x,J=E-_.z,et=Math.hypot(F,J);if(et<.12)return Q!=null&&st(_,Q,D,6),!0;let it=Math.min(et,b*D);return _.x+=F/et*it,_.z+=J/et*it,st(_,Math.atan2(F,J),D,9),et<.3},st=(_,O,E,b)=>{let D=O-_.a;D=Math.atan2(Math.sin(D),Math.cos(D)),_.a+=D*Math.min(1,E*b)};function Y(_,O,E,b){let D=O.x,Q=O.z;if(st(_,Math.atan2(D-_.x,Q-_.z),E,7),_.k==="sal"){let F=_.t/$e.sal,J=_.tp==="arc"?.64:.5;if(F>J&&!_.vr)if(_.vr=1,ht(_.tp==="arc"?"ok":"kilic"+(Math.random()*3|0),_.x,_.z,_.tp==="arc"?.3:.42),_.tp==="arc"){let et=Math.sin(_.a),it=Math.cos(_.a);zt.push({x:_.x+et,y:_.y+1.9,z:_.z+it,h:O,A:b,tx:D+mt(1.4),ty:O.tip==="boss"?2.5+Math.random()*4:1.2,tz:Q+mt(1.4),t:0})}else{Bt(O,O.tip==="boss"?.0043:.015,b);let et=O.tip==="boss"?1.6:1.3;Math.random()<.6&&H.at(_.x+Math.sin(_.a)*et,_.y+1.6,_.z+Math.cos(_.a)*et,mt(2),2,mt(2),.5,.15,.3,vi.kan,.9,.6,6),Math.random()<.12&&xt(D+mt(3),O.tip==="boss"?6:3,Q+mt(3),40+(Math.random()*140|0),"b")}F>=1&&(Wt(_,"haz"),_.next=.15+Math.random()*.9)}else _.k==="vur"?_.t>$e.vur&&Wt(_,"haz"):(Wt(_,"haz"),_.next-=E,_.next<=0&&(Wt(_,"sal"),_.vr=0))}function at(_,O){let E=_.U.filter(b=>b.hp>0);if(_.dr==="git"||_.dr==="don"){_.topla||(_.s+=_.hiz*O);let b=0;for(let D of _.U){if(D.hp<=0)continue;let[Q,F,J]=_.y.at(_.s-D.b),et=Q+Math.cos(J)*D.w,it=F-Math.sin(J)*D.w,lt=Math.hypot(et-D.x,it-D.z);_.topla?(W(D,et,it,7,O,J),lt>1.2&&b++):W(D,et,it,_.hiz*(lt>2.5?1.8:lt>.8?1.25:1.02),O),Wt(D,"kos",Math.random()*.3)}if(_.topla&&(b<2||(_.topla+=O)>5)&&(_.topla=0),_.ser&&(_.ser.material.uniforms.uB.value=_.s),_.s>=_.y.u){if(_.dr==="don"){t.olay&&t.olay("don",_),ri(_);return}if(!_.sahip){_.y=_.y.ters(),_.s=-9;for(let Q of _.U)Q.b;return}let D=_.h;if(_.ser&&(_.ser.visible=!1),D.tip==="boss"||D.tip==="kamp"){if(D.olu||D.sal){ce(_);return}Ie(_)}else{_.dr="topla",_.st=0,_.top=D.tip==="kay"?9:3.5;let Q=0;for(let F of _.U){let J=Q++/_.U.length*Di,et=D.tip==="kay"?7.2:0;F.hx=D.tip==="kay"?D.x+Math.sin(J)*et:F.x,F.hz2=D.tip==="kay"?D.z+Math.cos(J)*et:F.z}}}}else if(_.dr==="savas"){_.st+=O;let b=_.h;for(let D of _.U)D.hp<=0||(D.yr?(Wt(D,"kos",Math.random()*.3),W(D,D.hx,D.hz2,6.4*D.hz,O)&&(D.yr=0)):Y(D,b,O,_));E.length||(b.sal=null,b.tip==="boss"&&(b.can=1),t.olay&&t.olay("yenilgi",_),ri(_))}else if(_.dr==="zafer")_.bek-=O,_.bek<=0&&(_.h.sal=null,t.olay&&t.olay("zafer",_),ce(_));else if(_.dr==="topla"){_.st+=O;for(let b of _.U)W(b,b.hx,b.hz2,4,O,Math.atan2(_.h.x-b.x,_.h.z-b.z))?Wt(b,_.h.tip==="kay"&&b.tp!=="cav"&&b.tp!=="arc"?b.k==="sal"&&b.t<$e.sal?"sal":"haz":"dur"):Wt(b,"yur");if(_.h.tip==="kay")for(let b of _.U)b.k==="haz"&&Math.random()<O*.5&&Wt(b,"sal");_.st>_.top&&(t.olay&&t.olay(_.h.tip==="kay"?"topla":"destek",_),ce(_))}}function pt(_,O){if(_.olu){_.dt+=O;for(let b of _.D)b.hp>0&&ct(b,9);_.dt>25&&(_.olu=0,fi(_))}let E=_.sal;if(E&&!_.olu){let b=Math.ceil(_.can*_.D.length),D=_.D.filter(Q=>Q.hp>0);D.length>b&&ct(D[Math.random()*D.length|0],9);for(let Q of D){if(Q.hp<=0)continue;(!Q.hd||Q.hd.hp<=0)&&(Q.hd=E.U.filter(et=>et.hp>0).sort((et,it)=>Math.hypot(et.x-Q.x,et.z-Q.z)-Math.hypot(it.x-Q.x,it.z-Q.z))[Math.random()*3|0]);let F=Q.hd;if(!F)continue;let J=Math.hypot(F.x-Q.x,F.z-Q.z);if(st(Q,Math.atan2(F.x-Q.x,F.z-Q.z),O,7),Q.tp!=="arc"&&J>2.1&&!F.yr){Wt(Q,"kos"),W(Q,F.x,F.z,4,O);continue}Q.k==="sal"?(Q.t>.6&&!Q.vr&&(Q.vr=1,ht("kilic"+(Math.random()*3|0),Q.x,Q.z,.4),Math.random()<.3&&ct(F,.3+Math.random()*.3),Q.tp==="arc"&&zt.push({x:Q.x,y:Q.y+1.9,z:Q.z,tx:F.x,ty:F.y+1.2,tz:F.z,t:0})),Q.t>$e.sal&&(Wt(Q,"haz"),Q.next=Math.random())):Q.k==="vur"&&Q.t<$e.vur||(Wt(Q,"haz"),Q.next-=O,Q.next<=0&&(Wt(Q,"sal"),Q.vr=0))}}else if(!_.olu)for(let b of _.D)b.hp>0&&Wt(b,"dur",Math.random())}let ot=(_,O,E)=>{_.t+=O*(_.k==="kos"?1.15*_.hz:1),_.t0+=O,_.bl=Math.max(0,_.bl-O/.2),_.fl=Math.max(0,_.fl-O*5);let b=oo(_.x,_.z);if(_.y+=(b-_.y)*Math.min(1,O*12),_.hp<=0&&(_.ob+=O,_.ob>5))return!1;if(Math.abs(_.x-Z.x)+Math.abs(_.z-Z.z)>Z.d*1.25+14)return!0;let D=xe(_.tr,_.tp);return D&&D.ekle(_.x,_.y-(_.hp<=0&&_.ob>3.4?(_.ob-3.4)*.55:0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,[_.c.r,_.c.g,_.c.b],_.fl*.5),!0},Lt=[["k5","n2",2],["k1","n5",0],["k6","n4",2],["k4","n7",1],["k3","n6",1]];for(let[_,O,E]of Lt){let b=xi.find(F=>F.id===_),D=xi.find(F=>F.id===O),Q=Pt(E,al(b.on,D.on),Pd[E],0,{hiz:4.6+Math.random()});Q.s=Math.random()*Q.y.u*.7;for(let F of Q.U){let J=Q.y.at(Q.s-F.b);F.x=J[0],F.z=J[1]}}let Z={x:f.x,z:f.z+6,d:190,a:.5,p:.8,tx:f.x,tz:f.z+6,td:s.clientWidth<s.clientHeight?125:100,ta:.5,tp:.86,iz:null},_t=()=>{Z.td=ui(Z.td,30,190),Z.tx=ui(Z.tx,-114,114),Z.tz=ui(Z.tz,-116,120),Z.tp=ui(Z.tp,.5,1.25)},Rt=0,ee=new Map,Ne=0,Yi=0,yi=0,Mt=(_,O)=>{let E=2*Math.tan(o.fov*Math.PI/360)*Z.d/s.clientHeight,b=-_*E,D=-O*E/Math.sin(Z.p),Q=Math.sin(Z.a),F=Math.cos(Z.a);return[b*F+D*Q,-b*Q+D*F]};s.addEventListener("pointerdown",_=>{if(Rt){try{s.setPointerCapture(_.pointerId)}catch{}ee.set(_.pointerId,[_.clientX,_.clientY]),ee.size===1&&(Ne=0),Yi=yi=0}}),s.addEventListener("pointermove",_=>{let O=ee.get(_.pointerId);if(!O||!Rt)return;let E=[_.clientX,_.clientY];if(ee.size===1){let b=E[0]-O[0],D=E[1]-O[1];if(Ne+=Math.abs(b)+Math.abs(D),Ne<7)return;if(Z.iz=null,_.buttons===2||_.shiftKey)Z.ta-=b*.006,Z.tp+=D*.004;else{let[Q,F]=Mt(b,D);Z.tx+=Q,Z.tz+=F,Z.x+=Q,Z.z+=F,Yi=Q,yi=F}}else{Ne=99;let b=[...ee.entries()].find(([it])=>it!==_.pointerId)[1],D=Math.hypot(O[0]-b[0],O[1]-b[1]),Q=Math.hypot(E[0]-b[0],E[1]-b[1]),F=Math.atan2(O[1]-b[1],O[0]-b[0]),J=Math.atan2(E[1]-b[1],E[0]-b[0]);D>8&&Q>8&&(Z.td*=D/Q);let et=J-F;if(et>3&&(et-=Di),et<-3&&(et+=Di),Z.ta+=et,!Z.iz){let[it,lt]=Mt((E[0]-O[0])/2,(E[1]-O[1])/2);Z.tx+=it,Z.tz+=lt}}ee.set(_.pointerId,E),_t()});let wt=On(0,0,0),bt=(_,O,E)=>(wt.set(_,O,E).project(o),[(wt.x*.5+.5)*s.clientWidth,(-wt.y*.5+.5)*s.clientHeight,wt.z]),Kt=(_,O)=>{let E=null,b=1;for(let D of xi){let Q=D.tip==="boss"?4.5:1.5,F=D.tip==="koy"?12:D.tip==="boss"?7:6,J=bt(D.x,Q,D.z);if(J[2]>1)continue;let et=bt(D.x+Math.cos(Z.a)*F,Q,D.z-Math.sin(Z.a)*F),it=Math.max(26,Math.hypot(et[0]-J[0],et[1]-J[1])),lt=Math.hypot(_-J[0],O-J[1])/it;lt<b&&(b=lt,E=D)}return E},kt=_=>{if(ee.has(_.pointerId)){if(ee.delete(_.pointerId),Rt&&_.type==="pointerup"&&Ne<7&&!ee.size){let O=s.getBoundingClientRect(),E=Kt(_.clientX-O.left,_.clientY-O.top);Fe(E)}ee.size&&(Ne=99)}};s.addEventListener("pointerup",kt),s.addEventListener("pointercancel",kt),s.addEventListener("wheel",_=>{Rt&&(Z.td*=Math.exp(_.deltaY*.0012),_t())},{passive:!0});let Ce=null,Fe=_=>{if(Ce=_,Vt.visible=!!_,_){let O=_.tip==="koy"?17.5:_.tip==="boss"?9:8.6;Vt.position.set(_.x,.25,_.z),Vt.scale.set(O,1,O),Vt.material.uniforms.uC.value.set(_.tip==="boss"||_.tip==="kamp"?"#ff7a5a":"#ffe08a"),Z.iz=null,Z.tx=_.x,Z.tz=_.z+1}t.sec&&t.sec(_)},ti=()=>{let _=s.clientWidth,O=s.clientHeight;!_||!O||(o.aspect=_/O,o.fov=_<O?34:28,o.updateProjectionMatrix())};new ResizeObserver(ti).observe(s),ti();let Ui=ne.night.value,ai=()=>{let _=ne.night.value,O=new Tt("#c9dde6").lerp(new Tt("#142240"),_);a.background.copy(O),a.fog.color.copy(O),ur.fg.value.copy(O),n.WU.fg.value.copy(O),n.WU.w0.value.set("#1f7a9c"),n.WU.w1.value.set("#5cc0c8"),l.color.set("#fff0d2").lerp(new Tt("#7fa4ff"),_),l.intensity=3.1*(1-_)+1.7*_,A.intensity=1.75*(1-_)+1.35*_,A.color.set("#d2e8ff").lerp(new Tt("#5a76c8"),_),A.groundColor.set("#a09a62").lerp(new Tt("#28305a"),_),h.intensity=.45*(1-_)+.05*_},Wi=0,Pi=0,ki=0,da=On(-46,88,62).normalize();function fl(_,O,E){Math.abs(Ui-ne.night.value)>.002&&(ne.night.value+=(Ui-ne.night.value)*Math.min(1,_*2.2),ai()),Vi.uT.value=E,Vi.uN.value=ne.night.value;for(let Ct in Gt)Gt[Ct].bas();for(let Ct of Yt){let ft=Math.hypot(Ct.x-Z.x,Ct.z-Z.z)<Z.d*1.2+25;ft&&de(Ct),ft||Ct.sal||Ct.olu?z(Ct,_):Ct.K&&(Ct.K.mesh.visible=!1)}for(let Ct of Be){pt(Ct,_);for(let ft of Ct.D)ot(ft,_)}for(let Ct of[...We])at(Ct,_),Ct.U=Ct.U.filter(ft=>ot(ft,_));for(let Ct in Gt)Gt[Ct].son();let b=0;for(let Ct=zt.length-1;Ct>=0;Ct--){let ft=zt[Ct],Ot=Math.hypot(ft.tx-ft.x,ft.tz-ft.z),oe=Math.max(.25,Ot/24);if(ft.t+=_/oe,ft.t>=1){zt.splice(Ct,1),ht("okvur",ft.tx,ft.tz,.28),ft.h&&(Bt(ft.h,ft.h.tip==="boss"?.0046:.014,ft.A),H.at(ft.tx,ft.ty,ft.tz,0,1,0,.4,.1,.25,vi.kan,.9,.5));continue}if(b>79)continue;let jt=ft.t,_e=Ot*.16,ei=Bn(ft.y,ft.ty,jt)+_e*4*jt*(1-jt),Ht=ft.ty-ft.y+_e*4*(1-2*jt);Xt.set(-Math.atan2(Ht,Ot),Math.atan2(ft.tx-ft.x,ft.tz-ft.z),0,"YXZ"),Qt.setMatrixAt(b++,Qe.compose(yt.set(Bn(ft.x,ft.tx,jt),ei,Bn(ft.z,ft.tz,jt)),Jt.setFromEuler(Xt),L))}if(Qt.count=b,b&&(Qt.instanceMatrix.needsUpdate=!0),Pi-=_,Pi<0){Pi=.055;for(let Ct of Ft)Math.abs(Ct[0]-Z.x)+Math.abs(Ct[2]-Z.z)<Z.d&&(H.at(Ct[0]+mt(.25),Ct[1],Ct[2]+mt(.25),mt(.3),2+Math.random(),mt(.3),Ct[3]*.75,.2,.6,vi.ates,.8,.85,-.5,.5),Math.random()<.16&&H.at(Ct[0],Ct[1]+1.6,Ct[2],.7,1.7,.2,.7,2.6,2.4,vi.duman,.3,0,-.2,.2))}for(Wi+=_*(yn(Z.x,Z.z)[0]>.5?26:0);Wi>1;){Wi--;let Ct=Z.d*.42;H.at(Z.x+mt(Ct),9+Math.random()*9,Z.z+mt(Ct),1.2+mt(.6),-3.2,.6,.22,.22,4,vi.kar,.95,0,0,0)}H.kare(_);for(let[Ct,ft,Ot,oe]of G)Math.abs(oe.position.x-Z.x)+Math.abs(oe.position.z-Z.z)<Z.d*1.3&&Ct.rotateOnAxis(ft,Ot*_);if((ki-=_)<0){ki=.25;let Ct=0;for(let oe of We)if(oe.dr==="git"||oe.dr==="don"){let jt=oe.U[0];jt&&(Ct=Math.max(Ct,tt(jt.x,jt.z)*(oe.sahip?.6:.35)))}Ei.dongu("d_ordu",Ct);let ft=yn(Z.x,Z.z),Ot=ne.night.value;Ei.dongu("d_ruzgar",ui(.12+ft[0]*.4+ft[1]*.2+(Z.d-90)*.002,.05,.55)),Ei.dongu("d_kus",(1-ft[0])*(1-ft[1]*.7)*(1-Ot)*.3),Ei.dongu("d_gece",(1-ft[0])*Ot*.3)}if(Z.iz){let Ct=Z.iz.U.filter(ft=>ft.hp>0);if(Ct.length){let ft=Ct[0],Ot=Z.iz.dr==="savas"||Z.iz.dr==="zafer"?.55:0;Z.tx=Bn(ft.x,Z.iz.h?.x??ft.x,Ot),Z.tz=Bn(ft.z,Z.iz.h?.z??ft.z,Ot)}}else ee.size||(Z.tx+=Yi,Z.tz+=yi,Yi*=.92,yi*=.92);_t();let D=1-Math.exp(-_*(Z.iz?5:10));for(let Ct of["x","z","d","a","p"])Z[Ct]+=(Z["t"+Ct]-Z[Ct])*D;w=Math.max(0,w-_*2.2);let Q=Math.cos(Z.p)*Z.d,F=w*w*.5,J=Math.max(0,oo(Z.x,Z.z))*.5+1;o.position.set(Z.x+Math.sin(Z.a)*Q+Math.sin(O*.05)*F,J+Math.sin(Z.p)*Z.d+Math.cos(O*.061)*F,Z.z+Math.cos(Z.a)*Q),o.lookAt(Z.x,J,Z.z),o.updateMatrixWorld();let et=ui(Z.d*.62,26,74),it=et*2/u*4,lt=Math.round(Z.x/it)*it,vt=Math.round(Z.z/it)*it,Dt=l.shadow.camera;Math.abs(Dt.right-et)>2&&(Dt.left=-et,Dt.right=et,Dt.top=et,Dt.bottom=-et,Dt.near=10,Dt.far=260,Dt.updateProjectionMatrix()),l.target.position.set(lt,0,vt),l.position.set(lt,0,vt).addScaledVector(da,130),qe.uSD.value.copy(da).transformDirection(o.matrixWorldInverse),Vi.uSD.value.copy(qe.uSD.value),e.render(a,o),t.kare&&t.kare(bt,O,Z)}let Ao=0;return{kare:fl,C:Z,YER:xi,ORD:We,BS:Yt,scr:bt,sec:Fe,gonder:q,boyut:ti,isik:ai,sc:a,cam:o,geriCagir(_){_.dr==="git"&&(_.ser&&(_.ser.visible=!0),ce(_))},odak(_,O=70){let E=xi.find(b=>b.id===_);Z.iz=null,Z.tx=E.x,Z.tz=E.z,Z.td=O,_t()},gece(_){Ui=_},halk(_,O=f.l){if(!(_===f.tr&&O===f.l)){f.tr=_,f.l=O,a.remove(f.G),f.G.traverse(E=>E.geometry&&E.geometry.dispose()),k(Ud(_,f.l),f);for(let E of["inf","arc","cav","eli"])xe(_,E)}},goster(_){if(Rt=_,_||Ei.dongu("d_ordu",0),ee.clear(),Yi=yi=0,_){Ao=ne.snow.value,ne.snow.value=0,e.shadowMap.autoUpdate=!0;for(let O of["inf","arc","cav","eli"])xe(f.tr,O);ai(),ti(),i.alt(this)}else ne.snow.value=Ao,Fe(null),i.alt(null)},secili:()=>Ce}}return Kd(vC);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
