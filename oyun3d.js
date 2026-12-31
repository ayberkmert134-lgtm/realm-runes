var Oyun3D=(()=>{var sh=Object.defineProperty;var Gp=Object.getOwnPropertyDescriptor;var Vp=Object.getOwnPropertyNames;var Hp=Object.prototype.hasOwnProperty;var Wp=(n,t)=>{for(var e in t)sh(n,e,{get:t[e],enumerable:!0})},Xp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vp(t))!Hp.call(n,s)&&s!==e&&sh(n,s,{get:()=>t[s],enumerable:!(i=Gp(t,s))||i.enumerable});return n};var qp=n=>Xp(sh({},"__esModule",{value:!0}),n);var Sv={};Wp(Sv,{Ses:()=>Qn});var Pf=0,Oh=1,If=2;var Pr=1,kf=2,Ma=3,dr=0,pi=1,Ye=2,Ir=0,pr=1,uo=2,zh=3,Bh=4,mr=5;var Ui=100,Lf=101,Df=102,Uf=103,Nf=104,gr=200,Ts=201,Ff=202,Of=203,Gh=204,fo=205,zf=206,Bf=207,Gf=208,Vf=209,Hf=210,Wf=211,Xf=212,qf=213,Yf=214,yc=0,_c=1,Mc=2,fa=3,bc=4,wc=5,Sc=6,Tc=7,Yc=0,Kf=1,jf=2,As=0,Vh=1,Hh=2,Wh=3,Xh=4,qh=5,Yh=6,po=7;var Kh=300,Xs=301,xr=302,mo=303,go=304,xs=1e3,ms=1001,Ac=1002,Ln=1003,Kc=1004;var jh=1005;var yn=1006,Zf=1007;var Bn=1008;var Ei=1009,Zh=1010,$h=1011,ba=1012,jc=1013,os=1014,Ni=1015,mi=1016,Zc=1017,$c=1018,kr=1020,Jh=35902,Qh=35899,tu=1021,eu=1022,ci=1023,vs=1026,Es=1027,wa=1028,Jc=1029,vr=1030,Qc=1031;var tl=1033,xo=33776,vo=33777,yo=33778,_o=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,cl=37488,ll=37489,Mo=37490,hl=37491,ul=37808,fl=37809,dl=37810,pl=37811,ml=37812,gl=37813,xl=37814,vl=37815,yl=37816,_l=37817,Ml=37818,bl=37819,wl=37820,Sl=37821,Tl=36492,Al=36494,El=36495,Cl=36283,Rl=36284,bo=36285,Pl=36286;var Ka=2300,Ec=2301,xc=2302,Rh=2303,Ph=2400,Ih=2401,kh=2402;var $f=3200,Sa=3201;var wo=0,Jf=1,li="",qn="srgb",ja="srgb-linear",Za="linear",dn="srgb";var vc=7680;var Qf=519,td=512,ed=513,nd=514,nu=515,id=516,sd=517,iu=518,su=519,rd=35044,Lr=35048;var ru="300 es",Gi=2e3,da=2001;function Yp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Kp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kp.Float16Array=Float16Array);function jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ad(){let n=$a("canvas");return n.style.display="block",n}var Qu={},pa=null;function au(...n){let t="THREE."+n.shift();pa?pa("log",t,...n):console.log(t,...n)}function od(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=od(n);let t="THREE."+n.shift();if(pa)pa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ie(...n){n=od(n);let t="THREE."+n.shift();if(pa)pa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gs(...n){let t=n.join(" ");t in Qu||(Qu[t]=!0,Le(...n))}function cd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ld={[yc]:yc,[Mc]:Sc,[bc]:bc,[fa]:wc,[_c]:_c,[Sc]:Mc,[Tc]:Tc,[wc]:fa},ys=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,Cc=180/Math.PI;function So(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function qe(n,t,e){return Math.max(t,Math.min(e,n))}function Zp(n,t){return(n%t+t)%t}function ah(n,t,e){return(1-e)*n+e*t}function Il(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ou(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $p(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Jp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ou(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ke=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o}else{c=c*g+f*o,l=l*g+d*o,h=h*g+p*o,u=u*g+x*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-o*d,t[e+2]=l*p+h*d+o*f-c*u,t[e+3]=h*p-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oh.copy(this).projectOnVector(t),this.sub(oh)}reflect(t){return this.sub(oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oh=new Q,tf=new gn,De=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],b=s[2],w=s[5],v=s[8];return r[0]=a*x+o*y+c*b,r[3]=a*m+o*M+c*w,r[6]=a*g+o*_+c*v,r[1]=l*x+h*y+u*b,r[4]=l*m+h*M+u*w,r[7]=l*g+h*_+u*v,r[2]=f*x+d*y+p*b,r[5]=f*m+d*M+p*w,r[8]=f*g+d*_+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ch.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ch.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ch=new De,ef=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let n={enabled:!0,workingColorSpace:ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dn&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dn&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Za:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ja]:{primaries:t,whitePoint:i,transfer:Za,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:i,transfer:dn,toXYZ:ef,fromXYZ:nf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var Ze=Qp();function Gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ua(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $r,Rc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{$r===void 0&&($r=$a("canvas")),$r.width=t.width,$r.height=t.height;let s=$r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=$r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$a("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gs(e[i]/255)*255):e[i]=Gs(e[i]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=So(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var e0=0,hh=new Q,Zn=class n extends ys{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ms,s=ms,r=yn,a=Bn,o=ci,c=Ei,l=n.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=So(),this.name="",this.source=new ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Kh;Zn.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,b=(g+1)/2,w=(h+f)/4,v=(u+x)/4,T=(p+m)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=v/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=T/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends ys{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends Pc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rs=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m)}set(t,e,i,s,r,a,o,c,l,h,u,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Jr.setFromMatrixColumn(t,0).length(),r=1/Jr.setFromMatrixColumn(t,1).length(),a=1/Jr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=p+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f+x*o,e[4]=p*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,x=o*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*c,d=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,i){let s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),rr.crossVectors(i,Ii),rr.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),rr.crossVectors(i,Ii)),rr.normalize(),Xo.crossVectors(Ii,rr),s[0]=rr.x,s[4]=Xo.x,s[8]=Ii.x,s[1]=rr.y,s[5]=Xo.y,s[9]=Ii.y,s[2]=rr.z,s[6]=Xo.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],b=i[15],w=s[0],v=s[4],T=s[8],I=s[12],P=s[1],O=s[5],B=s[9],z=s[13],W=s[2],j=s[6],pt=s[10],N=s[14],it=s[3],nt=s[7],yt=s[11],Ut=s[15];return r[0]=a*w+o*P+c*W+l*it,r[4]=a*v+o*O+c*j+l*nt,r[8]=a*T+o*B+c*pt+l*yt,r[12]=a*I+o*z+c*N+l*Ut,r[1]=h*w+u*P+f*W+d*it,r[5]=h*v+u*O+f*j+d*nt,r[9]=h*T+u*B+f*pt+d*yt,r[13]=h*I+u*z+f*N+d*Ut,r[2]=p*w+x*P+m*W+g*it,r[6]=p*v+x*O+m*j+g*nt,r[10]=p*T+x*B+m*pt+g*yt,r[14]=p*I+x*z+m*N+g*Ut,r[3]=y*w+M*P+_*W+b*it,r[7]=y*v+M*O+_*j+b*nt,r[11]=y*T+M*B+_*pt+b*yt,r[15]=y*I+M*z+_*N+b*Ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=c*d-l*f,M=o*d-l*u,_=o*f-c*u,b=a*d-l*h,w=a*f-c*h,v=a*u-o*h;return e*(x*y-m*M+g*_)-i*(p*y-m*b+g*w)+s*(p*M-x*b+g*v)-r*(p*_-x*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,M=e*c-s*a,_=e*l-r*a,b=i*c-s*o,w=i*l-r*o,v=s*l-r*c,T=h*x-u*p,I=h*m-f*p,P=h*g-d*p,O=u*m-f*x,B=u*g-d*x,z=f*g-d*m,W=y*z-M*B+_*O+b*P-w*I+v*T;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/W;return t[0]=(o*z-c*B+l*O)*j,t[1]=(s*B-i*z-r*O)*j,t[2]=(x*v-m*w+g*b)*j,t[3]=(f*w-u*v-d*b)*j,t[4]=(c*P-a*z-l*I)*j,t[5]=(e*z-s*P+r*I)*j,t[6]=(m*_-p*v-g*M)*j,t[7]=(h*v-f*_+d*M)*j,t[8]=(a*B-o*P+l*T)*j,t[9]=(i*P-e*B-r*T)*j,t[10]=(p*w-x*_+g*y)*j,t[11]=(u*_-h*w-d*y)*j,t[12]=(o*I-a*O-c*T)*j,t[13]=(e*O-i*I+s*T)*j,t[14]=(x*M-p*b-m*y)*j,t[15]=(h*b-u*M+f*y)*j,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,p=r*u,x=a*h,m=a*u,g=o*u,y=c*l,M=c*h,_=c*u,b=i.x,w=i.y,v=i.z;return s[0]=(1-(x+g))*b,s[1]=(d+_)*b,s[2]=(p-M)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(f+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Jr.set(s[0],s[1],s[2]).length(),o=Jr.set(s[4],s[5],s[6]).length(),c=Jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ts.copy(this);let l=1/a,h=1/o,u=1/c;return ts.elements[0]*=l,ts.elements[1]*=l,ts.elements[2]*=l,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=u,ts.elements[9]*=u,ts.elements[10]*=u,e.setFromRotationMatrix(ts),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Gi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===Gi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===da)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Gi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===Gi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===da)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Jr=new Q,ts=new Ne,n0=new Q(0,0,0),i0=new Q(1,1,1),rr=new Q,Xo=new Q,Ii=new Q,sf=new Ne,rf=new gn,Li=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rf.setFromEuler(this),this.setFromQuaternion(rf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,af=new Q,Qr=new gn,Us=new Ne,qo=new Q,Va=new Q,r0=new Q,a0=new gn,of=new Q(1,0,0),cf=new Q(0,1,0),lf=new Q(0,0,1),hf={type:"added"},o0={type:"removed"},ta={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,oi=class n extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new Q,e=new Li,i=new gn,s=new Q(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new De}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(t,e){return Qr.setFromAxisAngle(t,e),this.quaternion.premultiply(Qr),this}rotateX(t){return this.rotateOnAxis(of,t)}rotateY(t){return this.rotateOnAxis(cf,t)}rotateZ(t){return this.rotateOnAxis(lf,t)}translateOnAxis(t,e){return af.copy(t).applyQuaternion(this.quaternion),this.position.add(af.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(of,t)}translateY(t){return this.translateOnAxis(cf,t)}translateZ(t){return this.translateOnAxis(lf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(Va,qo,this.up):Us.lookAt(qo,Va,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(Us),this.quaternion.premultiply(Qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hf),ta.child=t,this.dispatchEvent(ta),ta.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hf),ta.child=t,this.dispatchEvent(ta),ta.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Va,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};oi.DEFAULT_UP=new Q(0,1,0);var zn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},c0={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ze.workingColorSpace){if(t=Zp(t,1),e=qe(e,0,1),i=qe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ph(a,r,t+1/3),this.g=ph(a,r,t),this.b=ph(a,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let i=hd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=ua(t.r),this.g=ua(t.g),this.b=ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return Ze.workingToColorSpace(yi.copy(this),t),Math.round(qe(yi.r*255,0,255))*65536+Math.round(qe(yi.g*255,0,255))*256+Math.round(qe(yi.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(yi.copy(this),e);let i=yi.r,s=yi.g,r=yi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(yi.copy(this),e),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=qn){Ze.workingToColorSpace(yi.copy(this),t);let e=yi.r,i=yi.g,s=yi.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(wr),es.s===0&&(es.h=wr.h),wr.s===0&&(wr.h=es.h);let i=ah(es.h,wr.h,e),s=ah(es.s,wr.s,e),r=ah(es.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Kt;Kt.NAMES=hd;var _s=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Si=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ns=new Q,Ns=new Q,mh=new Q,Fs=new Q,ea=new Q,na=new Q,uf=new Q,gh=new Q,xh=new Q,vh=new Q,yh=new an,_h=new an,Mh=new an,Ja=class n{constructor(t=new Q,e=new Q,i=new Q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ns.subVectors(t,e),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ns.subVectors(s,e),Ns.subVectors(i,e),mh.subVectors(t,e);let a=ns.dot(ns),o=ns.dot(Ns),c=ns.dot(mh),l=Ns.dot(Ns),h=Ns.dot(mh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,p=(a*h-o*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Fs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fs.x),c.addScaledVector(a,Fs.y),c.addScaledVector(o,Fs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return yh.setScalar(0),_h.setScalar(0),Mh.setScalar(0),yh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,i),Mh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yh,r.x),a.addScaledVector(_h,r.y),a.addScaledVector(Mh,r.z),a}static isFrontFacing(t,e,i,s){return ns.subVectors(i,e),Ns.subVectors(t,e),ns.cross(Ns).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ns.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ea.subVectors(s,i),na.subVectors(r,i),gh.subVectors(t,i);let c=ea.dot(gh),l=na.dot(gh);if(c<=0&&l<=0)return e.copy(i);xh.subVectors(t,s);let h=ea.dot(xh),u=na.dot(xh);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(ea,a);vh.subVectors(t,r);let d=ea.dot(vh),p=na.dot(vh);if(p>=0&&d<=p)return e.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(na,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return uf.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(uf,o);let g=1/(m+x+f);return a=x*g,o=f*g,e.copy(i).addScaledVector(ea,a).addScaledVector(na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vi=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,is):is.fromBufferAttribute(r,a),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ha),Ko.subVectors(this.max,Ha),ia.subVectors(t.a,Ha),sa.subVectors(t.b,Ha),ra.subVectors(t.c,Ha),!bh(l0,ia,sa,ra,Ko)))return!1;ar.subVectors(sa,ia),or.subVectors(ra,sa),Sr.subVectors(ia,ra);let e=[0,-ar.z,ar.y,0,-or.z,or.y,0,-Sr.z,Sr.y,ar.z,0,-ar.x,or.z,0,-or.x,Sr.z,0,-Sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-Sr.y,Sr.x,0];return bh(e,ia,sa,ra,Ko)?(jo.crossVectors(ar,or),e=[jo.x,jo.y,jo.z],bh(e,ia,sa,ra,Ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Os=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],is=new Q,Yo=new Vi,ia=new Q,sa=new Q,ra=new Q,ar=new Q,or=new Q,Sr=new Q,Ha=new Q,Ko=new Q,jo=new Q,Tr=new Q,l0=[1,0,0,0,1,0,0,0,1];function bh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Tr.fromArray(n,r);let o=s.x*Math.abs(Tr.x)+s.y*Math.abs(Tr.y)+s.z*Math.abs(Tr.z),c=t.dot(Tr),l=e.dot(Tr),h=i.dot(Tr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Xn=new Q,Zo=new ke,h0=0,vn=class extends ys{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?ou(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix3(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyMatrix4(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.applyNormalMatrix(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xn.fromBufferAttribute(this,e),Xn.transformDirection(t),this.setXYZ(e,Xn.x,Xn.y,Xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$p(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jp(t,this.array)}};var Qa=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var to=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var nn=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},u0=new Vi,Wa=new Q,wh=new Q,Ms=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):u0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wa.subVectors(t,this.center);let e=Wa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wa.copy(t.center).add(wh)),this.expandByPoint(Wa.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},f0=0,Bi=new Ne,Sh=new oi,aa=new Q,ki=new Vi,Xa=new Vi,ds=new Q,$o=new Q,Jo=new Q,Wn=class n extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?to:Qa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new De().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bi.makeRotationFromQuaternion(t),this.applyMatrix4(Bi),this}rotateX(t){return Bi.makeRotationX(t),this.applyMatrix4(Bi),this}rotateY(t){return Bi.makeRotationY(t),this.applyMatrix4(Bi),this}rotateZ(t){return Bi.makeRotationZ(t),this.applyMatrix4(Bi),this}translate(t,e,i){return Bi.makeTranslation(t,e,i),this.applyMatrix4(Bi),this}scale(t,e,i){return Bi.makeScale(t,e,i),this.applyMatrix4(Bi),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ki.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,ki.min),Jo.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Jo)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xa.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(ki.min,Xa.min),Jo.addVectors(ki.max,Xa.max),ki.expandByPoint($o),ki.expandByPoint(Jo)):(ki.expandByPoint(Xa.min),ki.expandByPoint(Xa.max))}ki.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ds.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ds));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ds.fromBufferAttribute(o,l),c&&(aa.fromBufferAttribute(t,l),ds.add(aa)),s=Math.max(s,i.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new Q,c[I]=new Q;let h=new Q,u=new Q,f=new Q,d=new ke,p=new ke,x=new ke,m=new Q,g=new Q;function y(I,P,O){l[I]=l[P]=l[O]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,P),f.fromBufferAttribute(i,O),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,O),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(B),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(B),o[I].add(m),o[P].add(m),o[O].add(m),c[I].add(g),c[P].add(g),c[O].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,P=M.length;I<P;++I){let O=M[I],B=O.start,z=O.count;for(let W=B,j=Math.min(t.count,B+z);W<j;W+=3)y(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let _=new Q,b=new Q,w=new Q,v=new Q;function T(I){w.fromBufferAttribute(s,I),v.copy(w);let P=o[I];_.copy(P),_.sub(w.multiplyScalar(w.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),b.crossVectors(v,P);let B=b.dot(c[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,B)}for(let I=0,P=i.count;I<P;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,c=new Q,l=new Q,h=new Q,u=new Q;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ds.fromBufferAttribute(t,e),ds.normalize(),t.setXYZ(e,ds.x,ds.y,ds.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new vn(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Th=new Q,d0=new Q,p0=new De,ss=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Th.subVectors(i,e).cross(d0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||p0.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m0=0,Vs=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=So(),this.name="",this.type="Material",this.blending=pr,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=fo,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vc,this.stencilZFail=vc,this.stencilZPass=vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ss().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var zs=new Q,Ah=new Q,Qo=new Q,tc=new Q,eo=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zs.copy(this.origin).addScaledVector(this.direction,e),zs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ah.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),tc.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=tc.dot(this.direction),c=-tc.dot(Qo),l=tc.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*c-o,f=a*o-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ah).addScaledVector(Qo,f),d}intersectSphere(t,e){if(t.radius<0)return null;zs.subVectors(t.center,this.origin);let i=zs.dot(this.direction),s=zs.dot(zs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,_=Math.abs(c),b=Math.abs(l),w=Math.abs(h),v,T,I,P,O,B,z,W,j,pt,N,it;if(_>=b&&_>=w?(I=c,B=u,j=p,it=g,c>=0?(v=l,T=h,P=f,O=d,z=x,W=m,pt=y,N=M):(v=h,T=l,P=d,O=f,z=m,W=x,pt=M,N=y)):b>=w?(I=l,B=f,j=x,it=y,l>=0?(v=h,T=c,P=d,O=u,z=m,W=p,pt=M,N=g):(v=c,T=h,P=u,O=d,z=p,W=m,pt=g,N=M)):(I=h,B=d,j=m,it=M,h>=0?(v=c,T=l,P=u,O=f,z=p,W=x,pt=g,N=y):(v=l,T=c,P=f,O=u,z=x,W=p,pt=y,N=g)),I===0)return null;let nt=v/I,yt=T/I,Ut=1/I,st=P-nt*B,Lt=O-yt*B,U=z-nt*j,ht=W-yt*j,ct=pt-nt*it,Pt=N-yt*it,D=ct*ht-Pt*U,S=st*Pt-Lt*ct,k=U*Lt-ht*st;if(s){if(D<0||S<0||k<0)return null}else if((D<0||S<0||k<0)&&(D>0||S>0||k>0))return null;let H=D+S+k;if(H===0)return null;let V=Ut*(D*B+S*j+k*it);return(H>0?V<0:V>0)?null:this.at(V/H,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},va=class extends Vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ff=new Ne,Ar=new eo,ec=new Ms,df=new Q,nc=new Q,ic=new Q,sc=new Q,pf=new Q,mf=new Q,gf=new Q,rc=new ke,ac=new ke,oc=new ke,Eh=new an,cc=new an,xf=new Q,lc=new Q,Ae=class extends oi{constructor(t=new Wn,e=new va){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){cc.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(Eh.fromBufferAttribute(a[l],e),o?cc.addScaledVector(Eh,u):cc.addScaledVector(Eh.sub(i),u))}i.add(cc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(ec.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(ec,df)===null||Ar.origin.distanceToSquared(df)>(t.far-t.near)**2))&&(ff.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(ff),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=o.getX(_),v=o.getX(_+1),T=o.getX(_+2);s=hc(this,g,t,i,l,h,u,w,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=hc(this,a,t,i,l,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=_,v=_+1,T=_+2;s=hc(this,g,t,i,l,h,u,w,v,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,M=m+1,_=m+2;s=hc(this,a,t,i,l,h,u,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function g0(n,t,e,i,s,r,a,o){let c;if(t.side===pi?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===dr,o),c===null)return null;lc.copy(o),lc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(lc);return l<e.near||l>e.far?null:{distance:l,point:lc.clone(),object:n}}function hc(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,nc),n.getVertexAttribute("position",c,ic),n.getVertexAttribute("position",l,sc);let h=g0(n,t,e,i,nc,ic,sc,xf);if(h){let u=new Q;Ja.getBarycoord(xf,nc,ic,sc,u),s&&(n.getVertexAttribute("uv",o,rc),n.getVertexAttribute("uv",c,ac),n.getVertexAttribute("uv",l,oc),h.uv=new ke().addScaledVector(rc,u.x).addScaledVector(ac,u.y).addScaledVector(oc,u.z)),r&&(n.getVertexAttribute("uv1",o,rc),n.getVertexAttribute("uv1",c,ac),n.getVertexAttribute("uv1",l,oc),h.uv1=new ke().addScaledVector(rc,u.x).addScaledVector(ac,u.y).addScaledVector(oc,u.z)),a&&(n.getVertexAttribute("normal",o,pf),n.getVertexAttribute("normal",c,mf),n.getVertexAttribute("normal",l,gf),h.normal=new Q().addScaledVector(pf,u.x).addScaledVector(mf,u.y).addScaledVector(gf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new Q,materialIndex:0};Ja.getNormal(nc,ic,sc,f.normal),h.face=f,h.barycoord=u}return h}var as=class extends Zn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Ln,h=Ln,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},oa=new Ne,vf=new Ne,uc=[],yf=new Vi,x0=new Ne,qa=new Ae,Ya=new Ms,Dn=class extends Ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,x0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oa),yf.copy(t.boundingBox).applyMatrix4(oa),this.boundingBox.union(yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,oa),Ya.copy(t.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Ya)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qa.geometry=this.geometry,qa.material=this.material,qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ya.copy(this.boundingSphere),Ya.applyMatrix4(i),t.ray.intersectsSphere(Ya)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oa),vf.multiplyMatrices(i,oa),qa.matrixWorld=vf,qa.raycast(t,uc);for(let a=0,o=uc.length;a<o;a++){let c=uc[a];c.instanceId=r,c.object=this,e.push(c)}uc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(s*this.count),s,this.count,wa,Ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Er=new Ms,v0=new ke(.5,.5),fc=new Q,bs=class{constructor(t=new ss,e=new ss,i=new ss,s=new ss,r=new ss,a=new ss){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-a,d-h,g-p,b-y).normalize(),s[1].setComponents(l+a,d+h,g+p,b+y).normalize(),s[2].setComponents(l+o,d+u,g+x,b+M).normalize(),s[3].setComponents(l-o,d-u,g-x,b-M).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,g-m,b-_).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-_).normalize(),e===Gi)s[5].setComponents(l+c,d+f,g+m,b+_).normalize();else if(e===da)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){Er.center.set(0,0,0);let e=v0.distanceTo(t.center);return Er.radius=.7071067811865476+e,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(fc.x=s.normal.x>0?t.max.x:t.min.x,fc.y=s.normal.y>0?t.max.y:t.min.y,fc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_f=new Ne,kc=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bs),i[s].setFromProjectionMatrix(_f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var no=class extends Zn{constructor(t=[],e=Xs,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hi=class extends Zn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hs=class extends Zn{constructor(t,e,i=os,s,r,a,o=Ln,c=Ln,l,h=vs,u=1){if(h!==vs&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},io=class extends Hs{constructor(t,e=os,i=Xs,s,r,a=Ln,o=Ln,c,l=vs){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},so=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ws=class n extends Wn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(l,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function p(x,m,g,y,M,_,b,w,v,T,I){let P=_/v,O=b/T,B=_/2,z=b/2,W=w/2,j=v+1,pt=T+1,N=0,it=0,nt=new Q;for(let yt=0;yt<pt;yt++){let Ut=yt*O-z;for(let st=0;st<j;st++){let Lt=st*P-B;nt[x]=Lt*y,nt[m]=Ut*M,nt[g]=W,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[m]=0,nt[g]=w>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(st/v),u.push(1-yt/T),N+=1}}for(let yt=0;yt<T;yt++)for(let Ut=0;Ut<v;Ut++){let st=f+Ut+j*yt,Lt=f+Ut+j*(yt+1),U=f+(Ut+1)+j*(yt+1),ht=f+(Ut+1)+j*yt;c.push(st,Lt,ht),c.push(Lt,U,ht),it+=6}o.addGroup(d,it,I),d+=it,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ro=class n extends Wn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new nn(u,3)),this.setAttribute("normal",new nn(f,3)),this.setAttribute("uv",new nn(d,2));function y(){let _=new Q,b=new Q,w=0,v=(e-t)/i;for(let T=0;T<=r;T++){let I=[],P=T/r,O=P*(e-t)+t;for(let B=0;B<=s;B++){let z=B/s,W=z*c+o,j=Math.sin(W),pt=Math.cos(W);b.x=O*j,b.y=-P*i+m,b.z=O*pt,u.push(b.x,b.y,b.z),_.set(j,v,pt).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-P),I.push(p++)}x.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let P=x[I][T],O=x[I+1][T],B=x[I+1][T+1],z=x[I][T+1];(t>0||I!==0)&&(h.push(P,O,z),w+=3),(e>0||I!==r-1)&&(h.push(O,B,z),w+=3)}l.addGroup(g,w,0),g+=w}function M(_){let b=p,w=new ke,v=new Q,T=0,I=_===!0?t:e,P=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let O=p;for(let B=0;B<=s;B++){let W=B/s*c+o,j=Math.cos(W),pt=Math.sin(W);v.x=I*pt,v.y=m*P,v.z=I*j,u.push(v.x,v.y,v.z),f.push(0,P,0),w.x=j*.5+.5,w.y=pt*.5*P+.5,d.push(w.x,w.y),p++}for(let B=0;B<s;B++){let z=b+B,W=O+B;_===!0?h.push(W,W+1,z):h.push(W+1,W,z),T+=3}l.addGroup(g,T,_===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Lc=class n extends Wn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(r.slice(),3)),this.setAttribute("uv",new nn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new Q,_=new Q,b=new Q;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],_),d(e[w+2],b),c(M,_,b,y)}function c(y,M,_,b){let w=b+1,v=[];for(let T=0;T<=w;T++){v[T]=[];let I=y.clone().lerp(_,T/w),P=M.clone().lerp(_,T/w),O=w-T;for(let B=0;B<=O;B++)B===0&&T===w?v[T][B]=I:v[T][B]=I.clone().lerp(P,B/O)}for(let T=0;T<w;T++)for(let I=0;I<2*(w-T)-1;I++){let P=Math.floor(I/2);I%2===0?(f(v[T][P+1]),f(v[T+1][P]),f(v[T][P])):(f(v[T][P+1]),f(v[T+1][P+1]),f(v[T+1][P]))}}function l(y){let M=new Q;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new Q;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,b=g(y)/Math.PI+.5;a.push(_,1-b)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],b=a[y+4],w=Math.max(M,_,b),v=Math.min(M,_,b);w>.9&&v<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),b<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new Q,M=new Q,_=new Q,b=new Q,w=new ke,v=new ke,T=new ke;for(let I=0,P=0;I<r.length;I+=9,P+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),w.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),T.set(a[P+4],a[P+5]),b.copy(y).add(M).add(_).divideScalar(3);let O=m(b);x(w,P+0,y,O),x(v,P+2,M,O),x(T,P+4,_,O)}}function x(y,M,_,b){b<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Cr=class n extends Lc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var An=class n extends Wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*f-a;for(let M=0;M<l;M++){let _=M*u-r;p.push(_,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let M=y+l*g,_=y+l*(g+1),b=y+1+l*(g+1),w=y+1+l*g;d.push(M,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mf(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Mi(n){let t={};for(let e=0;e<n.length;e++){let i=Dr(n[e]);for(let s in i)t[s]=i[s]}return t}function Mf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function y0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var ud={clone:Dr,merge:Mi},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=y0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new De().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Dc=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lr=class extends Vs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var on=class extends Vs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Yc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ws=class extends Vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Uc=class extends Vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ca(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Nc=class extends hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-i;break;case kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,c=2*i-e;break;case kh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+y*a[l+b]+M*a[c+b]+_*a[u+b];return r}},Fc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},Oc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},zc=class extends hr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*f+p*2,y=u[g],M=u[g+1],_=t*f+p*2,b=h[_],w=h[_+1],v=w0(i,e,y,b,s);r[p]=fd(v,x,M,w,m)}return r}};function fd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function b0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function w0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=fd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=b0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Di=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),dc(t.settings)&&(i.settings={inTangents:ca(t.settings.inTangents,Array),outTangents:ca(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ka:e=this.InterpolantFactoryMethodDiscrete;break;case Ec:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ka;case this.InterpolantFactoryMethodLinear:return Ec;case this.InterpolantFactoryMethodSmooth:return xc;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;dc(this.settings)&&(bf(this.settings.inTangents,t),bf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;dc(this.settings)&&(wf(this.settings.inTangents,t),wf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ie("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ie("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&jp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ie("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function wf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Ec;var ur=class extends Di{constructor(t,e,i){super(t,e,i)}};ur.prototype.ValueTypeName="bool";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=Ka;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="color";var Gc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)gn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ao=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends Di{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Ka;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends Di{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new Wc,Xc=class{constructor(t){this.manager=t!==void 0?t:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=class extends oi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wi=class extends ya{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new Ne,Sf=new Q,Tf=new Q,oo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sf),Tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===da||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},pc=new Q,mc=new gn,ps=new Q,co=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pc,mc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(pc,mc,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cr=new Q,Af=new ke,Ef=new ke,kn=class extends co{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,Af,Ef),e.subVectors(Ef,Af)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lh=class extends oo{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends ya{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Rr=class extends co{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dh=class extends oo{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_i=class extends ya{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new Dh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var di=class extends Wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var la=-90,ha=1,_a=class extends oi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(la,ha,t,e);s.layers=this.layers,this.add(s);let r=new kn(la,ha,t,e);r.layers=this.layers,this.add(r);let a=new kn(la,ha,t,e);a.layers=this.layers,this.add(a);let o=new kn(la,ha,t,e);o.layers=this.layers,this.add(o);let c=new kn(la,ha,t,e);c.layers=this.layers,this.add(c);let l=new kn(la,ha,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qc=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lu="\\[\\]\\.:\\/",S0=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",T0="[^"+lu.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",hu),E0=/(WCOD+)?/.source.replace("WCOD",T0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),P0=new RegExp("^"+A0+E0+C0+R0+"$"),I0=["material","materials","bones","map"],gc=["__proto__","constructor","prototype"],Uh=class{constructor(t,e,i){let s=i||Tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(gc.includes(i)||gc.includes(e.objectIndex)||gc.includes(s)||gc.includes(r)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tn.Composite=Uh;Tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tn.prototype.GetterByBindingType=[Tn.prototype._getValue_direct,Tn.prototype._getValue_array,Tn.prototype._getValue_arrayElement,Tn.prototype._getValue_toArray];Tn.prototype.SetterByBindingTypeAndVersioning=[[Tn.prototype._setValue_direct,Tn.prototype._setValue_direct_setNeedsUpdate,Tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_array,Tn.prototype._setValue_array_setNeedsUpdate,Tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_arrayElement,Tn.prototype._setValue_arrayElement_setNeedsUpdate,Tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tn.prototype._setValue_fromArray,Tn.prototype._setValue_fromArray_setNeedsUpdate,Tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);var Cf=new Ne,lo=class{constructor(t,e,i=0,s=1/0){this.ray=new eo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cf),this}intersectObject(t,e=!0,i=[]){return Nh(t,this,i,e),i.sort(Rf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Nh(t[s],this,i,e);return i.sort(Rf),i}};function Rf(n,t){return n.distance-t.distance}function Nh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Nh(r[a],t,e,!0)}}var Fh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var Bs=k0();function k0(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function L0(n){Math.abs(n)>65504&&Le("DataUtils.toHalfFloat(): Value out of range."),n=qe(n,-65504,65504),Bs.floatView[0]=n;let t=Bs.uint32View[0],e=t>>23&511;return Bs.baseTable[e]+((t&8388607)>>Bs.shiftTable[e])}function D0(n){let t=n>>10;return Bs.uint32View[0]=Bs.mantissaTable[Bs.offsetTable[t]+(n&1023)]+Bs.exponentTable[t],Bs.floatView[0]}var ho=class{static toHalfFloat(t){return L0(t)}static fromHalfFloat(t){return D0(t)}};function uu(n,t,e,i){let s=U0(i);switch(e){case tu:return n*t;case wa:return n*t/s.components*s.byteLength;case Jc:return n*t/s.components*s.byteLength;case vr:return n*t*2/s.components*s.byteLength;case Qc:return n*t*2/s.components*s.byteLength;case eu:return n*t*3/s.components*s.byteLength;case ci:return n*t*4/s.components*s.byteLength;case tl:return n*t*4/s.components*s.byteLength;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yo:case _o:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case rl:case al:case cl:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ol:case Mo:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Tl:case Al:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cl:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bo:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U0(n){switch(n){case Ei:case Zh:return{byteLength:1,components:1};case ba:case $h:case mi:return{byteLength:2,components:1};case Zc:case $c:return{byteLength:2,components:4};case os:case jc:case Ni:return{byteLength:4,components:1};case Jh:case Qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ud(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function F0(n){let t=new WeakMap;function e(c,l){let h=c.array,u=c.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=t.get(c);(!u||u.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z0=`#ifdef USE_ALPHAHASH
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
#endif`,B0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W0=`#ifdef USE_AOMAP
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
#endif`,X0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,Y0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,om=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,um=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",pm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ANISOTROPY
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Um=`uniform sampler2D dfgLUT;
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
}`,Nm=`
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ym=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S1=`#ifdef USE_SKINNING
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
#endif`,T1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform float backgroundBlurriness;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,X1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,J1=`uniform vec3 diffuse;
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
}`,Q1=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,fg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:O0,alphahash_pars_fragment:z0,alphamap_fragment:B0,alphamap_pars_fragment:G0,alphatest_fragment:V0,alphatest_pars_fragment:H0,aomap_fragment:W0,aomap_pars_fragment:X0,batching_pars_vertex:q0,batching_vertex:Y0,begin_vertex:K0,beginnormal_vertex:j0,bsdfs:Z0,iridescence_fragment:$0,bumpmap_pars_fragment:J0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:em,clipping_planes_vertex:nm,color_fragment:im,color_pars_fragment:sm,color_pars_vertex:rm,color_vertex:am,common:om,defaultnormal_vertex:cm,displacementmap_pars_vertex:lm,displacementmap_vertex:hm,emissivemap_fragment:um,emissivemap_pars_fragment:fm,colorspace_fragment:dm,colorspace_pars_fragment:pm,envmap_fragment:mm,envmap_common_pars_fragment:gm,envmap_pars_fragment:xm,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Rm,envmap_vertex:ym,fog_vertex:_m,fog_pars_vertex:Mm,fog_fragment:bm,fog_pars_fragment:wm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Em,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Im,lights_phong_fragment:km,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Um,lights_fragment_begin:Nm,lights_fragment_maps:Fm,lights_fragment_end:Om,lightprobes_pars_fragment:zm,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:Gm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Hm,map_fragment:Wm,map_pars_fragment:Xm,map_particle_fragment:qm,map_particle_pars_fragment:Ym,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Zm,morphcolor_vertex:$m,morphnormal_vertex:Jm,morphtarget_pars_vertex:Qm,morphtarget_vertex:t1,normal_fragment_begin:e1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:h1,opaque_fragment:u1,packing:f1,premultiplied_alpha_fragment:d1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:y1,shadowmap_pars_vertex:_1,shadowmap_vertex:M1,shadowmask_pars_fragment:b1,skinbase_vertex:w1,skinning_pars_vertex:S1,skinning_vertex:T1,skinnormal_vertex:A1,specularmap_fragment:E1,specularmap_pars_fragment:C1,tonemapping_fragment:R1,tonemapping_pars_fragment:P1,transmission_fragment:I1,transmission_pars_fragment:k1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:U1,worldpos_vertex:N1,background_vert:F1,background_frag:O1,backgroundCube_vert:z1,backgroundCube_frag:B1,cube_vert:G1,cube_frag:V1,depth_vert:H1,depth_frag:W1,distance_vert:X1,distance_frag:q1,equirect_vert:Y1,equirect_frag:K1,linedashed_vert:j1,linedashed_frag:Z1,meshbasic_vert:$1,meshbasic_frag:J1,meshlambert_vert:Q1,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:fg,shadow_vert:dg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},Eo=class extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new no(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:Ir});r.uniforms.tEquirect.value=e;let a=new Ae(s,r),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=yn),new _a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _a(1,10,null),this._boxMesh=new Ae(new ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Xs||t.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(n,t,e){return new Eo(n,{minFilter:Bn,generateMipmaps:t,type:mi,colorSpace:ja,depthBuffer:e})}function Ea(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:Ve.cube_vert,fragmentShader:e,side:pi,blending:Ir,depthTest:!1,depthWrite:!1})}function pd(n){return Ea(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function md(n){return Ea(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xg=256,gd=256,vg=512,pu=class{constructor(t){this._cubeMapGenerator=new Dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Il(6/r),16),xg),o=Math.min(2*a,gd),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ul(a,!1,!1),i.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=yg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xs||t.mapping===xr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Il(s),gd),vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function yg(){return Ea("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pe={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},Rs={basic:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Mi([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Mi([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Mi([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Mi([pe.points,pe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Mi([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Mi([pe.common,pe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Mi([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Mi([pe.sprite,pe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distance:{uniforms:Mi([pe.common,pe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distance_vert,fragmentShader:Ve.distance_frag},shadow:{uniforms:Mi([pe.lights,pe.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};Rs.physical={uniforms:Mi([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var kl={r:0,b:0,g:0},_g=new Ne,Nd=new De;Nd.set(-1,0,0,0,1,0,0,0,1);function Mg(n,t,e,i,s,r){let a=new Kt(0),o=s===!0?0:1,c,l,h=null,u=0,f=null,d=new WeakMap,p=null;function x(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=w.mapping;(v===Xs||v===xr||v===mo||v===go)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let T=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==T){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new pu(n)),v.renderTarget=p.fromTexture(w,T,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(b){let w=!1,v=x(b);v===null?M(a,o):v&&v.isColor&&(M(v,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,w){let v=x(w);v&&v.isCubeTexture?(l===void 0&&(l=new Ae(new ws(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Dr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nd),l.material.toneMapped=Ze.getTransfer(v.colorSpace)!==dn,(h!==v||u!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ae(new An(2,2),new Yn({name:"BackgroundMaterial",uniforms:Dr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(v.colorSpace)!==dn,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function M(b,w){b.getRGB(kl,cu(n)),e.buffers.color.setClear(kl.r,kl.g,kl.b,w,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:g,addToRenderList:y,dispose:_}}function bg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(O,B,z,W,j){let pt=!1,N=u(O,W,z,B);r!==N&&(r=N,l(r.object)),pt=d(O,W,z,j),pt&&p(O,W,z,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(pt||a)&&(a=!1,_(O,B,z,W),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return n.createVertexArray()}function l(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function u(O,B,z,W){let j=W.wireframe===!0,pt=i[B.id];pt===void 0&&(pt={},i[B.id]=pt);let N=O.isInstancedMesh===!0?O.id:0,it=pt[N];it===void 0&&(it={},pt[N]=it);let nt=it[z.id];nt===void 0&&(nt={},it[z.id]=nt);let yt=nt[j];return yt===void 0&&(yt=f(c()),nt[j]=yt),yt}function f(O){let B=[],z=[],W=[];for(let j=0;j<e;j++)B[j]=0,z[j]=0,W[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:W,object:O,attributes:{},index:null}}function d(O,B,z,W){let j=r.attributes,pt=B.attributes,N=0,it=z.getAttributes();for(let nt in it)if(it[nt].location>=0){let Ut=j[nt],st=pt[nt];if(st===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(st=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(st=O.instanceColor)),Ut===void 0||Ut.attribute!==st||st&&Ut.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==W}function p(O,B,z,W){let j={},pt=B.attributes,N=0,it=z.getAttributes();for(let nt in it)if(it[nt].location>=0){let Ut=pt[nt];Ut===void 0&&(nt==="instanceMatrix"&&O.instanceMatrix&&(Ut=O.instanceMatrix),nt==="instanceColor"&&O.instanceColor&&(Ut=O.instanceColor));let st={};st.attribute=Ut,Ut&&Ut.data&&(st.data=Ut.data),j[nt]=st,N++}r.attributes=j,r.attributesNum=N,r.index=W}function x(){let O=r.newAttributes;for(let B=0,z=O.length;B<z;B++)O[B]=0}function m(O){g(O,0)}function g(O,B){let z=r.newAttributes,W=r.enabledAttributes,j=r.attributeDivisors;z[O]=1,W[O]===0&&(n.enableVertexAttribArray(O),W[O]=1),j[O]!==B&&(n.vertexAttribDivisor(O,B),j[O]=B)}function y(){let O=r.newAttributes,B=r.enabledAttributes;for(let z=0,W=B.length;z<W;z++)B[z]!==O[z]&&(n.disableVertexAttribArray(z),B[z]=0)}function M(O,B,z,W,j,pt,N){N===!0?n.vertexAttribIPointer(O,B,z,j,pt):n.vertexAttribPointer(O,B,z,W,j,pt)}function _(O,B,z,W){x();let j=W.attributes,pt=z.getAttributes(),N=B.defaultAttributeValues;for(let it in pt){let nt=pt[it];if(nt.location>=0){let yt=j[it];if(yt===void 0&&(it==="instanceMatrix"&&O.instanceMatrix&&(yt=O.instanceMatrix),it==="instanceColor"&&O.instanceColor&&(yt=O.instanceColor)),yt!==void 0){let Ut=yt.normalized,st=yt.itemSize,Lt=t.get(yt);if(Lt===void 0)continue;let U=Lt.buffer,ht=Lt.type,ct=Lt.bytesPerElement,Pt=ht===n.INT||ht===n.UNSIGNED_INT||yt.gpuType===jc;if(yt.isInterleavedBufferAttribute){let D=yt.data,S=D.isInterleavedBuffer===!0?D.stride:D.itemSize,k=yt.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let H=0;H<nt.locationSize;H++)g(nt.location+H,D.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let H=0;H<nt.locationSize;H++)m(nt.location+H);n.bindBuffer(n.ARRAY_BUFFER,U);for(let H=0;H<nt.locationSize;H++)M(nt.location+H,st/nt.locationSize,ht,Ut,S*ct,(k+st/nt.locationSize*H)*ct,Pt)}else{if(yt.isInstancedBufferAttribute){for(let D=0;D<nt.locationSize;D++)g(nt.location+D,yt.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let D=0;D<nt.locationSize;D++)m(nt.location+D);n.bindBuffer(n.ARRAY_BUFFER,U);for(let D=0;D<nt.locationSize;D++)M(nt.location+D,st/nt.locationSize,ht,Ut,st*ct,st/nt.locationSize*D*ct,Pt)}}else if(N!==void 0){let Ut=N[it];if(Ut!==void 0)switch(Ut.length){case 2:n.vertexAttrib2fv(nt.location,Ut);break;case 3:n.vertexAttrib3fv(nt.location,Ut);break;case 4:n.vertexAttrib4fv(nt.location,Ut);break;default:n.vertexAttrib1fv(nt.location,Ut)}}}}y()}function b(){I();for(let O in i){let B=i[O];for(let z in B){let W=B[z];for(let j in W){let pt=W[j];for(let N in pt)h(pt[N].object),delete pt[N];delete W[j]}}delete i[O]}}function w(O){if(i[O.id]===void 0)return;let B=i[O.id];for(let z in B){let W=B[z];for(let j in W){let pt=W[j];for(let N in pt)h(pt[N].object),delete pt[N];delete W[j]}}delete i[O.id]}function v(O){for(let B in i){let z=i[B];for(let W in z){let j=z[W];if(j[O.id]===void 0)continue;let pt=j[O.id];for(let N in pt)h(pt[N].object),delete pt[N];delete j[O.id]}}}function T(O){for(let B in i){let z=i[B],W=O.isInstancedMesh===!0?O.id:0,j=z[W];if(j!==void 0){for(let pt in j){let N=j[pt];for(let it in N)h(N[it].object),delete N[it];delete j[pt]}delete z[W],Object.keys(z).length===0&&delete i[B]}}}function I(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function wg(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ci&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ei&&v!==Ni&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Le("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function Tg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ss,o=new De,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,M=y*4,_=g.clippingState||null;c.value=_,_=h(p,f,M,d);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var xd=256,Ag=3,Eg=20,Fd=256,Od=16,Cg=3,Rg=new Q,Pg=new Kt,Aa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Rg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(Pg));let m=new _a(i,s,h);return m.position.copy(o),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xd,Il(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===xr?this._setSize(t.image.length===0?xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),i=Math.log2(t)-Ag;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ig(),this._integrationMaterial=kg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Od);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Cg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Fd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Lg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Ig(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function kg(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Od}},`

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
	`)}function Lg(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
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
	`)}function Dg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===mo||d===go)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Eo(p.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===mo||d===go,x=d===Xs||d===xr;if(p||x){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Aa(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&c(y)?(i===null&&(i=new Aa(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===mo?f.mapping=Xs:d===go&&(f.mapping=xr),f}function c(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function Ug(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function Ng(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,M=m.count>=65535?to:Qa,_=new M(Math.ceil(y/3)*6,1),b=_.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,I=0;T<y;T+=3){let P=v[T+0],O=v[T+1],B=v[T+2];b[I++]=P,b[I++]=O,b[I++]=O,b[I++]=B,b[I++]=B,b[I++]=P}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let I=v+0,P=v+1,O=v+2;b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=O,b[T++]=O,b[T++]=I}}_.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,_)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function Fg(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*a),e.update(f,i,1)}function l(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Og(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zg(n,t,e){let i=new WeakMap,s=new an;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*u),v=new rs(w,_,b,u);v.type=Ni,v.needsUpdate=!0;let T=M*4;for(let P=0;P<u;P++){let O=m[P],B=g[P],z=y[P],W=_*b*4*P;for(let j=0;j<O.count;j++){let pt=j*T;d===!0&&(s.fromBufferAttribute(O,j),w[W+pt+0]=s.x,w[W+pt+1]=s.y,w[W+pt+2]=s.z,w[W+pt+3]=0),p===!0&&(s.fromBufferAttribute(B,j),w[W+pt+4]=s.x,w[W+pt+5]=s.y,w[W+pt+6]=s.z,w[W+pt+7]=0),x===!0&&(s.fromBufferAttribute(z,j),w[W+pt+8]=s.x,w[W+pt+9]=s.y,w[W+pt+10]=s.z,w[W+pt+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ke(_,b)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Bg(n,t,e,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Gg={[Vh]:"LINEAR_TONE_MAPPING",[Hh]:"REINHARD_TONE_MAPPING",[Wh]:"CINEON_TONE_MAPPING",[Xh]:"ACES_FILMIC_TONE_MAPPING",[Yh]:"AGX_TONE_MAPPING",[po]:"NEUTRAL_TONE_MAPPING",[qh]:"CUSTOM_TONE_MAPPING"};function Vg(n,t,e,i,s,r){let a=new wi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Wn;h.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nn([0,2,0,0,2,0],2));let u=new Dc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(h,u),d=new Rr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,M=[],_=!1,b=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),c!==null&&c.setSize(w,v);for(let T=0;T<M.length;T++){let I=M[T];I.setSize&&I.setSize(w,v)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let v=a.width,T=a.height;M.length>0&&o===null&&(o=new wi(v,T,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new wi(v,T,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Hs(v,T),r===!0&&(l.format=Es,l.type=kr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<M.length;P++){let O=M[P];O.setSize&&O.setSize(v,T),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(l)}},this.begin=function(w,v){if(m||w.toneMapping===As&&M.length===0)return!1;if(y=v,v!==null){let T=v.width,I=v.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=As,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let v=performance.now(),T=(v-b)/1e3;b=v;let I=a,P=o;for(let O=0;O<M.length;O++){let B=M[O];B.enabled!==!1&&(B.render(w,P,I,T),B.needsSwap!==!1&&(I=P,P=P===o?c:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},Ze.getTransfer(p)===dn&&(u.defines.SRGB_TRANSFER="");let O=Gg[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var zd=new Zn,Bd=new Hs(1,1),Gd=new io(1),Vd=new rs,Hd=new Ic,Wd=new no,vd=[],yd=[],_d=new Float32Array(16),Md=new Float32Array(9),bd=new Float32Array(4);function Ca(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function $n(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fl(n,t){let e=yd[t];e===void 0&&(e=new Int32Array(t),yd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2fv(this.addr,t),Jn(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($n(e,t))return;n.uniform3fv(this.addr,t),Jn(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4fv(this.addr,t),Jn(e,t)}}function Yg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;bd.set(i),n.uniformMatrix2fv(this.addr,!1,bd),Jn(e,i)}}function Kg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;Md.set(i),n.uniformMatrix3fv(this.addr,!1,Md),Jn(e,i)}}function jg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($n(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Jn(e,t)}else{if($n(e,i))return;_d.set(i),n.uniformMatrix4fv(this.addr,!1,_d),Jn(e,i)}}function Zg(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2iv(this.addr,t),Jn(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3iv(this.addr,t),Jn(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4iv(this.addr,t),Jn(e,t)}}function t2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function e2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($n(e,t))return;n.uniform2uiv(this.addr,t),Jn(e,t)}}function n2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($n(e,t))return;n.uniform3uiv(this.addr,t),Jn(e,t)}}function i2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($n(e,t))return;n.uniform4uiv(this.addr,t),Jn(e,t)}}function Ol(n){return n.version===0&&(n.compareFunction=su,n.needsUpdate=!0),n}function s2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ol(Bd):r=zd,e.setTexture2D(t||r,s)}function r2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Hd,s)}function a2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ol(Gd):r=Wd,e.setTextureCube(t||r,s)}function o2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Vd,s)}function c2(n){switch(n){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Zg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return t2;case 36294:return e2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return o2}}function l2(n,t){n.uniform1fv(this.addr,t)}function h2(n,t){let e=Ca(t,this.size,2);n.uniform2fv(this.addr,e)}function u2(n,t){let e=Ca(t,this.size,3);n.uniform3fv(this.addr,e)}function f2(n,t){let e=Ca(t,this.size,4);n.uniform4fv(this.addr,e)}function d2(n,t){let e=Ca(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function p2(n,t){let e=Ca(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function m2(n,t){let e=Ca(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function g2(n,t){n.uniform1iv(this.addr,t)}function x2(n,t){n.uniform2iv(this.addr,t)}function v2(n,t){n.uniform3iv(this.addr,t)}function y2(n,t){n.uniform4iv(this.addr,t)}function _2(n,t){n.uniform1uiv(this.addr,t)}function M2(n,t){n.uniform2uiv(this.addr,t)}function b2(n,t){n.uniform3uiv(this.addr,t)}function w2(n,t){n.uniform4uiv(this.addr,t)}function S2(n,t,e){let i=this.cache,s=t.length,r=Fl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ol(Bd):a=zd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function T2(n,t,e){let i=this.cache,s=t.length,r=Fl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hd,r[a])}function A2(n,t,e){let i=this.cache,s=t.length,r=Fl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ol(Gd):a=Wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function E2(n,t,e){let i=this.cache,s=t.length,r=Fl(e,s);$n(i,r)||(n.uniform1iv(this.addr,r),Jn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vd,r[a])}function C2(n){switch(n){case 5126:return l2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return v2;case 35669:case 35673:return y2;case 5125:return _2;case 36294:return M2;case 36295:return b2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return E2}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c2(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C2(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},fu=/(\w+)(\])?(\[|\.)?/g;function wd(n,t){n.seq.push(t),n.map[t.id]=t}function R2(n,t,e){let i=n.name,s=i.length;for(fu.lastIndex=0;;){let r=fu.exec(i),a=fu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){wd(e,l===void 0?new mu(o,n,t):new gu(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new xu(o),wd(e,u)),e=u}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);R2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var P2=37297,I2=0;function k2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Td=new De;function L2(n){Ze._getMatrix(Td,Ze.workingColorSpace,n);let t=`mat3( ${Td.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Za:return[t,"LinearTransferOETF"];case dn:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ad(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+k2(n.getShaderSource(t),o)}else return r}function D2(n,t){let e=L2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U2={[Vh]:"Linear",[Hh]:"Reinhard",[Wh]:"Cineon",[Xh]:"ACESFilmic",[Yh]:"AgX",[po]:"Neutral",[qh]:"Custom"};function N2(n,t){let e=U2[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ll=new Q;function F2(){Ze.getLuminanceCoefficients(Ll);let n=Ll.x.toFixed(4),t=Ll.y.toFixed(4),e=Ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function z2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ao(n){return n!==""}function Ed(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(G2,V2)}function V2(n,t){let e=Ve[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(n){return n.replace(H2,W2)}function W2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var X2={[Pr]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function q2(n){return X2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y2={[xr]:"ENVMAP_MODE_REFRACTION"};function K2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j2={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[Kf]:"ENVMAP_BLENDING_MIX",[jf]:"ENVMAP_BLENDING_ADD"};function Z2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":j2[n.combine]||"ENVMAP_BLENDING_NONE"}function $2(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=q2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=K2(e),u=Z2(e),f=O2(e),d=z2(r),p=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ao).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ao).join(`
`),m.length>0&&(m+=`
`)):(x=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),m=[Pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?Ve.tonemapping_pars_fragment:"",e.toneMapping!==As?N2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,D2("linearToOutputTexel",e.outputColorSpace),F2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ao).join(`
`)),a=vu(a),a=Ed(a,e),a=Cd(a,e),o=vu(o),o=Ed(o,e),o=Cd(o,e),a=Rd(a),o=Rd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,_=Sd(s,s.VERTEX_SHADER,y),b=Sd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(P){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(b)||"",W=O.trim(),j=B.trim(),pt=z.trim(),N=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,_,b);else{let nt=Ad(s,_,"vertex"),yt=Ad(s,b,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+nt+`
`+yt)}else W!==""?Le("WebGLProgram: Program Info Log:",W):(j===""||pt==="")&&(it=!1);it&&(P.diagnostics={runnable:N,programLog:W,vertexShader:{log:j,prefix:x},fragmentShader:{log:pt,prefix:m}})}s.deleteShader(_),s.deleteShader(b),v=new Ta(s,p),T=B2(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,P2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=b,this}var J2=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _u(t),e.set(t,i)),i}},_u=class{constructor(t){this.id=J2++,this.code=t,this.usedTimes=0}};function Q2(n){return n===vr||n===Mo||n===bo}function tx(n,t,e,i,s,r){let a=new ga,o=new yu,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,T,I,P,O,B){let z=P.fog,W=O.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||j,pt),it=f[v.type],nt=i.precision;v.precision!==null&&(nt=i.getMaxPrecision(v.precision),nt!==v.precision&&Le("WebGLProgram.getParameters:",v.precision,"not supported, using",nt,"instead."));let yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=yt!==void 0?yt.length:0,st=0;W.morphAttributes.position!==void 0&&(st=1),W.morphAttributes.normal!==void 0&&(st=2),W.morphAttributes.color!==void 0&&(st=3);let Lt,U,ht,ct;if(it){let qt=Rs[it];Lt=qt.vertexShader,U=qt.fragmentShader}else{Lt=v.vertexShader,U=v.fragmentShader;let qt=o.getVertexShaderStage(v),le=o.getFragmentShaderStage(v);o.update(v,qt,le),ht=qt.id,ct=le.id}let Pt=n.getRenderTarget(),D=n.state.buffers.depth.getReversed(),S=O.isInstancedMesh===!0,k=O.isBatchedMesh===!0,H=!!v.map,V=!!v.matcap,Z=!!N,ft=Z&&N.isPMREMTexture===!0,Ft=!!v.aoMap,zt=!!v.lightMap,Gt=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,Wt=!!v.displacementMap,xt=!!v.emissiveMap,J=!!v.metalnessMap,Mt=!!v.roughnessMap,kt=v.anisotropy>0,R=v.clearcoat>0,It=v.diffuseRoughness>0,rt=v.dispersion>0,lt=v.retroreflectivity>0,gt=v.iridescence>0,Jt=v.sheen>0,Vt=v.transmission>0,Et=kt&&!!v.anisotropyMap,E=R&&!!v.clearcoatMap,A=R&&!!v.clearcoatNormalMap,X=R&&!!v.clearcoatRoughnessMap,vt=It&&!!v.diffuseRoughnessMap,St=gt&&!!v.iridescenceMap,Bt=gt&&!!v.iridescenceThicknessMap,Yt=Jt&&!!v.sheenColorMap,Dt=Jt&&!!v.sheenRoughnessMap,F=!!v.specularMap,ot=!!v.specularColorMap,Rt=!!v.specularIntensityMap,L=Vt&&!!v.transmissionMap,G=Vt&&!!v.thicknessMap,dt=!!v.gradientMap,At=!!v.alphaMap,Y=v.alphaTest>0,tt=!!v.alphaHash,jt=!!v.extensions,Ct=As;v.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Ct=n.toneMapping);let Xt=ft?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ne={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Lt,fragmentShader:U,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:nt,batching:k,batchingColor:k&&O._colorsTexture!==null,instancing:S,instancingColor:S&&O.instanceColor!==null,instancingMorph:S&&O.morphTexture!==null,outputColorSpace:Pt===null?n.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:H,matcap:V,envMap:Z,envMapMode:Z&&N.mapping,envMapPMREM:ft,envMapMaxLod:ft?Xt.length-1:null,envMapSize:ft?Xt[0].width:null,aoMap:Ft,lightMap:zt,bumpMap:Gt,normalMap:te,displacementMap:Wt,emissiveMap:xt,normalMapObjectSpace:te&&v.normalMapType===Jf,normalMapTangentSpace:te&&v.normalMapType===wo,packedNormalMap:te&&v.normalMapType===wo&&Q2(v.normalMap.format),metalnessMap:J,roughnessMap:Mt,anisotropy:kt,anisotropyMap:Et,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:It,diffuseRoughnessMap:vt,dispersion:rt,retroreflection:lt,iridescence:gt,iridescenceMap:St,iridescenceThicknessMap:Bt,sheen:Jt,sheenColorMap:Yt,sheenRoughnessMap:Dt,specularMap:F,specularColorMap:ot,specularIntensityMap:Rt,transmission:Vt,transmissionMap:L,thicknessMap:G,gradientMap:dt,opaque:v.transparent===!1&&v.blending===pr&&v.alphaToCoverage===!1,alphaMap:At,alphaTest:Y,alphaHash:tt,combine:v.combine,mapUv:H&&d(v.map.channel),aoMapUv:Ft&&d(v.aoMap.channel),lightMapUv:zt&&d(v.lightMap.channel),bumpMapUv:Gt&&d(v.bumpMap.channel),normalMapUv:te&&d(v.normalMap.channel),displacementMapUv:Wt&&d(v.displacementMap.channel),emissiveMapUv:xt&&d(v.emissiveMap.channel),metalnessMapUv:J&&d(v.metalnessMap.channel),roughnessMapUv:Mt&&d(v.roughnessMap.channel),anisotropyMapUv:Et&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:St&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Yt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&d(v.sheenRoughnessMap.channel),specularMapUv:F&&d(v.specularMap.channel),specularColorMapUv:ot&&d(v.specularColorMap.channel),specularIntensityMapUv:Rt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:G&&d(v.thicknessMap.channel),alphaMapUv:At&&d(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(te||kt),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(H||At),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:D,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:st,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(qt=>qt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ct,decodeVideoTexture:H&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===dn,decodeVideoTextureEmissive:xt&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===dn,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ye,flipSided:v.side===pi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||k)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)T.push(I),T.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let T=f[v.type],I;if(T){let P=Rs[T];I=ud.clone(P.uniforms)}else I=v.uniforms;return I}function M(v,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new $2(n,T,v,s),l.push(I),h.set(T,I)),I}function _(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:l,dispose:w}}function ex(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Id(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function kd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,x,m,g){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function c(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(f,d,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):e.push(M)}function l(f,d,p,x,m,g){let y=o(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||nx),i.length>1&&i.sort(d||Id),s.length>1&&s.sort(d||Id)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function ix(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new kd,n.set(i,[a])):s>=r.length?(a=new kd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function sx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new Kt};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[t.id]=e,e}}}function rx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ax=0;function ox(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cx(n){let t=new sx,e=rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Q,r=new Ne,a=new Ne;function o(l){let h=0,u=0,f=0,d=0,p=0,x=0,m=0,g=0,y=0,M=0,_=0,b=0,w=0,v=0,T=0,I=0;l.sort(ox);for(let O=0,B=l.length;O<B;O++){let z=l[O],W=z.color,j=z.intensity,pt=z.distance,N=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===vr?N=z.shadow.map.texture:N=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=W.r*j,u+=W.g*j,f+=W.b*j;else if(z.isSunLight){let it=t.get(z);if(it.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let nt=z.shadow,yt=e.get(z);yt.shadowIntensity=nt.intensity,yt.shadowBias=nt.bias,yt.shadowNormalBias=nt.normalBias,yt.shadowRadius=nt.radius,yt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[p]=yt,i.sunShadowMap[p]=N;let Ut=nt.getViewportCount();for(let st=0;st<Ut;st++)i.sunShadowMatrix[x+st]=nt.getMatrix(st),i.sunShadowCascade[x+st]=nt._cascadeData[st];x+=Ut,p++}i.sun[d]=it,d++}else if(z.isDirectionalLight){let it=t.get(z);if(it.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let nt=z.shadow,yt=e.get(z);yt.shadowIntensity=nt.intensity,yt.shadowBias=nt.bias,yt.shadowNormalBias=nt.normalBias,yt.shadowRadius=nt.radius,yt.shadowMapSize=nt.mapSize,i.directionalShadow[m]=yt,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=z.shadow.matrix,b++}i.directional[m]=it,m++}else if(z.isSpotLight){let it=t.get(z);it.position.setFromMatrixPosition(z.matrixWorld),it.color.copy(W).multiplyScalar(j),it.distance=pt,it.coneCos=Math.cos(z.angle),it.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),it.decay=z.decay,i.spot[y]=it;let nt=z.shadow;if(z.map&&(i.spotLightMap[T]=z.map,T++,nt.updateMatrices(z),z.castShadow&&I++),i.spotLightMatrix[y]=nt.matrix,z.castShadow){let yt=e.get(z);yt.shadowIntensity=nt.intensity,yt.shadowBias=nt.bias,yt.shadowNormalBias=nt.normalBias,yt.shadowRadius=nt.radius,yt.shadowMapSize=nt.mapSize,i.spotShadow[y]=yt,i.spotShadowMap[y]=N,v++}y++}else if(z.isRectAreaLight){let it=t.get(z);it.color.copy(W).multiplyScalar(j),it.halfWidth.set(z.width*.5,0,0),it.halfHeight.set(0,z.height*.5,0),i.rectArea[M]=it,M++}else if(z.isPointLight){let it=t.get(z);if(it.color.copy(z.color).multiplyScalar(z.intensity),it.distance=z.distance,it.decay=z.decay,z.castShadow){let nt=z.shadow,yt=e.get(z);yt.shadowIntensity=nt.intensity,yt.shadowBias=nt.bias,yt.shadowNormalBias=nt.normalBias,yt.shadowRadius=nt.radius,yt.shadowMapSize=nt.mapSize,yt.shadowCameraNear=nt.camera.near,yt.shadowCameraFar=nt.camera.far,i.pointShadow[g]=yt,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=z.shadow.matrix,w++}i.point[g]=it,g++}else if(z.isHemisphereLight){let it=t.get(z);it.skyColor.copy(z.color).multiplyScalar(j),it.groundColor.copy(z.groundColor).multiplyScalar(j),i.hemi[_]=it,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==_||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==w||P.numSpotShadows!==v||P.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=_,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=w,P.numSpotShadows=v,P.numSpotMaps=T,i.version=ax++)}function c(l,h){let u=0,f=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let _=l[y];if(_.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(_.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let b=i.rectArea[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Ld(n){let t=new cx(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function lx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ld(n),t.set(s,[o])):r>=a.length?(o=new Ld(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`,fx=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],dx=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Dd=new Ne,To=new Q,du=new Q;function px(n,t,e){let i=new bs,s=new ke,r=new ke,a=new an,o=new Ws,c=new Uc,l={},h=e.maxTextureSize,u={[dr]:pi,[pi]:dr,[Ye]:Ye},f=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:hx,fragmentShader:ux}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wn;p.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ae(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let g=this.type;this.render=function(w,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===kf&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let I=n.getRenderTarget(),P=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ir),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=g!==this.type;z&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(j=>j.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,j=w.length;W<j;W++){let pt=w[W],N=pt.shadow;if(N===void 0){Le("WebGLShadowMap:",pt,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let it=N.getFrameExtents();s.multiply(it),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,N.mapSize.y=r.y));let nt=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=nt,N.map===null||z===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Ma){if(pt.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new wi(s.x,s.y,{format:vr,type:mi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),N.map.texture.name=pt.name+".shadowMap",N.map.depthTexture=new Hs(s.x,s.y,Ni),N.map.depthTexture.name=pt.name+".shadowMapDepth",N.map.depthTexture.format=vs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ln,N.map.depthTexture.magFilter=Ln}else pt.isPointLight?(N.map=new Eo(s.x),N.map.depthTexture=new io(s.x,os)):(N.map=new wi(s.x,s.y),N.map.depthTexture=new Hs(s.x,s.y,os)),N.map.depthTexture.name=pt.name+".shadowMap",N.map.depthTexture.format=vs,this.type===Pr?(N.map.depthTexture.compareFunction=nt?iu:nu,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Ln,N.map.depthTexture.magFilter=Ln);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let yt=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();pt.isPointLight!==!0&&N.updateMatrices(pt,T);let Ut=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:T.layers;for(let st=0;st<yt;st++){let Lt=N.getCamera(st);if(pt.isPointLight){let U=N.camera,ht=N.matrix,ct=pt.distance||U.far;ct!==U.far&&(U.far=ct,U.updateProjectionMatrix()),To.setFromMatrixPosition(pt.matrixWorld),U.position.copy(To),du.copy(U.position),du.add(fx[st]),U.up.copy(dx[st]),U.lookAt(du),U.updateMatrixWorld(),ht.makeTranslation(-To.x,-To.y,-To.z),Dd.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Dd,U.coordinateSystem,U.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,st),n.clear();else{st===0&&(n.setRenderTarget(N.map),n.clear());let U=N.getViewport(st);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),B.viewport(a)}i=N.getFrustum(st),_(v,T,Lt,pt,Ut,this.type)}N.isPointLightShadow!==!0&&this.type===Ma&&y(N,T),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,P,O)};function y(w,v){let T=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new wi(s.x,s.y,{format:vr,type:mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,T,d,x,null)}function M(w,v,T,I){let P=null,O=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)P=O;else if(P=T.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=P.uuid,z=v.uuid,W=l[B];W===void 0&&(W={},l[B]=W);let j=W[z];j===void 0&&(j=P.clone(),W[z]=j,v.addEventListener("dispose",b)),P=j}if(P.visible=v.visible,P.wireframe=v.wireframe,I===Ma?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=T}return P}function _(w,v,T,I,P,O){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Ma)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let W=t.update(w),j=w.material;if(Array.isArray(j)){let pt=W.groups;for(let N=0,it=pt.length;N<it;N++){let nt=pt[N],yt=j[nt.materialIndex];if(yt&&yt.visible){let Ut=M(w,yt,I,O);w.onBeforeShadow(n,w,v,T,W,Ut,nt),n.renderBufferDirect(T,null,W,Ut,w,nt),w.onAfterShadow(n,w,v,T,W,Ut,nt)}}}else if(j.visible){let pt=M(w,j,I,O);w.onBeforeShadow(n,w,v,T,W,pt,null),n.renderBufferDirect(T,null,W,pt,w,null),w.onAfterShadow(n,w,v,T,W,pt,null)}}let z=w.children;for(let W=0,j=z.length;W<j;W++)_(z[W],v,T,I,P,O)}function b(w){w.target.removeEventListener("dispose",b);for(let T in l){let I=l[T],P=w.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function mx(n,t){function e(){let L=!1,G=new an,dt=null,At=new an(0,0,0,0);return{setMask:function(Y){dt!==Y&&!L&&(n.colorMask(Y,Y,Y,Y),dt=Y)},setLocked:function(Y){L=Y},setClear:function(Y,tt,jt,Ct,Xt){Xt===!0&&(Y*=Ct,tt*=Ct,jt*=Ct),G.set(Y,tt,jt,Ct),At.equals(G)===!1&&(n.clearColor(Y,tt,jt,Ct),At.copy(G))},reset:function(){L=!1,dt=null,At.set(-1,0,0,0)}}}function i(){let L=!1,G=!1,dt=null,At=null,Y=null;return{setReversed:function(tt){if(G!==tt){let jt=t.get("EXT_clip_control");tt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),G=tt;let Ct=Y;Y=null,this.setClear(Ct)}},getReversed:function(){return G},setTest:function(tt){tt?D(n.DEPTH_TEST):S(n.DEPTH_TEST)},setMask:function(tt){dt!==tt&&!L&&(n.depthMask(tt),dt=tt)},setFunc:function(tt){if(G&&(tt=ld[tt]),At!==tt){switch(tt){case yc:n.depthFunc(n.NEVER);break;case _c:n.depthFunc(n.ALWAYS);break;case Mc:n.depthFunc(n.LESS);break;case fa:n.depthFunc(n.LEQUAL);break;case bc:n.depthFunc(n.EQUAL);break;case wc:n.depthFunc(n.GEQUAL);break;case Sc:n.depthFunc(n.GREATER);break;case Tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=tt}},setLocked:function(tt){L=tt},setClear:function(tt){Y!==tt&&(Y=tt,G&&(tt=1-tt),n.clearDepth(tt))},reset:function(){L=!1,dt=null,At=null,Y=null,G=!1}}}function s(){let L=!1,G=null,dt=null,At=null,Y=null,tt=null,jt=null,Ct=null,Xt=null;return{setTest:function(ne){L||(ne?D(n.STENCIL_TEST):S(n.STENCIL_TEST))},setMask:function(ne){G!==ne&&!L&&(n.stencilMask(ne),G=ne)},setFunc:function(ne,qt,le){(dt!==ne||At!==qt||Y!==le)&&(n.stencilFunc(ne,qt,le),dt=ne,At=qt,Y=le)},setOp:function(ne,qt,le){(tt!==ne||jt!==qt||Ct!==le)&&(n.stencilOp(ne,qt,le),tt=ne,jt=qt,Ct=le)},setLocked:function(ne){L=ne},setClear:function(ne){Xt!==ne&&(n.clearStencil(ne),Xt=ne)},reset:function(){L=!1,G=null,dt=null,At=null,Y=null,tt=null,jt=null,Ct=null,Xt=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,T=new Kt(0,0,0),I=0,P=!1,O=null,B=null,z=null,W=null,j=null,pt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,it=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(nt)[1]),N=it>=1):nt.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),N=it>=2);let yt=null,Ut={},st=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),U=new an().fromArray(st),ht=new an().fromArray(Lt);function ct(L,G,dt,At){let Y=new Uint8Array(4),tt=n.createTexture();n.bindTexture(L,tt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<dt;jt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(G,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,Y):n.texImage2D(G+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Y);return tt}let Pt={};Pt[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Pt[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pt[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(n.DEPTH_TEST),a.setFunc(fa),te(!1),Wt(Oh),D(n.CULL_FACE),zt(Ir);function D(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function S(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function k(L,G){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===G&&f[n.READ_FRAMEBUFFER]===G?!1:(n.bindFramebuffer(n.FRAMEBUFFER,G),f[n.DRAW_FRAMEBUFFER]=G,f[n.READ_FRAMEBUFFER]=G,!0):f[L]===G?!1:(n.bindFramebuffer(L,G),f[L]=G,!0)}function H(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function V(L,G){let dt=p,At=!1;if(L){dt=d.get(G),dt===void 0&&(dt=[],d.set(G,dt));let Y=L.textures;if(dt.length!==Y.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,jt=Y.length;tt<jt;tt++)dt[tt]=n.COLOR_ATTACHMENT0+tt;dt.length=Y.length,At=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,At=!0);At&&n.drawBuffers(dt)}function Z(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let ft={[Ui]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};ft[Uf]=n.MIN,ft[Nf]=n.MAX;let Ft={[gr]:n.ZERO,[Ts]:n.ONE,[Ff]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[Gf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[fo]:n.ONE_MINUS_SRC_ALPHA,[Vf]:n.ONE_MINUS_DST_COLOR,[Bf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Xf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Yf]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(L,G,dt,At,Y,tt,jt,Ct,Xt,ne){if(L===Ir){m===!0&&(S(n.BLEND),m=!1);return}if(m===!1&&(D(n.BLEND),m=!0),L!==mr){if(L!==g||ne!==P){if((y!==Ui||b!==Ui)&&(n.blendEquation(n.FUNC_ADD),y=Ui,b=Ui),ne)switch(L){case pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFunc(n.ONE,n.ONE);break;case zh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ie("WebGLState: Invalid blending: ",L);break}else switch(L){case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zh:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bh:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",L);break}M=null,_=null,w=null,v=null,T.set(0,0,0),I=0,g=L,P=ne}return}Y=Y||G,tt=tt||dt,jt=jt||At,(G!==y||Y!==b)&&(n.blendEquationSeparate(ft[G],ft[Y]),y=G,b=Y),(dt!==M||At!==_||tt!==w||jt!==v)&&(n.blendFuncSeparate(Ft[dt],Ft[At],Ft[tt],Ft[jt]),M=dt,_=At,w=tt,v=jt),(Ct.equals(T)===!1||Xt!==I)&&(n.blendColor(Ct.r,Ct.g,Ct.b,Xt),T.copy(Ct),I=Xt),g=L,P=!1}function Gt(L,G){L.side===Ye?S(n.CULL_FACE):D(n.CULL_FACE);let dt=L.side===pi;G&&(dt=!dt),te(dt),L.blending===pr&&L.transparent===!1?zt(Ir):zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let At=L.stencilWrite;o.setTest(At),At&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),J(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):S(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(L){O!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),O=L)}function Wt(L){L!==Pf?(D(n.CULL_FACE),L!==B&&(L===Oh?n.cullFace(n.BACK):L===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):S(n.CULL_FACE),B=L}function xt(L){L!==z&&(N&&n.lineWidth(L),z=L)}function J(L,G,dt){L?(D(n.POLYGON_OFFSET_FILL),(W!==G||j!==dt)&&(W=G,j=dt,a.getReversed()&&(G=-G,dt=-dt),n.polygonOffset(G,dt))):S(n.POLYGON_OFFSET_FILL)}function Mt(L){L?D(n.SCISSOR_TEST):S(n.SCISSOR_TEST)}function kt(L){L===void 0&&(L=n.TEXTURE0+pt-1),yt!==L&&(n.activeTexture(L),yt=L)}function R(L,G,dt){dt===void 0&&(yt===null?dt=n.TEXTURE0+pt-1:dt=yt);let At=Ut[dt];At===void 0&&(At={type:void 0,texture:void 0},Ut[dt]=At),(At.type!==L||At.texture!==G)&&(yt!==dt&&(n.activeTexture(dt),yt=dt),n.bindTexture(L,G||Pt[L]),At.type=L,At.texture=G)}function It(){let L=Ut[yt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function rt(){try{n.compressedTexImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function gt(){try{n.texSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Jt(){try{n.texSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function Et(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function E(){try{n.texStorage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function X(){try{n.texImage2D(...arguments)}catch(L){Ie("WebGLState:",L)}}function vt(){try{n.texImage3D(...arguments)}catch(L){Ie("WebGLState:",L)}}function St(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function Bt(L,G){u[L]!==G&&(n.pixelStorei(L,G),u[L]=G)}function Yt(L){U.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),U.copy(L))}function Dt(L){ht.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ht.copy(L))}function F(L,G){let dt=l.get(G);dt===void 0&&(dt=new WeakMap,l.set(G,dt));let At=dt.get(L);At===void 0&&(At=n.getUniformBlockIndex(G,L.name),n.uniformBlockBinding(G,At,At),dt.set(L,At))}function ot(L,G,dt){let Y=l.get(G).get(L);c[Y]!==dt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Y,dt),c[Y]=dt)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},yt=null,Ut={},f={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,T=new Kt(0,0,0),I=0,P=!1,O=null,B=null,z=null,W=null,j=null,U.set(0,0,n.canvas.width,n.canvas.height),ht.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:S,bindFramebuffer:k,getBoundFramebuffer:H,drawBuffers:V,useProgram:Z,setBlending:zt,setMaterial:Gt,setFlipSided:te,setCullFace:Wt,setLineWidth:xt,setPolygonOffset:J,setScissorTest:Mt,activeTexture:kt,bindTexture:R,unbindTexture:It,compressedTexImage2D:rt,compressedTexImage3D:lt,texImage2D:X,texImage3D:vt,pixelStorei:Bt,getParameter:St,updateUBOMapping:F,uniformBlockBinding:ot,texStorage2D:E,texStorage3D:A,texSubImage2D:gt,texSubImage3D:Jt,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Et,scissor:Yt,viewport:Dt,reset:Rt}}function gx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,A){return m?new OffscreenCanvas(E,A):$a("canvas")}function y(E,A,X){let vt=1,St=Et(E);if((St.width>X||St.height>X)&&(vt=X/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Bt=Math.floor(vt*St.width),Yt=Math.floor(vt*St.height);f===void 0&&(f=g(Bt,Yt));let Dt=A?g(Bt,Yt):f;return Dt.width=Bt,Dt.height=Yt,Dt.getContext("2d").drawImage(E,0,0,Bt,Yt),Le("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Bt+"x"+Yt+")."),Dt}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),E;return E}function M(E){return E.type===Ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function _(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,A,X,vt,St,Bt=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Yt;vt&&(Yt=t.get("EXT_texture_norm16"),Yt||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Dt=A;if(A===n.RED&&(X===n.FLOAT&&(Dt=n.R32F),X===n.HALF_FLOAT&&(Dt=n.R16F),X===n.UNSIGNED_BYTE&&(Dt=n.R8),X===n.UNSIGNED_SHORT&&Yt&&(Dt=Yt.R16_EXT),X===n.SHORT&&Yt&&(Dt=Yt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Dt=n.R8UI),X===n.UNSIGNED_SHORT&&(Dt=n.R16UI),X===n.UNSIGNED_INT&&(Dt=n.R32UI),X===n.BYTE&&(Dt=n.R8I),X===n.SHORT&&(Dt=n.R16I),X===n.INT&&(Dt=n.R32I)),A===n.RG&&(X===n.FLOAT&&(Dt=n.RG32F),X===n.HALF_FLOAT&&(Dt=n.RG16F),X===n.UNSIGNED_BYTE&&(Dt=n.RG8),X===n.UNSIGNED_SHORT&&Yt&&(Dt=Yt.RG16_EXT),X===n.SHORT&&Yt&&(Dt=Yt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Dt=n.RG8UI),X===n.UNSIGNED_SHORT&&(Dt=n.RG16UI),X===n.UNSIGNED_INT&&(Dt=n.RG32UI),X===n.BYTE&&(Dt=n.RG8I),X===n.SHORT&&(Dt=n.RG16I),X===n.INT&&(Dt=n.RG32I)),A===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Dt=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Dt=n.RGB16UI),X===n.UNSIGNED_INT&&(Dt=n.RGB32UI),X===n.BYTE&&(Dt=n.RGB8I),X===n.SHORT&&(Dt=n.RGB16I),X===n.INT&&(Dt=n.RGB32I)),A===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Dt=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Dt=n.RGBA16UI),X===n.UNSIGNED_INT&&(Dt=n.RGBA32UI),X===n.BYTE&&(Dt=n.RGBA8I),X===n.SHORT&&(Dt=n.RGBA16I),X===n.INT&&(Dt=n.RGBA32I)),A===n.RGB&&(X===n.UNSIGNED_SHORT&&Yt&&(Dt=Yt.RGB16_EXT),X===n.SHORT&&Yt&&(Dt=Yt.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Dt=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Dt=n.R11F_G11F_B10F)),A===n.RGBA){let F=Bt?Za:Ze.getTransfer(St);X===n.FLOAT&&(Dt=n.RGBA32F),X===n.HALF_FLOAT&&(Dt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Dt=F===dn?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&Yt&&(Dt=Yt.RGBA16_EXT),X===n.SHORT&&Yt&&(Dt=Yt.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Dt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Dt=n.RGB5_A1)}return(Dt===n.R16F||Dt===n.R32F||Dt===n.RG16F||Dt===n.RG32F||Dt===n.RGBA16F||Dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Dt}function v(E,A){let X;return E?A===null||A===os||A===kr?X=n.DEPTH24_STENCIL8:A===Ni?X=n.DEPTH32F_STENCIL8:A===ba&&(X=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===kr?X=n.DEPTH_COMPONENT24:A===Ni?X=n.DEPTH_COMPONENT32F:A===ba&&(X=n.DEPTH_COMPONENT16),X}function T(E,A){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ln&&E.minFilter!==yn?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function I(E){let A=new WeakRef(E);i.get(E).__ref=A,p.add(A),x.register(E,A,A)}function P(E){let A=i.get(E).__ref;A!==void 0&&(p.delete(A),x.unregister(A))}function O(E){z(E.target)}function B(E){W(E.target)}function z(E){E.removeEventListener("dispose",O),P(E),pt(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function W(E){E.removeEventListener("dispose",B),P(E),it(E)}function j(){for(let E of p){let A=E.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):z(A))}p.clear(),u.clear()}function pt(E){let A=i.get(E);if(A.__webglInit===void 0)return;let X=E.source,vt=d.get(X);if(vt){let St=vt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&N(E),Object.keys(vt).length===0&&d.delete(X)}i.remove(E)}function N(E){let A=i.get(E);n.deleteTexture(A.__webglTexture);let X=E.source,vt=d.get(X);delete vt[A.__cacheKey],a.memory.textures--}function it(E){let A=i.get(E);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=E.depthTexture;if(X&&X.renderTarget===E&&z(X),E.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(A.__webglFramebuffer[St]))for(let Bt=0;Bt<A.__webglFramebuffer[St].length;Bt++)n.deleteFramebuffer(A.__webglFramebuffer[St][Bt]);else n.deleteFramebuffer(A.__webglFramebuffer[St]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[St])}else{if(Array.isArray(A.__webglFramebuffer))for(let St=0;St<A.__webglFramebuffer.length;St++)n.deleteFramebuffer(A.__webglFramebuffer[St]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let St=0;St<A.__webglColorRenderbuffer.length;St++)A.__webglColorRenderbuffer[St]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[St]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let vt=E.textures;for(let St=0,Bt=vt.length;St<Bt;St++){let Yt=i.get(vt[St]);Yt.__webglTexture&&(n.deleteTexture(Yt.__webglTexture),a.memory.textures--),i.remove(vt[St])}i.remove(E)}let nt=0;function yt(){nt=0}function Ut(){return nt}function st(E){nt=E}function Lt(){let E=nt;return E>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,E}function U(E){let A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.mipmapsAutoUpdate),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function ht(E,A){let X=i.get(E);if(E.isVideoTexture&&Jt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&X.__version!==E.version){let vt=E.image;if(vt===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(X,E,A);return}}else E.isExternalTexture&&(X.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+A)}function ct(E,A){let X=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){zt(X,E,A);return}else E.isExternalTexture&&(X.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+A)}function Pt(E,A){let X=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&X.__version!==E.version){zt(X,E,A);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+A)}function D(E,A){let X=i.get(E);if(E.version>0&&X.__version!==E.version){Gt(X,E,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+A)}let S={[xs]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},k={[Ln]:n.NEAREST,[Kc]:n.NEAREST_MIPMAP_NEAREST,[jh]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Zf]:n.LINEAR_MIPMAP_NEAREST,[Bn]:n.LINEAR_MIPMAP_LINEAR},H={[td]:n.NEVER,[su]:n.ALWAYS,[ed]:n.LESS,[nu]:n.LEQUAL,[nd]:n.EQUAL,[iu]:n.GEQUAL,[id]:n.GREATER,[sd]:n.NOTEQUAL};function V(E,A){let X=A.magFilter,vt=A.minFilter;if(A.type===Ni&&A.format!==vs&&A.format!==Es&&t.has("OES_texture_float_linear")===!1&&((X!==Ln||vt!==Ln&&vt!==Kc)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ln,vt=vt!==Ln&&vt!==yn&&A.mipmaps.length>0?Kc:Ln),n.texParameteri(E,n.TEXTURE_WRAP_S,S[A.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,S[A.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,S[A.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,k[X]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,k[vt]),A.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ln||A.minFilter!==jh&&A.minFilter!==Bn||A.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let St=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,St.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Z(E,A){let X=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",O),I(A));let vt=A.source,St=d.get(vt);St===void 0&&(St={},d.set(vt,St));let Bt=U(A);if(Bt!==E.__cacheKey){St[Bt]===void 0&&(St[Bt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),St[Bt].usedTimes++;let Yt=St[E.__cacheKey];Yt!==void 0&&(St[E.__cacheKey].usedTimes--,Yt.usedTimes===0&&N(A)),E.__cacheKey=Bt,E.__webglTexture=St[Bt].texture}return X}function ft(E,A,X){return Math.floor(Math.floor(E/X)/A)}function Ft(E,A,X,vt){let Bt=E.updateRanges;if(Bt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,X,vt,A.data);else{Bt.sort((Rt,L)=>Rt.start-L.start);let Yt=0;for(let Rt=1;Rt<Bt.length;Rt++){let L=Bt[Yt],G=Bt[Rt],dt=L.start+L.count,At=ft(G.start,A.width,4),Y=ft(L.start,A.width,4);G.start<=dt+1&&At===Y&&ft(G.start+G.count-1,A.width,4)===At?L.count=Math.max(L.count,G.start+G.count-L.start):(++Yt,Bt[Yt]=G)}Bt.length=Yt+1;let Dt=e.getParameter(n.UNPACK_ROW_LENGTH),F=e.getParameter(n.UNPACK_SKIP_PIXELS),ot=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Rt=0,L=Bt.length;Rt<L;Rt++){let G=Bt[Rt],dt=Math.floor(G.start/4),At=Math.ceil(G.count/4),Y=dt%A.width,tt=Math.floor(dt/A.width),jt=At,Ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(n.UNPACK_SKIP_ROWS,tt),e.texSubImage2D(n.TEXTURE_2D,0,Y,tt,jt,Ct,X,vt,A.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,F),e.pixelStorei(n.UNPACK_SKIP_ROWS,ot)}}function zt(E,A,X){let vt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=n.TEXTURE_3D);let St=Z(E,A),Bt=A.source;e.bindTexture(vt,E.__webglTexture,n.TEXTURE0+X);let Yt=i.get(Bt);if(Bt.version!==Yt.__version||St===!0){if(e.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ct=Ze.getPrimaries(Ze.workingColorSpace),Xt=A.colorSpace===li?null:Ze.getPrimaries(A.colorSpace),ne=A.colorSpace===li||Ct===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let F=y(A.image,!1,s.maxTextureSize);F=Vt(A,F);let ot=r.convert(A.format,A.colorSpace),Rt=r.convert(A.type),L=w(A.internalFormat,ot,Rt,A.normalized,A.colorSpace,A.isVideoTexture);V(vt,A);let G,dt=A.mipmaps,At=A.isVideoTexture!==!0,Y=Yt.__version===void 0||St===!0,tt=Bt.dataReady,jt=T(A,F);if(A.isDepthTexture)L=v(A.format===Es,A.type),Y&&(At?e.texStorage2D(n.TEXTURE_2D,1,L,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,L,F.width,F.height,0,ot,Rt,null));else if(A.isDataTexture)if(dt.length>0){At&&Y&&e.texStorage2D(n.TEXTURE_2D,jt,L,dt[0].width,dt[0].height);for(let Ct=0,Xt=dt.length;Ct<Xt;Ct++)G=dt[Ct],At?tt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,G.width,G.height,ot,Rt,G.data):e.texImage2D(n.TEXTURE_2D,Ct,L,G.width,G.height,0,ot,Rt,G.data);A.generateMipmaps=!1}else At?(Y&&e.texStorage2D(n.TEXTURE_2D,jt,L,F.width,F.height),tt&&Ft(A,F,ot,Rt)):e.texImage2D(n.TEXTURE_2D,0,L,F.width,F.height,0,ot,Rt,F.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){At&&Y&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,L,dt[0].width,dt[0].height,F.depth);for(let Ct=0,Xt=dt.length;Ct<Xt;Ct++)if(G=dt[Ct],A.format!==ci)if(ot!==null)if(At){if(tt)if(A.layerUpdates.size>0){let ne=uu(G.width,G.height,A.format,A.type);for(let qt of A.layerUpdates){let le=G.data.subarray(qt*ne/G.data.BYTES_PER_ELEMENT,(qt+1)*ne/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,qt,G.width,G.height,1,ot,le)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,G.width,G.height,F.depth,ot,G.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ct,L,G.width,G.height,F.depth,0,G.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ct,0,0,0,G.width,G.height,F.depth,ot,Rt,G.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ct,L,G.width,G.height,F.depth,0,ot,Rt,G.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{At&&Y&&e.texStorage2D(n.TEXTURE_2D,jt,L,dt[0].width,dt[0].height);for(let Ct=0,Xt=dt.length;Ct<Xt;Ct++)G=dt[Ct],A.format!==ci?ot!==null?At?tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ct,0,0,G.width,G.height,ot,G.data):e.compressedTexImage2D(n.TEXTURE_2D,Ct,L,G.width,G.height,0,G.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?tt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,G.width,G.height,ot,Rt,G.data):e.texImage2D(n.TEXTURE_2D,Ct,L,G.width,G.height,0,ot,Rt,G.data)}else if(A.isDataArrayTexture)if(At){if(Y&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,L,F.width,F.height,F.depth),tt)if(A.layerUpdates.size>0){let Ct=uu(F.width,F.height,A.format,A.type);for(let Xt of A.layerUpdates){let ne=F.data.subarray(Xt*Ct/F.data.BYTES_PER_ELEMENT,(Xt+1)*Ct/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Xt,F.width,F.height,1,ot,Rt,ne)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ot,Rt,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,F.width,F.height,F.depth,0,ot,Rt,F.data);else if(A.isData3DTexture)At?(Y&&e.texStorage3D(n.TEXTURE_3D,jt,L,F.width,F.height,F.depth),tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ot,Rt,F.data)):e.texImage3D(n.TEXTURE_3D,0,L,F.width,F.height,F.depth,0,ot,Rt,F.data);else if(A.isFramebufferTexture){if(Y)if(At)e.texStorage2D(n.TEXTURE_2D,jt,L,F.width,F.height);else{let Ct=F.width,Xt=F.height;for(let ne=0;ne<jt;ne++)e.texImage2D(n.TEXTURE_2D,ne,L,Ct,Xt,0,ot,Rt,null),Ct>>=1,Xt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ct=n.canvas;if(Ct.getAttribute("content")!=="drawable"&&Ct.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==Ct){Ct.appendChild(F),u.add(A),Ct.onpaint=le=>{let he=le.changedElements;for(let Nt of u)he.includes(Nt.image)&&(Nt.needsUpdate=!0)},Ct.requestPaint();return}let Xt;try{Xt=Ct.getElementImageDefaultSize(F)}catch(le){if(le.name!=="InvalidStateError")throw le;Ct.requestPaint();return}let ne=Math.ceil(Xt.width),qt=Math.ceil(Xt.height);if(ne===0||qt===0)return;(Y||E.__width!==ne||E.__height!==qt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ne,qt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=ne,E.__height=qt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:ne,height:qt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(dt.length>0){if(At&&Y){let Ct=Et(dt[0]);e.texStorage2D(n.TEXTURE_2D,jt,L,Ct.width,Ct.height)}for(let Ct=0,Xt=dt.length;Ct<Xt;Ct++)G=dt[Ct],At?tt&&e.texSubImage2D(n.TEXTURE_2D,Ct,0,0,ot,Rt,G):e.texImage2D(n.TEXTURE_2D,Ct,L,ot,Rt,G);A.generateMipmaps=!1}else if(At){if(Y){let Ct=Et(F);e.texStorage2D(n.TEXTURE_2D,jt,L,Ct.width,Ct.height)}tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,Rt,F)}else e.texImage2D(n.TEXTURE_2D,0,L,ot,Rt,F);M(A)&&A.mipmapsAutoUpdate===!0&&_(vt),Yt.__version=Bt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Gt(E,A,X){if(A.image.length!==6)return;let vt=Z(E,A),St=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+X);let Bt=i.get(St);if(St.version!==Bt.__version||vt===!0){e.activeTexture(n.TEXTURE0+X);let Yt=Ze.getPrimaries(Ze.workingColorSpace),Dt=A.colorSpace===li?null:Ze.getPrimaries(A.colorSpace),F=A.colorSpace===li||Yt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ot=A.isCompressedTexture||A.image[0].isCompressedTexture,Rt=A.image[0]&&A.image[0].isDataTexture,L=[];for(let qt=0;qt<6;qt++)!ot&&!Rt?L[qt]=y(A.image[qt],!0,s.maxCubemapSize):L[qt]=Rt?A.image[qt].image:A.image[qt],L[qt]=Vt(A,L[qt]);let G=L[0],dt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),Y=w(A.internalFormat,dt,At,A.normalized,A.colorSpace),tt=A.isVideoTexture!==!0,jt=Bt.__version===void 0||vt===!0,Ct=St.dataReady,Xt=T(A,G);V(n.TEXTURE_CUBE_MAP,A);let ne;if(A.isDepthTexture){if(Y=v(A.format===Es,A.type),jt)if(tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Y,G.width,G.height);else for(let qt=0;qt<6;qt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Y,G.width,G.height,0,dt,At,null)}else if(ot){tt&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,Y,G.width,G.height);for(let qt=0;qt<6;qt++){ne=L[qt].mipmaps;for(let le=0;le<ne.length;le++){let he=ne[le];A.format!==ci?dt!==null?tt?Ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le,0,0,he.width,he.height,dt,he.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le,Y,he.width,he.height,0,he.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le,0,0,he.width,he.height,dt,At,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le,Y,he.width,he.height,0,dt,At,he.data)}}}else{if(ne=A.mipmaps,tt&&jt){ne.length>0&&Xt++;let qt=Et(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Xt,Y,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(Rt){tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,L[qt].width,L[qt].height,dt,At,L[qt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Y,L[qt].width,L[qt].height,0,dt,At,L[qt].data);for(let le=0;le<ne.length;le++){let Nt=ne[le].image[qt].image;tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le+1,0,0,Nt.width,Nt.height,dt,At,Nt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le+1,Y,Nt.width,Nt.height,0,dt,At,Nt.data)}}else{tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,dt,At,L[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Y,dt,At,L[qt]);for(let le=0;le<ne.length;le++){let he=ne[le];tt?Ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le+1,0,0,dt,At,he.image[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,le+1,Y,dt,At,he.image[qt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Bt.__version=St.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function te(E,A,X,vt,St,Bt){let Yt=r.convert(X.format,X.colorSpace),Dt=r.convert(X.type),F=w(X.internalFormat,Yt,Dt,X.normalized,X.colorSpace),ot=i.get(A),Rt=i.get(X);if(Rt.__renderTarget=A,!ot.__hasExternalTextures){let L=Math.max(1,A.width>>Bt),G=Math.max(1,A.height>>Bt);St===n.TEXTURE_3D||St===n.TEXTURE_2D_ARRAY?e.texImage3D(St,Bt,F,L,G,A.depth,0,Yt,Dt,null):e.texImage2D(St,Bt,F,L,G,0,Yt,Dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,St,Rt.__webglTexture,0,lt(A)):(St===n.TEXTURE_2D||St>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,St,Rt.__webglTexture,Bt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(E,A,X){if(n.bindRenderbuffer(n.RENDERBUFFER,E),A.depthBuffer){let vt=A.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,Bt=v(A.stencilBuffer,St),Yt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(A),Bt,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(A),Bt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Bt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,E)}else{let vt=A.textures;for(let St=0;St<vt.length;St++){let Bt=vt[St],Yt=r.convert(Bt.format,Bt.colorSpace),Dt=r.convert(Bt.type),F=w(Bt.internalFormat,Yt,Dt,Bt.normalized,Bt.colorSpace);gt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt(A),F,A.width,A.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt(A),F,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,F,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xt(E,A,X){let vt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let St=i.get(A.depthTexture);St.__renderTarget=A;let Bt=vt?A.depthTexture.image[0]:A.depthTexture.image;(!St.__webglTexture||Bt.width!==A.width||Bt.height!==A.height)&&(Bt.width=A.width,Bt.height=A.height,A.depthTexture.needsUpdate=!0),vt?D(A.depthTexture,0):ht(A.depthTexture,0);let Yt=St.__webglTexture,Dt=lt(A),F=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,ot=A.depthTexture.format===Es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===vs)gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,F,Yt,0,Dt):n.framebufferTexture2D(n.FRAMEBUFFER,ot,F,Yt,0);else if(A.depthTexture.format===Es)gt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,F,Yt,0,Dt):n.framebufferTexture2D(n.FRAMEBUFFER,ot,F,Yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(E){let A=i.get(E),X=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){let vt=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){let St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=vt}if(E.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let vt=0;vt<6;vt++)xt(A.__webglFramebuffer[vt],E,vt);else E.texture.mipmaps.length>0?xt(A.__webglFramebuffer[0],E,0):xt(A.__webglFramebuffer,E,0);else if(X){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=n.createRenderbuffer(),Wt(A.__webglDepthbuffer[vt],E,!1);else{let St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=A.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Bt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Wt(A.__webglDepthbuffer,E,!1);else{let St=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Bt),n.framebufferRenderbuffer(n.FRAMEBUFFER,St,n.RENDERBUFFER,Bt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(E,A,X){let vt=i.get(E);A!==void 0&&te(vt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&J(E)}function kt(E){let A=E.texture,X=i.get(E),vt=i.get(A);E.addEventListener("dispose",B),I(E);let St=E.textures,Bt=E.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=A.version,a.memory.textures++),Bt){X.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps.length>0){X.__webglFramebuffer[Dt]=[];for(let F=0;F<A.mipmaps.length;F++)X.__webglFramebuffer[Dt][F]=n.createFramebuffer()}else X.__webglFramebuffer[Dt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)X.__webglFramebuffer[Dt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let Dt=0,F=St.length;Dt<F;Dt++){let ot=i.get(St[Dt]);ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&gt(E)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Dt=0;Dt<St.length;Dt++){let F=St[Dt];X.__webglColorRenderbuffer[Dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Dt]);let ot=r.convert(F.format,F.colorSpace),Rt=r.convert(F.type),L=w(F.internalFormat,ot,Rt,F.normalized,F.colorSpace,E.isXRRenderTarget===!0),G=lt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,G,L,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,X.__webglColorRenderbuffer[Dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(X.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),V(n.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)te(X.__webglFramebuffer[Dt][F],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,F);else te(X.__webglFramebuffer[Dt],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Yt){for(let Dt=0,F=St.length;Dt<F;Dt++){let ot=St[Dt],Rt=i.get(ot),L=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,Rt.__webglTexture),V(L,ot),te(X.__webglFramebuffer,E,ot,n.COLOR_ATTACHMENT0+Dt,L,0),M(ot)&&_(L)}e.unbindTexture()}else{let Dt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Dt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Dt,vt.__webglTexture),V(Dt,A),A.mipmaps.length>0)for(let F=0;F<A.mipmaps.length;F++)te(X.__webglFramebuffer[F],E,A,n.COLOR_ATTACHMENT0,Dt,F);else te(X.__webglFramebuffer,E,A,n.COLOR_ATTACHMENT0,Dt,0);M(A)?_(Dt):A.mipmaps.length>0&&n.texParameteri(Dt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&J(E)}function R(E){let A=E.textures;for(let X=0,vt=A.length;X<vt;X++){let St=A[X];if(M(St)&&St.mipmapsAutoUpdate===!0){let Bt=b(E),Yt=i.get(St).__webglTexture;e.bindTexture(Bt,Yt),_(Bt),e.unbindTexture()}}}let It=[];function rt(E){if(E.samples>0){if(gt(E)===!1){let A=E.textures,X=E.width,vt=E.height,St=n.COLOR_BUFFER_BIT,Bt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(E),Dt=A.length>1;if(Dt)for(let ot=0;ot<A.length;ot++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let ot=0;ot<A.length;ot++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(St|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(St|=n.STENCIL_BUFFER_BIT)),Dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[ot]);let Rt=i.get(A[ot]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Rt,0)}n.blitFramebuffer(0,0,X,vt,0,0,X,vt,St,n.NEAREST),c===!0&&(It.length=0,It.push(n.COLOR_ATTACHMENT0+ot),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&It.push(Bt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Dt)for(let ot=0;ot<A.length;ot++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[ot]);let Rt=i.get(A[ot]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ot,n.TEXTURE_2D,Rt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let A=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function lt(E){return Math.min(s.maxSamples,E.samples)}function gt(E){let A=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Jt(E){let A=a.render.frame;h.get(E)!==A&&(h.set(E,A),E.update())}function Vt(E,A){let X=E.colorSpace,vt=E.format,St=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||X!==ja&&X!==li&&(Ze.getTransfer(X)===dn?(vt!==ci||St!==Ei)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",X)),A}function Et(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Lt,this.resetTextureUnits=yt,this.getTextureUnits=Ut,this.setTextureUnits=st,this.setTexture2D=ht,this.setTexture2DArray=ct,this.setTexture3D=Pt,this.setTextureCube=D,this.rebindTextures=Mt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=te,this.useMultisampledRTT=gt,this.dispose=j}function xx(n,t){function e(i,s=li){let r,a=Ze.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$c)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return n.BYTE;if(i===$h)return n.SHORT;if(i===ba)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===eu)return n.RGB;if(i===ci)return n.RGBA;if(i===vs)return n.DEPTH_COMPONENT;if(i===Es)return n.DEPTH_STENCIL;if(i===wa)return n.RED;if(i===Jc)return n.RED_INTEGER;if(i===vr)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===tl)return n.RGBA_INTEGER;if(i===xo||i===vo||i===yo||i===_o)if(a===dn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===al||i===ol||i===cl||i===ll||i===Mo||i===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===al)return a===dn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml||i===bl||i===wl||i===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ul)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ml)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_l)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return a===dn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Tl||i===Al||i===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Tl)return a===dn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Rl||i===bo||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new so(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends ys{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Mu,g={},y=e.getContextAttributes(),M=null,_=null,b=[],w=[],v=new ke,T=null,I=null,P=new kn;P.viewport=new an;let O=new kn;O.viewport=new an;let B=[P,O],z=new qc,W=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ht=b[U];return ht===void 0&&(ht=new xa,b[U]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(U){let ht=b[U];return ht===void 0&&(ht=new xa,b[U]=ht),ht.getGripSpace()},this.getHand=function(U){let ht=b[U];return ht===void 0&&(ht=new xa,b[U]=ht),ht.getHandSpace()};function pt(U){let ht=w.indexOf(U.inputSource);if(ht===-1)return;let ct=b[ht];ct!==void 0&&(ct.update(U.inputSource,U.frame,l||a),ct.dispatchEvent({type:U.type,data:U.inputSource}))}function N(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",it);for(let U=0;U<b.length;U++){let ht=w[U];ht!==null&&(w[U]=null,b[U].disconnect(ht))}W=null,j=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),I!==null){let U=I.camera;U.fov=I.fov,U.zoom=I.zoom,U.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",N),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Pt=null,D=null;y.depth&&(D=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?Es:vs,Pt=y.stencil?kr:os);let S={colorFormat:e.RGBA8,depthFormat:D,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(S),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new wi(f.textureWidth,f.textureHeight,{format:ci,type:Ei,depthTexture:new Hs(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new wi(d.framebufferWidth,d.framebufferHeight,{format:ci,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(U){for(let ht=0;ht<U.removed.length;ht++){let ct=U.removed[ht],Pt=w.indexOf(ct);Pt>=0&&(w[Pt]=null,b[Pt].disconnect(ct))}for(let ht=0;ht<U.added.length;ht++){let ct=U.added[ht],Pt=w.indexOf(ct);if(Pt===-1){for(let S=0;S<b.length;S++)if(S>=w.length){w.push(ct),Pt=S;break}else if(w[S]===null){w[S]=ct,Pt=S;break}if(Pt===-1)break}let D=b[Pt];D&&D.connect(ct)}}function nt(U,ht){ht===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ht.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let ht=U.near,ct=U.far;m.texture!==null&&(m.depthNear>0&&(ht=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),z.near=O.near=P.near=ht,z.far=O.far=P.far=ct,(W!==z.near||j!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,j=z.far),z.layers.mask=U.layers.mask|6,P.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Pt=U.parent,D=z.cameras;nt(z,Pt);for(let S=0;S<D.length;S++)nt(D[S],Pt);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&U.isPerspectiveCamera&&(I={camera:U,fov:U.fov,zoom:U.zoom}),yt(U,z,Pt)};function yt(U,ht,ct){ct===null?U.matrix.copy(ht.matrixWorld):(U.matrix.copy(ct.matrixWorld),U.matrix.invert(),U.matrix.multiply(ht.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ht.projectionMatrix),U.projectionMatrixInverse.copy(ht.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Cc*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(U){c=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(U){return g[U]};let Ut=null;function st(U,ht){if(h=ht.getViewerPose(l||a),p=ht,h!==null){let ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Pt=!1;ct.length!==z.cameras.length&&(z.cameras.length=0,Pt=!0);for(let H=0;H<ct.length;H++){let V=ct[H],Z=null;if(d!==null)Z=d.getViewport(V);else{let Ft=u.getViewSubImage(f,V);Z=Ft.viewport,H===0&&(t.setRenderTargetTextures(_,Ft.colorTexture,Ft.depthStencilTexture),t.setRenderTarget(_))}let ft=B[H];ft===void 0&&(ft=new kn,ft.layers.enable(H),ft.viewport=new an,B[H]=ft),ft.matrix.fromArray(V.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(V.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Z.x,Z.y,Z.width,Z.height),H===0&&(z.matrix.copy(ft.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pt===!0&&z.cameras.push(ft)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let H=u.getDepthInformation(ct[0]);H&&H.isValid&&H.texture&&m.init(H,s.renderState)}if(D&&D.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let H=0;H<ct.length;H++){let V=ct[H].camera;if(V){let Z=g[V];Z||(Z=new so,g[V]=Z);let ft=u.getCameraImage(V);Z.sourceTexture=ft}}}}for(let ct=0;ct<b.length;ct++){let Pt=w[ct],D=b[ct];Pt!==null&&D!==void 0&&D.update(Pt,ht,l||a)}Ut&&Ut(U,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),p=null}let Lt=new Ud;Lt.setAnimationLoop(st),this.setAnimationLoop=function(U){Ut=U},this.dispose=function(){}}},_x=new Ne,Xd=new De;Xd.set(-1,0,0,0,1,0,0,0,1);function Mx(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,cu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(_x.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bx(n,t,e,i){let s={},r={};function a(y,M){let _=M.program;i.uniformBlockBinding(y,_,s[y.id])}function o(y,M){let _=s[y.id];_===void 0&&(p(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let M=n.createBuffer(),_=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,v=_.length;w<v;w++){let T=_[w];if(Array.isArray(T))for(let I=0,P=T.length;I<P;I++)h(T[I],w,I,b);else h(T,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,_,b){if(f(y,M,_,b)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let I=0;I<v.length;I++){let P=v[I],O=x(P,!0);u(P,y.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function u(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function f(y,M,_,b){let w=y.value,v=M+"_"+_;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);let T=b[v],I=!1;for(let P=0;P<w.length;P++)d(w[P],T,P)===!0&&(I=!0);return I}return d(w,b,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let b=M[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,b=16;for(let v=0,T=M.length;v<T;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let P=0,O=I.length;P<O;P++){let B=I[P],z=Array.isArray(B.value)?B.value:[B.value],W=Array.isArray(M[v])||Array.isArray(B.value),j=_;for(let N=0,it=z.length;N<it;N++){let nt=z[N],yt=x(nt,W),Ut=_%b,st=Ut%yt.boundary,Lt=Ut+st;_+=st,Lt!==0&&b-Lt<yt.storage&&(_+=b-Lt),N===0&&(j=_),_+=yt.storage}let pt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new pt((_-j)/Float32Array.BYTES_PER_ELEMENT),B.__offset=j}}let w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function x(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function Sx(){return Cs===null&&(Cs=new as(wx,16,16,vr,mi),Cs.name="DFG_LUT",Cs.minFilter=yn,Cs.magFilter=yn,Cs.wrapS=ms,Cs.wrapT=ms,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var Nl=class{constructor(t={}){let{canvas:e=ad(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=d,m=new Set([tl,Qc,Jc]),g=new Set([Ei,os,ba,kr,Zc,$c]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,v=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,O=!1,B=null,z=null,W=null,j=null;this._outputColorSpace=qn;let pt=0,N=0,it=null,nt=-1,yt=null,Ut=new an,st=new an,Lt=null,U=new Kt(0),ht=0,ct=e.width,Pt=e.height,D=1,S=null,k=null,H=new an(0,0,ct,Pt),V=new an(0,0,ct,Pt),Z=!1,ft=new bs,Ft=new kc,zt=!1,Gt=!1,te=new Ne,Wt=new Q,xt=new an,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function kt(){return it===null?D:1}let R=i;function It(C,$){return e.getContext(C,$)}let rt,lt,gt,Jt,Vt,Et,E,A,X,vt,St,Bt,Yt,Dt,F,ot,Rt,L,G,dt,At,Y,tt;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",qt,!1),R===null){let $="webgl2";if(R=It($,C),R===null)throw It($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(C){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Ie("WebGLRenderer: "+C.message),C}function jt(){rt=new Ug(R),rt.init(),At=new xx(R,rt),lt=new Sg(R,rt,t,At),gt=new mx(R,rt),lt.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),z=R.createFramebuffer(),W=R.createFramebuffer(),j=R.createFramebuffer(),Jt=new Og(R),Vt=new ex,Et=new gx(R,rt,gt,Vt,lt,At,Jt),E=new Dg(P),A=new F0(R),Y=new bg(R,A),X=new Ng(R,A,Jt,Y),vt=new Bg(R,X,A,Y,Jt),L=new zg(R,lt,Et),F=new Tg(Vt),St=new tx(P,E,rt,lt,Y,F),Bt=new Mx(P,Vt),Yt=new ix,Dt=new lx(rt),Rt=new Mg(P,E,gt,vt,p,c),ot=new px(P,vt,lt),tt=new bx(R,Jt,lt,gt),G=new wg(R,rt,Jt),dt=new Fg(R,rt,Jt),Jt.programs=St.programs,P.capabilities=lt,P.extensions=rt,P.properties=Vt,P.renderLists=Yt,P.shadowMap=ot,P.state=gt,P.info=Jt}x!==Ei&&(I=new Vg(x,e.width,e.height,o,s,r));let Ct=new bu(P,R);this.xr=Ct,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=rt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=rt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C===void 0||C===D||(D=C,this.setSize(ct,Pt,!1))},this.getSize=function(C){return C.set(ct,Pt)},this.setSize=function(C,$,wt=!0){if(Ct.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=C,Pt=$,e.width=Math.floor(C*D),e.height=Math.floor($*D),wt===!0&&(e.style.width=C+"px",e.style.height=$+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(ct*D,Pt*D).floor()},this.setDrawingBufferSize=function(C,$,wt){ct=C,Pt=$,D=wt,e.width=Math.floor(C*wt),e.height=Math.floor($*wt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(x===Ei){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Ut)},this.getViewport=function(C){return C.copy(H)},this.setViewport=function(C,$,wt,mt){C.isVector4?H.set(C.x,C.y,C.z,C.w):H.set(C,$,wt,mt),gt.viewport(Ut.copy(H).multiplyScalar(kt()).round())},this.getScissor=function(C){return C.copy(V)},this.setScissor=function(C,$,wt,mt){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,$,wt,mt),gt.scissor(st.copy(V).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(C){gt.setScissorTest(Z=C)},this.setOpaqueSort=function(C){S=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,wt=!0){let mt=0;if(C){let _t=!1;if(it!==null){let se=it.texture.format;_t=m.has(se)}if(_t){let se=it.texture.type,_e=g.has(se),ae=Rt.getClearColor(),de=Rt.getClearAlpha(),Ce=ae.r,Pe=ae.g,He=ae.b;_e?(y[0]=Ce,y[1]=Pe,y[2]=He,y[3]=de,R.clearBufferuiv(R.COLOR,0,y)):(M[0]=Ce,M[1]=Pe,M[2]=He,M[3]=de,R.clearBufferiv(R.COLOR,0,M))}else mt|=R.COLOR_BUFFER_BIT}$&&(mt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),wt&&(mt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),mt!==0&&R.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),I!==null&&I.dispose(),Rt.dispose(),Yt.dispose(),Dt.dispose(),Et.dispose(),Vt.dispose(),E.dispose(),vt.dispose(),X.dispose(),Y.dispose(),tt.dispose(),St.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",ge),Ct.removeEventListener("sessionend",Fe),Ke.stop()};function Xt(C){C.preventDefault(),au("WebGLRenderer: Context Lost."),O=!0}function ne(){au("WebGLRenderer: Context Restored."),O=!1;let C=Jt.autoReset,$=ot.enabled,wt=ot.autoUpdate,mt=ot.needsUpdate,_t=ot.type;jt(),Jt.autoReset=C,ot.enabled=$,ot.autoUpdate=wt,ot.needsUpdate=mt,ot.type=_t}function qt(C){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let $=C.target;$.removeEventListener("dispose",le),he($)}function he(C){Nt(C),Vt.remove(C)}function Nt(C){let $=Vt.get(C).programs;$!==void 0&&($.forEach(function(wt){St.releaseProgram(wt)}),(C.isShaderMaterial||C.isNodeMaterial)&&St.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,wt,mt,_t,se){$===null&&($=J);let _e=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,ae=ii(C,$,wt,mt,_t);gt.setMaterial(mt,_e);let de=wt.index,Ce=1;if(mt.wireframe===!0){if(de=X.getWireframeAttribute(wt),de===void 0)return;Ce=2}let Pe=wt.drawRange,He=wt.attributes.position,be=Pe.start*Ce,Oe=(Pe.start+Pe.count)*Ce;se!==null&&(be=Math.max(be,se.start*Ce),Oe=Math.min(Oe,(se.start+se.count)*Ce)),de!==null?(be=Math.max(be,0),Oe=Math.min(Oe,de.count)):He!=null&&(be=Math.max(be,0),Oe=Math.min(Oe,He.count));let wn=Oe-be;if(wn<0||wn===1/0)return;Y.setup(_t,mt,ae,wt,de);let hn,un=G;if(de!==null&&(hn=A.get(de),un=dt,un.setIndex(hn)),_t.isMesh)mt.wireframe===!0?(gt.setLineWidth(mt.wireframeLinewidth*kt()),un.setMode(R.LINES)):un.setMode(R.TRIANGLES);else if(_t.isLine){let si=mt.linewidth;si===void 0&&(si=1),gt.setLineWidth(si*kt()),_t.isLineSegments?un.setMode(R.LINES):_t.isLineLoop?un.setMode(R.LINE_LOOP):un.setMode(R.LINE_STRIP)}else _t.isPoints?un.setMode(R.POINTS):_t.isSprite&&un.setMode(R.TRIANGLES);if(_t.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))un.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let si=_t._multiDrawStarts,Me=_t._multiDrawCounts,fi=_t._multiDrawCount,en=de?A.get(de).bytesPerElement:1,Ds=Vt.get(mt).currentProgram.getUniforms();for(let ri=0;ri<fi;ri++)Ds.setValue(R,"_gl_DrawID",ri),un.render(si[ri]/en,Me[ri])}else if(_t.isInstancedMesh)un.renderInstances(be,wn,_t.count);else if(wt.isInstancedBufferGeometry){let si=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Me=Math.min(wt.instanceCount,si);un.renderInstances(be,wn,Me)}else un.render(be,wn)};function Zt(C,$,wt,mt){B!==null&&C.isNodeMaterial&&B.setObject(mt,C),zt===!0&&F.setState(C,wt,!1),C.transparent===!0&&C.side===Ye&&C.forceSinglePass===!1?(C.side=pi,C.needsUpdate=!0,sn(C,$,mt),C.side=dr,C.needsUpdate=!0,sn(C,$,mt),C.side=Ye):sn(C,$,mt)}this.compile=function(C,$,wt=null){wt===null&&(wt=C),B!==null&&B.renderStart(C,$,wt),w=Dt.get(wt),w.init($),T.push(w),wt.traverseVisible(function(_t){_t.isLight&&_t.layers.test($.layers)&&(w.pushLight(_t),_t.castShadow&&w.pushShadow(_t))}),C!==wt&&C.traverseVisible(function(_t){_t.isLight&&_t.layers.test($.layers)&&(w.pushLight(_t),_t.castShadow&&w.pushShadow(_t))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Gt=this.localClippingEnabled,zt=F.init(this.clippingPlanes,Gt),zt===!0&&F.setGlobalState(this.clippingPlanes,$),B!==null&&ot.render(w.state.shadowsArray,wt,$);let mt=new Set;return C.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let se=_t.material;if(se)if(Array.isArray(se))for(let _e=0;_e<se.length;_e++){let ae=se[_e];Zt(ae,wt,$,_t),mt.add(ae)}else Zt(se,wt,$,_t),mt.add(se)}),w=T.pop(),B!==null&&B.renderEnd(),mt},this.compileAsync=function(C,$,wt=null){let mt=this.compile(C,$,wt);return new Promise(_t=>{function se(){if(mt.forEach(function(_e){let de=Vt.get(_e).currentProgram;(de===void 0||de.isReady())&&mt.delete(_e)}),mt.size===0){_t(C);return}setTimeout(se,10)}rt.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ie=null;function we(C){ie&&ie(C)}function ge(){Ke.stop()}function Fe(){Ke.start()}let Ke=new Ud;Ke.setAnimationLoop(we),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(C){ie=C,Ct.setAnimationLoop(C),C===null?Ke.stop():Ke.start()},Ct.addEventListener("sessionstart",ge),Ct.addEventListener("sessionend",Fe),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;B!==null&&B.renderStart(C,$);let wt=Ct.enabled===!0&&Ct.isPresenting===!0,mt=I!==null&&(it===null||wt)&&I.begin(P,it);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera($),$=Ct.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,$,it),w=Dt.get(C,T.length),w.init($),w.state.textureUnits=Et.getTextureUnits(),T.push(w),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Ft.setFromArrayCamera($):ft.setFromProjectionMatrix(te,Gi,$.reversedDepth),Gt=this.localClippingEnabled,zt=F.init(this.clippingPlanes,Gt),b=Yt.get(C,v.length),b.init(),v.push(b),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let _e=P.xr.getDepthSensingMesh();_e!==null&&On(_e,$,-1/0,P.sortObjects)}On(C,$,0,P.sortObjects),b.finish(),B!==null&&B.updateLights(w.state.lightsArray),P.sortObjects===!0&&b.sort(S,k),Mt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Mt&&Rt.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),zt===!0&&F.beginShadows();let _t=w.state.shadowsArray;if(ot.render(_t,C,$),zt===!0&&F.endShadows(),(mt&&I.hasRenderPass())===!1){let _e=b.opaque,ae=b.transmissive;if(w.setupLights(),$.isArrayCamera){let de=$.cameras;if(ae.length>0)for(let Ce=0,Pe=de.length;Ce<Pe;Ce++){let He=de[Ce];ue(_e,ae,C,He)}Mt&&Rt.render(C);for(let Ce=0,Pe=de.length;Ce<Pe;Ce++){let He=de[Ce];jn(b,C,He,He.viewport)}}else ae.length>0&&ue(_e,ae,C,$),Mt&&Rt.render(C),jn(b,C,$)}it!==null&&N===0&&(Et.updateMultisampleRenderTarget(it),Et.updateRenderTargetMipmap(it)),mt&&I.end(P),C.isScene===!0&&C.onAfterRender(P,C,$),Y.resetDefaultState(),nt=-1,yt=null,T.pop(),T.length>0?(w=T[T.length-1],Et.setTextureUnits(w.state.textureUnits),zt===!0&&F.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,B!==null&&B.renderEnd()};function On(C,$,wt,mt){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)wt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let _e=$.isArrayCamera?Ft:ft;if(!C.frustumCulled||C.intersectsFrustum(_e)){mt&&xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(te);let ae=vt.update(C),de=C.material;de.visible&&b.push(C,ae,de,wt,xt.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){let _e=$.isArrayCamera?Ft:ft;if(!C.frustumCulled||C.intersectsFrustum(_e)){let ae=vt.update(C),de=C.material;if(mt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),xt.copy(C.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),xt.copy(ae.boundingSphere.center)),xt.applyMatrix4(C.matrixWorld).applyMatrix4(te)),Array.isArray(de)){let Ce=ae.groups;for(let Pe=0,He=Ce.length;Pe<He;Pe++){let be=Ce[Pe],Oe=de[be.materialIndex];Oe&&Oe.visible&&b.push(C,ae,Oe,wt,xt.z,be,$)}}else de.visible&&b.push(C,ae,de,wt,xt.z,null,$)}}}let se=C.children;for(let _e=0,ae=se.length;_e<ae;_e++)On(se[_e],$,wt,mt)}function jn(C,$,wt,mt){let{opaque:_t,transmissive:se,transparent:_e}=C;w.setupLightsView(wt),zt===!0&&F.setGlobalState(P.clippingPlanes,wt),mt&&gt.viewport(Ut.copy(mt)),_t.length>0&&Ji(_t,$,wt),se.length>0&&Ji(se,$,wt),_e.length>0&&Ji(_e,$,wt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function ue(C,$,wt,mt){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[mt.id]===void 0){let be=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[mt.id]=new wi(1,1,{generateMipmaps:!0,type:be?mi:Ei,minFilter:Bn,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let se=w.state.transmissionRenderTarget[mt.id],_e=mt.viewport||Ut;se.setSize(_e.z*P.transmissionResolutionScale,_e.w*P.transmissionResolutionScale);let ae=P.getRenderTarget(),de=P.getActiveCubeFace(),Ce=P.getActiveMipmapLevel();P.setRenderTarget(se),P.getClearColor(U),ht=P.getClearAlpha(),ht<1&&P.setClearColor(16777215,.5),P.clear(),Mt&&Rt.render(wt);let Pe=P.toneMapping;P.toneMapping=As;let He=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),w.setupLightsView(mt),zt===!0&&F.setGlobalState(P.clippingPlanes,mt),Ji(C,wt,mt),Et.updateMultisampleRenderTarget(se),Et.updateRenderTargetMipmap(se),rt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Oe=0,wn=$.length;Oe<wn;Oe++){let hn=$[Oe],{object:un,geometry:si,material:Me,group:fi}=hn;if(Me.side===Ye&&un.layers.test(mt.layers)){let en=Me.side;Me.side=pi,Me.needsUpdate=!0,Hn(un,wt,mt,si,Me,fi),Me.side=en,Me.needsUpdate=!0,be=!0}}be===!0&&(Et.updateMultisampleRenderTarget(se),Et.updateRenderTargetMipmap(se))}P.setRenderTarget(ae,de,Ce),P.setClearColor(U,ht),He!==void 0&&(mt.viewport=He),P.toneMapping=Pe}function Ji(C,$,wt){let mt=$.isScene===!0?$.overrideMaterial:null;for(let _t=0,se=C.length;_t<se;_t++){let _e=C[_t],{object:ae,geometry:de,group:Ce}=_e,Pe=_e.material;Pe.allowOverride===!0&&mt!==null&&(Pe=mt),ae.layers.test(wt.layers)&&Hn(ae,$,wt,de,Pe,Ce)}}function Hn(C,$,wt,mt,_t,se){B!==null&&_t.isNodeMaterial&&B.setObject(C,_t),C.onBeforeRender(P,$,wt,mt,_t,se),C.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),_t.onBeforeRender(P,$,wt,mt,C,se),_t.transparent===!0&&_t.side===Ye&&_t.forceSinglePass===!1?(_t.side=pi,_t.needsUpdate=!0,P.renderBufferDirect(wt,$,mt,_t,C,se),_t.side=dr,_t.needsUpdate=!0,P.renderBufferDirect(wt,$,mt,_t,C,se),_t.side=Ye):P.renderBufferDirect(wt,$,mt,_t,C,se),C.onAfterRender(P,$,wt,mt,_t,se)}function Ot(C){let $=0;for(let wt of C)wt.texture!==null&&$++;return $}function sn(C,$,wt){$.isScene!==!0&&($=J);let mt=Vt.get(C),_t=w.state.lights,se=w.state.shadowsArray,_e=_t.state.version,ae=St.getParameters(C,_t.state,se,$,wt,w.state.lightProbeGridArray),de=St.getProgramCacheKey(ae),Ce=mt.programs;mt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,mt.fog=$.fog;let Pe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;mt.envMap=E.get(C.envMap||mt.environment,Pe),mt.envMapRotation=mt.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Ce===void 0&&(C.addEventListener("dispose",le),Ce=new Map,mt.programs=Ce,mt.programVariants=new Map);let He=Ce.get(de);if(He!==void 0){if(mt.currentProgram===He&&mt.lightsStateVersion===_e)return ni(C,ae),He}else ae.uniforms=St.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,wt,ae),C.onBeforeCompile(ae,P),He=St.acquireProgram(ae,de),Ce.set(de,He),mt.uniforms=ae.uniforms;let be=mt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(be.clippingPlanes=F.uniform),ni(C,ae),mt.needsLights=nr(C),mt.lightsStateVersion=_e,mt.needsLights&&(be.ambientLightColor.value=_t.state.ambient,be.sunLights.value=_t.state.sun,be.sunLightShadows.value=_t.state.sunShadow,be.directionalLights.value=_t.state.directional,be.directionalLightShadows.value=_t.state.directionalShadow,be.spotLights.value=_t.state.spot,be.spotLightShadows.value=_t.state.spotShadow,be.rectAreaLights.value=_t.state.rectArea,be.ltc_1.value=_t.state.rectAreaLTC1,be.ltc_2.value=_t.state.rectAreaLTC2,be.pointLights.value=_t.state.point,be.pointLightShadows.value=_t.state.pointShadow,be.hemisphereLights.value=_t.state.hemi,be.sunShadowMatrix.value=_t.state.sunShadowMatrix,be.sunShadowCascade.value=_t.state.sunShadowCascade,be.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,be.spotLightMatrix.value=_t.state.spotLightMatrix,be.spotLightMap.value=_t.state.spotLightMap,be.pointShadowMatrix.value=_t.state.pointShadowMatrix),mt.numLightProbeGrids=Ot(w.state.lightProbeGridArray),mt.currentProgram=He,mt.uniformsList=null,He}function ti(C,$,wt,mt,_t){let se=Vt.get(C),_e=se.currentProgram.id+","+mt+","+_t,ae=se.programVariants.get(_e);return ae===void 0?(ae=sn(C,$,wt),se.programVariants.set(_e,ae)):(se.currentProgram=ae,se.uniformsList=null,se.outputColorSpace=mt,se.toneMapping=_t),ae}function ei(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=Ta.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function ni(C,$){let wt=Vt.get(C);wt.outputColorSpace=$.outputColorSpace,wt.batching=$.batching,wt.batchingColor=$.batchingColor,wt.instancing=$.instancing,wt.instancingColor=$.instancingColor,wt.instancingMorph=$.instancingMorph,wt.skinning=$.skinning,wt.morphTargets=$.morphTargets,wt.morphNormals=$.morphNormals,wt.morphColors=$.morphColors,wt.morphTargetsCount=$.morphTargetsCount,wt.numClippingPlanes=$.numClippingPlanes,wt.numIntersection=$.numClipIntersection,wt.vertexAlphas=$.vertexAlphas,wt.vertexTangents=$.vertexTangents,wt.toneMapping=$.toneMapping}function ii(C,$,wt,mt,_t){$.isScene!==!0&&($=J),Et.resetTextureUnits();let se=$.fog,_e=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial?$.environment:null,ae=it===null?P.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Ze.workingColorSpace,de=mt.isMeshStandardMaterial||mt.isMeshLambertMaterial&&!mt.envMap||mt.isMeshPhongMaterial&&!mt.envMap,Ce=E.get(mt.envMap||_e,de),Pe=mt.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,He=!!wt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),be=!!wt.morphAttributes.position,Oe=!!wt.morphAttributes.normal,wn=!!wt.morphAttributes.color,hn=As;mt.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(hn=P.toneMapping);let un=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,si=un!==void 0?un.length:0,Me=Vt.get(mt),fi=w.state.lights;if(zt===!0&&(Gt===!0||C!==yt)){let at=C===yt&&mt.id===nt;F.setState(mt,C,at)}let en=!1,Ds=!1;mt.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==fi.state.version||_t.isBatchedMesh&&Me.batching===!1||!_t.isBatchedMesh&&Me.batching===!0||_t.isBatchedMesh&&Me.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&Me.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&Me.instancing===!1||!_t.isInstancedMesh&&Me.instancing===!0||_t.isSkinnedMesh&&Me.skinning===!1||!_t.isSkinnedMesh&&Me.skinning===!0||_t.isInstancedMesh&&Me.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Me.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Me.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Me.instancingMorph===!1&&_t.morphTexture!==null||Me.envMap!==Ce||mt.fog===!0&&Me.fog!==se||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==F.numPlanes||Me.numIntersection!==F.numIntersection)||Me.vertexAlphas!==Pe||Me.vertexTangents!==He||Me.morphTargets!==be||Me.morphNormals!==Oe||Me.morphColors!==wn||Me.morphTargetsCount!==si||Me.numLightProbeGrids!==Ot(w.state.lightProbeGridArray)?en=!0:(Me.outputColorSpace!==ae||Me.toneMapping!==hn)&&(Ds=!0):(en=!0,Me.__version=mt.version);let ri=Me.currentProgram;(en===!0||Ds===!0)&&(ri=Ds===!0?ti(mt,$,_t,ae,hn):sn(mt,$,_t),B&&mt.isNodeMaterial&&B.onUpdateProgram(mt,ri,Me));let ir=!1,us=!1,fs=!1,je=ri.getUniforms(),q=Me.uniforms;if(gt.useProgram(ri.program)&&(ir=!0,us=!0,fs=!0),mt.id!==nt&&(nt=mt.id,us=!0),ir||yt!==C){gt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),je.setValue(R,"projectionMatrix",C.projectionMatrix),je.setValue(R,"viewMatrix",C.matrixWorldInverse);let ut=je.map.cameraPosition;ut!==void 0&&ut.setValue(R,Wt.setFromMatrixPosition(C.matrixWorld)),lt.logarithmicDepthBuffer&&je.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&je.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),yt!==C&&(yt=C,us=!0,fs=!0)}if(Me.needsLights&&(fi.state.sunShadowMap.length>0&&je.setValue(R,"sunShadowMap",fi.state.sunShadowMap,Et),fi.state.directionalShadowMap.length>0&&je.setValue(R,"directionalShadowMap",fi.state.directionalShadowMap,Et),fi.state.spotShadowMap.length>0&&je.setValue(R,"spotShadowMap",fi.state.spotShadowMap,Et),fi.state.pointShadowMap.length>0&&je.setValue(R,"pointShadowMap",fi.state.pointShadowMap,Et)),_t.isSkinnedMesh){je.setOptional(R,_t,"bindMatrix"),je.setOptional(R,_t,"bindMatrixInverse");let at=_t.skeleton;at&&(at.boneTexture===null&&at.computeBoneTexture(),je.setValue(R,"boneTexture",at.boneTexture,Et))}_t.isBatchedMesh&&(je.setOptional(R,_t,"batchingTexture"),je.setValue(R,"batchingTexture",_t._matricesTexture,Et),je.setOptional(R,_t,"batchingIdTexture"),je.setValue(R,"batchingIdTexture",_t._indirectTexture,Et),je.setOptional(R,_t,"batchingColorTexture"),_t._colorsTexture!==null&&je.setValue(R,"batchingColorTexture",_t._colorsTexture,Et));let et=wt.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&L.update(_t,wt,ri),(us||Me.receiveShadow!==_t.receiveShadow)&&(Me.receiveShadow=_t.receiveShadow,je.setValue(R,"receiveShadow",_t.receiveShadow)),(mt.isMeshStandardMaterial||mt.isMeshLambertMaterial||mt.isMeshPhongMaterial)&&mt.envMap===null&&$.environment!==null&&(q.envMapIntensity.value=$.environmentIntensity),q.dfgLUT!==void 0&&(q.dfgLUT.value=Sx()),us){if(je.setValue(R,"toneMappingExposure",P.toneMappingExposure),Me.needsLights&&Qi(q,fs),se&&mt.fog===!0&&Bt.refreshFogUniforms(q,se),Bt.refreshMaterialUniforms(q,mt,D,Pt,w.state.transmissionRenderTarget[C.id]),Me.needsLights&&Me.numLightProbeGrids>0){let at=_,ut=0;for(let bt of w.state.lightProbeGridArray)bt.texture!==null&&(at.textures[ut]=bt.texture,at.min[ut]=bt.boundingBox.min,at.max[ut]=bt.boundingBox.max,at.resolution[ut]=bt.resolution,at.intensity[ut]=bt.intensity,ut++);for(let bt in at)at[bt].length=ut;q.probesSH.value=at.textures,q.probesMin.value=at.min,q.probesMax.value=at.max,q.probesResolution.value=at.resolution,q.probesIntensity.value=at.intensity}Ta.upload(R,ei(Me),q,Et)}if(mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(Ta.upload(R,ei(Me),q,Et),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&je.setValue(R,"center",_t.center),je.setValue(R,"modelViewMatrix",_t.modelViewMatrix),je.setValue(R,"normalMatrix",_t.normalMatrix),je.setValue(R,"modelMatrix",_t.matrixWorld),mt.uniformsGroups!==void 0){let at=mt.uniformsGroups;for(let ut=0,bt=at.length;ut<bt;ut++){let Tt=at[ut];tt.update(Tt,ri),tt.bind(Tt,ri)}}return ri}function Qi(C,$){C.ambientLightColor.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function nr(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return pt},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(C,$,wt){let mt=Vt.get(C);mt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,mt.__autoAllocateDepthBuffer===!1&&(mt.__useRenderToTexture=!1),Vt.get(C.texture).__webglTexture=$,Vt.get(C.depthTexture).__webglTexture=mt.__autoAllocateDepthBuffer?void 0:wt,mt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let wt=Vt.get(C);wt.__webglFramebuffer=$,wt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,wt=0){it=C,pt=$,N=wt;let mt=null,_t=!1,se=!1;if(C){let ae=Vt.get(C);if(ae.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(R.FRAMEBUFFER,ae.__webglFramebuffer),Ut.copy(C.viewport),st.copy(C.scissor),Lt=C.scissorTest,gt.viewport(Ut),gt.scissor(st),gt.setScissorTest(Lt),nt=-1;return}else if(ae.__webglFramebuffer===void 0)Et.setupRenderTarget(C);else if(ae.__hasExternalTextures)Et.rebindTextures(C,Vt.get(C.texture).__webglTexture,Vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Pe=C.depthTexture;if(ae.__boundDepthTexture!==Pe){if(Pe!==null&&Vt.has(Pe)&&(C.width!==Pe.image.width||C.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(C)}}let de=C.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(se=!0);let Ce=Vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ce[$])?mt=Ce[$][wt]:mt=Ce[$],_t=!0):C.samples>0&&Et.useMultisampledRTT(C)===!1?mt=Vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Ce)?mt=Ce[wt]:mt=Ce,Ut.copy(C.viewport),st.copy(C.scissor),Lt=C.scissorTest}else Ut.copy(H).multiplyScalar(D).round(),st.copy(V).multiplyScalar(D).round(),Lt=Z;if(wt!==0&&(mt=z),gt.bindFramebuffer(R.FRAMEBUFFER,mt)&&gt.drawBuffers(C,mt),gt.viewport(Ut),gt.scissor(st),gt.setScissorTest(Lt),_t){let ae=Vt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+$,ae.__webglTexture,wt)}else if(se){let ae=$;for(let de=0;de<C.textures.length;de++){let Ce=Vt.get(C.textures[de]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+de,Ce.__webglTexture,wt,ae)}}else if(C!==null&&wt!==0){let ae=Vt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ae.__webglTexture,wt)}nt=-1};function Ls(C){let $=Vt.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=lt.textureFormatReadable(C.format),$.__typeReadable=lt.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,wt,mt,_t,se,_e,ae=0){if(!(C&&C.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de){let Ce=gt.getBoundFramebuffer(R.READ_FRAMEBUFFER);gt.bindFramebuffer(R.READ_FRAMEBUFFER,de);try{let Pe=C.textures[ae],He=Pe.format,be=Pe.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ae);let Oe=Ls(Pe);if(Oe.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-mt&&wt>=0&&wt<=C.height-_t&&R.readPixels($,wt,mt,_t,At.convert(He),At.convert(be),se)}finally{gt.bindFramebuffer(R.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(C,$,wt,mt,_t,se,_e,ae=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let de=Vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(de=de[_e]),Array.isArray(de)&&(de=de[0]),de)if($>=0&&$<=C.width-mt&&wt>=0&&wt<=C.height-_t){let Ce=gt.getBoundFramebuffer(R.READ_FRAMEBUFFER);gt.bindFramebuffer(R.READ_FRAMEBUFFER,de);let Pe=C.textures[ae],He=Pe.format,be=Pe.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+ae);let Oe=Ls(Pe);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wn=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,wn),R.bufferData(R.PIXEL_PACK_BUFFER,se.byteLength,R.STREAM_READ),R.readPixels($,wt,mt,_t,At.convert(He),At.convert(be),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(R.READ_FRAMEBUFFER,Ce);let hn=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await cd(R,hn,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,wn),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,se),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(wn),R.deleteSync(hn),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,wt=0){let mt=Math.pow(2,-wt),_t=Math.floor(C.image.width*mt),se=Math.floor(C.image.height*mt),_e=$!==null?$.x:0,ae=$!==null?$.y:0;Et.setTexture2D(C,0),gt.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,wt,0,0,_e,ae,_t,se),gt.unbindTexture()},this.copyTextureToTexture=function(C,$,wt=null,mt=null,_t=0,se=0){let _e,ae,de,Ce,Pe,He,be,Oe,wn,hn=C.isCompressedTexture?C.mipmaps[se]:C.image;if(wt!==null)_e=wt.max.x-wt.min.x,ae=wt.max.y-wt.min.y,de=wt.isBox3?wt.max.z-wt.min.z:1,Ce=wt.min.x,Pe=wt.min.y,He=wt.isBox3?wt.min.z:0;else{let je=Math.pow(2,-_t);_e=Math.floor(C.width*je),ae=Math.floor(C.height*je),C.isDataArrayTexture?de=hn.depth:C.isData3DTexture?de=Math.floor(hn.depth*je):de=1,Ce=0,Pe=0,He=0}mt!==null?(be=mt.x,Oe=mt.y,wn=mt.z):(be=0,Oe=0,wn=0);let un=At.convert($.format),si=At.convert($.type),Me;$.isData3DTexture?(Et.setTexture3D($,0),Me=R.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Et.setTexture2DArray($,0),Me=R.TEXTURE_2D_ARRAY):(Et.setTexture2D($,0),Me=R.TEXTURE_2D),gt.activeTexture(R.TEXTURE0),gt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,$.flipY),gt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),gt.pixelStorei(R.UNPACK_ALIGNMENT,$.unpackAlignment);let fi=gt.getParameter(R.UNPACK_ROW_LENGTH),en=gt.getParameter(R.UNPACK_IMAGE_HEIGHT),Ds=gt.getParameter(R.UNPACK_SKIP_PIXELS),ri=gt.getParameter(R.UNPACK_SKIP_ROWS),ir=gt.getParameter(R.UNPACK_SKIP_IMAGES);gt.pixelStorei(R.UNPACK_ROW_LENGTH,hn.width),gt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn.height),gt.pixelStorei(R.UNPACK_SKIP_PIXELS,Ce),gt.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),gt.pixelStorei(R.UNPACK_SKIP_IMAGES,He);let us=C.isDataArrayTexture||C.isData3DTexture,fs=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let je=Vt.get(C),q=Vt.get($),et=Vt.get(je.__renderTarget),at=Vt.get(q.__renderTarget);gt.bindFramebuffer(R.READ_FRAMEBUFFER,et.__webglFramebuffer),gt.bindFramebuffer(R.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let ut=0;ut<de;ut++)us&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get(C).__webglTexture,_t,He+ut),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get($).__webglTexture,se,wn+ut)),R.blitFramebuffer(Ce,Pe,Ce+_e,Pe+ae,be,Oe,be+_e,Oe+ae,R.DEPTH_BUFFER_BIT,R.NEAREST);gt.bindFramebuffer(R.READ_FRAMEBUFFER,null),gt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(_t!==0||C.isRenderTargetTexture||Vt.has(C)){let je=Vt.get(C),q=Vt.get($);gt.bindFramebuffer(R.READ_FRAMEBUFFER,W),gt.bindFramebuffer(R.DRAW_FRAMEBUFFER,j);for(let et=0;et<de;et++)us?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,je.__webglTexture,_t,He+et):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,je.__webglTexture,_t),fs?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,q.__webglTexture,se,wn+et):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,q.__webglTexture,se),_t!==0?R.blitFramebuffer(Ce,Pe,Ce+_e,Pe+ae,be,Oe,be+_e,Oe+ae,R.COLOR_BUFFER_BIT,R.NEAREST):fs?R.copyTexSubImage3D(Me,se,be,Oe,wn+et,Ce,Pe,_e,ae):R.copyTexSubImage2D(Me,se,be,Oe,Ce,Pe,_e,ae);gt.bindFramebuffer(R.READ_FRAMEBUFFER,null),gt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else fs?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Me,se,be,Oe,wn,_e,ae,de,un,si,hn.data):$.isCompressedArrayTexture?R.compressedTexSubImage3D(Me,se,be,Oe,wn,hn.width,hn.height,de,un,hn.data):R.texSubImage3D(Me,se,be,Oe,wn,_e,ae,de,un,si,hn):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,se,be,Oe,_e,ae,un,si,hn.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,se,be,Oe,hn.width,hn.height,un,hn.data):R.texSubImage2D(R.TEXTURE_2D,se,be,Oe,_e,ae,un,si,hn);gt.pixelStorei(R.UNPACK_ROW_LENGTH,fi),gt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en),gt.pixelStorei(R.UNPACK_SKIP_PIXELS,Ds),gt.pixelStorei(R.UNPACK_SKIP_ROWS,ri),gt.pixelStorei(R.UNPACK_SKIP_IMAGES,ir),se===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&R.generateMipmap(Me),gt.unbindTexture()},this.initRenderTarget=function(C){Vt.get(C).__webglFramebuffer===void 0&&Et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Et.setTextureCube(C,0):C.isData3DTexture?Et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Et.setTexture2DArray(C,0):Et.setTexture2D(C,0),gt.unbindTexture()},this.resetState=function(){pt=0,N=0,it=null,gt.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var Ur=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],zl=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var $e=Object.fromEntries(Ur.map((n,t)=>[n,Ur.indexOf(n)])),Tx={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},Co=Ur.map(n=>Tx[n]||1),xn=(n,t=1)=>{let e=zl[$e[n]].map(i=>i*t);return e.m=$e[n],e},wu=new Set([$e.ahsap,$e.kalas,$e.kabuk]),Bl=new Set([$e.turkuaz,$e.toprakis]),jd=new Map,hi=(n,...t)=>t.forEach(e=>jd.set(e.toLowerCase(),$e[n])),Ax=n=>{let t={h:0,s:0,l:0},e=new Kt(n),[i,s,r]=[1,3,5].map(h=>parseInt(n.slice(h,h+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?$e.ahsap:0},Ti=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},qd=new Map,Gl=new Kt,Je=n=>{if(Array.isArray(n))return n;let t=qd.get(n);return t||(Gl.set(n),qd.set(n,t=[Gl.r,Gl.g,Gl.b]),t.m=jd.get(n.toLowerCase())??(n.length===7?Ax(n):0)),t},Vl=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},Be=(n,t,e)=>{n=Je(n),t=Je(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},Kn=(n,t,e)=>new Q(n,t,e),Yd=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Kd={},Ex=n=>Kd[n]||(Kd[n]=(()=>{let t=new Cr(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Oi={};async function Zd(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)Oi[a]=s[a].map(([o,c,l,h,u])=>{let f=new Int16Array(e,r+u,c*3),d=new Int16Array(e,r+u+c*6,c*2),p=new Int8Array(e,r+u+c*10,c*3);return{ly:o,c,p:Float32Array.from(f,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*h),n:Float32Array.from(p,x=>x/127)}})}var En=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=Oi[t];if(!l)return;this.push(e,i,s,r,a);let h=this.m.elements,u=new De().getNormalMatrix(this.m).elements,f=1+(this.r()-.5)*.1;for(let d of l){let p=d.ly==="cam",x=p?0:$e[d.ly],m=p?Je("#54381f"):o&&o[d.ly]||xn(d.ly),g=d.ly==="kkiremit"?1:this.kind;if(!(p&&c.cam===0))for(let y=0;y<d.c;y++){let M=y*3,_=d.p[M],b=d.p[M+1],w=d.p[M+2],v=d.n[M],T=d.n[M+1],I=d.n[M+2],P=h[1]*_+h[5]*b+h[9]*w+h[13],O=u[0]*v+u[3]*T+u[6]*I,B=u[1]*v+u[4]*T+u[7]*I,z=u[2]*v+u[5]*T+u[8]*I,W=Math.hypot(O,B,z)||1;B/=W;let j=f*(this.ao&&B<.75?.66+.34*Yd(-.1,1.5,P):1);this.p.push(h[0]*_+h[4]*b+h[8]*w+h[12],P,h[2]*_+h[6]*b+h[10]*w+h[14]),this.n.push(O/W,B,z/W),this.c.push(m[0]*j,m[1]*j,m[2]*j),this.a.push(p?1:0,0,g),this.uv.push(d.u[y*2],d.u[y*2+1],x),P>this.top&&(this.top=P)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=Ti(t),this.m=new Ne,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=Ti(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?$e[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new Ne().compose(Kn(t,e,i),new gn().setFromEuler(new Li(a,s,o,"YXZ")),Array.isArray(r)?Kn(...r):Kn(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return Kn(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=Je(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>Kn(d[0],d[1],d[2]).applyMatrix4(this.m)),h;if(r){let d=new De().getNormalMatrix(this.m);h=[r,a,o].map(p=>Kn(p[0],p[1],p[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),h=[d,d,d]}let u=this.mat??s.m??s[0].m??0,f=Co[u];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],u);else if(this.cy){let[d,p,x,m,g]=this.cy,y=this.sc(),M=[t,e,i].map(w=>Math.atan2(w[0]-d,w[2]-p)),_=Math.atan2(M.reduce((w,v)=>w+Math.sin(v),0),M.reduce((w,v)=>w+Math.cos(v),0)),b=Math.max(1,Math.round(6.2832*x*y/(g?g*y:f)));[t,e,i].forEach((w,v)=>{let T=M[v]-_;T=Math.atan2(Math.sin(T),Math.cos(T)),Math.hypot(w[0]-d,w[2]-p)<1e-4&&(T=0);let I=(_+T)/6.2832*b;Math.abs(h[v].y)>.9&&!g?this.uv.push(l[v].x/f,l[v].z/f,u):this.uv.push(I+this.o[0],g?(w[1]-m)/g:(w[1]-m)*y/f+this.o[1],u)})}else{let d=h[0],p,x;if(this.gr&&wu.has(u)){let g=this.m.elements,y=this.gr,M=Kn(g[0]*y[0]+g[4]*y[1]+g[8]*y[2],g[1]*y[0]+g[5]*y[1]+g[9]*y[2],g[2]*y[0]+g[6]*y[1]+g[10]*y[2]).normalize();x=M.addScaledVector(d,-M.dot(d)),x.length()>.3?(x.normalize(),p=x.clone().cross(d)):p=null}p||(Math.abs(d.y)>.97?(p=Kn(1,0,0),x=Kn(0,0,-1)):(p=Kn(d.z,0,-d.x).normalize(),x=d.clone().cross(p)));let m=this.bd&&Bl.has(u)&&Math.abs(d.y)<.6;for(let g of l)m?this.uv.push(g.dot(p)/this.bd[1],(g.y-this.bd[0])/this.bd[1],u):this.uv.push(g.dot(p)/f+this.o[0],g.dot(x)/f+this.o[1],u)}for(let d=0;d<3;d++){let p=l[d],x=p.y,m=this.ao&&h[d].y<.75?.6+.4*Yd(-.1,1.5,x):1,g=Array.isArray(s[0])?s[d]:s;this.p.push(p.x,p.y,p.z),this.n.push(h[d].x,h[d].y,h[d].z),this.c.push(g[0]*m,g[1]*m,g[2]*m),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=Je(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),h=this.gr,u=this.o,f=this.bd,d=this.mat??l.m;if(wu.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),Bl.has(d)){let M=this.m.elements,_=Math.hypot(M[4],M[5],M[6]);this.bd=[Kn(t,e,i).applyMatrix4(this.m).y,r*_]}let p=c.tp??1,x=c.tz??p,m=s/2,g=a/2,y=[[t-m,e,i-g],[t+m,e,i-g],[t+m,e,i+g],[t-m,e,i+g],[t-m*p,e+r,i-g*x],[t+m*p,e+r,i-g*x],[t+m*p,e+r,i+g*x],[t-m*p,e+r,i+g*x]];this.quad(y[3],y[2],y[6],y[7],l),this.quad(y[1],y[0],y[4],y[5],l),this.quad(y[2],y[1],y[5],y[6],l),this.quad(y[0],y[3],y[7],y[4],l),this.quad(y[7],y[6],y[5],y[4],c.top?Je(c.top):l),c.bot&&this.quad(y[0],y[1],y[2],y[3],l),this.gr=h,this.o=u,this.bd=f,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=Kn(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new Ne().compose(Kn(...t),new gn().setFromUnitVectors(Kn(0,1,0),a.normalize()),Kn(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=Je(c);let h=this.cy,u=this.o,f=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,Bl.has(f)?a:0],wu.has(f)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,p=l.rot||0,x=(s-r)/(a||1),m=(g,y,M)=>{let _=g/o*6.2832+p;return[t+Math.sin(_)*y,M,i+Math.cos(_)*y]};for(let g=0;g<o;g++){let y=l.j?this.j(c,l.j):c,M=m(g,s,e),_=m(g+1,s,e),b=m(g+1,r,e+a),w=m(g,r,e+a);if(d){let v=g/o*6.2832+p,T=(g+1)/o*6.2832+p,I=[Math.sin(v),x,Math.cos(v)],P=[Math.sin(T),x,Math.cos(T)];this.tri(M,_,b,y,I,P,P),r&&this.tri(M,b,w,y,I,P,I)}else this.tri(M,_,b,y),r&&this.tri(M,b,w,y);l.cap&&r&&this.tri(m(g,r,e+a),m(g+1,r,e+a),[t,e+a,i],l.top?Je(l.top):c),l.bot&&this.tri(m(g+1,s,e),m(g,s,e),[t,e,i],c)}this.cy=h,this.o=u}ball(t,e,i,s,r,a={}){let o=Ex(a.d??1),c=a.rough??0,l=a.sy??1,h=this.r()*99,u=d=>1+c*(Math.sin(d[0]*3.1+h)*Math.cos(d[1]*2.7+h*1.3)+Math.sin(d[2]*3.7-h));r=Je(r);let f=a.c2?Je(a.c2):null;for(let d=0;d<o.length;d+=3){let p=[0,1,2].map(m=>{let g=o[d+m],y=s*u(g);return[t+g[0]*y,e+g[1]*y*l,i+g[2]*y]}),x=f?[0,1,2].map(m=>Be(r,f,(o[d+m][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(p[0],p[1],p[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(p[0],p[1],p[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,h=0){let u=this.mat,f=this.kind;this.mat=$e.yaprak,this.kind=5;for(let d=0;d<o;d++){let p=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,m=Math.sqrt(Math.max(0,1-p*p)),g=[Math.sin(x)*m,p,Math.cos(x)*m],y=[t+g[0]*s*1.02,e+g[1]*s*l*1.02,i+g[2]*s*1.02],M=this.q()*6.283,_=Kn(Math.cos(M),.25,Math.sin(M)).cross(Kn(...g)).normalize(),b=Kn(...g).cross(_),w=.55+this.q()*.5,v=c*(.7+this.q()*.6),T=Be(r,a,Math.min(1,(p+1)/2+.12)),I=Vl(T,.78),P=[y[0]+(_.x+g[0]*w)*v,y[1]+(_.y+g[1]*w)*v-v*.1,y[2]+(_.z+g[2]*w)*v],O=[y[0]+b.x*v*.5,y[1]+b.y*v*.5,y[2]+b.z*v*.5],B=[y[0]-b.x*v*.5,y[1]-b.y*v*.5,y[2]-b.z*v*.5],z=[h,h,h];this.tri(B,O,P,[I,I,T],g,g,g,z),this.tri(O,B,P,[I,I,T],g,g,g,z)}this.mat=u,this.kind=f}lathe(t,e,i,s,r,a,o={}){a=Je(a);let c=this.mat??a.m??0,l=this.sc()/Co[c],h=Math.max(...s.map(x=>x[0])),u=Math.max(1,Math.round(6.2832*h*l)),f=0,d=s.map((x,m)=>f+=m?Math.hypot(x[0]-s[m-1][0],x[1]-s[m-1][1])*l:0),p=this.UV;for(let x=0;x<s.length-1;x++){let[m,g]=s[x],[y,M]=s[x+1],_=v=>{let T=s[Math.max(0,v-1)],I=s[Math.min(s.length-1,v+1)],P=Math.hypot(I[0]-T[0],I[1]-T[1])||1;return[(I[1]-T[1])/P,-(I[0]-T[0])/P]},b=_(x),w=_(x+1);for(let v=0;v<r;v++){let T=v/r*6.2832,I=(v+1)/r*6.2832,P=(N,it,nt)=>[t+Math.sin(N)*it,e+nt,i+Math.cos(N)*it],O=(N,it)=>[Math.sin(N)*it[0],it[1],Math.cos(N)*it[0]],B=o.rib&&v%2?Vl(a,.93):a,z=v/r*u,W=(v+1)/r*u,j=d[x],pt=d[x+1];this.UV=[[z,j],[W,j],[W,pt]],m&&this.tri(P(T,m,g),P(I,m,g),P(I,y,M),B,O(T,b),O(I,b),O(I,w)),this.UV=[[z,j],[W,pt],[z,pt]],y&&this.tri(P(T,m,g),P(I,y,M),P(T,y,M),B,O(T,b),O(I,w),O(T,w))}}this.UV=p}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let O=(W,j,pt)=>[W[0]+(j[0]-W[0])*pt,W[1]+(j[1]-W[1])*pt,W[2]+(j[2]-W[2])*pt],B=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),z=Math.max(2,Math.round(B/.72));for(let W=0;W<=z;W++)this.beam(O(t,e,W/z),O(s,i,W/z),.13,"#8c6844");for(let W of[.04,.5])this.beam(O(t,s,W),O(e,i,W),.12,"#7a5a3c");return}o=Je(o);let l=(O,B,z)=>[O[0]+(B[0]-O[0])*z,O[1]+(B[1]-O[1])*z,O[2]+(B[2]-O[2])*z],h=c.sag||0,u=Kn(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(Kn(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),f=(O,B)=>[O[0]+u.x*B,O[1]+u.y*B,O[2]+u.z*B],d=this.mat??o.m??0,p=d===$e.saz,x=this.sc(),m=Co[d]/x,g=(c.th||(p?.17:.075))/Math.sqrt(x),y=(O,B)=>{let z=l(l(t,e,O),l(s,i,O),B);return f(z,-h*Math.sin(B*Math.PI))},M=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),_=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),b=Math.max(2,Math.round(M/(m*.25))),w=Math.max(1,Math.round(_/1.1)),v=this.kind,T=Math.floor(this.q()*4)*.25,I=this.q()*5,P=p?.05:.014;this.kind=c.kind??(p?3:1);for(let O=0;O<b;O++){let B=O/b,z=Math.min(1,(O+1.06)/b),W=Array.from({length:w+1},()=>(this.q()-.5)*2*P/M),j=T+O*.25;for(let pt=0;pt<w;pt++){let N=pt/w,it=(pt+1)/w,nt=f(y(N,Math.max(0,B+W[pt])),g),yt=f(y(it,Math.max(0,B+W[pt+1])),g),Ut=f(y(it,z),.005),st=f(y(N,z),.005),Lt=I+N*_/m,U=I+it*_/m;this.quad(nt,yt,Ut,st,o,0,[[Lt,j],[U,j],[U,j+.265],[Lt,j+.265]]);let ht=f(nt,-g-.05),ct=f(yt,-g-.05);this.quad(ht,ct,yt,nt,Vl(o,p?.62:.5),0,[[Lt,j-.05],[U,j-.05],[U,j+.02],[Lt,j+.02]])}}if(c.ice!==0&&_>1.2){let O=Math.round(_/.42);this.kind=6,this.with($e.duz,()=>{for(let B=0;B<O;B++){if(this.q()<.4)continue;let z=(B+this.q())/O,W=f(y(Math.min(.98,z),0),g*.3),j=(.22+this.q()*.5)/x,pt=.055/x,N=Je("#cfe6f2"),it=[0,2.1,4.2].map(yt=>[W[0]+Math.cos(yt)*pt,W[1]-.02,W[2]+Math.sin(yt)*pt]),nt=[W[0],W[1]-j,W[2]];for(let yt=0;yt<3;yt++)this.tri(it[yt],it[(yt+1)%3],nt,N)}})}this.kind=v,this.with($e.ahsap,()=>this.quad(f(s,-.04),f(i,-.04),f(e,-.04),f(t,-.04),"#3a2a1c")),this.kind=v}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,h=s/2+(c.ex??l),u=r/2+l,f=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(u,a)/.42)),p=e+a,x=c.tw||.42,m=c.lift||0;this.push(t,0,i),this.slope([-h,f,u],[h,f,u],[h,p,0],[-h,p,0],d,x,o,c),this.slope([h,f,-u],[-h,f,-u],[-h,p,0],[h,p,0],d,x,o,c);let g=Je(c.trim||"#5b3a1e");Bl.has(g.m)&&(g=Je("#8a6544"));for(let y of[-1,1])for(let M of[-1,1])this.beam([y*(h+.03),f-.06,M*(u+.03)],[y*(h+.03),p+.08,0],.16,g,{d:.2});if(this.beam([-h-.08,p+.1,0],[h+.08,p+.1,0],.24,g),c.bat){let y=Math.max(2,Math.round(s/2));for(let M=1;M<y;M++)for(let _ of[-1,1])this.beam([-s/2+M*s/y,f+.12,_*(u+.02)],[-s/2+M*s/y,p+.13,0],.13,g,{d:.16})}if(Je(o).m===$e.saz&&c.pole!==0){let y=Math.max(2,Math.round(s/1.3));for(let M=0;M<y;M++){let _=-s/2+(M+.5)*s/y;for(let b of[-1,1])this.beam([_-.1*b,p+.42,-.26*b],[_+.1*b,p-a*.34,b*u*.36+.1*b],.09,g,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=Je(o),this.push(t,e,i);let l=9,h=(x,m=0)=>{let g=Math.PI*(1-x/l);return[Math.cos(g)*(r/2+m),Math.pow(Math.sin(g),.8)*(a+m)]},u=s/2+.35,f=Co[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let m=0;for(let g=0;g<l;g++){let[y,M]=h(g),[_,b]=h(g+1),w=Math.hypot(_-y,b-M)/f;for(let v=0;v<d;v++){let T=-u+v/d*2*u,I=-u+(v+1)/d*2*u;g<l/2?this.quad([T,M,y],[T,b,_],[I,b,_],[I,M,y].slice(),o,0,[[T/f,m],[T/f,m+w],[I/f,m+w],[I/f,m]]):this.quad([T,M,y],[T,b,_],[I,b,_],[I,M,y],o,0,[[T/f,m+w],[T/f,m],[I/f,m],[I/f,m+w]])}m+=w}this.kind=x}let p=Math.max(2,Math.round(s/1.5));for(let x=0;x<=p;x++){let m=-u+x/p*2*u;for(let g=0;g<l;g++){let y=h(g,.06),M=h(g+1,.06);this.beam([m,y[1],y[0]],[m,M[1],M[0]],x%p?.15:.24,c,{d:.2,e:.03})}}this.beam([-u-.3,a+.16,0],[u+.3,a+.16,0],.22,c),this.beam([u+.25,a+.16,0],[u+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let m=h(x,.07);this.beam([-u,m[1],m[0]],[u,m[1],m[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=Je(a);let l=h=>{let u=Math.PI*(1-h/9);return[t,e+Math.pow(Math.sin(u),.8)*r,i+Math.cos(u)*s/2]};for(let h=0;h<9;h++){let u=l(h),f=l(h+1);this.tri([t,e,i],f,u,a),this.tri([t,e,i],u,f,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],h=[t,e+r,i];o>0?this.tri(l,c,h,Je(a)):this.tri(c,l,h,Je(a))}croof(t,e,i,s,r,a,o,c={}){if(o=Je(o),this.skel){r*=o.m===$e.saz?1.05:1.45;let b=c.n||10,w=c.rot||0,v=Math.max(.05,c.r1||0),T=(I,P)=>[t+Math.sin(I)*(s+(v-s)*P),e+r*P,i+Math.cos(I)*(s+(v-s)*P)];for(let I=0;I<b;I++){let P=I/b*6.2832+w,O=(I+1)/b*6.2832+w;this.beam(T(P,0),T(P,1),.13,"#8c6844");for(let B of[0,.5])this.beam(T(P,B),T(O,B),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,h=l===$e.saz,u=this.sc(),f=Co[l]/u;r*=h?1.05:1.45;let d=c.r1||0,p=Math.max(2,Math.round(Math.hypot(s-d,r)/(f*.25))),x=this.kind,m=c.n||Math.max(10,Math.min(28,Math.round(s*9))),g=c.rot||0,y=h?.16:.07,M=h?.05:.01;this.kind=h?3:1;let _=b=>d+(s-d)*(c.bell?Math.pow(1-b,h?1.25:1.12):1-b);for(let b=0;b<p;b++){let w=b/p,v=Math.min(1,(b+1.05)/p),T=_(w)+y,I=_(v),P=Math.max(1,Math.round(6.2832*(T+I)/2/f*2)/2),O=Array.from({length:m},()=>(this.q()-.5)*2*M),B=b%4*.25,z=this.q();for(let W=0;W<m;W++){let j=W/m*6.2832+g,pt=(W+1)/m*6.2832+g,N=(U,ht,ct)=>[t+Math.sin(U)*ht,ct,i+Math.cos(U)*ht],it=O[W],nt=O[(W+1)%m],yt=N(j,T+it,e+r*w+y*.5),Ut=N(pt,T+nt,e+r*w+y*.5),st=z+W/m*P,Lt=z+(W+1)/m*P;this.quad(yt,Ut,N(pt,I,e+r*v+.01),N(j,I,e+r*v+.01),o,0,[[st,B],[Lt,B],[Lt,B+.262],[st,B+.262]]),this.quad(N(j,T-.1,e+r*w-.07),N(pt,T-.1,e+r*w-.07),Ut,yt,Vl(o,h?.62:.5),0,[[st,B-.05],[Lt,B-.05],[Lt,B+.02],[st,B+.02]])}}this.kind=x}done(){let t=new Wn;return t.setAttribute("position",new nn(this.p,3)),t.setAttribute("normal",new nn(this.n,3)),t.setAttribute("color",new nn(this.c,3)),t.setAttribute("fx",new nn(this.a,3)),t.setAttribute("uvm",new nn(this.uv,3)),t.computeBoundingSphere(),t}};var Su=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var Tu=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var Ro={},Ra={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Nr={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},Pa={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Nr.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Nr.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Nr.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Nr.kart=[["kar0","kar1"],["#ffffff"]];function Fr(n,t,e,i,s,r,a){let o=[],c=(l,h,u,f,d)=>{for(let p=0;p<h;p++){let x=p*2.4+r()*1.2,m=u*s*Math.sqrt((p+.15)/h),g=t+Math.cos(x)*m,y=i+Math.sin(x)*m,M=s*f*(1-.5*p/h)*(.85+r()*.3);o.push([l,g,(a?a(g,y):e)-M*d,y,M,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var Hl=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],Au={};function Po(n,t){let e=n+(t?"c":"");if(Au[e])return Au[e];let i=Ro[Hl[n][0]].clone();return i.scale(Hl[n][1],Hl[n][1],Hl[n][1]),t&&i.attributes.kat.array.fill(15),Au[e]=i}var Io={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},$d=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,Jd=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Qd="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",Eu=n=>{let t=new on({color:"#fff",side:Ye,alphaTest:.5,alphaToCoverage:!0,blending:mr,blendEquation:Ui,blendSrc:Ts,blendDst:gr,blendSrcAlpha:gr,blendDstAlpha:Ts});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,Ra,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",$d).replace("#include <begin_vertex>",Jd).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Qd).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},Cu=Eu(),Ia=Eu({value:1}),ka=Eu({value:0}),yr=new Ws({depthPacking:Sa,side:Ye});yr.onBeforeCompile=n=>{Object.assign(n.uniforms,Ra),n.vertexShader=n.vertexShader.replace("#include <common>",$d).replace("#include <begin_vertex>",Jd),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Qd).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};yr.customProgramCacheKey=()=>"dogad";var Cx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Rx=null;function tp(n,t,e,i=1){return Rx||=(async()=>{Ra.uT=e.time,Ra.uS=e.snow,Ra.uN=e.night;let[s,r]=await Promise.all([Cx(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(u=>u.arrayBuffer())]);{let u=i?512:256,f=document.createElement("canvas"),d=f.getContext("2d",{willReadFrequently:!0}),p=s.naturalWidth/8,x=new Uint8Array(u*u*4*16);f.width=f.height=u;for(let g=0;g<16;g++){let y=Math.floor(g/4)*p,M=g%4*p;d.drawImage(s,M+4*p,y,p,p,0,0,u,u);let _=d.getImageData(0,0,u,u).data;d.drawImage(s,M,y,p,p,0,0,u,u);let b=d.getImageData(0,0,u,u).data;for(let w=0;w<u*u*4;w+=4)b[w+3]=_[w];x.set(b,g*u*u*4)}let m=new rs(x,u,u,16);m.format=ci,m.colorSpace=qn,m.wrapS=m.wrapT=xs,m.minFilter=Bn,m.magFilter=yn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0,Ra.tD.value=m}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),h=4+c;for(let u in l){let[f,d]=l[u],p=new Float32Array(f*3),x=new Float32Array(f*3),m=new Float32Array(f),g=new Float32Array(f),y=new Float32Array(f*2);for(let b=0;b<f;b++,h+=16){for(let w=0;w<3;w++)p[b*3+w]=o.getInt16(h+w*2,!0)/16e3,x[b*3+w]=o.getInt8(h+8+w)/127;g[b]=o.getInt16(h+6,!0),m[b]=a[h+11]/255,y[b*2]=o.getInt16(h+12,!0)/2700,y[b*2+1]=o.getInt16(h+14,!0)/2700}let M=new Uint16Array(d);for(let b=0;b<d;b++,h+=2)M[b]=o.getUint16(h,!0);d*2%4&&(h+=2);let _=new Wn;_.setAttribute("position",new vn(p,3)),_.setAttribute("normal",new vn(x,3)),_.setAttribute("uv",new vn(y,2)),_.setAttribute("kat",new vn(g,1)),_.setAttribute("ao",new vn(m,1)),_.setIndex(new vn(M,1)),Ro[u]=_}for(let[u,f]of[["buz0","kaya1"],["buz1","sivri1"]])(Ro[u]=Ro[f].clone()).attributes.kat.array.fill(14)})()}function Ps(n,t,e=!0,i=Cu){let s={},r=[],a=new Ne,o=new gn,c=new Q(0,1,0),l=new Kt;for(let h of n){let u=Nr[h[0]];u&&(s[u[0][Math.floor(t()*u[0].length)]]||=[]).push([h,u[1][Math.floor(t()*u[1].length)]])}for(let h in s){let u=new Dn(Ro[h],i,s[h].length);s[h].forEach(([f,d],p)=>{let x=f[4],m=.92+t()*.18;u.setMatrixAt(p,a.compose(new Q(f[1],f[2],f[3]),o.setFromAxisAngle(c,t()*6.283),new Q(x*m,x,x*m))),u.setColorAt(p,l.set(d).multiplyScalar((f[6]??1)*1.15))}),u.customDepthMaterial=yr,u.castShadow=e,u.receiveShadow=!0,u.frustumCulled=!1,u.userData.ortak=1,r.push(u)}return r}hi("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");hi("tas","#949b9f","#7b8287","#949a8e","#7a8073");hi("arduvaz","#5a6a80","#6d747b");hi("padavra","#7d6246","#b9714f","#a9684a","#c07a57");hi("saz","#b0955f","#9c8656","#a78c55");hi("kumtasi","#e0c49c","#dbbd92","#bf7a60");hi("siva","#ddd3b6","#d9cdae");hi("turkuaz","#3f9f9d");hi("toprakis","#c98467");hi("saz","#c2a158","#c4a55c");hi("arduvaz","#3b8a8c");hi("siva","#c98a6c");hi("kumtasi","#a2614a");hi("kaya","#ab6a50","#9c644c","#94604a","#93604a");hi("altin","#d6a748","#b97f4e");hi("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");hi("kabuk","#6e5539");var gi=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],ee=Math.PI;var Or=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Xi=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,K={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,h=r-s/2,u=[];for(let d=0;d<=l;d++){let p=ee-d/l*ee;u.push([Math.cos(p)*s/2,h+Math.sin(p)*s/2*(c.pt||1),0])}let f=n.em;n.em=c.em||0,o=Je(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,h,0],[-s/2,h,0],o);for(let d=0;d<l;d++)n.tri([0,h,0],u[d+1],u[d],o);if(n.em=f,c.fr){let d=Je(c.fr),p=c.fw||.1;for(let x=0;x<l;x++)n.beam([u[x][0]*1.08,h+(u[x][1]-h)*1.08,0],[u[x+1][0]*1.08,h+(u[x+1][1]-h)*1.08,0],p,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,h,0],p,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&Oi.Window_Wide_Round1){let h=o/1.2,u=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[h,u,.6])}if(e===0&&Oi.Window_Wide_Flat1){let h=o/1.25,u=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*u,r+Math.cos(a)*.03,a,[h,u,.5])}if(e===1)return K.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){K.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let h="#3fae52",u=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,h),n.beam([0,c*.8,.03],[u,c*.55,.03],.04,h),n.beam([0,c*.55,.03],[-u,c*.3,.03],.04,h),n.beam([0,c*.55,.03],[-u,c*.8,.03],.04,h),n.beam([0,c*.3,.03],[u,c*.12,.03],.04,h),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let h of[-1,1])n.box(h*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&Oi.Door_1_Round){let l=o/1.12,h=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,h,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,h,.6]),n.pop();return}if(e===1){K.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),K.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let h=0;h<5;h++){let u=h/5,f=(h+1)/5,d=u*.5,p=f*.5,x=s/2,m=e-u*r,g=e-f*r,y=(_,b,w,v,T=g,I=g)=>{n.quad([t+_,T,i+v],[t+b,I,i+v],[t+b,m,i+v],[t+_,m,i+v],w,[p,p,d,d]),n.quad([t+b,I,i-v-.01],[t+_,T,i-v-.01],[t+_,m,i-v-.01],[t+b,m,i-v-.01],w,[p,p,d,d])},M=h===4;y(-x,0,a,.01,M?g+r*.12:g,M?g-r*.1:g),y(0,x,a,.01,M?g-r*.1:g,M?g+r*.12:g),o&&(y(-x,-x+s*.12,o,.02,M?g+r*.12:g,M?g+r*.07:g),y(x-s*.12,x,o,.02,M?g+r*.07:g,M?g+r*.12:g),(h===1||h===2)&&y(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let h=l/c,u=(l+1)/c,f=x=>r/2*(1-x*.85),d=h*.6,p=u*.6;for(let x of[1,-1]){let m=[h*s,-f(h),x*.008],g=[u*s,-f(u),x*.008],y=[u*s,f(u),x*.008],M=[h*s,f(h),x*.008];x>0?n.quad(m,g,y,M,a,[d,p,p,d]):n.quad(g,m,M,y,a,[p,d,d,p])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=Be(a,"#3a2413",.45);for(let l of[-1,1]){for(let h of[-1,1])n.box(l*o,0,h*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,Be(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,h=0;for(;l>0;){for(let u=0;u<l;u++){let f=(u-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(f,c,-s/2+d,0,1,ee/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++h>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let h=l/c,u=r[0]+(a[0]-r[0])*h,f=r[1]+(a[1]-r[1])*h;(l<c||s===t.length-2)&&n.box(u,0,f,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,Be(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,h=a*(.5+n.r());n.ball(t+Math.sin(c)*l,h*.25,e+Math.cos(c)*l,h,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=$e.kaya,r=Be(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,h=n.r()-.5,u=.26+n.r()*.3,f=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-f);l<2?n.box(h*(t-u),d,(l?1:-1)*i/2,u,f,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,h*(i-u),.09,f,u,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=$e.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,h=r+n.r()*(e-.2),u=t+(a-t)*(h-r)/e;n.box(Math.sin(l)*u,h,Math.cos(l)*u,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,ee/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=Be(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])K.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)K.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")K.crate(n,-.2,-.4,.5,.1,.6),K.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,ee/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let h=Math.max(2,Math.round(o/(r+a)));for(let u=0;u<=h;u++){if(l&&(u===0||u===h))continue;let f=-o/2+u*o/h;for(let d of[-1,1])l?n.box(d*c/2,i,f,.2,.3,r,s,{j:.05}):n.box(f,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let h=0;h<=9;h++){let u=h/9,f=s*Math.cos(u*ee/2)*(1+.1*Math.sin(u*ee)*(a.on??1));c.push([h===9?0:f,l*Math.sin(u*ee/2)+(u>.7?(u-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,h,u]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+h)*o,c[l][1]+u,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let p of[-1,1])n.beam([p*(s/2-.06),0,r/2],[p*(s/2-.06),a,r/2],.1,t.dark,{n:5});let h=n.kind;n.kind=4;let u=6,f=4,d=p=>a+.55*(1-p)-.22*Math.sin(p*ee);for(let p=0;p<u;p++)for(let x=0;x<f;x++){let m=-s/2+p*s/u,g=m+s/u,y=x/f,M=(x+1)/f,_=-r/2+y*r*1.06,b=-r/2+M*r*1.06,w=p%2?c:l;n.quad([m,d(M),b],[g,d(M),b],[g,d(y),_],[m,d(y),_],w),n.quad([g,d(M)-.03,b],[m,d(M)-.03,b],[m,d(y)-.03,_],[g,d(y)-.03,_],Be(w,"#2a1c10",.5))}n.kind=h,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,ee/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let h=0;h<l;h++)n.box(r[0]+(a[0]-r[0])*(h+.5)/l,i-.04,r[1]+(a[1]-r[1])*(h+.5)/l,.54,.16+n.r()*.1,.58,Be(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let h=0;h<l;h++){let u=h/l*6.283,f=(h+1)/l*6.283,d=(p,x,m)=>[Math.sin(p)*x,m,Math.cos(p)*x];h!==l-1&&n.quad(d(u,s*1.05,0),d(f,s*1.05,0),d(f,s*.92,r*.55),d(u,s*.92,r*.55),h%2?a:Be(a,"#c9b58a",.25)),n.quad(d(u,s*1.12,r*.52),d(f,s*1.12,r*.52),d(f,s*.3,r*.88),d(u,s*.3,r*.88),h%2?a:Be(a,"#c9b58a",.25)),n.tri(d(u,s*.3,r*.88),d(f,s*.3,r*.88),[0,r*1.15,0],Je(a)),n.quad(d(u,s*1.13,r*.42),d(f,s*1.13,r*.42),d(f,s*1.13,r*.54),d(u,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}K.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),ee+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},Wl=(n,t)=>{let e=[...n];return e.m=$e[t],e},Pu=n=>n<2?Wl([.2,.115,.062],"kkiremit"):n<3?Wl([.235,.1,.062],"kkiremit"):Wl([.098,.142,.205],"kkiremit"),Px={4:3.42,6:4.62,8:5.66},La;function Xl(n,t,e,i,s,r,a,o,c,l={}){let h=n;La&&(n={kit:(x,m,g,y,M,_)=>h.kit(x,m,g,y,M,_,La)});let u=t/a/2,f=i/3.06,d=Math.min(u,.75),p=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let m=(x+.5)*t/a-t/2,g=o(x),y=[u,f,d];if(g==="kapi"){n.kit("Wall_"+p+"_Door_Flat",m,e,s,0,y);let M=[Math.min(u*1.15,.62),f,d];n.kit("DoorFrame_Flat_WoodDark",m,e,s,0,M),n.kit("Door_1_Flat",m-.51*M[0],e,s+.02,0,M)}else g==="pen"?(n.kit("Wall_"+p+"_Window_Wide_Flat",m,e,s,0,y),n.kit("Window_Wide_Flat1",m,e,s,0,y),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",m,e,s-.1*d,0,[u*.78,f,d])):g==="kemer"?(n.kit("Wall_"+p+"_Window_Wide_Round",m,e,s,0,y),n.kit("Window_Wide_Round1",m,e,s,0,y)):g==="kemerkapi"?(n.kit("Wall_"+p+"_Door_Round",m,e,s,0,y),n.kit("DoorFrame_Round_WoodDark",m,e,s,0,y),n.kit("Door_1_Round",m-.51*u,e,s+.02,0,y)):n.kit(g==="izgara"&&!r?"Wall_Plaster_WoodGrid":g==="L"&&!r?"Wall_Plaster_Straight_L":g==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+p+"_Straight",m,e,s,0,y)}}function Ix(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((u,f)=>Math.abs(f-o*e/i)<Math.abs(u-o*e/i)?f:u),h=s/Px[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,ee/2,[i/o,h,e/l],{kkiremit:Pu(r)});for(let u of[-1,1])n.kit("Roof_Front_Brick"+o,u*(e/2-.02),t,0,u*ee/2,[i/o,h,.6])}function kx(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),h=r/l,u=Math.max(1,Math.round(i/1.45)),f=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,xn("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let g of[-1,1])n.box(0,o-.1,g*(s/2+.06),i+.36,.12,.2,xn("kpervaz",1.05),{j:.03}),n.box(g*(i/2+.06),o-.1,0,.2,.12,s+.36,xn("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:Lx(Math.round(((a.dx||0)+i/2)/i*u-.5),u);for(let g=0;g<l;g++){let y=a.tas??(g===0&&e>2&&(l>1||r>1.9)),M=o+g*h,_=g&&!a.duz?.1:0,b=i+_*2,w=s+_*2;for(let[T,I,P,O,B]of[[b,u,w/2,0,1],[b,u,w/2,ee,0],[w,f,b/2,ee/2,0],[w,f,b/2,-ee/2,2]]){let z=(I-1)/2,W=c()*9|0;n.push(0,0,0,O),Xl(n,T,M,h,P,y,I,j=>g===0&&B===1&&j===d?"kapi":g===0&&B===2&&a.gd?Math.abs(j-z)<.6?"kemerkapi":"duz":a.win===0?I>2&&j===0?"L":I>2&&j===I-1?"R":"izgara":I>2&&(j===0||j===I-1)?g||I>3&&(j+W)%2?j?"R":"L":"pen":I<3?I===1||(j+W)%2?"pen":"izgara":Math.abs(j-z)%2<.6?"pen":"izgara",0,{kep:e>1&&g===l-1&&B===1}),n.pop()}let v=Math.min(1,h/2.2);for(let T of[-1,1])for(let I of[-1,1])n.kit("Corner_ExteriorWide_Wood",T*b/2,M,I*w/2,0,[.85*v,h/3,.85*v]);_&&n.with("kahsap",()=>{for(let T of[-1,1]){n.box(0,M-.1,T*w/2,b+.16,.16,.18,xn("kahsap",.9),{j:.04}),n.box(T*b/2,M-.1,0,.18,.16,w+.16,xn("kahsap",.9),{j:.04});let I=Math.max(2,u);for(let P=0;P<=I;P++)n.beam([(P/I-.5)*i,M-.42,T*(s/2+.02)],[(P/I-.5)*i,M-.08,T*(w/2+.04)],.1,xn("kahsap",.8))}})}let p=o+r,x=l>1&&!a.duz?.2:0,m=(a.rh??s*.62)*1.12;if(!a.noroof){if(Ix(n,p,i+x,s+x,m,e,a),e>2&&!a.nofin)for(let g of[-1,1])K.finial(n,g*(i/2+.32),p+m+.02,0,g,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let g of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",g*i,p+m*.2,s*.3,-ee/2,[s*.2,s*.2,s*.2],{kkiremit:Pu(e)})}o>.3&&d>=0&&K.steps(n,(d+.5)*i/u-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+m*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+m*.98,-s*.22).toArray()))}var Lx=(n,t)=>Math.max(0,Math.min(t-1,n));function Dx(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,xn("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,xn("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let p of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,p*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,xn("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let p=0;p<c;p++)(d+p)%2===0&&!(r.door&&d===0&&p===0)&&(n.push(0,0,0,d*ee/2),K.win(n,t,0,0,.7+(p+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,h=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*ee/2);for(let p of[-.42,0,.42])n.beam([p*a,o-.5,a/2*.95],[p*l,o+.04,l/2],.13,xn("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,xn("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,h,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*ee/2),Xl(n,l,o+.12,h,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let p of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,p*l/2,0,[.7,h/3,.7]);let u=o+.12+h,f=l/4.1;n.skel?n.croof(0,u,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:ee/4}):n.kit("Roof_Tower_RoundTiles",0,u+.02,0,0,[f,f*.8,f],{kkiremit:Pu(e)}),n.beam([0,u+5*f,0],[0,u+5.4*f+.9,0],.07,t.dark),K.flag(n,0,u+5.4*f+.65,0,1,.5,t.ban,.4),K.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+h*.5,0).toArray(),1.1])}var ep={get kmoloz(){return Wl([.3,.29,.245],"kmoloz")}};function ko(n,t,e,i,s,r,a,o={}){La=ep;let c=2*t*Math.tan(ee/s)*1.01;for(let l=0;l<s;l++){let h=l/s*2*ee;if(n.push(0,0,0,h),Xl(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let u=h+ee/s,f=t/Math.cos(ee/s);n.with("kahsap",()=>n.box(Math.sin(u)*f,e-.02,Math.cos(u)*f,o.dk||.22,i+.04,o.dk||.22,xn("kahsap",.72),{ry:u,j:.05}))}}La=null}function Ux(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),h=s/(2*c),u=r*.9,f=a.base??.4,d=c>3,p=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,h]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,f,18,xn("kmoloz",.88),{cap:1,j:.04})),ko(n,c*.985,f,u,p,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let m=Math.min(x,p-x);return m===(d?2:1)+(p<10,0)||m===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,f+u-.1,0,c+.2,c+.2,.2,p,xn("kahsap",.8),{rot:ee/p});for(let x=0;x<p*2;x++){let m=(x+.5)/p*ee,g=c+.5;n.beam([Math.sin(m)*c*.9,f+u+.02,Math.cos(m)*c*.9],[Math.sin(m)*g,f+u-.12,Math.cos(m)*g],.11,xn("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,f+u+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,f+u-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,f+u+x-.1,0,c*.25,c*.2,.32,9,xn("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,f+u+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let m of[-1,1])n.beam([m*.16,f+u*.84,x+.02],[0,f+u*.96,x+.02],.045,"#3fae52");n.em=0,f>.3&&K.steps(n,0,x+.02,1.3,2,t.stone)}}function Nx(n,t,e,i,s,r,a,o){La=ep;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,h=c+l,u=Math.max(1,Math.round(i/1.4)),f=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,p=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,xn("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,c-.1,m*(s/2+.08),i+.4,.12,.2,xn("kpervaz",1),{j:.03}),n.box(m*(i/2+.08),c-.1,0,.2,.12,s+.4,xn("kpervaz",1),{j:.03})}),!a.open){let m=a.door===0?-1:Math.max(0,Math.min(u-1,Math.round((a.dx||0)/i*u+(u-1)/2))),g=l*(d>1?.5:1);for(let y=0;y<d;y++)for(let[M,_,b,w,v]of[[i,u,s/2,0,1],[i,u,s/2,ee,0],[s,f,i/2,ee/2,2],[s,f,i/2,-ee/2,2]]){let T=(_-1)/2;n.push(0,0,0,w),Xl(n,M,c+y*g,g,b,y?0:1,_,I=>!y&&v===1&&I===m?"kemerkapi":a.win===0?"duz":y?(I+v)%2?"kemer":"izgara":v===2?Math.abs(I-T)<.6?"kemer":"duz":(I-Math.max(m,0))%2?"kemer":"duz",0,{}),n.pop()}if(m>=0){let y=(m+.5)*i/u-i/2;n.em=1.5;for(let M of[-1,1])n.beam([y+M*.16,c+g*.86,s/2+.12],[y,c+g*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&K.steps(n,y,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let m=xn("kahsap",.74);for(let g of[-1,1])for(let y of[-1,1])n.box(g*i/2,c,y*s/2,.3,l,.3,m,{j:.05});for(let g of[-1,1]){n.box(0,h-.14,g*s/2,i+.3,.2,.24,m,{j:.04}),n.box(g*i/2,h-.14,0,.24,.2,s+.3,m,{j:.04});for(let M=1;M<u;M++)a.open||n.box(-i/2+M*i/u,c,g*(s/2+.02),.17,l,.16,m,{j:.06});let y=Math.max(3,u*2);for(let M=0;M<=y;M++)n.beam([(M/y-.5)*i,h+.08,g*s*.4],[(M/y-.5)*i,h-.12,g*(s/2+.42)],.1,m)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let m of[-1,1])n.with("ksiva",()=>n.gfill(m*(i/2-.03),h,0,s,x,xn("ksiva",.98),m)),n.with("kahsap",()=>{let g=xn("kahsap",.74);for(let y of[-1,1])n.beam([m*(i/2+.02),h,y*s*.27],[m*(i/2+.02),h+x*.8,0],.14,g),n.beam([m*(i/2+.02),h+x*.36,y*s*.3],[m*(i/2+.02),h+x*.36,0],.13,g);n.box(m*(i/2+.02),h,0,.16,x,.16,g)});n.gable(0,h,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&K.antler(n,i/2+.5,h+x+.05,0,.66,ee/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,h+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,h+(a.rh??s*.5)*.3+2,-s*.16).toArray()),La=null}function _n(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&Oi.Wall_Plaster_Straight){kx(n,t,l.t??i,a,o,c,l),n.pop();return}let h=Xi(t,l.t??i),u=l.base??.4;if(e===2&&Oi.Wall_Plaster_Straight){(l.long??a/o>1.18?Nx:Ux)(n,t,l.t??i,a,o,c,l,h),n.pop();return}if(e===0){u&&(n.box(0,0,0,a+.24,u,o+.24,t.stone2,{j:.04}),K.stones(n,a+.24,u,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),m=c/x,g=Je("#2a1a0f");if(n.box(0,u,0,a-.1,c,o-.1,g,{j:0}),!l.open)for(let _=0;_<x;_++){let b=Be(t.wood,t.wood2,n.r()),w=u+_*m;for(let v of[-1,1])n.box(0,w+.015,v*(o/2-.06),a+(_%2?.3:0),m-.03,.16,b,{j:.09}),n.box(v*(a/2-.06),w+.015,0,.16,m-.03,o+(_%2?0:.3),b,{j:.09})}for(let _ of[-1,1])for(let b of[-1,1])n.box(_*a/2,u,b*o/2,.26,c+.05,.26,t.dark,{j:.1});let y=l.rh??o*.62,M=u+c;if(!l.noroof){for(let _ of[-1,1]){n.gfill(_*(a/2-.02),M,0,o,y,t.wood2,_);for(let b=0;b<4;b++){let w=(b-1.5)*o/5;n.box(_*(a/2+.02),M,w,.06,Math.max(.1,y*(1-Math.abs(w)/(o/2))-.08),.07,t.dark)}n.box(_*(a/2+.02),M-.06,0,.14,.16,o,t.dark)}if(n.gable(0,M,0,a,o,y,h,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let _ of[-1,1])K.finial(n,_*(a/2+.4),M+y+.1,0,_,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,u,o+.22,t.stone2,{j:.04}),n.box(0,u,0,a,c,o,x,{tp:.96,j:.03});for(let g=0;g<0;g++){let y=n.r()*4|0,M=n.r()-.5,_=.3+n.r()*.3,b=u+n.r()*(c-.3),w=1-.04*(b-u)/c;y<2?n.box(M*(a-_)*w,b,(y?1:-1)*o/2*w,_,.17,.05,x,{j:.14}):n.box((y===2?1:-1)*a/2*w,b,M*(o-_)*w,.05,.17,_,x,{j:.14})}let m=u+c;if(!l.open){let g=Math.round(a/.8);for(let y=0;y<g;y++)for(let M of[1])n.beam([(y-(g-1)/2)*.8,m-.5,M*o/2*.9],[(y-(g-1)/2)*.8,m-.5,M*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,m-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,m-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,u,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,m+.02,0,a*.96,.1,o*.96,Be(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[g,y,M,_]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(g*(a*.48-.1),m,y*(o*.48-.1),M,.32,_,x,{j:.04});i>1&&!l.nocren&&K.crenel(n,a*.96-.2,o*.96-.2,m+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(u,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),K.stones(n,a+.2,x,o+.2,30,t.stone);let m=u+c-x;l.open||n.box(0,x,0,a-.06,m,o-.06,t.wall,{j:.02});let g=t.dark,y=x,M=x+m;for(let w of[-1,1])for(let v of[-1,1])n.box(w*a/2,y,v*o/2,.24,m,.24,g);let _=Math.max(2,Math.round(a/1.5));for(let w of[-1,1]){for(let v of[y,M-.16,y+m*.5])v!==y+m*.5&&(n.box(0,v,w*o/2,a+.12,.17,.16,g),n.box(w*a/2,v,0,.16,.17,o+.12,g));for(let v=1;v<_;v++)n.box(-a/2+v*a/_,y,w*o/2,.15,m,.13,g);for(let v of[-1,1])n.beam([v*(a/2-.1),y+.1,w*o/2],[v*(a/2-a/_+.1),M-.1,w*o/2],.12,g),n.beam([w*a/2,y+.1,v*(o/2-.1)],[w*a/2,M-.1,v*.2],.12,g)}let b=(l.rh??o*.5)*1.25;if(!l.noroof){for(let w of[-1,1]){n.gfill(w*(a/2-.03),M,0,o,b,t.wall,w);for(let v of[-1,1])n.beam([w*a/2,M,v*o*.25],[w*a/2,M+b*.75,0],.12,g);n.box(w*a/2,M,0,.14,b,.14,g),n.box(w*(a/2+.01),M-.05,0,.17,.18,o+.1,g)}n.gable(0,M,0,a,o,b,h,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&K.antler(n,a/2+.45,M+b+.05,0,.62,ee/2)}}else{let x=(a+o)/4,m=a/(2*x),g=o/(2*x);n.push(0,0,0,0,[m,1,g]);let y=c*.9;n.cyl(0,0,0,x+.12,x,u+y,16,t.stone,{j:.1}),l.open||K.rstones(n,x+.06,u+y,x*24|0,t.stone,0,x);for(let M=0;M<12;M++){let _=(M+.5)/12*6.283;n.box(Math.sin(_)*(x+.02),u*.3,Math.cos(_)*(x+.02),.2,u*.7+y,.2,t.dark,{ry:_,j:.1})}if(n.cyl(0,u+y-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let M=l.rh??x*.82;n.croof(0,u+y+.02,0,x+.62,M,Math.round(x*9),h,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,u+y-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,u+y+M-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,u+y+M+.3,0).toArray())}n.pop()}let f=e===2&&(l.long??a/o>1.18),d=f?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,p=u;if(l.door!==0&&!l.open&&(K.door(n,t,e,l.dx||0,e===2&&!f?.1:p,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),u>.3&&e!==2&&K.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=p+c*.42,m=Math.min(.55,c*.3);if(e===2&&!f)for(let g of[-.95,.95,-1.75,1.75])K.win(n,t,e,Math.sin(g)*(a/2+.08),x,Math.cos(g)*(o/2+.08),g,m,m*1.1);else{let g=Math.floor((a-1.4)/1.5),y=l.fl||1;for(let M=0;M<y;M++)for(let _=0;_<g;_++){let b=_%2?1:-1,w=b*(1.1+(_>>1)*1.45);Math.abs(w)<a/2-.3&&K.win(n,t,e,w,p+c/y*(M+.4),d,0,m,m*1.15)}for(let M of[-1,1])for(let _=0;_<y;_++)o>2&&K.win(n,t,e,M*(a/2+.03)*(e===1?.985:1),p+c/y*(_+.4),0,M*ee/2,m,m*1.15)}}l.chim&&(e!==2||f)&&K.chim(n,a*.28,u+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function Is(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&Oi.Wall_Plaster_Straight){Dx(n,t,i,a,o,c),c.door&&K.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),K.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,h=o*.2;for(let u of[-1,1])for(let f of[-1,1])n.beam([u*l,h,f*l],[u*l*.82,o,f*l*.82],.2,t.dark);for(let u=0;u<3;u++){let f=h+(o-h)*u/3,d=h+(o-h)*(u+1)/3,p=1-.18*u/3,x=1-.18*(u+1)/3;for(let[m,g]of[[0,1],[0,-1],[1,1],[1,-1]]){let y=(M,_,b)=>m?[g*l*b,_,M*l*b]:[M*l*b,_,g*l*b];n.beam(y(-1,f,p),y(1,d,x),.1,t.wood2),n.beam(y(1,f,p),y(-1,d,x),.1,t.wood2),n.beam(y(-1,d,x),y(1,d,x),.13,t.wood)}}n.box(0,h,0,l*1.86,o-h,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let u of[-1,1])for(let f of[-1,1])n.box(u*a*1.05,o,f*a*1.05,.14,1.55,.14,t.dark);for(let u of[-1,1])n.box(0,o+.12,u*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(u*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Xi(t,i),{n:4,rot:ee/4});for(let u=0;u<4;u++){let f=ee/4+u*ee/2;n.beam([Math.sin(f)*a*2.28,o+1.52,Math.cos(f)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),K.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),K.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&K.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),h=a*1.25;n.box(0,0,0,h*2.1,.45,h*2.1,t.stone2,{j:.03}),n.box(0,.3,0,h*2,l,h*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,h*2.06,.12,h*2.06,t.wall),K.crenel(n,h*1.85,h*1.85,l+.4,t.wall,.3,.22);for(let f=0;f<4;f++)K.win(n,t,e,Math.sin(f*ee/2)*h*1,l*.62,Math.cos(f*ee/2)*h*1,f*ee/2,.34,.45);let u=a*.78;n.cyl(0,l+.3,0,u,u*.82,o-l,8,t.wall,{rot:ee/8});for(let f=0;f<4;f++)K.win(n,t,e,Math.sin(f*ee/2)*u*.86,o*.74,Math.cos(f*ee/2)*u*.86,f*ee/2,.3,.42);n.cyl(0,o+.16,0,u*.85,u*1.35,.22,8,t.wall,{cap:1,rot:ee/8});for(let f=0;f<16;f++){let d=f/16*6.283;n.cyl(Math.sin(d)*u*1.22,o+.38,Math.cos(d)*u*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,u*1.3,u*1.3,.08,8,t.wall,{cap:1,rot:ee/8,bot:1});for(let f=0;f<8;f++){let d=f/8*6.283;n.cyl(Math.sin(d)*u*.8,o+.7,Math.cos(d)*u*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,u*.98,u*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,u*.92,u*.9,.22,12,t.wall,{smooth:1}),K.dome(n,0,o+2.02,0,u*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,h=t.dark;if(Oi.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,xn("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,xn("kmoloz",.9),{cap:1,j:.04})});let f=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<f;d++)ko(n,a*1.02,.3+d*(l-.3)/f,(l-.3)/f,8,1,p=>p===0&&!d&&c.door?"kemerkapi":(p+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),K.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let f=0;f<4;f++){let d=ee/4+f*ee/2,p=Math.sin(d),x=Math.cos(d);n.beam([p*a*1.75,-.1,x*a*1.75],[p*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([p*a*1.32,o*.43,x*a*1.32],[p*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let m=d+ee/2;n.beam([p*a*1.34,o*.5,x*a*1.34],[Math.sin(m)*a*1.38,o*.92,Math.cos(m)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(m)*a*1.34,o*.5,Math.cos(m)*a*1.34],[p*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let u=a*1.08;n.box(0,o,0,u*2.3,.16,u*2.3,t.wood2);for(let f of[-1,1]){n.box(0,o+.14,f*u*1.1,u*2.3,.5,.1,t.wood),n.box(f*u*1.1,o+.14,0,.1,.5,u*2.3,t.wood),n.box(0,o+.62,f*u*1.1,u*2.4,.1,.16,h),n.box(f*u*1.1,o+.62,0,.16,.1,u*2.4,h);for(let d of[-1,1])n.box(f*u,o,d*u,.16,1.75,.16,h)}c.fire!==0&&K.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,u*1.95,u*1.35,4,Xi(t,i),{n:4,rot:ee/4}),i>1&&K.antler(n,0,o+1.65+u*1.35,0,.85)}c.door&&!(e===2&&Oi.Wall_Plaster_Straight)&&K.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var Fx={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(_n(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,ee/2),_n(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),K.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,xn("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,xn("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,ee/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])K.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,ee/2),_n(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])Is(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(u,f,d,p,x)=>{for(let m=0;m<p;m++){let g=(m-(p-1)/2)*x;n.push(u,.5,f,d),K.arch(n,g,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let y of[-1,1])n.cyl(g+y*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(u,f,d,p)=>{n.push(u,d,f,0,p),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)K.arch(n,Math.sin(x*ee/2)*.5,.15,Math.cos(x*ee/2)*.5,.3,.6,x*ee/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),K.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[u,f,d,p]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(u,2.86,f,d,.22,p,t.wall);let l=i>2?3:2;for(let u of[-1,1])o(u*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(u*r/2,0,u*ee/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),K.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),K.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),K.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let h=4.4;n.cyl(0,h,-.2,1.98,1.95,.75,20,t.wall);for(let u=0;u<10;u++)K.arch(n,Math.sin(u*.6283)*1.98,h+.14,-.2+Math.cos(u*.6283)*1.98,.34,.52,u*.6283,"#3b2a1d",{em:.3});if(K.dome(n,0,h+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let u of[-1,1])c(u*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let u of[-1,1])c(u*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(u*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),K.dome(n,u*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let u of[-1,1])for(let f of[-2,1.6])c(u*2.1,f,4.38,.85);if(i>4)for(let u of[-1,1])Is(n,t,1,i,u*5.3,-4,.95,6,{gold:1});for(let u of[-1,1])K.palmPot(n,u*2,a/2+1.1),K.palmPot(n,u*4.2,a/2+.8)}else{_n(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[ee/2,4.1,0],[-ee/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,ee/2),n.gable(0,2,0,2.6,2.7,1.5,Xi(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,K.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,K.steps(n,0,1.2,2,3,t.stone),i>1&&K.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,K.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)K.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])Is(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])K.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&K.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&K.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){_n(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),Is(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,ee/2),_n(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){_n(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),K.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),K.steps(n,0,2.8,2.2,3,t.stone),K.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),K.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else _n(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Is(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&_n(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])K.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])K.lamp(n,t,r*3.4,3.2,r<0?0:ee)},tower(n,t,e,i){Is(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),K.barrel(n,1.7,.8),K.crate(n,-1.7,.7,.6,.3),i>2&&K.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),_n(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),K.push,n.push(2.7,0,-.4),K.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&Oi.Wall_Plaster_Straight?(ko(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),ko(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):K.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)K.win(n,t,e,2.7+Math.sin(c*ee/2+.3)*1.2,r*.62,-.4+Math.cos(c*ee/2+.3)*1.2,c*ee/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,h,u)=>{a.push(0,0,0,0,1,l,h);for(let f=0;f<18;f++){let d=f/18*6.283,p=(f+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(p)*c,0,Math.cos(p)*c],.08,u)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,ee/2,0,"#c9912f"),o(.82,.5,ee/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),K.lamp(n,t,1.4,2.9,0),i>2&&K.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),_n(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Xi(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),K.flag(n,c,3,l,1.15,.75,r[a%6],.25)}K.lamp(n,t,-1.6,3,ee)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),_n(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let f of[-1,1])for(let d of[-1,1])n.box(f*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let h=n.kind;n.kind=4;for(let f=0;f<6;f++){let d=-.95+f*.3167,p=d+.3167;n.quad([d,1.42,.95],[p,1.42,.95],[p,2.05,-.6],[d,2.05,-.6],l[f%2]),n.quad([p,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[p,2.01,-.6],Be(l[f%2],"#000",.4)),n.quad([d,1.2,.97],[p,1.2,.97],[p,1.42,.95],[d,1.42,.95],l[f%2])}n.kind=h;let u=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let f=0;f<14;f++)n.ball(-.6+f%7*.2,.79,.32+(f/7|0)*.22,.09,u,{d:0,j:.2});n.pop()}K.crate(n,-1,1.1,.55,.4),K.barrel(n,.9,1.2,.9),K.sack(n,.2,1.6,.36),K.sack(n,-.25,1.3,.32),i>1&&K.cart(n,.1,3.2,.7,"#c07a35"),K.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),_n(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),K.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),K.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),K.awning(n,t,3.1,-1,1.7,1.9,1.7,ee/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])K.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),K.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),K.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(K.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Xi(t,i)),n.pop(),e===0)K.shield(n,3.3,1.2,.5),K.shield(n,3.6,.4,.8,"#a8432f");else{K.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),K.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,ee,1]),K.barrel(n,2.7,2,.95),e!==1&&K.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&K.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),_n(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&_n(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?K.crate(n,c,l,.62,n.r()):K.barrel(n,c,l),a>5&&K.crate(n,c-o*.1,l,.5,n.r(),.62)}K.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(K.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),K.pot(n,-2.9,2.2,1.1)),i>1&&K.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,h=a?1.9:2.5+i*.16;n.push(o,0,c);for(let u=0;u<6;u++){let f=u/6*6.283;n.beam([Math.sin(f)*l*.8,0,Math.cos(f)*l*.8],[Math.sin(f)*l*.8,.6,Math.cos(f)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let u=0;u<14;u++){let f=u/14*6.283;n.box(Math.sin(f)*l,.69,Math.cos(f)*l,l*.46,h,.14,t.wood2,{ry:f,j:.16})}n.cyl(0,.69,0,l,l,h,12,t.dark);for(let u of[.3,.72])n.cyl(0,.69+h*u,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),h,14,e===1?t.wall:t.stone,{j:.05}),e===2&&Oi.Wall_Plaster_Straight?ko(n,l*1.02,.69,h,8,1,()=>"duz",{dk:.16}):e===2?K.rstones(n,l+.02,h,34,t.stone,.69):n.cyl(0,.69+h*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?K.dome(n,0,.69+h,0,l*.95,t.wall,{n:14}):n.croof(0,.66+h,0,l+.5,l*1.15,16,Xi(t,i),{bell:1,kind:e===2?3:1}),K.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let u=1;u<5;u++){let f=u/5;n.beam([-.22,.72*(1-f),l+.1+.85*f],[.22,.72*(1-f),l+.1+.85*f],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)K.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&K.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(u,f,d,p)=>{n.push(u,0,f,p),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let m=0;m<x;m++)n.box(-d/2+(m+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},h=(u,f,d,p)=>{n.push(u,0,f),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,p,d*2,t.wall,{tp:.97,j:.02}),n.box(0,p+.4,0,d*2+.12,.14,d*2+.12,t.wall),K.crenel(n,d*1.9,d*1.9,p+.5,t.wall,.32,.24);for(let x=0;x<4;x++)K.win(n,t,1,Math.sin(x*ee/2)*d*.99,p*.62,Math.cos(x*ee/2)*d*.99,x*ee/2,.38,.5);n.pop()};l(0,a,2*r,ee),l(-r,(a+o)/2,o-a,-ee/2),l(r,(a+o)/2,o-a,ee/2);for(let u of[-1,1])l(u*(r/2+.65),o,r-1.3,0);h(-1.6,-3,1.5,i>2?4.3:3);for(let u of[-1,1])h(u*r,o,.85,c+.8),h(u*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),K.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),K.crenel(n,2.6,.9,c+1.45,t.wall),K.tent(n,t,1.9,-.9,1.35,1.9);for(let u of[-1,1])K.cloth(n,u*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");K.dummy(n,-2.6,1.2,.3),K.target(n,3.4,1.7,-.6),K.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),K.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,ee/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);K.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),K.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,ee/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])K.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),K.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),K.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),K.target(n,3.5,.1,-.55),K.target(n,3.6,1.3,-.7),i>1&&K.target(n,3.5,2.5,-.9),K.dummy(n,-2.6,2.4,.3),K.rack(n,t,-.9,1.3,.1),K.banner(n,t,-1.2,4.7,2.9,.9),i>1&&K.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&Is(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),_n(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,ee/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-ee/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&Is(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])K.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),K.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),K.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),K.dummy(n,-2.9,1.7,.3),K.dummy(n,-1.7,2.6,-.2),K.target(n,3.2,1,-.5),i>1&&K.target(n,2,.9,-.2),K.rack(n,t,.3,.9,0),i>2&&K.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),K.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])K.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&K.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Xi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),K.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),K.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&K.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&K.hay(n,3,.6,.95),K.bale(n,-3.1,.5,.4),K.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Xi(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);K.wheel(n,-.4,.95,-.5,.3),K.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])K.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),K.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,ee,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])K.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,K.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),K.push,n.push(0,0,1.2),K.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),K.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),K.barrel(n,1.7,1.4,.8),K.lamp(n,t,-1.6,1.7,ee,1.6),i>2&&K.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?_n(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(_n(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),K.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):_n(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?K.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Xi(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])K.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:Be(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-ee/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=ee+(r-(s-1)/2)*.52;K.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+ee);let l=n.kind;n.kind=4;let h=r%2?"#e8dcc0":t.ban,u=.95,f=1.15,d=1.5;for(let p of[-1,1]){let x=[p*u,0,f],m=[p*u,0,-f],g=[0,d,-f],y=[0,d,f];n.quad(x,m,g,y,n.j(h,.03)),n.quad(y,g,m,x,n.j(h,.03))}n.tri([u,0,-f],[0,d,-f],[-u,0,-f],Be(h,"#000",.2)),n.tri([-u,0,f],[-.18,0,f],[0,d,f],Je(h)),n.tri([.18,0,f],[u,0,f],[0,d,f],Je(h)),n.tri([-.18,0,f-.02],[.18,0,f-.02],[0,d,f-.02],Je("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),_n(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,h=1.55;r.beam([a,Math.sin(c)*h,Math.cos(c)*h],[a,Math.sin(l)*h,Math.cos(l)*h],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*h,Math.cos(c)*h],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),K.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&K.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,ee/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),_n(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,ee/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),K.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&K.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,ee/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();K.lamp(n,t,-5.6,1.1,ee,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),K.rstones(n,1.55,.8,30,"#ab6a50"),K.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let h=0;h<c;h++)for(let u=0;u<4;u++)for(let f=0;f<2;f++)n.box((u-1.5)*.34,h*.19,(f-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Xi(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),K.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),_n(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,ee/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),_n(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,h=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,h,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,K.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,Be(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,Be(s,"#fff",.2)),K.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,ee,1],[.9,1.8,2.6,1]),i>2&&K.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){Ru(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){Ru(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){Ru(n,t,e,i,4.4,3.2,2)}};K.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function Ru(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",h=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let u=9,f=.55+i*.09;for(let p=0;p<u;p++){let x=-c+.95+p*(c*2-1.3)/(u-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let m=Math.round(o*2/.26*f);for(let g=0;g<m;g++){let y=-o+.25+(g+n.r()*.7)*(o*2-.5)/m;if(a===0&&y<-o+3&&x<-c+3||a===1&&y>-1.7&&y<3.6&&x<-c+3.2)continue;let M=(.55+i*.06)*(.8+n.r()*.4),_=n.r()*3,b=Math.cos(_)*.13,w=Math.sin(_)*.13,v=Be(h[0],h[1],n.r()),T=Be(v,l,.5);for(let[I,P]of[[b,w],[-w,b]]){let O=[y-I,.1,x-P],B=[y+I,.1,x+P],z=[y+I*1.25,.1+M,x+P*1.25],W=[y-I*1.25,.1+M,x-P*1.25],j=[0,1,.25],pt=n.ao,N=n.kind;n.ao=0,n.kind=2,n.tri(O,B,z,[T,T,v],j,j,j,[0,0,.28]),n.tri(O,z,W,[T,v,v],j,j,j,[0,.28,.28]),n.tri(B,O,W,[T,T,v],j,j,j,[0,0,.28]),n.tri(B,W,z,[T,v,v],j,j,j,[0,.28,.28]),n.ao=pt,n.kind=N}}}if(K.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),K.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),_n(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),K.hay(n,o-.8,-c+.5,1);else if(a===1){let p=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,p,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,p,12,t.wall,{j:.04}),e===2&&K.rstones(n,1.28,p,40,t.stone,0,.9)),K.door(n,t,e,0,0,1.22,0,.7,1.15),K.win(n,t,e,0,p*.6,1.05,0,.36,.45),e===1?K.dome(n,0,p,0,.95,t.trim,{n:12}):n.croof(0,p-.05,0,1.2,1.2,12,Xi(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,p*.97,1.35],[0,0,1],.7);for(let m=0;m<4;m++){x.push(0,0,0,0,1,0,m*ee/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let y=0;y<6;y++)x.box(.24,.55+y*.3,.02,.5,.05,.04,t.wood);let g=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=g,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,p*.97,.6],[0,p*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let m=0;m<12;m++){let g=m/12*6.283;n.box(Math.sin(g)*.8,0,Math.cos(g)*.8,.43,2.5,.12,t.wood2,{ry:g,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let m of[.5,1.5])n.cyl(0,m,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),K.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let m=0;m<4;m++){let g=m*1.571+.8;n.beam([Math.sin(g)*.6,0,Math.cos(g)*.6],[Math.sin(g)*.6,.5,Math.cos(g)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let p=0;p<2+(i>>1);p++)K.hay(n,o-.9-p*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&K.sack(n,1.5,c+.9,.36)}function Ox(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),K.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),K.crate(n,e*.4,-.2,.45,.3)}function qi(n,t,e,i,s){let r=gi[t],a=new En(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,h,u)=>{let f=new En(5);return f.ao=0,a.subs.push({g:f,p:a.at(...l),ax:h,sp:u,m:a.m.clone()}),f};let o=Or(e),c=ip(n);return a.t=o,c&&(Bx(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(Ox(a,r,i*.62),a.workers=[]):(a.skel=!!s,Fx[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],K.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var np={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},zx=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],ip=n=>n==="main"?.34:np[n]?.2:0;function Bx(n,t,e,i,s){let r=zx[e][np[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=ip(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,h=xn(r,e===1?.94:1),u=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let f=0;f<c;f++)for(let d=0;d<c;d++){let p=-o+f*2*o/c,x=p+2*o/c,m=-o+d*2*o/c,g=m+2*o/c,y=Math.max(1,Math.round(2*o/4.6)),M=f/c*y,_=(f+1)/c*y,b=(1-d/c)*y,w=(1-(d+1)/c)*y;n.quad([p,a,g],[x,a,g],[x,a,m],[p,a,m],h,0,[[M,w],[_,w],[_,b],[M,b]])}n.kind=0;for(let[f,d,p]of[[0,o,0],[o,0,ee/2],[0,-o,ee],[-o,0,-ee/2]]){n.push(f,0,d,p);let x=Math.round(2*o/1.05);for(let m=0;m<x;m++){let g=2*o/x;n.with(e===1?r==="z1a"&&m%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(m+.5)*g,-.1,-.04,g-.04,a+.08+n.r()*.05,.3,u,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[f,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let p=0;p<4;p++){let x=p*1.571+.4;n.box(f*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let f=0;f<3;f++)n.box(0,0,o+.55-f*.25,1.7,.08+f*.07,.28,t.stone);else K.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let f=0;f<9;f++){let d=f*.7+.3,p=o*(1+n.r()*.15);n.ball(Math.sin(d)*p,.1,Math.cos(d)*p,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function sp(n,t,e,i){let s=gi[n],r=new En(77+n),a=Or(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),h=120,u=e.gate,f=[];for(let x=0;x<=h;x++){let m=u+e.gap+(6.28318-2*e.gap)*x/h,g=l(m);f.push([g[0],c(g[0],g[1]),g[1],m])}let d=[.9,2.1,2.5,3,3.4,3.8][a],p=a<3&&n!==1||!a;for(let x=0;x<h;x++){let m=f[x],g=f[x+1],y=g[0]-m[0],M=g[2]-m[2],_=Math.hypot(y,M),b=Math.atan2(-M,y),w=Math.min(m[1],g[1])-.3;if(r.push((m[0]+g[0])/2,w,(m[2]+g[2])/2,b),a)if(p){let v=Math.round(_/.42);for(let T=0;T<v;T++){let I=-_/2+(T+.5)*_/v,P=d+.3+r.r()*.25;r.cyl(I,0,0,.23,.2,P,6,r.j(s.wood,.16)),r.cyl(I,P,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,_,.14,.1,s.dark),r.box(0,d*.85,-.2,_,.14,.1,s.dark),r.box(0,d*.45,.22,_,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,_+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let v=n===1?s.wall:s.stone,T=2.1;r.box(0,0,0,_+.12,d+.3,T,v,{j:.05,tz:.86,tp:1});for(let P=0;P<(n===1?5:11);P++){let O=(r.r()-.5)*(_-.3),B=.2+r.r()*(d-.3);for(let z of[1,-1])r.r()<.7&&r.box(O,B,z*T/2*(1-.14*B/d),.3+r.r()*.35,.17+r.r()*.15,.1,v,{j:.2})}n===1&&r.box(0,d*.78,0,_+.1,.16,T*.96,s.trim),r.box(0,d+.28,0,_+.1,.12,T*.95,n===1?s.stone:s.stone2);let I=Math.max(1,Math.round(_/.8));for(let P=0;P<I;P++){let O=-_/2+(P+.5)*_/I;n===0?(r.cyl(O-.2,d+.3,T*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(O-.2,d+1.15,T*.38,.13,0,.25,5,s.wood2),r.cyl(O+.18,d+.3,T*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(O+.18,d+1.05,T*.38,.13,0,.25,5,s.wood2)):n===1?r.box(O,d+.36,T*.38,.44,.5,.26,v,{tp:.7}):r.box(O,d+.36,T*.38,.5,.42,.3,v,{j:.12})}r.box(0,d+.36,-T*.4,_,.3,.1,n===1?v:s.wood,{})}else if(r.box(-_/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let v of[.7,1.1])r.box(0,v,0,_,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let m of x){let g=m/8*6.28318,y=l(g),M=c(y[0],y[1])-.3;if(r.push(y[0],M,y[1],0),p)Is(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),K.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let _=0;_<8;_++){let b=_/8*6.283;r.box(Math.sin(b)*1.35,d+1.4,Math.cos(b)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),K.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else Is(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(u),m=c(x[0],x[1])-.3,g=2.2;r.push(x[0],m,x[1]);let y=p?s.wood:n===1?s.wall:s.stone,M=d+1.6;for(let _ of[-1,1]){if(r.push(_*(g+.5),0,0),n===2&&!p)r.cyl(0,0,0,1.45,1.25,M,14,y,{j:.08}),K.rstones(r,1.42,M,60,y,0,1.25),r.cyl(0,M,0,1.5,1.5,.25,14,s.wood2,{cap:1}),K.brazier(r,0,0,.5,1.5,M+.2);else{if(r.box(0,0,0,2.2,M,2.3,y,{j:.04,tp:.94}),p)for(let b=0;b<6;b++)for(let w of[-1.12,1.12])r.box(-.95+b*.38,0,w,.3,M,.14,s.wood2,{j:.14});else K.stones(r,2.2,M,2.3,n===1?26:60,y);if(n===1&&!p)r.box(0,M-.7,0,2.24,.2,2.34,s.trim),K.crenel(r,2,2.1,M,y),K.dome(r,0,M,0,.72,s.gold,{n:14});else{r.box(0,M,0,2.5,.16,2.6,s.wood2);for(let b of[-1,1])for(let w of[-1,1])r.box(b*1.05,M,w*1.1,.16,1.2,.16,s.dark);for(let b of[-1.2,1.2])r.box(0,M+.1,b,2.4,.5,.1,s.wood);r.croof(0,M+1.2,0,1.95,1.5,16,p?s.low:s.roof,{bell:1,kind:1})}}K.cloth(r,0,M-.5,1.32,1,2,s.ban,s.trim),r.pop(),K.brazier(r,_*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,g*2-.8,M-2.9,1.5,y,{bot:1,j:.03}),n===0||p?r.gable(0,M-.3,0,g*2-1,2,1.1,p?s.low:s.roof,{trim:s.trim,e:.25}):K.crenel(r,g*2-1,1.4,M-.3,y);for(let _ of[-1,1]){r.push(_*(g-.75),.3,-.7,_*-1.25);for(let b=0;b<4;b++)r.box(-_*(.2+b*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-_*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-_*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let _=0;_<6;_++)r.beam([-1.25+_*.5,2.2,.3],[-1.25+_*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var Gx=["#e8b48a","#c98c5c","#dfa87c"],Iu=class extends En{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function Vx(n,t){let e=new Iu(3+t),i=gi[t],s=i.ban,r=Gx[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=$e.duz;let c=(p,x)=>{for(let[m,g]of[[-1,1],[1,2]])e.part(g,()=>{e.box(m*.11,.1,0,.15,.44,.17,p,{j:0}),e.box(m*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(p,x,m)=>{for(let[g,y,M]of[[-1,3,x],[1,4,m]])e.part(y,()=>{e.box(g*.3,.62,0,.13,.38,.15,p,{j:0}),e.ball(g*.3,.58,.01,.08,r,{d:0,j:0}),M&&M(g*.3)})},h=(p=1.3)=>{e.ball(0,p,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,p-.03,.19,.05,.06,.05,Be(r,"#a05a30",.3),{j:0})},u=(p,x=o)=>{e.box(0,.5,0,.42,.56,.28,p,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},f=(p=1.36)=>{if(t===0)e.cyl(0,p,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,p-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,p-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,p-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,p+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,p,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,p+.06,0],[x*.36,p+.16,0],.08,"#efe6cf"),e.beam([x*.36,p+.16,0],[x*.38,p+.34,0],.06,"#efe6cf",{tp:.3})}},d=p=>{e.push(p-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.56,.05],[p,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(p,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),h(),f(),e.box(0,.62,-.19,.4,.5,.04,Be(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),u(Be(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,p=>{e.beam([p,.1,.12],[p,1.95,.12],.05,"#8a5c34"),e.box(p,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(p,1.7,.12,.02,.2,.02,s,{j:0})}),h(),f();else if(n==="arc"){c("#7d6a4c","#5b3f28"),u(Be(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",p=>{for(let m=0;m<6;m++){let g=(m/6-.5)*2.4,y=((m+1)/6-.5)*2.4;e.beam([p,.62+Math.sin(g)*.55,.1+Math.cos(g)*.24],[p,.62+Math.sin(y)*.55,.1+Math.cos(y)*.24],.05,"#7a4a24")}e.beam([p,.11,.18],[p,1.13,.18],.015,"#efe6cf")}),h(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let p=0;p<3;p++)e.beam([-.1+p*.04,1.1,-.22],[-.16+p*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let p=["#8a5a34","#c9b190","#5a3a26"][t],x=Be(p,"#1c120a",.55);for(let[m,g,y]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(y,()=>{e.beam([m,.78,g],[m,.1,g],.15,p,{tp:.7}),e.box(m,0,g+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,p,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,p,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,p,{d:.27,tp:.7});for(let m of[-1,1])e.box(m*.07,1.78,.92,.05,.14,.05,p,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let m of[-1,1])e.box(m*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});u(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),h(),f(),e.pop()}else if(n==="sheep"){for(let[p,x,m]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(m,()=>e.box(p,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let p=+n[1];e.kind=9,p===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),p===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,p===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,h(),p===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function Hx(n,t,e,i,s){let r=new Dn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new Cn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(Lr),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var rp={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},ap={},Wx=n=>ap[n]||(ap[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Kt(n)));function op(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=Ti(5+t),h=[],u=new Ne,f=new gn,d=new Q(0,1,0),p=new Q,x=new Q,m={},g={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let N in g){let it=Vx(N,t);N[0],m[N]=Hx(n,it,e,g[N]),m[N].list=[]}let y=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],M=new Kt,_=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],b=N=>{let it=[],nt=0;for(let yt=0;yt<N.length;yt++){let Ut=N[yt],st=N[(yt+1)%N.length],Lt=Math.hypot(st[0]-Ut[0],st[1]-Ut[1]);it.push([Ut,st,Lt,nt]),nt+=Lt}return{o:it,s:nt}},w=_.map(b),v=(N,it)=>{it=(it%N.s+N.s)%N.s;for(let[nt,yt,Ut,st]of N.o)if(it<=st+Ut){let Lt=(it-st)/Ut;return[nt[0]+(yt[0]-nt[0])*Lt,nt[1]+(yt[1]-nt[1])*Lt,Math.atan2(yt[0]-nt[0],yt[1]-nt[1])]}return[N.o[0][0][0],N.o[0][0][1],0]},T=(N,it)=>(m[N].list.push(it),h.push(it),it.k=N,it.ph=l()*6.28,it.s=it.s||1,it),I=1.12;for(let N=0;N<34;N++){let it=w[N%w.length];T(["v0","v1","v0"][N%3],{lp:it,d:l()*it.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:I*(.94+l()*.1),c:y[N%5]})}for(let N=0;N<16;N++){let it=N>>1,nt=N%2?.62:-.62;T(N<4?"cav":N<10?"inf":"spr",{lp:w[0],d:-(it*(N<4?2.3:1.35))-(N>=4?1.9:0)+20,v:1.55,off:nt,s:N<4?1.2:1.25,sync:1})}for(let N=0;N<20;N++)T(N<12?"inf":"arc",{x:-20+N%4*1.35-(N<12,0),z:28.4+(N>>2)*1.25,ry:0,drill:N<12?1:0,s:1.22,sync:1});for(let N=0;N<9;N++)T("cav",{x:-31.4+N%3*1.9,z:28.6+(N/3|0)*2.5,ry:0,s:1.15});for(let N=0;N<12;N++)T("spr",{x:15.6+N%4*1.35,z:28.6+(N>>2)*1.35,ry:0,s:1.22,sync:1});for(let N=0;N<18;N++){let it=(N+.5)/18*6.283,nt=a.at(it);Math.abs(nt[0])<6&&nt[1]>30||T(N%3?"spr":"arc",{wall:it,v:.0022*(N%2?1:-1),s:1.15})}for(let N of[-1,1])T("spr",{x:N*2.1,z:40.4,ry:0,s:1.25}),T("inf",{x:N*3.3,z:7.9,ry:0,s:1.25});for(let N=0;N<8;N++)T("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let P=0,O=[],B=300,z=new Float32Array(B*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new Cn(z,4));let W=new Ae(i,s);W.frustumCulled=!1,W.renderOrder=2,n.add(W);let j=0;return{workers(N){m.v2.list=m.v2.list.filter(it=>!it.wk),h.splice(0,h.length,...h.filter(it=>!it.wk)),N.forEach(([it,nt,yt,Ut],st)=>T("v2",{x:it,z:nt,ry:yt,y:Ut,wk:1,s:I,c:y[st%5]}))},wallH(N){j=N},tick(N,it){let nt=0;for(let yt in m){let Ut=m[yt],st=Ut.list,Lt=rp[yt]&&c?c(rp[yt]):null;if(Ut.m.count=Lt?0:st.length,Lt&&Lt.bas(),st.forEach((U,ht)=>{let ct=U.x,Pt=U.z,D=U.ry||0,S=U.y||0,k=0,H=0,V=0;if(U.lp){U.d+=U.v*it;let ft=v(U.lp,U.d),Ft=U.v<0?Math.PI:0;U.a==null&&(U.a=ft[2]+Ft);let zt=ft[2]+Ft-U.a;zt=Math.atan2(Math.sin(zt),Math.cos(zt)),U.a+=zt*Math.min(1,it*5),D=U.a,ct=ft[0]+Math.cos(ft[2])*U.off,Pt=ft[1]-Math.sin(ft[2])*U.off,k=.55,V=Math.abs(U.v)*(yt==="cav"?4.6:5.6)}else if(U.wall!=null){U.wall+=U.v*it;let ft=a.at(U.wall),Ft=a.at(U.wall+.002*Math.sign(U.v));Math.abs(ft[0])<6&&ft[1]>30&&(U.v=-U.v),ct=ft[0],Pt=ft[1],D=Math.atan2(Ft[0]-ft[0],Ft[1]-ft[1]),S=j,k=.4,V=5}else U.wk?H=1:U.drill?H=.7:U.gr&&(k=0);if(S+=U.wk||U.drill||U.lp?0:Math.abs(Math.sin(N*1.6+U.ph))*.02,Lt){let ft=U.ph*.4,Ft=U.wk?0:U.drill||yt==="arc"&&!U.lp&&U.wall==null?(N+(U.drill?0:(ht>>2)*.35))%2.5:9;Lt.ekle(ct,(U.y||0)+(U.wall!=null?j:0)+.04,Pt,D,U.s*.86,U.wk?"sal":U.lp||U.wall!=null?"yur":Ft<1.35?"sal":U.drill?"haz":"dur",U.lp||U.wall!=null?N*Math.max(.75,Math.abs(U.v)*.62)+(U.sync?0:ft):U.wk?N+U.ph:Ft<1.35?Ft:N+ft,U.c?Wx(U.c):null)}else Ut.m.setMatrixAt(ht,u.compose(p.set(ct,S+.04,Pt),f.setFromAxisAngle(d,D),x.setScalar(U.s)));let Z=U.sync?0:U.ph;Ut.an[ht*4]=Z,Ut.an[ht*4+1]=V,Ut.an[ht*4+2]=k,Ut.an[ht*4+3]=H,U.c&&!U.cs&&Ut.m.setColorAt(ht,M.set(U.c)),nt<B&&S<1&&(z[nt*4+3]=S+.1,z[nt*4]=ct+.12,z[nt*4+1]=Pt-.06,z[nt*4+2]=(yt==="cav"?2.1:1.05)*U.s,nt++)}),Lt){Lt.son();continue}Ut.m.instanceMatrix.needsUpdate=!0,Ut.attr.needsUpdate=!0,Ut.m.instanceColor&&(Ut.m.instanceColor.needsUpdate=!0)}i.instanceCount=nt,i.attributes.ip.needsUpdate=!0},dispose(){for(let N in m)n.remove(m[N].m),m[N].m.geometry.dispose(),m[N].m.dispose();n.remove(W)}}}var qs={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var Gn=null,Da=null,zr=null,Ua=!0,ku=0,cp="",Lu={},Du={},Uu={},Xx={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},Qn={kur(n,t){cp=n,Ua=t;let e=()=>{Ua&&Qn.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{Gn&&(document.hidden?Gn.suspend():Ua&&Gn.resume())})},uyan(){try{if(!Gn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Gn=new n,zr=Gn.createGain();let t=Gn.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,zr.gain.value=.85,zr.connect(t),t.connect(Gn.destination)}Gn.state==="suspended"&&Gn.resume(),ku||(ku=1,fetch(cp).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>Gn.decodeAudioData(n,t,e))).then(n=>{Da=n;for(let t in Uu)Qn.dongu(t,Uu[t])}).catch(n=>{console.error(n),setTimeout(()=>ku=0,5e3)}))}catch(n){console.error(n)}},acik:()=>Ua,ayar(n){Ua=n,n&&Qn.uyan(),zr&&zr.gain.setTargetAtTime(n?.85:0,Gn.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!Da||!Ua||!qs[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=Gn.currentTime;if(Lu[s]&&r-Lu[s]<(Xx[s]||.03))return;Lu[s]=r;let a=Gn.createBufferSource(),o=Gn.createGain();a.buffer=Da,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;Gn.createStereoPanner&&e&&(c=Gn.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(zr),a.start(0,qs[n][0],qs[n][1]+.05)},dongu(n,t){if(Uu[n]=t,!Da)return;let e=Du[n];if(!e){if(t<.01)return;let i=Gn.createBufferSource(),s=Gn.createGain();i.buffer=Da,i.loop=!0,i.loopStart=qs[n][0],i.loopEnd=qs[n][0]+qs[n][1],s.gain.value=0,i.connect(s),s.connect(zr),i.start(0,qs[n][0]+Math.random()*qs[n][1]),e=Du[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,Gn.currentTime,.5))},durum:()=>({ac:Gn&&Gn.state,buf:!!Da,d:Object.fromEntries(Object.entries(Du).map(([n,t])=>[n,t.v]))})};var pn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new Q(0,1,0)}};async function Ys(n){if(pn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new rs(r,e,e,12);a.format=ci,a.wrapS=a.wrapT=xs,a.minFilter=Bn,a.magFilter=yn,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,pn.tC.value=a}async function Yi(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),qx(e)}function qx(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(h,u)=>{let[f,d]=i.off[h];return new u(n.slice(s+f,s+f+d*u.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)};if(i.uv&&(a.uv=r("uv",Uint16Array)),!i.fr)return{H:i,g:a};let o=r("an",Uint16Array),c=i.nb*3,l=new as(o,c,i.fr,ci,mi);return l.minFilter=l.magFilter=yn,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var Nu=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,Fu="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",lp={v:n=>n.replace("#include <common>",`#include <common>
`+Nu).replace("#include <beginnormal_vertex>",Fu+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},hp=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function Yx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new an(...n.H.lo,n.H.s)},uW:{value:new ke(n.H.nb*3,n.H.fr)},uGl:{value:new Kt(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new on({shadowSide:Ye});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,pn),c.vertexShader=lp.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+hp).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new Ws({depthPacking:Sa,side:Ye});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+Nu).replace("#include <begin_vertex>",Fu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}function Kx(n,{tU:t=null,gl:e="#ffb347",kb:i=.01,ts:s}={}){let r={tB:{value:n.tb},uQ:{value:new an(...n.H.lo,n.H.s)},uW:{value:new ke(n.nb*3,n.fr)},uGl:{value:new Kt(e)},uTs:{value:s||[2.4,2.6,2,2,2.4,2.2,1.9,2,5,3.1,4.6,6]},tU:{value:t}},a=!!n.H.uv,o=new lr({shadowSide:Ye,alphaToCoverage:!!t,side:Ye,roughness:.8,metalness:0});o.onBeforeCompile=l=>{Object.assign(l.uniforms,r,pn),l.vertexShader=lp.v(l.vertexShader),a&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 ru; varying vec2 vUg;`).replace("vBp=bp;","vBp=bp; vUg=ru;")),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D tU; varying vec2 vUg; float gR,gMt;
`+hp).replace("#include <color_fragment>",`gM=vM; vec3 al=vC.rgb; float bo=step(.4,vE)*step(vE,.6); gR=.8; gMt=0.; gTx=vec3(.5,.5,0.);
${a?"if(gM>11.5){ vec4 k=texture2D(tU,vUg); if(gM>13.5&&gM<14.5){ float a=clamp((k.a-.42)/max(fwidth(k.a),.001)+.5,0.,1.); if(a<.05)discard; diffuseColor.a=a; gR=.62; } else if(gM<12.5)gR=.52; else if(gM>15.5){ gR=.4; gMt=.7; } else if(gM>14.5)gR=.12; else { gR=.78; gTx.g=dot(k.rgb,vec3(.4)); } al*=pow(k.rgb,vec3(2.2)); if(gM>12.5&&gM<13.5)al=mix(al,vI.rgb*dot(al,vec3(.4))*2.6,bo); } else":""}
{ gTx=tri(vBp*uTs[int(gM)],vBn,gM); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo); al*=.55+gTx.r*.9; if(gM>7.5&&gM<9.5){ gMt=gM>8.5?1.:.85; gR=gM>8.5?.22+.22*(1.-gTx.g)+.1*gTx.b:.42; } else if(gM>.5&&gM<3.5){ gMt=.55; gR=.34+.2*(1.-gTx.g); } else if(gM>9.5&&gM<10.5)gR=.55; else if(gM>5.5&&gM<6.5)gR=.62; else gR=.88; } diffuseColor.rgb=al*(.3+.7*vC.a);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=gR;").replace("#include <metalnessmap_fragment>","float metalnessFactor=gMt;").replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=gM>11.5?normalize(vNormal):kab(-vViewPosition,normal,gTx.g,gM>9.5?${(i*.35).toFixed(4)}:gM>7.5&&gM<8.5?${(i*.5).toFixed(4)}:${(i*.28).toFixed(4)});`).replace("#include <emissivemap_fragment>","if(vE>.7){ totalEmissiveRadiance+=mix(uGl,vI.rgb*1.6+uGl*.25,.6)*(vE-.7)*3.3*(1.1+.45*sin(uT*2.4+vBp.y*6.)); } if(gM>11.5&&gM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.10,.035,.02); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.5;")},o.customProgramCacheKey=()=>"canliG"+(a?1:0)+i;let c=new Ws({depthPacking:Sa,side:Ye});return c.onBeforeCompile=l=>{Object.assign(l.uniforms,r),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
`+Nu).replace("#include <begin_vertex>",Fu+"vec3 transformed=Y*q*iB.x+iA.xyz;")},c.customProgramCacheKey=()=>"canliD",{m:o,d:c}}var Ai=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new di,s=t.g,r=(c,l,h)=>new vn(c,l,h);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,i.setAttribute("normal",i.attributes.rn),this.a=["iA","iB","iC"].map(c=>{let l=new Cn(new Float32Array(this.max*4),4);return l.setUsage(Lr),i.setAttribute(c,l),l}),i.instanceCount=0,s.uv&&i.setAttribute("ru",r(s.uv,2,!0)),e.ar&&i.setDrawRange(e.ar[0],e.ar[1]);let{m:a,d:o}=e.g?Kx(t,e):Yx(t,e);this.mesh=new Ae(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,h,u,f=0){if(this.n>=this.max)return;let d=this.n++*4,[p,x,m]=this.a;p.array[d]=t,p.array[d+1]=e,p.array[d+2]=i,p.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=h>0?this.kare(c,l):0,x.array[d+3]=h||0,m.array[d]=u?u[0]:1,m.array[d+1]=u?u[1]:1,m.array[d+2]=u?u[2]:1,m.array[d+3]=f}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},cs=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var Un={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Ki="a01af37",Do=38,Lo=6,Qe=(n,t,e)=>Math.max(t,Math.min(e,n)),Mn=(n,t,e)=>(e=Qe((e-n)/(t-n),0,1),e*e*(3-2*e)),up=(()=>{let n=Do-Lo,t=Math.PI*Lo/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=Do;else{let h=(o-2*n)/Lo;c=n+Math.sin(h)*Lo,l=n+Math.cos(h)*Lo}for(let h=0;h<a;h++)[c,l]=[l,-c];return[c,l]}}})(),ji=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},ks=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(ji(e,i)*(1-a)+ji(e+1,i)*a)*(1-o)+(ji(e,i+1)*(1-a)+ji(e+1,i+1)*a)*o},_r=(n,t)=>ks(n,t)*.55+ks(n*2.1+9,t*2.1)*.3+ks(n*4.3,t*4.3+5)*.15,xi=[-23.6,-14.4,5.4,8],ql=[-66,44,21,26],js=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},Yl=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Ks=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=Mn(43,62,e),r=s*((_r(n*.05+3,t*.05)-.42)*9)+Mn(78,135,i)*(_r(n*.035,t*.035+8)*40-4)+(_r(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=Mn(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=Mn(.45,-.35,c);r=r*(1-Mn(1.1,.2,c))-l*2.4};return o(js(n,t,xi)),o(js(n,t,ql)),o(Yl(n,t)),r};var fp=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Kl=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new rs(a,e,e,i);return o.format=ci,o.colorSpace=qn,o.wrapS=o.wrapT=xs,o.minFilter=Bn,o.magFilter=yn,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},Uo=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),bn={tA:{value:null},tG:{value:null},mA:{value:zl.map(n=>new Q(...n))},mG:{value:Su.map(n=>new Q(...n))},uSD:{value:new Q(0,1,0)}};async function pp(n="",t=1){if(bn.tA.value)return;let[e,i,s]=await Promise.all([Uo(n+"doku.webp?v="+Ki),Uo(n+"zemin.webp?v="+Ki),Uo(n+"agac.webp?v="+Ki),Zd(n+"kit.bin?v="+Ki),tp(n,Ki,me,t)]),r=Vn.tT.value=new Zn(s);r.colorSpace=qn,r.generateMipmaps=!0,r.minFilter=Bn,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,bn.tA.value=Kl(e,5,t?512:256,Ur.length),bn.tG.value=Kl(i,2,t?1024:512,Su.length)}var me={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},Ci=(n,t,e=me.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:me.time,uN:me.night,uS:e,tA:bn.tA,mA:bn.mA,uSD:bn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${Ur.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${$e.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${$e.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${$e.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),Ou={std:Ci(new on({vertexColors:!0,shadowSide:Ye}),"std"),inst:Ci(new on({vertexColors:!0}),"inst"),char:Ci(new on({vertexColors:!0}),"char")},Vn={uF:{value:new ke(170,460)},uB:{value:1},tT:{value:null},ag:{value:Tu.map(n=>new an(...n))},uT:me.time,uN:me.night,uS:me.snow,fg:{value:new Kt}},Zs={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},Zx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},mp=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${Tu.length}]; uniform float uT,uS,uB; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y*uB, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,$x=new Yn({uniforms:Vn,side:Ye,alphaToCoverage:!0,blending:mr,blendEquation:Ui,blendSrc:Ts,blendDst:gr,blendSrcAlpha:gr,blendDstAlpha:Ts,vertexShader:mp.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec2 uF; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Jx=new Yn({uniforms:Vn,side:Ye,vertexShader:mp.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function $s(n){let t=new di,e=new An(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,h,u,f,d,p],x)=>{let m=Zx[o],g=ji(c,h);m&&g>.45&&(o=m[Math.floor((g-.45)/.5501*m.length)]),s.set([c,l,h,u],x*4),r.set([Zs[o][p?1:0],Zs[o][1],f,d],x*4)}),t.setAttribute("it",new Cn(s,4)),t.setAttribute("iu",new Cn(r,4)),t.instanceCount=i;let a=new Ae(t,$x);return a.customDepthMaterial=Jx,a.castShadow=!0,a.frustumCulled=!1,a}var dp={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function Qx(n,t){let e=new En(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=$e.yaprak,e.ball(s,r,a,o,Be(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,Be(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(dp[n]){let s=dp[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=$e.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=Be("#33583a","#6b8f4f",a*.8),h=9,u=e.r();for(let f=0;f<h;f++){let d=(f+u)/h*6.283,p=(f+1+u)/h*6.283,x=(d+p)/2,m=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[Be(l,"#1d3a24",.35),Be(l,"#1d3a24",.3),l],0,0,0,[m,m,m+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(p)*o*.84,c+.12,Math.cos(p)*o*.84],[0,c+1.3,0],[Be(l,"#1d3a24",.3),Be(l,"#1d3a24",.35),Be(l,"#ffffff",.05)],0,0,0,[m,m,m+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let h=s+o*l*.13,u=r+.56;e.beam([s,r,0],[h,u,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=h,r=u}let c=10;for(let l=0;l<c;l++){let h=l/c*6.283+t,u=l%2?.45:.15,f=Be("#4b7a35","#8fae4e",e.r()),d=[s,r,0],p=.1;for(let x=1;x<=5;x++){let m=x/5,g=m*2.1,y=r+u*Math.sin(m*2.2)*1.2-m*m*1.25,M=[s+Math.sin(h)*g,y,Math.cos(h)*g],_=x===5?.02:.34*Math.sin(m*2.4+.4),b=Math.cos(h),w=-Math.sin(h),v=1.1+m*.9;for(let T of[-1,1]){let I=d,P=M,O=[M[0]+b*_*T,M[1]-.14,M[2]+w*_*T],B=[d[0]+b*p*T,d[1]-.06,d[2]+w*p*T],z=T>0?f:Be(f,"#2a5a20",.25);e.quad(I,P,O,B,z,[v,v,v,v]),e.quad(B,O,P,I,Be(z,"#1f4a1a",.35),[v,v,v,v])}d=M,p=_}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=$e.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=$e.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,h=.5*Math.sin(c*2.3),u=.2*(1-c*.8),f=Math.sin(r)*l,d=Math.cos(r)*l,p=Be("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let m=[f+Math.cos(r)*u*x+Math.sin(r)*.07,h-.03,d-Math.sin(r)*u*x+Math.cos(r)*.07],g=[f-Math.sin(r)*.06,h,d-Math.cos(r)*.06],y=[f+Math.sin(r)*.07,h+.02,d+Math.cos(r)*.07],M=[0,1,.1];e.tri(g,m,y,p,M,M,M,[.3,.3,.3]),e.tri(y,m,g,p,M,M,M,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,h=Math.sin(r)*.25,u=Math.cos(r)*.25,f=[0,1,0],d=Je("#4f6a2c"),p=Je("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+h,l,c+u],[d,d,p],f,f,f,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=$e.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=$e.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,h=Math.sin(r)*.16,u=Math.cos(r)*.16,f=.045,d=[0,1,0],p=Je("#4f6e2a"),x=Je("#9db458");for(let m of[1,-1]){let g=[o-Math.cos(r)*f*m,0,c+Math.sin(r)*f*m],y=[o+Math.cos(r)*f*m,0,c-Math.sin(r)*f*m];e.tri(g,y,[o+h,l,c+u],[p,p,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var gp=100,Na=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function tv(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/gp,a=Ti(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,h,u,f,d)=>{let p=s.createRadialGradient(l,h,0,l,h,u),x=m=>`rgb(${[0,1,2].map(g=>g===f?Math.round(m*255):0).join()})`;p.addColorStop(0,x(d)),p.addColorStop(.55,x(d*.72)),p.addColorStop(1,x(0)),s.fillStyle=p,s.fillRect(l-u,h-u,2*u,2*u)};s.fillStyle="#f00";for(let[l,h,u,f]of Na)s.fillRect(l,h,u-l,f-h);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[h,u,f]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let p=0;p<12;p++)o(h+(a()-.5)*f*1.5,u+(a()-.5)*f*1.5,f*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let p=0;p<34;p++){let x=a()*4|0,m=(a()-.5)*2*f;o(h+(x<2?m:x===2?f:-f),u+(x<2?x?f:-f:m),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,h,u,f]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(u-l),h+a()*(f-h),1.3+a()*1.5,2,.4);for(let[l,h,u,f]of Na)for(let d=0;d<(u-l+f-h)*.8;d++){let p=a()*4|0;o(p<2?l+a()*(u-l):p===2?l:u,p<2?p?f:h:h+a()*(f-h),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let h=-3*Math.sin((l-40)*.06);o(h+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(h+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let h=l/90*6.283,u=1;for(let f=.8;f<1.5;f+=.01)if(js(xi[0]+Math.cos(h)*f*xi[2],xi[1]+Math.sin(h)*f*xi[3],xi)>.06){u=f;break}o(xi[0]+Math.cos(h)*u*xi[2],xi[1]+Math.sin(h)*u*xi[3],1+a()*.5,2,.8)}let c=new Hi(i);return c.colorSpace=li,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=Bn,c}function ev(n){let t=new En(8+n),e=gi[n];t.ao=0;let i=(r,a,o)=>Na.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));Na.forEach(([r,a,o,c],l)=>{for(let[h,u,f,d,p]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(f-h,d-u),m=0;for(;m<x-.2;){let g=Math.min(x-m,.62+t.r()*.6),y=(m+g/2)/x,M=h+(f-h)*y,_=u+(d-u)*y;!i(M,_,l)&&t.r()>.03&&s(M,_,p,g-.06),m+=g}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;Na.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function xp(n,t={}){let e=t.q??1,i=new Nl({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=Pr,i.shadowMap.autoUpdate=!1,i.toneMapping=po,i.toneMappingExposure=1.08;let s=new Si,r=new kn(28,1,4,700);s.fog=new _s("#c5dfeb",170,460),s.background=new Kt("#a9d3ee");let a=new _i("#fff0d0",3.1),o=new Wi("#cfe6ff","#a08c5c",1.75),c=new _i("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let h=new Ss("#ff9a3c",0,26,1.6),u=new Ss("#ffb860",0,30,1.6);h.position.set(0,2.4,19),u.position.set(0,4,8),s.add(h,u);let f=me.tr.value=t.tr??0,d=t.lv||(()=>1),p={},x=null,m=null,g=0,y=!0,M=()=>{let F={...Un};return f!==2&&delete F.trap,F},_=(F,ot,Rt,L={})=>new Yn({vertexShader:F,fragmentShader:ot,uniforms:Rt,transparent:!0,depthWrite:!1,...L}),b={tMap:{value:null},c0:{value:new Kt},c1:{value:new Kt},c2:{value:new Kt},rk:{value:new Kt},hi:{value:new Kt},sh:{value:new Kt("#d8c391")}},w=new on({color:"#fff"});w.onBeforeCompile=F=>{Object.assign(F.uniforms,b,{uS:me.snow,uT:me.time,tG:bn.tG,mG:bn.mG,uTr:me.tr}),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${gp.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let v=e?160:120,T=new An(300,300,v,v).rotateX(-Math.PI/2),I=T.attributes.position,P=F=>{let ot=Math.sign(F),Rt=Math.abs(F)/150;return ot*150*(Rt*.55+Rt*Rt*.45)};for(let F=0;F<I.count;F++){let ot=P(I.getX(F)),Rt=P(I.getZ(F));I.setXYZ(F,ot,Ks(ot,Rt),Rt)}T.computeVertexNormals();let O=new Ae(T,w);O.receiveShadow=!0,O.frustumCulled=!1,s.add(O);let B={uT:me.time,w0:{value:new Kt},w1:{value:new Kt},uN:me.night,fg:{value:new Kt},uS:me.snow},z=_("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,B),W=(F,ot,Rt,L,G,dt)=>{let At=new An(Rt-F,L-ot,G,dt).rotateX(-Math.PI/2).translate((F+Rt)/2,-.42,(ot+L)/2),Y=At.attributes.position,tt=new Float32Array(Y.count);for(let Ct=0;Ct<Y.count;Ct++)tt[Ct]=-.42-Ks(Y.getX(Ct),Y.getZ(Ct));At.setAttribute("dp",new vn(tt,1));let jt=new Ae(At,z);jt.renderOrder=1,s.add(jt)};W(-31,-25,-16.5,-4,48,64),W(-94,10,-40,78,60,70),W(42,-150,74,150,32,200);let j=new An(1,1),pt=(F,ot,Rt)=>{let L=new di;L.index=j.index,L.setAttribute("position",j.attributes.position),L.setAttribute("uv",j.attributes.uv),L.instanceCount=0;let G=new Ae(L,_(F,ot,{uT:me.time,uN:me.night},{blending:Rt?uo:pr}));return G.frustumCulled=!1,G.renderOrder=3,s.add(G),{g:L,m:G,set(dt){let At=new Float32Array(dt.flat());L.setAttribute("ip",new Cn(At,4)),L.instanceCount=dt.length}}},N="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",nt=pt(N+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),yt=pt(N+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),Ut=pt(N+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),st=pt("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),Lt={value:new Q},U=pt(N.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);U.m.material.uniforms.uS=me.snow,U.m.material.uniforms.uC=Lt,U.m.material.uniforms.tT=Vn.tT;{let F=Ti(4);U.set(Array.from({length:e?900:420},()=>[F(),F(),F(),F()]))}let ht=pt(N+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),ct=new di,Pt=_("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),D=(F,ot)=>{let Rt=new Ae(F.done(),Ou.std);return Rt.castShadow=Rt.receiveShadow=!0,ot&&Rt.position.set(...ot),Rt},S={};function k(F){let ot=p[F];ot&&(s.remove(ot.grp),ot.grp.traverse(Xt=>Xt.geometry&&!Xt.userData.ortak&&Xt.geometry.dispose()));let[Rt,L,G,dt]=Un[F],At=d(F),Y=new zn,tt;F==="wall"?tt=sp(f,At,up,()=>0):(tt=qi(F,f,At,G,S[F]),Y.position.set(Rt,.02,L),Y.rotation.y=dt),Y.add(D(tt));let jt=[];for(let Xt of tt.subs){let ne=D(Xt.g);ne.position.copy(Xt.p);let qt=new gn,le=new Q,he=new Q;Xt.m.decompose(le,qt,he),ne.scale.copy(he),ne.quaternion.copy(qt),ne.receiveShadow=!1,Y.add(ne),jt.push([ne,new Q(...Xt.ax),Xt.sp])}if(tt.oak)for(let Xt of Ps([["ulu",tt.oak[0],tt.oak[1]+.1,tt.oak[2],tt.oak[3]*.92,1,1]],()=>.1))Y.add(Xt);s.add(Y);let Ct=Xt=>[Xt[0]+(F==="wall"?0:Rt),Xt[1],Xt[2]+(F==="wall"?0:L),Xt[3]];p[F]={grp:Y,spin:jt,l:At,top:F==="wall"?6:tt.top,fires:tt.fires.map(Ct),smokes:tt.smokes.map(Ct),lamps:tt.lamps.map(Ct),workers:tt.workers.map(Xt=>[Xt[0]+Rt,Xt[1]+L,Xt[2]+dt,Xt[3]||0]),born:0}}function H(){let F=[],ot=[],Rt=[],L=[];for(let G in p){for(let dt of p[G].fires)F.push(dt),Rt.push([dt[0],dt[1]+dt[3]*.6,dt[2],dt[3]*1.5]),dt[1]<4&&L.push([dt[0],0,dt[2],5+dt[3]*5]);p[G].smokes.forEach((dt,At)=>{for(let Y=0;Y<7;Y++)ot.push([dt[0],dt[1],dt[2],(Y/7+ji(dt[0],dt[2]+At))%1])});for(let dt of p[G].lamps)Rt.push([dt[0],dt[1],dt[2],dt[3]*.9]),dt[1]<4&&L.push([dt[0],0,dt[2],7*dt[3]]);G!=="wall"&&p[G].l&&G!=="rally"&&L.push([Un[G][0]+1,0,Un[G][1]+Un[G][2]*.7,Un[G][2]*2.1])}nt.set(F.length?F:[[0,-50,0,0]]),yt.set(ot.length?ot:[[0,-50,0,0]]),Ut.set(Rt),st.set(L),m&&m.wallH(p.wall?[0,1.6,1.9,3.15,3.55,3.95][Or(p.wall.l)]:0),m&&m.workers(Object.values(p).flatMap(G=>G.workers)),i.shadowMap.needsUpdate=!0}let V=[],Z=null;function ft(){V.forEach(Nt=>{s.remove(Nt),Nt.userData.ortak||Nt.geometry.dispose(),Nt.dispose&&Nt.dispose()});let F=[],ot=[],Rt=[[],[],[],[],[]];V=[];let L=fp[f],G=Ti(99+f),dt={},At=(Nt,Zt,ie,we,ge)=>{if(Pa[Nt]){ot.push(...Fr(Nt,Zt,ge??Ks(Zt,ie),ie,we*Pa[Nt],G,Ks));return}if(Zs[Nt]){F.push([Nt,Zt,ge??Ks(Zt,ie)-.04,ie,we*Zs[Nt][2]*(.92+G()*.16),G()<.5?1:-1,.9+G()*.16]);return}if(Io[Nt]){ot.push([Nt,Zt,ge??Ks(Zt,ie)-.03,ie,we*Io[Nt]*(.85+G()*.3),1,.9+G()*.2]);return}if(Nt==="rock"||Nt==="dikili"){let On=Nt==="dikili"?4:[0,1,2,3,1,0][Math.floor(G()*6)];Rt[On].push([Zt,ge??Ks(Zt,ie)-.05,ie,we*(Nt==="rock"?1.9:1.55),G()*6.28]);return}let Fe=G()<.5?0:1,Ke=Nt+Fe;(dt[Ke]=dt[Ke]||[]).push([Zt,ge??Ks(Zt,ie)-.04,ie,we,G()*6.28])},Y=M(),tt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],jt=(Nt,Zt,ie)=>{if(tt.some(we=>Nt>we[0]-ie*.3&&Nt<we[2]+ie*.3&&Zt>we[1]-ie*.3&&Zt<we[3]+ie*.3))return!1;for(let we in Y){let[ge,Fe,Ke]=Y[we];if(we!=="wall"&&Math.abs(Nt-ge)<Ke+ie&&Math.abs(Zt-Fe)<Ke+ie)return!1}return!0},Ct=(Nt,Zt,ie)=>[...Na,[-5.6,13.4,5.6,24.6]].some(ge=>Nt>ge[0]-ie&&Nt<ge[2]+ie&&Zt>ge[1]-ie&&Zt<ge[3]+ie);for(let Nt=0;Nt<7;Nt++){let Zt=Nt/7*6.283+.2,ie=28.4+Math.sin(Zt)*3.1,we=27.8+Math.cos(Zt)*3.1;Rt[Nt%2?4:3].push([ie,0,we,Nt%2?1.35:1.8,Zt+Math.PI])}Rt[0].push([28.4,0,27.8,3.4,.4]);for(let Nt=0;Nt<22;Nt++){let Zt=G()*6.283,ie=48+G()*55,we=Math.cos(Zt)*ie,ge=Math.sin(Zt)*ie;if(!(Math.max(Math.abs(we),Math.abs(ge))<45||Yl(we,ge)<.5||js(we,ge,ql)<.2||ge>36&&Math.abs(we)<6)){At("dikili",we,ge,1+G()*1.1);for(let Fe=0;Fe<3;Fe++)At("rock",we+(G()-.5)*5,ge+(G()-.5)*5,.7+G()*.8)}}for(let[Nt,Zt]of[[4.6,40.6],[-4.6,40.6]])At("dikili",Nt,Zt,.95);{let Nt=(Zt,ie,we,ge,Fe)=>{for(let Ke=0,On=0;Ke<Zt*14&&On<Zt;Ke++){let jn=G()*6.283,ue=we+G()*(ge-we),Ji=ge<50,Hn=Ji?(G()-.5)*68:Math.cos(jn)*ue,Ot=Ji?(G()-.5)*68:Math.sin(jn)*ue;(Ji?!jt(Hn,Ot,1.1)||Ct(Hn,Ot,.8)||js(Hn,Ot,xi)<.25:Math.max(Math.abs(Hn),Math.abs(Ot))<45||Yl(Hn,Ot)<.5||js(Hn,Ot,ql)<.2||Ot>36&&Math.abs(Hn)<6)||(At(ie[Math.floor(G()*ie.length)],Hn,Ot,Fe*(.8+G()*.4)),On++)}};Nt(9,["kayalar","kutukler"],0,1,.8),Nt(f===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),Nt(26,["kayalar","kayalar","kutukler"],48,110,1.1),f!==1&&Nt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),f===0&&(At("magara",-52,-30,1.6),At("magara",48,34,1.4),At("buz",-29.2,-21.5,.62),At("buz",-18.6,-5.6,.55))}let Xt=Do-2.9;for(let Nt=-Xt+2;Nt<=Xt-2;Nt+=2.7){let Zt=()=>(G()-.5)*.5,ie=L.row[Math.floor((Nt+60)/9.5)%3];At(ie,Nt+Zt(),-Xt+Zt(),.6+G()*.14),At(ie,-Xt+Zt(),Nt+Zt(),.6+G()*.14),Math.abs(Nt)>5&&At(G()<.35?L.row[2]:"bush",Nt+Zt(),Xt+Zt()-.2,G()<.5?.5:.6),At(G()<.35?L.row[1]:"bush",Xt+Zt()-.2,Nt+Zt(),.52)}for(let[Nt,Zt,ie]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let we=Zt;we<ie;we+=2.6)for(let ge of[-1,1]){let Fe=Nt?ge*3.1:we,Ke=Nt?we:ge*3.1;jt(Fe,Ke,-.4)&&At("bush",Fe,Ke,.8)}for(let Nt=0;Nt<260;Nt++){let Zt=(G()-.5)*70,ie=(G()-.5)*70;!jt(Zt,ie,.9)||Ct(Zt,ie,1)||js(Zt,ie,xi)<.3||_r(Zt*.16+5,ie*.16)>.52&&At(G()<.7?L.trees[Math.floor(G()*8)]:"bush",Zt,ie,.6+G()*.22)}for(let Nt=0;Nt<(e?1500:600);Nt++){let Zt=(G()-.5)*90,ie=(G()-.5)*90;if(!jt(Zt,ie,.12)||Ct(Zt,ie,.1)||js(Zt,ie,xi)<.12||Math.abs(Math.max(Math.abs(Zt),Math.abs(ie))-Do)<1.9)continue;let we=G();we<.82?At("grass",Zt,ie,.8+G()*.6):we<.92?At(f===1?"grass":"flower",Zt,ie,.7+G()*.4):we<.965?At("rock",Zt,ie,.4+G()*.5):f===1?At("rock",Zt,ie,.6+G()*.4):At("fern",Zt,ie,.8+G()*.5)}if(f!==1)for(let[Nt,Zt]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])jt(Nt,Zt,.3)&&At("stump",Nt,Zt,.95);for(let Nt=0;Nt<26;Nt++){let Zt=G()*6.283,ie=xi[0]+Math.cos(Zt)*xi[2]*1.16,we=xi[1]+Math.sin(Zt)*xi[3]*1.12;if(jt(ie,we,-.6)){let ge=G();At(ge<.4?"rock":ge<.8?"reed":"bush",ie,we,ge<.4||ge>=.8?.4+G()*.4:.8+G()*.4)}}for(let Nt=0;Nt<(e?1500:800);Nt++){let Zt=G()*6.283,ie=47+Math.pow(G(),.8)*95,we=Math.cos(Zt)*ie*1.02,ge=Math.sin(Zt)*ie;if(Math.max(Math.abs(we),Math.abs(ge))<45||Yl(we,ge)<.5||js(we,ge,ql)<.2||ge>36&&Math.abs(we+3*Math.sin((ge-40)*.06))<5||_r(we*.06,ge*.06+20)<.43&&G()<.85)continue;let Ke=Ks(we,ge);Ke>17||At(G()<.9?L.trees[Math.floor(G()*8)]:G()<.5?"rock":"bush",we,ge,.85+G()*.5,Ke-.1)}let ne=new Ne,qt=new gn,le=new Q(0,1,0),he=new Kt;{let Nt=e?60:44,Zt=F.filter(ge=>Nr[ge[0]]&&Math.hypot(ge[1],ge[3])<Nt),ie=F.filter(ge=>!Zt.includes(ge)),we=$s(ie);for(let ge of[...Ps(Zt,G),...Ps(ot.filter(Fe=>Fe[0]==="bush"||!Io[Fe[0]]),G),...Ps(ot.filter(Fe=>Fe[0]!=="bush"&&Io[Fe[0]]),G,!1)])s.add(ge),V.push(ge);s.add(we),V.push(we),ht.set(f===2?F.filter(ge=>ge[0]==="kiraz"&&Math.abs(ge[1])<40&&Math.abs(ge[3])<40).flatMap(ge=>[0,1,2,3].map(Fe=>[ge[1]+(ji(Fe,ge[1])-.5)*3,ji(ge[3],Fe),ge[3]+(ji(ge[1],Fe)-.5)*3,3+Fe*.4])):[[0,0,0,-50]])}Rt.forEach((Nt,Zt)=>{if(!Nt.length)return;let ie=new Dn(Po(Zt,f===1),Cu,Nt.length),we=new Kt(f===1?"#fff0d8":f===2?"#e8efdf":"#e6edf5");ie.customDepthMaterial=yr,ie.userData.ortak=1,Nt.forEach(([ge,Fe,Ke,On,jn],ue)=>{ie.setMatrixAt(ue,ne.compose(new Q(ge,Fe,Ke),qt.setFromAxisAngle(le,jn),new Q(On,On*(.9+G()*.25),On))),ie.setColorAt(ue,he.copy(we).multiplyScalar(.95+G()*.3))}),ie.castShadow=ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),V.push(ie)});for(let Nt in dt){let Zt=Nt.slice(0,-1),ie=new Dn(Qx(Zt,+Nt.slice(-1)),Ou.inst,dt[Nt].length);dt[Nt].forEach(([we,ge,Fe,Ke,On],jn)=>{ie.setMatrixAt(jn,ne.compose(new Q(we,ge,Fe),qt.setFromAxisAngle(le,On),new Q(Ke,Ke*(.92+G()*.2),Ke)));let ue=.86+G()*.26;ie.setColorAt(jn,Zt==="grass"||Zt==="reed"?he.set((Be(L.g1,"#ffffff",.25).map,"#fff")).setRGB(f===1?1.25:ue,f===1?1:ue,f===1?.7:ue):Zt==="rock"?he.set(L.rock).multiplyScalar(1.9):he.setRGB(ue,ue,ue*.95))}),ie.castShadow=!["grass","flower","fern","reed"].includes(Zt),ie.receiveShadow=!0,ie.frustumCulled=!1,s.add(ie),V.push(ie)}}function Ft(){let F=fp[f],ot=me.night.value;b.c0.value.set(F.g0),b.c1.value.set(F.g1),b.c2.value.set(F.g2),b.rk.value.set(F.rock),b.hi.value.set(F.hi),B.w0.value.set(F.w0),B.w1.value.set(F.w1);let Rt=new Kt(F.sky).lerp(new Kt("#0e1a35"),ot),L=new Kt(F.fog).lerp(new Kt("#142240"),ot);s.background.copy(Rt.lerp(L,.6)),s.fog.color.copy(L),B.fg.value.copy(L),Vn.fg.value.copy(L),a.color.set("#fff0d2").lerp(new Kt("#7fa4ff"),ot),a.intensity=3.1*(1-ot)+.95*ot,o.intensity=1.75*(1-ot)+.62*ot,o.color.set("#d2e8ff").lerp(new Kt("#5a76c8"),ot),o.groundColor.set(f===1?"#c09a5c":"#9a9a5c").lerp(new Kt("#28305a"),ot),c.intensity=.5*(1-ot)+.06*ot,h.intensity=26*(.25+ot*2.2),u.intensity=60*ot}let zt=0,Gt={},te=F=>{let ot="u"+f+F;return Gt[ot]?Gt[ot].mesh?Gt[ot]:null:(Gt[ot]={},Promise.all([Yi(ot+".bin?v="+Ki),Ys("canli.webp?v="+Ki)]).then(([Rt])=>{let L=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+ot[1]],G=new Ai(Rt,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),dt=G.ekle;G.ekle=(At,Y,tt,jt,Ct,Xt,ne,qt)=>dt.call(G,At,Y,tt,jt,Ct,Xt,ne,0,0,0,qt||L,0),s.add(G.mesh),Gt[ot]=G}).catch(Rt=>{console.error(Rt)}),null)};function Wt(){for(let F in Gt)Gt[F].mesh&&(Gt[F].mesh.visible=!1);b.tMap.value&&b.tMap.value.dispose(),b.tMap.value=tv(f,M(),e?2048:1024),Z&&(s.remove(Z),Z.geometry.dispose()),Z=D(ev(f)),s.add(Z);for(let F in p)F in M()||(s.remove(p[F].grp),delete p[F]);for(let F in M())k(F);ft(),m&&m.dispose(),m=op(s,f,Ou.char,{blobG:ct,blobM:Pt,quad:j,WALL:up,HS:Do,asker:te}),H(),Ft()}let xt={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},J=()=>{xt.td=Qe(xt.td,34,210),xt.tx=Qe(xt.tx,-36,36),xt.tz=Qe(xt.tz,-36,40),xt.tp=Qe(xt.tp,.42,1.2)},Mt=()=>{let F=Math.cos(xt.p)*xt.d;r.position.set(xt.x+Math.sin(xt.a)*F,Math.sin(xt.p)*xt.d,xt.z+Math.cos(xt.a)*F),r.lookAt(xt.x,1,xt.z)},kt=new Map,R=0,It=0,rt=0,lt=0,gt=(F,ot)=>{let Rt=2*Math.tan(r.fov*Math.PI/360)*xt.d/n.clientHeight,L=-F*Rt,G=-ot*Rt/Math.sin(xt.p),dt=Math.sin(xt.a),At=Math.cos(xt.a);return[L*At+G*dt,-L*dt+G*At]},Jt=null;n.addEventListener("pointerdown",F=>{if(!Jt){try{n.setPointerCapture(F.pointerId)}catch{}kt.set(F.pointerId,[F.clientX,F.clientY]),kt.size===1&&(R=0),It=rt=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",F=>{let ot=kt.get(F.pointerId);if(!ot)return;let Rt=[F.clientX,F.clientY];if(kt.size===1){let L=Rt[0]-ot[0],G=Rt[1]-ot[1];if(R+=Math.abs(L)+Math.abs(G),R<7)return;if(F.buttons===2||F.shiftKey)xt.ta-=L*.006,xt.tp+=G*.004;else{let[dt,At]=gt(L,G);xt.tx+=dt,xt.tz+=At,xt.x+=dt,xt.z+=At,It=dt,rt=At}}else{R=99;let L=[...kt.entries()].find(([Xt])=>Xt!==F.pointerId)[1],G=Math.hypot(ot[0]-L[0],ot[1]-L[1]),dt=Math.hypot(Rt[0]-L[0],Rt[1]-L[1]),At=Math.atan2(ot[1]-L[1],ot[0]-L[0]),Y=Math.atan2(Rt[1]-L[1],Rt[0]-L[0]);G>8&&dt>8&&(xt.td*=G/dt);let tt=Y-At;tt>3&&(tt-=6.283),tt<-3&&(tt+=6.283),xt.ta+=tt;let[jt,Ct]=gt((Rt[0]-ot[0])/2,(Rt[1]-ot[1])/2);xt.tx+=jt,xt.tz+=Ct}kt.set(F.pointerId,Rt),J()});let Vt=F=>{if(kt.has(F.pointerId)){if(kt.delete(F.pointerId),F.type==="pointerup"&&R<7&&!kt.size){let ot=n.getBoundingClientRect(),Rt=A(F.clientX-ot.left,F.clientY-ot.top);t.tap&&t.tap(Rt)}kt.size&&(R=99)}};n.addEventListener("pointerup",Vt),n.addEventListener("pointercancel",Vt),n.addEventListener("contextmenu",F=>F.preventDefault()),n.addEventListener("wheel",F=>{F.preventDefault(),!Jt&&(xt.td*=Math.exp(F.deltaY*.0012),J())},{passive:!1});let Et=new Q,E=(F,ot,Rt)=>(Et.set(F,ot,Rt).project(r),[(Et.x*.5+.5)*n.clientWidth,(-Et.y*.5+.5)*n.clientHeight,Et.z]);function A(F,ot){let Rt=null,L=1;for(let G in p){let[dt,At,Y]=Un[G],tt=Math.min(p[G].top,9),jt=E(dt,tt*.4,At),Ct=E(dt+Math.cos(xt.a)*Y,tt*.4,At-Math.sin(xt.a)*Y),Xt=Math.hypot(Ct[0]-jt[0],Ct[1]-jt[1]),ne=Math.hypot((F-jt[0])/Xt,(ot-jt[1])/(Xt*.9));ne<L&&(L=ne,Rt=G)}return Rt}let X=()=>{let F=n.clientWidth,ot=n.clientHeight;!F||!ot||(i.setSize(F,ot,!1),r.aspect=F/ot,r.updateProjectionMatrix())};new ResizeObserver(X).observe(n),X(),Wt(),Mt();let vt=performance.now(),St=0,Bt=0,Yt=0;function Dt(F){if(t.elle||(g=requestAnimationFrame(Dt)),!y)return;let ot=Math.min(.1,(F-lt)/1e3||.016);lt=F;let Rt=me.time.value=(F-vt)/1e3;if(Yt++,Jt){Jt.kare(ot,F,Rt);return}if(bn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(zt-=ot)<0){zt=.3+Math.random()*.4;let G=me.night.value,dt=me.snow.value;if(Qn.dongu("d_ruzgar",.08+dt*.24),Qn.dongu("d_kus",(1-dt)*(1-G)*.34),Qn.dongu("d_gece",(1-dt)*G*.3),G<.5&&Math.random()<.5){let At=Un.smith;if(At){let Y=Math.hypot(At[0]-xt.x,At[1]-xt.z);Qn.cal("cekic",.22*Math.max(0,1-Y/(xt.d*.6+10)),0,1)}}}pn.uT.value=Rt,pn.uN.value=me.night.value,pn.uSD.value.copy(bn.uSD.value),kt.size||(xt.tx+=It,xt.tz+=rt,It*=.92,rt*=.92,J());let L=1-Math.exp(-ot*11);for(let G of["x","z","d","a","p"])xt[G]+=(xt["t"+G]-xt[G])*L;if(Mt(),Math.abs(St-me.night.value)>.002&&(me.night.value+=(St-me.night.value)*Math.min(1,ot*2.2),Ft()),Math.abs(Bt-me.snow.value)>.002){let G=me.snow.value;me.snow.value+=(Bt-G)*Math.min(1,ot*1.6),G>.5!=me.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let G in p){let dt=p[G];for(let[At,Y,tt]of dt.spin)At.rotateOnAxis(Y,tt*ot);if(dt.born){let At=(F-dt.born)/620;if(At<1){let Y=1+.16*Math.sin(At*Math.PI)*(1-At)-Math.pow(1-At,4)*.5;dt.grp.scale.set(2-Y,Y,2-Y)}else dt.grp.scale.set(1,1,1),dt.born=0}}h.intensity=26*(.25+me.night.value*2.2)*(1+.14*Math.sin(Rt*11)*Math.sin(Rt*7.3)),Lt.value.set(xt.x+Math.sin(xt.a)*8,0,xt.z+Math.cos(xt.a)*8),U.m.visible=me.snow.value>.02,m&&m.tick(Rt,ot),i.render(s,r),t.frame&&t.frame(E,F)}return t.elle||(g=requestAnimationFrame(Dt)),{kare:Dt,sc:s,yeni(F){f=F,me.tr.value=F;for(let ot in S)delete S[ot];Wt()},ic:{wm:z,WU:B,smat:_,look:Ft},alt(F){Jt=F,kt.clear(),It=rt=0,F||(Ft(),X(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:X,C:xt,S:p,re:i,SLOT:Un,scr:E,pick:A,stage:Or,lim:J,set(F){if(F.lv&&(d=F.lv),F.tr!=null&&F.tr!==f)f=F.tr,me.tr.value=f,Wt();else if(F.lv){let ot=0;for(let Rt in M())(!p[Rt]||p[Rt].l!==d(Rt))&&((p[Rt]?Or(p[Rt].l):-1)!==Or(d(Rt))&&!S[Rt]?(k(Rt),p[Rt].born=performance.now(),ot=1):p[Rt].l=d(Rt));ot&&H()}F.night!=null&&(St=+F.night),F.snow!=null&&(Bt=F.snow?1:0)},insa(F,ot){["wall","rally","trap"].includes(F)||!p[F]||!!S[F]==!!ot||(S[F]=ot?1:0,k(F),p[F].born=performance.now(),H())},focus(F,ot){let[Rt,L,G]=Un[F];xt.tx=Rt+.5,xt.tz=L+.5,xt.td=ot||Math.max(46,G*11),It=rt=0,J()},live(F){y=F},frames:()=>Yt,info:()=>i.info.render}}var zu=[[.1192,.1609,.0346],[.0676,.0696,.0214],[.2025,.1899,.1227],[.2468,.2321,.203],[.6221,.4162,.1964],[.3949,.1732,.0664],[.6831,.7427,.8219],[.2437,.1731,.1041]];function Bu(n){let{F:t,FW:e,FH:i,RX:s,RZ:r,TX:a,N:o,Y:c,tur:l}=n,h=2*c/o,u=o*o,f=(st,Lt,U)=>st<Lt?Lt:st>U?U:st,d=(st,Lt,U)=>(U=f((U-st)/(Lt-st),0,1),U*U*(3-2*U)),p=(st,Lt)=>{let U=Math.imul(st,374761393)+Math.imul(Lt,668265263)|0;return U=Math.imul(U^U>>>13,1274126177),((U^U>>>16)>>>0)/4294967296},x=(st,Lt)=>{let U=Math.floor(st),ht=Math.floor(Lt),ct=st-U,Pt=Lt-ht,D=ct*ct*ct*(ct*(ct*6-15)+10),S=Pt*Pt*Pt*(Pt*(Pt*6-15)+10);return(p(U,ht)*(1-D)+p(U+1,ht)*D)*(1-S)+(p(U,ht+1)*(1-D)+p(U+1,ht+1)*D)*S},m=(st,Lt)=>x(st,Lt)*.53+x(st*2.03+9,Lt*2.03+3)*.27+x(st*4.1+5,Lt*4.1+7)*.13+x(st*8.2,Lt*8.2)*.07,g=new Float32Array(u),y=new Float32Array(u),M=new Float32Array(u),_=new Float32Array(u),b=new Float32Array(8);for(let st=0;st<o;st++)for(let Lt=0;Lt<o;Lt++){let U=st*o+Lt,ht=-c+Lt*h,ct=-c+st*h,Pt=ht+(x(ht*.07,ct*.07)-.5)*9+(x(ht*.24+8,ct*.24)-.5)*3,D=ct+(x(ht*.07+40,ct*.07+9)-.5)*9+(x(ht*.24,ct*.24+31)-.5)*3;if(Math.abs(ht)>s||Math.abs(ct)>r){M[U]=-3,_[U]=1;continue}let S=(xt,J)=>{let Mt=f((xt+s)/a-.5,0,e-1.001),kt=f((J+r)/a-.5,0,i-1.001),R=Mt|0,It=kt|0,rt=Mt-R,lt=kt-It,gt=(It*e+R)*8,Jt=gt+e*8,Vt=(1-rt)*(1-lt),Et=rt*(1-lt),E=(1-rt)*lt,A=rt*lt;for(let X=0;X<8;X++)b[X]=t[gt+X]*Vt+t[gt+8+X]*Et+t[Jt+X]*E+t[Jt+8+X]*A};S(ht,ct);let k=1-d(.22,.55,b[7]),H=b[2],V=b[3],Z=b[0];S(Pt,D);let ft=d(.36,.66,b[2]*.65+H*.35)*k,Ft=d(.34,.8,b[3]*.6+V*.4)*k,zt=b[0]*.55+Z*.45+(m(ht*.2+5,ct*.2)-.5)*.1,Gt=d(.44,.66,zt),te=1-d(.28,.46,zt);_[U]=Gt,M[U]=Math.max(0,(m(ht*.035+3,ct*.035)-.42)*2.6)*k*te-Gt*3-d(.4,.47,zt)*.3,b[5]>.4&&(M[U]+=d(.4,.8,b[5])*k*te*(1-ft)*.7*Math.pow(1-Math.abs(2*x(ht*.085+ct*.03,ct*.05)-1),2.2));let Wt=Math.max(ft,Ft*.3)*te;Wt>.02&&(y[U]=Wt*(.75+.5*m(ht*.05+70,ct*.05)))}let w=[];for(let st=o+1;st<u-o-1;st++)y[st]>0&&st%o&&st%o<o-1&&w.push(st);let v=w.length,T=new Int32Array(u).fill(-1),I=new Float32Array(u).fill(1e9),P=[[1,1],[-1,1],[o,1],[-o,1],[o+1,1.414],[o-1,1.414],[1-o,1.414],[-1-o,1.414]],O=new Int32Array(v);{let st=[],Lt=[],U=(S,k)=>{let H=st.length;for(st.push(S),Lt.push(k);H;){let V=H-1>>1;if(st[V]<=S)break;st[H]=st[V],Lt[H]=Lt[V],H=V}st[H]=S,Lt[H]=k},ht=()=>{let S=Lt[0],k=st.pop(),H=Lt.pop(),V=st.length;if(V){let Z=0;for(;;){let ft=2*Z+1;if(ft>=V||(ft+1<V&&st[ft+1]<st[ft]&&ft++,st[ft]>=k))break;st[Z]=st[ft],Lt[Z]=Lt[ft],Z=ft}st[Z]=k,Lt[Z]=H}return S},ct=S=>.3+1.9*x(S%o*.13,(S/o|0)*.13)+.9*p(S%o,S/o|0);for(let S of w)for(let[k,H]of P)if(y[S+k]<=0){let V=H*ct(S);V<I[S]&&(I[S]=V,T[S]=S+k)}for(let S of w)T[S]>=0&&U(I[S],S);let Pt=new Uint8Array(u),D=0;for(;st.length;){let S=ht();if(!Pt[S]){Pt[S]=1,O[D++]=S;for(let[k,H]of P){let V=S+k;if(y[V]<=0||Pt[V])continue;let Z=I[S]+H*ct(V);Z<I[V]&&(I[V]=Z,T[V]=S,U(Z,V))}}}O=O.subarray(0,D)}let B=O.length,z=new Float32Array(u),W=new Int32Array(65537),j=new Int32Array(B);for(let st=0;st<l;st++){for(let ht=0;ht<B;ht++)z[O[ht]]=1;for(let ht=B-1;ht>=0;ht--){let ct=O[ht],Pt=T[ct];y[Pt]>0&&(z[Pt]+=z[ct])}let Lt=0;for(let ht=0;ht<B;ht++){let ct=O[ht],Pt=T[ct],D=Math.abs(ct-Pt),S=(D===1||D===o?1:1.414)*h,k=f(1.75*Math.pow(z[ct]*h*h,-.29),.18,1.45);g[ct]=(y[Pt]>0?g[Pt]:0)+S*k*y[ct],g[ct]>Lt&&(Lt=g[ct])}if(st===l-1)break;for(let ht=0;ht<B;ht++){let ct=O[ht],Pt=0,D=T[ct];for(let[S,k]of P){let H=ct+S,V=(g[ct]-(y[H]>0?g[H]:0))/k*(.86+.28*p(ct+S,st+7));V>Pt&&(Pt=V,D=H)}T[ct]=D}W.fill(0);let U=65535/Lt;for(let ht=0;ht<B;ht++)W[(g[O[ht]]*U|0)+1]++;for(let ht=1;ht<65537;ht++)W[ht]+=W[ht-1];for(let ht=0;ht<B;ht++){let ct=O[ht];j[W[g[ct]*U|0]++]=ct}O.set(j)}let pt=new Float32Array(u),N=[4,2,2,2,2,1,1,1,1];for(let st of w){let Lt=g[st]*4;for(let U=0;U<8;U++)Lt+=g[st+P[U][0]]*(U<4?2:1);pt[st]=Lt/16}for(let st of w){let Lt=st%o*h,U=(st/o|0)*h,ht=g[st]*.35+pt[st]*.65;g[st]=21*Math.tanh(ht/21)+y[st]*(m(Lt*.45,U*.45)-.5)*1.5*d(.5,3,ht)}for(let st=0;st<u;st++)g[st]=M[st]+(y[st]>0?g[st]:0);let it=(st,Lt)=>{let U=new Float32Array(u),ht=new Float32Array(u),ct=1/(2*Lt+1);for(let Pt=0;Pt<o;Pt++){let D=0,S=Pt*o;for(let k=-Lt;k<=Lt;k++)D+=st[S+f(k,0,o-1)];for(let k=0;k<o;k++)U[S+k]=D*ct,D+=st[S+f(k+Lt+1,0,o-1)]-st[S+f(k-Lt,0,o-1)]}for(let Pt=0;Pt<o;Pt++){let D=0;for(let S=-Lt;S<=Lt;S++)D+=U[f(S,0,o-1)*o+Pt];for(let S=0;S<o;S++)ht[S*o+Pt]=D*ct,D+=U[f(S+Lt+1,0,o-1)*o+Pt]-U[f(S-Lt,0,o-1)*o+Pt]}return ht},nt=it(g,2),yt=it(g,9),Ut=new Uint8Array(u*4);for(let st=0;st<o;st++)for(let Lt=0;Lt<o;Lt++){let U=st*o+Lt,ht=(g[st*o+Math.min(Lt+1,o-1)]-g[st*o+Math.max(Lt-1,0)])/(2*h),ct=(g[Math.min(st+1,o-1)*o+Lt]-g[Math.max(st-1,0)*o+Lt])/(2*h),Pt=1/Math.hypot(ht,1,ct);Ut[U*4]=f(127.5-ht*Pt*127.5,0,255),Ut[U*4+1]=f(127.5-ct*Pt*127.5,0,255),Ut[U*4+2]=f(128+(g[U]-nt[U])*90+(g[U]-yt[U])*22,0,255),Ut[U*4+3]=y[U]>0?f(Math.log2(1+z[U])*22,0,255):0}return{H:g,R:Ut}}var vp=n=>new Promise((t,e)=>{let i;try{i=new Worker(URL.createObjectURL(new Blob([`const f=${Bu.toString()};onmessage=e=>{const r=f(e.data);postMessage(r,[r.H.buffer,r.R.buffer]);}`],{type:"text/javascript"}))),i.onmessage=s=>{t(s.data),i.terminate()},i.onerror=s=>{i.terminate();try{t(Bu(n))}catch(r){e(r)}},i.postMessage(n)}catch{try{t(Bu(n))}catch(r){e(r)}}});var jl=-.42,yp={tA:{value:null},mA2:{value:zu.map(n=>new Q(...n))}},nv=null,_p=(n,t,e)=>nv||=Uo(n+"arazi.webp?v="+t).then(i=>{yp.tA.value=Kl(i,2,e?1024:512,zu.length)});async function Mp({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,q:a,yolT:o,Yb:c}){let h=a?1024:768,u=2*480/h,{H:f,R:d}=await vp({F:n,FW:t,FH:e,RX:i,RZ:s,TX:r,N:h,Y:480,tur:7}),p=new Uint16Array(h*h);for(let ct=0;ct<h*h;ct++)p[ct]=ho.toHalfFloat(f[ct]);let x=new as(p,h,h,wa,mi);x.minFilter=x.magFilter=yn,x.needsUpdate=!0;let m=new as(d,h,h);m.minFilter=Bn,m.magFilter=yn,m.generateMipmaps=!0,m.anisotropy=4,m.needsUpdate=!0;let g=512,y=new Uint8Array(g*g*4),M=new as(y,g,g);M.minFilter=Bn,M.magFilter=yn,M.generateMipmaps=!0;{let ct=960/g;for(let Pt=0;Pt<g;Pt++)for(let D=0;D<g;D++){let S=-480+(D+.5)*ct,k=-480+(Pt+.5)*ct,H=Qe((S+i)/r-.5,0,t-1.001),V=Qe((k+s)/r-.5,0,e-1.001),Z=H|0,ft=V|0,Ft=H-Z,zt=V-ft,Gt=(ft*t+Z)*8,te=Gt+t*8,Wt=(Pt*g+D)*4;[4,5,6].forEach((xt,J)=>{y[Wt+J]=255*((n[Gt+xt]*(1-Ft)+n[Gt+8+xt]*Ft)*(1-zt)+(n[te+xt]*(1-Ft)+n[te+8+xt]*Ft)*zt)})}}let _=new Float32Array(g*g),b=(ct,Pt,D,S)=>{let k=960/g,H=(ct+480)/k-.5,V=(Pt+480)/k-.5,Z=D/k;for(let ft=Math.max(0,Math.ceil(V-Z));ft<=Math.min(g-1,V+Z);ft++)for(let Ft=Math.max(0,Math.ceil(H-Z));Ft<=Math.min(g-1,H+Z);Ft++){let zt=Math.hypot(Ft-H,ft-V)/Z;zt<1&&(_[ft*g+Ft]+=S*(1-zt*zt))}},w=()=>{for(let ct=0;ct<g*g;ct++)y[ct*4+3]=255*(1-Math.exp(-_[ct]));M.needsUpdate=!0},v=(ct,Pt)=>{let D=Qe((ct+480)/u,0,h-1.001),S=Qe((Pt+480)/u,0,h-1.001),k=D|0,H=S|0,V=D-k,Z=S-H,ft=H*h+k;return(f[ft]*(1-V)+f[ft+1]*V)*(1-Z)+(f[ft+h]*(1-V)+f[ft+h+1]*V)*Z},T=(ct,Pt)=>Math.max(v(ct,Pt),-.5),I=16,P=a?84:62,O=420,B=new di,z=new An(1,1,I,I).rotateX(-Math.PI/2).translate(.5,0,.5);B.index=z.index,B.setAttribute("position",z.attributes.position),B.setAttribute("normal",z.attributes.normal);let W=new Cn(new Float32Array(O*4),4);W.setUsage(Lr),B.setAttribute("nd",W),B.instanceCount=0;let j={...yp,hT:{value:x},nT:{value:m},kT:{value:M},tMap:{value:o},tC:pn.tC,tG:bn.tG,mG:bn.mG,uT:me.time,uN:me.night,uK:{value:new Q},uGn:{value:new Q(-.4,.76,.53)}},pt=new on({color:"#fff"});pt.onBeforeCompile=ct=>{Object.assign(ct.uniforms,j),ct.vertexShader=ct.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 nd; uniform sampler2D hT; uniform vec3 uK; varying vec3 vWp; float hh(vec2 p){ return textureLod(hT,(p+${480 .toFixed(1)})/${(2*480).toFixed(1)}+${(.5/h).toFixed(7)},0.).r; }`).replace("#include <begin_vertex>",`vec2 g=position.xz*${I.toFixed(1)}; float ce=nd.z/${I.toFixed(1)}; vec2 p2=nd.xy+g*ce; float h0=max(hh(p2),${jl}); float dd=distance(uK,vec3(p2.x,h0,p2.y)); float mo=smoothstep(.62,.97,dd/(${P.toFixed(1)}*exp2(nd.w))); g-=fract(g*.5)*2.*mo; p2=nd.xy+g*ce; vec3 transformed=vec3(p2.x,max(hh(p2),${jl}),p2.y); vWp=transformed;`),ct.fragmentShader=ct.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform sampler2D tMap,hT,nT,kT; uniform sampler2DArray tG,tC,tA; uniform vec3 mG[8],mA2[8],uK,uGn; uniform float uT,uN; float gLv,gKy,gSu,gSp; vec3 gN;
vec3 A(vec2 p,int l){return texture(tA,vec3(p,float(l))).rgb/mA2[l];} vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float lu(vec3 c){return dot(c,vec3(.3,.55,.15));} float yk(float m,float a,float b){return smoothstep(-.22,.22,m-.5+(b-a)*.35);}
float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 su(vec2 w,float dp,float bz,float uz){ float yk1=1.-smoothstep(60.,260.,uz); vec2 e=vec2(.35,0.); mat2 m=mat2(.8,-.6,.6,.8);
#define DL(p) (n2((p)*.55+vec2(uT*.28,uT*.17))*.55+n2(m*(p)*1.25-vec2(uT*.33,-uT*.21))*.3+n2((p)*2.9+vec2(-uT*.5,uT*.4))*.15)
float a=DL(w); vec3 n=normalize(vec3((a-DL(w+e))*1.5*yk1,1.,(a-DL(w+e.yx))*1.5*yk1)); gN=mix(n,vec3(0.,1.,0.),bz); float b=n2(w*.05+uT*.01)*.6+n2(w*.13+7.)*.4; vec3 v=normalize(uK-vWp); float fr=pow(1.-max(dot(n,v),0.),4.);
vec3 k=mix(vec3(.17,.42,.40),vec3(.035,.175,.235),smoothstep(.1,1.5,dp)); k=mix(k,vec3(.016,.082,.14),smoothstep(1.2,2.9,dp+b*.5)); k*=.86+.3*b; k=mix(k,vec3(.42,.60,.74),fr*.55*(1.-bz)); vec3 hv=normalize(v+uGn); gSp=pow(max(dot(n,hv),0.),140.)*1.5*yk1*(1.-bz);
float kp=smoothstep(.46,.0,dp+.16*sin(uT*1.1+n2(w*.4)*9.)+(a-.5)*.5); k=mix(k,vec3(.80,.88,.90),kp*.62*(.35+.65*yk1)); vec3 bu=mix(vec3(.50,.66,.75),vec3(.80,.89,.95),n2(w*.22)*.6+n2(w*1.1)*.4); float ct=smoothstep(.035,.0,abs(n2(w*.19+3.)-.5))+smoothstep(.02,.0,abs(n2(w*.43+13.)-.5))*.6; bu=mix(bu,vec3(.93,.97,1.),ct*.6+kp*.8); return mix(k,bu*.86,bz); }`).replace("#include <color_fragment>",`vec2 w=vWp.xz, uv=(w+${480 .toFixed(1)})/${(2*480).toFixed(1)}; vec2 ut=uv+${(.5/h).toFixed(7)}; float uz=distance(uK,vWp), ic=step(max(abs(w.x),abs(w.y)),${479 .toFixed(1)}); vec4 nn=texture2D(nT,ut), kl=texture2D(kT,uv)*ic; float hY=ic>.5?texture2D(hT,ut).r:-3.; gN=vec3(nn.x*2.-1.,0.,nn.y*2.-1.); gN.y=sqrt(max(.05,1.-dot(gN.xz,gN.xz))); if(ic<.5)gN=vec3(0.,1.,0.);
float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*1.9)*.5+n2(w*5.3)*.5, bu=n2(w*.017+3.)*.6+n2(w*.041+11.)*.4; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.4+(a-.5)*.55; float sn=smoothstep(.36,.64,kl.x+e*step(.01,kl.x)), ds=smoothstep(.36,.64,kl.y+e*step(.01,kl.y)), gz=kl.z, or=kl.w; float dp=${jl}-hY+(b-.5)*.1; gSu=smoothstep(-.03,.03,dp); gSp=0.; gLv=0.; gKy=0.; float mx=smoothstep(.3,.7,n2(w*.17+9.)); vec3 bs;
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
#include <opaque_fragment>`)};let N=new Ae(B,pt);N.frustumCulled=!1,N.receiveShadow=!0,N.renderOrder=-1;let it=new bs,nt=new Ne,yt=new Vi,Ut=[15,30,60,120,240,480,960],st=0,Lt=(ct,Pt,D,S)=>{let k=Math.max(ct-S.x,0,S.x-ct-D),H=Math.max(Pt-S.z,0,S.z-Pt-D),V=Math.max(0,S.y-15);return k*k+H*H+V*V},U=(ct,Pt,D,S)=>{let k=Ut[D];if(yt.min.set(ct,jl-.1,Pt),yt.max.set(ct+k,18,Pt+k),!!it.intersectsBox(yt)){if(D>0&&Lt(ct,Pt,k,S)<(P*2**(D-1))**2){let H=k/2;U(ct,Pt,D-1,S),U(ct+H,Pt,D-1,S),U(ct,Pt+H,D-1,S),U(ct+H,Pt+H,D-1,S);return}if(st<O){let H=W.array,V=st++*4;H[V]=ct,H[V+1]=Pt,H[V+2]=k,H[V+3]=D}}};return{mesh:N,kare:ct=>{it.setFromProjectionMatrix(nt.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse)),st=0,j.uK.value.copy(ct.position);for(let Pt=-5;Pt<5;Pt++)for(let D=-5;D<5;D++)U(Pt*960+480-960,D*960+480-960,6,ct.position);W.needsUpdate=!0,B.instanceCount=st},yer:v,zem:T,golge:b,golgeBit:w,H:f,R:d,N:h,Y:480,C:u,GU:j,say:()=>st}}var bp=["#8e2a20","#1f4e79","#2f6b34","#5a3478","#a8741f","#2b2b30","#1d7d78","#d9cba4"].map(n=>new Kt(n)),Br=null,iv=()=>{if(Br)return Br;let n=document.createElement("canvas");n.width=768,n.height=384;let t=n.getContext("2d");Br=new Hi(n),Br.colorSpace=qn,Br.anisotropy=4;for(let e=0;e<18;e++){let i=new Image;i.onload=()=>{t.drawImage(i,e%6*128+5,Math.floor(e/6)*128+5,118,118),Br.needsUpdate=!0},i.src="art/kl"+e+".webp"}return Br},Fa=class{constructor(t,e=60){this.max=e;let i=new di,s=new An(1,1,12,20);i.index=s.index,i.setAttribute("position",s.attributes.position),this.a=["fA","fB","fC"].map(r=>{let a=new Cn(new Float32Array(e*4),4);return i.setAttribute(r,a),a}),i.instanceCount=0,this.m=new Ae(i,new Yn({side:Ye,uniforms:{tE:{value:iv()},uT:me.time,uN:me.night,uF:Vn.uF,fg:Vn.fg,uP:{value:1}},vertexShader:"attribute vec4 fA,fB,fC; uniform float uT; varying vec2 v; varying vec3 c1,c2; varying float vE,vF,vL; void main(){ v=position.xy+.5; float h=1.-v.y, w=v.x-.5; float ph=uT*2.1+fA.x*1.7+fA.z; float kes=h*(.16)*smoothstep(.0,.5,abs(w)*2.)*0.; vec3 p=vec3(w*1.05*(1.-.03*h),-h*1.75,0.); float d=h*h; p.z=(.16*sin(ph-h*4.2+w*2.)+.07*sin(ph*1.7+w*7.-h*6.))*d+.05*sin(w*9.+ph*.6)*h+.20*d+.05; float dz=.16*cos(ph-h*4.2+w*2.)*2.*d+.45*cos(w*9.+ph*.6)*h; vL=clamp(.80-dz*.55,.35,1.25); float c=cos(fB.x),s=sin(fB.x); p.xz=vec2(p.x*c+p.z*s,-p.x*s+p.z*c); p=p*fA.w+fA.xyz; c1=fB.yzw; c2=fC.xyz; vE=fC.w; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }",fragmentShader:`uniform sampler2D tE; uniform float uN,uP; uniform vec2 uF; uniform vec3 fg; varying vec2 v; varying vec3 c1,c2; varying float vE,vF,vL; void main(){ float h=1.-v.y, w=abs(v.x-.5)*2.; float alt=1.-.19*(1.-w)*1.; float diz=.80+.20*w; if(h>1.-.20*(1.-abs(fract(v.x*1.)-.5)*0.)*w*0.-.0 || h>.82+.18*(w<.5?1.-w*2.:(w*2.-1.))*1.)discard; float al=.82+.18*(w<.5?1.-w*2.:(w*2.-1.)); vec3 k=c1; float ken=max(smoothstep(.80,.83,w),smoothstep(al-.09,al-.075,h)); ken=max(ken,1.-smoothstep(.045,.06,h)); k=mix(k,c2,ken); float cz=smoothstep(.022,.0,abs(w-.76))+smoothstep(.012,.0,abs(h-al+.105))+smoothstep(.012,.0,abs(h-.078)); k=mix(k,vec3(.72,.49,.16),clamp(cz,0.,1.)*step(w,.79)); float sac=smoothstep(al-.028,al-.02,h); k=mix(k,vec3(.80,.58,.22)*(.7+.3*step(.5,fract(v.x*46.))),sac);
vec2 e=vec2((v.x-.5)/.66+.5,(v.y-.545)/.66*1.67+.5); if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.){ float i=floor(vE+.5); vec2 q=vec2((mod(i,6.)+e.x)/6.,1.-(floor(i/6.)+1.-e.y)/3.); vec4 t=texture2D(tE,q); k=mix(k,t.rgb,t.a*.97); } float dk=.94+.06*sin(v.x*420.)*sin(v.y*640.); k*=vL*dk*1.55*mix(1.,.30,uN)*(gl_FrontFacing?1.:.78); k=mix(k,k*vec3(.75,.85,1.3),uN); k=mix(k,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.m.frustumCulled=!1,t.add(this.m)}diz(t){let e=0,[i,s,r]=this.a;for(let a of t){if(e>=this.max)break;let o=bp[a.em[1]%8],c=bp[a.em[2]%8];i.array.set([a.x,a.y,a.z,a.s],e*4),s.array.set([a.a||0,o.r,o.g,o.b],e*4),r.array.set([c.r,c.g,c.b,Math.max(0,a.em[4]-100)],e*4),e++}this.m.geometry.instanceCount=e;for(let a of this.a)a.needsUpdate=!0}},Oa=(n,t,e,i,s=1.05,r=0)=>{n.cyl(t,r,e,.07,.055,i,8,"#5a3d26"),n.box(t,r+i-.1,e+.03,s*1.16,.07,.07,"#6b4a2c"),n.ball(t,r+i+.12,e,.11,"#d9a94a",{d:1,sy:1.5});for(let a of[-1,1])n.ball(t+a*s*.58,r+i-.06,e+.03,.06,"#d9a94a",{d:1})};var sv=150,No=6.28318;var za=(n,t,e)=>n+(t-n)*e;var rv=121,Vb=2*sv/(rv-1);var Zl=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[za(a[0],o[0],r),za(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function Fo(n,t){let e=qi("main",n,t,7.4),i=gi[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let u=0;u<a;u++){let f=.62+u/(a-1)*(No-1.24),d=10.1;_n(e,i,n,Math.max(1,s-1),Math.sin(f)*d,Math.cos(f)*d,2.5,2.1,1.35,{ry:f+Math.PI,rh:n===1?.8:1.3})}let l=34,h=.2;for(let u=0;u<l;u++){let f=h+(No-2*h)*(u+.5)/l,d=No*r/l*.96;e.push(Math.sin(f)*r,0,Math.cos(f)*r,f),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let p of[-1,1])e.box(p*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let u=0;u<8;u++){let f=u<2?(u?1:-1)*h*1.05:h+(No-2*h)*(u-1)/7,d=Math.sin(f)*r,p=Math.cos(f)*r;e.push(d,0,p,f),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?K.dome(e,0,c+1.2,0,.85,u<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),u<2&&K.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function Oo(n){let t=new En(31),e=gi[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*No+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return K.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),K.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}var Mr=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new di,r=new An(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new Cn(new Float32Array(i*4),4),this.c=new Cn(new Float32Array(i*4),4),this.e=new Cn(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Ae(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:mr,blendEquation:Ui,blendSrc:Ts,blendDst:fo}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,h,u,f=0,d=0,p=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:u,ek:f,g:d,sr:p,o:0,d:Math.random()*6}),x.c=h}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,za(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,za(o.r,c.r,s),za(o.g,c.g,s),za(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},tn=n=>new Kt(n),Ge={ates:[tn("#ff9a2e"),tn("#c81e04")],duman:[tn("#5a4a44"),tn("#2a2526")],toz:[tn("#cbb48c"),tn("#a8946c")],buz:[tn("#d4f1ff"),tn("#74bfe6")],kaya:[tn("#8f8d80"),tn("#6b6a60")],yesil:[tn("#b8ffcf"),tn("#2fdc7c")],zehir:[tn("#ffe28a"),tn("#e08a1c")],su:[tn("#ffffff"),tn("#9fdfe0")],sudk:[tn("#5fd8c0"),tn("#2b8f98")],kan:[tn("#ffd8b0"),tn("#c8583a")],altin:[tn("#fff3b0"),tn("#ffc23a")],kar:[tn("#ffffff"),tn("#dbe8f4")]};function wp(n,t){let e={tMap:{value:n},tC:pn.tC,uT:me.time,tG:bn.tG,mG:bn.mG,uN:me.night},i=new on({color:"#fff"});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")},i}var Hb=["#6fa3e0","#35c2b8","#8cc45c"].map(tn),Sp=tn("#a03028"),Js=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6];var bi=15,Qs=bi*.8660254,Nn=(n,t)=>bi*(n+.5*(t&1)),Fn=n=>-n*Qs,Gr=6.28318,Zi=(n,t,e)=>new Q(n,t,e),ls=(n,t,e)=>n+(t-n)*e,zi=(n=1)=>(Math.random()-.5)*2*n,Gu=Zi(-46,88,62).normalize();var Vr=["#5b93d8","#2fb8ae","#7fbf50"].map(tn),av={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"};function zo(n){let t=new En(17),e="#8a5c34",i="#5a3a20";t.ao=0;let s=(r,a)=>{for(let o of[-1,1])for(let c of r)K.wheel(t,o*.8,a,c,a)};if(n==="cat"){s([-.8,.8],.42);for(let r of[-1,1])t.box(r*.55,.42,0,.16,.18,2.5,e),t.beam([r*.55,.55,.5],[r*.5,1.7,0],.15,e),t.beam([r*.55,.55,-.6],[r*.5,1.7,0],.13,e);t.box(0,1.62,0,1.2,.16,.18,i),t.box(0,.42,1.1,1.2,.16,.16,i),t.box(0,.42,-1.1,1.2,.16,.16,i),t.beam([0,.75,.75],[0,1.95,-1.15],.14,"#a5753f"),t.ball(0,2.05,-1.25,.24,"#8b8f92",{d:1,rough:.08}),t.box(0,.45,.62,.4,.45,.4,"#6b6f72")}else if(n==="ram"){s([-.8,0,.8],.36);for(let r of[-1,1]){t.box(r*.55,.34,0,.14,.16,2.5,e);for(let a of[-1,1])t.beam([r*.55,.4,a],[r*.42,1.65,a],.13,e)}t.push(0,0,0,Math.PI/2),t.gable(0,1.62,0,2.5,1.35,.62,"#6d4a2c",{e:.1}),t.pop(),t.beam([0,.95,-1.1],[0,.95,1.75],.3,i,{n:7}),t.ball(0,.95,1.8,.24,"#8f969c",{d:1,sy:1})}else K.cart(t,0,0,0,n==="yuk"?"g":void 0),K.sack(t,.2,.2,.3,.62),K.sack(t,-.25,-.2,.32,.62),K.crate(t,0,-.45,.42,.2,.62);return t.done()}function ov(){let n=new En(77),t=gi[2];n.workers=[],n.subs=[];for(let e=0;e<7;e++){let i=e/7*Gr;e!==3&&K.rune(n,t,Math.sin(i)*4,Math.cos(i)*4,2.4+e%3*.5,i)}return n.with("kaya",()=>{n.cyl(0,0,0,2.3,2.1,.4,12,"#a7a99c",{cap:1,j:.06}),n.cyl(0,.4,0,1.3,1.1,.5,9,"#b9bbae",{cap:1,j:.06})}),n.em=1.6,n.cyl(0,.92,0,.8,.8,.05,12,"#5ff0d0",{cap:1}),n.em=0,n}function cv(n){let t=Oo(n),e=gi[n];t.with("kalas",()=>{for(let i=0;i<26;i++){let s=i/26*Gr;if(i>24||i<1)continue;let r=Math.sin(s)*6.6,a=Math.cos(s)*6.6;t.cyl(r,-.3,a,.34,.3,2.7+i%3*.2,6,e.wood),t.cyl(r,2.4+i%3*.2,a,.3,0,.5,6,e.wood2)}});for(let i of[-1,1]){t.push(i*1.9,0,6.4);for(let s of[-1,1])for(let r of[-1,1])t.beam([s*.7,0,r*.7],[s*.55,4,r*.55],.2,e.wood2);t.box(0,3.6,0,1.7,.16,1.7,e.wood),t.croof(0,4.8,0,1.5,1.1,4,"#7a3a26",{n:4,rot:Math.PI/4}),t.pop()}return t}async function Tp(n,{E:t,G:e,bio:i,q:s=1,v:r="0",sec:a,isaret:o,gun:c}){let{re:l,ic:h}=n,u=l.domElement,f=new Si,d=new kn(30,1,3,5200),p=e.W.seed,x=t.RAD,m=6;f.fog=new _s("#c5dfeb",150,400),f.background=new Kt("#a9d3ee"),await Promise.all([Ys("canli.webp?v="+r),_p("",r,s)]);let g=new _i("#fff0d0",3.1),y=new Wi("#cfe6ff","#a08c5c",1.75),M=new _i("#ffe0b8",.45),_=s?2048:1024;g.castShadow=!0,g.shadow.mapSize.set(_,_),g.shadow.bias=-7e-4,g.shadow.normalBias=.08,g.shadow.radius=2,M.position.set(60,40,10),f.add(g,g.target,y,M);let b=2.5,w=(x+m)*bi,v=(x+m)*Qs,T=Math.ceil(2*w/b),I=Math.ceil(2*v/b),P=new Float32Array(T*I*8),O=(q,et)=>t.inW(q,et)?t.tile(q,et,p):{k:"lake"};{let q=new Float32Array(T*I),et=Math.ceil(bi*1.15/b),at=(bi*.46)**2;for(let ut=-x-m;ut<=x+m;ut++)for(let bt=-x-m;bt<=x+m;bt++){let Tt=O(bt,ut),Ht=i(bt,ut,p),re=[Tt.k==="lake"?1:0,Tt.k==="wood"?1:0,Tt.k==="mount"?1:0,Tt.k==="hill"?1:0,Ht[0],Ht[1],Ht[2],Tt.k==="npc"||Tt.k==="oasis"?1:0],oe=(Nn(bt,ut)+w)/b,Se=(Fn(ut)+v)/b;for(let Ee=Math.max(0,Math.floor(Se-et));Ee<=Math.min(I-1,Se+et);Ee++)for(let Te=Math.max(0,Math.floor(oe-et));Te<=Math.min(T-1,oe+et);Te++){let ve=(Te+.5-oe)*b,ye=(Ee+.5-Se)*b,fe=Math.exp(-(ve*ve+ye*ye)/at);if(fe<.004)continue;let xe=Ee*T+Te;q[xe]+=fe;for(let ce=0;ce<8;ce++)re[ce]&&(P[xe*8+ce]+=re[ce]*fe)}}for(let ut=0;ut<T*I;ut++)for(let bt=0;bt<8;bt++)P[ut*8+bt]=q[ut]<.01?bt?0:1:P[ut*8+bt]/q[ut]}let B=new Float32Array(8),z=(q,et)=>{let at=Qe((q+w)/b-.5,0,T-1.001),ut=Qe((et+v)/b-.5,0,I-1.001),bt=at|0,Tt=ut|0,Ht=at-bt,re=ut-Tt,oe=(Tt*T+bt)*8,Se=oe+8,Ee=oe+T*8,Te=Ee+8,ve=(1-Ht)*(1-re),ye=Ht*(1-re),fe=(1-Ht)*re,xe=Ht*re;for(let ce=0;ce<8;ce++)B[ce]=P[oe+ce]*ve+P[Se+ce]*ye+P[Ee+ce]*fe+P[Te+ce]*xe;return B},W=480,j=s?1536:1024,pt=document.createElement("canvas");pt.width=pt.height=j;let N=pt.getContext("2d"),it=j/(2*W),nt=new Hi(pt);nt.colorSpace=li,nt.generateMipmaps=!0,nt.minFilter=Bn,nt.anisotropy=4;let yt=(q,et,at,ut,bt)=>{let Tt=(q+W)*it,Ht=(et+W)*it,re=N.createRadialGradient(Tt,Ht,0,Tt,Ht,at*it);re.addColorStop(0,`rgba(${ut},${bt})`),re.addColorStop(.72,`rgba(${ut},${bt})`),re.addColorStop(1,`rgba(${ut},0)`),N.fillStyle=re,N.beginPath(),N.arc(Tt,Ht,at*it,0,Gr),N.fill()},Ut="";function st(){let q=Object.keys(e.V).filter(et=>e.V[et].kind==="v").sort().join();if(q!==Ut){Ut=q,N.globalCompositeOperation="source-over",N.fillStyle="#000",N.fillRect(0,0,j,j),N.globalCompositeOperation="lighter";for(let et=-x;et<=x;et++)for(let at=-x;at<=x;at++){let ut=O(at,et);ut.k==="npc"?yt(Nn(at,et),Fn(et),6.2,"255,0,0",.75):ut.k==="oasis"&&yt(Nn(at,et),Fn(et),5,"255,0,0",.5)}for(let et in e.V)if(e.V[et].kind==="v"){let[at,ut]=t.xy(et);yt(Nn(at,ut),Fn(ut),8.6,"255,0,0",.8),yt(Nn(at,ut),Fn(ut),6.6,"0,0,255",1)}nt.needsUpdate=!0}}st();let Lt=await Mp({F:P,FW:T,FH:I,RX:w,RZ:v,TX:b,q:s,yolT:nt,Yb:W}),{yer:U,zem:ht}=Lt,ct=(q,et)=>Math.hypot(U(q+.9,et)-U(q-.9,et),U(q,et+.9)-U(q,et-.9))/1.8;f.add(Lt.mesh);let Pt=60,D=s?26:20,S=new Map,k=["cam","cam","ikiz","hus","cam","egri","kuru"],H=["mese","mese","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","kiraz"],V=["hurma","palm","akasya","yuka","ilgin","hurma"],Z=["uvez","uvez","akhus","hus","uvez","mese"],ft=.62;function Ft(q,et){let at=q*Pt,ut=et*Pt,bt=new zn,Tt=Ti(q*311+et*97+9001),Ht={0:{},1:{},2:{}},re=[[],[]];for(let ve=0;ve<90;ve++){let ye=at+Tt()*Pt,fe=ut+Tt()*Pt,xe=z(ye,fe),ce=Tt(),Re=Tt(),Ue=Tt();if(xe[7]>.3)continue;let Xe=Mn(.35,.7,xe[2]),Pn=Mn(.4,.8,xe[3]);if(ce>Xe*.55+Pn*.16+.02||xe[0]>.5||ct(ye,fe)>1.05)continue;let ai=xe[5]>.5?0:xe[4]>.5?2:1,fn=U(ye,fe),$t=Xe>.4?1.3+Re*2.6:.5+Re*.8;(Ht[ai][Ue*3|0]||=[]).push([ye,fn-$t*.06,fe,$t,Re*Gr])}let oe=new Ne,Se=new gn,Ee=Zi(0,1,0),Te=new Kt;for(let ve in Ht)for(let ye in Ht[ve]){let fe=Ht[ve][ye],xe=new Dn(Po([0,1,3][ye],ve==="0"),ve==="2"?Ia:ka,fe.length);xe.customDepthMaterial=yr,fe.forEach(([ce,Re,Ue,Xe,Pn],ai)=>{xe.setMatrixAt(ai,oe.compose(Zi(ce,Re,Ue),Se.setFromAxisAngle(Ee,Pn),Zi(Xe,Xe,Xe))),xe.setColorAt(ai,Te.set(["#fff0d8","#e6e9df","#e6edf5"][ve]).multiplyScalar(.95+Pn%1*.3))}),xe.castShadow=xe.receiveShadow=!0,xe.computeBoundingSphere(),bt.add(xe)}for(let ve=0;ve<5;ve++){let ye=at+Tt()*Pt,fe=ut+Tt()*Pt,xe=z(ye,fe),ce=xe[4]>.5;if(xe[0]>.35||xe[7]>.2||xe[2]>.4||Gt(ye,fe)){Tt();continue}let Re=ce?["yigin","tumsek","buz"]:["kayalar","kutukler","kayalar"],Ue=Re[Math.floor(Tt()*3)];re[ce?1:0].push(...Fr(Ue,ye,0,fe,Pa[Ue]*.55,Tt,U))}for(let ve of[0,1])if(re[ve].length)for(let ye of Ps(re[ve],Tt,!0,ve?Ia:ka))ye.computeBoundingSphere(),ye.frustumCulled=!0,bt.add(ye);return f.add(bt),{grp:bt,x:at+Pt/2,z:ut+Pt/2}}let zt=q=>{f.remove(q.grp),q.grp.traverse(et=>{et.isInstancedMesh?et.dispose():et.geometry&&et.geometry.dispose()})},Gt=(q,et)=>{let[at,ut]=te(q,et),bt=t.id(at,ut),Tt=e.V[bt];return(Tt&&Tt.kind==="v"||e.bossAt&&e.bossAt(bt))&&Math.hypot(Nn(at,ut)-q,Fn(ut)-et)<7.8};function te(q,et){let at=Math.round(-et/Qs),ut=1e9,bt=[0,0];for(let Tt=at-1;Tt<=at+1;Tt++){let Ht=Math.round(q/bi-.5*(Tt&1));for(let re=Ht-1;re<=Ht+1;re++){let oe=Math.hypot(q-Nn(re,Tt),et-Fn(Tt));oe<ut&&(ut=oe,bt=[re,Tt])}}return bt}let Wt=[];{for(let et=-4;et<4;et++)for(let at=-4;at<4;at++){let ut=et*120,bt=at*120,Tt=Ti(et*311+at*97+9001),Ht=[];for(let oe=0;oe<(s?3400:1900);oe++){let Se=ut+Tt()*120,Ee=bt+Tt()*120,Te=Tt(),ve=Tt(),ye=Tt(),fe=Tt();if(Math.abs(Se)>w||Math.abs(Ee)>v)continue;let xe=z(Se,Ee);if(xe[0]>.42||xe[7]>.3)continue;let ce=Mn(.2,.5,xe[1]+(ks(Se*.11,Ee*.11)-.5)*.3),Re=Mn(.25,.55,xe[2]),Ue=Mn(.64,.82,ks(Se*.055+20,Ee*.055))*.2;if(Te>Math.max(ce,Re*.4,Mn(.3,.7,xe[3])*.16,Ue,.014))continue;let Xe=U(Se,Ee);if(Xe>8.5||Xe<-.05||ct(Se,Ee)>.85||Gt(Se,Ee))continue;let Pn=xe[4]>.5,ai=xe[5]>.5,fn=xe[6]>.5,$t=Pn?k:ai?V:fn?Z:Xe>3.2?["cam","ikiz","cam","hus"]:H;if(ai&&ce>.3&&ye>.62)continue;let We=$t[Math.floor(ve*$t.length)];if(We==="kiraz"&&ye>.35)continue;let rn=Zs[We][2]*(.7+ye*.42)*ft;Ht.push([We,Se,Xe-.08,Ee,rn,fe<.5?1:-1,.86+fe*.24,Pn?1:0]),Lt.golge(Se,Ee,2.5,.55)}if(!Ht.length)continue;let re=$s(Ht);re.geometry.boundingSphere=new Ms(Zi(ut+60,4,bt+60),92),re.frustumCulled=!0,re.castShadow=!1,f.add(re),Wt.push({m:re,n:Ht.length,x:ut+60,z:bt+60})}Lt.golgeBit()}let xt=0;function J(q){if(!q&&Ot.d>210)return 0;let et=Qe(Ot.d*.95+46,80,170),at=[],ut=Math.floor((Ot.x-et)/Pt),bt=Math.floor((Ot.x+et)/Pt),Tt=Math.floor((Ot.z-et)/Pt),Ht=Math.floor((Ot.z+et)/Pt),re=Math.ceil(w/Pt),oe=Math.ceil(v/Pt);for(let Te=ut;Te<=bt;Te++)for(let ve=Tt;ve<=Ht;ve++){if(Te<-re||Te>=re||ve<-oe||ve>=oe)continue;let ye=(Te+.5)*Pt,fe=(ve+.5)*Pt,xe=Math.hypot(ye-Ot.x+Math.sin(Ot.a)*Ot.d*.22,fe-Ot.z+Math.cos(Ot.a)*Ot.d*.22);xe<et+Pt*.5&&at.push([xe,Te,ve])}at.sort((Te,ve)=>Te[0]-ve[0]);let Se=0,Ee=new Set;for(let[Te,ve,ye]of at){let fe=ve+"_"+ye;if(Ee.add(fe),!S.has(fe)&&(q||Se<2)&&(S.set(fe,Ft(ve,ye)),Se++,q&&Se>q))break}if(S.size>(s?64:44)){for(let[Te,ve]of S)if(!Ee.has(Te)&&(zt(ve),S.delete(Te),S.size<=(s?56:38)))break}return Se}let Mt=Ci(new on({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),kt=Ci(new on({vertexColors:!0,shadowSide:Ye}),"std",{value:1}),R={},It=[],rt=(q,et)=>R[q]||=(()=>{let at=et();return{g:at.done(),sub:(at.subs||[]).map(ut=>({g:ut.g.done(),p:ut.p,m:ut.m,ax:Zi(...ut.ax),sp:ut.sp})),ates:(at.fires||[]).map(ut=>ut.slice())}})(),lt=new Map;function gt(q,et,at,ut,bt,Tt,Ht){let re=new zn,oe=Ht?kt:Mt,Se=new Ae(ut.g,oe),Ee=[];Se.castShadow=Se.receiveShadow=!0,re.add(Se);for(let ye of ut.sub){let fe=new Ae(ye.g,oe);fe.position.copy(ye.p);let xe=Zi(0,0,0),ce=new gn,Re=Zi(1,1,1);ye.m.decompose(xe,ce,Re),fe.scale.copy(Re),fe.quaternion.copy(ce),fe.castShadow=!0,re.add(fe),Ee.push([fe,ye.ax,ye.sp])}let Te=Nn(et,at),ve=Fn(at);return re.position.set(Te,Math.max(0,U(Te,ve))+.03,ve),re.rotation.y=Tt,re.scale.setScalar(bt),f.add(re),{g:re,sp:Ee,X:Te,Z:ve,y:re.position.y,s:bt,ates:ut.ates}}let Jt=q=>{let et=t.lv(q,"main")||1;return et<5?4:et<10?9:et<15?13:et<18?17:20},Vt=(q,et)=>{let at=t.id(q,et),ut=e.V[at],bt=O(q,et),Tt,Ht,re=1,oe=0,Se=i(q,et,p),Ee=Se[0]>.5,Te=Ee?0:Se[1]>.5?1:2;if(ut&&ut.kind==="v"){let fe=Jt(ut),xe=ut.tr<3?ut.tr:0;Tt="koy"+xe+fe,Ht=()=>Fo(xe,fe),re=.47+fe*.003}else if(bt.k==="npc"){let fe=bt.L;if(fe<4)Tt="kamp"+(Te===1?1:0),Ht=()=>Oo(Te===1?1:0),re=.78;else if(fe<7)Tt="burc"+(Te===1?1:0),Ht=()=>cv(Te===1?1:0),re=.82;else{let xe=Te===1?1:0,ce=fe>8?17:9;Tt="kale"+xe+ce,Ht=()=>Fo(xe,ce),re=.44}oe=(ji(q,et)-.5)*.8}else if(bt.k==="oasis"){let fe=bt.o;if(fe===4)Tt="harabe",Ht=ov,re=.95;else{let xe=["f0","f2","f4","f6"][fe];Tt=xe+Te,Ht=()=>qi(xe,Te,9,4.2),re=.95}oe=(ji(q,et)-.5)*.5}else return null;let ve=Nn(q,et),ye=Fn(et);return{k:at,x:q,y:et,X:ve,Z:ye,Y:Math.max(0,U(ve,ye))+.03,id:Tt,f:Ht,s:re,ry:oe,kr:Ee,npc:bt.k==="npc"?bt.L:0}},Et=new Map,E=[];for(let q=-x;q<=x;q++)for(let et=-x;et<=x;et++){let at=O(et,q);(at.k==="npc"||at.k==="oasis")&&E.push([et,q])}let A=()=>{Et.clear();for(let[q,et]of E){let at=Vt(q,et);at&&Et.set(at.k,at)}for(let q in e.V)if(e.V[q].kind==="v"){let et=Vt(...t.xy(q));et&&Et.set(q,et)}},X=(()=>{let et=s?176:128,at=new wi(6*et,6*et,{type:mi,generateMipmaps:!0,minFilter:Bn}),ut=new Si,bt=9.6,Tt=new Rr(-bt,bt,bt,-bt,1,120),Ht=g.clone(),re=y.clone(),oe=M.clone();Ht.castShadow=!1,ut.add(Ht,Ht.target,re,oe);let Se={},Ee={},Te=[],ve=new Ae(new Wn,Mt);ut.add(ve);let ye=9,fe=9,xe=9,ce=0,Re=new di,Ue=new An(2,2);Re.index=Ue.index,Re.setAttribute("position",Ue.attributes.position);let Xe=900,Pn=new Cn(new Float32Array(Xe*4),4);Re.setAttribute("ip",Pn),Re.instanceCount=0;let ai=new Ae(Re,new Yn({uniforms:{tU:{value:at.texture},uF:Vn.uF,fg:Vn.fg},alphaToCoverage:!0,vertexShader:`attribute vec4 ip; varying vec2 vU; varying float vF; void main(){ vec2 c=vec2(mod(ip.w,6.),floor(ip.w/6.)); vU=(c+position.xy*.5+.5)/6.; vec4 p=viewMatrix*vec4(ip.xyz,1.); p.xy+=position.xy*${bt.toFixed(2)}; p.y+=${(bt*.12).toFixed(2)}; vF=-p.z; p.xyz*=1.-7./max(20.,vF); gl_Position=projectionMatrix*p; }`,fragmentShader:`uniform sampler2D tU; uniform vec2 uF; uniform vec3 fg; varying vec2 vU; varying float vF; void main(){ vec4 t=texture2D(tU,vU); if(t.a<.3)discard; vec3 c=t.rgb/max(t.a,.01); c=mix(c,fg,smoothstep(uF.x,uF.y,vF)); gl_FragColor=vec4(c,smoothstep(.25,.7,t.a));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));ai.frustumCulled=!1,f.add(ai);let fn=$t=>{let We=rt($t.id,$t.f),rn=Se[$t.id+($t.kr?"k":"")],In=rn%6,Pi=Math.floor(rn/6);ve.geometry=We.g,ve.material=$t.kr?kt:Mt,ve.scale.setScalar($t.s),Tt.position.set(Math.sin(ye)*Math.cos(fe),Math.sin(fe),Math.cos(ye)*Math.cos(fe)).multiplyScalar(60),Tt.lookAt(0,0,0),Tt.translateY(bt*.12),Tt.updateMatrixWorld();for(let[jr,Zr]of[[Ht,g],[re,y],[oe,M]])jr.color.copy(Zr.color),jr.intensity=Zr.intensity;re.groundColor.copy(y.groundColor),Ht.position.copy(Gu).multiplyScalar(50);let Sn=l.shadowMap.autoUpdate,Yr=l.autoClear,sr=new Kt,Kr=l.getClearAlpha();l.getClearColor(sr),l.shadowMap.autoUpdate=!1,l.setClearColor(0,0),l.setRenderTarget(at),at.viewport.set(In*et,Pi*et,et,et),at.scissor.copy(at.viewport),at.scissorTest=!0,l.setRenderTarget(at),l.clear(),l.render(ut,Tt),l.setRenderTarget(null),at.scissorTest=!1,l.setClearColor(sr,Kr),l.shadowMap.autoUpdate=Sn};return{m:ai,kare($t,We,rn){if(!Re.instanceCount)return;let In=Math.atan2(Math.sin($t-ye),Math.cos($t-ye));if(Math.abs(In)>.14||Math.abs(We-fe)>.1||Math.abs(rn-xe)>.12){ye=$t,fe=We,xe=rn,Te.length=0;for(let Pi of Object.values(Ee))Te.push(Pi)}for(let Pi=0;Pi<(ce?3:40)&&Te.length;Pi++)fn(Te.pop());ce=1},diz(){let $t=0,We=Pn.array;for(let rn of Et.values()){if(lt.has(rn.k)||$t>=Xe)continue;let In=rn.id+(rn.kr?"k":"");if(!(In in Se)){let Pi=Object.keys(Se).length;if(Pi>=36)continue;Se[In]=Pi,Ee[In]=rn,Te.push(rn)}We.set([rn.X,rn.Y,rn.Z,Se[In]],$t++*4)}Re.instanceCount=$t,Pn.needsUpdate=!0}}})();function vt(){A();let q=Ot.d<150?Qe(Ot.d*.9+24,60,140):140*(1-Mn(150,215,Ot.d)),et=new Set,at=0;for(let bt of Et.values()){if(Math.hypot(bt.X-Ot.x,bt.Z-Ot.z)>q)continue;let Tt=lt.get(bt.k);if(Tt&&Tt.id===bt.id&&Tt.kr===bt.kr){et.add(bt.k);continue}!R[bt.id]&&at>2&&Tt===void 0||(R[bt.id]||at++,et.add(bt.k),Tt&&f.remove(Tt.g),lt.set(bt.k,Object.assign(gt(bt.k,bt.x,bt.y,rt(bt.id,bt.f),bt.s,bt.ry,bt.kr),{id:bt.id,kr:bt.kr})))}for(let[bt,Tt]of lt)et.has(bt)||(f.remove(Tt.g),lt.delete(bt));X.diz();let ut=Ot.d<190;for(let bt of Wt)bt.m.castShadow=ut&&Math.hypot(bt.x-Ot.x,bt.z-Ot.z)<85+Ot.d*.62}let St=[],Bt=q=>{let et=q&1;return[[1,0],[et,-1],[et-1,-1],[-1,0],[et-1,1],[et,1]]},Yt=[[330,30],[30,90],[90,150],[150,210],[210,270],[270,330]].map(q=>q.map(et=>[Math.cos(et*Math.PI/180)*bi/1.7320508,Math.sin(et*Math.PI/180)*bi/1.7320508])),Dt="";function F(){let q={};for(let ut in e.V){let bt=e.V[ut];if(bt.o==="npc"||!bt.o)continue;let[Tt,Ht]=t.xy(ut),re=bt.kind==="v"?[[Tt,Ht],...Bt(Ht).map(([Se,Ee])=>[Tt+Se,Ht+Ee])]:[[Tt,Ht]],oe=e.rel(bt.o);for(let Se of re){let Ee=t.id(...Se);(!q[Ee]||Se[0]===Tt&&Se[1]===Ht)&&(q[Ee]=[bt.o,oe])}}let et=Object.entries(q).map(ut=>ut[0]+ut[1][1]+ut[1][0].slice(0,4)).sort().join();if(et===Dt)return;Dt=et;for(let ut of St.splice(0))f.remove(ut),ut.geometry.dispose(),ut.material.dispose();let at={};for(let ut in q){let[bt,Tt]=t.xy(ut),[Ht,re]=q[ut],oe=at[re]||={p:[],u:[],i:[]},Se=Nn(bt,Tt),Ee=Fn(Tt);Bt(Tt).forEach(([Te,ve],ye)=>{let fe=q[t.id(bt+Te,Tt+ve)];if(fe&&fe[0]===Ht)return;let[xe,ce]=Yt[ye],Re=6;for(let Ue=0;Ue<=Re;Ue++){let Xe=Ue/Re,Pn=ls(xe[0],ce[0],Xe),ai=ls(xe[1],ce[1],Xe);for(let fn of[.985,.84]){let $t=Se+Pn*fn,We=Ee+ai*fn;oe.p.push($t,ht($t,We)+.2,We),oe.u.push(fn>.9?1:0,Xe*bi*.577)}if(Ue){let fn=oe.p.length/3-4;oe.i.push(fn,fn+1,fn+2,fn+1,fn+3,fn+2)}}})}for(let ut in at){let bt=new Wn,Tt=at[ut];bt.setAttribute("position",new nn(Tt.p,3)),bt.setAttribute("uv",new nn(Tt.u,2)),bt.setIndex(Tt.i);let Ht=new Ae(bt,h.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){ float e=smoothstep(.80,.86,vU.x)*smoothstep(1.,.97,vU.x); float a=.42*vU.x*vU.x+e*.55; float d=step(.86,fract(vU.y*.12-uT*.12))*e; gl_FragColor=vec4(mix(uC,vec3(1.),d*.8),a);
#include <colorspace_fragment>
}`,{uT:me.time,uC:{value:new Kt(av[ut])}},{side:Ye,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));Ht.renderOrder=2,Ht.frustumCulled=!1,f.add(Ht),St.push(Ht)}}let ot=new Fa(f,80),Rt=(()=>{let q=new En(5);return q.ao=0,Oa(q,0,0,4.4,1.35,-.4),q.done()})(),L=null,G=()=>{let q=[];if(Ot.d<230&&window.ClanUI)for(let[at,ut]of lt){let bt=e.V[at];if(!bt||bt.kind!=="v")continue;let Tt=e.allyOf(bt.o);Tt&&q.push({x:ut.X-5.9,z:ut.Z+5.4,s:1.3,a:0,em:window.ClanUI.em(Tt)})}L||(L=new Dn(Rt,he,80),L.castShadow=!0,L.frustumCulled=!1,f.add(L));let et=new Ne;q.slice(0,80).forEach((at,ut)=>{at.y=ht(at.x,at.z)+3.88,L.setMatrixAt(ut,et.makeTranslation(at.x,at.y-3.88,at.z)),at.z+=.06}),L.count=Math.min(80,q.length),L.instanceMatrix.needsUpdate=!0,ot.diz(q)},dt=(()=>{let q=new Wn,et=[],at=[],ut=[],bt=48;for(let Ht=0;Ht<=bt;Ht++)for(let re of[0,1])if(et.push(0,0,0),at.push(re,Ht/bt),Ht&&re){let oe=Ht*2;ut.push(oe-2,oe-1,oe,oe-1,oe+1,oe)}q.setAttribute("position",new nn(et,3)),q.setAttribute("uv",new nn(at,2)),q.setIndex(ut);let Tt=new Ae(q,h.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float a=smoothstep(0.,1.,vU.x); float e=smoothstep(.8,.9,vU.x); gl_FragColor=vec4(mix(vec3(1.,.82,.35),vec3(1.,.97,.8),e),(a*a*.5+e*.6)*(.72+.28*sin(uT*4.)));
#include <colorspace_fragment>
}`,{uT:me.time},{side:Ye,depthTest:!1}));return Tt.renderOrder=3,Tt.frustumCulled=!1,Tt.visible=!1,f.add(Tt),Tt})(),At=null,Y=q=>{if(q===At||(At=q,dt.visible=!!q,!q))return;let[et,at]=t.xy(q),ut=Nn(et,at),bt=Fn(at),Tt=dt.geometry.attributes.position;for(let Ht=0;Ht<=48;Ht++){let re=Math.min(5,Ht/8|0),oe=Ht/8-re,[Se,Ee]=Yt[re],Te=ls(Se[0],Ee[0],oe),ve=ls(Se[1],Ee[1],oe);[.78,.97].forEach((ye,fe)=>Tt.setXYZ(Ht*2+fe,ut+Te*ye,ht(ut+Te*ye,bt+ve*ye)+.25,bt+ve*ye))}Tt.needsUpdate=!0},tt={},jt=(q,et)=>{let at=q+">"+et;if(tt[at])return tt[at];let[ut,bt]=t.xy(q),[Tt,Ht]=t.xy(et),re=(ce,Re)=>{if(!t.inW(ce,Re))return 99;let Ue=t.id(ce,Re);if(Ue===q||Ue===et)return 1;let Xe=O(ce,Re);return(Xe.k==="lake"?14:Xe.k==="mount"?5:Xe.k==="npc"||Xe.k==="oasis"?4:Xe.k==="wood"?1.5:1)+(e.V[Ue]&&e.V[Ue].kind==="v"?5:0)},oe={[q]:0},Se={},Ee=[[0,ut,bt]],Te=(ce,Re)=>Math.hypot(Nn(ce,Re)-Nn(Tt,Ht),Fn(Re)-Fn(Ht))/bi*.98,ve=0;for(;Ee.length&&ve++<2600;){let ce=0;for(let Pn=1;Pn<Ee.length;Pn++)Ee[Pn][0]<Ee[ce][0]&&(ce=Pn);let[,Re,Ue]=Ee.splice(ce,1)[0],Xe=t.id(Re,Ue);if(Xe===et)break;for(let[Pn,ai]of Bt(Ue)){let fn=Re+Pn,$t=Ue+ai,We=t.id(fn,$t),rn=oe[Xe]+re(fn,$t);rn<(oe[We]??1e9)&&(oe[We]=rn,Se[We]=Xe,Ee.push([rn+Te(fn,$t),fn,$t]))}}let ye=[];for(let ce=et;ce;ce=Se[ce]){let[Re,Ue]=t.xy(ce);if(ye.push([Nn(Re,Ue),Fn(Ue)]),ce===q)break}ye.reverse(),ye.length<2&&(ye=[[Nn(ut,bt),Fn(bt)],[Nn(Tt,Ht),Fn(Ht)]]);let fe=[];for(let ce=0;ce<ye.length-1;ce++)for(let Re=0;Re<6;Re++)fe.push([ls(ye[ce][0],ye[ce+1][0],Re/6),ls(ye[ce][1],ye[ce+1][1],Re/6)]);fe.push(ye[ye.length-1]);for(let ce=0;ce<14;ce++)fe=fe.map((Re,Ue)=>Ue&&Ue<fe.length-1?[(fe[Ue-1][0]+2*Re[0]+fe[Ue+1][0])/4,(fe[Ue-1][1]+2*Re[1]+fe[Ue+1][1])/4]:Re);let xe=new Zl(fe);return xe.bas=5.4,xe.son=xe.u-6.2,xe.son<xe.bas+1&&(xe.bas=xe.u*.3,xe.son=xe.u*.7),tt[at]=xe},Ct={},Xt={},ne=(q,et)=>{let at="u"+q+et;return Ct[at]?Ct[at]:(Xt[at]||(Xt[at]=Yi(at+".bin?v="+r).then(ut=>{let bt=Ct[at]=new Ai(ut,{max:140,boya:1,kb:.012,ts:Js});f.add(bt.mesh)}).catch(ut=>{console.error(ut),setTimeout(()=>delete Xt[at],4e3)})),null)},qt={},le=q=>qt[q]||=(()=>{let et=new Dn(zo(q),Mt,40),at=et.geometry.getAttribute("fx");return et.count=0,et.castShadow=!0,et.receiveShadow=!0,et.frustumCulled=!1,f.add(et),et})(),he=Ci(new on({vertexColors:!0}),"inst",{value:0}),Nt=new Map,Zt=.92;function ie(q){let et=q.tr>2?0:q.tr||0,at=q.o!==e.uid&&e.rel(q.o)!=="ally",ut=q.o===e.uid?Vr[et]:at?Sp:tn("#4fae5a"),bt=[],Tt=q.u||[],Ht=t.sum(Tt),re=0,oe=(ve,ye,fe,xe,ce={})=>{for(let Re=0;Re<ye;Re+=fe){let Ue=Math.min(fe,ye-Re);for(let Xe=0;Xe<Ue;Xe++)bt.push({tp:ve,w:(Xe-(Ue-1)/2)*(ce.ar||1.02),b:re,tr:et,c:ut,t:Math.random()*2,s:Zt*(.96+Math.random()*.08)*(ce.s||1),a:null,...ce.ek});re+=xe}};if(q.k==="trd"){for(let ve=0;ve<Math.min(4,q.mc||1);ve++)oe("koy",2,2,1.7,{ar:1.7}),oe("*yuk",1,1,2.6);return bt}if(at)return q.k==="sco"?oe("cav",1,1,2):(oe("cav",1,1,2,{s:1.1}),oe("inf",9,3,1.15)),bt;let Se=Ht>=12&&q.k!=="sco"&&q.k!=="set";(q.h||Se)&&oe("cav",1,1,2.1,{s:1.16});let Ee=1+2.4*Math.log2(1+Ht/5),Te=ve=>Tt[ve]?Math.max(1,Math.round(Ee*Math.sqrt(Tt[ve]/Ht))):0;return Tt[2]&&oe("cav",Math.min(9,Te(2)),3,2,{ar:1.35}),Tt[3]&&oe("eli",Math.min(9,Te(3)),3,1.15),Tt[0]&&oe("inf",Math.min(12,Te(0)),4,1.05),Tt[1]&&oe("arc",Math.min(12,Te(1)),4,1.05),Tt[4]&&oe("cav",Math.min(2,Te(4)),1,1.9,{s:.92}),Tt[7]&&oe("eli",Math.min(2,Tt[7]),1,1.3,{s:1.15}),Tt[8]&&(oe("kad",Math.min(3,Tt[8]),3,1.1),oe("koy",Math.min(3,Tt[8]),3,1.2),oe("*yuk",1,1,2.6)),Tt[5]&&oe("*ram",Math.min(3,Math.ceil(Tt[5]/8)),1,3.2),Tt[6]&&oe("*cat",Math.min(3,Math.ceil(Tt[6]/8)),1,3.2),q.k==="ret"&&q.r&&t.sum(q.r)>0&&(re+=.6,oe("*yuk",t.sum(q.r)>1500?2:1,1,2.6)),bt.length||oe("cav",1,1,1),bt}let we={value:0},ge=(q,et)=>{let at=new Wn,ut=[],bt=[],Tt=[],Ht=[],re=Math.ceil((q.son-q.bas)/1.1);for(let Se=0;Se<=re;Se++){let Ee=q.bas+(q.son-q.bas)*Se/re,[Te,ve,ye]=q.at(Ee),fe=Math.cos(ye)*.5,xe=-Math.sin(ye)*.5;for(let ce of[-1,1]){let Re=Te+fe*ce,Ue=ve+xe*ce;ut.push(Re,ht(Re,Ue)+.22,Ue),bt.push(ce*.5+.5,Ee),Tt.push(fe*ce,0,xe*ce)}if(Se){let ce=Se*2;Ht.push(ce-2,ce-1,ce,ce-1,ce+1,ce)}}at.setAttribute("position",new nn(ut,3)),at.setAttribute("yn",new nn(Tt,3)),at.setAttribute("uv",new nn(bt,2)),at.setIndex(Ht);let oe=new Ae(at,h.smat("attribute vec3 yn; uniform float uW; varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+yn*uW,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ float k=step(uB,vU.y); float f=fract((vU.y-abs(vU.x-.5)*1.3)*.5-uT*.6); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); float e=smoothstep(.5,.38,abs(vU.x-.5)); gl_FragColor=vec4(uC,mix(.13*e,a*.85+.2*e,k));
#include <colorspace_fragment>
}`,{uT:me.time,uC:{value:new Kt(et)},uB:{value:0},uW:we},{side:Ye,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return oe.renderOrder=2,oe.frustumCulled=!1,f.add(oe),oe},Fe=(q,et)=>"atk raid sco boss".includes(q.k)?et?"#ff9b3d":"#ff3b2a":q.k==="trd"?"#7be04a":q.k==="ret"?"#ffe27a":q.k==="set"?"#e9f3ff":"#6fc6ff";function Ke(){let q=Date.now(),et=new Set;for(let at of e.moves()){let ut=e.V[at.to],bt=at.o===e.uid,Tt=ut&&ut.o===e.uid;if(!bt&&!Tt&&e.rel(at.o)!=="ally")continue;et.add(at.id);let Ht=Nt.get(at.id);if(!Ht){let re=jt(at.from,at.to);Ht={m:at,y:re,L:ie(at),ser:ge(re,Fe(at,bt)),me:bt},Nt.set(at.id,Ht)}Ht.m=at}for(let[at,ut]of Nt)et.has(at)||(f.remove(ut.ser),ut.ser.geometry.dispose(),ut.ser.material.dispose(),Nt.delete(at),"atk raid boss".includes(ut.m.k)&&q-ut.m.arr<9e3&&jn(ut.m.to))}let On=[],jn=q=>{let[et,at]=t.xy(q);On.push({x:Nn(et,at),z:Fn(at),t:0})},ue=null;function Ji(){let q=e.boss&&e.boss(),et=q&&!q.dead?q.k:null;if(ue&&(ue.key!==et||ue.ty!==q.ty)&&(ue.K&&(f.remove(ue.K.mesh),ue.K.mesh.geometry.dispose()),ue=null),et&&!ue){let[at,ut]=t.xy(et),bt=Nn(at,ut),Tt=Fn(ut);ue={key:et,ty:q.ty,x:bt,z:Tt,y:Math.max(0,U(bt,Tt)),a:.2,k:"dur",t:0,k0:"dur",t0:0,bl:0,next:4};let Ht=ue;Yi("bos"+q.ty+".bin?v="+r).then(re=>{ue===Ht&&(Ht.K=new Ai(re,{max:1,...cs[q.ty]}),f.add(Ht.K.mesh))}).catch(re=>console.error(re))}}let Hn=new Mr(f,h.smat,s?520:300),Ot={x:0,z:0,d:90,a:0,p:.8,tx:0,tz:0,td:90,ta:0,tp:.8},sn=x*bi+4,ti=x*Qs+4,ei=()=>{Ot.td=Qe(Ot.td,26,1050);let q=1-.55*Mn(300,1050,Ot.td);Ot.tx=Qe(Ot.tx,-sn*q,sn*q),Ot.tz=Qe(Ot.tz,-ti*q,ti*q),Ot.tp=Qe(Ot.tp,.55,1.3)},ni=()=>ls(Math.min(Ot.p,1.3),Math.max(Math.min(Ot.p,1.3),1.12),Mn(150,700,Ot.d)),ii=0,Qi=0,nr=0,Ls=0,C=null,$=0,wt=new Map,mt=(q,et)=>{let at=2*Math.tan(d.fov*Math.PI/360)*Ot.d/u.clientHeight,ut=-q*at,bt=-et*at/Math.sin(ni()),Tt=Math.sin(Ot.a),Ht=Math.cos(Ot.a);return[ut*Ht+bt*Tt,-ut*Tt+bt*Ht]};u.addEventListener("pointerdown",q=>{if(ii){try{u.setPointerCapture(q.pointerId)}catch{}wt.set(q.pointerId,[q.clientX,q.clientY]),wt.size===1&&(Qi=0),nr=Ls=0,C=null}}),u.addEventListener("pointermove",q=>{let et=wt.get(q.pointerId);if(!et||!ii)return;let at=[q.clientX,q.clientY];if(wt.size===1){let ut=at[0]-et[0],bt=at[1]-et[1];if(Qi+=Math.abs(ut)+Math.abs(bt),Qi<7)return;if($||($=1,o&&o("moved")),q.buttons===2||q.shiftKey)Ot.ta-=ut*.006,Ot.tp+=bt*.004;else{let[Tt,Ht]=mt(ut,bt);Ot.tx+=Tt,Ot.tz+=Ht,Ot.x+=Tt,Ot.z+=Ht,nr=Tt,Ls=Ht}}else{Qi=99;let ut=[...wt.entries()].find(([Te])=>Te!==q.pointerId)[1],bt=Math.hypot(et[0]-ut[0],et[1]-ut[1]),Tt=Math.hypot(at[0]-ut[0],at[1]-ut[1]),Ht=Math.atan2(et[1]-ut[1],et[0]-ut[0]),re=Math.atan2(at[1]-ut[1],at[0]-ut[0]);bt>8&&Tt>8&&(Ot.td*=bt/Tt);let oe=re-Ht;oe>3&&(oe-=Gr),oe<-3&&(oe+=Gr),Ot.ta+=oe;let[Se,Ee]=mt((at[0]-et[0])/2,(at[1]-et[1])/2);Ot.tx+=Se,Ot.tz+=Ee}wt.set(q.pointerId,at),ei()});let _t=Zi(0,0,0),se=(q,et,at)=>(_t.set(q,et,at).project(d),[(_t.x*.5+.5)*u.clientWidth,(-_t.y*.5+.5)*u.clientHeight,_t.z]),_e=new lo,ae=new ke,de=(q,et)=>{ae.set(q/u.clientWidth*2-1,1-et/u.clientHeight*2),_e.setFromCamera(ae,d);let at=_e.ray.origin,ut=_e.ray.direction;if(ut.y>-.02)return null;let bt=0,Tt=0;for(let Ht=0;Ht<4;Ht++)Tt=(bt-at.y)/ut.y,bt=Math.max(0,ht(at.x+ut.x*Tt,at.z+ut.z*Tt));return[at.x+ut.x*Tt,at.z+ut.z*Tt]},Ce=q=>{if(wt.has(q.pointerId)){if(wt.delete(q.pointerId),wt.size||($=0),ii&&q.type==="pointerup"&&Qi<7&&!wt.size){let et=u.getBoundingClientRect(),at=q.clientX-et.left,ut=q.clientY-et.top,bt=null;if(ue){let Tt=se(ue.x,ue.y+3.5,ue.z),Ht=se(ue.x+4*Math.cos(Ot.a),ue.y+3.5,ue.z-4*Math.sin(Ot.a));Math.hypot(at-Tt[0],(ut-Tt[1])*.8)<Math.max(26,Math.hypot(Ht[0]-Tt[0],Ht[1]-Tt[1]))&&(bt=ue.key)}if(!bt){let Tt=de(at,ut);if(Tt){let[Ht,re]=te(...Tt);t.inW(Ht,re)&&(bt=t.id(Ht,re))}}bt&&a(bt)}wt.size&&(Qi=99)}};u.addEventListener("pointerup",Ce),u.addEventListener("pointercancel",Ce),u.addEventListener("wheel",q=>{ii&&(Ot.td*=Math.exp(q.deltaY*.0012),ei())},{passive:!0});let Pe=()=>{let q=u.clientWidth,et=u.clientHeight;!q||!et||(d.aspect=q/et,d.fov=q<et?34:28,d.updateProjectionMatrix())};new ResizeObserver(()=>ii&&Pe()).observe(u),Pe();let He=()=>{let q=me.night.value,et=new Kt("#c9dde6").lerp(new Kt("#142240"),q);f.background.copy(et),f.fog.color.copy(et),Vn.fg.value.copy(et),h.WU.fg.value.copy(et),h.WU.w0.value.set("#1f7a9c"),h.WU.w1.value.set("#5cc0c8"),g.color.set("#fff0d2").lerp(new Kt("#a3b8ee"),q),g.intensity=3.1*(1-q)+1.7*q,y.intensity=1.75*(1-q)+1.35*q,y.color.set("#d2e8ff").lerp(new Kt("#5a76c8"),q),y.groundColor.set("#a09a62").lerp(new Kt("#28305a"),q),M.intensity=.45*(1-q)+.05*q},be=-1,Oe=0,wn=0,hn=0,un=0,si=0,Me=new Ne,fi=new gn,en=Zi(0,1,0),Ds=Zi(1,1,1),ri=Zi(0,0,0),ir=(q,et)=>{let at=Math.hypot(q-Ot.x,et-Ot.z),ut=Ot.d*.75+12;return at>ut?0:(1-(at/ut)**2)*Qe(1.25-Ot.d/170,.25,1)};function us(q,et,at){let ut=c?c():0;if(Math.abs(ut-me.night.value)>.002&&(me.night.value+=(ut-me.night.value)*Math.min(1,q*2.2)),Math.abs(be-me.night.value)>.004&&(be=me.night.value,He()),pn.uT.value=at,pn.uN.value=me.night.value,C){C.t+=q/C.s;let $t=Math.min(1,C.t),We=$t*$t*(3-2*$t);Ot.tx=Ot.x=ls(C.x0,C.x1,We),Ot.tz=Ot.z=ls(C.z0,C.z1,We),$t>=1&&(C=null)}else wt.size||(Ot.tx+=nr,Ot.tz+=Ls,nr*=.92,Ls*=.92);ei();let bt=1-Math.exp(-q*10);for(let $t of["x","z","d","a","p"])Ot[$t]+=(Ot["t"+$t]-Ot[$t])*bt;let Tt=ls(1.12,.78,Mn(120,30,Ot.d)),Ht=ni(),re=Math.cos(Ht)*Ot.d,oe=Math.max(0,ht(Ot.x,Ot.z))*.5+.6;d.position.set(Ot.x+Math.sin(Ot.a)*re,oe+Math.sin(Ht)*Ot.d,Ot.z+Math.cos(Ot.a)*re),d.lookAt(Ot.x,oe,Ot.z);let Se=Math.max(2.5,Ot.d*.12);Math.abs(d.near/Se-1)>.05&&(d.near=Se,d.updateProjectionMatrix()),d.updateMatrixWorld(),f.fog.near=90+Ot.d*1.55,f.fog.far=520+Ot.d*3.6,Vn.uF.value.set(f.fog.near,f.fog.far),Lt.kare(d);let Ee=Mn(170,700,Ot.d);Vn.uB.value=1+.3*Ee;for(let $t of Wt)$t.m.geometry.instanceCount=Math.ceil($t.n*(1-.5*Ee));let Te=Math.min(3,Math.max(0,Ot.d-90)*.006);for(let $t of St)$t.position.y=Te;dt.position.y=Te;for(let $t of Nt.values())$t.ser.position.y=Te;we.value=Math.max(0,Ot.d/130-.8),g.shadow.intensity=1-Mn(150,205,Ot.d),X.kare(Ot.a,Ht,me.night.value),(Oe-=q)<0&&(Oe=.35,vt(),G(),Ke(),Ji(),F(),st()),J(0);for(let $t in Ct)Ct[$t].bas();let ve={},ye=Date.now(),fe=0;for(let $t of Nt.values()){let We=Qe((ye-$t.m.dep)/Math.max(1,$t.m.arr-$t.m.dep),0,1),rn=ls($t.y.bas,$t.y.son,We);$t.ser.material.uniforms.uB.value=rn;let In=$t.y.at(rn);if($t.px=In[0],$t.pz=In[1],!(Math.abs(In[0]-Ot.x)+Math.abs(In[1]-Ot.z)>Ot.d*1.3+30||Ot.d>340)){fe=Math.max(fe,ir(In[0],In[1])*($t.me?.5:.35));for(let Sn of $t.L){let[Yr,sr,Kr]=$t.y.at(rn-Sn.b),jr=Yr+Math.cos(Kr)*Sn.w,Zr=sr-Math.sin(Kr)*Sn.w,ju=ht(jr,Zr);Sn.a==null&&(Sn.a=Kr);let Ho=Kr-Sn.a;if(Ho=Math.atan2(Math.sin(Ho),Math.cos(Ho)),Sn.a+=Ho*Math.min(1,q*5),Sn.t+=q,Sn.tp[0]==="*"){let Wo=Sn.tp.slice(1),$u=le(Wo);$u.material=he;let Ju=ve[Wo]=ve[Wo]||0;Ju<40&&($u.setMatrixAt(Ju,Me.compose(ri.set(jr,ju,Zr),fi.setFromAxisAngle(en,Sn.a),Ds.setScalar(.8))),ve[Wo]++);continue}let Zu=ne(Sn.tr,Sn.tp);Zu&&Zu.ekle(jr,ju,Zr,Sn.a,Sn.s,"yur",Sn.t*1.1,"yur",0,0,[Sn.c.r,Sn.c.g,Sn.c.b],0)}if(Math.random()<q*5){let Sn=$t.L[Math.random()*$t.L.length|0],[Yr,sr]=$t.y.at(rn-Sn.b);Hn.at(Yr+zi(.6),ht(Yr,sr)+.2,sr+zi(.6),zi(.4),.5,zi(.4),.4,1.4,1.3,z(Yr,sr)[4]>.5?Ge.kar:Ge.toz,.28,0,0,1)}}}for(let $t in qt)qt[$t].count=ve[$t]||0,ve[$t]&&(qt[$t].instanceMatrix.needsUpdate=!0);for(let $t in Ct)Ct[$t].son();for(let $t=On.length-1;$t>=0;$t--){let We=On[$t];if(We.t+=q,We.t>4){On.splice($t,1);continue}if(Math.random()<q*40){let rn=Math.random()*Gr,In=4+Math.random()*3;Hn.at(We.x+Math.sin(rn)*In,.8,We.z+Math.cos(rn)*In,zi(2),1.5,zi(2),.8,2.6,1,Math.random()<.3?Ge.ates:Ge.toz,.5,Math.random()<.3?.7:0,0,1.5)}Math.random()<q*5&&Qn.cal("kilic"+(Math.random()*3|0),ir(We.x,We.z)*.5)}if(ue&&ue.K){let $t=ue.K,We=$t.sure(ue.k),rn=ue.t/We;ue.t+=q,ue.t0+=q,ue.bl=Math.max(0,ue.bl-q/.28);let In=ue.t/We;ue.k==="ulu"&&In>.12&&rn<=.12&&Qn.cal("kuk"+ue.ty,ir(ue.x,ue.z)*.8);let Pi=Sn=>{ue.k0=ue.k,ue.t0=ue.t,ue.bl=1,ue.k=Sn,ue.t=0};ue.k!=="dur"&&In>=1&&Pi("dur"),ue.k==="dur"&&(ue.next-=q)<0&&(Pi(Math.random()<.55?"ulu":"sal"),ue.next=7+Math.random()*8),$t.bas(),$t.ekle(ue.x,ue.y-(ue.ty===4?.2:0),ue.z,ue.a,1.02,ue.k,ue.t,ue.k0,ue.t0,ue.bl,null,0),$t.son()}for(let $t of lt.values())for(let[We,rn,In]of $t.sp)We.rotateOnAxis(rn,In*q);if((wn-=q)<0){wn=.07;for(let $t of lt.values())if($t.ates.length&&Math.abs($t.X-Ot.x)+Math.abs($t.Z-Ot.z)<Ot.d*.9)for(let We of $t.ates.slice(0,3))Hn.at($t.X+We[0]*$t.s+zi(.1),$t.y+We[1]*$t.s,$t.Z+We[2]*$t.s+zi(.1),zi(.2),1.3,zi(.2),.4*(We[3]||1),.1,.5,Ge.ates,.8,.85,-.5,.5)}let xe=z(Ot.x,Ot.z),ce=xe[4],Re=xe[5];for(hn+=q*(ce>.5&&Ot.d<200?26:0);hn>1;){hn--;let $t=Ot.d*.42;Hn.at(Ot.x+zi($t),7+Math.random()*7,Ot.z+zi($t),1.2+zi(.6),-3,.6,.18,.18,4,Ge.kar,.95,0,0,0)}if(Hn.kare(q),(un-=q)<0){un=.25;let $t=me.night.value;Qn.dongu("d_ordu",fe),Qn.dongu("d_ruzgar",Qe(.1+ce*.35+Re*.18+(Ot.d-90)*.002,.05,.5)),Qn.dongu("d_kus",(1-ce)*(1-Re*.7)*(1-$t)*.3),Qn.dongu("d_gece",(1-ce)*$t*.3)}let Ue=Qe(Ot.d*.62,24,100),Xe=Ue*2/_*4,Pn=Math.round(Ot.x/Xe)*Xe,ai=Math.round(Ot.z/Xe)*Xe,fn=g.shadow.camera;Math.abs(fn.right-Ue)>2&&(fn.left=-Ue,fn.right=Ue,fn.top=Ue,fn.bottom=-Ue,fn.near=10,fn.far=260,fn.updateProjectionMatrix()),g.target.position.set(Pn,0,ai),g.position.set(Pn,0,ai).addScaledVector(Gu,130),bn.uSD.value.copy(Gu).transformDirection(d.matrixWorldInverse),pn.uSD.value.copy(bn.uSD.value),l.render(f,d),si=et}let fs=0,je={TUM:Et,AZ:Lt,egim:ni,kare:us,C:Ot,scr:se,lim:ei,secim:Y,altigen:te,yer:U,zem:ht,MV:Nt,YP:lt,sc:f,cam:d,isik:He,toz:Hn,merkez:()=>te(Ot.x,Ot.z),bosss:()=>ue,git(q,et,at=1){let[ut,bt]=t.xy(q);if(nr=Ls=0,C=null,Ot.tx=Nn(ut,bt),Ot.tz=Fn(bt)+1,et&&(Ot.td=et),ei(),at)for(let Tt of["x","z","d"])Ot[Tt]=Ot["t"+Tt]},suz(q,et){C={x0:Ot.x,z0:Ot.z,x1:q,z1:et,t:0,s:.75}},goster(q){ii=q,wt.clear(),nr=Ls=0,q?(fs=me.snow.value,me.snow.value=0,l.shadowMap.autoUpdate=!0,be=-1,Oe=0,Pe(),n.alt(je)):(me.snow.value=fs,Vn.uF.value.set(170,460),Vn.uB.value=1,Qn.dongu("d_ordu",0),n.alt(null))},hazirla(q){return J(q)}};return je}var $l=class extends Si{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ws;t.deleteAttribute("uv");let e=new lr({side:pi}),i=new lr,s=new Ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ae(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Dn(t,i,6),o=new oi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Ae(t,Ba(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ae(t,Ba(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ae(t,Ba(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ae(t,Ba(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Ae(t,Ba(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ae(t,Ba(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ba(n){return new on({color:0,emissive:16777215,emissiveIntensity:n})}var Ap={},Vu=(n,t)=>Ap[n]||=Yi(n+".bin?v="+t).catch(e=>{throw delete Ap[n],e}),Ep={},Cp=(n,t)=>Ep[n]||=new Promise((e,i)=>{let s=new Image;s.onload=()=>{let r=new Zn(s);r.colorSpace=li,r.flipY=!1,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,e(r)},s.onerror=()=>{delete Ep[n],i(new Error("doku "+n))},s.src=n+".webp?v="+t}),lv=null,Jl=n=>lv||=new Aa(n).fromScene(new $l,.03).texture,Hu=["#33456f","#1f8f88","#3f7f34","#b5371a","#4f9cc4","#b8892a","#8c2a20","#5c49b8","#6a9f22","#5c2a86"].map(n=>new Kt(n)),hv=["#7fb4ff","#58ffe6","#8dff6a","#ff7a2a","#9fe6ff","#ffd257","#ff5a3a","#b79cff","#c8ff4a","#d07aff"],Hr=class{constructor(t,e,i){this.sc=t,this.v=e,this.ad=i,this.P={},this.hazir=0,this.kl="dur",this.t=0,this.b=0,this.key=null,this.R=new zn,t.add(this.R),this.cag=0}parca(t,e,i){let s={...t,tb:e.tb,nb:e.H.nb,fr:e.H.fr,H:{...t.H,clip:e.H.clip}},r=new Ai(s,{max:1,g:1,...i});return this.R.add(r.mesh),r}async giy(t){let e=t||[],i=e.slice(0,7).join();if(i===this.key)return;this.key=i;let s=++this.cag,r=this.v,a=this.ad,o=_=>e[_]?+e[_][1]-1:-1,c=_=>e[_]&&e[_][2]!=null?+e[_][2]:-1,l=e[0]&&e[0][0]==="y",h=o(3)>=0&&!l,u="gan"+(l?"y":h?"i":"n"),f=[["g"+a,"g"]];e[0]&&f.push(["g"+e[0][0]+o(0),0]),o(1)>=0&&f.push(["gh"+a+o(1),1]),o(2)>=0&&f.push(["ga"+a+o(2),2]),h&&f.push(["gs"+o(3),3]),o(4)>=0&&f.push(["gt"+a+o(4),4]),o(5)>=0&&f.push(["gm"+a+o(5),5]);let d=o(6)>=0?Vu("ec"+[2,0,0,0][o(6)],r):null,[p,x,...m]=await Promise.all([Vu(u,r),Cp("g"+a,r),...f.map(([_])=>Vu(_,r).catch(b=>(console.warn(_,b),null)))]),g=d&&await d.catch(()=>null),y={};if(await Promise.all(m.map(async(_,b)=>{_&&_.H.tx&&(y[b]=await Cp(_.H.tx,r))})),s!==this.cag)return;let M=[];m.forEach((_,b)=>{if(!_)return;let[w,v]=f[b];if(v==="g"){let T=_.H.gr,I=o(1)>=0;for(let P in T){if(P==="sac"&&I||P==="sacm"&&!I||P==="ciz"&&o(4)>=0)continue;let O=this.parca(_,p,{tU:x,ar:T[P]});O.set=Math.max(c(2),-1),M.push(O)}}else{let T=this.parca(_,p,{tU:y[b]||(v===4?x:null),gl:c(v)<0?"#ffb347":hv[c(v)]});T.set=c(v),M.push(T)}});for(let _ of this.L||[])this.R.remove(_.mesh),_.mesh.geometry.dispose(),_.mesh.material.dispose();this.L=M,this.at&&(this.R.remove(this.at.mesh),this.at=null),g&&(this.at=new Ai(g,{max:1,boya:1,kb:.012,ts:Js}),this.at.set=c(6),this.R.add(this.at.mesh)),this.H=p.H,this.hazir=1}oyna(t){!this.H||!this.H.clip[t]||(this.k0=this.kl,this.t0=this.t,this.kl=t,this.t=0,this.b=1)}sure(t){return this.H.clip[t][2]}ciz(t,e,i,s,r,a,o,c=0){if(!this.hazir)return!1;this.t+=t,this.kl!=="dur"&&!this.H.clip[this.kl][3]&&this.kl!=="ol"&&this.t>this.sure(this.kl)&&this.oyna("dur"),this.b=Math.max(0,this.b-t/.22);for(let l of this.L){let h=l.set>=0?Hu[l.set]:o;l.bas(),l.ekle(e,i,s,r,a,this.kl,this.t,this.k0||"dur",this.t0||0,this.b,[h.r,h.g,h.b],c),l.son()}if(this.at){let l=this.at.set>=0?Hu[this.at.set]:o;this.at.bas(),this.at.ekle(e+this.ax*a,i,s+this.az*a,r+(this.aa||0),a*.86,"dur",this.t+1,"dur",0,0,[l.r,l.g,l.b],0),this.at.son()}return!0}cizA(t,e,i,s,r,a,o,c,l,h,u){if(!this.hazir)return!1;let f=this.H.clip;f[a]||(a="dur"),f[c]||(c=a);for(let d of this.L){let p=d.set>=0?Hu[d.set]:u;d.bas(),d.ekle(t,e,i,s,r,a,o,c,l,h,[p.r,p.g,p.b],0),d.son()}return this.at&&(this.at.mesh.visible=!1),!0}sakla(){for(let t of this.L||[])t.mesh.visible=!1;this.at&&(this.at.mesh.visible=!1)}ax=.72;az=-.95;aa=.5;goster(t){this.R.visible=t}},Bo={"0m":["b20","h20","a30","s20","t20","m10"],"0f":["k20",null,"a20","s30","t30","m20"],"1m":["k35",null,"a35",null,"t35","m15"],"1f":["y31",null,"a21",null,"t21","m31"],"2m":["b22",null,"a12","s22","t12","m22"],"2f":["y22",null,"a32",null,"t22","m32"]},Go=n=>{let t=window.G,e=t&&t.hero&&t.hero(),i=e&&t.P&&t.P[t.uid];return e&&i&&n===i.tr+"mf"[e.g]?e.eq||[]:Bo[n]};var uv=null,Ri=null,Wu={};var fv=n=>new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=()=>e(new Error("y\xFCklenemedi "+n)),document.head.append(i)}),Rp=(n,t,e="0")=>uv||=(async()=>(window.effekseer||await fv("efk/effekseer.min.js?v="+e),await new Promise((i,s)=>window.effekseer.initRuntime("efk/effekseer.wasm",i,s)),Ri=window.effekseer.createContext(),Ri.init(n.getContext(),{instanceMaxCount:2400,squareMaxCount:6e3,enableExtensionsByDefault:!0,enablePremultipliedAlpha:!1}),Ri.setRestorationOfStatesFlag(!0),await Promise.all(t.map(i=>new Promise(s=>{let r=Ri.loadEffect("efk/"+i.replace("~","t/")+".efk",1,()=>{Wu[i]=r,s()},(a,o)=>{console.warn("efekt",i,a,o),s()},a=>a.endsWith(".wav")?null:a)}))),!0))().catch(i=>(console.warn("efekt a\xE7\u0131lamad\u0131",i),Ri=null,!1)),$i=(n,t,e,i,s=1,r=0,a=1)=>{if(!Ri||!Wu[n])return null;let o=Ri.play(Wu[n],t,e,i);return o?(o.setScale(s,s,s),r&&o.setRotation(0,r,0),a!==1&&o.setSpeed(a),o):null},Pp=(n,t,e)=>{Ri&&(Ri.update(e*60),Ri.setProjectionMatrix(t.projectionMatrix.elements),Ri.setCameraMatrix(t.matrixWorldInverse.elements),Ri.draw(),n.resetState())},Xu=()=>{Ri&&Ri.stopAll()};var dv=null,mn=null,Ip=n=>dv||=import(new URL("jolt/jolt-physics.wasm.js",document.baseURI).href).then(t=>t.default({locateFile:e=>new URL("jolt/"+e,document.baseURI).href})).then(t=>{mn=t}).catch(t=>{console.warn("fizik a\xE7\u0131lamad\u0131",t)}),Ql=class{constructor(t,e=90){this.max=e;let i=new ws(1,1,1,2,2,2),s=i.attributes.position;for(let a=0;a<s.count;a++){let o=s.getX(a),c=s.getY(a),l=s.getZ(a),h=Math.sin(o*12.9+c*78.2+l*37.7)*43758.5,u=1-.13*(Math.abs(o)+Math.abs(c)+Math.abs(l)>1.2?1:0)+(h-Math.floor(h)-.5)*.1;s.setXYZ(a,o*u,c*u,l*u)}let r=i.toNonIndexed();r.computeVertexNormals(),this.m=new Dn(r,new on({color:"#fff"}),e),this.m.castShadow=this.m.receiveShadow=!0,this.m.frustumCulled=!1,this.m.count=0,t.add(this.m),this.L=[]}kur(){if(this.ph||!mn)return!!this.ph;let t=new mn.JoltSettings;t.mMaxBodies=256,t.mMaxBodyPairs=2048,t.mMaxContactConstraints=2048;let e=new mn.ObjectLayerPairFilterTable(2);e.EnableCollision(0,1),e.EnableCollision(1,1);let i=new mn.BroadPhaseLayer(0),s=new mn.BroadPhaseLayer(1),r=new mn.BroadPhaseLayerInterfaceTable(2,2);r.MapObjectToBroadPhaseLayer(0,i),r.MapObjectToBroadPhaseLayer(1,s),t.mObjectLayerPairFilter=e,t.mBroadPhaseLayerInterface=r,t.mObjectVsBroadPhaseLayerFilter=new mn.ObjectVsBroadPhaseLayerFilterTable(t.mBroadPhaseLayerInterface,2,t.mObjectLayerPairFilter,2),this.ph=new mn.JoltInterface(t),mn.destroy(t),this.bi=this.ph.GetPhysicsSystem().GetBodyInterface();let a=(o,c,l,h,u,f)=>{let d=new mn.BodyCreationSettings(new mn.BoxShape(new mn.Vec3(o,c,l),.02),new mn.RVec3(h,u,f),new mn.Quat(0,0,0,1),mn.EMotionType_Static,0),p=this.bi.CreateBody(d);p.SetFriction(.8),this.bi.AddBody(p.GetID(),mn.EActivation_DontActivate),mn.destroy(d)};return a(40,1,40,0,-1,-4),a(40,6,2,0,6,-20.5),!0}patla(t,e,i,s,r,a,o=1.6){if(!this.kur())return!1;let c=new Kt(a),l=()=>Math.random()*2-1;for(let h=0;h<s;h++){if(this.L.length>=this.max){let y=this.L.shift();this.bi.RemoveBody(y.id),this.bi.DestroyBody(y.id)}let u=.28+Math.random()*.5,f=[u*(1+Math.random()*.7),u*.75,u],d=new mn.BodyCreationSettings(new mn.BoxShape(new mn.Vec3(f[0]*.46,f[1]*.46,f[2]*.46),.02),new mn.RVec3(t+l()*o,Math.max(.5,e+l()*o),i+l()*.5),new mn.Quat(0,0,0,1),mn.EMotionType_Dynamic,1),p=this.bi.CreateBody(d),x=p.GetID();p.SetFriction(.7),p.SetRestitution(.22),this.bi.AddBody(x,mn.EActivation_Activate);let m=new mn.Vec3(l()*r*.55,r*(.35+Math.random()*.6),r*(.45+Math.random()*.8)),g=new mn.Vec3(l()*7,l()*7,l()*7);this.bi.SetLinearVelocity(x,m),this.bi.SetAngularVelocity(x,g),mn.destroy(m),mn.destroy(g),mn.destroy(d),this.L.push({b:p,id:x,d:f,c:c.clone().multiplyScalar(.75+Math.random()*.4)})}return!0}kare(t){if(!this.ph||!this.L.length){this.m.count=0;return}let e=Math.min(t,.1);for(;e>.001;)this.ph.Step(Math.min(e,1/40),1),e-=1/40;let i=new Ne,s=new Q,r=new gn,a=new Q;this.L.forEach((o,c)=>{let l=o.b.GetPosition(),h=o.b.GetRotation();this.m.setMatrixAt(c,i.compose(s.set(l.GetX(),l.GetY(),l.GetZ()),r.set(h.GetX(),h.GetY(),h.GetZ(),h.GetW()),a.set(...o.d))),this.m.setColorAt(c,o.c)}),this.m.count=this.L.length,this.m.instanceMatrix.needsUpdate=!0,this.m.instanceColor.needsUpdate=!0}sil(){for(let t of this.L)this.bi.RemoveBody(t.id),this.bi.DestroyBody(t.id);this.L=[],this.m.count=0}};var pv=["fire","hit_eff","Sword1","Spear1","PowerUp","MagicThunder","MagicMeteo","MagicCold","MagicDark","MagicTornade","electric_dust"],kp=["#8f979e","#c4a070","#8b8f80"],Up=(n,t,e)=>new Q(n,t,e),qu=6.28318,tr=(n,t,e)=>n+(t-n)*e,Wr=n=>(n=Qe(n,0,1),n*n*(3-2*n)),ze=(n=1)=>(Math.random()-.5)*2*n,Lp=Up(-40,78,46).normalize(),mv=tn("#b03226"),Dp=[{a:[1,0,0,0],t:["cam","cam","hus","ikiz"],k:1,f:"#cfe0ec"},{a:[0,1,0,0],t:["hurma","palm","akasya","yuka"],k:0,f:"#ecd9b0"},{a:[0,0,0,.6],t:["mese","cam","akhus","ulu"],k:0,f:"#c5dfe0"},{a:[0,0,0,.9],t:["uvez","mese","kuru","uvez"],k:0,f:"#d8c8b0"},{a:[0,0,1,0],t:["kuru","kuru"],k:0,f:"#6a4a40"},{a:[0,0,0,1],t:["ulu","mese","sogut","cam"],k:0,f:"#a9c8a8"},{a:[1,0,0,0],t:["kuru","cam","hus"],k:1,f:"#bcd8ee"},{a:[0,1,0,0],t:["akasya","kuru","yuka"],k:0,f:"#eccf96"},{a:[0,.75,0,.3],t:["palm","hurma","palm"],k:0,f:"#a8d4dc",su:1}];async function Np(n,{E:t,q:e=1,v:i="0"}){await Ys("canli.webp?v="+i);let{re:s,ic:r}=n,a=new Si,o=new kn(34,.5,1,260);a.background=new Kt("#a9d3ee"),a.fog=new _s("#c5dfeb",60,170);let c=new _i("#fff0d0",3.1),l=new Wi("#cfe6ff","#a08c5c",1.7),h=new _i("#ffd9a8",.7),u=new Ss("#ff8a3a",0,26,1.6);c.castShadow=!0,c.shadow.mapSize.set(e?2048:1024,e?2048:1024),Object.assign(c.shadow.camera,{left:-17,right:17,top:24,bottom:-24,near:10,far:150}),c.shadow.bias=-6e-4,c.shadow.normalBias=.05,c.position.copy(Lp).multiplyScalar(80),h.position.set(30,26,-50),a.add(c,c.target,l,h,u);let f=document.createElement("canvas");f.width=f.height=256;let d=f.getContext("2d");d.fillStyle="#000",d.fillRect(0,0,256,256);let p=80,x=(J,Mt,kt,R,It)=>{d.save(),d.translate((J+p)*1.6,(Mt+p)*1.6),d.scale(kt*1.6,R*1.6);let rt=d.createRadialGradient(0,0,0,0,0,1);rt.addColorStop(0,`rgba(255,0,0,${It})`),rt.addColorStop(.6,`rgba(255,0,0,${It*.8})`),rt.addColorStop(1,"rgba(255,0,0,0)"),d.fillStyle=rt,d.beginPath(),d.arc(0,0,1,0,qu),d.fill(),d.restore()};x(0,1,10,13,.75),x(0,26,5,26,.6),x(0,-20,5,20,.6);let m=new Hi(f);m.colorSpace=li;let g=wp(m,p),y=(J,Mt)=>{let kt=Math.hypot(J/11,(Mt-2)/22);return Mn(.9,1.7,kt)*((_r(J*.07+3,Mt*.07)-.25)*7+Mn(1.5,3.2,kt)*7*ks(J*.04,Mt*.04+7))},M=Ci(new on({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),_=Ci(new on({vertexColors:!0,shadowSide:Ye}),"std",{value:1}),b=new Mr(a,r.smat,e?520:260),w={},v=null;function T(J){if(v&&a.remove(v.g),w[J]){v=w[J],a.add(v.g);return}let Mt=Dp[J]||Dp[2],kt=new zn,R=new An(150,170,90,100).rotateX(-Math.PI/2).translate(0,0,-14),It=R.attributes.position,rt=new Float32Array(It.count*4);for(let Et=0;Et<It.count;Et++){let E=It.getX(Et),A=It.getZ(Et),X=y(E,A);Mt.su&&(X-=Mn(-17,-23,A)*5),It.setY(Et,X);let vt=J===4?Mn(.35,.6,ks(E*.09+5,A*.09))*Mn(.8,1.2,Math.hypot(E/9,(A-2)/18)):0;rt.set(J===4?[0,0,.2+vt*.8,0]:Mt.a,Et*4)}R.setAttribute("aw",new vn(rt,4)),R.computeVertexNormals();let lt=new Ae(R,g);if(lt.receiveShadow=!0,kt.add(lt),Mt.su){let Et=new An(150,80,40,24).rotateX(-Math.PI/2).translate(0,-.42,-58),E=Et.attributes.position,A=new Float32Array(E.count);for(let vt=0;vt<E.count;vt++)A[vt]=-.42-(y(E.getX(vt),E.getZ(vt))-Mn(-17,-23,E.getZ(vt))*5);Et.setAttribute("dp",new vn(A,1));let X=new Ae(Et,r.wm);X.renderOrder=1,kt.add(X)}let gt=Ti(J*77+5),Jt=[],Vt=[];for(let Et=0;Et<260;Et++){let E=(gt()-.5)*110,A=-72+gt()*104,X=Mt.t[Math.floor(gt()*Mt.t.length)],vt=gt(),St=gt();Math.hypot(E/11.5,(A-2)/23)<1.02||Math.abs(E)<6&&A<0||gt()>(Mt.a[1]>.5?.25:.62)||Mt.su&&A<-14||A>22&&Math.abs(E)<20||Jt.push([X,E,y(E,A)-.1,A,Zs[X][2]*(.75+vt*.4),St<.5?1:-1,.85+St*.2,Mt.k])}Jt.length&&kt.add($s(Jt));for(let Et=0;Et<9;Et++){let E=gt()<.5?-1:1,A=E*(10+gt()*9),X=-24+gt()*44;Mt.su&&X<-15||Vt.push(...Fr(Mt.k?["yigin","buz","kayalar"][Et%3]:["kayalar","kutukler","kayalar"][Et%3],A,0,X,.9+gt()*.7,gt,y))}for(let Et of Ps(Vt,gt,!0,Mt.k?Ia:ka))kt.add(Et);v=w[J]={g:kt,Y:Mt,n:J},a.add(kt)}let I=new Ql(a,90),P=[];a.environment=Jl(s),a.environmentIntensity=.5;let O={},B=null,z=(J,Mt,kt,R)=>{if(B&&(a.remove(B),B=null),!Mt&&!R)return;let It=R?"k"+J:J+"_"+Mt,rt=O[It]||=(()=>{let Vt=R?Oo(J===1?1:0):Fo(J,Mt);return{d:Vt.done(),s:(Vt.subs||[]).map(E=>[E.g.done(),E.m])}})(),lt=new zn,gt=new Ae(rt.d,kt?_:M);gt.castShadow=gt.receiveShadow=!0,lt.add(gt);for(let[Vt,Et]of rt.s){let E=new Ae(Vt,kt?_:M);E.applyMatrix4(Et),E.castShadow=!0,lt.add(E)}let Jt=R?1.9:1.75;lt.scale.setScalar(Jt),lt.position.set(0,0,R?-26:-37.5),a.add(lt),B=lt},W={},j={},pt={},N=(J,Mt)=>W[J]?W[J]:(j[J]||(j[J]=Yi(J+".bin?v="+i).then(kt=>{let R=W[J]=new Ai(kt,{max:90,boya:1,kb:.012,ts:Js,...Mt});a.add(R.mesh)}).catch(kt=>{console.error(kt),setTimeout(()=>delete j[J],4e3)})),null),it=r.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; void main(){ float r=length(vU); float a=smoothstep(.98,.9,r)*smoothstep(.66,.88,r); float b=smoothstep(.95,.2,r)*.25; float k=.7+.3*sin(atan(vU.y,vU.x)*8.+uT*2.); gl_FragColor=vec4(1.,.82,.36,a*k*.95+b);
#include <colorspace_fragment>
}`,{uT:me.time},{depthWrite:!1}),nt=[0,1].map(()=>{let J=new Ae(new An(3.4,3.4).rotateX(-Math.PI/2),it);return J.renderOrder=3,J.visible=!1,a.add(J),J}),yt=new ro(.025,.025,.95,5).rotateX(Math.PI/2),Ut=new Dn(yt,new va({color:"#e9d6a8"}),90);Ut.frustumCulled=!1,Ut.count=0,a.add(Ut);let st=new Dn(new Cr(.42,1),new on({color:"#7a7670"}),12);st.castShadow=!0,st.frustumCulled=!1,st.count=0,a.add(st);let Lt=[],U=[],ht=new oi,ct={},Pt=J=>ct[J]||=(()=>{let Mt=new Dn(zo(J),Ci(new on({vertexColors:!0}),"inst",{value:0}),6);return Mt.castShadow=!0,Mt.frustumCulled=!1,Mt.count=0,a.add(Mt),Mt})(),D=["inf","arc","cav","eli","cav","ram","cat","eli","koy"],S=["hyaban","hkurt","hayi","bos1"],k=null;function H(J){let Mt=J.bs,kt=Ti(Math.floor(J.r.t%99991)+3);T(Mt?4+Mt.ty:Math.min(3,J.sc));let R=!Mt&&!J.oasis&&J.r.k!=="adv";z(J.R.d&&J.R.d.tr<3?J.R.d.tr:0,R&&J.wall?J.wall<6?6:J.wall<12?11:17:0,v.Y.k,R&&!J.wall),k={B:J,U:[],bt:0,bk:"dur",bk0:"dur",bt0:0,bbl:0,son:0,cz:0};for(let It of[0,1]){let rt=J.U.filter(A=>A.side===It),lt=A=>A.hero?0:A.i===3?1:A.i===0?2:A.i===7?3:A.i===2?4:5,gt=rt.filter(A=>![1,5,6].includes(A.i)).sort((A,X)=>lt(A)-lt(X)),Jt=rt.filter(A=>A.i===1),Vt=rt.filter(A=>A.i===5||A.i===6),Et=It?-1:1,E=[0,-2.5,2.5,-4.9,4.9];gt.forEach((A,X)=>{let vt=Math.floor(X/5),St=X%5;A.X=Mt?[0,-2.7,2.7,-5,5][St]*(vt?.9:1)+(vt?1.1:0):E[St]+(vt%2?1.2:0),A.Z=Mt?(vt?6.4:[3.4,2.9,2.9,.7,.7][St])+(vt>1?3:0):Et*(2+vt*2.7)}),Jt.forEach((A,X)=>{let vt=X%5;A.X=E[vt]*.92,A.Z=(Mt?9.4:Et*7.6)+(It?-1:1)*Math.floor(X/5)*2}),Vt.forEach((A,X)=>{A.X=A.i===5?X%2?1.6:-1.6:(X%2?1:-1)*(3+Math.floor(X/2)*2),A.Z=A.i===5&&!It?4.5:Mt?12.6:Et*11.2});for(let A of rt){let X=A.hero||A.i>4?1:A.tr>2?A.i>1?1:2:A.i===2||A.i===4?2:e?4:3;for(let vt=0;vt<X;vt++){let St=X===1?0:X===2?(vt?.75:-.75)*(A.i===2?1:.8):(vt%2-.5)*1.15,Bt=X<3?0:((vt>>1)-.5)*1.2*Et;k.U.push({u:A,dx:St+(kt()-.5)*.22,dz:Bt+(kt()-.5)*.22,f:kt(),td:A.td?A.td+kt()*.9:0,h:kt(),a:It?0:Math.PI,s:(A.hero?1.22:.96+kt()*.08)*1.02,n:vt})}}}k.isi=J.L?J.L.n:0,Lt.length=U.length=0,Xu(),I.sil(),k.hv=[0,0]}let V=Up(0,0,0),Z=(J,Mt,kt,R,It)=>(V.set(J,Mt,kt).project(o),[(V.x*.5+.5)*R,(-V.y*.5+.5)*It]);function ft(J,Mt,kt){let R=new Kt(Mt.f).lerp(new Kt("#142240"),J);a.background.copy(R),a.fog.color.copy(R),Vn.fg.value.copy(R),r.WU.fg.value.copy(R),c.color.set(kt?"#ffc79a":"#fff0d2").lerp(new Kt("#7fa4ff"),J),c.intensity=3.1*(1-J)+1.6*J,l.intensity=1.7*(1-J)+1.3*J,l.color.set("#d2e8ff").lerp(new Kt("#5a76c8"),J),l.groundColor.set(kt?"#c0522a":"#a09a62").lerp(new Kt("#28305a"),J),me.night.value=J,pn.uN.value=J}let Ft=null,zt=0,Gt=(J,Mt,kt)=>{if(!Ft||!k)return;let{B:R,W:It,H:rt}=Ft,lt=R.T,gt=R.tC,Jt=R.tE,Vt=R.bs;J=lt<zt?0:Math.min(.1,lt-zt),zt=lt,pn.uT.value=kt,Math.abs((k.nn??-1)-k.isi)>.001&&(k.nn=k.isi,ft(k.isi,v.Y,v.n===4));let Et=It/rt,E=Wr(lt/2.8),A=(Vt?41:39)*(Et<.62?.56/Math.max(.42,Et):1)*(Et>.9?.74:1),X=tr(A*1.5,A,E),vt=tr(.5,0,E)+.16*Math.sin(lt*.21),St=tr(.42,Vt?.62:.74,E),Bt=Vt?1.2:.4,Yt=Vt?2.6:.6,Dt=R.shake*.022;o.aspect=Et,o.updateProjectionMatrix(),o.position.set(Math.sin(vt)*Math.cos(St)*X+ze(Dt),Yt+Math.sin(St)*X+ze(Dt),Bt+Math.cos(vt)*Math.cos(St)*X),o.lookAt(ze(Dt)*.5,Yt,Bt),o.updateMatrixWorld(),bn.uSD.value.copy(Lp).transformDirection(o.matrixWorldInverse),pn.uSD.value.copy(bn.uSD.value);for(let Y in W)W[Y].bas();let F={ram:0,cat:0},ot=0,Rt={};for(let Y of k.U){let tt=Y.u,jt=tt.side?-1:1,Ct=.15+(tt.d0||0)*.7,Xt=Qe((lt-Ct)/(gt-.3-Ct),0,1),ne=Vt?!!Vt.dead:tt.side===(R.R.win?0:1),qt=tt.side?R.oasis?9:17:21,le=tt.X+Y.dx,he=tt.Z+Y.dz+jt*qt*(1-(Xt*(2-Xt)*.4+Xt*.6)),Nt=Xt<1?Xt<.75?"kos":"yur":"haz",Zt=lt+Y.f*3,ie=tt.side?0:Math.PI,we=0;if(Vt&&Xt>=1&&(ie=Math.atan2(-le,-5.5-he)),lt>=gt-.15&&lt<Jt&&!(Y.td&&lt>Y.td)){let sn=lt-gt;if(R.none)he-=jt*Wr(sn/R.len)*14,Nt="yur";else if(tt.i===1){let ei=(sn+Y.f*1.7+1.2)/1.7,ni=Math.floor(ei);Nt="sal",Zt=(ei-ni)*1.7,ni!==Y.j&&ei-ni>.62&&(Y.j=ni,te(tt,Y,le,he))}else if(tt.i===5||tt.i===6)Nt="dur";else{let ti=Wr(sn/.8),ei=Math.abs(tt.Z)<3||Vt?0:Wr((sn-1.2-Y.f)/2);he-=jt*(Vt?.35:1.05*ti+ei*1.9);let ni=tt.i===2?1.9:1.55,ii=(sn+Y.f*ni)/ni,Qi=ii-Math.floor(ii);Nt="sal",Zt=Qi*ni,he-=jt*.28*Math.sin(Qi*qu)*.5,Math.random()<J*.55&&b.at(le+ze(.4),1+Math.random()*.7,he-jt*.6,ze(2),2+Math.random()*2,ze(2),.12,.03,.35,Ge.altin,.95,.9,9,.5),Math.random()<J*.5&&b.at(le+ze(.5),.2,he,ze(.6),.7,ze(.6),.3,1.3,1,v.Y.k?Ge.kar:Ge.toz,.35,0,0,1)}}if(lt>=Jt&&!(Y.td&&lt>Y.td)){let sn=lt-Jt;if(ne){if(Nt=tt.i===5||tt.i===6?"dur":Math.floor(sn/1.5+Y.f*2)%2?"haz":"sal",Zt=sn+Y.f,he=Y.z??he,le=Y.x??le,!tt.side&&R.R.win&&!Vt&&sn>.8){let ti=Wr((sn-.8)/4);he-=ti*9,Nt="kos",Zt=lt+Y.f}}else{let ti=Math.max(0,sn-Y.f*.4);he=(Y.z??he)+jt*ti*6,le=Y.x??le,ie=tt.side?Math.PI:0,Nt="kos",Zt=lt+Y.f}}else Y.td&&lt>Y.td||(Y.x=le,Y.z=he);if(Y.td&&lt>Y.td){let sn=lt-Y.td;if(le=Y.x??le,he=Y.z??he,Nt="ol",Zt=sn,we=-Math.max(0,sn-3.2)*.5,!Y.du){Y.du=1;for(let ti=0;ti<4;ti++)b.at(le+ze(.5),.2,he+ze(.5),ze(1.2),.8,ze(1.2),.4,1.5,.9,v.Y.k?Ge.kar:Ge.toz,.4,0,0,1.4)}if(we<-.9)continue}if(lt<Ct)continue;let ge=ie-Y.a;ge=Math.atan2(Math.sin(ge),Math.cos(ge)),Y.a+=ge*Math.min(1,J*7);let Fe=y(le,he)+we;if(Y.n===0){tt.px=0;let sn=Z(le-Y.dx,Fe,he-Y.dz,It,rt);tt.px=sn[0],tt.py=sn[1],tt.tag=tt.hero&&!(tt.td&&lt>tt.td)?(([ti,ei])=>[ti,ei])(Z(le,Fe+2.7,he,It,rt)):null}if(tt.i===5||tt.i===6){let sn=tt.i===5?"ram":"cat",ti=Pt(sn),ei=R.st.some(ii=>ii.u===tt&&lt>ii.t-.1&&lt<ii.t+.35)?.12:0;if(Y.td&&lt>Y.td)continue;let ni=F[sn]++;if(ni<6){let ii=he;tt.i===5&&lt>gt&&lt<Jt&&(ii=4.5-Wr((lt-gt)/1.5)*1+.5*Math.sin(lt*4)),ht.position.set(le,Fe+.05,ii),ht.rotation.set(-ei,tt.side?0:Math.PI,0),ht.scale.setScalar(1.15),ht.updateMatrix(),ti.setMatrixAt(ni,ht.matrix)}continue}Xt<1&&Math.random()<J*1.6&&b.at(le+ze(.4),Fe+.15,he,ze(.5),.5,jt*.8,.3,1.4,1.1,v.Y.k?Ge.kar:Ge.toz,.32,0,0,1);let Ke,On=null,jn;tt.hero?Ke=null:tt.tr>2?(Ke=S[tt.i],tt.i===3&&(On={...cs[1],boya:0})):Ke="u"+tt.tr+D[tt.i];let ue=tt.hero?P[tt.side]:N(Ke,On);if(!ue||tt.hero&&!ue.hazir)continue;let Ji=tt.side===(R.mine||0);jn=tt.tr>2?null:tt.side===0&&R.mine===0||tt.side===1&&R.mine===1?Vr[tt.tr]:mv;let Hn=tt.hero?ue.H.clip:ue.M.H.clip;Hn[Nt]||(Nt="dur"),Y.kl&&!Hn[Y.kl]&&(Y.kl=Nt);let Ot=(tt.i===1&&Nt==="sal",1);if(Y.kl!==Nt&&(Y.k0=Y.kl,Y.t0=Y.tt,Y.bl=Y.kl?1:0,Y.kl=Nt),Y.tt=Zt,Y.bl=Math.max(0,(Y.bl||0)-J/.16),tt.hero&&!(Y.td&&lt>Y.td)&&(!k.pw&&lt>.7&&(k.pw={}),k.pw&&!k.pw[tt.side]&&(k.pw[tt.side]=1,$i("PowerUp",le,Fe+.1,he,1.3)),!R.none&&lt>gt&&lt<Jt&&lt>k.hv[tt.side]&&(k.hv[tt.side]=lt+1.55,k.hv.n=(k.hv.n||0)+1,$i(k.hv.n%2?"Sword1":"Spear1",le,Fe+1.1,he-jt*.9,1.5,jt>0?1.57:-1.57)),ne&&!k.yl&&lt>gt+1.4&&lt<Jt&&(k.yl=1,Vt?$i("MagicThunder",0,1,-5,1.4):$i("MagicThunder",le+ze(1),0,he-jt*4.6,1)),ne&&!k.zf&&lt>Jt+.4&&(k.zf=1,$i("electric_dust",le,Fe+1.6,he,.7))),!tt.hero&&Nt==="sal"&&tt.i!==1&&Math.random()<J*.11&&$i("hit_eff",le+ze(.3),Fe+1,he-jt*.7,.42),tt.hero?ue.cizA(le,Fe,he,Y.a,Y.s,Nt,Zt,Y.k0||Nt,Y.t0||0,Y.bl,jn):ue.ekle(le,Fe,he,Y.a,Y.s*(Ke==="bos1"?.3:1),Nt,Zt*Ot,Y.k0||Nt,Y.t0||0,Y.bl,jn?[jn.r,jn.g,jn.b]:null,0),tt.hero&&ot<2&&!(Y.td&&lt>Y.td)){let sn=nt[ot++];sn.visible=!0,sn.position.set(le,Fe+.06,he)}}for(let Y=ot;Y<2;Y++)nt[Y].visible=!1;for(let Y in ct)ct[Y].count=Math.min(6,F[Y]||0),ct[Y].instanceMatrix.needsUpdate=!0;let L=0;if(Vt){let Y=N("bos"+Vt.ty,{max:1,boya:0,...cs[Vt.ty]}),tt=-5.5,jt=Wr((lt-.2)/1.9);if(Y){let Ct=he=>Y.sure(he),Xt=he=>{Y.M.H.clip[he]||(he=he==="ol"?"vur":"dur"),k.bk0=k.bk,k.bt0=k.bt,k.bbl=1,k.bk=he,k.bt=0};if(k.bt+=J,k.bt0+=J,k.bbl=Math.max(0,k.bbl-J/.25),k.bt===0&&!k.g&&Xt("yur"),!k.g&&lt>.1&&(k.g=1,Xt("yur")),k.g===1&&lt>1.9&&(k.g=2,Xt("ulu")),R.lt&&k.lt!==R.lt&&(k.lt=R.lt,Xt("sal"),k.vz=lt+.55),k.vz&&lt>k.vz){k.vz=0,$i(["fire","MagicTornade","MagicCold","MagicDark","MagicThunder"][Vt.ty],ze(1.5),.1,tt+6,[1,.9,.9,1.5,1.6][Vt.ty]),Vt.ty||$i("MagicMeteo",ze(2),.1,tt+7,1);for(let he=0;he<34;he++){let Nt=Math.random()*qu,Zt=1+Math.random()*3;b.at(Math.sin(Nt)*Zt,.3,tt+6+Math.cos(Nt)*Zt,Math.sin(Nt)*7,2+Math.random()*3,Math.cos(Nt)*7,.7,2.4,.9,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][Vt.ty],.7,Vt.ty===3?.2:.75,3,2.4)}}Vt.dead&&lt>Jt-.5&&!k.ol&&(k.ol=1,Xt("ol"),$i("electric_dust",0,3.5,tt,1.8)),!k.ol&&["sal","ulu","vur"].includes(k.bk)&&k.bt>Ct(k.bk)&&Xt("dur"),!k.ol&&lt>Jt+.3&&!k.s&&(k.s=1,Xt("ulu")),k.bk==="yur"&&lt>2.1&&Xt("dur");let ne=tt-16*(1-jt);Y.ekle(0,y(0,ne),ne,0,1.12,k.bk,k.bt,k.bk0,k.bt0,k.bbl,null,R.hf?R.hf*.13:0);let qt=Z(0,0,ne,It,rt),le=Z(0,9.5,ne,It,rt);R.bx=qt[0]/It,R.bh=qt[1]-le[1],L=qt[1]}}for(let Y in W)W[Y].son();if(R.wd&&lt>R.wd){if(!k.yk){k.yk=1;let Y=R.R.d&&R.R.d.tr<3?R.R.d.tr:0;for(let tt of[-3.4,0,3.4])$i("fire",tt,1.6,-14.6,.85),I.patla(tt,2.4,-15,22,8,kp[Y],1.7)}for(let Y of[-3.2,0,3.2])Math.random()<J*16&&(b.at(Y+ze(1),1+Math.random()*4,-15.5+ze(.8),ze(.4),2.6,ze(.4),1.5,.3,.8,Ge.ates,.85,.9,-.5,.4),b.at(Y+ze(1),4,-15.5,ze(.6)+.5,2.4,ze(.4),1.2,3.4,2.2,Ge.duman,.45,0,0,.3));u.position.set(0,4,-14),u.intensity=60+20*Math.sin(kt*13)}else u.position.set(0,3,0),u.intensity=k.isi*26;if(k.isi>.4&&Math.random()<J*6)for(let Y of[-7.6,7.6])b.at(Y,1.5,2+ze(9),ze(.2),1.4,ze(.2),.5,.1,.7,Ge.ates,.8,.9,0,.4);v.Y.k&&Math.random()<J*40&&b.at(ze(14),9+Math.random()*6,ze(20),1.2,-3,.5,.16,.16,4,Ge.kar,.95,0,0,0),v.n===4&&Math.random()<J*22&&b.at(ze(14),.3,ze(18),ze(.6),1.8,ze(.6),.12,.03,2.6,Ge.ates,.95,.95,0,.2);let G=0;for(let Y=Lt.length-1;Y>=0;Y--){let tt=Lt[Y];if(tt.t+=J/.62,tt.t>=1||J===0&&lt<.2){Lt.splice(Y,1);continue}let jt=Ct=>[tr(tt.a[0],tt.b[0],Ct),tr(tt.a[1],tt.b[1],Ct)+Math.sin(Ct*Math.PI)*3.6,tr(tt.a[2],tt.b[2],Ct)];G<90&&(ht.position.set(...jt(tt.t)),ht.scale.setScalar(1),ht.lookAt(...jt(Math.min(1,tt.t+.04))),ht.updateMatrix(),Ut.setMatrixAt(G++,ht.matrix),k.isi>.5&&Math.random()<J*40&&b.at(...jt(tt.t),0,.3,0,.2,.05,.3,Ge.ates,.9,.95,0,0))}Ut.count=G,Ut.instanceMatrix.needsUpdate=!0,G=0;for(let Y of R.st){if(!Y.go||Y.bit)continue;if(!Y.v3){let qt=Y.u,le=k.U.filter(Zt=>Zt.u.side!==qt.side&&!(Zt.td&&lt>Zt.td)),he=le[Math.floor(Math.random()*le.length)];Y.v3={a:[qt.X,1.8,qt.Z],b:Vt?[ze(1.5),4,-5.5]:qt.side||!R.wall||Math.random()<.5?[he?he.x||he.u.X:0,.3,he?he.z||he.u.Z:0]:[ze(5),3,-15.5]};let Nt=Z(...Y.v3.b,It,rt);Y.x=Nt[0]/It}let tt=Qe(lt-Y.t,0,1),jt=Y.v3,Ct=tr(jt.a[0],jt.b[0],tt),Xt=tr(jt.a[1],jt.b[1],tt)+Math.sin(tt*Math.PI)*8,ne=tr(jt.a[2],jt.b[2],tt);if(tt>=1){Y.bit=1,$i("fire",Ct,Xt<1?.1:Xt,ne,Vt?.6:.5),ne<-12&&I.patla(Ct,Xt,ne+.6,7,6,kp[R.R.d&&R.R.d.tr<3?R.R.d.tr:0],.7);for(let qt=0;qt<16;qt++)b.at(Ct+ze(.8),Xt+.2,ne+ze(.8),ze(4),1.5+Math.random()*3,ze(4),.5,2,.9,qt%3?Ge.duman:Ge.ates,.6,qt%3?0:.8,2,1.8);continue}G<12&&(ht.position.set(Ct,Xt,ne),ht.rotation.set(lt*7,lt*3,0),ht.scale.setScalar(1),ht.updateMatrix(),st.setMatrixAt(G++,ht.matrix),b.at(Ct,Xt,ne,0,.2,0,.35,.1,.4,k.isi>.5?Ge.ates:Ge.duman,.4,k.isi>.5?.8:0,0,0))}st.count=G,st.instanceMatrix.needsUpdate=!0,b.kare(J),I.kare(J);let dt=Z(0,0,1,It,rt),At=Z(0,1.75,1,It,rt);R.sz=Math.max(20,dt[1]-At[1]),R.cx=.5,k.yb=L,k.ye=Z(0,1,-5,It,rt)[1],k.ya=Z(0,1,5.5,It,rt)[1],s.render(a,o),Pp(s,o,J)};function te(J,Mt,kt,R){let It=k.B,rt=It.bs&&!J.side?null:k.U.filter(gt=>gt.u.side!==J.side&&!(gt.td&&It.T>gt.td));if(rt&&!rt.length)return;let lt=rt&&rt[Math.floor(Math.random()*rt.length)];Lt.length<90&&Lt.push({t:0,a:[kt,1.5,R],b:lt?[lt.x??lt.u.X,1,lt.z??lt.u.Z]:[ze(1.6),2+Math.random()*4,-5.2]})}let Wt=0,xt=null;return{kare:Gt,sc:a,cam:o,get S(){return k},hazir:1,yukle(J){let Mt=e?Rp(s,pv,i):null;e&&J.wall&&J.U.some(It=>It.i===6||It.i===5)&&Ip(i);let kt=new Set(J.U.map(It=>It.hero?null:It.tr>2?S[It.i]:It.i<5?"u"+It.tr+D[It.i]:null));kt.delete(null),kt.forEach(It=>N(It,It==="bos1"?{...cs[1],boya:0}:null)),J.bs&&N("bos"+J.bs.ty,{max:1,boya:0,...cs[J.bs.ty]});let R=[0,1].map(It=>{let rt=J.U.find(Jt=>Jt.hero&&Jt.side===It),lt=rt&&rt.tr+"mf"[rt.hero.g];if(P[It]&&P[It].ad!==lt&&(a.remove(P[It].R),P[It]=null),!rt)return;let gt=P[It]||=new Hr(a,i,lt);return gt.giy(rt.hero.eq||(It===(J.mine||0)?Go(lt):Bo[lt])).then(()=>gt.L.forEach((Jt,Vt)=>{Jt.mesh.castShadow=Vt<2})).catch(Jt=>console.warn(Jt))});return Promise.all([...Object.values(j),...R,Mt&&Promise.race([Mt,new Promise(It=>setTimeout(It,3500))])])},ac(J,Mt){Wt=1,xt={n:me.night.value,s:me.snow.value},me.snow.value=0,J.insertBefore(s.domElement,Mt),s.shadowMap.autoUpdate=!0,k=null,n.size(),n.alt(this)},kapa(J){Wt&&(Xu(),I.sil(),Wt=0,Ft=null,k=null,J.insertBefore(s.domElement,J.firstChild),me.night.value=xt.n,me.snow.value=xt.s,n.alt(null),n.size())},ciz(J){let{B:Mt,W:kt,H:R,d:It,g:rt}=J;(!k||k.B!==Mt)&&(H(Mt),zt=0),Ft=J,n.kare(performance.now()),rt.setTransform(1,0,0,1,0,0),rt.clearRect(0,0,rt.canvas.width,rt.canvas.height),rt.setTransform(It,0,0,It,0,0);for(let lt of Mt.fx)if(lt.k==="num"&&!lt._){lt._=1;let gt=lt.x>kt/2?1:0;lt.x=kt*(.5+(Math.random()-.5)*.5),lt.y=Mt.bs?gt?k.yb-Mt.bh*.5:k.ya:gt?k.ye:k.ya}Mt.fx=Mt.fx.filter(lt=>lt.k==="num"),Mt.ar.length=0,rt.textAlign="center",rt.lineJoin="round";for(let lt of Mt.fx){let gt=lt.t/lt.l;rt.globalAlpha=1-gt*gt,rt.font='700 21px "Roboto Condensed",sans-serif',rt.lineWidth=4,rt.strokeStyle="rgba(20,10,5,.85)",rt.strokeText(lt.s,lt.x,lt.y-gt*46),rt.fillStyle=lt.c,rt.fillText(lt.s,lt.x,lt.y-gt*46)}rt.globalAlpha=1;for(let lt of Mt.U)if(lt.tag&&Mt.T<Mt.tC+1.6){let gt=lt.hero.n.split(" ")[0];rt.globalAlpha=Qe(Mt.tC+1.6-Mt.T,0,1),rt.font='700 15px "Roboto Condensed",sans-serif',rt.textAlign="center",rt.lineWidth=4,rt.lineJoin="round",rt.strokeStyle="rgba(20,10,5,.85)",rt.strokeText(gt,lt.tag[0],lt.tag[1]),rt.fillStyle="#ffe08a",rt.fillText(gt,lt.tag[0],lt.tag[1]),rt.globalAlpha=1}}}}var gv=[{w:"#6b4526",w2:"#8a5c34",y:["#e9e2d0","#35659c"],a:"#c9a04a"},{w:"#8a5a30",w2:"#b98a50",y:["#f3ead2","#2f9a96"],a:"#d8b25a"},{w:"#5d4a30",w2:"#7d6a44",y:["#e4ead0","#5f8a45"],a:"#a5814f"}];function Fp(n,t){let e=new En(n*7+t+5),i=gv[n],s=[2.5,4.3,6.4][t],r=[.72,1.15,1.65][t],a=[.5,.85,1.25][t],o=14,c=5;e.ao=0;let l=p=>{let x=p/o*2-1,m=Math.pow(Math.max(0,1-Math.pow(Math.abs(x),2.6)),.62),g=a*(.42+.95*Math.pow(Math.abs(x),2.6)*(x>0?1.25:1)),y=[];for(let M=0;M<=c;M++){let _=M/c,b=r*m*Math.pow(Math.sin(_*1.5708),.7),w=-a*.55*(1-.75*x*x*x*x)+(g+a*.55*(1-.75*x*x*x*x))*(1-Math.cos(_*1.5708));y.push([b,w,x*s])}return y},h=[];for(let p=0;p<=o;p++)h.push(l(p));e.with("ahsap",()=>{for(let p=0;p<o;p++)for(let x=0;x<c;x++){let m=x===c-1?i.a:x%2?i.w:i.w2,g=h[p][x],y=h[p+1][x],M=h[p+1][x+1],_=h[p][x+1],b=v=>[-v[0],v[1],v[2]],w="#3c2a1a";e.quad(g,_,M,y,e.j(m,.06)),e.quad(b(g),b(y),b(M),b(_),e.j(m,.06)),e.quad(g,y,M,_,w),e.quad(b(g),b(_),b(M),b(y),w)}for(let p=1;p<o-1;p++){let x=h[p][c-2],m=h[p+1][c-2],g=a*.22,y=x[0]*.92,M=m[0]*.92;e.quad([y,g,x[2]],[-y,g,x[2]],[-M,g,m[2]],[M,g,m[2]],e.j(i.w2,.08))}});let u=p=>h[Math.round((p/s+1)/2*o)][c][1];if(t)for(let p of[-1,1])for(let x=0;x<(t===1?4:7);x++){let m=(x-(t===1?1.5:3))*s*.19,g=h[Math.round((m/s+1)/2*o)][c];e.push(p*(g[0]+.04),g[1]-.04,m,p*Math.PI/2,1),e.cyl(0,0,0,.001,.001,.001,3,i.a),e.pop(),e.push(p*(g[0]+.05),g[1]-.06,m,0,1,0,-p*Math.PI/2),e.cyl(0,0,0,.27,.25,.05,12,x%2?i.y[1]:i.a,{cap:1}),e.cyl(0,.05,0,.09,.05,.05,8,"#c8ccd0",{cap:1}),e.pop()}let f=p=>{let x=h[p>0?o:0][c],m=Math.sign(p),g=[.6,1.1,1.7][t],y=[0,x[1]-.1,x[2]-m*.05],M=[.12,.17,.24][t];for(let _=1;_<=6;_++){let b=_/6,w=[0,x[1]-.1+g*Math.sin(b*1.9)*1.02,x[2]+m*g*(.5*b-.62*b*b*(m>0?.3:1.2))];e.beam(y,w,M*2*(1-b*.45),i.w,{n:7}),y=w}if(m>0&&n===0){e.box(0,y[1]-.1,y[2]+M*1.3,M*1.7,M*1.5,M*3.2,i.w2);for(let _ of[-1,1])e.beam([_*M*.6,y[1]+M,y[2]],[_*M*1.2,y[1]+M*3,y[2]-M*1.6],M*.5,i.a,{n:5}),e.ball(_*M*.9,y[1]+M*.7,y[2]+M*1.6,M*.28,"#ffb03a",{d:0})}else m>0&&e.ball(0,y[1]+M*.6,y[2],M*1.5,i.a,{d:1,sy:1.1})};f(1),f(-1);let d=(p,x,m)=>{e.cyl(0,-.1,p,.06+t*.02,.045+t*.01,x,8,i.w),e.beam([-m,x*.9,p+.05],[m,x*.9,p+.05],.09,i.w2,{n:6}),n!==1&&e.beam([-m*.95,x*.24,p+.1],[m*.95,x*.24,p+.1],.06,i.w2,{n:6}),e.with("kumas",()=>{let M=(_,b)=>{let w=_/8*2-1,v=b/6,T=n===1?m*(1-v*.92):m*(.95+.05*v),I=(n===1?.55:.8)*(1-w*w)*Math.sin(Math.min(1,v*1.05)*Math.PI*.92)*m*.42;return[w*T+(n===1?v*m*.5:0),x*.9-v*x*.66,p+.1+I]};for(let _=0;_<8;_++)for(let b=0;b<6;b++){let w=n===1?b===2?i.y[1]:i.y[0]:i.y[_%2],v=M(_,b),T=M(_+1,b),I=M(_+1,b+1),P=M(_,b+1),O=[0,0,0,0];e.quad(P,I,T,v,w),e.quad(v,T,I,P,w)}}),e.with("kumas",()=>{e.quad([0,x*1.06,p],[0,x*1.06,p-.75],[0,x*.96,p-.6],[0,x*.94,p],i.y[1],[0,1,1,0]),e.quad([0,x*.94,p],[0,x*.96,p-.6],[0,x*1.06,p-.75],[0,x*1.06,p],i.y[1],[0,1,1,0])});for(let g of[-1,1])e.beam([0,x*.92,p],[g*r*.8,a*.4,p-s*.34],.025,"#3a2a1c"),e.beam([0,x*.92,p],[g*r*.8,a*.4,p+s*.3],.025,"#3a2a1c")};return t===0?d(.1,2.6,1.05):t===1?d(.1,4.4,1.9):(d(.9,6.4,2.6),d(-2.7,4.8,1.8),K.crate(e,.4,-.6,.5,.1,a*.22),K.barrel(e,-.5,-.9,.26,.55,void 0,a*.22)),e}function Op(n){let t=new En(91+n),e=gi[n];return t.ao=0,t.with("kalas",()=>{for(let i=0;i<26;i++)t.box(0,.42,-9+i*.7,2.5,.13,.64,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(-6+i*.7-.2,.42,6.2,.64,.13,2.1,t.j("#8a6238",.12));for(let i=0;i<7;i++)t.box(2+i*.7-.2,.42,1.4,.64,.13,2,t.j("#8a6238",.12));for(let i of[-8,-4.6,-1.2,2.2,5.6,8.6])for(let s of[-1,1])t.cyl(s*1.28,-2.2,i,.17,.15,3.3,8,"#5c3f24"),t.cyl(s*1.28,1.08,i,.2,.2,.06,8,"#c9b07a",{cap:1});for(let i of[-6,-3.9])t.cyl(i,-2.2,7.1,.15,.14,3,8,"#5c3f24");for(let i of[4.2,6.2])t.cyl(i,-2.2,.5,.15,.14,3,8,"#5c3f24")}),K.crate(t,.6,-3,.72,.3,.55),K.crate(t,.75,-2.1,.55,-.2,.55),K.barrel(t,-.8,-5.4,.34,.74,void 0,.55),K.barrel(t,-.6,-4.6,.3,.66,void 0,.55),K.sack(t,.8,3.4,.36,.55),K.sack(t,.4,3.8,.32,.55),K.crate(t,-5.2,6.2,.6,.4,.55),t}var Yu=["kmoloz","kumtasi","tas"],th=(n,t,e)=>new Q(n,t,e),Xr=th(-3,5,6).normalize(),ui=(n=1)=>(Math.random()-.5)*2*n,xv=[["#5b7088","#1c2632"],["#8a6a48","#2a1c12"],["#5c7a56","#18241a"]],vv=[["#6c7a86","#1b2229"],["#6c7a86","#1b2229"],["#4f93ab","#12232c"],["#c08a38","#33200c"],["#93403a","#22090e"]],yv=[["#8a4a30","#22100c"],["#4f7a4c","#122016"],["#6f9fc4","#14283c"],["#b98d50","#33220f"],["#3f8f94","#0c2629"]],_v=[[-3.9,9.6,1.45],[5.1,-.9,1.62],[-4.1,-1.2,-.05]],Mv={k:[0,0,2,3],b:[0,1,1,3],y:[0,0,2,2],a:[0,1,2,3],m:[0,1,2,2],s:[0,1,2,3],h:[0,1,2,3],t:[0,1,2,3],c:[2,0,0,0]},bv=["#3c4a70","#25a9a0","#4f9a3a","#e0501c","#7fc8ee","#d8a12e","#a8362c","#7a68e0","#8fd02e","#7a3aa8"].map(tn),wv=tn("#9a8a70");async function zp(n,{q:t=1,v:e="0",S3:i}){await Ys("canli.webp?v="+e);let{re:s,ic:r}=n,a=new Si,o=new kn(26,1,.1,200),c=new _i("#fff0d8",3.3),l=new Wi("#dfeaff","#8a7355",1.5),h=new _i("#9fc6ff",1.5);c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.bias=-8e-4,c.shadow.normalBias=.03,a.add(c,c.target,l,h),a.environment=Jl(s),a.environmentIntensity=.55;let u={},f=D=>u[D]||=new Hr(a,e,D),d=new Ae(new An(2,2),new Yn({depthTest:!1,depthWrite:!1,uniforms:{a:{value:new Kt},b:{value:new Kt},t:me.time},vertexShader:"varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v; uniform vec3 a,b; uniform float t; void main(){ vec2 p=v-vec2(.5,.56); float r=length(p*vec2(1.1,1.)); float an=atan(p.y,p.x); float is=.5+.5*sin(an*9.+t*.25); is*=.5+.5*sin(an*5.-t*.18); vec3 c=mix(a*1.15,b,smoothstep(.0,.72,r)); c+=a*is*.22*smoothstep(.62,.05,r); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));d.renderOrder=-10,d.frustumCulled=!1,a.add(d);let p=Ci(new on({vertexColors:!0,shadowSide:Ye}),"std",{value:0}),x=new Mr(a,r.smat,160),m=[0,1,2].map(D=>{let S=new En(31+D),k=gi[D],H=D===1?"#c9a874":D===2?"#8b9080":"#8d959b";S.ao=0,S.with(Yu[D],()=>{S.cyl(0,-.62,0,1.55,1.42,.3,28,H,{cap:1}),S.cyl(0,-.32,0,1.3,1.22,.32,28,H,{cap:1})}),S.em=1.4,S.cyl(0,-.012,0,1.12,1.12,.012,36,D===1?"#ffcf5a":D===2?"#7dff9a":"#6fdcff",{cap:1}),S.em=0,S.with(Yu[D],()=>S.cyl(0,-.008,0,1.04,1.04,.02,36,H,{cap:1}));let V=new Ae(S.done(),p);return V.receiveShadow=!0,V.castShadow=!0,V.visible=!1,a.add(V),V}),g={},y={},M=(D,S)=>g[D]?g[D]:(y[D]||(y[D]=Yi(D+".bin?v="+e).then(k=>{let H=new Ai(k,{max:1,boya:1,kb:.012,ts:Js,...S});a.add(H.mesh),H.mesh.visible=!1;let V=H.M.g.p,Z=H.M.H;H.boy=1,g[D]=H}).catch(k=>{console.error(k),setTimeout(()=>delete y[D],5e3)})),null),_={},b=(D,S,k)=>_[D+S+k]||=(()=>{let H=qi(D,S,k,(Un[D]||[0,0,5])[2]),V=new zn,Z=new Ae(H.done(),p);Z.castShadow=Z.receiveShadow=!0,V.add(Z);let ft=[];for(let zt of H.subs||[]){let Gt=new Ae(zt.g.done(),p),te=th(1,1,1),Wt=th(0,0,0),xt=new gn;zt.m.decompose(Wt,xt,te),Gt.position.copy(zt.p),Gt.quaternion.copy(xt),Gt.scale.copy(te),Gt.castShadow=!0,V.add(Gt),ft.push([Gt,th(...zt.ax),zt.sp])}Z.geometry.computeBoundingBox();let Ft=Z.geometry.boundingBox;return V.visible=!1,a.add(V),{G:V,sp:ft,h:Ft.max.y,r:Math.max(Ft.max.x,-Ft.min.x,Ft.max.z,-Ft.min.z),at:H.fires||[]}})(),w={},v=[1.2,1.6,2.4,1.6,3,2.4,3,1.6,4,2.2,2.6,4],T=(D,S)=>{let k;if(D==="klan")return{t:"C",k:S.dataset.kl};if(D==="sancak")return{t:"F",em:S.dataset.em.split(".").map(Number)};if(k=D.match(/^h(\d)([mf])$/))return{t:"K",id:k[1]+k[2],tr:+k[1],h:2};if(k=D.match(/^u(\d)lord/))return k[1]<3?{t:"K",id:k[1]+"m",tr:+k[1],h:2}:null;if(k=D.match(/^u3(inf|arc|cav|eli)/)){let H=["inf","arc","cav","eli"].indexOf(k[1]);return{t:"h",id:["hyaban","hkurt","hayi","bos1"][H],tr:2,h:[1.35,1.5,2,9][H],o:H===3?{...cs[1],boya:0}:{boya:0},s:H===3?.24:1.1}}if(k=D.match(/^u([0-2])(inf|arc|cav|eli|sco|set)(?:_(\d))?/))return{t:"a",id:"u"+k[1]+({sco:"cav",set:"koy"}[k[2]]||k[2]),tr:+k[1],h:k[2]==="cav"||k[2]==="sco"?2.75:2.1,sv:+k[3]||1};if(D==="ram"||D==="cat")return{t:"m",id:D,tr:+S.dataset.tr||0,h:2.2};if(k=D.match(/^b(\d)(main|tower|trap)/))return k[1]<3?{t:"b",id:k[2],tr:+k[1],l:[1,1,5,10,15,20][+S.dataset.st||3]||10}:null;if(k=D.match(/^d_(.+)/)){let H=k[1]==="f7"||k[1]==="f8"?"f6":k[1];return Un[H]?{t:"b",id:H,tr:+S.dataset.tr||0,l:[1,1,5,10,15,20][+S.dataset.st||3]||10}:null}return(k=D.match(/^e([kbyhastmc])(\d)$/)||D.match(/^it([abchkmsty])$/))?{t:"e",id:k[1],set:k[2]==null?-1:+k[2]}:null},I=new Fa(a,14);I.m.visible=!1;let P={},O=D=>P[D]||=(()=>{let S=new zn,k=(Gt,te,Wt,xt,J=0,Mt=1)=>{let kt=new Ae(Gt,p);return kt.position.set(te,Wt,xt),kt.rotation.y=J,kt.scale.setScalar(Mt),kt.castShadow=kt.receiveShadow=!0,S.add(kt),kt},H=gi[D],V=D===1?"#c9a874":D===2?"#8b9080":"#8d959b",Z=new En(41+D),ft=D===0?"#cfd8e0":D===1?"#c8a468":"#5f7a3c";Z.ao=0,Z.cyl(0,-.3,-6,30,30,.26,40,ft,{cap:1}),Z.with(Yu[D],()=>{Z.cyl(0,-.2,-2.4,6.2,6,.2,40,V,{cap:1}),Z.cyl(0,0,-.2,2.9,2.8,.16,36,V,{cap:1})});for(let Gt of[-3.1,3.1])Oa(Z,Gt,-2.6,4.7,1.6);for(let Gt of[-6.2,6.2])Oa(Z,Gt,-5.6,4.6,1.6);for(let Gt of[-1,1])Z.cyl(Gt*2.5,0,.9,.1,.07,1.3,7,"#4a3524"),Z.cyl(Gt*2.5,1.3,.9,.14,.24,.22,8,"#3a3f45");k(Z.done(),0,0,0),k(qi("embassy",D,14,3.8).done(),0,-.05,-10.5,0,1.25),k(qi("tower",D,12,2.6).done(),-11,-.05,-12,.2,1.15),k(qi("barr",D,10,4.8).done(),11.5,-.05,-13,-.25,1.05);let Ft=D===0?["cam","ikiz"]:D===1?["palm","hurma"]:["mese","cam","ulu"],zt=[];for(let Gt=0;Gt<22;Gt++){let te=-1.45+Gt/21*2.9;zt.push([Ft[Gt%Ft.length],Math.sin(te)*(17+Gt%3*3),-.1,-7-Math.cos(te)*(13+Gt%4*2),6+Gt*7%5*.6,Gt%2?1:-1,.95,D===0?1:0])}return S.add($s(zt)),S.visible=!1,a.add(S),S})(),B={};function z(D,S,k,H,V,Z){let ft=window.G,Ft=window.E,zt=ft&&ft.A[D.k];if(!zt)return 0;let Gt=window.ClanUI.em(D.k),te=Object.keys(zt.m),Wt=Jt=>ft.popOf(Jt)||0,xt=te.find(Jt=>zt.m[Jt]===3)||te[0],J=te.filter(Jt=>Jt!==xt&&ft.P[Jt]&&ft.P[Jt].tr<3).sort((Jt,Vt)=>zt.m[Vt]-zt.m[Jt]||Wt(Vt)-Wt(Jt)).slice(0,2),Mt=Math.min(2,(ft.P[xt]||{}).tr||0),kt=O(Mt);U(kt),((S.dz=(S.dz||0)-H)<0||S.sn!==D.k)&&(S.dz=2,S.sn=D.k),I.diz([[-3.1,4.58,-2.53,1.52],[3.1,4.58,-2.53,1.52],[-6.2,4.48,-5.53,1.52],[6.2,4.48,-5.53,1.52]].map(([Jt,Vt,Et,E])=>({x:Jt,y:Vt,z:Et,s:E,a:0,em:Gt}))),U(I.m);let R=0;if([[xt,0,.16,.5,0],[J[0],-1.35,0,-.35,.32],[J[1],1.35,0,-.35,-.32]].forEach(([Jt,Vt,Et,E,A],X)=>{if(!Jt||!ft.P[Jt])return;let vt=ft.P[Jt],St=Math.min(2,vt.tr||0)+"mf"[vt.h&&vt.h.g||0],Bt=X+St,Yt=B[Bt]||=new Hr(a,e,St);Yt.giy((Jt===ft.uid?Go(St):vt.h&&vt.h.eq&&vt.h.eq.some(Boolean)?vt.h.eq:Bo[St]).map((Dt,F)=>F===6?null:Dt)),Yt.hazir&&(R++,S.vur&&Yt.oyna("sal"),U(Yt.R),Yt.ciz(H,Vt,Et,E,A+(S.yaw||0)*.4,X?.97:1.06,Vr[Math.min(2,vt.tr||0)]))}),S.vur=0,Math.random()<H*40)for(let Jt of[-2.5,2.5])x.at(Jt+ui(.06),1.55,.9+ui(.06),ui(.1),1.1,ui(.1),.3,.06,.5,Ge.ates,.9,.9,-.4,.4);d.material.uniforms.a.value.set("#bfe0f2"),d.material.uniforms.b.value.set("#7fb6d8");let It=V/Z,rt=It>1.3?9.6:12.5,lt=(S.yaw||0)*.5;o.aspect=It,o.near=1,o.far=90,o.updateProjectionMatrix(),o.position.set(Math.sin(lt)*rt,2.5+(S.pit||0)*5,Math.cos(lt)*rt),o.lookAt(0,1.95,-1.4),o.updateMatrixWorld();let gt=c.shadow.camera;return Object.assign(gt,{left:-9,right:9,top:9,bottom:-9,near:.1,far:60}),gt.updateProjectionMatrix(),c.position.copy(Xr).multiplyScalar(24),c.target.position.set(0,0,-1.5),h.position.set(12,9,-16),pn.uSD.value.copy(Xr).transformDirection(o.matrixWorldInverse),bn.uSD.value.copy(pn.uSD.value),R?1:0}let W=null;function j(D,S,k,H,V,Z){W||=(()=>{let zt=new En(77);zt.ao=0,Oa(zt,0,0,3.05,1.9);let Gt=new Ae(zt.done(),p);return Gt.castShadow=!0,Gt.visible=!1,a.add(Gt),Gt})(),U(W),W.rotation.y=S.yaw*.8,I.diz([{x:Math.sin(S.yaw*.8)*.07,y:2.93,z:Math.cos(S.yaw*.8)*.07,s:1.8,a:S.yaw*.8,em:D.em}]),U(I.m),d.material.uniforms.a.value.set("#8a7350"),d.material.uniforms.b.value.set("#2c2117");let ft=V/Z,Ft=7.8*Math.max(1,.75/ft);return o.aspect=ft,o.near=1,o.far=40,o.updateProjectionMatrix(),o.position.set(0,1.75,Ft),o.lookAt(0,1.6,0),o.updateMatrixWorld(),c.position.copy(Xr).multiplyScalar(10),c.target.position.set(0,1,0),1}let pt={},N={},it=(D,S)=>N[D+"_"+S]||=Fp(D,S).done(),nt=D=>pt[D]||=(()=>{let S=new zn,k=(xt,J,Mt,kt,R=0,It=1)=>{let rt=new Ae(xt,p);return rt.position.set(J,Mt,kt),rt.rotation.y=R,rt.scale.setScalar(It),rt.castShadow=rt.receiveShadow=!0,S.add(rt),rt},H=new An(120,110,60,50).rotateX(-Math.PI/2).translate(0,0,-8),V=H.attributes.position,Z=new Float32Array(V.count),ft=(xt,J)=>-13.5+2.2*Math.sin(xt*.21)+1.1*Math.sin(xt*.5+1);for(let xt=0;xt<V.count;xt++)Z[xt]=Qe((V.getZ(xt)-ft(V.getX(xt),0))*.34,-1,5);H.setAttribute("dp",new vn(Z,1));let Ft=new Ae(H,r.wm);Ft.renderOrder=1,S.add(Ft);let zt=new En(D+71),Gt=D===0?"#e8eef4":D===1?"#e0c48a":"#7f9a4e";zt.ao=0,zt.with(D===1?"kumtasi":"duz",()=>{for(let xt=0;xt<40;xt++){let J=-40+xt*2,Mt=ft(J),kt=ft(J+2);zt.quad([J,-.5,Mt+1.4],[J+2,-.5,kt+1.4],[J+2,.9,kt-1.6],[J,.9,Mt-1.6],D===0?"#cfd8de":"#d8c08c"),zt.quad([J,.9,Mt-1.6],[J+2,.9,kt-1.6],[J+2,1.6,-60],[J,1.6,-60],Gt)}}),k(zt.done(),0,0,0),k(Op(D).done(),0,0,0);for(let[xt,J,Mt,kt,R,It]of[["ware",11,-9.5,-19.5,.25,1],["market",9,8.8,-19.8,-.2,.95],["tower",12,17.5,-21,0,1],["work",9,-19.5,-23,.3,1],["main",9,1,-31,0,1.25]])k(qi(xt,D,J,(Un[xt]||[0,0,5])[2]).done(),Mt,.95,kt,R,It);let te=D===0?["cam","ikiz"]:D===1?["palm","hurma"]:["mese","cam","ulu"],Wt=[];for(let xt=0;xt<26;xt++){let J=-34+xt*2.7+ui(.8),Mt=-26-Math.abs(ui(16));Wt.push([te[xt%te.length],J,1.1,Mt,5+Math.random()*3,1,1,D===0?1:0])}return S.add($s(Wt)),S.visible=!1,a.add(S),{G:S,g:[0,1,2].map(xt=>{let J=k(it(D,xt),0,0,0);return J.visible=!1,J})}})(),yt=new WeakMap,Ut=[],st=0,Lt=()=>{for(let D of Ut)D.visible=!1;Ut=[]},U=D=>{D.visible=!0,Ut.push(D)};function ht(D,S,k,H,V,Z,ft,Ft){if(Lt(),D.t==="C")return z(D,S,k,H,V,Z);if(D.t==="F")return j(D,S,k,H,V,Z);let zt=Ft.closest(".t1,.t2,.t3,.t4"),Gt=zt?+zt.className.match(/\bt([1-4])\b/)[1]:0,te=D.t==="x"?yv[D.ty]:D.t==="e"?vv[Gt]:xv[D.tr];d.material.uniforms.a.value.set(te[0]),d.material.uniforms.b.value.set(te[1]);let Wt=D.h||2,xt=1.5,J=S.yaw,Mt=0,kt=.16+(S.pit||0);if(D.t==="K"){let Et=f(D.id),E=Go(D.id);if(Et.giy(E),!Et.hazir)return 0;S.key!==Et.key&&(S.key!=null&&Et.oyna("haz"),S.key=Et.key),S.vur&&(S.vur=0,Et.oyna("sal"));let A=Vr[D.tr],X=ft&&!!Et.at,vt=!!(E[0]||E[3]);ft&&(U(m[D.tr]),m[D.tr].scale.set(X?1.5:1,1,X?1.5:1)),Et.R.visible=!0,Ut.push(Et.R),Et.at&&(Et.at.mesh.visible=ft);let St=X?-.32:0;Et.ciz(H,St*Math.cos(J),0,-St*Math.sin(J),J+.2,1,A),Et.at&&!ft&&(Et.at.mesh.visible=!1),Wt=ft?E[1]&&E[1][1]>"3"?2.2:2.02:1.98,xt=ft?X?2.35:vt?1.75:1.4:1.3}else if("kah".includes(D.t)){let Et=M(D.id,D.o);if(!Et)return 0;ft&&(U(m[D.tr]),m[D.tr].scale.set(1,1,1));let E=S.kl||"dur",A=Et.sure(E);S.kt=(S.kt||0)+H,E!=="dur"&&S.kt>A&&(S.k0=E,S.t0=S.kt,S.kl="dur",S.kt=0,S.bl=1),S.vur&&(S.vur=0,S.k0=E,S.t0=S.kt,S.kl="sal",S.kt=0,S.bl=1),S.bl=Math.max(0,(S.bl||0)-H/.22);let X=S.kl||"dur",vt=Vr[D.tr];Et.bas(),Et.ekle(0,0,0,J+(D.t==="k"?.22:D.t==="h"?.6:.15),(D.s||1)*(D.t==="a"&&D.sv>1,1),Et.M.H.clip[X]?X:"dur",S.kt,S.k0&&Et.M.H.clip[S.k0]?S.k0:"dur",S.t0||0,S.bl,D.t==="h"?null:[vt.r,vt.g,vt.b],0),Et.son(),Ut.push(Et.mesh),Wt=D.h*(D.id==="bos1"?.24:1),xt=D.t==="h"?2:D.id.endsWith("cav")?2.6:1.75,ft&&D.t==="k"&&(Wt*=1.02)}else if(D.t==="x"){let Et=M("bos"+D.ty,{boya:0,...cs[D.ty]});if(!Et)return 0;S.kt=(S.kt||0)+H;let E=S.kl||"ulu";D.olu?(Et.bas(),Et.ekle(0,0,0,J+.35,1,"ol",99,"ol",99,0,null,0)):(S.kt>Et.sure(E)*(E==="dur"?1.4:1)&&(S.k0=E,S.t0=S.kt,S.kl=E==="dur"?Math.random()<.55?"ulu":"sal":"dur",S.kt=0,S.bl=1),S.bl=Math.max(0,(S.bl||0)-H/.3),Et.bas(),Et.ekle(0,0,0,J+.35,1,S.kl||"ulu",S.kt,S.k0||"dur",S.t0||0,S.bl,null,0)),Et.son(),Ut.push(Et.mesh),Wt=10,xt=13,kt=.2+(S.pit||0),Math.random()<H*9&&x.at(ui(6),.2,ui(4),ui(.4),1.6,ui(.3),.16,.04,3,[Ge.ates,Ge.yesil,Ge.buz,Ge.zehir,Ge.su][D.ty],.9,.9,0,.2)}else if(D.t==="b"){let Et=b(D.id,D.tr,D.l);U(Et.G),Et.G.rotation.y=J;for(let[E,A,X]of Et.sp)E.rotateOnAxis(A,X*H);Wt=Et.h*1,xt=Et.r*2.5,kt=.46+(S.pit||0);for(let E of Et.at.slice(0,3))if(Math.random()<H*14){let A=Math.cos(J),X=Math.sin(J);x.at(E[0]*A+E[2]*X,E[1],-E[0]*X+E[2]*A,ui(.2),1.3,ui(.2),.4,.1,.5,Ge.ates,.8,.85,-.5,.5)}}else if(D.t==="m"){let Et=w[D.id]||=(()=>{let E=new Ae(zo(D.id),p);return E.castShadow=!0,a.add(E),E})();ft&&U(m[D.tr]),U(Et),Et.rotation.y=J,xt=2.6}else if(D.t==="e"){let Et=Math.max(0,Gt-1),E=M("e"+D.id+Mv[D.id][Et],{ts:D.id==="c"?Js:v,boya:1,kb:D.id==="c"?.012:.006});if(!E)return 0;let A=D.set<0?wv:bv[D.set],X=D.id==="c",vt=X?0:.1+.04*Math.sin(k*1.6);S.kt=(S.kt||0)+H,X&&S.vur&&(S.vur=0,S.kl="sal",S.kt=0),X&&S.kl&&S.kt>E.sure(S.kl)&&(S.kl=null,S.kt=0),E.bas(),E.ekle(0,vt,0,X?J+.7:S.ty==null?J*2:J,1,X&&S.kl||"dur",S.kt,"dur",0,0,[A.r,A.g,A.b],0),E.son(),Ut.push(E.mesh),Wt=X?2.35:E.M.H.h||1.9,xt=X?2.7:1.9,Math.random()<H*(3+Gt*5)&&x.at(ui(1),.1,ui(.8),ui(.1),.55,ui(.1),.055,.015,1.9,Gt>3?Ge.ates:Ge.altin,.95,.9,0,.2),U(m[[0,0,2,1,1][Gt]||0])}else if(D.t==="l"){let Et=nt(D.tr);U(Et.G),S.px=(S.px||0)+((S.tx||0)-(S.px||0))*.15,Et.g.forEach((St,Bt)=>{let Yt=D.sh[Bt],[Dt,F,ot]=_v[Bt];St.visible=Yt>0;let Rt=Qe((k-(S.g0||=k))/4-(2-Bt)*.2,0,1),L=1-(1-Rt)**3;St.position.set(Dt+(1-L)*26*(Bt===1?1:-1),.12+.07*Math.sin(k*1.3+Bt*2),F+(1-L)*6),St.rotation.set(.018*Math.sin(k*1.1+Bt),ot*1+0,.035*Math.sin(k*.9+Bt*1.7))});let E=D.gece;d.material.uniforms.a.value.set("#bfe0f2").lerp(new Kt("#24365e"),E),d.material.uniforms.b.value.set("#7fb6d8").lerp(new Kt("#0d1730"),E),D.tr===0&&Math.random()<H*30&&x.at(ui(14),9,ui(14),.8,-2.4,.4,.13,.13,5,Ge.kar,.9,0,0,0);let A=V/Z,X=A>1?27:32;o.aspect=A,o.near=1,o.far=140,o.updateProjectionMatrix(),o.position.set(S.px+Math.sin(.32)*X,9.6,3.5+Math.cos(.32)*X),o.lookAt(S.px,1.9,-3.5),o.updateMatrixWorld();let vt=c.shadow.camera;return Object.assign(vt,{left:-24,right:24,top:24,bottom:-24,near:.1,far:160}),vt.updateProjectionMatrix(),c.position.copy(Xr).multiplyScalar(70),c.target.position.set(0,0,-6),h.position.set(30,20,-40),pn.uSD.value.copy(Xr).transformDirection(o.matrixWorldInverse),bn.uSD.value.copy(pn.uSD.value),r.WU.fg.value.set("#bfe0f2"),1}let R=V/Z,It=Math.tan(o.fov*Math.PI/360),rt=ft?D.t==="e"?.62:.34:.1,lt=Math.max((Wt+rt)/2/It*1.08,xt/2/It/R*1.02)+xt*.3;o.aspect=R,o.near=lt*.1,o.far=lt*4,o.updateProjectionMatrix();let gt=Wt*.5-(ft?D.t==="e"?.06:.1:.02)*Math.min(Wt,3);o.position.set(0,gt+Math.sin(kt)*lt,Math.cos(kt)*lt),o.lookAt(0,gt,0),o.updateMatrixWorld();let Jt=Math.max(xt,Wt)*.75,Vt=c.shadow.camera;return Object.assign(Vt,{left:-Jt,right:Jt,top:Jt,bottom:-Jt,near:.1,far:Jt*8}),Vt.updateProjectionMatrix(),c.position.copy(Xr).multiplyScalar(Jt*4),h.position.set(Jt*3,Jt*2,-Jt*4),pn.uSD.value.copy(Xr).transformDirection(o.matrixWorldInverse),bn.uSD.value.copy(pn.uSD.value),c.target.position.set(0,gt,0),1}let ct=0;return{coz:T,hazir:1,kare(D,S){let k=Math.min(.1,(S-ct)/1e3||.016),H=S/1e3;ct=S;let V=s.domElement,Z=s.getPixelRatio(),ft=me.night.value,Ft=me.snow.value,zt=0;Vn.uF.value.set(400,900);let Gt=document.getElementById("sh"),te=V.getBoundingClientRect(),Wt=Gt&&!Gt.hidden?Gt.getBoundingClientRect():null,xt=Wt?Math.max(0,Wt.left-te.left+8):0,J=Wt?Math.max(0,te.bottom-Wt.bottom+8):0,Mt=Wt?Wt.width-16:te.width,kt=Wt?Wt.height-16:te.height;for(let{c:R,o:It}of D){let rt=yt.get(R);rt||(rt={yaw:0,ph:Math.random()*6},yt.set(R,rt),Pt(R,rt));let lt=R.clientWidth,gt=R.clientHeight,Jt=!!R.dataset.big||It.t==="C"||It.t==="F"||It.t==="x"||It.t==="l";if(!lt||!gt||!Jt&&rt.cizildi&&S-rt.cizildi<90)continue;let Vt=Math.min(1,Mt/lt,kt/gt),Et=Math.floor(lt*Vt),E=Math.floor(gt*Vt);if(rt.ty==null?rt.yaw+=((Jt?.38:.2)*Math.sin(H*.55+rt.ph)-rt.yaw)*.04:rt.yaw+=(rt.ty-rt.yaw)*.35,rt.pit=(rt.pit||0)+((rt.tp||0)-(rt.pit||0))*.2,zt++||(me.night.value=0,me.snow.value=0,pn.uN.value=0,pn.uT.value=H,x.kare(k)),!ht(It,rt,H,Jt?k:Math.min(.15,(S-(rt.cizildi||S))/1e3),Et,E,Jt,R))continue;rt.cizildi=S,x.m.visible=Jt,s.setScissorTest(!0),s.setViewport(xt,J,Et,E),s.setScissor(xt,J,Et,E);let X=s.shadowMap.autoUpdate;s.shadowMap.needsUpdate=!0,s.render(a,o),s.shadowMap.autoUpdate=X;let vt=Math.min(Z,2),St=Math.round(lt*vt),Bt=Math.round(gt*vt);(R.width!==St||R.height!==Bt)&&(R.width=St,R.height=Bt);let Yt=R.getContext("2d");Yt.setTransform(1,0,0,1,0,0),Yt.globalAlpha=1,Yt.globalCompositeOperation="source-over",Yt.drawImage(V,xt*Z,V.height-(J+E)*Z,Et*Z,E*Z,0,0,St,Bt)}return Vn.uF.value.set(170,460),zt&&(Lt(),s.setScissorTest(!1),s.setViewport(0,0,V.clientWidth,V.clientHeight),me.night.value=ft,me.snow.value=Ft,pn.uN.value=ft),zt}};function Pt(D,S){let k=null,H=0,V=0,Z=0;D.addEventListener("pointerdown",Ft=>{if(S.vur=1,!(!D.dataset.big&&D.id!=="bsc"&&D.id!=="pcv")){k=Ft.clientX,H=Ft.clientY,V=S.yaw,Z=S.pit||0,S.ty=S.yaw,S.tp=Z;try{D.setPointerCapture(Ft.pointerId)}catch{}}}),D.addEventListener("pointermove",Ft=>{if(k!=null){if(D.id==="pcv"){S.tx=Qe((S.tx||0)-(Ft.clientX-k)*.045,-8,8),k=Ft.clientX;return}S.ty=V+(Ft.clientX-k)/90,S.tp=Qe(Z+(Ft.clientY-H)/300,-.12,.5)}});let ft=()=>{k=null,S.ph=0,setTimeout(()=>{k==null&&(S.yaw=Math.atan2(Math.sin(S.yaw),Math.cos(S.yaw)),S.ty=null,S.tp=0)},1600)};D.addEventListener("pointerup",ft),D.addEventListener("pointercancel",ft)}}var hs=window.E,cn=window.G,ln=window.VillageView,Rn=window.MapView,qr=window.Anim,br=window.MapGL,Vo={vi:ln.init,mi:Rn.init,gi:br.init},Ga=qr.gs==="d"||qr.q>1?0:1,nh=Object.assign(document.createElement("canvas"),{id:"g3",className:"sc"}),er=document.getElementById("app"),eh=n=>document.getElementById(n);er.insertBefore(nh,er.firstChild);var Ku=document.createElement("style");Ku.textContent='#g3{position:absolute;inset:0;width:100%;height:100%;touch-action:none;background:#8fb0bf}#cv,#cm,#cgl,#cmg{pointer-events:none!important}#cgl,#cmg,#lt{display:none!important}#yuk3{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#22313a;color:#ffe9b8;font:700 22px/1.3 Grenze,Georgia,serif;text-align:center;transition:opacity .6s}#yuk3.g{opacity:0;pointer-events:none}#yuk3 i{display:block;width:44px;height:44px;margin:0 auto 14px;border-radius:50%;border:4px solid #ffe9b833;border-top-color:#ffd257;animation:yk3 1s linear infinite}#bt .bf.bek3::after{content:"";position:absolute;inset:0;z-index:5;background:#22313a url(art/logo.webp) 50% 42%/62% no-repeat}canvas.an3{display:block;touch-action:pan-y}.kl3{margin:-4px -2px 10px;border-radius:10px;overflow:hidden;border:2px solid #6b4726;box-shadow:inset 0 0 0 1px #d9a94a,0 3px 8px #0006;background:#7fb6d8}.kl3 canvas{display:block;width:100%;height:min(62vw,290px)}.mkr.m3{display:grid;justify-items:center;gap:6px}.mkr.m3 canvas{width:190px;height:236px;border-radius:10px;box-shadow:inset 0 0 0 1px #d9a94a}#bt #g3{pointer-events:none}@keyframes yk3{to{transform:rotate(1turn)}}';document.head.append(Ku);var ih=!0;try{let n=document.createElement("canvas").getContext("webgl2");if(!n)ih=!1;else{let t=n.getExtension("WEBGL_lose_context");t&&t.loseContext()}}catch{ih=!1}var Qt=window.R3={K:null,D:null,hata:null,q:Ga,ek:[],canvas:nh,VER:Ki},Bp=ih?pp("",Ga):Promise.reject(new Error("webgl2 yok"));Bp.catch(n=>{Qt.hata=n,console.warn("3D a\xE7\u0131lamad\u0131",n)});if(ih){br.init=()=>{br.ok=!1};let n=document.createElement("div");n.id="yuk3",n.innerHTML="<div><i></i>"+(window.RR_D==="en"?"Building the world\u2026":"D\xFCnya kuruluyor\u2026")+"</div>";let t=()=>{n.classList.add("g"),setTimeout(()=>n.remove(),700)},e=S=>{let k=qr.dpr([2.5,1.5,2][qr.q]||2),H=S.clientWidth,V=S.clientHeight,Z=Math.round(H*k),ft=Math.round(V*k);(S.width!==Z||S.height!==ft)&&(S.width=Z,S.height=ft);let Ft=S.getContext("2d");return Ft.setTransform(k,0,0,k,0,0),Ft.clearRect(0,0,H,V),[H,V,Ft]},i=()=>cn.V[cn.cur],s=S=>{let k=i();return k&&hs.lv(k,S)||0},r=()=>window.Day.now().n,a=30,o=0,c=0,l=1;qr.pace=()=>{};let h=()=>{let S=performance.now(),k=S-c;if(c=S,!(k>300||k<5)&&(a+=(k-a)*.06,++o>70&&a>48&&l>.5)){l=l>.8?.75:.5,o=0,a=34;let H=Qt.K.re;H.setPixelRatio(Math.max(.75,H.getPixelRatio()*.75)),Qt.K.size(),l<=.5&&(H.shadowMap.enabled=!1)}},u=null,f=null,d=null,p=0,x=-1,m=-1,g={},y=0;Object.assign(ln,{burst:{},ub:{},bq:{},hs:{}}),Rn.gl={},Rn.bst={},ln.init=function(S,k){u=S,f=k,er.append(n);let H;ln.cam={get z(){return Qt.K?95/Qt.K.C.td:1},set z(V){Qt.K&&(Qt.K.C.td=95/V,Qt.K.lim())},x:0,y:0,min:()=>1,fix(){},glide(){}},Bp.then(()=>{Qt.K=xp(nh,{q:Ga,tr:i()?i().tr:0,lv:s,elle:1,tap:V=>{V&&(d=V,p=performance.now(),f(V))}}),m=cn.cur,x=i()?i().tr:0,Qt.K.C.d=150;for(let V of Qt.ek)V(Qt.K);requestAnimationFrame(()=>requestAnimationFrame(t))}).catch(V=>{Qt.hata=V,t(),console.error(V),M()})};let M=()=>{Ku.remove(),nh.remove(),ln.init=Vo.vi,Rn.init=Vo.mi,br.init=Vo.gi,ln.draw=Rn.draw=()=>{},Vo.vi(eh("cv"),f),Vo.mi(eh("cm"),I),br.init(eh("cmg"))};ln.focus=S=>{Qt.K&&Un[S]&&(Qt.K.focus(S,S==="main"?60:48),d=S,p=performance.now())},ln.reset=()=>{if(Qt.K){let S=Qt.K.C;S.tx=1,S.tz=7,S.td=95,Qt.K.lim()}};let _=S=>{let[k,H,V]=Un[S],Z=Qt.K.C;return[k+Math.sin(Z.a)*V*.82,.3,H+Math.cos(Z.a)*V*.82]};ln.screen=S=>{if(!Qt.K||!Qt.K.S[S])return[er.clientWidth/2,er.clientHeight/2];if(S==="wall")return Qt.K.scr(0,4,38);let[k,H]=Un[S];return Qt.K.scr(k,Math.min(Qt.K.S[S].top,8)*.4,H)};let b=(S,k,H,V,Z,ft,Ft,zt)=>{let Gt=12.5*zt;S.save(),S.translate(k,H),S.beginPath(),S.arc(0,0,Gt+1.8,0,7),S.fillStyle="#2a1a10",S.fill(),S.beginPath(),S.arc(0,0,Gt,0,7),S.fillStyle=Z?"#4b7a34":"#5b4028",S.fill(),S.lineWidth=1.6,S.strokeStyle=Z?"#d9ec9a":"#c9a066",S.stroke(),ft&&(S.beginPath(),S.arc(0,0,Gt+.4,-Math.PI/2,-Math.PI/2+6.283*Math.min(1,(Date.now()-ft.b)/(ft.e-ft.b))),S.strokeStyle="#ffd257",S.lineWidth=3,S.stroke()),S.fillStyle="#fff4d8",S.font=`700 ${13*zt}px "Roboto Condensed",sans-serif`,S.textAlign="center",S.textBaseline="middle",S.fillText(V||"+",0,.8),S.restore()},w=S=>{let k=Math.max(0,Math.ceil(S/1e3)),H=k/3600|0,V=k%3600/60|0;return k%=60,(H?H+":"+String(V).padStart(2,"0"):V)+":"+String(k).padStart(2,"0")},v=(S,k,H,V,Z,ft="#fff4d8")=>{S.font=`700 ${Z}px "Roboto Condensed",sans-serif`,S.textAlign="center",S.textBaseline="middle",S.lineJoin="round",S.lineWidth=Z*.3,S.strokeStyle="rgba(24,12,4,.85)",S.strokeText(k,H,V),S.fillStyle=ft,S.fillText(k,H,V)};ln.draw=function(S){let[k,H,V]=e(u),Z=Qt.K,ft=i();if(!Z||!ft)return;if(Qt.D&&Qt.acik==="map"&&Qt.D.goster(0),Qt.acik="koy",ln.done||(ln.done=1,ln.reset()),m!==cn.cur||x!==ft.tr){m=cn.cur,x=ft.tr;for(let R in g)Z.insa(R,0);g={},Z.yeni(ft.tr),Z.C.d=140}let Ft=r(),[zt,Gt]=hs.xy(cn.cur),te=br.bio(zt,Gt,cn.W.seed);Z.set({lv:s,night:Ft,snow:te[0]>.5?1:0});let Wt={},xt=Date.now();(ft.q||[]).forEach(R=>Wt[R.s]=Wt[R.s]||R);for(let R in Z.S){let It=!!(Wt[R]&&Wt[R].b<=xt);It!==!!g[R]&&(g[R]=It,Z.insa(R,It))}h(),Z.kare(performance.now());let J=S/1e3,Mt=performance.now();for(let R in ln.bq)ln.burst[R]=Mt,delete ln.bq[R];for(let R in ln.ub)Mt-ln.ub[R]<1500?ln.burst.barr=ln.ub[R]:delete ln.ub[R];let kt=Math.max(.86,Math.min(1.2,62/Z.C.d+.32));for(let R in ln.burst){let It=(Mt-ln.burst[R])/1900;if(It<0)continue;if(It>1||!Z.S[R]){delete ln.burst[R];continue}let rt=ln.screen(R),lt=900/Z.C.d*(Un[R]?Un[R][2]:6)*.22,gt=1-It;V.save(),V.globalCompositeOperation="lighter";let Jt=V.createRadialGradient(rt[0],rt[1],0,rt[0],rt[1],lt*2);Jt.addColorStop(0,`rgba(255,220,120,${.6*gt})`),Jt.addColorStop(1,"rgba(255,170,50,0)"),V.fillStyle=Jt,V.fillRect(rt[0]-lt*2,rt[1]-lt*2,lt*4,lt*4);for(let Vt=0;Vt<18;Vt++){let Et=Vt*2.4,E=Math.min(1,It*1.25),A=rt[0]+Math.cos(Et)*lt*(.4+E*1.2),X=rt[1]+Math.sin(Et)*lt*.5-Math.sin(E*2.6)*lt*(1+Vt%4*.25),vt=4.5*(1-E);V.fillStyle=`rgba(255,${210+Vt%3*18},130,${1-E})`,V.beginPath(),V.moveTo(A,X-vt*1.7),V.lineTo(A+vt*.6,X),V.lineTo(A,X+vt*1.7),V.lineTo(A-vt*.6,X),V.fill()}V.restore()}for(let R in Z.S){if(!Un[R]&&R!=="wall")continue;let It=R==="wall"?Z.scr(0,5.4,38):Z.scr(..._(R));if(It[2]>1||It[0]<-30||It[1]<40||It[0]>k+30||It[1]>H)continue;let rt=s(R),lt=ln.can&&ln.can[R],gt=Wt[R];b(V,It[0],It[1],rt,lt,gt&&gt.b<=xt?gt:null,J,kt),gt&&gt.b<=xt&&v(V,w(gt.e-xt),It[0],It[1]+21*kt,13.5*kt,"#ffe08a")}if(d&&Mt-p<420&&Z.S[d]){let R=ln.screen(d),It=(Mt-p)/420;V.strokeStyle=`rgba(255,236,160,${1-It})`,V.lineWidth=3,V.beginPath(),V.ellipse(R[0],R[1],26+It*26,14+It*15,0,0,7),V.stroke()}if(ln.hint&&Z.S[ln.hint]){let R=ln.hint,It=R==="wall"?Z.scr(0,8,38):Z.scr(Un[R][0],Math.min(Z.S[R].top,11)+1,Un[R][1]),rt=It[1]-8+Math.sin(J*5)*5;V.fillStyle="#ffd257",V.strokeStyle="#2a1a10",V.lineWidth=2,V.beginPath(),V.moveTo(It[0],rt+14),V.lineTo(It[0]-12,rt),V.lineTo(It[0]-5,rt),V.lineTo(It[0]-5,rt-14),V.lineTo(It[0]+5,rt-14),V.lineTo(It[0]+5,rt),V.lineTo(It[0]+12,rt),V.closePath(),V.fill(),V.stroke()}};let T=null,I=null,P=null,O=Math.sqrt(3)*40,B=48,z=132,W=S=>z/S;Rn.init=function(S,k){T=S,I=k,Rn.cam={get x(){return Qt.D?Qt.D.C.x/bi*O:0},get y(){return Qt.D?Qt.D.C.z/Qs*B:0},set x(H){Qt.D&&(Qt.D.C.tx=Qt.D.C.x=H/O*bi)},set y(H){Qt.D&&(Qt.D.C.tz=Qt.D.C.z=H/B*Qs)},get z(){return Qt.D?z/Qt.D.C.td:1.1},set z(H){Qt.D&&(Qt.D.C.td=z/H,Qt.D.lim())},min:()=>.126,max:5,fix(){},glide(){}}};let j=()=>{Qt.dp||!Qt.K||(Qt.dp=1,er.append(n),n.classList.remove("g"),setTimeout(()=>Tp(Qt.K,{E:hs,G:cn,q:Ga,v:Ki,bio:br.bio,gun:r,sec:S=>{Rn.sel=S,I(S)},isaret:()=>{Rn.sel=null}}).then(S=>{Qt.D=S;let k=P||[cn.cur,1.25];S.git(k[0],W(k[1]||1.25));for(let H=0;H<30&&S.hazirla(6);H++);P=null,t()}).catch(S=>{console.error(S),Qt.hata=S,Qt.dp=0,t()}),30))};Rn.go=(S,k)=>{Rn.done=1,Qt.D?Qt.D.git(S,k?W(k):0):P=[S,k||1.25],Rn.sel=S},Rn.glide=(S,k)=>{if(!Qt.D){P=[S,1.2];return}let[H,V]=hs.xy(S),[Z,ft]=hs.xy(k),Ft=Nn(H,V),zt=Fn(V),Gt=Nn(Z,ft)-Ft,te=Fn(ft)-zt,Wt=Math.hypot(Gt,te)||1,xt=Math.min(.5,14/Wt);Qt.D.suz(Ft+Gt*xt,zt+te*xt)},Rn.screen=S=>{if(!Qt.D)return[er.clientWidth/2,er.clientHeight/2];let[k,H]=hs.xy(S);return Qt.D.scr(Nn(k,H),1.5,Fn(H))},Rn.center=()=>Qt.D?Qt.D.merkez():[0,0],Rn.pick=(S,k)=>Qt.D?Qt.D.altigen(S/O*bi,k/B*Qs):[0,0];let pt={me:"#4fd0e0",ally:"#5fd36a",foe:"#ef4b3c",npc:"#b98a55"},N=hs.RAD,it=null;Rn.mini=S=>{let k=2*N+1,H=4,V=cn.W.seed;S.width!==k*H&&(S.width=S.height=k*H);let Z=S.getContext("2d");if(!it){it=document.createElement("canvas"),it.width=it.height=k*H;let zt=it.getContext("2d");zt.fillStyle="#2f8fae",zt.fillRect(0,0,k*H,k*H);for(let Gt=N;Gt>=-N;Gt--)for(let te=-N;te<=N;te++){let Wt=hs.tile(te,Gt,V).k,xt=br.kind(te,Gt,V),J=(te+N+.5*(Gt&1))*H,Mt=(N-Gt)*H;zt.fillStyle=Wt==="lake"?"#2f8fae":Wt==="mount"?{s:"#b8c4d2",d:"#a96f45",a:"#8d8372",g:"#87867c"}[xt]:Wt==="wood"?{s:"#7fa093",d:"#9d9a4d",a:"#c46f2a",g:"#3f7a30"}[xt]:{s:"#eaf1f8",d:"#ecca86",a:"#dca94c",g:"#86b04a"}[xt],zt.fillRect(J,Mt,H+.5,H+.5),(Wt==="npc"||Wt==="oasis")&&(zt.fillStyle=Wt==="npc"?"#7a2a1a":"#fff3a6",zt.fillRect(J+1,Mt+1,2,2))}}Z.drawImage(it,0,0);let ft=(zt,Gt,te,Wt)=>{for(let[xt,J]of[[te+1.5,"#1c120b"],[te,Wt]])Z.beginPath(),Z.arc(zt,Gt,xt,0,7),Z.fillStyle=J,Z.fill()};for(let zt in cn.V){let Gt=cn.V[zt];if(Gt.o==="npc"||Gt.kind!=="v")continue;let[te,Wt]=hs.xy(zt);ft((te+N+.5)*H,(N-Wt+.5)*H,4,pt[cn.rel(Gt.o)])}let Ft=cn.boss&&cn.boss();if(Ft&&!Ft.dead){let[zt,Gt]=hs.xy(Ft.k);ft((zt+N+.5)*H,(N-Gt+.5)*H,4,"#ff9b3d")}if(Qt.D){let zt=Qt.D.C,Gt=H/bi,te=H/Qs,Wt=zt.x*Gt+(N+.5)*H,xt=zt.z*te+(N+.5)*H,J=zt.d*.56*T.clientWidth/T.clientHeight*Gt,Mt=zt.d*.62*te;Z.save(),Z.translate(Wt,xt),Z.rotate(-zt.a);for(let[kt,R]of[[4,"rgba(0,0,0,.6)"],[2,"#fff"]])Z.strokeStyle=R,Z.lineWidth=kt,Z.beginPath(),Z.moveTo(-J*1.3,-Mt),Z.lineTo(J*1.3,-Mt),Z.lineTo(J*.85,Mt*.75),Z.lineTo(-J*.85,Mt*.75),Z.closePath(),Z.stroke();Z.restore()}};let nt={me:["#1d7d95","#0f4d60","#e2fbff"],ally:["#3b8a3f","#1f5527","#e9ffe4"],foe:["#a83224","#661810","#ffeae2"],npc:["#7a5a38","#4a3320","#fff0d2"],war:["#d81f12","#5c0505","#ffe58a"],boss:["#8a2a10","#3a0d06","#ffdf9a"]},yt=(S,k,H,V,Z,ft)=>{let[Ft,zt,Gt]=nt[Z];S.font=`700 ${ft}px "Roboto Condensed",sans-serif`,S.textAlign="center",S.textBaseline="middle";let te=S.measureText(k).width+ft*1.3,Wt=ft*1.55,xt=ft*.5;S.beginPath(),S.moveTo(H-te/2-xt,V-Wt/2),S.lineTo(H+te/2+xt,V-Wt/2),S.lineTo(H+te/2,V),S.lineTo(H+te/2+xt,V+Wt/2),S.lineTo(H-te/2-xt,V+Wt/2),S.lineTo(H-te/2,V),S.closePath();let J=S.createLinearGradient(0,V-Wt/2,0,V+Wt/2);return J.addColorStop(0,Ft),J.addColorStop(1,zt),S.lineJoin="round",S.lineWidth=ft*.34,S.strokeStyle="rgba(20,10,4,.55)",S.stroke(),S.fillStyle=J,S.fill(),S.lineWidth=ft*.1,S.strokeStyle="#e8c27a",S.stroke(),S.fillStyle=Gt,S.fillText(k,H,V+ft*.06),te},Ut=(S,k,H,V,Z)=>{let ft=k<4?["#7fb53c","#3f6f1c"]:k<7?["#e6a52e","#96600f"]:["#d8432f","#7c160d"];S.beginPath(),S.moveTo(H-Z,V-Z*.95),S.quadraticCurveTo(H,V-Z*1.35,H+Z,V-Z*.95),S.lineTo(H+Z,V+Z*.15),S.quadraticCurveTo(H+Z*.8,V+Z*.95,H,V+Z*1.35),S.quadraticCurveTo(H-Z*.8,V+Z*.95,H-Z,V+Z*.15),S.closePath(),S.lineWidth=Z*.5,S.strokeStyle="rgba(20,10,4,.6)",S.stroke();let Ft=S.createLinearGradient(0,V-Z,0,V+Z);Ft.addColorStop(0,ft[0]),Ft.addColorStop(1,ft[1]),S.fillStyle=Ft,S.fill(),S.lineWidth=Z*.2,S.strokeStyle="#ffe3a6",S.stroke(),S.fillStyle="#fff",S.font=`700 ${Z*1.45}px "Roboto Condensed",sans-serif`,S.textAlign="center",S.textBaseline="middle",S.fillText(k,H,V+Z*.08)};Rn.draw=function(S){let[k,H,V]=e(T);if(!Qt.K)return;if(!Qt.D)return j();let Z=Qt.D;Qt.acik!=="map"&&(Z.goster(1),Qt.acik="map"),Rn.done||(Rn.done=1,cn.cur&&Rn.go(cn.cur,1.25),Rn.sel=null),Z.secim(Rn.sel||null),h(),Qt.K.kare(performance.now());let ft=Z.C.d,Ft=Math.max(.72,Math.min(1.15,78/ft+.1)),zt=[],Gt=Math.max(.62,Ft),te=(Mt,kt,R,It)=>{Mt.beginPath(),Mt.moveTo(kt[0],kt[1]-6*It),Mt.lineTo(kt[0]+5*It,kt[1]),Mt.lineTo(kt[0],kt[1]+6*It),Mt.lineTo(kt[0]-5*It,kt[1]),Mt.closePath(),Mt.lineWidth=3*It,Mt.strokeStyle="rgba(20,10,4,.7)",Mt.stroke(),Mt.fillStyle=R,Mt.fill(),Mt.lineWidth=1.2,Mt.strokeStyle="#ffe3a6",Mt.stroke()};for(let[Mt,kt]of Z.TUM){let R=kt.id[0],It=cn.V[Mt];if(ft>260&&kt.npc||ft>460&&(R==="h"||R==="f"))continue;let rt=Z.scr(kt.X,kt.Y,kt.Z+6.6);if(rt[2]>1||rt[0]<-80||rt[0]>k+80||rt[1]<30||rt[1]>H+20)continue;let lt=cn.V[Mt];if(lt&&lt.kind==="v"){let gt=cn.rel(lt.o),Jt=gt==="foe"&&cn.warFoe&&cn.warFoe(lt.o);if(ft>430&&Mt!==cn.cur&&Mt!==Rn.sel){zt.push([rt[1]+(gt==="me"?5e3:0),()=>te(V,Z.scr(kt.X,kt.Y+3,kt.Z),Jt?"#ff2d1a":{me:"#35c5e0",ally:"#55d062",foe:"#e5533f",npc:"#b98a55"}[gt],gt==="me"?1.25:.95)]);continue}zt.push([rt[1],()=>yt(V,lt.n,rt[0],rt[1],gt==="foe"&&cn.warFoe&&cn.warFoe(lt.o)?"war":gt,13*Ft)])}else kt.id[0]==="h"||kt.id[0]==="f"?lt&&lt.o&&lt.o!=="npc"&&zt.push([rt[1],()=>{let gt=cn.rel(lt.o);V.fillStyle={me:"#1f7f9a",ally:"#2f8a3d",foe:"#b3271c",npc:"#6a4a2c"}[gt],V.strokeStyle="#ffe3a6",V.lineWidth=1.5,V.beginPath(),V.moveTo(rt[0],rt[1]-22*Ft),V.lineTo(rt[0]+17*Ft,rt[1]-16*Ft),V.lineTo(rt[0],rt[1]-10*Ft),V.closePath(),V.fill(),V.stroke(),V.beginPath(),V.moveTo(rt[0],rt[1]-24*Ft),V.lineTo(rt[0],rt[1]),V.strokeStyle="#3a2616",V.lineWidth=2.4,V.stroke()}]):kt.npc&&zt.push([rt[1],()=>Ut(V,kt.npc,rt[0],rt[1],9*Gt*Math.min(1,190/ft))])}let Wt=cn.boss&&cn.boss(),xt=Z.bosss();if(Wt&&xt&&!Wt.dead){let Mt=Z.scr(xt.x,xt.y+9.4,xt.z);Mt[2]<1&&zt.push([1e4,()=>{let kt=84*Ft,R=window.E.boss.N[Wt.ty].n;yt(V,R,Mt[0],Mt[1],"boss",14*Ft),V.fillStyle="#1c0f08d9",V.fillRect(Mt[0]-kt/2-2,Mt[1]+13*Ft,kt+4,8*Ft),V.fillStyle="#d8432f",V.fillRect(Mt[0]-kt/2,Mt[1]+14.5*Ft,kt*Math.max(0,Wt.hp/Wt.mx),5*Ft)}])}let J=Date.now();for(let Mt of Z.MV.values()){if(Mt.px==null)continue;let kt=Z.scr(Mt.px,Z.zem(Mt.px,Mt.pz)+3.6,Mt.pz);if(kt[2]>1||kt[0]<-20||kt[0]>k+20||kt[1]<40||kt[1]>H)continue;let R=Mt.m,It=!Mt.me&&cn.rel(R.o)!=="ally";zt.push([2e4,()=>v(V,(It?"\u2694 ":"")+w(R.arr-J),kt[0],kt[1],13*Ft,It?"#ff9a86":R.k==="ret"?"#ffe59a":R.k==="trd"?"#c6f0a6":"#ffffff")])}zt.sort((Mt,kt)=>Mt[0]-kt[0]).forEach(Mt=>Mt[1]())};let st=null,Lt=()=>st||=Np(Qt.K,{E:hs,q:Ga,v:Ki}).then(S=>{Qt.SV=S}).catch(S=>{console.error(S),Qt.hata=S});Qt.savasAc=async(S,k,H)=>!Qt.K||(await Lt(),!Qt.SV)?!1:(await Promise.race([Qt.SV.yukle(S),new Promise(V=>setTimeout(V,6e3))]),!0),Qt.savasGir=(S,k)=>{Qt.D&&Qt.acik==="map"&&Qt.D.goster(0),Qt.acik="savas",Qt.SV.ac(S,k)},Qt.savasCik=()=>{Qt.SV&&Qt.SV.kapa(er),Qt.acik=null};{let S=H=>{let V=H.bind;return H.bind=Z=>{V(Z);let ft=Z.S,Ft=ft.klan.html,zt=ft.cl.html,Gt=(Wt,xt)=>typeof Wt=="string"&&xt&&cn.A[xt]?Wt.replace('<div class="bnr"',`<div class="kl3"><canvas class="an3" data-an="klan" data-kl="${xt.replace(/[^\w-]/g,"")}" data-big="1" aria-hidden="true"></canvas></div><div class="bnr"`):Wt,te=Wt=>typeof Wt=="string"?Wt.replace(/<div class="mkr"([^>]*)>(<img[^>]*>)/,(xt,J,Mt)=>{let kt=(J.match(/--c1:(#\w+)/)||[])[1],R=(J.match(/--c2:(#\w+)/)||[])[1],It=(Mt.match(/kl(\d+)\.webp/)||[])[1],rt=["#8e2a20","#1f4e79","#2f6b34","#5a3478","#a8741f","#2b2b30","#1d7d78","#d9cba4"];return`<div class="mkr m3"${J}><canvas class="an3" data-an="sancak" data-em="0.${Math.max(0,rt.indexOf(kt))}.${Math.max(0,rt.indexOf(R))}.0.${100+ +It}" data-big="1" aria-hidden="true"></canvas>`}):Wt;ft.klan.html=(Wt,xt)=>te(Gt(Ft(Wt,xt),cn.myAlly())),ft.cl.html=(Wt,xt)=>Gt(zt(Wt,xt),Wt)},H},k=window.ClanUI;k?S(k):Object.defineProperty(window,"ClanUI",{configurable:!0,enumerable:!0,get:()=>k,set(H){k=S(H),Object.defineProperty(window,"ClanUI",{value:H,writable:!0,configurable:!0,enumerable:!0})}})}let U=qr.dom,ht=null;qr.dom=S=>{let k=[],H=document.querySelectorAll("canvas.an, canvas.an3, #bsc, #pcv");if(Qt.K&&H.length&&!ht&&(ht=zp(Qt.K,{q:Ga,v:Ki}).then(V=>{Qt.VT=V}).catch(V=>{console.error(V),Qt.hata=V})),Qt.VT){let V=innerHeight;for(let Z of H){let ft=Z.id==="pcv"?Pt(Z):Z.id==="bsc"?{t:"x",ty:+Z.dataset.ty,olu:Z.dataset.dead==="1"}:Qt.VT.coz(Z.dataset.an||"",Z);if(!ft)continue;Z.classList.contains("an")&&Z.classList.replace("an","an3");let Ft=Z.getBoundingClientRect();!Ft.width||Ft.bottom<0||Ft.top>V||k.push({c:Z,o:ft})}if(k.length){let Z=k.filter(Ft=>Ft.c.dataset.big||Ft.o.t==="x"||Ft.o.t==="l"),ft=k.filter(Ft=>!Z.includes(Ft));ct=(ct+1)%Math.max(1,ft.length),Qt.VT.kare([...Z,...ft.slice(ct,ct+2)],performance.now())}}U(S)};let ct=0,Pt=S=>{let k=i();if(!k)return null;let H=k.sh||[0,0,0];return{t:"l",tr:k.tr,sh:H,gece:r()}},D=()=>{if(window.BossUI&&!BossUI._3){let S=BossUI.frame;BossUI._3=1,BossUI.frame=k=>{Qt.VT||S(k)}}if(window.Sea&&!Sea._3){let S=Sea.frame;Sea._3=1,Sea.frame=k=>{let H=eh("pcv");H&&Qt.VT&&(H.id="_pcv"),S(k),H&&(H.id="pcv")}}};setTimeout(D,0),addEventListener("load",D)}return qp(Sv);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
