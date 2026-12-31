var Koy3D=(()=>{var Hc=Object.defineProperty;var Jf=Object.getOwnPropertyDescriptor;var $f=Object.getOwnPropertyNames;var Qf=Object.prototype.hasOwnProperty;var td=(n,t)=>{for(var e in t)Hc(n,e,{get:t[e],enumerable:!0})},ed=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of $f(t))!Qf.call(n,s)&&s!==e&&Hc(n,s,{get:()=>t[s],enumerable:!(i=Jf(t,s))||i.enumerable});return n};var nd=n=>ed(Hc({},"__esModule",{value:!0}),n);var xx={};td(xx,{SLOT:()=>Jn,Ses:()=>on,VER:()=>Gi,harita:()=>jf,mount:()=>qf,yukle:()=>Hf});var nu=0,bl=1,iu=2;var bs=1,su=2,ar=3,ns=0,An=1,ke=2,Ss=0,is=1,Wr=2,Sl=3,wl=4,ss=5;var Bn=100,ru=101,au=102,ou=103,cu=104,rs=200,vi=201,lu=202,hu=203,Tl=204,Xr=205,uu=206,fu=207,du=208,pu=209,mu=210,gu=211,xu=212,_u=213,vu=214,ja=0,Ja=1,$a=2,Js=3,Qa=4,to=5,eo=6,no=7,Eo=0,yu=1,Mu=2,yi=0,Al=1,El=2,Cl=3,Rl=4,Il=5,Pl=6,qr=7;var Ll=300,Fi=301,as=302,Yr=303,Zr=304,mi=1e3,di=1001,io=1002,Oe=1003,Co=1004;var Dl=1005;var Ve=1006,bu=1007;var dn=1008;var Pn=1009,Ul=1010,Nl=1011,or=1012,Ro=1013,oi=1014,zn=1015,Gn=1016,Io=1017,Po=1018,ws=1020,Fl=35902,kl=35899,Ol=1021,Bl=1022,rn=1023,gi=1026,Mi=1027,Lo=1028,Do=1029,os=1030,Uo=1031;var No=1033,Kr=33776,jr=33777,Jr=33778,$r=33779,Fo=35840,ko=35841,Oo=35842,Bo=35843,zo=36196,Go=37492,Vo=37496,Ho=37488,Wo=37489,Qr=37490,Xo=37491,qo=37808,Yo=37809,Zo=37810,Ko=37811,jo=37812,Jo=37813,$o=37814,Qo=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,cc=36495,lc=36283,hc=36284,ta=36285,uc=36286;var Cr=2300,so=2301,Za=2302,pl=2303,ml=2400,gl=2401,xl=2402;var Su=3200,ea=3201;var fc=0,wu=1,Vn="",en="srgb",Rr="srgb-linear",Ir="linear",we="srgb";var Ka=7680;var Tu=519,Au=512,Eu=513,Cu=514,zl=515,Ru=516,Iu=517,Gl=518,Vl=519,Pu=35044,na=35048;var Hl="300 es",Zn=2e3,$s=2001;function id(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sd.Float16Array=Float16Array);function rd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lu(){let n=Pr("canvas");return n.style.display="block",n}var Ch={},Qs=null;function Wl(...n){let t="THREE."+n.shift();Qs?Qs("log",t,...n):console.log(t,...n)}function Du(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=Du(n);let t="THREE."+n.shift();if(Qs)Qs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function jt(...n){n=Du(n);let t="THREE."+n.shift();if(Qs)Qs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function pi(...n){let t=n.join(" ");t in Ch||(Ch[t]=!0,te(...n))}function Uu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nu={[ja]:ja,[$a]:eo,[Qa]:Qa,[Js]:to,[Ja]:Ja,[eo]:$a,[no]:no,[to]:Js},xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wc=Math.PI/180,ro=180/Math.PI;function ia(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function ad(n,t){return(n%t+t)%t}function Xc(n,t,e){return(1-e)*n+e*t}function dc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function cd(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ie=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||c!==f||l!==d||u!==g){let p=c*f+l*d+u*g+h*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),b=Math.sin(M);m=Math.sin(m*M)/b,o=Math.sin(o*M)/b,c=c*m+f*o,l=l*m+d*o,u=u*m+g*o,h=h*m+x*o}else{c=c*m+f*o,l=l*m+d*o,u=u*m+g*o,h=h*m+x*o;let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-o*d,t[e+2]=l*g+u*d+o*f-c*h,t[e+3]=u*g-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qc.copy(this).projectOnVector(t),this.sub(qc)}reflect(t){return this.sub(qc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qc=new j,Rh=new Fe,Jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],M=s[1],b=s[4],S=s[7],E=s[2],w=s[5],y=s[8];return r[0]=a*x+o*M+c*E,r[3]=a*p+o*b+c*w,r[6]=a*m+o*S+c*y,r[1]=l*x+u*M+h*E,r[4]=l*p+u*b+h*w,r[7]=l*m+u*S+h*y,r[2]=f*x+d*M+g*E,r[5]=f*p+d*b+g*w,r[8]=f*m+d*S+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yc=new Jt,Ih=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ld(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:t,whitePoint:i,transfer:Ir,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var he=ld();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fs===void 0&&(Fs=Pr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Pr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Di(e[i]/255)*255):e[i]=Di(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hd=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ia(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Zc(s[a].image)):r.push(Zc(s[a]))}else r=Zc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var ud=0,Kc=new j,un=class n extends xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=Ve,a=dn,o=rn,c=Pn,l=n.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ia(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ll;un.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,S=(d+1)/2,E=(m+1)/2,w=(u+f)/4,y=(h+x)/4,T=(g+p)/4;return b>S&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=y/i):S>E?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=w/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=T/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends xi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends oo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ri=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,p)}set(t,e,i,s,r,a,o,c,l,u,h,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),a=1/ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=a*c,d=a*l,g=o*c,x=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=a*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,dd)}lookAt(t,e,i){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(i,Dn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(i,Dn)),Xi.normalize(),ba.crossVectors(Dn,Xi),s[0]=Xi.x,s[4]=ba.x,s[8]=Dn.x,s[1]=Xi.y,s[5]=ba.y,s[9]=Dn.y,s[2]=Xi.z,s[6]=ba.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],M=i[3],b=i[7],S=i[11],E=i[15],w=s[0],y=s[4],T=s[8],N=s[12],D=s[1],B=s[5],H=s[9],z=s[13],W=s[2],G=s[6],at=s[10],k=s[14],nt=s[3],Q=s[7],ot=s[11],xt=s[15];return r[0]=a*w+o*D+c*W+l*nt,r[4]=a*y+o*B+c*G+l*Q,r[8]=a*T+o*H+c*at+l*ot,r[12]=a*N+o*z+c*k+l*xt,r[1]=u*w+h*D+f*W+d*nt,r[5]=u*y+h*B+f*G+d*Q,r[9]=u*T+h*H+f*at+d*ot,r[13]=u*N+h*z+f*k+d*xt,r[2]=g*w+x*D+p*W+m*nt,r[6]=g*y+x*B+p*G+m*Q,r[10]=g*T+x*H+p*at+m*ot,r[14]=g*N+x*z+p*k+m*xt,r[3]=M*w+b*D+S*W+E*nt,r[7]=M*y+b*B+S*G+E*Q,r[11]=M*T+b*H+S*at+E*ot,r[15]=M*N+b*z+S*k+E*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],M=c*d-l*f,b=o*d-l*h,S=o*f-c*h,E=a*d-l*u,w=a*f-c*u,y=a*h-o*u;return e*(x*M-p*b+m*S)-i*(g*M-p*E+m*w)+s*(g*b-x*E+m*y)-r*(g*S-x*w+p*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return e*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],M=e*o-i*a,b=e*c-s*a,S=e*l-r*a,E=i*c-s*o,w=i*l-r*o,y=s*l-r*c,T=u*x-h*g,N=u*p-f*g,D=u*m-d*g,B=h*p-f*x,H=h*m-d*x,z=f*m-d*p,W=M*z-b*H+S*B+E*D-w*N+y*T;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/W;return t[0]=(o*z-c*H+l*B)*G,t[1]=(s*H-i*z-r*B)*G,t[2]=(x*y-p*w+m*E)*G,t[3]=(f*w-h*y-d*E)*G,t[4]=(c*D-a*z-l*N)*G,t[5]=(e*z-s*D+r*N)*G,t[6]=(p*S-g*y-m*b)*G,t[7]=(u*y-f*S+d*b)*G,t[8]=(a*H-o*D+l*T)*G,t[9]=(i*D-e*H-r*T)*G,t[10]=(g*w-x*S+m*M)*G,t[11]=(h*S-u*w-d*M)*G,t[12]=(o*N-a*B-c*T)*G,t[13]=(e*B-i*N+s*T)*G,t[14]=(x*b-g*E-p*M)*G,t[15]=(u*E-h*b+f*M)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,g=r*h,x=a*u,p=a*h,m=o*h,M=c*l,b=c*u,S=c*h,E=i.x,w=i.y,y=i.z;return s[0]=(1-(x+m))*E,s[1]=(d+S)*E,s[2]=(g-b)*E,s[3]=0,s[4]=(d-S)*w,s[5]=(1-(f+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(g+b)*y,s[9]=(p-M)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let l=1/a,u=1/o,h=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,e.setFromRotationMatrix(Qn),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,s,r,a,o=Zn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(a-r),x=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===$s)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Zn,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(a-r),x=a/(a-r);else if(o===Zn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===$s)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ks=new j,Qn=new re,fd=new j(0,0,0),dd=new j(1,1,1),Xi=new j,ba=new j,Dn=new j,Lh=new re,Dh=new Fe,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pd=0,Uh=new j,Os=new Fe,Ci=new re,Sa=new j,br=new j,md=new j,gd=new Fe,Nh=new j(1,0,0),Fh=new j(0,1,0),kh=new j(0,0,1),Oh={type:"added"},xd={type:"removed"},Bs={type:"childadded",child:null},jc={type:"childremoved",child:null},Jc=!0,$c=!0,Rn=class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new j,e=new Fn,i=new Fe,s=new j(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(br,Sa,this.up):Ci.lookAt(Sa,br,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Ci),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=t}};Rn.DEFAULT_UP=new j(0,1,0);var si=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_d={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_d)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Qc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=he.workingColorSpace){if(t=ad(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Qc(a,r,t+1/3),this.g=Qc(a,r,t),this.b=Qc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return he.workingToColorSpace(yn.copy(this),t),Math.round(ue(yn.r*255,0,255))*65536+Math.round(ue(yn.g*255,0,255))*256+Math.round(ue(yn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=en){he.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(fs),ti.s===0&&(ti.h=fs.h),fs.s===0&&(fs.h=ti.h);let i=Xc(ti.h,fs.h,e),s=Xc(ti.s,fs.s,e),r=Xc(ti.l,fs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ct;Ct.NAMES=Fu;var xs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ct(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_s=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new j,Ri=new j,tl=new j,Ii=new j,zs=new j,Gs=new j,Bh=new j,el=new j,nl=new j,il=new j,sl=new Te,rl=new Te,al=new Te,Dr=class n{constructor(t=new j,e=new j,i=new j){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Ri.subVectors(i,e),tl.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Ri),c=ei.dot(tl),l=Ri.dot(Ri),u=Ri.dot(tl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-o*u)*f,g=(a*u-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return sl.setScalar(0),rl.setScalar(0),al.setScalar(0),sl.fromBufferAttribute(t,e),rl.fromBufferAttribute(t,i),al.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sl,r.x),a.addScaledVector(rl,r.y),a.addScaledVector(al,r.z),a}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Ri.subVectors(t,e),ei.cross(Ri).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ei.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;zs.subVectors(s,i),Gs.subVectors(r,i),el.subVectors(t,i);let c=zs.dot(el),l=Gs.dot(el);if(c<=0&&l<=0)return e.copy(i);nl.subVectors(t,s);let u=zs.dot(nl),h=Gs.dot(nl);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector(zs,a);il.subVectors(t,r);let d=zs.dot(il),g=Gs.dot(il);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Gs,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Bh.subVectors(r,s),o=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Bh,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(zs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wa.copy(i.boundingBox)),wa.applyMatrix4(t.matrixWorld),this.union(wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),Ta.subVectors(this.max,Sr),Vs.subVectors(t.a,Sr),Hs.subVectors(t.b,Sr),Ws.subVectors(t.c,Sr),!ol(vd,Vs,Hs,Ws,Ta)))return!1;qi.subVectors(Hs,Vs),Yi.subVectors(Ws,Hs),ds.subVectors(Vs,Ws);let e=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ds.z,ds.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ds.z,0,-ds.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ds.y,ds.x,0];return ol(e,Vs,Hs,Ws,Ta)?(Aa.crossVectors(qi,Yi),e=[Aa.x,Aa.y,Aa.z],ol(e,Vs,Hs,Ws,Ta)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new j,new j,new j,new j,new j,new j,new j,new j],ni=new j,wa=new _i,Vs=new j,Hs=new j,Ws=new j,qi=new j,Yi=new j,ds=new j,Sr=new j,Ta=new j,Aa=new j,ps=new j,vd=[1,0,0,0,1,0,0,0,1];function ol(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=t.dot(ps),l=e.dot(ps),u=i.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Xe=new j,Ea=new ie,yd=0,Ie=class extends xi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ea.fromBufferAttribute(this,e),Ea.applyMatrix3(t),this.setXY(e,Ea.x,Ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Ur=class extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nr=class extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}},Md=new _i,wr=new j,cl=new j,Ki=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Md.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(cl)),this.expandByPoint(wr.copy(t.center).sub(cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bd=0,Yn=new re,ll=new Rn,Xs=new j,Un=new _i,Tr=new _i,ui=new j,Ca=new j,Ra=new j,Mn=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(id(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return ll.lookAt(t),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,Un.min),Ra.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Ca),this.boundingBox.expandByPoint(Ra)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(Un.min,Tr.min),Ra.addVectors(Un.max,Tr.max),Un.expandByPoint(Ca),Un.expandByPoint(Ra)):(Un.expandByPoint(Tr.min),Un.expandByPoint(Tr.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ui.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(t,l),ui.add(Xs)),s=Math.max(s,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ie(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new j,c[N]=new j;let u=new j,h=new j,f=new j,d=new ie,g=new ie,x=new ie,p=new j,m=new j;function M(N,D,B){l[N]=l[D]=l[B]=1,u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,B),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,D),x.fromBufferAttribute(r,B),h.sub(u),f.sub(u),g.sub(d),x.sub(d);let H=1/(g.x*x.y-x.x*g.y);isFinite(H)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(H),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(H),o[N].add(p),o[D].add(p),o[B].add(p),c[N].add(m),c[D].add(m),c[B].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let N=0,D=b.length;N<D;++N){let B=b[N],H=B.start,z=B.count;for(let W=H,G=Math.min(t.count,H+z);W<G;W+=3)M(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let S=new j,E=new j,w=new j,y=new j;function T(N){w.fromBufferAttribute(s,N),y.copy(w);let D=o[N];S.copy(D),S.sub(w.multiplyScalar(w.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),E.crossVectors(y,D);let H=E.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,H)}for(let N=0,D=i.count;N<D;++N)l[N]&&T(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,u=new j,h=new j;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let m=0;m<u;m++)f[g++]=l[d++]}return new Ie(f,u,h)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new j,Sd=new j,wd=new Jt,ii=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hl.subVectors(i,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wd.getNormalMatrix(t),s=this.coplanarPoint(hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Td=0,ji=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=is,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tl,this.blendDst=Xr,this.blendEquation=Bn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ii().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new j,ul=new j,Ia=new j,Pa=new j,lo=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ul.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),Pa.copy(this.origin).sub(ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=Pa.dot(this.direction),c=-Pa.dot(Ia),l=Pa.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*c-o,f=a*o-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ul).addScaledVector(Ia,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let i=Li.dot(this.direction),s=Li.dot(Li)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,M=i.y-a.y,b=i.z-a.z,S=Math.abs(c),E=Math.abs(l),w=Math.abs(u),y,T,N,D,B,H,z,W,G,at,k,nt;if(S>=E&&S>=w?(N=c,H=h,G=g,nt=m,c>=0?(y=l,T=u,D=f,B=d,z=x,W=p,at=M,k=b):(y=u,T=l,D=d,B=f,z=p,W=x,at=b,k=M)):E>=w?(N=l,H=f,G=x,nt=M,l>=0?(y=u,T=c,D=d,B=h,z=p,W=g,at=b,k=m):(y=c,T=u,D=h,B=d,z=g,W=p,at=m,k=b)):(N=u,H=d,G=p,nt=b,u>=0?(y=c,T=l,D=h,B=f,z=g,W=x,at=m,k=M):(y=l,T=c,D=f,B=h,z=x,W=g,at=M,k=m)),N===0)return null;let Q=y/N,ot=T/N,xt=1/N,St=D-Q*H,kt=B-ot*H,q=z-Q*G,_t=W-ot*G,Rt=at-Q*nt,zt=k-ot*nt,bt=Rt*_t-zt*q,Wt=St*zt-kt*Rt,oe=q*kt-_t*St;if(s){if(bt<0||Wt<0||oe<0)return null}else if((bt<0||Wt<0||oe<0)&&(bt>0||Wt>0||oe>0))return null;let Vt=bt+Wt+oe;if(Vt===0)return null;let $t=xt*(bt*H+Wt*G+oe*nt);return(Vt>0?$t<0:$t>0)?null:this.at($t/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ho=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zh=new re,ms=new lo,La=new Ki,Gh=new j,Da=new j,Ua=new j,Na=new j,Vh=new j,Hh=new j,Wh=new j,Fa=new ie,ka=new ie,Oa=new ie,fl=new Te,Ba=new Te,Xh=new j,za=new j,Se=class extends Rn{constructor(t=new Mn,e=new ho){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Ba.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(fl.fromBufferAttribute(a[l],e),o?Ba.addScaledVector(fl,h):Ba.addScaledVector(fl.sub(i),h))}i.add(Ba)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(La.containsPoint(ms.origin)===!1&&(ms.intersectSphere(La,Gh)===null||ms.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(zh.copy(r).invert(),ms.copy(t.ray).applyMatrix4(zh),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,E=b;S<E;S+=3){let w=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);s=Ga(this,m,t,i,l,u,h,w,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=o.getX(p),b=o.getX(p+1),S=o.getX(p+2);s=Ga(this,a,t,i,l,u,h,M,b,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),b=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let S=M,E=b;S<E;S+=3){let w=S,y=S+1,T=S+2;s=Ga(this,m,t,i,l,u,h,w,y,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let M=p,b=p+1,S=p+2;s=Ga(this,a,t,i,l,u,h,M,b,S),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ad(n,t,e,i,s,r,a,o){let c;if(t.side===An?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===ns,o),c===null)return null;za.copy(o),za.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(za);return l<e.near||l>e.far?null:{distance:l,point:za.clone(),object:n}}function Ga(n,t,e,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Da),n.getVertexAttribute("position",c,Ua),n.getVertexAttribute("position",l,Na);let u=Ad(n,t,e,i,Da,Ua,Na,Xh);if(u){let h=new j;Dr.getBarycoord(Xh,Da,Ua,Na,h),s&&(n.getVertexAttribute("uv",o,Fa),n.getVertexAttribute("uv",c,ka),n.getVertexAttribute("uv",l,Oa),u.uv=new ie().addScaledVector(Fa,h.x).addScaledVector(ka,h.y).addScaledVector(Oa,h.z)),r&&(n.getVertexAttribute("uv1",o,Fa),n.getVertexAttribute("uv1",c,ka),n.getVertexAttribute("uv1",l,Oa),u.uv1=new ie().addScaledVector(Fa,h.x).addScaledVector(ka,h.y).addScaledVector(Oa,h.z)),a&&(n.getVertexAttribute("normal",o,Vh),n.getVertexAttribute("normal",c,Hh),n.getVertexAttribute("normal",l,Wh),u.normal=new j().addScaledVector(Vh,h.x).addScaledVector(Hh,h.y).addScaledVector(Wh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new j,materialIndex:0};Dr.getNormal(Da,Ua,Na,f.normal),u.face=f,u.barycoord=h}return u}var vs=class extends un{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Oe,u=Oe,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class extends Ie{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new re,qh=new re,Va=[],Yh=new _i,Ed=new re,Ar=new Se,Er=new Ki,kn=class extends Se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Yh.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Er.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),qh.multiplyMatrices(i,qs),Ar.matrixWorld=qh,Ar.raycast(t,Va);for(let a=0,o=Va.length;a<o;a++){let c=Va[a];c.instanceId=r,c.object=this,e.push(c)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Lo,zn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Ki,Cd=new ie(.5,.5),Ha=new j,Ji=class{constructor(t=new ii,e=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],M=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-a,d-u,m-g,E-M).normalize(),s[1].setComponents(l+a,d+u,m+g,E+M).normalize(),s[2].setComponents(l+o,d+h,m+x,E+b).normalize(),s[3].setComponents(l-o,d-h,m-x,E-b).normalize(),i)s[4].setComponents(c,f,p,S).normalize(),s[5].setComponents(l-c,d-f,m-p,E-S).normalize();else if(s[4].setComponents(l-c,d-f,m-p,E-S).normalize(),e===Zn)s[5].setComponents(l+c,d+f,m+p,E+S).normalize();else if(e===$s)s[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Cd.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ha.x=s.normal.x>0?t.max.x:t.min.x,Ha.y=s.normal.y>0?t.max.y:t.min.y,Ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new re,uo=class n{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ji),i[s].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ji),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fr=class extends un{constructor(t=[],e=Fi,i,s,r,a,o,c,l,u){super(t,e,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ys=class extends un{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends un{constructor(t,e,i=oi,s,r,a,o=Oe,c=Oe,l,u=gi,h=1){if(u!==gi&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},kr=class extends Ui{constructor(t,e=oi,i=Fi,s,r,a=Oe,o=Oe,c,l=gi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nr=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2));function g(x,p,m,M,b,S,E,w,y,T,N){let D=S/y,B=E/T,H=S/2,z=E/2,W=w/2,G=y+1,at=T+1,k=0,nt=0,Q=new j;for(let ot=0;ot<at;ot++){let xt=ot*B-z;for(let St=0;St<G;St++){let kt=St*D-H;Q[x]=kt*M,Q[p]=xt*b,Q[m]=W,l.push(Q.x,Q.y,Q.z),Q[x]=0,Q[p]=0,Q[m]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(St/y),h.push(1-ot/T),k+=1}}for(let ot=0;ot<T;ot++)for(let xt=0;xt<y;xt++){let St=f+xt+G*ot,kt=f+xt+G*(ot+1),q=f+(xt+1)+G*(ot+1),_t=f+(xt+1)+G*ot;c.push(St,kt,_t),c.push(kt,q,_t),nt+=6}o.addGroup(d,nt,N),d+=nt,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fo=class n extends Mn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new j,S=new j,E=new j;for(let w=0;w<e.length;w+=3)d(e[w+0],b),d(e[w+1],S),d(e[w+2],E),c(b,S,E,M)}function c(M,b,S,E){let w=E+1,y=[];for(let T=0;T<=w;T++){y[T]=[];let N=M.clone().lerp(S,T/w),D=b.clone().lerp(S,T/w),B=w-T;for(let H=0;H<=B;H++)H===0&&T===w?y[T][H]=N:y[T][H]=N.clone().lerp(D,H/B)}for(let T=0;T<w;T++)for(let N=0;N<2*(w-T)-1;N++){let D=Math.floor(N/2);N%2===0?(f(y[T][D+1]),f(y[T+1][D]),f(y[T][D])):(f(y[T][D+1]),f(y[T+1][D+1]),f(y[T+1][D]))}}function l(M){let b=new j;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(M),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function u(){let M=new j;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let S=p(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;a.push(S,1-E)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){let b=a[M+0],S=a[M+2],E=a[M+4],w=Math.max(b,S,E),y=Math.min(b,S,E);w>.9&&y<.1&&(b<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,b){let S=M*3;b.x=t[S+0],b.y=t[S+1],b.z=t[S+2]}function g(){let M=new j,b=new j,S=new j,E=new j,w=new ie,y=new ie,T=new ie;for(let N=0,D=0;N<r.length;N+=9,D+=6){M.set(r[N+0],r[N+1],r[N+2]),b.set(r[N+3],r[N+4],r[N+5]),S.set(r[N+6],r[N+7],r[N+8]),w.set(a[D+0],a[D+1]),y.set(a[D+2],a[D+3]),T.set(a[D+4],a[D+5]),E.copy(M).add(b).add(S).divideScalar(3);let B=p(E);x(w,D+0,M,B),x(y,D+2,b,B),x(T,D+4,S,B)}}function x(M,b,S,E){E<0&&M.x===1&&(a[b]=M.x-1),S.x===0&&S.z===0&&(a[b]=E/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Br=class n extends fo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var bn=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=t/o,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let M=m*f-a;for(let b=0;b<l;b++){let S=b*h-r;g.push(S,-M,0),x.push(0,0,1),p.push(b/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let b=M+l*m,S=M+l*(m+1),E=M+1+l*(m+1),w=M+1+l*m;d.push(b,S,w),d.push(S,E,w)}this.setIndex(d),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(x,3)),this.setAttribute("uv",new Ne(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function Ts(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Kh(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Kh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=Ts(n[e]);for(let s in i)t[s]=i[s]}return t}function Kh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Rd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ql(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var ku={clone:Ts,merge:Sn},Id=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Id,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},po=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fn=class extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$i=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mo=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Qi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},go=class extends Qi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=t,o=2*e-i;break;case xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:a=t,c=2*i-e;break;case xl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-d)*p+(1.5+d)*x+.5*g,S=d*p-d*x;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+M*a[l+E]+b*a[c+E]+S*a[h+E];return r}},xo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},_o=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Qi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(i-e)/(s-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*x+a[c+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[l+g],p=a[c+g],m=d*f+g*2,M=h[m],b=h[m+1],S=t*f+g*2,E=u[S],w=u[S+1],y=Dd(i,e,M,E,s);r[g]=Ou(y,x,b,w,p)}return r}};function Ou(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ld(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Dd(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ou(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Ld(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Wa(t.settings)&&(i.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case so:e=this.InterpolantFactoryMethodLinear;break;case Za:e=this.InterpolantFactoryMethodSmooth;break;case pl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return so;case this.InterpolantFactoryMethodSmooth:return Za;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Wa(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Wa(this.settings)&&(Jh(this.settings.inTangents,t),Jh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&rd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Za,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let h=o*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Jh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=so;var ts=class extends On{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Cr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};yo.prototype.ValueTypeName="color";var Mo=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Mo.prototype.ValueTypeName="number";var bo=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let u=l+o;l!==u;l+=4)Fe.slerpFlat(r,0,a,l-o,a,l,c);return r}},zr=class extends On{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends On{constructor(t,e,i){super(t,e,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Cr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new wo,To=class{constructor(t){this.manager=t!==void 0?t:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ct(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ms=class extends ir{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ct(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dl=new re,$h=new j,Qh=new j,Gr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(dl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Xa=new j,qa=new Fe,fi=new j,Vr=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xa,qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Xa,qa,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zi=new j,tu=new ie,eu=new ie,nn=class extends Vr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _l=class extends Gr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends ir{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _l}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Hr=class extends Vr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vl=class extends Gr{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ni=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ai=class extends Mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Zs=-90,Ks=1,rr=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Zs,Ks,t,e);s.layers=this.layers,this.add(s);let r=new nn(Zs,Ks,t,e);r.layers=this.layers,this.add(r);let a=new nn(Zs,Ks,t,e);a.layers=this.layers,this.add(a);let o=new nn(Zs,Ks,t,e);o.layers=this.layers,this.add(o);let c=new nn(Zs,Ks,t,e);c.layers=this.layers,this.add(c);let l=new nn(Zs,Ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ao=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yl="\\[\\]\\.:\\/",Ud=new RegExp("["+Yl+"]","g"),Zl="[^"+Yl+"]",Nd="[^"+Yl.replace("\\.","")+"]",Fd=/((?:WC+[\/:])*)/.source.replace("WC",Zl),kd=/(WCOD+)?/.source.replace("WCOD",Nd),Od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zl),Bd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zl),zd=new RegExp("^"+Fd+kd+Od+Bd+"$"),Gd=["material","materials","bones","map"],Ya=["__proto__","constructor","prototype"],yl=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ud,"")}static parseTrackName(t){let e=zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gd.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ya.includes(i)||Ya.includes(e.objectIndex)||Ya.includes(s)||Ya.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=yl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var Ml=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Kl(n,t,e,i){let s=Vd(i);switch(e){case Ol:return n*t;case Lo:return n*t/s.components*s.byteLength;case Do:return n*t/s.components*s.byteLength;case os:return n*t*2/s.components*s.byteLength;case Uo:return n*t*2/s.components*s.byteLength;case Bl:return n*t*3/s.components*s.byteLength;case rn:return n*t*4/s.components*s.byteLength;case No:return n*t*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ko:case Bo:return Math.max(n,16)*Math.max(t,8)/4;case Fo:case Oo:return Math.max(n,8)*Math.max(t,8)/2;case zo:case Go:case Ho:case Wo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Qr:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ko:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jo:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $o:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case lc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ta:case uc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vd(n){switch(n){case Pn:case Ul:return{byteLength:1,components:1};case or:case Nl:case Gn:return{byteLength:2,components:1};case Io:case Po:return{byteLength:2,components:4};case oi:case Ro:case zn:return{byteLength:4,components:1};case Fl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wd(n){let t=new WeakMap;function e(c,l){let u=c.array,h=c.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,h),c.onUploadCallback();let g;if(u instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=n.HALF_FLOAT;else if(u instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=n.SHORT;else if(u instanceof Uint32Array)g=n.UNSIGNED_INT;else if(u instanceof Int32Array)g=n.INT;else if(u instanceof Int8Array)g=n.BYTE;else if(u instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let x=f[d],p=f[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,x=f.length;g<x;g++){let p=f[g];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(n.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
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
#endif`,kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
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
#endif`,Vp=`uniform sampler2D dfgLUT;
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
}`,Hp=`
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,am=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Lm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform float backgroundBlurriness;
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,$m=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n0=`uniform float scale;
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#include <common>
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,c0=`#define MATCAP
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
}`,l0=`#define MATCAP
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
}`,h0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,f0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,p0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,x0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,M0=`uniform vec3 color;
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
}`,b0=`uniform float rotation;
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
}`,S0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:Zd,alphatest_fragment:Kd,alphatest_pars_fragment:jd,aomap_fragment:Jd,aomap_pars_fragment:$d,batching_pars_vertex:Qd,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:vp,colorspace_fragment:yp,colorspace_pars_fragment:Mp,envmap_fragment:bp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:wp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ap,fog_vertex:Ep,fog_pars_vertex:Cp,fog_fragment:Rp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Up,lights_pars_begin:Np,lights_toon_fragment:kp,lights_toon_pars_fragment:Op,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Hp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:jp,map_fragment:Jp,map_pars_fragment:$p,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:sm,morphnormal_vertex:rm,morphtarget_pars_vertex:am,morphtarget_vertex:om,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:gm,iridescence_pars_fragment:xm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:Mm,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Tm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:Em,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Im,skinning_pars_vertex:Pm,skinning_vertex:Lm,skinnormal_vertex:Dm,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:km,transmission_fragment:Om,transmission_pars_fragment:Bm,uv_pars_fragment:zm,uv_pars_vertex:Gm,uv_vertex:Vm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:Zm,cube_frag:Km,depth_vert:jm,depth_frag:Jm,distance_vert:$m,distance_frag:Qm,equirect_vert:t0,equirect_frag:e0,linedashed_vert:n0,linedashed_frag:i0,meshbasic_vert:s0,meshbasic_frag:r0,meshlambert_vert:a0,meshlambert_frag:o0,meshmatcap_vert:c0,meshmatcap_frag:l0,meshnormal_vert:h0,meshnormal_frag:u0,meshphong_vert:f0,meshphong_frag:d0,meshphysical_vert:p0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:x0,points_vert:_0,points_frag:v0,shadow_vert:y0,shadow_frag:M0,sprite_vert:b0,sprite_frag:S0},aa=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nr(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Ts(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ss});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=Ve),new rr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Se(new nr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fi||t.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(n,t,e){return new aa(n,{minFilter:dn,generateMipmaps:t,type:Gn,colorSpace:Rr,depthBuffer:e})}function lr(n,t,e){return new In({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:An,blending:Ss,depthTest:!1,depthWrite:!1})}function zu(n){return lr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(n){return lr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w0=256,Vu=256,T0=512,$l=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dc(6/r),16),w0),o=Math.min(2*a,Vu),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=xc(a,!1,!1),i.texture.minFilter=Ve);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A0());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===as?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),Vu),T0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A0(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Si={basic:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Sn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Sn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Sn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Ct(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Sn([Ut.points,Ut.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Sn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Sn([Ut.common,Ut.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Sn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Sn([Ut.sprite,Ut.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Sn([Ut.common,Ut.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Sn([Ut.lights,Ut.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Si.physical={uniforms:Sn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var pc={r:0,b:0,g:0},E0=new re,lf=new Jt;lf.set(-1,0,0,0,1,0,0,0,1);function C0(n,t,e,i,s,r){let a=new Ct(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,d=new WeakMap,g=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let y=w.mapping;(y===Fi||y===as||y===Yr||y===Zr)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=t.get(w)}return w}function p(E){let w=E.background,y=d.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(E,y));let T=E.backgroundBlurriness;if(y.texture!==w||y.version!==w.pmremVersion||y.blurriness!==T){let N=w.image;if(!(N&&(w.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new $l(n)),y.renderTarget=g.fromTexture(w,T,y.renderTarget),y.texture!==w&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),w.addEventListener("dispose",y.onTextureDispose),y.texture=w),y.version=w.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(E){let w=!1,y=x(E);y===null?b(a,o):y&&y.isColor&&(b(y,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,w){let y=x(w);y&&y.isCubeTexture?(l===void 0&&(l=new Se(new nr(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Ts(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,N,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E0.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lf),l.material.toneMapped=he.getTransfer(y.colorSpace)!==we,(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Se(new bn(2,2),new In({name:"BackgroundMaterial",uniforms:Ts(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,w){E.getRGB(pc,ql(n)),e.buffers.color.setClear(pc.r,pc.g,pc.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:M,dispose:S}}function R0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(B,H,z,W,G){let at=!1,k=h(B,W,z,H);r!==k&&(r=k,l(r.object)),at=d(B,W,z,G),at&&g(B,W,z,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,S(B,H,z,W),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(B){return n.bindVertexArray(B)}function u(B){return n.deleteVertexArray(B)}function h(B,H,z,W){let G=W.wireframe===!0,at=i[H.id];at===void 0&&(at={},i[H.id]=at);let k=B.isInstancedMesh===!0?B.id:0,nt=at[k];nt===void 0&&(nt={},at[k]=nt);let Q=nt[z.id];Q===void 0&&(Q={},nt[z.id]=Q);let ot=Q[G];return ot===void 0&&(ot=f(c()),Q[G]=ot),ot}function f(B){let H=[],z=[],W=[];for(let G=0;G<e;G++)H[G]=0,z[G]=0,W[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:W,object:B,attributes:{},index:null}}function d(B,H,z,W){let G=r.attributes,at=H.attributes,k=0,nt=z.getAttributes();for(let Q in nt)if(nt[Q].location>=0){let xt=G[Q],St=at[Q];if(St===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(St=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(St=B.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==W}function g(B,H,z,W){let G={},at=H.attributes,k=0,nt=z.getAttributes();for(let Q in nt)if(nt[Q].location>=0){let xt=at[Q];xt===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(xt=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(xt=B.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),G[Q]=St,k++}r.attributes=G,r.attributesNum=k,r.index=W}function x(){let B=r.newAttributes;for(let H=0,z=B.length;H<z;H++)B[H]=0}function p(B){m(B,0)}function m(B,H){let z=r.newAttributes,W=r.enabledAttributes,G=r.attributeDivisors;z[B]=1,W[B]===0&&(n.enableVertexAttribArray(B),W[B]=1),G[B]!==H&&(n.vertexAttribDivisor(B,H),G[B]=H)}function M(){let B=r.newAttributes,H=r.enabledAttributes;for(let z=0,W=H.length;z<W;z++)H[z]!==B[z]&&(n.disableVertexAttribArray(z),H[z]=0)}function b(B,H,z,W,G,at,k){k===!0?n.vertexAttribIPointer(B,H,z,G,at):n.vertexAttribPointer(B,H,z,W,G,at)}function S(B,H,z,W){x();let G=W.attributes,at=z.getAttributes(),k=H.defaultAttributeValues;for(let nt in at){let Q=at[nt];if(Q.location>=0){let ot=G[nt];if(ot===void 0&&(nt==="instanceMatrix"&&B.instanceMatrix&&(ot=B.instanceMatrix),nt==="instanceColor"&&B.instanceColor&&(ot=B.instanceColor)),ot!==void 0){let xt=ot.normalized,St=ot.itemSize,kt=t.get(ot);if(kt===void 0)continue;let q=kt.buffer,_t=kt.type,Rt=kt.bytesPerElement,zt=_t===n.INT||_t===n.UNSIGNED_INT||ot.gpuType===Ro;if(ot.isInterleavedBufferAttribute){let bt=ot.data,Wt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,oe=ot.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Vt=0;Vt<Q.locationSize;Vt++)m(Q.location+Vt,bt.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Vt=0;Vt<Q.locationSize;Vt++)p(Q.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Vt=0;Vt<Q.locationSize;Vt++)b(Q.location+Vt,St/Q.locationSize,_t,xt,Wt*Rt,(oe+St/Q.locationSize*Vt)*Rt,zt)}else{if(ot.isInstancedBufferAttribute){for(let bt=0;bt<Q.locationSize;bt++)m(Q.location+bt,ot.meshPerAttribute);B.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let bt=0;bt<Q.locationSize;bt++)p(Q.location+bt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let bt=0;bt<Q.locationSize;bt++)b(Q.location+bt,St/Q.locationSize,_t,xt,St*Rt,St/Q.locationSize*bt*Rt,zt)}}else if(k!==void 0){let xt=k[nt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Q.location,xt);break;case 3:n.vertexAttrib3fv(Q.location,xt);break;case 4:n.vertexAttrib4fv(Q.location,xt);break;default:n.vertexAttrib1fv(Q.location,xt)}}}}M()}function E(){N();for(let B in i){let H=i[B];for(let z in H){let W=H[z];for(let G in W){let at=W[G];for(let k in at)u(at[k].object),delete at[k];delete W[G]}}delete i[B]}}function w(B){if(i[B.id]===void 0)return;let H=i[B.id];for(let z in H){let W=H[z];for(let G in W){let at=W[G];for(let k in at)u(at[k].object),delete at[k];delete W[G]}}delete i[B.id]}function y(B){for(let H in i){let z=i[H];for(let W in z){let G=z[W];if(G[B.id]===void 0)continue;let at=G[B.id];for(let k in at)u(at[k].object),delete at[k];delete G[B.id]}}}function T(B){for(let H in i){let z=i[H],W=B.isInstancedMesh===!0?B.id:0,G=z[W];if(G!==void 0){for(let at in G){let k=G[at];for(let nt in k)u(k[nt].object),delete k[nt];delete G[at]}delete z[W],Object.keys(z).length===0&&delete i[H]}}}function N(){D(),a=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function I0(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),e.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P0(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==rn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Pn&&y!==zn&&!T&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(te("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:w}}function L0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ii,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let M=r?0:i,b=M*4,S=m.clippingState||null;c.value=S,S=u(g,f,b,d);for(let E=0;E!==b;++E)S[E]=e[E];m.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,S=d;b!==x;++b,S+=4)a.copy(h[b]).applyMatrix4(M,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Hu=256,D0=3,U0=20,hf=256,uf=16,N0=3,F0=new j,k0=new Ct,_c=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=F0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(k0));let p=new rr(i,s,u);return p.position.copy(o),p.update(c,t),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hu,dc(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===as?this._setSize(t.image.length===0?Hu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),i=Math.log2(t)-D0;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O0(),this._integrationMaterial=B0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/uf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-N0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(hf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function O0(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hf}u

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
	`)}function B0(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uf}},`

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
	`)}function z0(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U0}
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
	`)}function G0(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Yr||d===Zr)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new aa(g.height);return x.fromEquirectangularTexture(n,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Yr||d===Zr,x=d===Fi||d===as;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new _c(n)),p=g?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let M=f.image;return g&&M&&M.height>0||x&&M&&c(M)?(i===null&&(i=new _c(n)),p=g?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===Yr?f.mapping=Fi:d===Zr&&(f.mapping=as),f}function c(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function V0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pi("WebGLRenderer: "+i+" extension not supported."),s}}}function H0(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)t.update(x[p],n.ARRAY_BUFFER)}function h(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=x!==null?x.count:p.count-1,b=p.count>=65535?Nr:Ur,S=new b(Math.ceil(M/3)*6,1),E=S.array;if(x!==null){let y=x.array;m=x.version;for(let T=0,N=0;T<M;T+=3){let D=y[T+0],B=y[T+1],H=y[T+2];E[N++]=D,E[N++]=B,E[N++]=B,E[N++]=H,E[N++]=H,E[N++]=D}}else{m=p.version;for(let y=0,T=0;y<M;y+=3){let N=y+0,D=y+1,B=y+2;E[T++]=N,E[T++]=D,E[T++]=D,E[T++]=B,E[T++]=B,E[T++]=N}}S.version=m;let w=r.get(g);w&&t.remove(w),r.set(g,S)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function W0(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function l(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,h*a,d),e.update(f,i,d))}function u(h,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function X0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q0(n,t,e){let i=new WeakMap,s=new Te;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*E*4*h),y=new ri(w,S,E,h);y.type=zn,y.needsUpdate=!0;let T=b*4;for(let D=0;D<h;D++){let B=p[D],H=m[D],z=M[D],W=S*E*4*D;for(let G=0;G<B.count;G++){let at=G*T;d===!0&&(s.fromBufferAttribute(B,G),w[W+at+0]=s.x,w[W+at+1]=s.y,w[W+at+2]=s.z,w[W+at+3]=0),g===!0&&(s.fromBufferAttribute(H,G),w[W+at+4]=s.x,w[W+at+5]=s.y,w[W+at+6]=s.z,w[W+at+7]=0),x===!0&&(s.fromBufferAttribute(z,G),w[W+at+8]=s.x,w[W+at+9]=s.y,w[W+at+10]=s.z,w[W+at+11]=z.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new ie(S,E)},i.set(o,f),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Y0(n,t,e,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Z0={[Al]:"LINEAR_TONE_MAPPING",[El]:"REINHARD_TONE_MAPPING",[Cl]:"CINEON_TONE_MAPPING",[Rl]:"ACES_FILMIC_TONE_MAPPING",[Pl]:"AGX_TONE_MAPPING",[qr]:"NEUTRAL_TONE_MAPPING",[Il]:"CUSTOM_TONE_MAPPING"};function K0(n,t,e,i,s,r){let a=new Nn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Mn;u.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let h=new po({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Se(u,h),d=new Hr(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,M=null,b=[],S=!1,E=performance.now();this.setSize=function(w,y){a.setSize(w,y),o!==null&&o.setSize(w,y),c!==null&&c.setSize(w,y);for(let T=0;T<b.length;T++){let N=b[T];N.setSize&&N.setSize(w,y)}},this.setEffects=function(w){b=w,S=b.length>0&&b[0].isRenderPass===!0;let y=a.width,T=a.height;b.length>0&&o===null&&(o=new Nn(y,T,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(y,T,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&b.some(D=>D.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new Ui(y,T),r===!0&&(l.format=Mi,l.type=ws)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let D=0;D<b.length;D++){let B=b[D];B.setSize&&B.setSize(y,T),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(w,y){if(p||w.toneMapping===yi&&b.length===0)return!1;if(M=y,y!==null){let T=y.width,N=y.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=yi,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,p=!0;let y=performance.now(),T=(y-E)/1e3;E=y;let N=a,D=o;for(let B=0;B<b.length;B++){let H=b[B];H.enabled!==!1&&(H.render(w,D,N,T),H.needsSwap!==!1&&(N=D,D=D===o?c:o))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,h.defines={},he.getTransfer(g)===we&&(h.defines.SRGB_TRANSFER="");let B=Z0[x];B&&(h.defines[B]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=N.texture,w.setRenderTarget(M),w.render(f,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ff=new un,df=new Ui(1,1),pf=new kr(1),mf=new ri,gf=new co,xf=new Fr,Wu=[],Xu=[],qu=new Float32Array(16),Yu=new Float32Array(9),Zu=new Float32Array(4);function hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wu[s];if(r===void 0&&(r=new Float32Array(s),Wu[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yc(n,t){let e=Xu[t];e===void 0&&(e=new Int32Array(t),Xu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function j0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function t1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Zu.set(i),n.uniformMatrix2fv(this.addr,!1,Zu),je(e,i)}}function e1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Yu.set(i),n.uniformMatrix3fv(this.addr,!1,Yu),je(e,i)}}function n1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;qu.set(i),n.uniformMatrix4fv(this.addr,!1,qu),je(e,i)}}function i1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function s1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function r1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function a1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function o1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function l1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function Mc(n){return n.version===0&&(n.compareFunction=Vl,n.needsUpdate=!0),n}function u1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Mc(df):r=ff,e.setTexture2D(t||r,s)}function f1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gf,s)}function d1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Mc(pf):r=xf,e.setTextureCube(t||r,s)}function p1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mf,s)}function m1(n){switch(n){case 5126:return j0;case 35664:return J0;case 35665:return $0;case 35666:return Q0;case 35674:return t1;case 35675:return e1;case 35676:return n1;case 5124:case 35670:return i1;case 35667:case 35671:return s1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return c1;case 36295:return l1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return f1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return p1}}function g1(n,t){n.uniform1fv(this.addr,t)}function x1(n,t){let e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function _1(n,t){let e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function v1(n,t){let e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function y1(n,t){let e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function M1(n,t){let e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b1(n,t){let e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S1(n,t){n.uniform1iv(this.addr,t)}function w1(n,t){n.uniform2iv(this.addr,t)}function T1(n,t){n.uniform3iv(this.addr,t)}function A1(n,t){n.uniform4iv(this.addr,t)}function E1(n,t){n.uniform1uiv(this.addr,t)}function C1(n,t){n.uniform2uiv(this.addr,t)}function R1(n,t){n.uniform3uiv(this.addr,t)}function I1(n,t){n.uniform4uiv(this.addr,t)}function P1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Mc(df):a=ff;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function L1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gf,r[a])}function D1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Mc(pf):a=xf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U1(n,t,e){let i=this.cache,s=t.length,r=yc(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mf,r[a])}function N1(n){switch(n){case 5126:return g1;case 35664:return x1;case 35665:return _1;case 35666:return v1;case 35674:return y1;case 35675:return M1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return w1;case 35668:case 35672:return T1;case 35669:case 35673:return A1;case 5125:return E1;case 36294:return C1;case 36295:return R1;case 36296:return I1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}var Ql=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m1(e.type)}},th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N1(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Ku(n,t){n.seq.push(t),n.map[t.id]=t}function F1(n,t,e){let i=n.name,s=i.length;for(jl.lastIndex=0;;){let r=jl.exec(i),a=jl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Ku(e,l===void 0?new Ql(o,n,t):new th(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new eh(o),Ku(e,h)),e=h}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);F1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var k1=37297,O1=0;function B1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ju=new Jt;function z1(n){he._getMatrix(Ju,he.workingColorSpace,n);let t=`mat3( ${Ju.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $u(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+B1(n.getShaderSource(t),o)}else return r}function G1(n,t){let e=z1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V1={[Al]:"Linear",[El]:"Reinhard",[Cl]:"Cineon",[Rl]:"ACESFilmic",[Pl]:"AgX",[qr]:"Neutral",[Il]:"Custom"};function H1(n,t){let e=V1[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new j;function W1(){he.getLuminanceCoefficients(mc);let n=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function q1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ra(n){return n!==""}function Qu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(Z1,K1)}function K1(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ef(n){return n.replace(j1,J1)}function J1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var $1={[bs]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Q1(n){return $1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tg={[as]:"ENVMAP_MODE_REFRACTION"};function eg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ng={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[Mu]:"ENVMAP_BLENDING_ADD"};function ig(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ng[n.combine]||"ENVMAP_BLENDING_NONE"}function sg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Q1(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=eg(e),h=ig(e),f=X1(e),d=q1(r),g=s.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ra).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ra).join(`
`),p.length>0&&(p+=`
`)):(x=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),p=[nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ae.tonemapping_pars_fragment:"",e.toneMapping!==yi?H1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,G1("linearToOutputTexel",e.outputColorSpace),W1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ra).join(`
`)),a=nh(a),a=Qu(a,e),a=tf(a,e),o=nh(o),o=Qu(o,e),o=tf(o,e),a=ef(a),o=ef(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+x+a,b=m+p+o,S=ju(s,s.VERTEX_SHADER,M),E=ju(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,E),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(D){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(S)||"",z=s.getShaderInfoLog(E)||"",W=B.trim(),G=H.trim(),at=z.trim(),k=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,E);else{let Q=$u(s,S,"vertex"),ot=$u(s,E,"fragment");jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+Q+`
`+ot)}else W!==""?te("WebGLProgram: Program Info Log:",W):(G===""||at==="")&&(nt=!1);nt&&(D.diagnostics={runnable:k,programLog:W,vertexShader:{log:G,prefix:x},fragmentShader:{log:at,prefix:p}})}s.deleteShader(S),s.deleteShader(E),y=new cr(s,g),T=Y1(s,g)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,k1)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=O1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var rg=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sh(t),e.set(t,i)),i}},sh=class{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}};function ag(n){return n===os||n===Qr||n===ta}function og(n,t,e,i,s,r){let a=new Lr,o=new ih,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function g(y,T,N,D,B,H){let z=D.fog,W=B.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,at=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||G,at),nt=f[y.type],Q=i.precision;y.precision!==null&&(Q=i.getMaxPrecision(y.precision),Q!==y.precision&&te("WebGLProgram.getParameters:",y.precision,"not supported, using",Q,"instead."));let ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xt=ot!==void 0?ot.length:0,St=0;W.morphAttributes.position!==void 0&&(St=1),W.morphAttributes.normal!==void 0&&(St=2),W.morphAttributes.color!==void 0&&(St=3);let kt,q,_t,Rt;if(nt){let Z=Si[nt];kt=Z.vertexShader,q=Z.fragmentShader}else{kt=y.vertexShader,q=y.fragmentShader;let Z=o.getVertexShaderStage(y),Zt=o.getFragmentShaderStage(y);o.update(y,Z,Zt),_t=Z.id,Rt=Zt.id}let zt=n.getRenderTarget(),bt=n.state.buffers.depth.getReversed(),Wt=B.isInstancedMesh===!0,oe=B.isBatchedMesh===!0,Vt=!!y.map,$t=!!y.matcap,ce=!!k,Ht=ce&&k.isPMREMTexture===!0,le=!!y.aoMap,xe=!!y.lightMap,ne=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,ln=!!y.displacementMap,Lt=!!y.emissiveMap,ze=!!y.metalnessMap,$e=!!y.roughnessMap,Ce=y.anisotropy>0,Y=y.clearcoat>0,We=y.diffuseRoughness>0,fe=y.dispersion>0,Me=y.retroreflectivity>0,At=y.iridescence>0,Re=y.sheen>0,Xt=y.transmission>0,qt=Ce&&!!y.anisotropyMap,U=Y&&!!y.clearcoatMap,C=Y&&!!y.clearcoatNormalMap,J=Y&&!!y.clearcoatRoughnessMap,mt=We&&!!y.diffuseRoughnessMap,ht=At&&!!y.iridescenceMap,yt=At&&!!y.iridescenceThicknessMap,wt=Re&&!!y.sheenColorMap,ct=Re&&!!y.sheenRoughnessMap,F=!!y.specularMap,$=!!y.specularColorMap,it=!!y.specularIntensityMap,L=Xt&&!!y.transmissionMap,O=Xt&&!!y.thicknessMap,et=!!y.gradientMap,rt=!!y.alphaMap,ft=y.alphaTest>0,pt=!!y.alphaHash,Nt=!!y.extensions,ut=yi;y.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let It=Ht?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Dt={shaderID:nt,shaderType:y.type,shaderName:y.name,vertexShader:kt,fragmentShader:q,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Rt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Q,batching:oe,batchingColor:oe&&B._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,instancingMorph:Wt&&B.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Vt,matcap:$t,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?It.length-1:null,envMapSize:Ht?It[0].width:null,aoMap:le,lightMap:xe,bumpMap:ne,normalMap:ye,displacementMap:ln,emissiveMap:Lt,normalMapObjectSpace:ye&&y.normalMapType===wu,normalMapTangentSpace:ye&&y.normalMapType===fc,packedNormalMap:ye&&y.normalMapType===fc&&ag(y.normalMap.format),metalnessMap:ze,roughnessMap:$e,anisotropy:Ce,anisotropyMap:qt,clearcoat:Y,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:J,diffuseRoughness:We,diffuseRoughnessMap:mt,dispersion:fe,retroreflection:Me,iridescence:At,iridescenceMap:ht,iridescenceThicknessMap:yt,sheen:Re,sheenColorMap:wt,sheenRoughnessMap:ct,specularMap:F,specularColorMap:$,specularIntensityMap:it,transmission:Xt,transmissionMap:L,thicknessMap:O,gradientMap:et,opaque:y.transparent===!1&&y.blending===is&&y.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:pt,combine:y.combine,mapUv:Vt&&d(y.map.channel),aoMapUv:le&&d(y.aoMap.channel),lightMapUv:xe&&d(y.lightMap.channel),bumpMapUv:ne&&d(y.bumpMap.channel),normalMapUv:ye&&d(y.normalMap.channel),displacementMapUv:ln&&d(y.displacementMap.channel),emissiveMapUv:Lt&&d(y.emissiveMap.channel),metalnessMapUv:ze&&d(y.metalnessMap.channel),roughnessMapUv:$e&&d(y.roughnessMap.channel),anisotropyMapUv:qt&&d(y.anisotropyMap.channel),clearcoatMapUv:U&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ct&&d(y.sheenRoughnessMap.channel),specularMapUv:F&&d(y.specularMap.channel),specularColorMapUv:$&&d(y.specularColorMap.channel),specularIntensityMapUv:it&&d(y.specularIntensityMap.channel),transmissionMapUv:L&&d(y.transmissionMap.channel),thicknessMapUv:O&&d(y.thicknessMap.channel),alphaMapUv:rt&&d(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ye||Ce),vertexNormals:!!W.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Vt||rt),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||W.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:bt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:St,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Vt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===we,decodeVideoTextureEmissive:Lt&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===we,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===An,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Nt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&y.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function x(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)T.push(N),T.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(p(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function p(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let T=f[y.type],N;if(T){let D=Si[T];N=ku.clone(D.uniforms)}else N=y.uniforms;return N}function b(y,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new sg(n,T,y,s),l.push(N),u.set(T,N)),N}function S(y){if(--y.usedTimes===0){let T=l.indexOf(y);l[T]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:w}}function cg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function sf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},n[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=g,M.materialVariant=a(f),M.groupOrder=x,M.renderOrder=f.renderOrder,M.z=p,M.group=m),t++,M}function c(f,d,g,x,p,m,M){M.reversedDepth===!0&&(p=-p);let b=o(f,d,g,x,p,m);g.transmission>0?i.push(b):g.transparent===!0?s.push(b):e.push(b)}function l(f,d,g,x,p,m){let M=o(f,d,g,x,p,m);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,d){e.length>1&&e.sort(f||lg),i.length>1&&i.sort(d||sf),s.length>1&&s.sort(d||sf)}function h(){for(let f=t,d=n.length;f<d;f++){let g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function hg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new rf,n.set(i,[a])):s>=r.length?(a=new rf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ug(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Ct};break;case"SpotLight":e={position:new j,direction:new j,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new j,halfWidth:new j,halfHeight:new j};break}return n[t.id]=e,e}}}function fg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dg=0;function pg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mg(n){let t=new ug,e=fg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new re,a=new re;function o(l){let u=0,h=0,f=0,d=0,g=0,x=0,p=0,m=0,M=0,b=0,S=0,E=0,w=0,y=0,T=0,N=0;l.sort(pg);for(let B=0,H=l.length;B<H;B++){let z=l[B],W=z.color,G=z.intensity,at=z.distance,k=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===os?k=z.shadow.map.texture:k=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=W.r*G,h+=W.g*G,f+=W.b*G;else if(z.isSunLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,ot=e.get(z);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[g]=ot,i.sunShadowMap[g]=k;let xt=Q.getViewportCount();for(let St=0;St<xt;St++)i.sunShadowMatrix[x+St]=Q.getMatrix(St),i.sunShadowCascade[x+St]=Q._cascadeData[St];x+=xt,g++}i.sun[d]=nt,d++}else if(z.isDirectionalLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,ot=e.get(z);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,i.directionalShadow[p]=ot,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=z.shadow.matrix,E++}i.directional[p]=nt,p++}else if(z.isSpotLight){let nt=t.get(z);nt.position.setFromMatrixPosition(z.matrixWorld),nt.color.copy(W).multiplyScalar(G),nt.distance=at,nt.coneCos=Math.cos(z.angle),nt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),nt.decay=z.decay,i.spot[M]=nt;let Q=z.shadow;if(z.map&&(i.spotLightMap[T]=z.map,T++,Q.updateMatrices(z),z.castShadow&&N++),i.spotLightMatrix[M]=Q.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,i.spotShadow[M]=ot,i.spotShadowMap[M]=k,y++}M++}else if(z.isRectAreaLight){let nt=t.get(z);nt.color.copy(W).multiplyScalar(G),nt.halfWidth.set(z.width*.5,0,0),nt.halfHeight.set(0,z.height*.5,0),i.rectArea[b]=nt,b++}else if(z.isPointLight){let nt=t.get(z);if(nt.color.copy(z.color).multiplyScalar(z.intensity),nt.distance=z.distance,nt.decay=z.decay,z.castShadow){let Q=z.shadow,ot=e.get(z);ot.shadowIntensity=Q.intensity,ot.shadowBias=Q.bias,ot.shadowNormalBias=Q.normalBias,ot.shadowRadius=Q.radius,ot.shadowMapSize=Q.mapSize,ot.shadowCameraNear=Q.camera.near,ot.shadowCameraFar=Q.camera.far,i.pointShadow[m]=ot,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=z.shadow.matrix,w++}i.point[m]=nt,m++}else if(z.isHemisphereLight){let nt=t.get(z);nt.skyColor.copy(z.color).multiplyScalar(G),nt.groundColor.copy(z.groundColor).multiplyScalar(G),i.hemi[S]=nt,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==M||D.rectAreaLength!==b||D.hemiLength!==S||D.numSunShadows!==g||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==y||D.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=p,i.spot.length=M,i.rectArea.length=b,i.point.length=m,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,D.sunLength=d,D.directionalLength=p,D.pointLength=m,D.spotLength=M,D.rectAreaLength=b,D.hemiLength=S,D.numSunShadows=g,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=y,D.numSpotMaps=T,i.version=dg++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){let S=l[M];if(S.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),g++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(S.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function af(n){let t=new mg(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function c(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function gg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new af(n),t.set(s,[o])):r>=a.length?(o=new af(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`,vg=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],yg=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],of=new re,sa=new j,Jl=new j;function Mg(n,t,e){let i=new Ji,s=new ie,r=new ie,a=new Te,o=new $i,c=new mo,l={},u=e.maxTextureSize,h={[ns]:An,[An]:ns,[ke]:ke},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:xg,fragmentShader:_g}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Mn;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let m=this.type;this.render=function(w,y,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===su&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let N=n.getRenderTarget(),D=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ss),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=m!==this.type;z&&y.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(G=>G.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,G=w.length;W<G;W++){let at=w[W],k=at.shadow;if(k===void 0){te("WebGLShadowMap:",at,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let nt=k.getFrameExtents();s.multiply(nt),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/nt.x),s.x=r.x*nt.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/nt.y),s.y=r.y*nt.y,k.mapSize.y=r.y));let Q=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Q,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ar){if(at.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Nn(s.x,s.y,{format:os,type:Gn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),k.map.texture.name=at.name+".shadowMap",k.map.depthTexture=new Ui(s.x,s.y,zn),k.map.depthTexture.name=at.name+".shadowMapDepth",k.map.depthTexture.format=gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe}else at.isPointLight?(k.map=new aa(s.x),k.map.depthTexture=new kr(s.x,oi)):(k.map=new Nn(s.x,s.y),k.map.depthTexture=new Ui(s.x,s.y,oi)),k.map.depthTexture.name=at.name+".shadowMap",k.map.depthTexture.format=gi,this.type===bs?(k.map.depthTexture.compareFunction=Q?Gl:zl,k.map.depthTexture.minFilter=Ve,k.map.depthTexture.magFilter=Ve):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ot=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();at.isPointLight!==!0&&k.updateMatrices(at,T);let xt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let St=0;St<ot;St++){let kt=k.getCamera(St);if(at.isPointLight){let q=k.camera,_t=k.matrix,Rt=at.distance||q.far;Rt!==q.far&&(q.far=Rt,q.updateProjectionMatrix()),sa.setFromMatrixPosition(at.matrixWorld),q.position.copy(sa),Jl.copy(q.position),Jl.add(vg[St]),q.up.copy(yg[St]),q.lookAt(Jl),q.updateMatrixWorld(),_t.makeTranslation(-sa.x,-sa.y,-sa.z),of.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(of,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,St),n.clear();else{St===0&&(n.setRenderTarget(k.map),n.clear());let q=k.getViewport(St);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(a)}i=k.getFrustum(St),S(y,T,kt,at,xt,this.type)}k.isPointLightShadow!==!0&&this.type===ar&&M(k,T),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(N,D,B)};function M(w,y){let T=t.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nn(s.x,s.y,{format:os,type:Gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,T,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,T,d,x,null)}function b(w,y,T,N){let D=null,B=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)D=B;else if(D=T.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let H=D.uuid,z=y.uuid,W=l[H];W===void 0&&(W={},l[H]=W);let G=W[z];G===void 0&&(G=D.clone(),W[z]=G,y.addEventListener("dispose",E)),D=G}if(D.visible=y.visible,D.wireframe=y.wireframe,N===ar?D.side=y.shadowSide!==null?y.shadowSide:y.side:D.side=y.shadowSide!==null?y.shadowSide:h[y.side],D.alphaMap=y.alphaMap,D.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,D.map=y.map,D.clipShadows=y.clipShadows,D.clippingPlanes=y.clippingPlanes,D.clipIntersection=y.clipIntersection,D.displacementMap=y.displacementMap,D.displacementScale=y.displacementScale,D.displacementBias=y.displacementBias,D.wireframeLinewidth=y.wireframeLinewidth,D.linewidth=y.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=n.properties.get(D);H.light=T}return D}function S(w,y,T,N,D,B){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===ar)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let W=t.update(w),G=w.material;if(Array.isArray(G)){let at=W.groups;for(let k=0,nt=at.length;k<nt;k++){let Q=at[k],ot=G[Q.materialIndex];if(ot&&ot.visible){let xt=b(w,ot,N,B);w.onBeforeShadow(n,w,y,T,W,xt,Q),n.renderBufferDirect(T,null,W,xt,w,Q),w.onAfterShadow(n,w,y,T,W,xt,Q)}}}else if(G.visible){let at=b(w,G,N,B);w.onBeforeShadow(n,w,y,T,W,at,null),n.renderBufferDirect(T,null,W,at,w,null),w.onAfterShadow(n,w,y,T,W,at,null)}}let z=w.children;for(let W=0,G=z.length;W<G;W++)S(z[W],y,T,N,D,B)}function E(w){w.target.removeEventListener("dispose",E);for(let T in l){let N=l[T],D=w.target.uuid;D in N&&(N[D].dispose(),delete N[D])}}}function bg(n,t){function e(){let L=!1,O=new Te,et=null,rt=new Te(0,0,0,0);return{setMask:function(ft){et!==ft&&!L&&(n.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){L=ft},setClear:function(ft,pt,Nt,ut,It){It===!0&&(ft*=ut,pt*=ut,Nt*=ut),O.set(ft,pt,Nt,ut),rt.equals(O)===!1&&(n.clearColor(ft,pt,Nt,ut),rt.copy(O))},reset:function(){L=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,O=!1,et=null,rt=null,ft=null;return{setReversed:function(pt){if(O!==pt){let Nt=t.get("EXT_clip_control");pt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),O=pt;let ut=ft;ft=null,this.setClear(ut)}},getReversed:function(){return O},setTest:function(pt){pt?bt(n.DEPTH_TEST):Wt(n.DEPTH_TEST)},setMask:function(pt){et!==pt&&!L&&(n.depthMask(pt),et=pt)},setFunc:function(pt){if(O&&(pt=Nu[pt]),rt!==pt){switch(pt){case ja:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case Js:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case to:n.depthFunc(n.GEQUAL);break;case eo:n.depthFunc(n.GREATER);break;case no:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=pt}},setLocked:function(pt){L=pt},setClear:function(pt){ft!==pt&&(ft=pt,O&&(pt=1-pt),n.clearDepth(pt))},reset:function(){L=!1,et=null,rt=null,ft=null,O=!1}}}function s(){let L=!1,O=null,et=null,rt=null,ft=null,pt=null,Nt=null,ut=null,It=null;return{setTest:function(Dt){L||(Dt?bt(n.STENCIL_TEST):Wt(n.STENCIL_TEST))},setMask:function(Dt){O!==Dt&&!L&&(n.stencilMask(Dt),O=Dt)},setFunc:function(Dt,Z,Zt){(et!==Dt||rt!==Z||ft!==Zt)&&(n.stencilFunc(Dt,Z,Zt),et=Dt,rt=Z,ft=Zt)},setOp:function(Dt,Z,Zt){(pt!==Dt||Nt!==Z||ut!==Zt)&&(n.stencilOp(Dt,Z,Zt),pt=Dt,Nt=Z,ut=Zt)},setLocked:function(Dt){L=Dt},setClear:function(Dt){It!==Dt&&(n.clearStencil(Dt),It=Dt)},reset:function(){L=!1,O=null,et=null,rt=null,ft=null,pt=null,Nt=null,ut=null,It=null}}}let r=new e,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,M=null,b=null,S=null,E=null,w=null,y=null,T=new Ct(0,0,0),N=0,D=!1,B=null,H=null,z=null,W=null,G=null,at=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,nt=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=nt>=1):Q.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=nt>=2);let ot=null,xt={},St=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),q=new Te().fromArray(St),_t=new Te().fromArray(kt);function Rt(L,O,et,rt){let ft=new Uint8Array(4),pt=n.createTexture();n.bindTexture(L,pt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<et;Nt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(O+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return pt}let zt={};zt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(n.DEPTH_TEST),a.setFunc(Js),ye(!1),ln(bl),bt(n.CULL_FACE),xe(Ss);function bt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Wt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function oe(L,O){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===O&&f[n.READ_FRAMEBUFFER]===O?!1:(n.bindFramebuffer(n.FRAMEBUFFER,O),f[n.DRAW_FRAMEBUFFER]=O,f[n.READ_FRAMEBUFFER]=O,!0):f[L]===O?!1:(n.bindFramebuffer(L,O),f[L]=O,!0)}function Vt(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function $t(L,O){let et=g,rt=!1;if(L){et=d.get(O),et===void 0&&(et=[],d.set(O,et));let ft=L.textures;if(et.length!==ft.length||et[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Nt=ft.length;pt<Nt;pt++)et[pt]=n.COLOR_ATTACHMENT0+pt;et.length=ft.length,rt=!0}}else et[0]!==n.BACK&&(et[0]=n.BACK,rt=!0);rt&&n.drawBuffers(et)}function ce(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let Ht={[Bn]:n.FUNC_ADD,[ru]:n.FUNC_SUBTRACT,[au]:n.FUNC_REVERSE_SUBTRACT};Ht[ou]=n.MIN,Ht[cu]=n.MAX;let le={[rs]:n.ZERO,[vi]:n.ONE,[lu]:n.SRC_COLOR,[Tl]:n.SRC_ALPHA,[mu]:n.SRC_ALPHA_SATURATE,[du]:n.DST_COLOR,[uu]:n.DST_ALPHA,[hu]:n.ONE_MINUS_SRC_COLOR,[Xr]:n.ONE_MINUS_SRC_ALPHA,[pu]:n.ONE_MINUS_DST_COLOR,[fu]:n.ONE_MINUS_DST_ALPHA,[gu]:n.CONSTANT_COLOR,[xu]:n.ONE_MINUS_CONSTANT_COLOR,[_u]:n.CONSTANT_ALPHA,[vu]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(L,O,et,rt,ft,pt,Nt,ut,It,Dt){if(L===Ss){p===!0&&(Wt(n.BLEND),p=!1);return}if(p===!1&&(bt(n.BLEND),p=!0),L!==ss){if(L!==m||Dt!==D){if((M!==Bn||E!==Bn)&&(n.blendEquation(n.FUNC_ADD),M=Bn,E=Bn),Dt)switch(L){case is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFunc(n.ONE,n.ONE);break;case Sl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:jt("WebGLState: Invalid blending: ",L);break}else switch(L){case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wl:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",L);break}b=null,S=null,w=null,y=null,T.set(0,0,0),N=0,m=L,D=Dt}return}ft=ft||O,pt=pt||et,Nt=Nt||rt,(O!==M||ft!==E)&&(n.blendEquationSeparate(Ht[O],Ht[ft]),M=O,E=ft),(et!==b||rt!==S||pt!==w||Nt!==y)&&(n.blendFuncSeparate(le[et],le[rt],le[pt],le[Nt]),b=et,S=rt,w=pt,y=Nt),(ut.equals(T)===!1||It!==N)&&(n.blendColor(ut.r,ut.g,ut.b,It),T.copy(ut),N=It),m=L,D=!1}function ne(L,O){L.side===ke?Wt(n.CULL_FACE):bt(n.CULL_FACE);let et=L.side===An;O&&(et=!et),ye(et),L.blending===is&&L.transparent===!1?xe(Ss):xe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ze(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):Wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(L){B!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),B=L)}function ln(L){L!==nu?(bt(n.CULL_FACE),L!==H&&(L===bl?n.cullFace(n.BACK):L===iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Wt(n.CULL_FACE),H=L}function Lt(L){L!==z&&(k&&n.lineWidth(L),z=L)}function ze(L,O,et){L?(bt(n.POLYGON_OFFSET_FILL),(W!==O||G!==et)&&(W=O,G=et,a.getReversed()&&(O=-O,et=-et),n.polygonOffset(O,et))):Wt(n.POLYGON_OFFSET_FILL)}function $e(L){L?bt(n.SCISSOR_TEST):Wt(n.SCISSOR_TEST)}function Ce(L){L===void 0&&(L=n.TEXTURE0+at-1),ot!==L&&(n.activeTexture(L),ot=L)}function Y(L,O,et){et===void 0&&(ot===null?et=n.TEXTURE0+at-1:et=ot);let rt=xt[et];rt===void 0&&(rt={type:void 0,texture:void 0},xt[et]=rt),(rt.type!==L||rt.texture!==O)&&(ot!==et&&(n.activeTexture(et),ot=et),n.bindTexture(L,O||zt[L]),rt.type=L,rt.texture=O)}function We(){let L=xt[ot];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function fe(){try{n.compressedTexImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Me(){try{n.compressedTexImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function At(){try{n.texSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function Re(){try{n.texSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function U(){try{n.texStorage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function C(){try{n.texStorage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function J(){try{n.texImage2D(...arguments)}catch(L){jt("WebGLState:",L)}}function mt(){try{n.texImage3D(...arguments)}catch(L){jt("WebGLState:",L)}}function ht(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function yt(L,O){h[L]!==O&&(n.pixelStorei(L,O),h[L]=O)}function wt(L){q.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function ct(L){_t.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),_t.copy(L))}function F(L,O){let et=l.get(O);et===void 0&&(et=new WeakMap,l.set(O,et));let rt=et.get(L);rt===void 0&&(rt=n.getUniformBlockIndex(O,L.name),n.uniformBlockBinding(O,rt,rt),et.set(L,rt))}function $(L,O,et){let ft=l.get(O).get(L);c[ft]!==et&&(n.bindBufferBase(n.UNIFORM_BUFFER,ft,et),c[ft]=et)}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ot=null,xt={},f={},c={},d=new WeakMap,g=[],x=null,p=!1,m=null,M=null,b=null,S=null,E=null,w=null,y=null,T=new Ct(0,0,0),N=0,D=!1,B=null,H=null,z=null,W=null,G=null,q.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Wt,bindFramebuffer:oe,getBoundFramebuffer:Vt,drawBuffers:$t,useProgram:ce,setBlending:xe,setMaterial:ne,setFlipSided:ye,setCullFace:ln,setLineWidth:Lt,setPolygonOffset:ze,setScissorTest:$e,activeTexture:Ce,bindTexture:Y,unbindTexture:We,compressedTexImage2D:fe,compressedTexImage3D:Me,texImage2D:J,texImage3D:mt,pixelStorei:yt,getParameter:ht,updateUBOMapping:F,uniformBlockBinding:$,texStorage2D:U,texStorage3D:C,texSubImage2D:At,texSubImage3D:Re,compressedTexSubImage2D:Xt,compressedTexSubImage3D:qt,scissor:wt,viewport:ct,reset:it}}function Sg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(U=>g.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return p?new OffscreenCanvas(U,C):Pr("canvas")}function M(U,C,J){let mt=1,ht=qt(U);if((ht.width>J||ht.height>J)&&(mt=J/Math.max(ht.width,ht.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let yt=Math.floor(mt*ht.width),wt=Math.floor(mt*ht.height);f===void 0&&(f=m(yt,wt));let ct=C?m(yt,wt):f;return ct.width=yt,ct.height=wt,ct.getContext("2d").drawImage(U,0,0,yt,wt),te("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+yt+"x"+wt+")."),ct}else return"data"in U&&te("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function b(U){return U.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function S(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(U,C,J,mt,ht,yt=!1){if(U!==null){if(n[U]!==void 0)return n[U];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let wt;mt&&(wt=t.get("EXT_texture_norm16"),wt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=C;if(C===n.RED&&(J===n.FLOAT&&(ct=n.R32F),J===n.HALF_FLOAT&&(ct=n.R16F),J===n.UNSIGNED_BYTE&&(ct=n.R8),J===n.UNSIGNED_SHORT&&wt&&(ct=wt.R16_EXT),J===n.SHORT&&wt&&(ct=wt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ct=n.R8UI),J===n.UNSIGNED_SHORT&&(ct=n.R16UI),J===n.UNSIGNED_INT&&(ct=n.R32UI),J===n.BYTE&&(ct=n.R8I),J===n.SHORT&&(ct=n.R16I),J===n.INT&&(ct=n.R32I)),C===n.RG&&(J===n.FLOAT&&(ct=n.RG32F),J===n.HALF_FLOAT&&(ct=n.RG16F),J===n.UNSIGNED_BYTE&&(ct=n.RG8),J===n.UNSIGNED_SHORT&&wt&&(ct=wt.RG16_EXT),J===n.SHORT&&wt&&(ct=wt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ct=n.RG8UI),J===n.UNSIGNED_SHORT&&(ct=n.RG16UI),J===n.UNSIGNED_INT&&(ct=n.RG32UI),J===n.BYTE&&(ct=n.RG8I),J===n.SHORT&&(ct=n.RG16I),J===n.INT&&(ct=n.RG32I)),C===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),J===n.UNSIGNED_INT&&(ct=n.RGB32UI),J===n.BYTE&&(ct=n.RGB8I),J===n.SHORT&&(ct=n.RGB16I),J===n.INT&&(ct=n.RGB32I)),C===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),J===n.UNSIGNED_INT&&(ct=n.RGBA32UI),J===n.BYTE&&(ct=n.RGBA8I),J===n.SHORT&&(ct=n.RGBA16I),J===n.INT&&(ct=n.RGBA32I)),C===n.RGB&&(J===n.UNSIGNED_SHORT&&wt&&(ct=wt.RGB16_EXT),J===n.SHORT&&wt&&(ct=wt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),C===n.RGBA){let F=yt?Ir:he.getTransfer(ht);J===n.FLOAT&&(ct=n.RGBA32F),J===n.HALF_FLOAT&&(ct=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ct=F===we?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&wt&&(ct=wt.RGBA16_EXT),J===n.SHORT&&wt&&(ct=wt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(U,C){let J;return U?C===null||C===oi||C===ws?J=n.DEPTH24_STENCIL8:C===zn?J=n.DEPTH32F_STENCIL8:C===or&&(J=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===oi||C===ws?J=n.DEPTH_COMPONENT24:C===zn?J=n.DEPTH_COMPONENT32F:C===or&&(J=n.DEPTH_COMPONENT16),J}function T(U,C){return b(U)===!0||U.isFramebufferTexture&&U.minFilter!==Oe&&U.minFilter!==Ve?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function N(U){let C=new WeakRef(U);i.get(U).__ref=C,g.add(C),x.register(U,C,C)}function D(U){let C=i.get(U).__ref;C!==void 0&&(g.delete(C),x.unregister(C))}function B(U){z(U.target)}function H(U){W(U.target)}function z(U){U.removeEventListener("dispose",B),D(U),at(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function W(U){U.removeEventListener("dispose",H),D(U),nt(U)}function G(){for(let U of g){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?W(C):z(C))}g.clear(),h.clear()}function at(U){let C=i.get(U);if(C.__webglInit===void 0)return;let J=U.source,mt=d.get(J);if(mt){let ht=mt[C.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&k(U),Object.keys(mt).length===0&&d.delete(J)}i.remove(U)}function k(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let J=U.source,mt=d.get(J);delete mt[C.__cacheKey],a.memory.textures--}function nt(U){let C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let J=U.depthTexture;if(J&&J.renderTarget===U&&z(J),U.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(C.__webglFramebuffer[ht]))for(let yt=0;yt<C.__webglFramebuffer[ht].length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[ht][yt]);else n.deleteFramebuffer(C.__webglFramebuffer[ht]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ht])}else{if(Array.isArray(C.__webglFramebuffer))for(let ht=0;ht<C.__webglFramebuffer.length;ht++)n.deleteFramebuffer(C.__webglFramebuffer[ht]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ht=0;ht<C.__webglColorRenderbuffer.length;ht++)C.__webglColorRenderbuffer[ht]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ht]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let mt=U.textures;for(let ht=0,yt=mt.length;ht<yt;ht++){let wt=i.get(mt[ht]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(mt[ht])}i.remove(U)}let Q=0;function ot(){Q=0}function xt(){return Q}function St(U){Q=U}function kt(){let U=Q;return U>=s.maxTextures&&te("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,U}function q(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function _t(U,C){let J=i.get(U);if(U.isVideoTexture&&Re(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){let mt=U.image;if(mt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(J,U,C);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+C)}function Rt(U,C){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){xe(J,U,C);return}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+C)}function zt(U,C){let J=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){xe(J,U,C);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+C)}function bt(U,C){let J=i.get(U);if(U.version>0&&J.__version!==U.version){ne(J,U,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+C)}let Wt={[mi]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[io]:n.MIRRORED_REPEAT},oe={[Oe]:n.NEAREST,[Co]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[bu]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},Vt={[Au]:n.NEVER,[Vl]:n.ALWAYS,[Eu]:n.LESS,[zl]:n.LEQUAL,[Cu]:n.EQUAL,[Gl]:n.GEQUAL,[Ru]:n.GREATER,[Iu]:n.NOTEQUAL};function $t(U,C){let J=C.magFilter,mt=C.minFilter;if(C.type===zn&&C.format!==gi&&C.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((J!==Oe||mt!==Oe&&mt!==Co)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Oe,mt=mt!==Oe&&mt!==Ve&&C.mipmaps.length>0?Co:Oe),n.texParameteri(U,n.TEXTURE_WRAP_S,Wt[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Wt[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Wt[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,oe[J]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,oe[mt]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Vt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Oe||C.minFilter!==Dl&&C.minFilter!==dn||C.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ce(U,C){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",B),N(C));let mt=C.source,ht=d.get(mt);ht===void 0&&(ht={},d.set(mt,ht));let yt=q(C);if(yt!==U.__cacheKey){ht[yt]===void 0&&(ht[yt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ht[yt].usedTimes++;let wt=ht[U.__cacheKey];wt!==void 0&&(ht[U.__cacheKey].usedTimes--,wt.usedTimes===0&&k(C)),U.__cacheKey=yt,U.__webglTexture=ht[yt].texture}return J}function Ht(U,C,J){return Math.floor(Math.floor(U/J)/C)}function le(U,C,J,mt){let yt=U.updateRanges;if(yt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,J,mt,C.data);else{yt.sort((it,L)=>it.start-L.start);let wt=0;for(let it=1;it<yt.length;it++){let L=yt[wt],O=yt[it],et=L.start+L.count,rt=Ht(O.start,C.width,4),ft=Ht(L.start,C.width,4);O.start<=et+1&&rt===ft&&Ht(O.start+O.count-1,C.width,4)===rt?L.count=Math.max(L.count,O.start+O.count-L.start):(++wt,yt[wt]=O)}yt.length=wt+1;let ct=e.getParameter(n.UNPACK_ROW_LENGTH),F=e.getParameter(n.UNPACK_SKIP_PIXELS),$=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let it=0,L=yt.length;it<L;it++){let O=yt[it],et=Math.floor(O.start/4),rt=Math.ceil(O.count/4),ft=et%C.width,pt=Math.floor(et/C.width),Nt=rt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(n.TEXTURE_2D,0,ft,pt,Nt,ut,J,mt,C.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ct),e.pixelStorei(n.UNPACK_SKIP_PIXELS,F),e.pixelStorei(n.UNPACK_SKIP_ROWS,$)}}function xe(U,C,J){let mt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(mt=n.TEXTURE_3D);let ht=ce(U,C),yt=C.source;e.bindTexture(mt,U.__webglTexture,n.TEXTURE0+J);let wt=i.get(yt);if(yt.version!==wt.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ut=he.getPrimaries(he.workingColorSpace),It=C.colorSpace===Vn?null:he.getPrimaries(C.colorSpace),Dt=C.colorSpace===Vn||ut===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let F=M(C.image,!1,s.maxTextureSize);F=Xt(C,F);let $=r.convert(C.format,C.colorSpace),it=r.convert(C.type),L=w(C.internalFormat,$,it,C.normalized,C.colorSpace,C.isVideoTexture);$t(mt,C);let O,et=C.mipmaps,rt=C.isVideoTexture!==!0,ft=wt.__version===void 0||ht===!0,pt=yt.dataReady,Nt=T(C,F);if(C.isDepthTexture)L=y(C.format===Mi,C.type),ft&&(rt?e.texStorage2D(n.TEXTURE_2D,1,L,F.width,F.height):e.texImage2D(n.TEXTURE_2D,0,L,F.width,F.height,0,$,it,null));else if(C.isDataTexture)if(et.length>0){rt&&ft&&e.texStorage2D(n.TEXTURE_2D,Nt,L,et[0].width,et[0].height);for(let ut=0,It=et.length;ut<It;ut++)O=et[ut],rt?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,$,it,O.data):e.texImage2D(n.TEXTURE_2D,ut,L,O.width,O.height,0,$,it,O.data);C.generateMipmaps=!1}else rt?(ft&&e.texStorage2D(n.TEXTURE_2D,Nt,L,F.width,F.height),pt&&le(C,F,$,it)):e.texImage2D(n.TEXTURE_2D,0,L,F.width,F.height,0,$,it,F.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){rt&&ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,L,et[0].width,et[0].height,F.depth);for(let ut=0,It=et.length;ut<It;ut++)if(O=et[ut],C.format!==rn)if($!==null)if(rt){if(pt)if(C.layerUpdates.size>0){let Dt=Kl(O.width,O.height,C.format,C.type);for(let Z of C.layerUpdates){let Zt=O.data.subarray(Z*Dt/O.data.BYTES_PER_ELEMENT,(Z+1)*Dt/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,Z,O.width,O.height,1,$,Zt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,O.width,O.height,F.depth,$,O.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,L,O.width,O.height,F.depth,0,O.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,O.width,O.height,F.depth,$,it,O.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,L,O.width,O.height,F.depth,0,$,it,O.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{rt&&ft&&e.texStorage2D(n.TEXTURE_2D,Nt,L,et[0].width,et[0].height);for(let ut=0,It=et.length;ut<It;ut++)O=et[ut],C.format!==rn?$!==null?rt?pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,$,O.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,L,O.width,O.height,0,O.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,O.width,O.height,$,it,O.data):e.texImage2D(n.TEXTURE_2D,ut,L,O.width,O.height,0,$,it,O.data)}else if(C.isDataArrayTexture)if(rt){if(ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,L,F.width,F.height,F.depth),pt)if(C.layerUpdates.size>0){let ut=Kl(F.width,F.height,C.format,C.type);for(let It of C.layerUpdates){let Dt=F.data.subarray(It*ut/F.data.BYTES_PER_ELEMENT,(It+1)*ut/F.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,F.width,F.height,1,$,it,Dt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,$,it,F.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,F.width,F.height,F.depth,0,$,it,F.data);else if(C.isData3DTexture)rt?(ft&&e.texStorage3D(n.TEXTURE_3D,Nt,L,F.width,F.height,F.depth),pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,$,it,F.data)):e.texImage3D(n.TEXTURE_3D,0,L,F.width,F.height,F.depth,0,$,it,F.data);else if(C.isFramebufferTexture){if(ft)if(rt)e.texStorage2D(n.TEXTURE_2D,Nt,L,F.width,F.height);else{let ut=F.width,It=F.height;for(let Dt=0;Dt<Nt;Dt++)e.texImage2D(n.TEXTURE_2D,Dt,L,ut,It,0,$,it,null),ut>>=1,It>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==ut){ut.appendChild(F),h.add(C),ut.onpaint=Zt=>{let de=Zt.changedElements;for(let gt of h)de.includes(gt.image)&&(gt.needsUpdate=!0)},ut.requestPaint();return}let It;try{It=ut.getElementImageDefaultSize(F)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;ut.requestPaint();return}let Dt=Math.ceil(It.width),Z=Math.ceil(It.height);if(Dt===0||Z===0)return;(ft||U.__width!==Dt||U.__height!==Z)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Dt,Z,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Dt,U.__height=Z),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:Dt,height:Z}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&ft){let ut=qt(et[0]);e.texStorage2D(n.TEXTURE_2D,Nt,L,ut.width,ut.height)}for(let ut=0,It=et.length;ut<It;ut++)O=et[ut],rt?pt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,$,it,O):e.texImage2D(n.TEXTURE_2D,ut,L,$,it,O);C.generateMipmaps=!1}else if(rt){if(ft){let ut=qt(F);e.texStorage2D(n.TEXTURE_2D,Nt,L,ut.width,ut.height)}pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$,it,F)}else e.texImage2D(n.TEXTURE_2D,0,L,$,it,F);b(C)&&C.mipmapsAutoUpdate===!0&&S(mt),wt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ne(U,C,J){if(C.image.length!==6)return;let mt=ce(U,C),ht=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+J);let yt=i.get(ht);if(ht.version!==yt.__version||mt===!0){e.activeTexture(n.TEXTURE0+J);let wt=he.getPrimaries(he.workingColorSpace),ct=C.colorSpace===Vn?null:he.getPrimaries(C.colorSpace),F=C.colorSpace===Vn||wt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let $=C.isCompressedTexture||C.image[0].isCompressedTexture,it=C.image[0]&&C.image[0].isDataTexture,L=[];for(let Z=0;Z<6;Z++)!$&&!it?L[Z]=M(C.image[Z],!0,s.maxCubemapSize):L[Z]=it?C.image[Z].image:C.image[Z],L[Z]=Xt(C,L[Z]);let O=L[0],et=r.convert(C.format,C.colorSpace),rt=r.convert(C.type),ft=w(C.internalFormat,et,rt,C.normalized,C.colorSpace),pt=C.isVideoTexture!==!0,Nt=yt.__version===void 0||mt===!0,ut=ht.dataReady,It=T(C,O);$t(n.TEXTURE_CUBE_MAP,C);let Dt;if(C.isDepthTexture){if(ft=y(C.format===Mi,C.type),Nt)if(pt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ft,O.width,O.height);else for(let Z=0;Z<6;Z++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ft,O.width,O.height,0,et,rt,null)}else if($){pt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ft,O.width,O.height);for(let Z=0;Z<6;Z++){Dt=L[Z].mipmaps;for(let Zt=0;Zt<Dt.length;Zt++){let de=Dt[Zt];C.format!==rn?et!==null?pt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt,0,0,de.width,de.height,et,de.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt,ft,de.width,de.height,0,de.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt,0,0,de.width,de.height,et,rt,de.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt,ft,de.width,de.height,0,et,rt,de.data)}}}else{if(Dt=C.mipmaps,pt&&Nt){Dt.length>0&&It++;let Z=qt(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,ft,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){pt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,L[Z].width,L[Z].height,et,rt,L[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ft,L[Z].width,L[Z].height,0,et,rt,L[Z].data);for(let Zt=0;Zt<Dt.length;Zt++){let gt=Dt[Zt].image[Z].image;pt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt+1,0,0,gt.width,gt.height,et,rt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt+1,ft,gt.width,gt.height,0,et,rt,gt.data)}}else{pt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,et,rt,L[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ft,et,rt,L[Z]);for(let Zt=0;Zt<Dt.length;Zt++){let de=Dt[Zt];pt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt+1,0,0,et,rt,de.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt+1,ft,et,rt,de.image[Z])}}}b(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),yt.__version=ht.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ye(U,C,J,mt,ht,yt){let wt=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),F=w(J.internalFormat,wt,ct,J.normalized,J.colorSpace),$=i.get(C),it=i.get(J);if(it.__renderTarget=C,!$.__hasExternalTextures){let L=Math.max(1,C.width>>yt),O=Math.max(1,C.height>>yt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,yt,F,L,O,C.depth,0,wt,ct,null):e.texImage2D(ht,yt,F,L,O,0,wt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),At(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ht,it.__webglTexture,0,Me(C)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,ht,it.__webglTexture,yt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ln(U,C,J){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let mt=C.depthTexture,ht=mt&&mt.isDepthTexture?mt.type:null,yt=y(C.stencilBuffer,ht),wt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(C),yt,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(C),yt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,yt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,U)}else{let mt=C.textures;for(let ht=0;ht<mt.length;ht++){let yt=mt[ht],wt=r.convert(yt.format,yt.colorSpace),ct=r.convert(yt.type),F=w(yt.internalFormat,wt,ct,yt.normalized,yt.colorSpace);At(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(C),F,C.width,C.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(C),F,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,F,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Lt(U,C,J){let mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(C.depthTexture);ht.__renderTarget=C;let yt=mt?C.depthTexture.image[0]:C.depthTexture.image;(!ht.__webglTexture||yt.width!==C.width||yt.height!==C.height)&&(yt.width=C.width,yt.height=C.height,C.depthTexture.needsUpdate=!0),mt?bt(C.depthTexture,0):_t(C.depthTexture,0);let wt=ht.__webglTexture,ct=Me(C),F=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,$=C.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===gi)At(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,F,wt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,$,F,wt,0);else if(C.depthTexture.format===Mi)At(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,F,wt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,$,F,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(U){let C=i.get(U),J=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let mt=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),mt){let ht=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,mt.removeEventListener("dispose",ht)};mt.addEventListener("dispose",ht),C.__depthDisposeCallback=ht}C.__boundDepthTexture=mt}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(J)for(let mt=0;mt<6;mt++)Lt(C.__webglFramebuffer[mt],U,mt);else U.texture.mipmaps.length>0?Lt(C.__webglFramebuffer[0],U,0):Lt(C.__webglFramebuffer,U,0);else if(J){C.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[mt]),C.__webglDepthbuffer[mt]===void 0)C.__webglDepthbuffer[mt]=n.createRenderbuffer(),ln(C.__webglDepthbuffer[mt],U,!1);else{let ht=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,yt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ln(C.__webglDepthbuffer,U,!1);else{let ht=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,yt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,yt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(U,C,J){let mt=i.get(U);C!==void 0&&ye(mt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&ze(U)}function Ce(U){let C=U.texture,J=i.get(U),mt=i.get(C);U.addEventListener("dispose",H),N(U);let ht=U.textures,yt=U.isWebGLCubeRenderTarget===!0,wt=ht.length>1;if(wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=C.version,a.memory.textures++),yt){J.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(C.mipmaps.length>0){J.__webglFramebuffer[ct]=[];for(let F=0;F<C.mipmaps.length;F++)J.__webglFramebuffer[ct][F]=n.createFramebuffer()}else J.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(C.mipmaps.length>0){J.__webglFramebuffer=[];for(let ct=0;ct<C.mipmaps.length;ct++)J.__webglFramebuffer[ct]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(wt)for(let ct=0,F=ht.length;ct<F;ct++){let $=i.get(ht[ct]);$.__webglTexture===void 0&&($.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&At(U)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ct=0;ct<ht.length;ct++){let F=ht[ct];J.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[ct]);let $=r.convert(F.format,F.colorSpace),it=r.convert(F.type),L=w(F.internalFormat,$,it,F.normalized,F.colorSpace,U.isXRRenderTarget===!0),O=Me(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,O,L,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,J.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ln(J.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(yt){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),$t(n.TEXTURE_CUBE_MAP,C);for(let ct=0;ct<6;ct++)if(C.mipmaps.length>0)for(let F=0;F<C.mipmaps.length;F++)ye(J.__webglFramebuffer[ct][F],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,F);else ye(J.__webglFramebuffer[ct],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);b(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ct=0,F=ht.length;ct<F;ct++){let $=ht[ct],it=i.get($),L=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(L=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,it.__webglTexture),$t(L,$),ye(J.__webglFramebuffer,U,$,n.COLOR_ATTACHMENT0+ct,L,0),b($)&&S(L)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ct=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,mt.__webglTexture),$t(ct,C),C.mipmaps.length>0)for(let F=0;F<C.mipmaps.length;F++)ye(J.__webglFramebuffer[F],U,C,n.COLOR_ATTACHMENT0,ct,F);else ye(J.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,ct,0);b(C)?S(ct):C.mipmaps.length>0&&n.texParameteri(ct,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&ze(U)}function Y(U){let C=U.textures;for(let J=0,mt=C.length;J<mt;J++){let ht=C[J];if(b(ht)&&ht.mipmapsAutoUpdate===!0){let yt=E(U),wt=i.get(ht).__webglTexture;e.bindTexture(yt,wt),S(yt),e.unbindTexture()}}}let We=[];function fe(U){if(U.samples>0){if(At(U)===!1){let C=U.textures,J=U.width,mt=U.height,ht=n.COLOR_BUFFER_BIT,yt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(U),ct=C.length>1;if(ct)for(let $=0;$<C.length;$++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let $=0;$<C.length;$++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[$]);let it=i.get(C[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,J,mt,0,0,J,mt,ht,n.NEAREST),c===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+$),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&We.push(yt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let $=0;$<C.length;$++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,wt.__webglColorRenderbuffer[$]);let it=i.get(C[$]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Me(U){return Math.min(s.maxSamples,U.samples)}function At(U){let C=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Re(U){let C=a.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function Xt(U,C){let J=U.colorSpace,mt=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Rr&&J!==Vn&&(he.getTransfer(J)===we?(mt!==rn||ht!==Pn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",J)),C}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=kt,this.resetTextureUnits=ot,this.getTextureUnits=xt,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=Rt,this.setTexture3D=zt,this.setTextureCube=bt,this.rebindTextures=$e,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=At,this.dispose=G}function wg(n,t){function e(i,s=Vn){let r,a=he.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Io)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Po)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ul)return n.BYTE;if(i===Nl)return n.SHORT;if(i===or)return n.UNSIGNED_SHORT;if(i===Ro)return n.INT;if(i===oi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Ol)return n.ALPHA;if(i===Bl)return n.RGB;if(i===rn)return n.RGBA;if(i===gi)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===Lo)return n.RED;if(i===Do)return n.RED_INTEGER;if(i===os)return n.RG;if(i===Uo)return n.RG_INTEGER;if(i===No)return n.RGBA_INTEGER;if(i===Kr||i===jr||i===Jr||i===$r)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fo||i===ko||i===Oo||i===Bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zo||i===Go||i===Vo||i===Ho||i===Wo||i===Qr||i===Xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zo||i===Go)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ho)return r.COMPRESSED_R11_EAC;if(i===Wo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qr)return r.COMPRESSED_RG11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qo||i===Yo||i===Zo||i===Ko||i===jo||i===Jo||i===$o||i===Qo||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ko)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$o)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qo)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ec)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ic)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rc)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===oc||i===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lc||i===hc||i===ta||i===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new rh,m={},M=e.getContextAttributes(),b=null,S=null,E=[],w=[],y=new ie,T=null,N=null,D=new nn;D.viewport=new Te;let B=new nn;B.viewport=new Te;let H=[D,B],z=new Ao,W=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let _t=E[q];return _t===void 0&&(_t=new er,E[q]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(q){let _t=E[q];return _t===void 0&&(_t=new er,E[q]=_t),_t.getGripSpace()},this.getHand=function(q){let _t=E[q];return _t===void 0&&(_t=new er,E[q]=_t),_t.getHandSpace()};function at(q){let _t=w.indexOf(q.inputSource);if(_t===-1)return;let Rt=E[_t];Rt!==void 0&&(Rt.update(q.inputSource,q.frame,l||a),Rt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",nt);for(let q=0;q<E.length;q++){let _t=w[q];_t!==null&&(w[q]=null,E[q].disconnect(_t))}W=null,G=null,p.reset();for(let q in m)delete m[q];if(t.setRenderTarget(b),d=null,f=null,h=null,s=null,S=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(y.width,y.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",k),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,zt=null,bt=null;M.depth&&(bt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=M.stencil?Mi:gi,zt=M.stencil?ws:oi);let Wt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new Nn(f.textureWidth,f.textureHeight,{format:rn,type:Pn,depthTexture:new Ui(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Nn(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(q){for(let _t=0;_t<q.removed.length;_t++){let Rt=q.removed[_t],zt=w.indexOf(Rt);zt>=0&&(w[zt]=null,E[zt].disconnect(Rt))}for(let _t=0;_t<q.added.length;_t++){let Rt=q.added[_t],zt=w.indexOf(Rt);if(zt===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=w.length){w.push(Rt),zt=Wt;break}else if(w[Wt]===null){w[Wt]=Rt,zt=Wt;break}if(zt===-1)break}let bt=E[zt];bt&&bt.connect(Rt)}}function Q(q,_t){_t===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(_t.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let _t=q.near,Rt=q.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(Rt=p.depthFar)),z.near=B.near=D.near=_t,z.far=B.far=D.far=Rt,(W!==z.near||G!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,G=z.far),z.layers.mask=q.layers.mask|6,D.layers.mask=z.layers.mask&-5,B.layers.mask=z.layers.mask&-3;let zt=q.parent,bt=z.cameras;Q(z,zt);for(let Wt=0;Wt<bt.length;Wt++)Q(bt[Wt],zt);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),ot(q,z,zt)};function ot(q,_t,Rt){Rt===null?q.matrix.copy(_t.matrixWorld):(q.matrix.copy(Rt.matrixWorld),q.matrix.invert(),q.matrix.multiply(_t.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(_t.projectionMatrix),q.projectionMatrixInverse.copy(_t.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ro*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(q){return m[q]};let xt=null;function St(q,_t){if(u=_t.getViewerPose(l||a),g=_t,u!==null){let Rt=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let zt=!1;Rt.length!==z.cameras.length&&(z.cameras.length=0,zt=!0);for(let Vt=0;Vt<Rt.length;Vt++){let $t=Rt[Vt],ce=null;if(d!==null)ce=d.getViewport($t);else{let le=h.getViewSubImage(f,$t);ce=le.viewport,Vt===0&&(t.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(S))}let Ht=H[Vt];Ht===void 0&&(Ht=new nn,Ht.layers.enable(Vt),Ht.viewport=new Te,H[Vt]=Ht),Ht.matrix.fromArray($t.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray($t.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Vt===0&&(z.matrix.copy(Ht.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),zt===!0&&z.cameras.push(Ht)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Vt=h.getDepthInformation(Rt[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<Rt.length;Vt++){let $t=Rt[Vt].camera;if($t){let ce=m[$t];ce||(ce=new Or,m[$t]=ce);let Ht=h.getCameraImage($t);ce.sourceTexture=Ht}}}}for(let Rt=0;Rt<E.length;Rt++){let zt=w[Rt],bt=E[Rt];zt!==null&&bt!==void 0&&bt.update(zt,_t,l||a)}xt&&xt(q,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),g=null}let kt=new cf;kt.setAnimationLoop(St),this.setAnimationLoop=function(q){xt=q},this.dispose=function(){}}},Eg=new re,_f=new Jt;_f.set(-1,0,0,0,1,0,0,0,1);function Cg(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ql(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,b,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,S=M.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_f),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=b*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rg(n,t,e,i){let s={},r={};function a(M,b){let S=b.program;i.uniformBlockBinding(M,S,s[M.id])}function o(M,b){let S=s[M.id];S===void 0&&(g(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",p));let E=b.program;i.updateUBOMapping(M,E);let w=t.render.frame;r[M.id]!==w&&(l(M),r[M.id]=w)}function c(M){let b=n.createBuffer(),S=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(M){let b=s[M.id],S=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,y=S.length;w<y;w++){let T=S[w];if(Array.isArray(T))for(let N=0,D=T.length;N<D;N++)u(T[N],w,N,E);else u(T,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,b,S,E){if(f(M,b,S,E)===!0){let w=M.__offset,y=M.value;if(Array.isArray(y)){let T=0;for(let N=0;N<y.length;N++){let D=y[N],B=x(D,!0);h(D,M.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function h(M,b,S){typeof M=="number"||typeof M=="boolean"?b[S]=M:M.isMatrix3?(b[S]=M.elements[0],b[S+1]=M.elements[1],b[S+2]=M.elements[2],b[S+3]=0,b[S+4]=M.elements[3],b[S+5]=M.elements[4],b[S+6]=M.elements[5],b[S+7]=0,b[S+8]=M.elements[6],b[S+9]=M.elements[7],b[S+10]=M.elements[8],b[S+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-S),S):M.toArray(b,S)}function f(M,b,S,E){let w=M.value,y=b+"_"+S;if(Array.isArray(w)){E[y]===void 0&&(E[y]=[]);let T=E[y],N=!1;for(let D=0;D<w.length;D++)d(w[D],T,D)===!0&&(N=!0);return N}return d(w,E,y)}function d(M,b,S){if(b[S]===void 0)return typeof M=="number"||typeof M=="boolean"?b[S]=M:ArrayBuffer.isView(M)?b[S]=M.slice():b[S]=M.clone(),!0;{let E=b[S];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let b=M.uniforms,S=0,E=16;for(let y=0,T=b.length;y<T;y++){let N=Array.isArray(b[y])?b[y]:[b[y]];for(let D=0,B=N.length;D<B;D++){let H=N[D],z=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(b[y])||Array.isArray(H.value),G=S;for(let k=0,nt=z.length;k<nt;k++){let Q=z[k],ot=x(Q,W),xt=S%E,St=xt%ot.boundary,kt=xt+St;S+=St,kt!==0&&E-kt<ot.storage&&(S+=E-kt),k===0&&(G=S),S+=ot.storage}let at=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new at((S-G)/Float32Array.BYTES_PER_ELEMENT),H.__offset=G}}let w=S%E;return w>0&&(S+=E-w),M.__size=S,M.__cache={},this}function x(M,b){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):te("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(M){let b=M.target;b.removeEventListener("dispose",p),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function Pg(){return bi===null&&(bi=new vs(Ig,16,16,os,Gn),bi.name="DFG_LUT",bi.minFilter=Ve,bi.magFilter=Ve,bi.wrapS=di,bi.wrapT=di,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var vc=class{constructor(t={}){let{canvas:e=Lu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let x=d,p=new Set([No,Uo,Do]),m=new Set([Pn,oi,or,ws,Io,Po]),M=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,y=[],T=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,H=null,z=null,W=null,G=null;this._outputColorSpace=en;let at=0,k=0,nt=null,Q=-1,ot=null,xt=new Te,St=new Te,kt=null,q=new Ct(0),_t=0,Rt=e.width,zt=e.height,bt=1,Wt=null,oe=null,Vt=new Te(0,0,Rt,zt),$t=new Te(0,0,Rt,zt),ce=!1,Ht=new Ji,le=new uo,xe=!1,ne=!1,ye=new re,ln=new j,Lt=new Te,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Ce(){return nt===null?bt:1}let Y=i;function We(v,A){return e.getContext(v,A)}let fe,Me,At,Re,Xt,qt,U,C,J,mt,ht,yt,wt,ct,F,$,it,L,O,et,rt,ft,pt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Z,!1),Y===null){let A="webgl2";if(Y=We(A,v),Y===null)throw We(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(v){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),jt("WebGLRenderer: "+v.message),v}function Nt(){fe=new V0(Y),fe.init(),rt=new wg(Y,fe),Me=new P0(Y,fe,t,rt),At=new bg(Y,fe),Me.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),z=Y.createFramebuffer(),W=Y.createFramebuffer(),G=Y.createFramebuffer(),Re=new X0(Y),Xt=new cg,qt=new Sg(Y,fe,At,Xt,Me,rt,Re),U=new G0(D),C=new Wd(Y),ft=new R0(Y,C),J=new H0(Y,C,Re,ft),mt=new Y0(Y,J,C,ft,Re),L=new q0(Y,Me,qt),F=new L0(Xt),ht=new og(D,U,fe,Me,ft,F),yt=new Cg(D,Xt),wt=new hg,ct=new gg(fe),it=new C0(D,U,At,mt,g,c),$=new Mg(D,mt,Me),pt=new Rg(Y,Re,Me,At),O=new I0(Y,fe,Re),et=new W0(Y,fe,Re),Re.programs=ht.programs,D.capabilities=Me,D.extensions=fe,D.properties=Xt,D.renderLists=wt,D.shadowMap=$,D.state=At,D.info=Re}x!==Pn&&(N=new K0(x,e.width,e.height,o,s,r));let ut=new ah(D,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let v=fe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=fe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(v){v===void 0||v===bt||(bt=v,this.setSize(Rt,zt,!1))},this.getSize=function(v){return v.set(Rt,zt)},this.setSize=function(v,A,I=!0){if(ut.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=v,zt=A,e.width=Math.floor(v*bt),e.height=Math.floor(A*bt),I===!0&&(e.style.width=v+"px",e.style.height=A+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,A)},this.getDrawingBufferSize=function(v){return v.set(Rt*bt,zt*bt).floor()},this.setDrawingBufferSize=function(v,A,I){Rt=v,zt=A,bt=I,e.width=Math.floor(v*I),e.height=Math.floor(A*I),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,v,A)},this.setEffects=function(v){if(x===Pn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let A=0;A<v.length;A++)if(v[A].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(xt)},this.getViewport=function(v){return v.copy(Vt)},this.setViewport=function(v,A,I,R){v.isVector4?Vt.set(v.x,v.y,v.z,v.w):Vt.set(v,A,I,R),At.viewport(xt.copy(Vt).multiplyScalar(Ce()).round())},this.getScissor=function(v){return v.copy($t)},this.setScissor=function(v,A,I,R){v.isVector4?$t.set(v.x,v.y,v.z,v.w):$t.set(v,A,I,R),At.scissor(St.copy($t).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(v){At.setScissorTest(ce=v)},this.setOpaqueSort=function(v){Wt=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(v=!0,A=!0,I=!0){let R=0;if(v){let P=!1;if(nt!==null){let V=nt.texture.format;P=p.has(V)}if(P){let V=nt.texture.type,tt=m.has(V),K=it.getClearColor(),st=it.getClearAlpha(),dt=K.r,Pt=K.g,Ft=K.b;tt?(M[0]=dt,M[1]=Pt,M[2]=Ft,M[3]=st,Y.clearBufferuiv(Y.COLOR,0,M)):(b[0]=dt,b[1]=Pt,b[2]=Ft,b[3]=st,Y.clearBufferiv(Y.COLOR,0,b))}else R|=Y.COLOR_BUFFER_BIT}A&&(R|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),I&&(R|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&Y.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Z,!1),N!==null&&N.dispose(),it.dispose(),wt.dispose(),ct.dispose(),qt.dispose(),Xt.dispose(),U.dispose(),mt.dispose(),J.dispose(),ft.dispose(),pt.dispose(),ht.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ot),ut.removeEventListener("sessionend",pe),_e.stop()};function It(v){v.preventDefault(),Wl("WebGLRenderer: Context Lost."),B=!0}function Dt(){Wl("WebGLRenderer: Context Restored."),B=!1;let v=Re.autoReset,A=$.enabled,I=$.autoUpdate,R=$.needsUpdate,P=$.type;Nt(),Re.autoReset=v,$.enabled=A,$.autoUpdate=I,$.needsUpdate=R,$.type=P}function Z(v){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Zt(v){let A=v.target;A.removeEventListener("dispose",Zt),de(A)}function de(v){gt(v),Xt.remove(v)}function gt(v){let A=Xt.get(v).programs;A!==void 0&&(A.forEach(function(I){ht.releaseProgram(I)}),(v.isShaderMaterial||v.isNodeMaterial)&&ht.releaseShaderCache(v))}this.renderBufferDirect=function(v,A,I,R,P,V){A===null&&(A=ze);let tt=P.isMesh&&P.matrixWorld.determinantAffine()<0,K=va(v,A,I,R,P);At.setMaterial(R,tt);let st=I.index,dt=1;if(R.wireframe===!0){if(st=J.getWireframeAttribute(I),st===void 0)return;dt=2}let Pt=I.drawRange,Ft=I.attributes.position,lt=Pt.start*dt,vt=(Pt.start+Pt.count)*dt;V!==null&&(lt=Math.max(lt,V.start*dt),vt=Math.min(vt,(V.start+V.count)*dt)),st!==null?(lt=Math.max(lt,0),vt=Math.min(vt,st.count)):Ft!=null&&(lt=Math.max(lt,0),vt=Math.min(vt,Ft.count));let Yt=vt-lt;if(Yt<0||Yt===1/0)return;ft.setup(P,R,K,I,st);let Qt,Kt=O;if(st!==null&&(Qt=C.get(st),Kt=et,Kt.setIndex(Qt)),P.isMesh)R.wireframe===!0?(At.setLineWidth(R.wireframeLinewidth*Ce()),Kt.setMode(Y.LINES)):Kt.setMode(Y.TRIANGLES);else if(P.isLine){let Ge=R.linewidth;Ge===void 0&&(Ge=1),At.setLineWidth(Ge*Ce()),P.isLineSegments?Kt.setMode(Y.LINES):P.isLineLoop?Kt.setMode(Y.LINE_LOOP):Kt.setMode(Y.LINE_STRIP)}else P.isPoints?Kt.setMode(Y.POINTS):P.isSprite&&Kt.setMode(Y.TRIANGLES);if(P.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Kt.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let Ge=P._multiDrawStarts,Bt=P._multiDrawCounts,hn=P._multiDrawCount,be=st?C.get(st).bytesPerElement:1,hs=Xt.get(R).currentProgram.getUniforms();for(let _n=0;_n<hn;_n++)hs.setValue(Y,"_gl_DrawID",_n),Kt.render(Ge[_n]/be,Bt[_n])}else if(P.isInstancedMesh)Kt.renderInstances(lt,Yt,P.count);else if(I.isInstancedBufferGeometry){let Ge=I._maxInstanceCount!==void 0?I._maxInstanceCount:1/0,Bt=Math.min(I.instanceCount,Ge);Kt.renderInstances(lt,Yt,Bt)}else Kt.render(lt,Yt)};function Et(v,A,I,R){H!==null&&v.isNodeMaterial&&H.setObject(R,v),xe===!0&&F.setState(v,I,!1),v.transparent===!0&&v.side===ke&&v.forceSinglePass===!1?(v.side=An,v.needsUpdate=!0,Ei(v,A,R),v.side=ns,v.needsUpdate=!0,Ei(v,A,R),v.side=ke):Ei(v,A,R)}this.compile=function(v,A,I=null){I===null&&(I=v),H!==null&&H.renderStart(v,A,I),w=ct.get(I),w.init(A),T.push(w),I.traverseVisible(function(P){P.isLight&&P.layers.test(A.layers)&&(w.pushLight(P),P.castShadow&&w.pushShadow(P))}),v!==I&&v.traverseVisible(function(P){P.isLight&&P.layers.test(A.layers)&&(w.pushLight(P),P.castShadow&&w.pushShadow(P))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),ne=this.localClippingEnabled,xe=F.init(this.clippingPlanes,ne),xe===!0&&F.setGlobalState(this.clippingPlanes,A),H!==null&&$.render(w.state.shadowsArray,I,A);let R=new Set;return v.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let V=P.material;if(V)if(Array.isArray(V))for(let tt=0;tt<V.length;tt++){let K=V[tt];Et(K,I,A,P),R.add(K)}else Et(V,I,A,P),R.add(V)}),w=T.pop(),H!==null&&H.renderEnd(),R},this.compileAsync=function(v,A,I=null){let R=this.compile(v,A,I);return new Promise(P=>{function V(){if(R.forEach(function(tt){let st=Xt.get(tt).currentProgram;(st===void 0||st.isReady())&&R.delete(tt)}),R.size===0){P(v);return}setTimeout(V,10)}fe.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Tt=null;function Gt(v){Tt&&Tt(v)}function Ot(){_e.stop()}function pe(){_e.start()}let _e=new cf;_e.setAnimationLoop(Gt),typeof self<"u"&&_e.setContext(self),this.setAnimationLoop=function(v){Tt=v,ut.setAnimationLoop(v),v===null?_e.stop():_e.start()},ut.addEventListener("sessionstart",Ot),ut.addEventListener("sessionend",pe),this.render=function(v,A){if(A!==void 0&&A.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(v,A);let I=ut.enabled===!0&&ut.isPresenting===!0,R=N!==null&&(nt===null||I)&&N.begin(D,nt);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(A),A=ut.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,A,nt),w=ct.get(v,T.length),w.init(A),w.state.textureUnits=qt.getTextureUnits(),T.push(w),ye.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?le.setFromArrayCamera(A):Ht.setFromProjectionMatrix(ye,Zn,A.reversedDepth),ne=this.localClippingEnabled,xe=F.init(this.clippingPlanes,ne),E=wt.get(v,y.length),E.init(),y.push(E),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let tt=D.xr.getDepthSensingMesh();tt!==null&&gn(tt,A,-1/0,D.sortObjects)}gn(v,A,0,D.sortObjects),E.finish(),H!==null&&H.updateLights(w.state.lightsArray),D.sortObjects===!0&&E.sort(Wt,oe),$e=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,$e&&it.addToRenderList(E,v),this.info.autoReset===!0&&this.info.reset(),xe===!0&&F.beginShadows();let P=w.state.shadowsArray;if($.render(P,v,A),xe===!0&&F.endShadows(),(R&&N.hasRenderPass())===!1){let tt=E.opaque,K=E.transmissive;if(w.setupLights(),A.isArrayCamera){let st=A.cameras;if(K.length>0)for(let dt=0,Pt=st.length;dt<Pt;dt++){let Ft=st[dt];Qe(tt,K,v,Ft)}$e&&it.render(v);for(let dt=0,Pt=st.length;dt<Pt;dt++){let Ft=st[dt];Ln(E,v,Ft,Ft.viewport)}}else K.length>0&&Qe(tt,K,v,A),$e&&it.render(v),Ln(E,v,A)}nt!==null&&k===0&&(qt.updateMultisampleRenderTarget(nt),qt.updateRenderTargetMipmap(nt)),R&&N.end(D),v.isScene===!0&&v.onAfterRender(D,v,A),ft.resetDefaultState(),Q=-1,ot=null,T.pop(),T.length>0?(w=T[T.length-1],qt.setTextureUnits(w.state.textureUnits),xe===!0&&F.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,H!==null&&H.renderEnd()};function gn(v,A,I,R){if(v.visible===!1)return;if(v.layers.test(A.layers)){if(v.isGroup)I=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(A);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let tt=A.isArrayCamera?le:Ht;if(!v.frustumCulled||v.intersectsFrustum(tt)){R&&Lt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(ye);let K=mt.update(v),st=v.material;st.visible&&E.push(v,K,st,I,Lt.z,null,A)}}else if(v.isMesh||v.isLine||v.isPoints){let tt=A.isArrayCamera?le:Ht;if(!v.frustumCulled||v.intersectsFrustum(tt)){let K=mt.update(v),st=v.material;if(R&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Lt.copy(v.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),Lt.copy(K.boundingSphere.center)),Lt.applyMatrix4(v.matrixWorld).applyMatrix4(ye)),Array.isArray(st)){let dt=K.groups;for(let Pt=0,Ft=dt.length;Pt<Ft;Pt++){let lt=dt[Pt],vt=st[lt.materialIndex];vt&&vt.visible&&E.push(v,K,vt,I,Lt.z,lt,A)}}else st.visible&&E.push(v,K,st,I,Lt.z,null,A)}}}let V=v.children;for(let tt=0,K=V.length;tt<K;tt++)gn(V[tt],A,I,R)}function Ln(v,A,I,R){let{opaque:P,transmissive:V,transparent:tt}=v;w.setupLightsView(I),xe===!0&&F.setGlobalState(D.clippingPlanes,I),R&&At.viewport(xt.copy(R)),P.length>0&&qn(P,A,I),V.length>0&&qn(V,A,I),tt.length>0&&qn(tt,A,I),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Qe(v,A,I,R){if((I.isScene===!0?I.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[R.id]===void 0){let lt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[R.id]=new Nn(1,1,{generateMipmaps:!0,type:lt?Gn:Pn,minFilter:dn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let V=w.state.transmissionRenderTarget[R.id],tt=R.viewport||xt;V.setSize(tt.z*D.transmissionResolutionScale,tt.w*D.transmissionResolutionScale);let K=D.getRenderTarget(),st=D.getActiveCubeFace(),dt=D.getActiveMipmapLevel();D.setRenderTarget(V),D.getClearColor(q),_t=D.getClearAlpha(),_t<1&&D.setClearColor(16777215,.5),D.clear(),$e&&it.render(I);let Pt=D.toneMapping;D.toneMapping=yi;let Ft=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),w.setupLightsView(R),xe===!0&&F.setGlobalState(D.clippingPlanes,R),qn(v,I,R),qt.updateMultisampleRenderTarget(V),qt.updateRenderTargetMipmap(V),fe.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let vt=0,Yt=A.length;vt<Yt;vt++){let Qt=A[vt],{object:Kt,geometry:Ge,material:Bt,group:hn}=Qt;if(Bt.side===ke&&Kt.layers.test(R.layers)){let be=Bt.side;Bt.side=An,Bt.needsUpdate=!0,xn(Kt,I,R,Ge,Bt,hn),Bt.side=be,Bt.needsUpdate=!0,lt=!0}}lt===!0&&(qt.updateMultisampleRenderTarget(V),qt.updateRenderTargetMipmap(V))}D.setRenderTarget(K,st,dt),D.setClearColor(q,_t),Ft!==void 0&&(R.viewport=Ft),D.toneMapping=Pt}function qn(v,A,I){let R=A.isScene===!0?A.overrideMaterial:null;for(let P=0,V=v.length;P<V;P++){let tt=v[P],{object:K,geometry:st,group:dt}=tt,Pt=tt.material;Pt.allowOverride===!0&&R!==null&&(Pt=R),K.layers.test(I.layers)&&xn(K,A,I,st,Pt,dt)}}function xn(v,A,I,R,P,V){H!==null&&P.isNodeMaterial&&H.setObject(v,P),v.onBeforeRender(D,A,I,R,P,V),v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),P.onBeforeRender(D,A,I,R,v,V),P.transparent===!0&&P.side===ke&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,D.renderBufferDirect(I,A,R,P,v,V),P.side=ns,P.needsUpdate=!0,D.renderBufferDirect(I,A,R,P,v,V),P.side=ke):D.renderBufferDirect(I,A,R,P,v,V),v.onAfterRender(D,A,I,R,P,V)}function Tn(v){let A=0;for(let I of v)I.texture!==null&&A++;return A}function Ei(v,A,I){A.isScene!==!0&&(A=ze);let R=Xt.get(v),P=w.state.lights,V=w.state.shadowsArray,tt=P.state.version,K=ht.getParameters(v,P.state,V,A,I,w.state.lightProbeGridArray),st=ht.getProgramCacheKey(K),dt=R.programs;R.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,R.fog=A.fog;let Pt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;R.envMap=U.get(v.envMap||R.environment,Pt),R.envMapRotation=R.environment!==null&&v.envMap===null?A.environmentRotation:v.envMapRotation,dt===void 0&&(v.addEventListener("dispose",Zt),dt=new Map,R.programs=dt,R.programVariants=new Map);let Ft=dt.get(st);if(Ft!==void 0){if(R.currentProgram===Ft&&R.lightsStateVersion===tt)return Mr(v,K),Ft}else K.uniforms=ht.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,I,K),v.onBeforeCompile(K,D),Ft=ht.acquireProgram(K,st),dt.set(st,Ft),R.uniforms=K.uniforms;let lt=R.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(lt.clippingPlanes=F.uniform),Mr(v,K),R.needsLights=ya(v),R.lightsStateVersion=tt,R.needsLights&&(lt.ambientLightColor.value=P.state.ambient,lt.sunLights.value=P.state.sun,lt.sunLightShadows.value=P.state.sunShadow,lt.directionalLights.value=P.state.directional,lt.directionalLightShadows.value=P.state.directionalShadow,lt.spotLights.value=P.state.spot,lt.spotLightShadows.value=P.state.spotShadow,lt.rectAreaLights.value=P.state.rectArea,lt.ltc_1.value=P.state.rectAreaLTC1,lt.ltc_2.value=P.state.rectAreaLTC2,lt.pointLights.value=P.state.point,lt.pointLightShadows.value=P.state.pointShadow,lt.hemisphereLights.value=P.state.hemi,lt.sunShadowMatrix.value=P.state.sunShadowMatrix,lt.sunShadowCascade.value=P.state.sunShadowCascade,lt.directionalShadowMatrix.value=P.state.directionalShadowMatrix,lt.spotLightMatrix.value=P.state.spotLightMatrix,lt.spotLightMap.value=P.state.spotLightMap,lt.pointShadowMatrix.value=P.state.pointShadowMatrix),R.numLightProbeGrids=Tn(w.state.lightProbeGridArray),R.currentProgram=Ft,R.uniformsList=null,Ft}function yr(v,A,I,R,P){let V=Xt.get(v),tt=V.currentProgram.id+","+R+","+P,K=V.programVariants.get(tt);return K===void 0?(K=Ei(v,A,I),V.programVariants.set(tt,K)):(V.currentProgram=K,V.uniformsList=null,V.outputColorSpace=R,V.toneMapping=P),K}function Ns(v){if(v.uniformsList===null){let A=v.currentProgram.getUniforms();v.uniformsList=cr.seqWithValue(A.seq,v.uniforms)}return v.uniformsList}function Mr(v,A){let I=Xt.get(v);I.outputColorSpace=A.outputColorSpace,I.batching=A.batching,I.batchingColor=A.batchingColor,I.instancing=A.instancing,I.instancingColor=A.instancingColor,I.instancingMorph=A.instancingMorph,I.skinning=A.skinning,I.morphTargets=A.morphTargets,I.morphNormals=A.morphNormals,I.morphColors=A.morphColors,I.morphTargetsCount=A.morphTargetsCount,I.numClippingPlanes=A.numClippingPlanes,I.numIntersection=A.numClipIntersection,I.vertexAlphas=A.vertexAlphas,I.vertexTangents=A.vertexTangents,I.toneMapping=A.toneMapping}function va(v,A,I,R,P){A.isScene!==!0&&(A=ze),qt.resetTextureUnits();let V=A.fog,tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?A.environment:null,K=nt===null?D.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:he.workingColorSpace,st=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,dt=U.get(R.envMap||tt,st),Pt=R.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,Ft=!!I.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),lt=!!I.morphAttributes.position,vt=!!I.morphAttributes.normal,Yt=!!I.morphAttributes.color,Qt=yi;R.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Qt=D.toneMapping);let Kt=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Ge=Kt!==void 0?Kt.length:0,Bt=Xt.get(R),hn=w.state.lights;if(xe===!0&&(ne===!0||v!==ot)){let De=v===ot&&R.id===Q;F.setState(R,v,De)}let be=!1,hs=!1;R.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==hn.state.version||P.isBatchedMesh&&Bt.batching===!1||!P.isBatchedMesh&&Bt.batching===!0||P.isBatchedMesh&&Bt.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Bt.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Bt.instancing===!1||!P.isInstancedMesh&&Bt.instancing===!0||P.isSkinnedMesh&&Bt.skinning===!1||!P.isSkinnedMesh&&Bt.skinning===!0||P.isInstancedMesh&&Bt.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Bt.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Bt.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Bt.instancingMorph===!1&&P.morphTexture!==null||Bt.envMap!==dt||R.fog===!0&&Bt.fog!==V||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==F.numPlanes||Bt.numIntersection!==F.numIntersection)||Bt.vertexAlphas!==Pt||Bt.vertexTangents!==Ft||Bt.morphTargets!==lt||Bt.morphNormals!==vt||Bt.morphColors!==Yt||Bt.morphTargetsCount!==Ge||Bt.numLightProbeGrids!==Tn(w.state.lightProbeGridArray)?be=!0:(Bt.outputColorSpace!==K||Bt.toneMapping!==Qt)&&(hs=!0):(be=!0,Bt.__version=R.version);let _n=Bt.currentProgram;(be===!0||hs===!0)&&(_n=hs===!0?yr(R,A,P,K,Qt):Ei(R,A,P),H&&R.isNodeMaterial&&H.onUpdateProgram(R,_n,Bt));let Ma=!1,Wi=!1,us=!1,ve=_n.getUniforms(),tn=Bt.uniforms;if(At.useProgram(_n.program)&&(Ma=!0,Wi=!0,us=!0),R.id!==Q&&(Q=R.id,Wi=!0),Ma||ot!==v){At.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ve.setValue(Y,"projectionMatrix",v.projectionMatrix),ve.setValue(Y,"viewMatrix",v.matrixWorldInverse);let Ze=ve.map.cameraPosition;Ze!==void 0&&Ze.setValue(Y,ln.setFromMatrixPosition(v.matrixWorld)),Me.logarithmicDepthBuffer&&ve.setValue(Y,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&ve.setValue(Y,"isOrthographic",v.isOrthographicCamera===!0),ot!==v&&(ot=v,Wi=!0,us=!0)}if(Bt.needsLights&&(hn.state.sunShadowMap.length>0&&ve.setValue(Y,"sunShadowMap",hn.state.sunShadowMap,qt),hn.state.directionalShadowMap.length>0&&ve.setValue(Y,"directionalShadowMap",hn.state.directionalShadowMap,qt),hn.state.spotShadowMap.length>0&&ve.setValue(Y,"spotShadowMap",hn.state.spotShadowMap,qt),hn.state.pointShadowMap.length>0&&ve.setValue(Y,"pointShadowMap",hn.state.pointShadowMap,qt)),P.isSkinnedMesh){ve.setOptional(Y,P,"bindMatrix"),ve.setOptional(Y,P,"bindMatrixInverse");let De=P.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ve.setValue(Y,"boneTexture",De.boneTexture,qt))}P.isBatchedMesh&&(ve.setOptional(Y,P,"batchingTexture"),ve.setValue(Y,"batchingTexture",P._matricesTexture,qt),ve.setOptional(Y,P,"batchingIdTexture"),ve.setValue(Y,"batchingIdTexture",P._indirectTexture,qt),ve.setOptional(Y,P,"batchingColorTexture"),P._colorsTexture!==null&&ve.setValue(Y,"batchingColorTexture",P._colorsTexture,qt));let $n=I.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&L.update(P,I,_n),(Wi||Bt.receiveShadow!==P.receiveShadow)&&(Bt.receiveShadow=P.receiveShadow,ve.setValue(Y,"receiveShadow",P.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&A.environment!==null&&(tn.envMapIntensity.value=A.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Pg()),Wi){if(ve.setValue(Y,"toneMappingExposure",D.toneMappingExposure),Bt.needsLights&&Vc(tn,us),V&&R.fog===!0&&yt.refreshFogUniforms(tn,V),yt.refreshMaterialUniforms(tn,R,bt,zt,w.state.transmissionRenderTarget[v.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let De=S,Ze=0;for(let hi of w.state.lightProbeGridArray)hi.texture!==null&&(De.textures[Ze]=hi.texture,De.min[Ze]=hi.boundingBox.min,De.max[Ze]=hi.boundingBox.max,De.resolution[Ze]=hi.resolution,De.intensity[Ze]=hi.intensity,Ze++);for(let hi in De)De[hi].length=Ze;tn.probesSH.value=De.textures,tn.probesMin.value=De.min,tn.probesMax.value=De.max,tn.probesResolution.value=De.resolution,tn.probesIntensity.value=De.intensity}cr.upload(Y,Ns(Bt),tn,qt)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(cr.upload(Y,Ns(Bt),tn,qt),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&ve.setValue(Y,"center",P.center),ve.setValue(Y,"modelViewMatrix",P.modelViewMatrix),ve.setValue(Y,"normalMatrix",P.normalMatrix),ve.setValue(Y,"modelMatrix",P.matrixWorld),R.uniformsGroups!==void 0){let De=R.uniformsGroups;for(let Ze=0,hi=De.length;Ze<hi;Ze++){let Eh=De[Ze];pt.update(Eh,_n),pt.bind(Eh,_n)}}return _n}function Vc(v,A){v.ambientLightColor.needsUpdate=A,v.sunLights.needsUpdate=A,v.sunLightShadows.needsUpdate=A,v.directionalLights.needsUpdate=A,v.directionalLightShadows.needsUpdate=A,v.pointLights.needsUpdate=A,v.pointLightShadows.needsUpdate=A,v.spotLights.needsUpdate=A,v.spotLightShadows.needsUpdate=A,v.rectAreaLights.needsUpdate=A,v.hemisphereLights.needsUpdate=A}function ya(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(v,A,I){let R=Xt.get(v);R.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Xt.get(v.texture).__webglTexture=A,Xt.get(v.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:I,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,A){let I=Xt.get(v);I.__webglFramebuffer=A,I.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(v,A=0,I=0){nt=v,at=A,k=I;let R=null,P=!1,V=!1;if(v){let K=Xt.get(v);if(K.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(Y.FRAMEBUFFER,K.__webglFramebuffer),xt.copy(v.viewport),St.copy(v.scissor),kt=v.scissorTest,At.viewport(xt),At.scissor(St),At.setScissorTest(kt),Q=-1;return}else if(K.__webglFramebuffer===void 0)qt.setupRenderTarget(v);else if(K.__hasExternalTextures)qt.rebindTextures(v,Xt.get(v.texture).__webglTexture,Xt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Pt=v.depthTexture;if(K.__boundDepthTexture!==Pt){if(Pt!==null&&Xt.has(Pt)&&(v.width!==Pt.image.width||v.height!==Pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(v)}}let st=v.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(V=!0);let dt=Xt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(dt[A])?R=dt[A][I]:R=dt[A],P=!0):v.samples>0&&qt.useMultisampledRTT(v)===!1?R=Xt.get(v).__webglMultisampledFramebuffer:Array.isArray(dt)?R=dt[I]:R=dt,xt.copy(v.viewport),St.copy(v.scissor),kt=v.scissorTest}else xt.copy(Vt).multiplyScalar(bt).round(),St.copy($t).multiplyScalar(bt).round(),kt=ce;if(I!==0&&(R=z),At.bindFramebuffer(Y.FRAMEBUFFER,R)&&At.drawBuffers(v,R),At.viewport(xt),At.scissor(St),At.setScissorTest(kt),P){let K=Xt.get(v.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+A,K.__webglTexture,I)}else if(V){let K=A;for(let st=0;st<v.textures.length;st++){let dt=Xt.get(v.textures[st]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+st,dt.__webglTexture,I,K)}}else if(v!==null&&I!==0){let K=Xt.get(v.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,K.__webglTexture,I)}Q=-1};function _(v){let A=Xt.get(v);return(A.__readFormat!==v.format||A.__readType!==v.type)&&(A.__readFormat=v.format,A.__readType=v.type,A.__formatReadable=Me.textureFormatReadable(v.format),A.__typeReadable=Me.textureTypeReadable(v.type)),A}this.readRenderTargetPixels=function(v,A,I,R,P,V,tt,K=0){if(!(v&&v.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let st=Xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&tt!==void 0&&(st=st[tt]),Array.isArray(st)&&(st=st[0]),st){let dt=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,st);try{let Pt=v.textures[K],Ft=Pt.format,lt=Pt.type;v.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+K);let vt=_(Pt);if(vt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=v.width-R&&I>=0&&I<=v.height-P&&Y.readPixels(A,I,R,P,rt.convert(Ft),rt.convert(lt),V)}finally{At.bindFramebuffer(Y.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(v,A,I,R,P,V,tt,K=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let st=Xt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&tt!==void 0&&(st=st[tt]),Array.isArray(st)&&(st=st[0]),st)if(A>=0&&A<=v.width-R&&I>=0&&I<=v.height-P){let dt=At.getBoundFramebuffer(Y.READ_FRAMEBUFFER);At.bindFramebuffer(Y.READ_FRAMEBUFFER,st);let Pt=v.textures[K],Ft=Pt.format,lt=Pt.type;v.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+K);let vt=_(Pt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Yt),Y.bufferData(Y.PIXEL_PACK_BUFFER,V.byteLength,Y.STREAM_READ),Y.readPixels(A,I,R,P,rt.convert(Ft),rt.convert(lt),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(Y.READ_FRAMEBUFFER,dt);let Qt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Uu(Y,Qt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,Yt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,V),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(Yt),Y.deleteSync(Qt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,A=null,I=0){let R=Math.pow(2,-I),P=Math.floor(v.image.width*R),V=Math.floor(v.image.height*R),tt=A!==null?A.x:0,K=A!==null?A.y:0;qt.setTexture2D(v,0),At.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,I,0,0,tt,K,P,V),At.unbindTexture()},this.copyTextureToTexture=function(v,A,I=null,R=null,P=0,V=0){let tt,K,st,dt,Pt,Ft,lt,vt,Yt,Qt=v.isCompressedTexture?v.mipmaps[V]:v.image;if(I!==null)tt=I.max.x-I.min.x,K=I.max.y-I.min.y,st=I.isBox3?I.max.z-I.min.z:1,dt=I.min.x,Pt=I.min.y,Ft=I.isBox3?I.min.z:0;else{let ve=Math.pow(2,-P);tt=Math.floor(v.width*ve),K=Math.floor(v.height*ve),v.isDataArrayTexture?st=Qt.depth:v.isData3DTexture?st=Math.floor(Qt.depth*ve):st=1,dt=0,Pt=0,Ft=0}R!==null?(lt=R.x,vt=R.y,Yt=R.z):(lt=0,vt=0,Yt=0);let Kt=rt.convert(A.format),Ge=rt.convert(A.type),Bt;A.isData3DTexture?(qt.setTexture3D(A,0),Bt=Y.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(qt.setTexture2DArray(A,0),Bt=Y.TEXTURE_2D_ARRAY):(qt.setTexture2D(A,0),Bt=Y.TEXTURE_2D),At.activeTexture(Y.TEXTURE0),At.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,A.flipY),At.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),At.pixelStorei(Y.UNPACK_ALIGNMENT,A.unpackAlignment);let hn=At.getParameter(Y.UNPACK_ROW_LENGTH),be=At.getParameter(Y.UNPACK_IMAGE_HEIGHT),hs=At.getParameter(Y.UNPACK_SKIP_PIXELS),_n=At.getParameter(Y.UNPACK_SKIP_ROWS),Ma=At.getParameter(Y.UNPACK_SKIP_IMAGES);At.pixelStorei(Y.UNPACK_ROW_LENGTH,Qt.width),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Qt.height),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,dt),At.pixelStorei(Y.UNPACK_SKIP_ROWS,Pt),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ft);let Wi=v.isDataArrayTexture||v.isData3DTexture,us=A.isDataArrayTexture||A.isData3DTexture;if(v.isDepthTexture){let ve=Xt.get(v),tn=Xt.get(A),$n=Xt.get(ve.__renderTarget),De=Xt.get(tn.__renderTarget);At.bindFramebuffer(Y.READ_FRAMEBUFFER,$n.__webglFramebuffer),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ze=0;Ze<st;Ze++)Wi&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(v).__webglTexture,P,Ft+Ze),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,V,Yt+Ze)),Y.blitFramebuffer(dt,Pt,dt+tt,Pt+K,lt,vt,lt+tt,vt+K,Y.DEPTH_BUFFER_BIT,Y.NEAREST);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(P!==0||v.isRenderTargetTexture||Xt.has(v)){let ve=Xt.get(v),tn=Xt.get(A);At.bindFramebuffer(Y.READ_FRAMEBUFFER,W),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,G);for(let $n=0;$n<st;$n++)Wi?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ve.__webglTexture,P,Ft+$n):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ve.__webglTexture,P),us?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,tn.__webglTexture,V,Yt+$n):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,tn.__webglTexture,V),P!==0?Y.blitFramebuffer(dt,Pt,dt+tt,Pt+K,lt,vt,lt+tt,vt+K,Y.COLOR_BUFFER_BIT,Y.NEAREST):us?Y.copyTexSubImage3D(Bt,V,lt,vt,Yt+$n,dt,Pt,tt,K):Y.copyTexSubImage2D(Bt,V,lt,vt,dt,Pt,tt,K);At.bindFramebuffer(Y.READ_FRAMEBUFFER,null),At.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else us?v.isDataTexture||v.isData3DTexture?Y.texSubImage3D(Bt,V,lt,vt,Yt,tt,K,st,Kt,Ge,Qt.data):A.isCompressedArrayTexture?Y.compressedTexSubImage3D(Bt,V,lt,vt,Yt,Qt.width,Qt.height,st,Kt,Qt.data):Y.texSubImage3D(Bt,V,lt,vt,Yt,tt,K,st,Kt,Ge,Qt):v.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,V,lt,vt,tt,K,Kt,Ge,Qt.data):v.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,V,lt,vt,Qt.width,Qt.height,Kt,Qt.data):Y.texSubImage2D(Y.TEXTURE_2D,V,lt,vt,tt,K,Kt,Ge,Qt);At.pixelStorei(Y.UNPACK_ROW_LENGTH,hn),At.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,be),At.pixelStorei(Y.UNPACK_SKIP_PIXELS,hs),At.pixelStorei(Y.UNPACK_SKIP_ROWS,_n),At.pixelStorei(Y.UNPACK_SKIP_IMAGES,Ma),V===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&Y.generateMipmap(Bt),At.unbindTexture()},this.initRenderTarget=function(v){Xt.get(v).__webglFramebuffer===void 0&&qt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?qt.setTextureCube(v,0):v.isData3DTexture?qt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?qt.setTexture2DArray(v,0):qt.setTexture2D(v,0),At.unbindTexture()},this.resetState=function(){at=0,k=0,nt=null,At.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var As=["duz","ahsap","kalas","arduvaz","padavra","saz","yosun","tas","kumtasi","siva","turkuaz","toprakis","altin","demir","kumas","kabuk","yaprak","kaya","igne","duz","z0a","z0b","z0c","z0d","z1a","z1b","z1d","z2a","z2b","z2d","kahsap","kkiremit","kmoloz","ksiva","ktugla","kpervaz"],bc=[[.3201,.3201,.3201],[.2048,.1036,.045],[.1768,.0902,.0396],[.095,.1443,.2387],[.1508,.0897,.0482],[.3177,.1902,.0547],[.0995,.1494,.0216],[.2102,.236,.2524],[.6624,.4824,.2971],[.6948,.6272,.4653],[.0361,.2828,.2809],[.6301,.3408,.2046],[.6025,.346,.0574],[.2121,.2379,.2632],[.427,.427,.427],[.1534,.0902,.0458],[.1275,.2275,.0324],[.29,.3048,.3121],[.0372,.0947,.0317],[.3201,.3201,.3201],[.2559,.2754,.3016],[.2198,.1624,.1074],[.3079,.3239,.2785],[.1312,.1198,.1095],[.6534,.2347,.1151],[.6102,.3976,.2014],[.4514,.2088,.1173],[.2447,.256,.1535],[.2524,.229,.1313],[.2264,.2413,.1383],[.232,.1613,.1166],[.3283,.3143,.2939],[.2482,.1961,.1404],[.427,.3424,.2126],[.2945,.2403,.1821],[.2902,.248,.2036]];var me=Object.fromEntries(As.map((n,t)=>[n,As.indexOf(n)])),Lg={duz:3,ahsap:1.5,kalas:1.8,arduvaz:2.2,padavra:2.4,saz:2.4,yosun:2.4,tas:2.5,kumtasi:3.2,siva:3,turkuaz:.34,toprakis:.34,altin:3.6,demir:1.5,kumas:1.6,kabuk:1.5,yaprak:1.7,kaya:4,igne:1.5,kahsap:2.4,kkiremit:2.2,kmoloz:2.2,ksiva:2.6,ktugla:2,kpervaz:1.6},oa=As.map(n=>Lg[n]||1),Ee=(n,t=1)=>{let e=bc[me[n]].map(i=>i*t);return e.m=me[n],e},oh=new Set([me.ahsap,me.kalas,me.kabuk]),Sc=new Set([me.turkuaz,me.toprakis]),bf=new Map,an=(n,...t)=>t.forEach(e=>bf.set(e.toLowerCase(),me[n])),Dg=n=>{let t={h:0,s:0,l:0},e=new Ct(n),[i,s,r]=[1,3,5].map(u=>parseInt(n.slice(u,u+2),16)/255),a=Math.max(i,s,r),o=Math.min(i,s,r),c=a?(a-o)/a:0,l=a===o?0:a===i?60*((s-r)/(a-o)):999;return l>21&&l<39&&c>.34&&c<.72&&a>.2&&a<.73?me.ahsap:0},wi=n=>{let t=n*2654435761>>>0||1;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},vf=new Map,wc=new Ct,ge=n=>{if(Array.isArray(n))return n;let t=vf.get(n);return t||(wc.set(n),vf.set(n,t=[wc.r,wc.g,wc.b]),t.m=bf.get(n.toLowerCase())??(n.length===7?Dg(n):0)),t},Tc=(n,t)=>{let e=[n[0]*t,n[1]*t,n[2]*t];return e.m=n.m,e},se=(n,t,e)=>{n=ge(n),t=ge(t);let i=[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e];return i.m=n.m,i},qe=(n,t,e)=>new j(n,t,e),yf=(n,t,e)=>(e=Math.max(0,Math.min(1,(e-n)/(t-n))),e*e*(3-2*e)),Mf={},Ug=n=>Mf[n]||(Mf[n]=(()=>{let t=new Br(1,n).attributes.position,e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})()),Hn={};async function Sf(n){let t=await fetch(n);if(!t.ok)throw new Error("yap\u0131 par\xE7alar\u0131 y\xFCklenemedi");let e=await t.arrayBuffer();new Uint8Array(e,0,2)[0]===31&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i;for(let a in s)Hn[a]=s[a].map(([o,c,l,u,h])=>{let f=new Int16Array(e,r+h,c*3),d=new Int16Array(e,r+h+c*6,c*2),g=new Int8Array(e,r+h+c*10,c*3);return{ly:o,c,p:Float32Array.from(f,x=>x/32767*l),u:Float32Array.from(d,x=>x/32767*u),n:Float32Array.from(g,x=>x/127)}})}var En=class{kit(t,e=0,i=0,s=0,r=0,a=1,o=null,c={}){let l=Hn[t];if(!l)return;this.push(e,i,s,r,a);let u=this.m.elements,h=new Jt().getNormalMatrix(this.m).elements,f=1+(this.r()-.5)*.1;for(let d of l){let g=d.ly==="cam",x=g?0:me[d.ly],p=g?ge("#54381f"):o&&o[d.ly]||Ee(d.ly),m=d.ly==="kkiremit"?1:this.kind;if(!(g&&c.cam===0))for(let M=0;M<d.c;M++){let b=M*3,S=d.p[b],E=d.p[b+1],w=d.p[b+2],y=d.n[b],T=d.n[b+1],N=d.n[b+2],D=u[1]*S+u[5]*E+u[9]*w+u[13],B=h[0]*y+h[3]*T+h[6]*N,H=h[1]*y+h[4]*T+h[7]*N,z=h[2]*y+h[5]*T+h[8]*N,W=Math.hypot(B,H,z)||1;H/=W;let G=f*(this.ao&&H<.75?.66+.34*yf(-.1,1.5,D):1);this.p.push(u[0]*S+u[4]*E+u[8]*w+u[12],D,u[2]*S+u[6]*E+u[10]*w+u[14]),this.n.push(B/W,H,z/W),this.c.push(p[0]*G,p[1]*G,p[2]*G),this.a.push(g?1:0,0,m),this.uv.push(d.u[M*2],d.u[M*2+1],x),D>this.top&&(this.top=D)}}this.pop()}constructor(t=1){this.p=[],this.n=[],this.c=[],this.a=[],this.r=wi(t),this.m=new re,this.st=[],this.fires=[],this.smokes=[],this.lamps=[],this.ao=1,this.kind=0,this.em=0,this.top=0,this.uv=[],this.q=wi(t*3+11),this.mat=null,this.gr=null,this.cy=null,this.UV=null,this.o=[0,0],this.bd=null}with(t,e){let i=this.mat;return this.mat=typeof t=="string"?me[t]:t,e(),this.mat=i,this}sc(){let t=this.m.elements;return Math.hypot(t[0],t[1],t[2])}push(t=0,e=0,i=0,s=0,r=1,a=0,o=0){this.st.push(this.m.clone());let c=new re().compose(qe(t,e,i),new Fe().setFromEuler(new Fn(a,s,o,"YXZ")),Array.isArray(r)?qe(...r):qe(r,r,r));return this.m.multiply(c),this}pop(){return this.m=this.st.pop(),this}at(t,e,i){return qe(t,e,i).applyMatrix4(this.m)}j(t,e){if(t=ge(t),!e)return t;let i=1+(this.r()-.5)*2*e,s=(this.r()-.5)*e*.35,r=[t[0]*i*(1+s),t[1]*i,t[2]*i*(1-s)];return r.m=t.m,r}tri(t,e,i,s,r,a,o,c){let l=[t,e,i].map(d=>qe(d[0],d[1],d[2]).applyMatrix4(this.m)),u;if(r){let d=new Jt().getNormalMatrix(this.m);u=[r,a,o].map(g=>qe(g[0],g[1],g[2]).applyMatrix3(d).normalize())}else{let d=l[1].clone().sub(l[0]).cross(l[2].clone().sub(l[0]));if(d.lengthSq()<1e-12)return;d.normalize(),u=[d,d,d]}let h=this.mat??s.m??s[0].m??0,f=oa[h];if(this.UV)for(let d of this.UV)this.uv.push(d[0],d[1],h);else if(this.cy){let[d,g,x,p,m]=this.cy,M=this.sc(),b=[t,e,i].map(w=>Math.atan2(w[0]-d,w[2]-g)),S=Math.atan2(b.reduce((w,y)=>w+Math.sin(y),0),b.reduce((w,y)=>w+Math.cos(y),0)),E=Math.max(1,Math.round(6.2832*x*M/(m?m*M:f)));[t,e,i].forEach((w,y)=>{let T=b[y]-S;T=Math.atan2(Math.sin(T),Math.cos(T)),Math.hypot(w[0]-d,w[2]-g)<1e-4&&(T=0);let N=(S+T)/6.2832*E;Math.abs(u[y].y)>.9&&!m?this.uv.push(l[y].x/f,l[y].z/f,h):this.uv.push(N+this.o[0],m?(w[1]-p)/m:(w[1]-p)*M/f+this.o[1],h)})}else{let d=u[0],g,x;if(this.gr&&oh.has(h)){let m=this.m.elements,M=this.gr,b=qe(m[0]*M[0]+m[4]*M[1]+m[8]*M[2],m[1]*M[0]+m[5]*M[1]+m[9]*M[2],m[2]*M[0]+m[6]*M[1]+m[10]*M[2]).normalize();x=b.addScaledVector(d,-b.dot(d)),x.length()>.3?(x.normalize(),g=x.clone().cross(d)):g=null}g||(Math.abs(d.y)>.97?(g=qe(1,0,0),x=qe(0,0,-1)):(g=qe(d.z,0,-d.x).normalize(),x=d.clone().cross(g)));let p=this.bd&&Sc.has(h)&&Math.abs(d.y)<.6;for(let m of l)p?this.uv.push(m.dot(g)/this.bd[1],(m.y-this.bd[0])/this.bd[1],h):this.uv.push(m.dot(g)/f+this.o[0],m.dot(x)/f+this.o[1],h)}for(let d=0;d<3;d++){let g=l[d],x=g.y,p=this.ao&&u[d].y<.75?.6+.4*yf(-.1,1.5,x):1,m=Array.isArray(s[0])?s[d]:s;this.p.push(g.x,g.y,g.z),this.n.push(u[d].x,u[d].y,u[d].z),this.c.push(m[0]*p,m[1]*p,m[2]*p),this.a.push(this.em,c?c[d]:0,this.kind),x>this.top&&(this.top=x)}}quad(t,e,i,s,r,a,o){r=ge(r);let c=this.UV;o&&(this.UV=[o[0],o[1],o[2]]),this.tri(t,e,i,r,0,0,0,a&&[a[0],a[1],a[2]]),o&&(this.UV=[o[0],o[2],o[3]]),this.tri(t,i,s,r,0,0,0,a&&[a[0],a[2],a[3]]),this.UV=c}box(t,e,i,s,r,a,o,c={}){let l=this.j(o,c.j??.05),u=this.gr,h=this.o,f=this.bd,d=this.mat??l.m;if(oh.has(d)&&(this.gr=r>=s&&r>=a?[0,1,0]:s>=a?[1,0,0]:[0,0,1],this.o=[this.q()*7,this.q()*7]),(c.ry||c.rx||c.rz)&&(this.push(t,e,i,c.ry||0,1,c.rx||0,c.rz||0),t=e=i=0),Sc.has(d)){let b=this.m.elements,S=Math.hypot(b[4],b[5],b[6]);this.bd=[qe(t,e,i).applyMatrix4(this.m).y,r*S]}let g=c.tp??1,x=c.tz??g,p=s/2,m=a/2,M=[[t-p,e,i-m],[t+p,e,i-m],[t+p,e,i+m],[t-p,e,i+m],[t-p*g,e+r,i-m*x],[t+p*g,e+r,i-m*x],[t+p*g,e+r,i+m*x],[t-p*g,e+r,i+m*x]];this.quad(M[3],M[2],M[6],M[7],l),this.quad(M[1],M[0],M[4],M[5],l),this.quad(M[2],M[1],M[5],M[6],l),this.quad(M[0],M[3],M[7],M[4],l),this.quad(M[7],M[6],M[5],M[4],c.top?ge(c.top):l),c.bot&&this.quad(M[0],M[1],M[2],M[3],l),this.gr=u,this.o=h,this.bd=f,(c.ry||c.rx||c.rz)&&this.pop()}beam(t,e,i,s,r={}){let a=qe(e[0]-t[0],e[1]-t[1],e[2]-t[2]),o=a.length(),c=r.e||0,l=new re().compose(qe(...t),new Fe().setFromUnitVectors(qe(0,1,0),a.normalize()),qe(1,1,1));this.st.push(this.m.clone()),this.m.multiply(l),r.n?this.cyl(0,-c,0,i/2,i/2*(r.tp||1),o+2*c,r.n,s,{cap:1}):this.box(0,-c,0,i,o+2*c,r.d||i,s,{bot:1,tp:r.tp}),this.pop()}cyl(t,e,i,s,r,a,o,c,l={}){c=ge(c);let u=this.cy,h=this.o,f=this.mat??c.m;this.cy=[t,i,Math.max(.05,(s+r)/2),e,Sc.has(f)?a:0],oh.has(f)&&(this.o=[Math.floor(this.q()*9),this.q()*7]);let d=l.smooth,g=l.rot||0,x=(s-r)/(a||1),p=(m,M,b)=>{let S=m/o*6.2832+g;return[t+Math.sin(S)*M,b,i+Math.cos(S)*M]};for(let m=0;m<o;m++){let M=l.j?this.j(c,l.j):c,b=p(m,s,e),S=p(m+1,s,e),E=p(m+1,r,e+a),w=p(m,r,e+a);if(d){let y=m/o*6.2832+g,T=(m+1)/o*6.2832+g,N=[Math.sin(y),x,Math.cos(y)],D=[Math.sin(T),x,Math.cos(T)];this.tri(b,S,E,M,N,D,D),r&&this.tri(b,E,w,M,N,D,N)}else this.tri(b,S,E,M),r&&this.tri(b,E,w,M);l.cap&&r&&this.tri(p(m,r,e+a),p(m+1,r,e+a),[t,e+a,i],l.top?ge(l.top):c),l.bot&&this.tri(p(m+1,s,e),p(m,s,e),[t,e,i],c)}this.cy=u,this.o=h}ball(t,e,i,s,r,a={}){let o=Ug(a.d??1),c=a.rough??0,l=a.sy??1,u=this.r()*99,h=d=>1+c*(Math.sin(d[0]*3.1+u)*Math.cos(d[1]*2.7+u*1.3)+Math.sin(d[2]*3.7-u));r=ge(r);let f=a.c2?ge(a.c2):null;for(let d=0;d<o.length;d+=3){let g=[0,1,2].map(p=>{let m=o[d+p],M=s*h(m);return[t+m[0]*M,e+m[1]*M*l,i+m[2]*M]}),x=f?[0,1,2].map(p=>se(r,f,(o[d+p][1]+1)/2)):this.j(r,a.j??.06);a.smooth?this.tri(g[0],g[1],g[2],x,o[d],o[d+1],o[d+2],a.fx?[a.fx,a.fx,a.fx]:0):this.tri(g[0],g[1],g[2],x,0,0,0,a.fx?[a.fx,a.fx,a.fx]:0)}}sprig(t,e,i,s,r,a,o,c,l=.85,u=0){let h=this.mat,f=this.kind;this.mat=me.yaprak,this.kind=5;for(let d=0;d<o;d++){let g=1-1.75*(d+.5)/o,x=d*2.39996+this.q()*.5,p=Math.sqrt(Math.max(0,1-g*g)),m=[Math.sin(x)*p,g,Math.cos(x)*p],M=[t+m[0]*s*1.02,e+m[1]*s*l*1.02,i+m[2]*s*1.02],b=this.q()*6.283,S=qe(Math.cos(b),.25,Math.sin(b)).cross(qe(...m)).normalize(),E=qe(...m).cross(S),w=.55+this.q()*.5,y=c*(.7+this.q()*.6),T=se(r,a,Math.min(1,(g+1)/2+.12)),N=Tc(T,.78),D=[M[0]+(S.x+m[0]*w)*y,M[1]+(S.y+m[1]*w)*y-y*.1,M[2]+(S.z+m[2]*w)*y],B=[M[0]+E.x*y*.5,M[1]+E.y*y*.5,M[2]+E.z*y*.5],H=[M[0]-E.x*y*.5,M[1]-E.y*y*.5,M[2]-E.z*y*.5],z=[u,u,u];this.tri(H,B,D,[N,N,T],m,m,m,z),this.tri(B,H,D,[N,N,T],m,m,m,z)}this.mat=h,this.kind=f}lathe(t,e,i,s,r,a,o={}){a=ge(a);let c=this.mat??a.m??0,l=this.sc()/oa[c],u=Math.max(...s.map(x=>x[0])),h=Math.max(1,Math.round(6.2832*u*l)),f=0,d=s.map((x,p)=>f+=p?Math.hypot(x[0]-s[p-1][0],x[1]-s[p-1][1])*l:0),g=this.UV;for(let x=0;x<s.length-1;x++){let[p,m]=s[x],[M,b]=s[x+1],S=y=>{let T=s[Math.max(0,y-1)],N=s[Math.min(s.length-1,y+1)],D=Math.hypot(N[0]-T[0],N[1]-T[1])||1;return[(N[1]-T[1])/D,-(N[0]-T[0])/D]},E=S(x),w=S(x+1);for(let y=0;y<r;y++){let T=y/r*6.2832,N=(y+1)/r*6.2832,D=(k,nt,Q)=>[t+Math.sin(k)*nt,e+Q,i+Math.cos(k)*nt],B=(k,nt)=>[Math.sin(k)*nt[0],nt[1],Math.cos(k)*nt[0]],H=o.rib&&y%2?Tc(a,.93):a,z=y/r*h,W=(y+1)/r*h,G=d[x],at=d[x+1];this.UV=[[z,G],[W,G],[W,at]],p&&this.tri(D(T,p,m),D(N,p,m),D(N,M,b),H,B(T,E),B(N,E),B(N,w)),this.UV=[[z,G],[W,at],[z,at]],M&&this.tri(D(T,p,m),D(N,M,b),D(T,M,b),H,B(T,E),B(N,w),B(T,w))}}this.UV=g}slope(t,e,i,s,r,a,o,c={}){if(this.skel){let B=(W,G,at)=>[W[0]+(G[0]-W[0])*at,W[1]+(G[1]-W[1])*at,W[2]+(G[2]-W[2])*at],H=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),z=Math.max(2,Math.round(H/.72));for(let W=0;W<=z;W++)this.beam(B(t,e,W/z),B(s,i,W/z),.13,"#8c6844");for(let W of[.04,.5])this.beam(B(t,s,W),B(e,i,W),.12,"#7a5a3c");return}o=ge(o);let l=(B,H,z)=>[B[0]+(H[0]-B[0])*z,B[1]+(H[1]-B[1])*z,B[2]+(H[2]-B[2])*z],u=c.sag||0,h=qe(e[0]-t[0],e[1]-t[1],e[2]-t[2]).cross(qe(s[0]-t[0],s[1]-t[1],s[2]-t[2])).normalize(),f=(B,H)=>[B[0]+h.x*H,B[1]+h.y*H,B[2]+h.z*H],d=this.mat??o.m??0,g=d===me.saz,x=this.sc(),p=oa[d]/x,m=(c.th||(g?.17:.075))/Math.sqrt(x),M=(B,H)=>{let z=l(l(t,e,B),l(s,i,B),H);return f(z,-u*Math.sin(H*Math.PI))},b=Math.hypot(s[0]-t[0],s[1]-t[1],s[2]-t[2]),S=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),E=Math.max(2,Math.round(b/(p*.25))),w=Math.max(1,Math.round(S/1.1)),y=this.kind,T=Math.floor(this.q()*4)*.25,N=this.q()*5,D=g?.05:.014;this.kind=c.kind??(g?3:1);for(let B=0;B<E;B++){let H=B/E,z=Math.min(1,(B+1.06)/E),W=Array.from({length:w+1},()=>(this.q()-.5)*2*D/b),G=T+B*.25;for(let at=0;at<w;at++){let k=at/w,nt=(at+1)/w,Q=f(M(k,Math.max(0,H+W[at])),m),ot=f(M(nt,Math.max(0,H+W[at+1])),m),xt=f(M(nt,z),.005),St=f(M(k,z),.005),kt=N+k*S/p,q=N+nt*S/p;this.quad(Q,ot,xt,St,o,0,[[kt,G],[q,G],[q,G+.265],[kt,G+.265]]);let _t=f(Q,-m-.05),Rt=f(ot,-m-.05);this.quad(_t,Rt,ot,Q,Tc(o,g?.62:.5),0,[[kt,G-.05],[q,G-.05],[q,G+.02],[kt,G+.02]])}}if(c.ice!==0&&S>1.2){let B=Math.round(S/.42);this.kind=6,this.with(me.duz,()=>{for(let H=0;H<B;H++){if(this.q()<.4)continue;let z=(H+this.q())/B,W=f(M(Math.min(.98,z),0),m*.3),G=(.22+this.q()*.5)/x,at=.055/x,k=ge("#cfe6f2"),nt=[0,2.1,4.2].map(ot=>[W[0]+Math.cos(ot)*at,W[1]-.02,W[2]+Math.sin(ot)*at]),Q=[W[0],W[1]-G,W[2]];for(let ot=0;ot<3;ot++)this.tri(nt[ot],nt[(ot+1)%3],Q,k)}})}this.kind=y,this.with(me.ahsap,()=>this.quad(f(s,-.04),f(i,-.04),f(e,-.04),f(t,-.04),"#3a2a1c")),this.kind=y}gable(t,e,i,s,r,a,o,c={}){let l=c.e??.35,u=s/2+(c.ex??l),h=r/2+l,f=e-a*l/(r/2),d=c.rows||Math.max(4,Math.round(Math.hypot(h,a)/.42)),g=e+a,x=c.tw||.42,p=c.lift||0;this.push(t,0,i),this.slope([-u,f,h],[u,f,h],[u,g,0],[-u,g,0],d,x,o,c),this.slope([u,f,-h],[-u,f,-h],[-u,g,0],[u,g,0],d,x,o,c);let m=ge(c.trim||"#5b3a1e");Sc.has(m.m)&&(m=ge("#8a6544"));for(let M of[-1,1])for(let b of[-1,1])this.beam([M*(u+.03),f-.06,b*(h+.03)],[M*(u+.03),g+.08,0],.16,m,{d:.2});if(this.beam([-u-.08,g+.1,0],[u+.08,g+.1,0],.24,m),c.bat){let M=Math.max(2,Math.round(s/2));for(let b=1;b<M;b++)for(let S of[-1,1])this.beam([-s/2+b*s/M,f+.12,S*(h+.02)],[-s/2+b*s/M,g+.13,0],.13,m,{d:.16})}if(ge(o).m===me.saz&&c.pole!==0){let M=Math.max(2,Math.round(s/1.3));for(let b=0;b<M;b++){let S=-s/2+(b+.5)*s/M;for(let E of[-1,1])this.beam([S-.1*E,g+.42,-.26*E],[S+.1*E,g-a*.34,E*h*.36+.1*E],.09,m,{n:5})}}this.pop()}vault(t,e,i,s,r,a,o,c){o=ge(o),this.push(t,e,i);let l=9,u=(x,p=0)=>{let m=Math.PI*(1-x/l);return[Math.cos(m)*(r/2+p),Math.pow(Math.sin(m),.8)*(a+p)]},h=s/2+.35,f=oa[o.m??0]/this.sc(),d=Math.max(1,Math.round(s/1.1));if(!this.skel){let x=this.kind;this.kind=3;let p=0;for(let m=0;m<l;m++){let[M,b]=u(m),[S,E]=u(m+1),w=Math.hypot(S-M,E-b)/f;for(let y=0;y<d;y++){let T=-h+y/d*2*h,N=-h+(y+1)/d*2*h;m<l/2?this.quad([T,b,M],[T,E,S],[N,E,S],[N,b,M].slice(),o,0,[[T/f,p],[T/f,p+w],[N/f,p+w],[N/f,p]]):this.quad([T,b,M],[T,E,S],[N,E,S],[N,b,M],o,0,[[T/f,p+w],[T/f,p],[N/f,p],[N/f,p+w]])}p+=w}this.kind=x}let g=Math.max(2,Math.round(s/1.5));for(let x=0;x<=g;x++){let p=-h+x/g*2*h;for(let m=0;m<l;m++){let M=u(m,.06),b=u(m+1,.06);this.beam([p,M[1],M[0]],[p,b[1],b[0]],x%g?.15:.24,c,{d:.2,e:.03})}}this.beam([-h-.3,a+.16,0],[h+.3,a+.16,0],.22,c),this.beam([h+.25,a+.16,0],[h+.8,a+.55,0],.22,c,{tp:.6});for(let x of[2.5,6.5]){let p=u(x,.07);this.beam([-h,p[1],p[0]],[h,p[1],p[0]],.1,c)}this.pop()}vfill(t,e,i,s,r,a,o){a=ge(a);let l=u=>{let h=Math.PI*(1-u/9);return[t,e+Math.pow(Math.sin(h),.8)*r,i+Math.cos(h)*s/2]};for(let u=0;u<9;u++){let h=l(u),f=l(u+1);this.tri([t,e,i],f,h,a),this.tri([t,e,i],h,f,a)}}gfill(t,e,i,s,r,a,o){let c=[t,e,i-s/2],l=[t,e,i+s/2],u=[t,e+r,i];o>0?this.tri(l,c,u,ge(a)):this.tri(c,l,u,ge(a))}croof(t,e,i,s,r,a,o,c={}){if(o=ge(o),this.skel){r*=o.m===me.saz?1.05:1.45;let E=c.n||10,w=c.rot||0,y=Math.max(.05,c.r1||0),T=(N,D)=>[t+Math.sin(N)*(s+(y-s)*D),e+r*D,i+Math.cos(N)*(s+(y-s)*D)];for(let N=0;N<E;N++){let D=N/E*6.2832+w,B=(N+1)/E*6.2832+w;this.beam(T(D,0),T(D,1),.13,"#8c6844");for(let H of[0,.5])this.beam(T(D,H),T(B,H),.11,"#7a5a3c")}return}let l=this.mat??o.m??0,u=l===me.saz,h=this.sc(),f=oa[l]/h;r*=u?1.05:1.45;let d=c.r1||0,g=Math.max(2,Math.round(Math.hypot(s-d,r)/(f*.25))),x=this.kind,p=c.n||Math.max(10,Math.min(28,Math.round(s*9))),m=c.rot||0,M=u?.16:.07,b=u?.05:.01;this.kind=u?3:1;let S=E=>d+(s-d)*(c.bell?Math.pow(1-E,u?1.25:1.12):1-E);for(let E=0;E<g;E++){let w=E/g,y=Math.min(1,(E+1.05)/g),T=S(w)+M,N=S(y),D=Math.max(1,Math.round(6.2832*(T+N)/2/f*2)/2),B=Array.from({length:p},()=>(this.q()-.5)*2*b),H=E%4*.25,z=this.q();for(let W=0;W<p;W++){let G=W/p*6.2832+m,at=(W+1)/p*6.2832+m,k=(q,_t,Rt)=>[t+Math.sin(q)*_t,Rt,i+Math.cos(q)*_t],nt=B[W],Q=B[(W+1)%p],ot=k(G,T+nt,e+r*w+M*.5),xt=k(at,T+Q,e+r*w+M*.5),St=z+W/p*D,kt=z+(W+1)/p*D;this.quad(ot,xt,k(at,N,e+r*y+.01),k(G,N,e+r*y+.01),o,0,[[St,H],[kt,H],[kt,H+.262],[St,H+.262]]),this.quad(k(G,T-.1,e+r*w-.07),k(at,T-.1,e+r*w-.07),xt,ot,Tc(o,u?.62:.5),0,[[St,H-.05],[kt,H-.05],[kt,H+.02],[St,H+.02]])}}this.kind=x}done(){let t=new Mn;return t.setAttribute("position",new Ne(this.p,3)),t.setAttribute("normal",new Ne(this.n,3)),t.setAttribute("color",new Ne(this.c,3)),t.setAttribute("fx",new Ne(this.a,3)),t.setAttribute("uvm",new Ne(this.uv,3)),t.computeBoundingSphere(),t}};var ch=[[.1202,.1659,.0338],[.3094,.205,.1128],[.4493,.406,.3272],[.3514,.3023,.215],[.6581,.4478,.2225],[.3244,.3152,.2876],[.6835,.7416,.81],[.1402,.1173,.0499]];var lh=[[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.829,.898,.551,.069],[.696,.896,.497,.067],[.649,.958,.517,.032],[.61,.904,.552,.065],[.971,1.001,.671,.085],[.953,1.008,.528,.031],[.958,1.096,.246,.042],[.971,1.31,.556,.159],[.971,1.153,.63,.118],[.971,2.187,.449,.318],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.775,1.04,.506,.092],[.971,1.433,.477,.138],[.89,.951,.512,.026],[.971,1.099,.506,.085],[.587,.932,.497,.03],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.818,.956,.535,.073],[.886,.971,.519,.18],[.794,.972,.49,.035],[.706,1.02,.477,.099],[.833,.915,.44,.04],[.971,1.067,.51,.067],[.971,1.014,.422,.061],[.65,.911,.5,.043],[.834,1.085,.3,.076],[.685,.947,.459,.036]];var ca={},fr={tD:{value:null},uT:{value:0},uS:{value:0},uN:{value:0}},Es={cam:[["cam0","cam1","cam2"],["#5f8a3e","#4f7c3f","#6b9144"]],ikiz:[["ikiz0","cam2"],["#4d7a45","#5c8a48"]],hus:[["hus0","hus1","hus2"],["#a9b64a","#c2b44a","#93aa48"]],egri:[["egri0"],["#5a8044"]],kuru:[["kuru0","kuru1","kuru2"],["#ffffff"]],hurma:[["hurma0","hurma1"],["#9db040","#aeb044"]],palm:[["palm0","palm1"],["#8fb43c","#a2b544"]],akasya:[["akasya0","akasya1"],["#9aa24c","#86984a"]],ilgin:[["ilgin0"],["#d9a0a4","#c9b27c"]],yuka:[["yuka0"],["#8b9c52"]],mese:[["mese0","mese1","mese2"],["#7d9f3c","#6f9238","#8caa42"]],kiraz:[["kiraz0","kiraz1"],["#f3b3cb","#eaa0c0"]],sogut:[["sogut0","sogut1"],["#a2bd55","#93b04c"]],uvez:[["uvez0","uvez1"],["#d98a3a","#c9602f","#dba645"]],akhus:[["akhus0","akhus1"],["#9fba4c","#b9bd4e"]],ulu:[["ulu0","ulu1"],["#7ea046","#8aa64a"]],bush:[["cali0","cali1","cali2","cali1"],["#74923e","#658539","#82994a"]],fern:[["egrelti0"],["#8fa07a"]],flower:[["cicek0","cicek1","cicek3"],["#ffffff"]],grass:[["ot0","ot1"],["#d6dc9c","#c4d08c"]],mantar:[["mantar0"],["#ffffff"]],bitki:[["bitki0","yonca0"],["#c8d8a0"]],kaya3:[["kaya0","kaya1","kaya2"],["#ffffff"]]},la={kayalar:2.7,kutukler:2.6,magara:4.6,buz:3,cukur:3,yigin:2.8,tumsek:3.2,dalga:3.6,sirt:3.6};Es.sivri=[["sivri0","sivri1","sivri2"],["#ffffff"]];Es.buzk=[["buz0","buz1"],["#b2dcec","#c6e8f2"]];Es.kutuk=[["kutuk0","kutuk1"],["#ffffff"]];Es.kart=[["kar0","kar1"],["#ffffff"]];function Ec(n,t,e,i,s,r,a){let o=[],c=(l,u,h,f,d)=>{for(let g=0;g<u;g++){let x=g*2.4+r()*1.2,p=h*s*Math.sqrt((g+.15)/u),m=t+Math.cos(x)*p,M=i+Math.sin(x)*p,b=s*f*(1-.5*g/u)*(.85+r()*.3);o.push([l,m,(a?a(m,M):e)-b*d,M,b,1,1])}};return n==="kayalar"?c("kaya3",5,.42,.42,.12):n==="kutukler"?c("kutuk",3,.16,1,0):n==="magara"?(c("sivri",4,.34,.95,.1),c("kaya3",4,.55,.4,.12)):n==="buz"||n==="cukur"?c("buzk",4,.36,.5,.16):c("kart",n==="yigin"?1:2,.3,1.15,0),o}var Ac=[["kaya0",.36],["kaya2",.5],["kaya1",.62],["sivri1",1.05],["sivri0",1.62]],hh={};function Cc(n,t){let e=n+(t?"c":"");if(hh[e])return hh[e];let i=ca[Ac[n][0]].clone();return i.scale(Ac[n][1],Ac[n][1],Ac[n][1]),t&&i.attributes.kat.array.fill(15),hh[e]=i}var ha={bush:1.25,fern:.5,flower:.75,grass:.62,mantar:.34,bitki:.5},wf=`#include <common>
attribute float kat; attribute float ao; varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform float uT;`,Tf=`#include <begin_vertex>
vK=kat; vAo=ao; vT=uv; vH=position.y; vTi=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vTi=instanceColor.rgb;
#endif
#ifdef USE_INSTANCING
{ vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.); float yk=step(kat,7.5)+step(13.5,kat); float wv=sin(uT*1.3+ip.x*.4+ip.z*.3)+.5*sin(uT*2.7+ip.x+position.x*5.); transformed.xz+=wv*yk*.022*position.y*position.y*vec2(1.,.55); }
#endif`,Af="varying float vK,vAo,vNy,vH; varying vec2 vT; varying vec3 vTi; uniform sampler2DArray tD; uniform float uS,uN;",uh=n=>{let t=new fn({color:"#fff",side:ke,alphaTest:.5,alphaToCoverage:!0,blending:ss,blendEquation:Bn,blendSrc:vi,blendDst:rs,blendSrcAlpha:rs,blendDstAlpha:vi});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,fr,n?{uS:n}:{}),e.vertexShader=e.vertexShader.replace("#include <common>",wf).replace("#include <begin_vertex>",Tf).replace("#include <color_vertex>","").replace("#include <project_vertex>",`#include <project_vertex>
{ vec3 q=objectNormal;
#ifdef USE_INSTANCING
q=mat3(instanceMatrix)*q;
#endif
vNy=normalize(q).y; }`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Af).replace("#include <color_fragment>",`vec4 dt=texture(tD,vec3(vT,floor(vK+.5))); float yk=step(vK,4.5), bt=step(vK,7.5)*(1.-yk)+step(13.5,vK)+step(11.5,vK)*step(vK,12.5); if(vK>13.5&&vK<14.5&&uS<.5)discard; vec3 dc=dt.rgb; float lu=dot(dc,vec3(.3,.55,.15));
dc=mix(dc,mix(vec3(.42),dc,.68),yk); dc=mix(dc,dc*vTi*mix(vec3(.80,.97,1.08),vec3(1.12,1.04,.82),smoothstep(.08,.6,lu*vAo)),yk); { float g0=dot(dc,vec3(.3,.55,.15)); dc=mix(vec3(g0),dc,1.-.16*yk)*(1.-.12*yk); } dc=mix(dc,dc*vTi,bt); float sf=smoothstep(.15,.75,vNy+(lu-.35)*.7)*(vK>11.5&&vK<12.5||vK>14.5?1.:vK>13.5?0.:.9); dc*=.30+.78*vAo; dc=mix(dc,vec3(.86,.91,.97)*(.72+.3*vAo),uS*sf*(yk>.5?.72:.85)); diffuseColor=vec4(dc,dt.a);`).replace("#include <color_pars_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); if(vK>7.5) normal*=gl_FrontFacing?1.:-1.; vec3 nonPerturbedNormal=normal;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*yk*vAo*mix(.16,.02,uN);")},t.customProgramCacheKey=()=>"doga",t},fh=uh(),dh=uh({value:1}),ph=uh({value:0}),Cs=new $i({depthPacking:ea,side:ke});Cs.onBeforeCompile=n=>{Object.assign(n.uniforms,fr),n.vertexShader=n.vertexShader.replace("#include <common>",wf).replace("#include <begin_vertex>",Tf),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+Af).replace("#include <map_fragment>","if(vK>13.5&&vK<14.5&&uS<.5||texture(tD,vec3(vT,floor(vK+.5))).a<.45)discard;")};Cs.customProgramCacheKey=()=>"dogad";var Ng=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Fg=null;function Ef(n,t,e,i=1){return Fg||=(async()=>{fr.uT=e.time,fr.uS=e.snow,fr.uN=e.night;let[s,r]=await Promise.all([Ng(n+"doga.webp?v="+t),fetch(n+"doga.bin?v="+t).then(h=>h.arrayBuffer())]);{let h=i?512:256,f=document.createElement("canvas"),d=f.getContext("2d",{willReadFrequently:!0}),g=s.naturalWidth/8,x=new Uint8Array(h*h*4*16);f.width=f.height=h;for(let m=0;m<16;m++){let M=Math.floor(m/4)*g,b=m%4*g;d.drawImage(s,b+4*g,M,g,g,0,0,h,h);let S=d.getImageData(0,0,h,h).data;d.drawImage(s,b,M,g,g,0,0,h,h);let E=d.getImageData(0,0,h,h).data;for(let w=0;w<h*h*4;w+=4)E[w+3]=S[w];x.set(E,m*h*h*4)}let p=new ri(x,h,h,16);p.format=rn,p.colorSpace=en,p.wrapS=p.wrapT=mi,p.minFilter=dn,p.magFilter=Ve,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,fr.tD.value=p}let a=new Uint8Array(r);a[0]===31&&a[1]===139&&(a=new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()));let o=new DataView(a.buffer,a.byteOffset),c=o.getUint32(0,!0),l=JSON.parse(new TextDecoder().decode(a.subarray(4,4+c))),u=4+c;for(let h in l){let[f,d]=l[h],g=new Float32Array(f*3),x=new Float32Array(f*3),p=new Float32Array(f),m=new Float32Array(f),M=new Float32Array(f*2);for(let E=0;E<f;E++,u+=16){for(let w=0;w<3;w++)g[E*3+w]=o.getInt16(u+w*2,!0)/16e3,x[E*3+w]=o.getInt8(u+8+w)/127;m[E]=o.getInt16(u+6,!0),p[E]=a[u+11]/255,M[E*2]=o.getInt16(u+12,!0)/2700,M[E*2+1]=o.getInt16(u+14,!0)/2700}let b=new Uint16Array(d);for(let E=0;E<d;E++,u+=2)b[E]=o.getUint16(u,!0);d*2%4&&(u+=2);let S=new Mn;S.setAttribute("position",new Ie(g,3)),S.setAttribute("normal",new Ie(x,3)),S.setAttribute("uv",new Ie(M,2)),S.setAttribute("kat",new Ie(m,1)),S.setAttribute("ao",new Ie(p,1)),S.setIndex(new Ie(b,1)),ca[h]=S}for(let[h,f]of[["buz0","kaya1"],["buz1","sivri1"]])(ca[h]=ca[f].clone()).attributes.kat.array.fill(14)})()}function Rs(n,t,e=!0,i=fh){let s={},r=[],a=new re,o=new Fe,c=new j(0,1,0),l=new Ct;for(let u of n){let h=Es[u[0]];h&&(s[h[0][Math.floor(t()*h[0].length)]]||=[]).push([u,h[1][Math.floor(t()*h[1].length)]])}for(let u in s){let h=new kn(ca[u],i,s[u].length);s[u].forEach(([f,d],g)=>{let x=f[4],p=.92+t()*.18;h.setMatrixAt(g,a.compose(new j(f[1],f[2],f[3]),o.setFromAxisAngle(c,t()*6.283),new j(x*p,x,x*p))),h.setColorAt(g,l.set(d).multiplyScalar((f[6]??1)*1.15))}),h.customDepthMaterial=Cs,h.castShadow=e,h.receiveShadow=!0,h.frustumCulled=!1,h.userData.ortak=1,r.push(h)}return r}an("ahsap","#80603f","#977350","#5a4129","#6f5136","#94704b","#5f452e","#8a6544","#a07a54","#5d432d","#75563a","#7a5a3c","#93704b","#4f3a27","#66492f","#8c6844","#523c29");an("tas","#949b9f","#7b8287","#949a8e","#7a8073");an("arduvaz","#5a6a80","#6d747b");an("padavra","#7d6246","#b9714f","#a9684a","#c07a57");an("saz","#b0955f","#9c8656","#a78c55");an("kumtasi","#e0c49c","#dbbd92","#bf7a60");an("siva","#ddd3b6","#d9cdae");an("turkuaz","#3f9f9d");an("toprakis","#c98467");an("saz","#c2a158","#c4a55c");an("arduvaz","#3b8a8c");an("siva","#c98a6c");an("kumtasi","#a2614a");an("kaya","#ab6a50","#9c644c","#94604a","#93604a");an("altin","#d6a748","#b97f4e");an("kumas","#2c62a8","#17898c","#3f7d3a","#a8432f","#e8dcc0","#c2402e","#f3e6c6","#d99a2b","#3f8a4a","#8a4a9a");an("kabuk","#6e5539");var ki=[{wood:"#80603f",wood2:"#977350",dark:"#5a4129",stone:"#949b9f",stone2:"#7b8287",roof:"#5a6a80",low:"#7d6246",low2:"#6d747b",trim:"#94704b",post:"#6f5136",ban:"#2c62a8",wall:"#d9cdae",acc:"#a8432f",door:"#5f452e",gold:"#d6a748"},{wood:"#8a6544",wood2:"#a07a54",dark:"#5d432d",stone:"#dbbd92",stone2:"#bf7a60",roof:"#b9714f",low:"#a9684a",low2:"#c07a57",trim:"#3f9f9d",post:"#75563a",ban:"#17898c",wall:"#e0c49c",acc:"#c98467",door:"#7a5a3c",gold:"#d6a748",cop:"#b97f4e"},{wood:"#7a5a3c",wood2:"#93704b",dark:"#4f3a27",stone:"#949a8e",stone2:"#7a8073",roof:"#b0955f",low:"#9c8656",low2:"#a78c55",trim:"#8c6844",post:"#66492f",ban:"#3f7d3a",wall:"#ddd3b6",acc:"#a8432f",door:"#523c29",gold:"#d6a748"}],Mt=Math.PI;var Is=n=>n<1?0:n<4?1:n<8?2:n<13?3:n<18?4:5,Kn=(n,t)=>t<2?n.low:t<3?n.low2:n.roof,X={arch(n,t,e,i,s,r,a,o,c={}){n.push(t,e,i,a);let l=8,u=r-s/2,h=[];for(let d=0;d<=l;d++){let g=Mt-d/l*Mt;h.push([Math.cos(g)*s/2,u+Math.sin(g)*s/2*(c.pt||1),0])}let f=n.em;n.em=c.em||0,o=ge(o),n.quad([-s/2,0,0],[s/2,0,0],[s/2,u,0],[-s/2,u,0],o);for(let d=0;d<l;d++)n.tri([0,u,0],h[d+1],h[d],o);if(n.em=f,c.fr){let d=ge(c.fr),g=c.fw||.1;for(let x=0;x<l;x++)n.beam([h[x][0]*1.08,u+(h[x][1]-u)*1.08,0],[h[x+1][0]*1.08,u+(h[x+1][1]-u)*1.08,0],g,d);for(let x of[-1,1])n.beam([x*s*.54,0,0],[x*s*.54,u,0],g,d)}n.pop()},win(n,t,e,i,s,r,a,o=.5,c=.62){if(e===2&&Hn.Window_Wide_Round1){let u=o/1.2,h=c/1.45;return n.kit("Window_Wide_Round1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[u,h,.6])}if(e===0&&Hn.Window_Wide_Flat1){let u=o/1.25,h=c/1.4;return n.kit("Window_Wide_Flat1",i+Math.sin(a)*.03,s-.98*h,r+Math.cos(a)*.03,a,[u,h,.5])}if(e===1)return X.arch(n,i,s,r,o*.8,c*1.25,a,"#3b2a1d",{em:.3,fr:t.trim,fw:.07});if(e===2){X.arch(n,i,s,r,o*.85,c*1.2,a,"#2f6b35",{em:0,fr:t.dark,fw:.09}),n.push(i,s,r+0,a),n.em=1.5;let u="#3fae52",h=o*.22;n.beam([0,.08,.03],[0,c*1.05,.03],.045,u),n.beam([0,c*.8,.03],[h,c*.55,.03],.04,u),n.beam([0,c*.55,.03],[-h,c*.3,.03],.04,u),n.beam([0,c*.55,.03],[-h,c*.8,.03],.04,u),n.beam([0,c*.3,.03],[h,c*.12,.03],.04,u),n.em=0,n.pop();return}n.push(i,s,r,a),n.em=1,n.quad([-o/2,0,.02],[o/2,0,.02],[o/2,c,.02],[-o/2,c,.02],"#54381f"),n.em=0;let l=e===2?t.trim:t.dark;for(let u of[-1,1])n.box(u*o/2,-.04,.03,.08,c+.08,.1,l);n.box(0,-.08,.04,o+.2,.09,.16,l),n.box(0,c,.04,o+.2,.09,.14,l),n.box(0,0,.03,.05,c,.05,l),n.beam([0,.05,.04],[0,c-.05,.04],.04,l),n.pop()},door(n,t,e,i,s,r,a,o=.9,c=1.35){if(e!==1&&Hn.Door_1_Round){let l=o/1.12,u=c/2.25;n.push(i,s,r,a),n.kit("DoorFrame_Round_WoodDark",0,0,0,0,[l,u,.6]),n.kit("Door_1_Round",-.51*l,0,.04,0,[l,u,.6]),n.pop();return}if(e===1){X.arch(n,i,s,r+0,o,c*1.1,a,t.door,{fr:t.trim,fw:.13,pt:1.15});return}n.push(i,s,r,a);for(let l=0;l<4;l++)n.box((l-1.5)*o/4,0,.03,o/4-.02,c,.07,t.door,{j:.15});for(let l of[-1,1])n.box(l*(o/2+.07),0,.05,.15,c+.1,.16,t.dark);n.box(0,c,.06,o+.42,.17,.2,t.dark),n.box(0,c*.3,.08,o,.07,.03,"#3a3a3e"),n.box(0,c*.72,.08,o,.07,.03,"#3a3a3e"),n.ball(o*.28,c*.5,.1,.05,t.trim,{d:0}),n.pop()},steps(n,t,e,i,s,r){for(let a=0;a<s;a++)n.box(t,0,e+(s-a)*.28-.14,i,.16*(a+1),.3,r,{j:.08})},banner(n,t,e,i,s=3.2,r=1,a=0){n.beam([e,a,i],[e,a+s,i],.11,t.dark,{n:5}),n.ball(e,a+s+.06,i,.1,t.trim,{d:0}),n.beam([e-.42*r,a+s-.15,i+.02],[e+.42*r,a+s-.15,i+.02],.07,t.dark),X.cloth(n,e,a+s-.18,i+.05,.72*r,1.35*r,t.ban,t.trim)},cloth(n,t,e,i,s,r,a,o){let l=n.kind;n.kind=0;for(let u=0;u<5;u++){let h=u/5,f=(u+1)/5,d=h*.5,g=f*.5,x=s/2,p=e-h*r,m=e-f*r,M=(S,E,w,y,T=m,N=m)=>{n.quad([t+S,T,i+y],[t+E,N,i+y],[t+E,p,i+y],[t+S,p,i+y],w,[g,g,d,d]),n.quad([t+E,N,i-y-.01],[t+S,T,i-y-.01],[t+S,p,i-y-.01],[t+E,p,i-y-.01],w,[g,g,d,d])},b=u===4;M(-x,0,a,.01,b?m+r*.12:m,b?m-r*.1:m),M(0,x,a,.01,b?m-r*.1:m,b?m+r*.12:m),o&&(M(-x,-x+s*.12,o,.02,b?m+r*.12:m,b?m+r*.07:m),M(x-s*.12,x,o,.02,b?m+r*.07:m,b?m+r*.12:m),(u===1||u===2)&&M(-s*.16,s*.16,o,.02))}n.kind=l},flag(n,t,e,i,s,r,a,o=0){n.push(t,e,i,o);let c=4;for(let l=0;l<c;l++){let u=l/c,h=(l+1)/c,f=x=>r/2*(1-x*.85),d=u*.6,g=h*.6;for(let x of[1,-1]){let p=[u*s,-f(u),x*.008],m=[h*s,-f(h),x*.008],M=[h*s,f(h),x*.008],b=[u*s,f(u),x*.008];x>0?n.quad(p,m,M,b,a,[d,g,g,d]):n.quad(m,p,b,M,a,[g,d,d,g])}}n.pop()},barrel(n,t,e,i=1,s=0){n.lathe(t,s,e,[[.26*i,0],[.32*i,.2*i],[.33*i,.4*i],[.27*i,.68*i],[0,.68*i]],9,"#8a5a30",{rib:1});for(let r of[.14,.5])n.cyl(t,s+r*i,e,.335*i,.335*i,.06*i,9,"#4b4d52")},crate(n,t,e,i=.7,s=0,r=0,a="#a5753f"){n.push(t,r,e,s),n.box(0,0,0,i,i,i,a,{j:.1});let o=i/2,c=se(a,"#3a2413",.45);for(let l of[-1,1]){for(let u of[-1,1])n.box(l*o,0,u*o,.09,i+.02,.09,c);n.box(0,i-.06,l*o,i,.09,.08,c),n.box(0,0,l*o,i,.09,.08,c),n.box(l*o,i-.06,0,.08,.09,i,c)}n.pop()},sack(n,t,e,i=.4,s=0,r="#cdb07c"){n.ball(t,s+i*.62,e,i*.72,r,{sy:1,d:1,rough:.1,j:.05}),n.cyl(t,s+i*1.18,e,i*.16,i*.3,i*.25,5,se(r,"#5a4020",.3))},logs(n,t,e,i,s=2.2,r=0,a=.2,o="#8a5c34"){n.push(t,0,e,r);let c=a,l=i,u=0;for(;l>0;){for(let h=0;h<l;h++){let f=(h-(l-1)/2)*a*2.02,d=(n.r()-.5)*.25;n.push(f,c,-s/2+d,0,1,Mt/2),n.cyl(0,0,0,a,a,s,7,n.j(o,.12),{cap:1,bot:1,top:"#d9ae74"}),n.pop()}if(c+=a*1.75,l--,++u>5)break}n.pop()},fence(n,t,e,i=.75){for(let s=0;s<t.length-1;s++){let[r,a]=[t[s],t[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.max(1,Math.round(o/1.1));for(let l=0;l<=c;l++){let u=l/c,h=r[0]+(a[0]-r[0])*u,f=r[1]+(a[1]-r[1])*u;(l<c||s===t.length-2)&&n.box(h,0,f,.13,i*(1+n.r()*.14),.13,e,{j:.15,ry:n.r()})}for(let l of[.36,.72])n.beam([r[0],i*l,r[1]],[a[0],i*(l+(n.r()-.5)*.06),a[1]],.07,n.j(e,.1),{d:.05})}},brazier(n,t,e,i=1,s=1,r=0){for(let a=0;a<3;a++){let o=a/3*6.283;n.beam([t+Math.sin(o)*.3*s,r,e+Math.cos(o)*.3*s],[t+Math.sin(o)*.1*s,r+i,e+Math.cos(o)*.1*s],.07*s,"#34302f")}n.lathe(t,r+i-.12*s,e,[[.12*s,0],[.36*s,.3*s],[.3*s,.32*s],[.12*s,.2*s],[0,.2*s]],8,"#4a4340"),n.fires.push([...n.at(t,r+i+.1*s,e).toArray(),.85*s])},lamp(n,t,e,i,s=0,r=2.1){n.push(e,0,i,s),n.beam([0,0,0],[0,r,0],.12,t.post,{n:5}),n.beam([0,r-.12,0],[.55,r-.06,0],.08,t.post),n.beam([0,r-.55,0],[.35,r-.1,0],.06,t.post),n.em=1.4,n.box(.5,r-.5,0,.2,.27,.2,"#e8a53a",{j:0}),n.em=0,n.box(.5,r-.24,0,.28,.07,.28,"#33291f"),n.box(.5,r-.55,0,.25,.06,.25,"#33291f"),n.lamps.push([...n.at(.5,r-.37,0).toArray(),1]),n.pop()},chim(n,t,e,i,s,r,a){n.box(t,e,i,.55*r,s,.55*r,a,{j:.06});for(let o=0;o<s*5;o++)n.box(t+(n.r()-.5)*.3*r,e+n.r()*(s-.2),i+(n.r()<.5?-1:1)*.275*r,.22*r,.14,.05,a,{j:.22});n.box(t,e+s,i,.72*r,.13,.72*r,se(a,"#222",.25)),n.box(t,e+s+.1,i,.34*r,.06,.34*r,"#1c1613"),n.smokes.push(n.at(t,e+s+.2,i).toArray())},rocks(n,t,e,i,s,r,a=.4){n.with("kaya",()=>{for(let o=0;o<i;o++){let c=n.r()*6.28,l=Math.sqrt(n.r())*s,u=a*(.5+n.r());n.ball(t+Math.sin(c)*l,u*.25,e+Math.cos(c)*l,u,r,{d:1,rough:.16,sy:.72,j:.1})}})},stones(n,t,e,i,s,r,a=0){s=Math.round(s*.3);let o=n.mat;n.mat=me.kaya,r=se(r,"#ffffff",.05);for(let c=0;c<s;c++){let l=n.r()*4|0,u=n.r()-.5,h=.26+n.r()*.3,f=.15+n.r()*.14,d=a+n.r()*Math.max(.01,e-f);l<2?n.box(u*(t-h),d,(l?1:-1)*i/2,h,f,.09,r,{j:.2}):n.box((l===2?1:-1)*t/2,d,u*(i-h),.09,f,h,r,{j:.2})}n.mat=o},rstones(n,t,e,i,s,r=0,a=t){i=Math.round(i*.22);let o=n.mat;n.mat=me.kaya;for(let c=0;c<i;c++){let l=n.r()*6.283,u=r+n.r()*(e-.2),h=t+(a-t)*(u-r)/e;n.box(Math.sin(l)*h,u,Math.cos(l)*h,.3+n.r()*.34,.16+n.r()*.18,.12,s,{j:.22,ry:l})}n.mat=o},anvil(n,t,e){n.cyl(t,0,e,.24,.2,.42,7,"#6d4727",{cap:1}),n.box(t,.42,e,.2,.12,.16,"#3e4249"),n.box(t,.52,e,.56,.14,.2,"#565b63")},rack(n,t,e,i,s){n.push(e,0,i,s);for(let r of[-1,1])n.box(r*.75,0,0,.1,1.15,.1,t.post);n.box(0,.95,0,1.6,.09,.09,t.post),n.box(0,.3,0,1.6,.09,.09,t.post);for(let r=0;r<5;r++){let a=-.55+r*.28;n.beam([a,.05,.16],[a,1.45,.02],.05,t.wood2),r%2?n.box(a,1.4,.02,.13,.3,.04,"#b8bfc6",{tp:.1}):n.box(a+.1,1.18,.03,.24,.24,.04,"#b8bfc6")}n.pop()},target(n,t,e,i){n.push(t,0,e,i);for(let s of[-1,1])n.beam([s*.4,0,-.2],[s*.1,1.35,0],.07,"#6d4727");n.push(0,.85,.06,0,1,Mt/2-.12),[[.55,"#d9bd84"],[.4,"#b4342b"],[.25,"#f0e0bb"],[.11,"#b4342b"]].forEach(([s,r],a)=>n.cyl(0,0,0,s,s,.1+a*.02,12,r,{cap:1})),n.pop(),n.pop()},dummy(n,t,e,i){n.push(t,0,e,i),n.beam([0,0,0],[0,1.5,0],.1,"#6d4727"),n.beam([-.5,1.05,0],[.5,1.05,0],.09,"#6d4727"),n.cyl(0,.55,0,.2,.26,.65,7,"#cfae6b",{j:.1,cap:1}),n.ball(0,1.42,0,.19,"#d8bb7c"),n.cyl(0,1.5,0,.22,.04,.2,7,"#6b7077"),n.cyl(-.42,.82,.1,.02,.02,.02,4,"#444"),n.pop()},hay(n,t,e,i=1){n.lathe(t,0,e,[[.62*i,0],[.72*i,.3*i],[.52*i,.75*i],[.12*i,1.1*i],[0,1.12*i]],9,"#c4a55c",{rib:1})},bale(n,t,e,i,s=0){n.box(t,s,e,.9,.5,.5,"#c2a158",{ry:i,j:.1}),n.box(t,s,e,.06,.52,.52,"#7a5a26",{ry:i})},horse(n,t,e,i,s="#7a4a28",r){n.push(t,0,e,i,.95);let a=se(s,"#1c120a",.6);for(let[c,l]of[[-.17,.42],[.17,.42],[-.17,-.45],[.17,-.45]])n.beam([c,.72,l],[c,.1,l+.02],.13,s,{tp:.7}),n.box(c,0,l+.02,.12,.12,.14,a);n.push(0,.92,0,0,[.62,.72,1.5]),n.ball(0,0,0,.42,s,{d:1,j:.03}),n.pop();let o=r?[0,.35,1.12]:[0,1.62,.95];if(n.beam([0,1,.45],o,.27,s,{d:.34,tp:.75}),n.beam(o,[0,o[1]-.16,o[2]+.42],.2,s,{d:.24,tp:.75}),!r)for(let c of[-1,1])n.box(c*.07,o[1]+.06,o[2],.05,.16,.05,s);n.beam([0,1.2,.42],[0,o[1]+.08,o[2]-.12],.09,a,{d:.22}),n.beam([0,1.1,-.62],[0,.5,-.86],.12,a),n.pop()},cart(n,t,e,i,s){n.push(t,0,e,i);for(let r of[-1,1])X.wheel(n,r*.62,.42,0,.42);n.box(0,.5,0,1.05,.1,1.7,"#8a5c34");for(let r of[-1,1])n.box(r*.52,.6,0,.07,.34,1.7,"#9a6a3c",{j:.1});if(n.box(0,.6,-.82,1.05,.34,.07,"#9a6a3c"),n.beam([-.3,.55,.85],[-.24,.3,1.75],.07,"#6d4727"),n.beam([.3,.55,.85],[.24,.3,1.75],.07,"#6d4727"),s==="g")for(let r=0;r<5;r++)X.sack(n,(r%2-.5)*.5,-.5+r*.25,.3,.6);else if(s==="c")X.crate(n,-.2,-.4,.5,.1,.6),X.crate(n,.15,.2,.5,.3,.6);else if(s)for(let r=0;r<9;r++)n.ball((n.r()-.5)*.7,.72+n.r()*.15,(n.r()-.5)*1.2,.2,s,{d:0,j:.15});n.pop()},wheel(n,t,e,i,s){n.push(t,e,i,0,1,0,Mt/2);let r=10;for(let a=0;a<r;a++){let o=a/r*6.283,c=(a+1)/r*6.283;n.beam([Math.sin(o)*s,0,Math.cos(o)*s],[Math.sin(c)*s,0,Math.cos(c)*s],.09,"#5a3a20"),a%2&&n.beam([0,0,0],[Math.sin(o)*s,0,Math.cos(o)*s],.05,"#7a4f2c")}n.cyl(0,-.09,0,.1,.1,.18,6,"#3b3c40",{cap:1,bot:1}),n.pop()},well(n,t,e,i){n.push(e,0,i),n.cyl(0,0,0,.75,.72,.62,10,t.stone,{j:.16}),n.cyl(0,.62,0,.8,.8,.1,10,t.stone2,{j:.1}),n.cyl(0,.73,0,.55,.55,.01,10,"#1d2b33",{cap:1,top:"#24455a"});for(let s of[-1,1])n.box(s*.7,.6,0,.12,1.25,.12,t.post);n.beam([-.8,1.55,0],[.8,1.55,0],.12,t.wood2,{n:6}),n.gable(0,1.85,0,1.6,1.2,.55,t.roof,{rows:3,e:.12,trim:t.post}),n.beam([.1,1.5,0],[.1,1,0],.03,"#c9b07a"),n.cyl(.1,.8,0,.11,.14,.22,7,t.wood2,{cap:1}),n.pop()},crenel(n,t,e,i,s,r=.36,a=.3){for(let[o,c,l]of[[t,e,0],[e,t,1]]){let u=Math.max(2,Math.round(o/(r+a)));for(let h=0;h<=u;h++){if(l&&(h===0||h===u))continue;let f=-o/2+h*o/u;for(let d of[-1,1])l?n.box(d*c/2,i,f,.2,.3,r,s,{j:.05}):n.box(f,i,d*c/2,r,.3,.2,s,{j:.05})}}},dome(n,t,e,i,s,r,a={}){if(r==="#3f9f9d"&&(r="#3b8a8c"),r==="#e0c49c"&&(r="#c98a6c"),n.skel){n.cyl(t,e-.02,i,s*1.08,s*1.05,.22+s*.1,a.n||18,"#e0c49c");return}let o=n.kind;n.kind=2,s>.5&&n.cyl(t,e-.02,i,s*1.06,s*1.04,.13+s*.07,a.n||18,r==="#d6a748"?"#3f9f9d":"#c98467",{smooth:1});let c=[],l=s*(a.h||1.05);for(let u=0;u<=9;u++){let h=u/9,f=s*Math.cos(h*Mt/2)*(1+.1*Math.sin(h*Mt)*(a.on??1));c.push([u===9?0:f,l*Math.sin(h*Mt/2)+(h>.7?(h-.7)*s*.5:0)])}n.lathe(t,e,i,c,a.n||18,r,{rib:a.rib??1}),n.beam([t,e+l+s*.12,i],[t,e+l+s*.12+.34*Math.sqrt(s),i],.06,"#d6a748"),n.ball(t,e+l+s*.15+.14,i,.11*Math.sqrt(s)+.02,"#d6a748",{d:1}),n.kind=o},finial(n,t,e,i,s,r){let a=[[0,0,0],[.22,.34,0],[.34,.72,0],[.62,.92,0]];for(let o=0;o<3;o++)n.beam([t+a[o][0]*s,e+a[o][1],i],[t+a[o+1][0]*s,e+a[o+1][1],i],.17-o*.03,r.trim);n.beam([t+.34*s,e+.74,i],[t+.2*s,e+1.02,i],.07,r.trim)},antler(n,t,e,i,s,r=0){n.push(t,e,i,r,s);let a="#c2ab86";for(let o of[-1,1]){let c=[[.05,0,0],[.3,.28,0],[.52,.62,.04],[.5,1.05,.1],[.36,1.38,.1]];for(let l=0;l<4;l++)n.beam([c[l][0]*o,c[l][1],c[l][2]],[c[l+1][0]*o,c[l+1][1],c[l+1][2]],.11-l*.018,a,{n:5,tp:.85,e:.01});for(let[l,u,h]of[[1,.3,.22],[2,.3,.26],[3,.26,.26],[2,-.12,.34]])n.beam([c[l][0]*o,c[l][1],c[l][2]],[(c[l][0]+u)*o,c[l][1]+h,c[l][2]+.05],.065,a,{n:4,tp:.25})}n.pop()},awning(n,t,e,i,s,r,a,o,c="#d9c08a",l="#f3e6c6"){if(n.skel)return;n.push(e,0,i,o);for(let g of[-1,1])n.beam([g*(s/2-.06),0,r/2],[g*(s/2-.06),a,r/2],.1,t.dark,{n:5});let u=n.kind;n.kind=4;let h=6,f=4,d=g=>a+.55*(1-g)-.22*Math.sin(g*Mt);for(let g=0;g<h;g++)for(let x=0;x<f;x++){let p=-s/2+g*s/h,m=p+s/h,M=x/f,b=(x+1)/f,S=-r/2+M*r*1.06,E=-r/2+b*r*1.06,w=g%2?c:l;n.quad([p,d(b),E],[m,d(b),E],[m,d(M),S],[p,d(M),S],w),n.quad([m,d(b)-.03,E],[p,d(b)-.03,E],[p,d(M)-.03,S],[m,d(M)-.03,S],se(w,"#2a1c10",.5))}n.kind=u,n.pop()},pot(n,t,e,i=1,s="#b8734f",r=0){n.with("siva",()=>{n.lathe(t,r,e,[[.18*i,0],[.34*i,.22*i],[.36*i,.42*i],[.24*i,.62*i],[.27*i,.72*i],[.2*i,.72*i],[.17*i,.6*i]],10,s)})},shield(n,t,e,i,s="#8a5a3c"){n.push(t,.42,e,i,1,Mt/2-.28),n.cyl(0,0,0,.44,.44,.06,14,s,{cap:1,bot:1}),n.cyl(0,.01,0,.47,.47,.05,14,"#8d949a"),n.ball(0,.08,0,.11,"#aab0b5",{d:0}),n.pop()},low(n,t,e,i=.85){for(let s=0;s<e.length-1;s++){let[r,a]=[e[s],e[s+1]],o=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.atan2(-(a[1]-r[1]),a[0]-r[0]);n.box((r[0]+a[0])/2,0,(r[1]+a[1])/2,o,i,.5,t.stone,{ry:c,j:.05});let l=Math.round(o/.6);n.with("kaya",()=>{for(let u=0;u<l;u++)n.box(r[0]+(a[0]-r[0])*(u+.5)/l,i-.04,r[1]+(a[1]-r[1])*(u+.5)/l,.54,.16+n.r()*.1,.58,se(t.stone,"#7f9a58",.3*n.r()),{ry:c,j:.1,tp:.92})})}for(let s of e)n.box(s[0],0,s[1],.72,i+.5,.72,t.stone,{j:.05}),n.with("kaya",()=>n.box(s[0],i+.48,s[1],.82,.18,.82,t.stone,{j:.08,tp:.9}))},tent(n,t,e,i,s,r){let a="#efe6cd",o="#d6a748",c=n.kind;n.push(e,0,i),n.kind=4;let l=8;n.with("kumas",()=>{for(let u=0;u<l;u++){let h=u/l*6.283,f=(u+1)/l*6.283,d=(g,x,p)=>[Math.sin(g)*x,p,Math.cos(g)*x];u!==l-1&&n.quad(d(h,s*1.05,0),d(f,s*1.05,0),d(f,s*.92,r*.55),d(h,s*.92,r*.55),u%2?a:se(a,"#c9b58a",.25)),n.quad(d(h,s*1.12,r*.52),d(f,s*1.12,r*.52),d(f,s*.3,r*.88),d(h,s*.3,r*.88),u%2?a:se(a,"#c9b58a",.25)),n.tri(d(h,s*.3,r*.88),d(f,s*.3,r*.88),[0,r*1.15,0],ge(a)),n.quad(d(h,s*1.13,r*.42),d(f,s*1.13,r*.42),d(f,s*1.13,r*.54),d(h,s*1.13,r*.54),"#c89a42")}}),n.kind=0,n.cyl(0,0,0,s*.86,s*.86,r*.5,8,"#33261a"),n.beam([0,r,0],[0,r*1.35,0],.06,t.dark),n.ball(0,r*1.38,0,.08,o,{d:0}),n.kind=c,n.pop()},scaf(n,t,e,i){let s="#a07a54",r="#7a5a3c";for(let a of[-1,1]){for(let o of[-e*.55,e*.15,e*.8])n.beam([a*e*.92,0,o],[a*e*.92,i,o],.12,r,{n:5});for(let o of[i*.42,i*.82])n.box(a*e*.92,o,e*.12,.75,.08,e*1.5,s,{j:.1});n.beam([a*e*.92,.1,-e*.5],[a*e*.92,i*.8,e*.75],.08,r)}X.logs(n,-e*.45,e*1.02,4,2,1.5,.16),n.with("kaya",()=>{for(let a=0;a<7;a++)n.box(e*.3+a%3*.46,(a/3|0)*.3,e*1,.42,.28,.34,t.stone,{j:.1})});for(let a of[-1,0,1])n.workers.push([a*e*.55,e*(a?.92:1.15),Mt+a*.5,1])},tree(n,t,e,i,s){if(n.skel)return;n.oak=[...n.at(t,e-.95,i).toArray(),7.6*s]},rune(n,t,e,i,s,r){n.push(e,0,i,r),n.box(0,0,0,.62,s,.3,t.stone,{tp:.6,j:.1});let a=n.em;n.em=1.5;for(let o=0;o<3;o++)n.box((o%2-.5)*.12,s*(.25+o*.2),.14,.06,s*.16,.03,"#3fae52",{j:0}),n.box(0,s*(.31+o*.2),.14,.2,.05,.03,"#3fae52",{j:0,rz:.5});n.em=a,n.pop()}},Rc=(n,t)=>{let e=[...n];return e.m=me[t],e},gh=n=>n<2?Rc([.2,.115,.062],"kkiremit"):n<3?Rc([.235,.1,.062],"kkiremit"):Rc([.098,.142,.205],"kkiremit"),kg={4:3.42,6:4.62,8:5.66},dr;function Ic(n,t,e,i,s,r,a,o,c,l={}){let u=n;dr&&(n={kit:(x,p,m,M,b,S)=>u.kit(x,p,m,M,b,S,dr)});let h=t/a/2,f=i/3.06,d=Math.min(h,.75),g=r?"UnevenBrick":"Plaster";for(let x=0;x<a;x++){let p=(x+.5)*t/a-t/2,m=o(x),M=[h,f,d];if(m==="kapi"){n.kit("Wall_"+g+"_Door_Flat",p,e,s,0,M);let b=[Math.min(h*1.15,.62),f,d];n.kit("DoorFrame_Flat_WoodDark",p,e,s,0,b),n.kit("Door_1_Flat",p-.51*b[0],e,s+.02,0,b)}else m==="pen"?(n.kit("Wall_"+g+"_Window_Wide_Flat",p,e,s,0,M),n.kit("Window_Wide_Flat1",p,e,s,0,M),l.kep&&n.kit("WindowShutters_Wide_Flat_Open",p,e,s-.1*d,0,[h*.78,f,d])):m==="kemer"?(n.kit("Wall_"+g+"_Window_Wide_Round",p,e,s,0,M),n.kit("Window_Wide_Round1",p,e,s,0,M)):m==="kemerkapi"?(n.kit("Wall_"+g+"_Door_Round",p,e,s,0,M),n.kit("DoorFrame_Round_WoodDark",p,e,s,0,M),n.kit("Door_1_Round",p-.51*h,e,s+.02,0,M)):n.kit(m==="izgara"&&!r?"Wall_Plaster_WoodGrid":m==="L"&&!r?"Wall_Plaster_Straight_L":m==="R"&&!r?"Wall_Plaster_Straight_R":"Wall_"+g+"_Straight",p,e,s,0,M)}}function Og(n,t,e,i,s,r,a={}){let o=a.sp||(i<3?4:i<5.4?6:8),c={4:[4,6,8],6:[6,8,10],8:[8,10,12]}[o],l=c.reduce((h,f)=>Math.abs(f-o*e/i)<Math.abs(h-o*e/i)?f:h),u=s/kg[o];if(n.skel){n.gable(0,t,0,e,i,s,"#5a6a80",{e:.3});return}n.kit(`Roof_RoundTiles_${o}x${l}`,0,t,0,Mt/2,[i/o,u,e/l],{kkiremit:gh(r)});for(let h of[-1,1])n.kit("Roof_Front_Brick"+o,h*(e/2-.02),t,0,h*Mt/2,[i/o,u,.6])}function Bg(n,t,e,i,s,r,a){let o=a.base??.4,c=n.r,l=a.fl||(r>2.95?2:1),u=r/l,h=Math.max(1,Math.round(i/1.45)),f=Math.max(1,Math.round(s/1.45));if(o&&n.with("kmoloz",()=>{n.box(0,0,0,i+.26,o,s+.26,Ee("kmoloz",.95),{j:.03}),n.with("kpervaz",()=>{for(let m of[-1,1])n.box(0,o-.1,m*(s/2+.06),i+.36,.12,.2,Ee("kpervaz",1.05),{j:.03}),n.box(m*(i/2+.06),o-.1,0,.2,.12,s+.36,Ee("kpervaz",1.05),{j:.03})})}),n.box(0,o,0,i-.32,r,s-.32,"#1d130c",{j:0}),a.open)return;let d=a.door===0?-1:zg(Math.round(((a.dx||0)+i/2)/i*h-.5),h);for(let m=0;m<l;m++){let M=a.tas??(m===0&&e>2&&(l>1||r>1.9)),b=o+m*u,S=m&&!a.duz?.1:0,E=i+S*2,w=s+S*2;for(let[T,N,D,B,H]of[[E,h,w/2,0,1],[E,h,w/2,Mt,0],[w,f,E/2,Mt/2,0],[w,f,E/2,-Mt/2,2]]){let z=(N-1)/2,W=c()*9|0;n.push(0,0,0,B),Ic(n,T,b,u,D,M,N,G=>m===0&&H===1&&G===d?"kapi":m===0&&H===2&&a.gd?Math.abs(G-z)<.6?"kemerkapi":"duz":a.win===0?N>2&&G===0?"L":N>2&&G===N-1?"R":"izgara":N>2&&(G===0||G===N-1)?m||N>3&&(G+W)%2?G?"R":"L":"pen":N<3?N===1||(G+W)%2?"pen":"izgara":Math.abs(G-z)%2<.6?"pen":"izgara",0,{kep:e>1&&m===l-1&&H===1}),n.pop()}let y=Math.min(1,u/2.2);for(let T of[-1,1])for(let N of[-1,1])n.kit("Corner_ExteriorWide_Wood",T*E/2,b,N*w/2,0,[.85*y,u/3,.85*y]);S&&n.with("kahsap",()=>{for(let T of[-1,1]){n.box(0,b-.1,T*w/2,E+.16,.16,.18,Ee("kahsap",.9),{j:.04}),n.box(T*E/2,b-.1,0,.18,.16,w+.16,Ee("kahsap",.9),{j:.04});let N=Math.max(2,h);for(let D=0;D<=N;D++)n.beam([(D/N-.5)*i,b-.42,T*(s/2+.02)],[(D/N-.5)*i,b-.08,T*(w/2+.04)],.1,Ee("kahsap",.8))}})}let g=o+r,x=l>1&&!a.duz?.2:0,p=(a.rh??s*.62)*1.12;if(!a.noroof){if(Og(n,g,i+x,s+x,p,e,a),e>2&&!a.nofin)for(let m of[-1,1])X.finial(n,m*(i/2+.32),g+p+.02,0,m,t);if(e>3&&i>4&&a.cum!==0&&!n.skel)for(let m of i>5.5?[-.24,.24]:[0])n.kit("Roof_Dormer_RoundTile",m*i,g+p*.2,s*.3,-Mt/2,[s*.2,s*.2,s*.2],{kkiremit:gh(e)})}o>.3&&d>=0&&X.steps(n,(d+.5)*i/h-i/2,s/2+.08,1.3,2,t.stone),a.chim&&(n.kit("Prop_Chimney2",i*.28,o+r*.6,-s*.22,0,[.62,(r*.4+p*.95)/3,.62]),n.smokes.push(n.at(i*.28,o+r+p*.98,-s*.22).toArray()))}var zg=(n,t)=>Math.max(0,Math.min(t-1,n));function Gg(n,t,e,i,s,r){let a=i*1.9,o=s*.74,c=Math.max(1,Math.round(o/1.7));n.with("kmoloz",()=>{n.box(0,0,0,a+.42,.45,a+.42,Ee("kmoloz",.9),{j:.03}),n.box(0,.4,0,a,o-.4,a,Ee("kmoloz",1),{j:.02,tp:.96})}),n.with("kpervaz",()=>{for(let d of[-1,1])for(let g of[-1,1])for(let x=0;x<o/.36;x++)n.box(d*a/2*.985,.42+x*.36,g*a/2*.985,x%2?.4:.26,.33,x%2?.26:.4,Ee("kpervaz",1.02),{j:.08})});for(let d=0;d<4;d++)for(let g=0;g<c;g++)(d+g)%2===0&&!(r.door&&d===0&&g===0)&&(n.push(0,0,0,d*Mt/2),X.win(n,t,0,0,.7+(g+.35)*(o-.6)/c,a/2*.985,0,.4,.55),n.pop());let l=a*1.24,u=Math.max(1.1,s*.3);n.with("kahsap",()=>{for(let d=0;d<4;d++){n.push(0,0,0,d*Mt/2);for(let g of[-.42,0,.42])n.beam([g*a,o-.5,a/2*.95],[g*l,o+.04,l/2],.13,Ee("kahsap",.8));n.pop()}n.box(0,o-.02,0,l+.1,.16,l+.1,Ee("kahsap",.85),{j:.03})}),n.box(0,o+.1,0,l-.25,u,l-.25,"#1d130c",{j:0});for(let d=0;d<4;d++)n.push(0,0,0,d*Mt/2),Ic(n,l,o+.12,u,l/2,0,l>2.7?2:1,()=>"pen"),n.pop();for(let d of[-1,1])for(let g of[-1,1])n.kit("Corner_ExteriorWide_Wood",d*l/2,o+.12,g*l/2,0,[.7,u/3,.7]);let h=o+.12+u,f=l/4.1;n.skel?n.croof(0,h,0,l*.8,l*.9,4,"#5a6a80",{n:4,rot:Mt/4}):n.kit("Roof_Tower_RoundTiles",0,h+.02,0,0,[f,f*.8,f],{kkiremit:gh(e)}),n.beam([0,h+5*f,0],[0,h+5.4*f+.9,0],.07,t.dark),X.flag(n,0,h+5.4*f+.65,0,1,.5,t.ban,.4),X.cloth(n,0,o-.35,a/2+.04,i*.62,s*.34,t.ban,t.gold),r.fire!==0&&n.lamps.push([...n.at(0,o+u*.5,0).toArray(),1.1])}var Cf={get kmoloz(){return Rc([.3,.29,.245],"kmoloz")}};function ua(n,t,e,i,s,r,a,o={}){dr=Cf;let c=2*t*Math.tan(Mt/s)*1.01;for(let l=0;l<s;l++){let u=l/s*2*Mt;if(n.push(0,0,0,u),Ic(n,c,e,i,t,r,1,()=>a(l),0,{}),n.pop(),o.direk!==0){let h=u+Mt/s,f=t/Math.cos(Mt/s);n.with("kahsap",()=>n.box(Math.sin(h)*f,e-.02,Math.cos(h)*f,o.dk||.22,i+.04,o.dk||.22,Ee("kahsap",.72),{ry:h,j:.05}))}}dr=null}function Vg(n,t,e,i,s,r,a,o){let c=(i+s)/4,l=i/(2*c),u=s/(2*c),h=r*.9,f=a.base??.4,d=c>3,g=d?14:c>1.7?10:8;if(n.push(0,0,0,0,[l,1,u]),n.with("kmoloz",()=>n.cyl(0,0,0,c+.34,c+.22,f,18,Ee("kmoloz",.88),{cap:1,j:.04})),ua(n,c*.985,f,h,g,1,x=>{if(x===0)return a.door===0||a.open?"duz":"kemerkapi";if(a.win===0)return"duz";let p=Math.min(x,g-x);return p===(d?2:1)+(g<10,0)||p===(d?5:3)?"kemer":"duz"},{dk:d?.32:.22}),n.with("kahsap",()=>{n.cyl(0,f+h-.1,0,c+.2,c+.2,.2,g,Ee("kahsap",.8),{rot:Mt/g});for(let x=0;x<g*2;x++){let p=(x+.5)/g*Mt,m=c+.5;n.beam([Math.sin(p)*c*.9,f+h+.02,Math.cos(p)*c*.9],[Math.sin(p)*m,f+h-.12,Math.cos(p)*m],.11,Ee("kahsap",.75))}}),!a.noroof){let x=a.rh??c*.82;n.croof(0,f+h+.02,0,c+.72,x*1.06,Math.round(c*9),o,{r1:c*.22,bell:1,kind:3,j:.16}),n.cyl(0,f+h-.06,0,c+.8,c+.74,.15,20,e>2?t.trim:t.wood2,{cap:0}),n.with("kmoloz",()=>n.cyl(0,f+h+x-.1,0,c*.25,c*.2,.32,9,Ee("kmoloz",.95),{cap:1,j:.08,top:"#241a14"})),a.smoke&&n.smokes.push(n.at(0,f+h+x+.3,0).toArray())}if(n.pop(),a.door!==0&&!a.open){let x=s/2+.1;n.em=1.5;for(let p of[-1,1])n.beam([p*.16,f+h*.84,x+.02],[0,f+h*.96,x+.02],.045,"#3fae52");n.em=0,f>.3&&X.steps(n,0,x+.02,1.3,2,t.stone)}}function Hg(n,t,e,i,s,r,a,o){dr=Cf;let c=Math.max(a.base??.4,.4),l=(a.base??.4)+r-c,u=c+l,h=Math.max(1,Math.round(i/1.4)),f=Math.max(1,Math.round(s/1.4)),d=l>2.9?2:1,g=t.dark;if(n.with("kmoloz",()=>n.box(0,0,0,i+.3,c,s+.3,Ee("kmoloz",.9),{j:.04})),n.with("kpervaz",()=>{for(let p of[-1,1])n.box(0,c-.1,p*(s/2+.08),i+.4,.12,.2,Ee("kpervaz",1),{j:.03}),n.box(p*(i/2+.08),c-.1,0,.2,.12,s+.4,Ee("kpervaz",1),{j:.03})}),!a.open){let p=a.door===0?-1:Math.max(0,Math.min(h-1,Math.round((a.dx||0)/i*h+(h-1)/2))),m=l*(d>1?.5:1);for(let M=0;M<d;M++)for(let[b,S,E,w,y]of[[i,h,s/2,0,1],[i,h,s/2,Mt,0],[s,f,i/2,Mt/2,2],[s,f,i/2,-Mt/2,2]]){let T=(S-1)/2;n.push(0,0,0,w),Ic(n,b,c+M*m,m,E,M?0:1,S,N=>!M&&y===1&&N===p?"kemerkapi":a.win===0?"duz":M?(N+y)%2?"kemer":"izgara":y===2?Math.abs(N-T)<.6?"kemer":"duz":(N-Math.max(p,0))%2?"kemer":"duz",0,{}),n.pop()}if(p>=0){let M=(p+.5)*i/h-i/2;n.em=1.5;for(let b of[-1,1])n.beam([M+b*.16,c+m*.86,s/2+.12],[M,c+m*.97,s/2+.12],.045,"#3fae52");n.em=0,c>.3&&X.steps(n,M,s/2+.1,1.3,2,t.stone)}}n.with("kahsap",()=>{let p=Ee("kahsap",.74);for(let m of[-1,1])for(let M of[-1,1])n.box(m*i/2,c,M*s/2,.3,l,.3,p,{j:.05});for(let m of[-1,1]){n.box(0,u-.14,m*s/2,i+.3,.2,.24,p,{j:.04}),n.box(m*i/2,u-.14,0,.24,.2,s+.3,p,{j:.04});for(let b=1;b<h;b++)a.open||n.box(-i/2+b*i/h,c,m*(s/2+.02),.17,l,.16,p,{j:.06});let M=Math.max(3,h*2);for(let b=0;b<=M;b++)n.beam([(b/M-.5)*i,u+.08,m*s*.4],[(b/M-.5)*i,u-.12,m*(s/2+.42)],.1,p)}});let x=(a.rh??s*.5)*1.25;if(!a.noroof){for(let p of[-1,1])n.with("ksiva",()=>n.gfill(p*(i/2-.03),u,0,s,x,Ee("ksiva",.98),p)),n.with("kahsap",()=>{let m=Ee("kahsap",.74);for(let M of[-1,1])n.beam([p*(i/2+.02),u,M*s*.27],[p*(i/2+.02),u+x*.8,0],.14,m),n.beam([p*(i/2+.02),u+x*.36,M*s*.3],[p*(i/2+.02),u+x*.36,0],.13,m);n.box(p*(i/2+.02),u,0,.16,x,.16,m)});n.gable(0,u,0,i,s,x,o,{trim:t.trim,e:.55,sag:-.12,ex:.6}),e>2&&!a.nofin&&X.antler(n,i/2+.5,u+x+.05,0,.66,Mt/2)}a.chim&&n.kit("Prop_Chimney2",i*.28,u+(a.rh??s*.5)*.3,-s*.16,0,[.62,.62,.62]),a.chim&&n.smokes.push(n.at(i*.28,u+(a.rh??s*.5)*.3+2,-s*.16).toArray()),dr=null}function Pe(n,t,e,i,s,r,a,o,c,l={}){if(n.push(s,l.y||0,r,l.ry||0),e===0&&Hn.Wall_Plaster_Straight){Bg(n,t,l.t??i,a,o,c,l),n.pop();return}let u=Kn(t,l.t??i),h=l.base??.4;if(e===2&&Hn.Wall_Plaster_Straight){(l.long??a/o>1.18?Hg:Vg)(n,t,l.t??i,a,o,c,l,u),n.pop();return}if(e===0){h&&(n.box(0,0,0,a+.24,h,o+.24,t.stone2,{j:.04}),X.stones(n,a+.24,h,o+.24,(a+o)*5|0,t.stone));let x=Math.max(3,Math.round(c/.34)),p=c/x,m=ge("#2a1a0f");if(n.box(0,h,0,a-.1,c,o-.1,m,{j:0}),!l.open)for(let S=0;S<x;S++){let E=se(t.wood,t.wood2,n.r()),w=h+S*p;for(let y of[-1,1])n.box(0,w+.015,y*(o/2-.06),a+(S%2?.3:0),p-.03,.16,E,{j:.09}),n.box(y*(a/2-.06),w+.015,0,.16,p-.03,o+(S%2?0:.3),E,{j:.09})}for(let S of[-1,1])for(let E of[-1,1])n.box(S*a/2,h,E*o/2,.26,c+.05,.26,t.dark,{j:.1});let M=l.rh??o*.62,b=h+c;if(!l.noroof){for(let S of[-1,1]){n.gfill(S*(a/2-.02),b,0,o,M,t.wood2,S);for(let E=0;E<4;E++){let w=(E-1.5)*o/5;n.box(S*(a/2+.02),b,w,.06,Math.max(.1,M*(1-Math.abs(w)/(o/2))-.08),.07,t.dark)}n.box(S*(a/2+.02),b-.06,0,.14,.16,o,t.dark)}if(n.gable(0,b,0,a,o,M,u,{trim:i>2?t.trim:t.post,e:l.e??.4,sag:.1,ex:.5,bat:l.bat}),i>2&&!l.nofin)for(let S of[-1,1])X.finial(n,S*(a/2+.4),b+M+.1,0,S,t)}}else if(e===1){let x=t.wall;n.box(0,0,0,a+.22,h,o+.22,t.stone2,{j:.04}),n.box(0,h,0,a,c,o,x,{tp:.96,j:.03});for(let m=0;m<0;m++){let M=n.r()*4|0,b=n.r()-.5,S=.3+n.r()*.3,E=h+n.r()*(c-.3),w=1-.04*(E-h)/c;M<2?n.box(b*(a-S)*w,E,(M?1:-1)*o/2*w,S,.17,.05,x,{j:.14}):n.box((M===2?1:-1)*a/2*w,E,b*(o-S)*w,.05,.17,S,x,{j:.14})}let p=h+c;if(!l.open){let m=Math.round(a/.8);for(let M=0;M<m;M++)for(let b of[1])n.beam([(M-(m-1)/2)*.8,p-.5,b*o/2*.9],[(M-(m-1)/2)*.8,p-.5,b*(o/2+.22)],.13,t.wood,{n:5})}if(n.box(0,p-.3,0,a*.963+.06,.3,o*.963+.06,i>2?t.trim:t.acc,{j:.02}),n.box(0,p-.02,0,a*.96+.2,.1,o*.96+.2,t.wall,{j:.02}),n.box(0,h,0,a+.06,.42,o+.06,t.stone2,{j:.03}),!l.noroof){n.box(0,p+.02,0,a*.96,.1,o*.96,se(x,"#8a5f36",.3),{j:.02}),n.push(0,0,0);for(let[m,M,b,S]of[[0,1,a*.96,.2],[0,-1,a*.96,.2],[1,0,.2,o*.96],[-1,0,.2,o*.96]])n.box(m*(a*.48-.1),p,M*(o*.48-.1),b,.32,S,x,{j:.04});i>1&&!l.nocren&&X.crenel(n,a*.96-.2,o*.96-.2,p+.3,x),n.pop()}}else if(l.long??a/o>1.18){let x=Math.max(h,.5);n.box(0,0,0,a+.2,x,o+.2,t.stone,{j:.04}),X.stones(n,a+.2,x,o+.2,30,t.stone);let p=h+c-x;l.open||n.box(0,x,0,a-.06,p,o-.06,t.wall,{j:.02});let m=t.dark,M=x,b=x+p;for(let w of[-1,1])for(let y of[-1,1])n.box(w*a/2,M,y*o/2,.24,p,.24,m);let S=Math.max(2,Math.round(a/1.5));for(let w of[-1,1]){for(let y of[M,b-.16,M+p*.5])y!==M+p*.5&&(n.box(0,y,w*o/2,a+.12,.17,.16,m),n.box(w*a/2,y,0,.16,.17,o+.12,m));for(let y=1;y<S;y++)n.box(-a/2+y*a/S,M,w*o/2,.15,p,.13,m);for(let y of[-1,1])n.beam([y*(a/2-.1),M+.1,w*o/2],[y*(a/2-a/S+.1),b-.1,w*o/2],.12,m),n.beam([w*a/2,M+.1,y*(o/2-.1)],[w*a/2,b-.1,y*.2],.12,m)}let E=(l.rh??o*.5)*1.25;if(!l.noroof){for(let w of[-1,1]){n.gfill(w*(a/2-.03),b,0,o,E,t.wall,w);for(let y of[-1,1])n.beam([w*a/2,b,y*o*.25],[w*a/2,b+E*.75,0],.12,m);n.box(w*a/2,b,0,.14,E,.14,m),n.box(w*(a/2+.01),b-.05,0,.17,.18,o+.1,m)}n.gable(0,b,0,a,o,E,u,{trim:t.trim,e:.5,sag:-.12,ex:.55}),i>2&&!l.nofin&&X.antler(n,a/2+.45,b+E+.05,0,.62,Mt/2)}}else{let x=(a+o)/4,p=a/(2*x),m=o/(2*x);n.push(0,0,0,0,[p,1,m]);let M=c*.9;n.cyl(0,0,0,x+.12,x,h+M,16,t.stone,{j:.1}),l.open||X.rstones(n,x+.06,h+M,x*24|0,t.stone,0,x);for(let b=0;b<12;b++){let S=(b+.5)/12*6.283;n.box(Math.sin(S)*(x+.02),h*.3,Math.cos(S)*(x+.02),.2,h*.7+M,.2,t.dark,{ry:S,j:.1})}if(n.cyl(0,h+M-.06,0,x+.16,x+.16,.16,16,t.wood2),!l.noroof){let b=l.rh??x*.82;n.croof(0,h+M+.02,0,x+.62,b,Math.round(x*9),u,{r1:x*.22,bell:1,kind:3,j:.16}),n.cyl(0,h+M-.05,0,x+.7,x+.66,.12,18,i>2?t.trim:t.wood2,{cap:0}),n.cyl(0,h+M+b-.1,0,x*.25,x*.2,.3,9,t.stone,{cap:1,j:.1,top:"#241a14"}),l.smoke&&n.smokes.push(n.at(0,h+M+b+.3,0).toArray())}n.pop()}let f=e===2&&(l.long??a/o>1.18),d=f?o/2+.09:e===2?o/2+.1:e===1?o/2*.99+.02:o/2+.04,g=h;if(l.door!==0&&!l.open&&(X.door(n,t,e,l.dx||0,e===2&&!f?.1:g,d,0,l.dw||.9,Math.min(l.dh||1.35,c*.8)),h>.3&&e!==2&&X.steps(n,l.dx||0,d-.02,(l.dw||.9)+.5,2,t.stone)),!l.open&&l.win!==0){let x=g+c*.42,p=Math.min(.55,c*.3);if(e===2&&!f)for(let m of[-.95,.95,-1.75,1.75])X.win(n,t,e,Math.sin(m)*(a/2+.08),x,Math.cos(m)*(o/2+.08),m,p,p*1.1);else{let m=Math.floor((a-1.4)/1.5),M=l.fl||1;for(let b=0;b<M;b++)for(let S=0;S<m;S++){let E=S%2?1:-1,w=E*(1.1+(S>>1)*1.45);Math.abs(w)<a/2-.3&&X.win(n,t,e,w,g+c/M*(b+.4),d,0,p,p*1.15)}for(let b of[-1,1])for(let S=0;S<M;S++)o>2&&X.win(n,t,e,b*(a/2+.03)*(e===1?.985:1),g+c/M*(S+.4),0,b*Mt/2,p,p*1.15)}}l.chim&&(e!==2||f)&&X.chim(n,a*.28,h+c,-o*.16,(e===0?o*.62:.5)+.5,1,t.stone),n.pop()}function Ti(n,t,e,i,s,r,a,o,c={}){if(n.push(s,c.y||0,r),e===0&&Hn.Wall_Plaster_Straight){Gg(n,t,i,a,o,c),c.door&&X.door(n,t,0,0,.05,a*.97,0,.8,1.3),n.pop();return}if(e===0){n.box(0,0,0,a*2.1,o*.22,a*2.1,t.stone2,{tp:.95}),X.stones(n,a*2.05,o*.22,a*2.05,26,t.stone);let l=a*.92,u=o*.2;for(let h of[-1,1])for(let f of[-1,1])n.beam([h*l,u,f*l],[h*l*.82,o,f*l*.82],.2,t.dark);for(let h=0;h<3;h++){let f=u+(o-u)*h/3,d=u+(o-u)*(h+1)/3,g=1-.18*h/3,x=1-.18*(h+1)/3;for(let[p,m]of[[0,1],[0,-1],[1,1],[1,-1]]){let M=(b,S,E)=>p?[m*l*E,S,b*l*E]:[b*l*E,S,m*l*E];n.beam(M(-1,f,g),M(1,d,x),.1,t.wood2),n.beam(M(1,f,g),M(-1,d,x),.1,t.wood2),n.beam(M(-1,d,x),M(1,d,x),.13,t.wood)}}n.box(0,u,0,l*1.86,o-u,l*1.86,t.wall,{tp:.82,j:.02}),n.box(0,o,0,a*2.5,.16,a*2.5,t.wood2);for(let h of[-1,1])for(let f of[-1,1])n.box(h*a*1.05,o,f*a*1.05,.14,1.55,.14,t.dark);for(let h of[-1,1])n.box(0,o+.12,h*a*1.18,a*2.5,.55,.1,t.wood,{j:.1}),n.box(h*a*1.18,o+.12,0,.1,.55,a*2.5,t.wood,{j:.1});n.croof(0,o+1.5,0,a*2.15,a*1.05,4,Kn(t,i),{n:4,rot:Mt/4});for(let h=0;h<4;h++){let f=Mt/4+h*Mt/2;n.beam([Math.sin(f)*a*2.28,o+1.52,Math.cos(f)*a*2.28],[0,o+1.62+a*1.53,0],.14,t.trim)}n.beam([0,o+1.5+a*1.4,0],[0,o+2.5+a*1.6,0],.07,t.dark),X.flag(n,0,o+2.35+a*1.6,0,1,.5,t.ban,.4),X.cloth(n,0,o-.1,a*1.02,a*.7,o*.4,t.ban,t.gold),c.fire!==0&&X.brazier(n,0,0,.35,1.05,o+.14)}else if(e===1){let l=o*(c.wall?.8:.4),u=a*1.25;n.box(0,0,0,u*2.1,.45,u*2.1,t.stone2,{j:.03}),n.box(0,.3,0,u*2,l,u*2,t.wall,{tp:.97,j:.02}),n.box(0,l+.28,0,u*2.06,.12,u*2.06,t.wall),X.crenel(n,u*1.85,u*1.85,l+.4,t.wall,.3,.22);for(let f=0;f<4;f++)X.win(n,t,e,Math.sin(f*Mt/2)*u*1,l*.62,Math.cos(f*Mt/2)*u*1,f*Mt/2,.34,.45);let h=a*.78;n.cyl(0,l+.3,0,h,h*.82,o-l,8,t.wall,{rot:Mt/8});for(let f=0;f<4;f++)X.win(n,t,e,Math.sin(f*Mt/2)*h*.86,o*.74,Math.cos(f*Mt/2)*h*.86,f*Mt/2,.3,.42);n.cyl(0,o+.16,0,h*.85,h*1.35,.22,8,t.wall,{cap:1,rot:Mt/8});for(let f=0;f<16;f++){let d=f/16*6.283;n.cyl(Math.sin(d)*h*1.22,o+.38,Math.cos(d)*h*1.22,.05,.05,.34,5,t.wall)}n.cyl(0,o+.7,0,h*1.3,h*1.3,.08,8,t.wall,{cap:1,rot:Mt/8,bot:1});for(let f=0;f<8;f++){let d=f/8*6.283;n.cyl(Math.sin(d)*h*.8,o+.7,Math.cos(d)*h*.8,.09,.08,1.05,6,t.wall)}n.cyl(0,o+1.72,0,h*.98,h*.98,.1,12,t.wall,{cap:1,bot:1}),n.cyl(0,o+1.82,0,h*.92,h*.9,.22,12,t.wall,{smooth:1}),X.dome(n,0,o+2.02,0,h*.97,c.gold?t.gold:t.trim,{n:14}),c.fire!==0&&(n.fires.push([...n.at(0,o+.8,0).toArray(),.5]),n.lamps.push([...n.at(0,o+1.1,0).toArray(),1.1]))}else{let l=o*.52,u=t.dark;if(Hn.Wall_Plaster_Straight){n.with("kmoloz",()=>{n.cyl(0,0,0,a*1.22,a*1.1,.35,12,Ee("kmoloz",.85),{cap:1,j:.04}),n.cyl(0,l-.02,0,a*1.12,a*1.02,.16,12,Ee("kmoloz",.9),{cap:1,j:.04})});let f=Math.max(1,Math.round((l-.3)/1.5));for(let d=0;d<f;d++)ua(n,a*1.02,.3+d*(l-.3)/f,(l-.3)/f,8,1,g=>g===0&&!d&&c.door?"kemerkapi":(g+d)%4===2?"kemer":"duz",{direk:0})}else n.cyl(0,0,0,a*1.12,a*.95,l,10,t.stone,{j:.05,cap:1}),X.rstones(n,a*1.1,l,60,t.stone,0,a*.96);for(let f=0;f<4;f++){let d=Mt/4+f*Mt/2,g=Math.sin(d),x=Math.cos(d);n.beam([g*a*1.75,-.1,x*a*1.75],[g*a*1.32,o*.45,x*a*1.32],.3,"#6e5539",{n:6,tp:.8}),n.beam([g*a*1.32,o*.43,x*a*1.32],[g*a*1.42,o,x*a*1.42],.24,"#6e5539",{n:6});let p=d+Mt/2;n.beam([g*a*1.34,o*.5,x*a*1.34],[Math.sin(p)*a*1.38,o*.92,Math.cos(p)*a*1.38],.13,t.wood,{n:5}),n.beam([Math.sin(p)*a*1.34,o*.5,Math.cos(p)*a*1.34],[g*a*1.38,o*.92,x*a*1.38],.13,t.wood,{n:5})}let h=a*1.08;n.box(0,o,0,h*2.3,.16,h*2.3,t.wood2);for(let f of[-1,1]){n.box(0,o+.14,f*h*1.1,h*2.3,.5,.1,t.wood),n.box(f*h*1.1,o+.14,0,.1,.5,h*2.3,t.wood),n.box(0,o+.62,f*h*1.1,h*2.4,.1,.16,u),n.box(f*h*1.1,o+.62,0,.16,.1,h*2.4,u);for(let d of[-1,1])n.box(f*h,o,d*h,.16,1.75,.16,u)}c.fire!==0&&X.brazier(n,0,0,.35,1.1,o+.14),n.croof(0,o+1.65,0,h*1.95,h*1.35,4,Kn(t,i),{n:4,rot:Mt/4}),i>1&&X.antler(n,0,o+1.65+h*1.35,0,.85)}c.door&&!(e===2&&Hn.Wall_Plaster_Straight)&&X.door(n,t,e,0,.05,e===2?a*1.14:e===1?a*1.26:a*1.11,0,.8,1.3),n.pop()}var Wg={main(n,t,e,i){n.push(0,.02,-.8);let s=.8+i*.056;if(n.push(0,0,0,0,s),e===0){let r=i>2?4.2:2.6,a=i>2?2:1;if(Pe(n,t,0,i,0,-.4,8.4,5,r,{rh:3.3,door:0,chim:1,base:.6,fl:a,cum:0}),n.push(0,0,2.7,Mt/2),Pe(n,t,0,i,.2,0,3.4,3.7,r-.15,{rh:2.7,door:0,base:.6,fl:a,gd:1,cum:0}),n.pop(),X.steps(n,0,4.35,2.4,3,t.stone),i>2&&(n.kit("Balcony_Cross_Straight",0,.6+r/2,3.9,0,[1.5,.8,.8]),n.with("kahsap",()=>{n.box(0,.52+r/2,4.5,3,.1,.8,Ee("kahsap",.85));for(let o of[-1.3,1.3])n.beam([o,r/2-.1,4.25],[o,.55+r/2,4.8],.13,Ee("kahsap",.8))})),n.push(0,r+1.75,4.56,0,1,Mt/2),n.with("kumas",()=>n.cyl(0,0,0,.4,.34,.08,6,t.ban,{cap:1})),n.cyl(0,-.02,0,.47,.47,.08,6,t.gold),n.pop(),i>1)for(let o of[-1,1])X.cloth(n,o*2.9,r*.95+.5,2.26,.7,1.7,t.ban,t.gold);if(i>3)for(let o of[-1,1])n.push(o*5.2,0,.3,Mt/2),Pe(n,t,0,i,0,0,4.8,3,2.2,{rh:2.1,door:0,cum:0}),n.pop();if(i>4)for(let o of[-1,1])Ti(n,t,0,i,o*5.5,-3,1.05,6.4,{fire:0})}else if(e===1){let r=i>2?10:7,a=i>2?7.4:5.6,o=(h,f,d,g,x)=>{for(let p=0;p<g;p++){let m=(p-(g-1)/2)*x;n.push(h,.5,f,d),X.arch(n,m,0,.03,x*.66,1.55,0,"#3b2a1d",{em:.1,fr:t.wall,fw:.13,pt:1.15});for(let M of[-1,1])n.cyl(m+M*x*.42,0,.1,.1,.08,1.15,7,t.wall);n.pop()}},c=(h,f,d,g)=>{n.push(h,d,f,0,g),n.cyl(0,0,0,.52,.5,.95,8,t.wall);for(let x=0;x<4;x++)X.arch(n,Math.sin(x*Mt/2)*.5,.15,Math.cos(x*Mt/2)*.5,.3,.6,x*Mt/2,"#3b2a1d",{em:.25});n.cyl(0,.95,0,.64,.64,.08,8,t.wall,{cap:1,bot:1}),X.dome(n,0,1.06,0,.56,t.gold,{n:12}),n.pop()};n.box(0,0,0,r+.5,.5,a+.5,t.stone2,{j:.02}),n.box(0,.5,0,r,2.35,a,t.wall,{j:.02}),n.box(0,2.3,0,r+.07,.36,a+.07,t.trim),n.box(0,2.72,0,r+.28,.16,a+.28,t.wall);for(let[h,f,d,g]of[[0,a/2,r+.2,.16],[0,-a/2,r+.2,.16],[r/2,0,.16,a+.2],[-r/2,0,.16,a+.2]])n.box(h,2.86,f,d,.22,g,t.wall);let l=i>2?3:2;for(let h of[-1,1])o(h*(r/2+1.7)/2,a/2,0,l-(i>2?0:1),1.15),o(h*r/2,0,h*Mt/2,i>2?5:4,1.2);n.box(0,.5,a/2+.1,3,3.5,.7,t.wall,{j:.02}),n.box(0,3.55,a/2+.12,3.06,.34,.74,t.trim),n.box(0,3.95,a/2+.1,3.2,.14,.9,t.wall),X.arch(n,0,.5,a/2+.48,1.75,2.75,0,t.trim,{fr:t.wall,fw:.16,pt:1.2}),X.arch(n,0,.5,a/2+.52,1.15,2.1,0,"#3b2a1d",{em:.22,fr:t.gold,fw:.08,pt:1.2}),X.steps(n,0,a/2+.5,2.8,3,t.stone),n.box(0,2.8,-.2,5,1.5,4.4,t.wall,{j:.02}),n.box(0,3.95,-.2,5.07,.32,4.47,t.trim),n.box(0,4.27,-.2,5.25,.13,4.65,t.wall);let u=4.4;n.cyl(0,u,-.2,1.98,1.95,.75,20,t.wall);for(let h=0;h<10;h++)X.arch(n,Math.sin(h*.6283)*1.98,u+.14,-.2+Math.cos(h*.6283)*1.98,.34,.52,h*.6283,"#3b2a1d",{em:.3});if(X.dome(n,0,u+.75,-.2,[1.6,1.6,1.8,2,2.05,2.15][i],t.gold,{n:26,h:1.1}),i>1)for(let h of[-1,1])c(h*(r/2-.7),a/2-.7,2.88,1.1);if(i>2)for(let h of[-1,1])c(h*(r/2-.7),-a/2+.7,2.88,1.1),n.cyl(h*3.3,2.86,a/2-1.5,.95,.93,.35,14,t.wall),X.dome(n,h*3.3,3.2,a/2-1.5,.95,t.gold,{n:16});if(i>3)for(let h of[-1,1])for(let f of[-2,1.6])c(h*2.1,f,4.38,.85);if(i>4)for(let h of[-1,1])Ti(n,t,1,i,h*5.3,-4,.95,6,{gold:1});for(let h of[-1,1])X.palmPot(n,h*2,a/2+1.1),X.palmPot(n,h*4.2,a/2+.8)}else{Pe(n,t,2,i,0,0,9,8.2,2.3,{rh:2.3,door:0,base:.4,long:0});for(let[r,a,o]of[[0,0,3.7],[Mt/2,4.1,0],[-Mt/2,-4.1,0]]){n.push(a,0,o,r),n.push(0,0,0,Mt/2),n.gable(0,2,0,2.6,2.7,1.5,Kn(t,i),{trim:t.trim,pole:0,e:.35}),n.gfill(-1.2,2,0,2.7,1.5,t.wall,-1),n.pop();for(let c of[-1,1])n.beam([c*1.1,0,1.2],[c*1.1,2.1,1.2],.26,t.dark,{n:6}),n.beam([c*1.1,1.3,1.2],[c*.4,2.05,1.2],.13,t.dark);n.em=1.4,X.arch(n,0,.1,.62,1.15,1.85,0,"#2f8a44",{em:1.4,fr:t.dark,fw:.2}),n.em=0,X.steps(n,0,1.2,2,3,t.stone),i>1&&X.antler(n,0,3.45,1.45,1),n.pop()}for(let r=0;r<16;r++){let a=r/16*6.283,o=(r+1)/16*6.283;n.beam([Math.sin(a)*2.1,4.55,Math.cos(a)*2],[Math.sin(o)*2.1,4.55,Math.cos(o)*2],.16,t.dark),r%2&&n.beam([Math.sin(a)*2.1,4.1,Math.cos(a)*2],[Math.sin(a)*2.45,4.95,Math.cos(a)*2.35],.1,t.dark,{tp:.3})}n.kind=3,n.with("yosun",()=>n.lathe(0,4.35,0,[[2.3,0],[1.6,.32],[.8,.5],[0,.55]],16,"#66803a")),n.kind=0,X.tree(n,0,4.75,0,[.5,.5,.68,.95,1.12,1.28][i]);for(let r of[-1,1])for(let a=0;a<(i>2?3:1);a++)X.rune(n,t,r*(3+a*1.05),5-a*1.25,1.9-a*.3,r*.3);if(i>4)for(let r of[-1,1])Ti(n,t,2,i,r*5.7,-3.2,.95,3.8,{})}n.pop(),n.pop();for(let r of[-1,1])X.brazier(n,r*3.1,6.6,1.05,1.15,0),i>1&&X.banner(n,t,r*4.4,5.3,3.8,1.15,0),i>3&&X.banner(n,t,r*6,3.4,3.8,1.15,0)},palace(n,t,e,i){let s=.78+i*.05;if(n.push(0,0,0,0,s),e===0){Pe(n,t,0,i,-.6,0,5,3.6,3.6,{rh:2.6,fl:2,chim:1,dw:1.1,dh:1.6}),n.box(-.6,2.35,2.35,3,.12,1,t.wood2);for(let r of[-2,-.6,.8])n.beam([r,0,2.75],[r,2.35,2.75],.16,t.dark);for(let r=0;r<7;r++)n.box(-2+r*.47,2.45,2.8,.08,.5,.08,t.trim);n.box(-.6,2.95,2.8,3,.09,.1,t.dark),Ti(n,t,0,i,2.9,-.3,.95,i>2?5.4:3.8,{}),i>3&&(n.push(-3.9,0,.2,Mt/2),Pe(n,t,0,i,0,0,3.6,2.4,1.8,{door:0}),n.pop())}else if(e===1){Pe(n,t,1,i,0,-.6,5.6,3.6,3.2,{fl:2,door:0}),n.box(0,0,2,5.4,.5,1.6,t.stone2);for(let r=0;r<6;r++){let a=-2.35+r*.94;n.cyl(a,.5,2.4,.15,.12,1.9,8,"#f1dcb4",{smooth:1}),n.box(a,2.35,2.4,.36,.14,.36,t.trim),n.box(a,.5,2.4,.34,.12,.34,t.trim)}if(n.box(0,2.48,1.9,5.5,.22,1.5,t.wall),n.box(0,2.7,1.9,5.6,.1,1.6,t.trim),X.arch(n,0,.5,1.22,1.2,1.9,0,"#4a2f1c",{em:.7,fr:t.gold}),X.steps(n,0,2.8,2.2,3,t.stone),X.dome(n,0,3.7,-.6,1.25,t.trim,{n:18}),i>2)for(let r of[-1,1])n.cyl(r*2.2,3.7,-.6,.55,.55,.5,10,t.wall),X.dome(n,r*2.2,4.2,-.6,.6,t.gold,{n:12})}else Pe(n,t,2,i,-.8,.2,5,4.6,2.3,{rh:1.7,smoke:1}),Ti(n,t,2,i,2.3,-.8,1.25,i>2?5.6:4,{fire:i>3?1:0}),i>2&&Pe(n,t,2,i,-3.4,1.4,2.4,2.4,1.5,{});if(n.pop(),i>1)for(let r of[-1,1])X.banner(n,t,r*1.9,3.7,2.8,.9);for(let r of[-1,1])X.lamp(n,t,r*3.4,3.2,r<0?0:Mt)},tower(n,t,e,i){Ti(n,t,e,i,0,0,1.15+i*.06,3.6+i*.75,{door:1}),X.barrel(n,1.7,.8),X.crate(n,-1.7,.7,.6,.3),i>2&&X.banner(n,t,-1.5,1.7,2.6,.8)},acad(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),Pe(n,t,e,i,-.5,0,4.6,3.4,2.4,{chim:0,rh:e===2?1.3:2});let r=i>2?4.2:3;e===0?(n.cyl(2.7,0,-.4,1.25,1.15,r,8,t.stone2,{j:.1}),X.push,n.push(2.7,0,-.4),X.rstones(n,1.22,r,34,t.stone,0,1.12),n.pop(),n.cyl(2.7,r,-.4,1.4,1.4,.18,8,t.dark,{cap:1})):(n.push(2.7,0,-.4),n.cyl(0,0,0,1.25,1.12,r,12,t.wall,{j:.04}),e===2&&Hn.Wall_Plaster_Straight?(ua(n,1.24,0,r/2,8,1,c=>c%4===1?"kemer":"duz",{direk:0}),ua(n,1.2,r/2,r/2,8,0,c=>c%2?"kemer":"izgara",{dk:.16})):X.rstones(n,1.22,r,24,e===1?t.wall:t.stone,0,1.1),n.pop(),n.cyl(2.7,r,-.4,1.35,1.35,.18,12,t.trim,{cap:1}));for(let c=0;c<4;c++)X.win(n,t,e,2.7+Math.sin(c*Mt/2+.3)*1.2,r*.62,-.4+Math.cos(c*Mt/2+.3)*1.2,c*Mt/2+.3,.36,.5);let a=n.sub([2.7,r+1.15,-.4],[0,1,0],.35),o=(c,l,u,h)=>{a.push(0,0,0,0,1,l,u);for(let f=0;f<18;f++){let d=f/18*6.283,g=(f+1)/18*6.283;a.beam([Math.sin(d)*c,0,Math.cos(d)*c],[Math.sin(g)*c,0,Math.cos(g)*c],.08,h)}a.pop()};o(.95,0,0,"#e2b244"),o(.9,Mt/2,0,"#c9912f"),o(.82,.5,Mt/2,"#e2b244"),a.em=.7,a.ball(0,0,0,.3,"#5fb7e6",{d:1,smooth:1}),a.em=0,a.beam([0,-1.05,0],[0,1.05,0],.05,"#8a6420"),n.cyl(2.7,r+.1,-.4,.5,.12,.3,8,t.dark),n.pop(),n.box(-2.2,.55,2.6,1.3,.1,.7,t.wood2);for(let c of[-1,1])n.box(-2.2+c*.5,0,2.6,.1,.55,.5,t.dark);n.box(-2.4,.65,2.6,.34,.1,.26,"#a83a2c",{ry:.3}),n.box(-1.95,.65,2.55,.3,.16,.24,"#2d5fa8",{ry:-.2}),n.cyl(-2.7,.65,2.7,.05,.05,.25,5,"#f3ead2"),X.lamp(n,t,1.4,2.9,0),i>2&&X.banner(n,t,-3.3,1.8,2.7,.85)},embassy(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),Pe(n,t,e,i,0,-.4,4.2,3.2,2.5,{fl:1,rh:e===2?1.4:2.1}),e!==2){for(let a of[-1,1])n.beam([a*1.1,0,2.2],[a*1.1,2.1,2.2],.18,e?"#f1dcb4":t.dark,{n:7});n.box(0,2.1,1.75,2.6,.12,1.2,t.wood2),n.push(0,0,0),n.slope([-1.4,2.2,2.6],[1.4,2.2,2.6],[1.3,2.8,1.2],[-1.3,2.8,1.2],4,.4,Kn(t,i),{}),n.pop()}n.pop();let r=["#2c62a8","#17898c","#3f7d3a","#a8432f","#d99a2b","#8a4a9a"];for(let a=0;a<2+i;a++){let o=-1.15+a*2.3/(1+i),c=Math.sin(o)*3.2,l=Math.cos(o)*2.6+.5;n.beam([c,0,l],[c,3.4,l],.09,t.dark,{n:5}),n.ball(c,3.45,l,.1,t.trim,{d:0}),X.flag(n,c,3,l,1.15,.75,r[a%6],.25)}X.lamp(n,t,-1.6,3,Mt)},market(n,t,e,i){let s=2+i,r=[["#c2402e","#f3e6c6"],[t.ban,"#f3e6c6"],["#d99a2b","#f3e6c6"],["#3f8a4a","#f3e6c6"],["#8a4a9a","#f3e6c6"]];i>2&&(n.push(0,0,-1.9,0,.72),Pe(n,t,e,i,0,0,4.6,2.8,2.2,{}),n.pop());for(let a=0;a<s;a++){let o=s<4?-1.1+a*2.2/(s-1):-1.75+a*3.5/(s-1),c=2.75;n.push(Math.sin(o)*c,0,Math.cos(o)*c*.8-.2,o+(Math.abs(o)>1.2,0));let l=r[a%5];for(let f of[-1,1])for(let d of[-1,1])n.box(f*.75,0,d*.5,.09,d<0?1.9:1.5,.09,t.dark);n.box(0,0,.45,1.5,.66,.5,t.wood2,{j:.08}),n.box(0,.66,.45,1.6,.07,.6,t.wood);let u=n.kind;n.kind=4;for(let f=0;f<6;f++){let d=-.95+f*.3167,g=d+.3167;n.quad([d,1.42,.95],[g,1.42,.95],[g,2.05,-.6],[d,2.05,-.6],l[f%2]),n.quad([g,1.38,.95],[d,1.38,.95],[d,2.01,-.6],[g,2.01,-.6],se(l[f%2],"#000",.4)),n.quad([d,1.2,.97],[g,1.2,.97],[g,1.42,.95],[d,1.42,.95],l[f%2])}n.kind=u;let h=["#d23b2a","#e08a22","#7fae35","#e2c23c","#8a5bb0"][a%5];for(let f=0;f<14;f++)n.ball(-.6+f%7*.2,.79,.32+(f/7|0)*.22,.09,h,{d:0,j:.2});n.pop()}X.crate(n,-1,1.1,.55,.4),X.barrel(n,.9,1.2,.9),X.sack(n,.2,1.6,.36),X.sack(n,-.25,1.3,.32),i>1&&X.cart(n,.1,3.2,.7,"#c07a35"),X.lamp(n,t,-3.3,1.6,0)},smith(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),Pe(n,t,e,i,-1,-.5,3.4,3.2,2,{rh:e===2?1.2:1.9,chim:0}),e===1){n.cyl(-1,2.4,-.5,1.3,1.28,.3,16,t.wall),X.dome(n,-1,2.7,-.5,1.25,t.trim,{n:18});for(let r of[-2.4,.4])n.cyl(r,2.3,-1.6,.16,.16,1.9,9,t.cop,{smooth:1}),n.cyl(r,4.1,-1.6,.24,.24,.16,9,t.cop,{cap:1,top:"#2a1c14"}),n.smokes.push(n.at(r,4.4,-1.6).toArray())}if(e===1){n.push(1.9,0,.2),n.with("kaya",()=>{for(let a of[-1,1])for(let o of[-.7,.7])n.box(a*.7,0,o,.3,.5,.3,"#8a8177");n.box(0,.45,0,1.9,.22,1.9,"#8a8177")}),n.with("altin",()=>n.lathe(0,.66,0,[[.95,0],[1,.4],[.85,1],[.45,1.45],[.3,1.6]],16,"#8f6a50")),X.arch(n,0,.74,.99,.75,.8,0,"#ff6a14",{em:1.9,fr:"#5c4a3e",fw:.14}),n.fires.push([...n.at(0,.8,.9).toArray(),.45]);let r=[[0,2.2,0],[0,2.75,0],[-.35,3.05,-.1],[-1,3.05,-.3]];n.with("altin",()=>{for(let a=0;a<3;a++)n.beam(r[a],r[a+1],.42,t.cop,{n:9,e:.08})}),n.pop(),X.awning(n,t,3.1,-1,1.7,1.9,1.7,Mt/2,"#b9804f","#cf9a68");for(let[a,o,c]of[[3,1.3,1.1],[2.9,2,.8],[-2.6,1.9,1.2],[-3.1,1.3,.9],[-2,2.3,.8],[.7,1.7,.9]])X.pot(n,a,o,c,c>1?"#a8653f":"#b8734f")}else{n.push(1.8,0,-.7),n.box(0,0,0,2.2,.85,1.9,t.stone2,{j:.05}),X.stones(n,2.2,.85,1.9,34,t.stone),n.em=2.2,n.box(0,.82,.35,1.2,.07,.8,e===2?"#35c455":"#ff6212",{j:0}),e===2&&n.ball(0,1.05,.35,.3,"#4fdc6e",{d:1,smooth:1}),n.em=0;for(let r=0;r<12;r++)n.ball((n.r()-.5)*1.1,.9,.35+(n.r()-.5)*.7,.11,"#2a2220",{d:0});n.box(0,.85,-.6,1.9,1.1,.7,t.stone2),n.box(0,1.95,-.4,2,.5,1.1,t.stone,{tp:.55}),X.chim(n,0,2.4,-.45,1.3+i*.22,1.3,t.stone),e!==2&&n.fires.push([...n.at(0,.95,.35).toArray(),.9]);for(let r of[-1,1])n.beam([r*1.35,0,1.7],[r*1.35,2.5,1.7],.18,t.dark);if(X.arch(n,0,.95,-.22,1.3,.95,0,e===2?"#3fdc66":"#ff6a14",{em:1.6,fr:t.stone,fw:.2}),n.slope([-1.75,2.45,1.95],[1.75,2.45,1.95],[1.75,3.25,-.4],[-1.75,3.25,-.4],5,.42,Kn(t,i)),n.pop(),e===0)X.shield(n,3.3,1.2,.5),X.shield(n,3.6,.4,.8,"#a8432f");else{X.rune(n,t,-2.9,2.2,1.7,.4),n.box(3.2,.5,1.4,.6,.1,1.5,t.wood2,{ry:.3});for(let r of[.9,1.9])n.box(3.2,0,r,.4,.5,.12,t.dark,{ry:.3})}}n.pop(),X.anvil(n,1.3,1.9),n.workers.push([1.3,2.5,Mt,1]),X.barrel(n,2.7,2,.95),e!==1&&X.rack(n,t,-1.3,2.4,.1),i>2&&(e===0&&X.rack(n,t,-2.9,1.7,.7),n.box(3,0,.4,.9,.35,.6,"#5d6066",{j:.1}),n.box(3,.35,.4,.6,.25,.45,"#80858c"))},ware(n,t,e,i){let s=.8+i*.045;n.push(0,0,0,0,s),Pe(n,t,e,i,0,-.4,5.4,3.9,2.3,{rh:e===2?1.6:2.5,dw:1.9,dh:1.75,win:0}),i>3&&Pe(n,t,e,i,e===2?3.4:3.7,.4,2.2,2.6,1.6,{win:0}),n.pop();let r=2+i*2;for(let a=0;a<r;a++){let o=a%2?1:-1,c=o*(1.7+(a>>1)%3*.72),l=2.35+a%3*.28;a%3?X.crate(n,c,l,.62,n.r()):X.barrel(n,c,l),a>5&&X.crate(n,c-o*.1,l,.5,n.r(),.62)}X.logs(n,-3,.5,Math.min(4,1+i),2,0),e===1&&(X.awning(n,t,2.9,2.4,2.4,1.6,1.5,0),X.pot(n,-2.9,2.2,1.1)),i>1&&X.cart(n,.4,3.4,1.1,"c")},gran(n,t,e,i){let s=Math.min(4,1+Math.ceil(i/1.5)),r=[[0,-.6],[-2.3,.6],[2.3,.5],[0,2.2]];for(let a=0;a<s;a++){let[o,c]=s===1?[0,0]:r[a],l=a?.95:1.25+i*.05,u=a?1.9:2.5+i*.16;n.push(o,0,c);for(let h=0;h<6;h++){let f=h/6*6.283;n.beam([Math.sin(f)*l*.8,0,Math.cos(f)*l*.8],[Math.sin(f)*l*.8,.6,Math.cos(f)*l*.8],.2,t.dark)}if(n.cyl(0,.55,0,l+.15,l+.15,.14,14,t.wood2,{cap:1,bot:1}),e===0){for(let h=0;h<14;h++){let f=h/14*6.283;n.box(Math.sin(f)*l,.69,Math.cos(f)*l,l*.46,u,.14,t.wood2,{ry:f,j:.16})}n.cyl(0,.69,0,l,l,u,12,t.dark);for(let h of[.3,.72])n.cyl(0,.69+u*h,0,l+.11,l+.11,.12,14,"#4b4d52")}else n.cyl(0,.69,0,l,l*(e===1?.9:1),u,14,e===1?t.wall:t.stone,{j:.05}),e===2&&Hn.Wall_Plaster_Straight?ua(n,l*1.02,.69,u,8,1,()=>"duz",{dk:.16}):e===2?X.rstones(n,l+.02,u,34,t.stone,.69):n.cyl(0,.69+u*.7,0,l*.96,l*.95,.16,14,t.trim);e===1?X.dome(n,0,.69+u,0,l*.95,t.wall,{n:14}):n.croof(0,.66+u,0,l+.5,l*1.15,16,Kn(t,i),{bell:1,kind:e===2?3:1}),X.door(n,t,e,0,.75,l+.08,0,.6,.95),n.beam([-.22,.72,l+.1],[-.22,0,l+.95],.07,t.wood),n.beam([.22,.72,l+.1],[.22,0,l+.95],.07,t.wood);for(let h=1;h<5;h++){let f=h/5;n.beam([-.22,.72*(1-f),l+.1+.85*f],[.22,.72*(1-f),l+.1+.85*f],.06,t.wood)}n.pop()}for(let a=0;a<2+i;a++)X.sack(n,1.2+a%3*.5,2.6+(a/3|0)*.45,.36);i>1&&X.cart(n,-1.7,3,-.8,"g")},barr(n,t,e,i){let s=.82+i*.04;if(e===1){n.push(0,0,0,0,s);let r=4.7,a=-4,o=3.6,c=1.5+i*.12,l=(h,f,d,g)=>{n.push(h,0,f,g),n.box(0,0,0,d,.42,.74,t.stone2),n.box(0,.4,0,d,c,.62,t.wall,{j:.02}),n.box(0,.4+c,.22,d,.22,.16,t.wall);let x=Math.round(d/.62);for(let p=0;p<x;p++)n.box(-d/2+(p+.5)*d/x,.62+c,.22,.32,.28,.2,t.wall,{j:.04});n.pop()},u=(h,f,d,g)=>{n.push(h,0,f),n.box(0,0,0,d*2+.14,.5,d*2+.14,t.stone2),n.box(0,.45,0,d*2,g,d*2,t.wall,{tp:.97,j:.02}),n.box(0,g+.4,0,d*2+.12,.14,d*2+.12,t.wall),X.crenel(n,d*1.9,d*1.9,g+.5,t.wall,.32,.24);for(let x=0;x<4;x++)X.win(n,t,1,Math.sin(x*Mt/2)*d*.99,g*.62,Math.cos(x*Mt/2)*d*.99,x*Mt/2,.38,.5);n.pop()};l(0,a,2*r,Mt),l(-r,(a+o)/2,o-a,-Mt/2),l(r,(a+o)/2,o-a,Mt/2);for(let h of[-1,1])l(h*(r/2+.65),o,r-1.3,0);u(-1.6,-3,1.5,i>2?4.3:3);for(let h of[-1,1])u(h*r,o,.85,c+.8),u(h*r,a,i>1?1:.8,c+1.1);n.box(0,0,o,2.7,c+1.4,1,t.wall,{j:.02}),X.arch(n,0,0,o+.52,1.35,c+.55,0,"#3b2a1d",{fr:t.stone2,fw:.18,pt:1.15}),n.box(0,c+1.35,o,2.85,.13,1.15,t.wall),X.crenel(n,2.6,.9,c+1.45,t.wall),X.tent(n,t,1.9,-.9,1.35,1.9);for(let h of[-1,1])X.cloth(n,h*1.75,c+.4,o+.36,.55,1.2,"#c89a42","#7a5a3c");X.dummy(n,-2.6,1.2,.3),X.target(n,3.4,1.7,-.6),X.rack(n,t,-.6,.2,.1),n.pop(),n.workers.push([-1.8*s,1.5*s,-1.2,1]),X.brazier(n,1.7,4.4,.9);return}if(e===2){n.push(-.5,0,-1.8,0,s);let r=6.6,a=3.8,o=3.1;n.box(0,0,0,r+.2,.6,a+.3,t.stone,{j:.04});for(let c of[-1,1]){n.vfill(c*r/2,.55,0,a,o,t.wood2,c);for(let l of[-1,0,1])n.box(c*(r/2+.03),.55,l,.1,o*(l?.8:1),.14,t.dark)}n.vault(0,.55,0,r,a,o,t.roof,t.trim),n.push(.4,0,a/2-.1),n.push(0,0,0,Mt/2),n.gable(0,1.95,0,1.6,1.9,1.1,t.roof,{trim:t.trim,pole:0,e:.25}),n.gfill(-.75,1.95,0,1.9,1.1,t.wood2,-1),n.pop();for(let c of[-1,1])n.box(c*.8,0,.7,.2,2,.2,t.dark);X.arch(n,0,.3,.72,.95,1.5,0,t.door,{fr:t.dark,fw:.16}),X.steps(n,0,.75,1.5,2,t.stone),n.push(0,2.35,.82,0,1,Mt/2),n.em=1.5,n.cyl(0,0,0,.24,.24,.05,10,"#3fae52",{cap:1}),n.em=0,n.pop(),n.pop();for(let c of[-2,2.3])X.win(n,t,2,c,1.05,a/2+.02,0,.5,.6);n.pop(),X.low(n,t,[[1.4,4.2],[4.4,4.2],[4.4,-.6]]),X.low(n,t,[[-1.2,4.2],[-4,4.2],[-4,2]]),X.target(n,3.5,.1,-.55),X.target(n,3.6,1.3,-.7),i>1&&X.target(n,3.5,2.5,-.9),X.dummy(n,-2.6,2.4,.3),X.rack(n,t,-.9,1.3,.1),X.banner(n,t,-1.2,4.7,2.9,.9),i>1&&X.banner(n,t,4.3,-.3,3.2,.9),n.workers.push([1.6,2.4,1.2,1]),i>3&&Ti(n,t,2,i,-4,-3,.85,4,{});return}if(n.push(0,0,0,0,s),Pe(n,t,0,1,-.6,-1.8,6.4,3.2,2.2,{rh:2.2,chim:1,bat:1}),n.push(-.6,3.5,-.65,Mt/2),n.gable(0,0,0,1.7,1.3,.8,t.low,{e:.15,trim:t.trim}),n.gfill(-.75,0,0,1.3,.8,t.wood,-1),n.pop(),i>1&&(n.push(-4.2,0,-1.8,0),n.box(0,0,0,1.4,.4,2.4,t.stone2),n.box(0,.4,0,1.3,1.3,2.3,t.wood),n.push(0,0,0,-Mt/2),n.slope([-1.4,1.6,1],[1.4,1.6,1],[1.4,2.4,-.8],[-1.4,2.4,-.8],4,.4,t.low),n.pop(),n.pop()),i>2&&Ti(n,t,0,1,3.8,-2,.85,4,{}),i>1)for(let r of[-2.4,1.3])X.cloth(n,r,2.5,.02,.55,1.5,t.ban,t.gold);if(n.pop(),X.fence(n,[[-4.2,.6],[-4.2,3.9],[-.9,4.3]],t.wood2),X.fence(n,[[.9,4.3],[4.2,3.9],[4.2,.6]],t.wood2),X.dummy(n,-2.9,1.7,.3),X.dummy(n,-1.7,2.6,-.2),X.target(n,3.2,1,-.5),i>1&&X.target(n,2,.9,-.2),X.rack(n,t,.3,.9,0),i>2&&X.rack(n,t,-3.3,3.2,.7),n.workers.push([-2.4,2.1,-1.2,1],[1.8,2.9,2.6,1]),X.brazier(n,3.6,3.2,.9),i>1)for(let r of[-1,1])X.banner(n,t,r*1.05,4.3,2.9,.85)},stab(n,t,e,i){let s=2+Math.ceil(i/2),r=s*1.35;n.push(0,0,-1.7,0,.95),n.box(0,0,-.9,r+.3,2,.16,t.wood,{j:.05});for(let o=0;o<=s;o++){let c=-r/2+o*1.35;n.box(c,0,0,.12,1.25,1.9,t.wood2,{j:.1}),n.box(c,0,.95,.2,2.05,.2,t.dark),n.box(c,0,-.85,.2,2.05,.2,t.dark)}for(let o=0;o<s;o++){let c=-r/2+(o+.5)*1.35;n.box(c,.02,0,1.2,.06,1.7,"#c79f45",{j:.1}),o<s-1&&X.horse(n,c,.15,.05,["#7a4a28","#3b2a20","#c9b79c","#96602e"][o%4]),n.box(c,.75,.98,1.1,.1,.08,t.wood2)}n.gable(0,2,0,r+.3,2.5,1.25,Kn(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1,e:.45});for(let o of[-1,1])n.gfill(o*(r/2+.1),2,0,2.5,1.25,t.wall,o);n.pop(),X.fence(n,[[-4,-.2],[-4,3.6],[-1,4],[2.6,3.8],[3.9,2.4],[3.9,-.2]],t.wood2),X.horse(n,-1.7,1.9,1.1,"#96602e"),i>2&&X.horse(n,1.7,2.1,-.7,"#3b2a20"),i>1&&X.hay(n,3,.6,.95),X.bale(n,-3.1,.5,.4),X.bale(n,-3.2,1.1,.1),n.box(.2,0,3.1,1.5,.36,.5,t.wood2),n.box(.2,.3,3.1,1.3,.07,.34,"#3f87a8")},work(n,t,e,i){let s=.85+i*.04;n.push(-1.2,0,-1,0,s);for(let r of[-2,0,2])for(let a of[-1.4,1.4])n.box(r,0,a,.24,2.3,.24,t.dark);n.box(0,0,-1.4,4.2,2,.14,t.wood,{j:.05}),n.box(-2,0,-.6,.14,1.4,1.6,t.wood2),n.gable(0,2.3,0,4.4,3.2,1.6,Kn(t,i),{trim:i>2?t.trim:t.post,kind:e===2?3:1});for(let r of[-1,1])n.gfill(r*2.1,2.3,0,3.2,1.6,t.wood2,r);n.box(-.7,.7,-.6,1.9,.12,.8,t.wood2);for(let r of[-1,1])n.box(-.7+r*.8,0,-.6,.12,.7,.6,t.dark);X.wheel(n,-.4,.95,-.5,.3),X.wheel(n,1.4,.5,-1.1,.5),n.pop(),n.push(1.9,0,1.6,-.5,.95+i*.05);for(let r of[-1,1]){n.box(r*.55,.4,0,.18,.2,2.6,t.wood);for(let a of[-.95,.95])X.wheel(n,r*.78,.42,a,.42);n.beam([r*.55,.55,-.4],[r*.5,1.7,.1],.15,t.dark),n.beam([r*.55,.55,.7],[r*.5,1.7,.1],.15,t.dark)}n.beam([-.65,1.65,.1],[.65,1.65,.1],.16,t.wood2),n.beam([-.6,.5,-1.15],[.6,.5,-1.15],.16,t.wood2),n.beam([0,.75,.75],[0,2.5,-1.2],.15,t.wood2),n.lathe(0,2.45,-1.25,[[.1,0],[.34,.18],[.36,.3],[.2,.16],[0,.14]],8,"#6d4727"),n.ball(0,2.75,-1.25,.24,"#7d7f80",{d:1}),n.box(0,.75,.85,.6,.5,.5,"#5e5f62"),n.pop(),X.logs(n,-3.2,2,Math.min(4,2+(i>>1)),2.2,.3),n.box(-.6,.62,2.6,1.8,.14,.3,t.wood2);for(let r of[-1,1])n.beam([-.6+r*.6,0,2.4],[-.6+r*.55,.65,2.6],.09,t.dark),n.beam([-.6+r*.6,0,2.8],[-.6+r*.55,.65,2.6],.09,t.dark);if(n.workers.push([-.6,3.1,Mt,1]),i>3){n.push(3.4,0,-1.4,.2),n.box(0,.3,0,1,.16,2.2,t.wood);for(let r of[-1,1])for(let a of[-.8,.8])X.wheel(n,r*.6,.34,a,.34);n.gable(0,1.2,0,1.2,1.1,.5,t.wood2,{rows:3}),n.beam([0,.85,-1],[0,.85,1.8],.26,t.dark,{n:7}),n.pop()}},cranny(n,t,e,i){let s=.8+i*.06;n.push(0,0,-.3,0,s);let r=e===0?"#8f9aa6":e===1?"#cfa66c":"#5b8a3a";n.kind=e===2?3:1,n.with(e===2?"yosun":e===1?"kumtasi":"kaya",()=>n.ball(0,.1,-.5,2.2,r,{d:2,rough:.06,sy:.72,j:.03})),n.kind=0,X.rocks(n,0,-.4,9,2.4,t.stone2,.5),n.box(0,0,1.2,2,1.7,.9,t.stone2,{j:.05}),X.push,n.push(0,0,1.2),X.stones(n,2,1.7,.9,30,t.stone),n.pop(),n.box(0,1.65,1.35,2.4,.26,1.2,t.stone),X.door(n,t,0,0,.05,1.68,0,1,1.35),n.pop(),X.barrel(n,1.7,1.4,.8),X.lamp(n,t,-1.6,1.7,Mt,1.6),i>2&&X.crate(n,1.9,.5,.5,.5)},treas(n,t,e,i){let s=.8+i*.045;if(n.push(0,0,0,0,s),e===0?Pe(n,t,0,i,0,-.4,3.8,3.2,2.2,{rh:2,win:0,base:1,dw:1.1,dh:1.5}):e===1?(Pe(n,t,1,i,0,-.4,3.9,3.4,2.7,{win:0,dw:1.2,dh:1.7}),X.dome(n,0,3.2,-.4,1.2,t.gold,{n:18})):Pe(n,t,2,i,0,-.4,4,3.8,2.4,{win:0,dw:1.1,dh:1.6}),i>1)for(let a of[-1,1])for(let o of[-1.9,1.2])n.cyl(a*2.05,0,o,.42,.36,3,8,t.stone,{j:.08}),n.cyl(a*2.05,3,o,.5,.5,.16,8,t.trim,{cap:1}),i>3&&(e===1?X.dome(n,a*2.05,3.2,o,.5,t.gold,{n:12}):n.croof(a*2.05,3.15,o,.62,.7,8,Kn(t,i)));n.pop(),n.kind=2;let r=14+i*14;n.lathe(-1.9,0,2.5,[[.6+i*.05,0],[.4+i*.04,.2+i*.02],[.12,.4+i*.05],[0,.44+i*.05]],9,"#e6ac2a");for(let a=0;a<r;a++){let o=n.r()*6.28,c=Math.sqrt(n.r())*(.7+i*.06),l=Math.max(.02,(.42+i*.05)*(1-c/(.62+i*.05)));n.cyl(-1.9+Math.sin(o)*c,l,2.5+Math.cos(o)*c,.085,.085,.035,6,n.j("#f5c53c",.15),{cap:1})}n.kind=0,n.push(1.7,0,2.5,-.3),n.box(0,0,0,.95,.42,.6,"#7a4a26"),n.kind=2,n.box(0,.4,0,.82,.1,.48,"#f0bd38"),n.kind=0,n.box(0,.46,-.34,.95,.1,.55,"#7a4a26",{rx:-1.1});for(let a of[-1,0,1])n.box(a*.4,0,.01,.08,.44,.64,t.trim);n.pop();for(let a of[-1,1])X.brazier(n,a*1.05,2.3,.85,.8)},rally(n,t,e,i){n.cyl(0,-.12,0,3.2,3.1,.2,24,t.stone2,{cap:1,top:se(t.stone,"#7b6a50",.35),j:.1});for(let r=0;r<12;r++){let a=r/12*6.283;n.ball(Math.sin(a)*.85,.14,Math.cos(a)*.85,.2,t.stone2,{d:1,j:.15})}for(let r=0;r<6;r++){let a=r*1.05;n.beam([Math.sin(a)*.62,.1,Math.cos(a)*.62],[Math.sin(a)*-.06,.85,Math.cos(a)*-.06],.14,"#4a2f1a",{n:5})}n.em=1.6,n.ball(0,.16,0,.42,"#ff6212",{d:1,sy:.4}),n.em=0,n.fires.push([...n.at(0,.3,0).toArray(),1.7+i*.12]),n.smokes.push(n.at(0,1.9,0).toArray());for(let r=0;r<4;r++){let a=.8+r*1.571;n.push(Math.sin(a)*1.9,.08,Math.cos(a)*1.9,a),n.push(-.55,.16,0,0,1,0,-Mt/2),n.cyl(0,0,0,.17,.17,1.1,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop()}let s=1+i;for(let r=0;r<s;r++){let a=Mt+(r-(s-1)/2)*.52;X.banner(n,t,Math.sin(a)*3,Math.cos(a)*3,3+(r===s>>1?.7:0),.95)}for(let r=0;r<Math.min(3,i-1);r++){let a=[2.2,4.1,1.45][r],o=Math.sin(a)*4.1,c=Math.cos(a)*3.6;n.push(o,0,c,a+Mt);let l=n.kind;n.kind=4;let u=r%2?"#e8dcc0":t.ban,h=.95,f=1.15,d=1.5;for(let g of[-1,1]){let x=[g*h,0,f],p=[g*h,0,-f],m=[0,d,-f],M=[0,d,f];n.quad(x,p,m,M,n.j(u,.03)),n.quad(M,m,p,x,n.j(u,.03))}n.tri([h,0,-f],[0,d,-f],[-h,0,-f],se(u,"#000",.2)),n.tri([-h,0,f],[-.18,0,f],[0,d,f],ge(u)),n.tri([.18,0,f],[h,0,f],[0,d,f],ge(u)),n.tri([-.18,0,f-.02],[.18,0,f-.02],[0,d,f-.02],ge("#2a1c12")),n.kind=l,n.pop()}},trap(n,t,e,i){n.lathe(0,-.5,0,[[1.4,0],[1.75,.55],[2.1,.75],[2.35,.62],[2.5,.48]],16,"#6b4c2c"),n.cyl(0,-.48,0,1.45,1.45,.02,14,"#2d1d10",{cap:1,top:"#23160c"});for(let s=0;s<6+i*3;s++){let r=n.r()*6.28,a=Math.sqrt(n.r())*1.2;n.beam([Math.sin(r)*a,-.45,Math.cos(r)*a],[Math.sin(r)*a*.9,.35+n.r()*.3,Math.cos(r)*a*.9],.14,"#a5794a",{tp:.05})}for(let s=0;s<10;s++){let r=s/10*6.28;n.beam([Math.sin(r)*2.3,0,Math.cos(r)*2.3],[Math.sin(r)*2.9,.75,Math.cos(r)*2.9],.13,t.wood2,{tp:.1})}},f0(n,t,e,i){let s=.85+i*.04;n.push(0,0,0,0,s),Pe(n,t,e,i,-.2,-.3,3.8,3,1.9,{rh:e===2?1.2:1.9}),n.pop();let r=n.sub([-3.05*s+.25,1.05,-.3],[1,0,0],-.8);for(let a of[-.35,.35])for(let o=0;o<12;o++){let c=o/12*6.283,l=(o+1)/12*6.283,u=1.55;r.beam([a,Math.sin(c)*u,Math.cos(c)*u],[a,Math.sin(l)*u,Math.cos(l)*u],.13,t.dark),o%2&&r.beam([a,0,0],[a,Math.sin(c)*u,Math.cos(c)*u],.09,t.wood2)}for(let a=0;a<12;a++){let o=a/12*6.283;r.push(0,Math.sin(o)*1.45,Math.cos(o)*1.45,0,1,-o),r.box(0,-.04,0,.8,.07,.5,t.wood2),r.pop()}n.beam([-3.4*s,1.05,-.3],[-1.6,1.05,-.3],.18,t.dark,{n:6}),n.box(-3.45*s,-1,-.3,.2,2.2,.3,t.dark),X.logs(n,2.4,1.6,Math.min(5,2+i),2.4,.15),i>1&&X.logs(n,.2,3,Math.min(4,1+i),2,1.6,.17),n.box(1.6,.5,3.4,1.6,.1,.7,t.wood2),n.box(1.6,0,3.4,.9,.5,.5,t.dark),n.cyl(1.7,.6,3.4,.01,.01,.01,3,"#aaa"),n.push(1.7,.6,3.4,0,1,0,Mt/2),n.cyl(0,-.02,0,.34,.34,.04,14,"#c3c9ce",{cap:1,bot:1}),n.pop(),n.workers.push([.9,3.6,1.6,1]);for(let a=0;a<4;a++)n.cyl(-1.4+n.r()*1.5,0,2+n.r(),.22,.17,.3,7,"#7a5230",{cap:1,top:"#d9ae74"})},f1(n,t,e,i){for(let s=0;s<12;s++)n.box(-1-s*.42,.22,.4,.38,.1,1.7,t.wood2,{j:.16});for(let s=0;s<4;s++)for(let r of[-.45,1.25])n.beam([-1.3-s*1.35,-1.6,r],[-1.3-s*1.35,.75,r],.2,t.dark,{n:6});n.push(1.6,0,-1,0,.7+i*.035),Pe(n,t,e===1?1:e,i,0,0,2.8,2.4,1.6,{}),n.pop(),n.push(-.5,0,-1),n.beam([0,0,0],[0,3,0],.26,t.dark),n.beam([-1.7,3.3,0],[.9,2.7,0],.18,t.wood2),n.beam([0,2,0],[-1,3.1,0],.1,t.dark),n.beam([-1.6,3.25,0],[-1.6,1.4,0],.04,"#d6c08a"),n.push(-1.6,1.2,-.8,0,1,Mt/2),n.cyl(0,0,0,.18,.18,1.6,7,"#8a5c34",{cap:1,bot:1,top:"#d9ae74"}),n.pop(),n.pop(),X.logs(n,1.7,1.9,Math.min(5,2+i),2.6,1.5),i>2&&X.logs(n,2.9,-.3,3,2,.2),n.workers.push([.4,1.2,1.2,1]);for(let s=0;s<5;s++)n.push(-3.4-s*.36,-.42,2.2,0,1,Mt/2),n.cyl(0,0,0,.17,.17,2.6,6,n.j("#8a5c34",.1),{cap:1,bot:1}),n.pop();X.lamp(n,t,-5.6,1.1,Mt,1.7)},f2(n,t,e,i){let s="#a2614a";n.push(-.8,0,-.6,0,.85+i*.04),n.lathe(0,0,0,[[1.5,0],[1.55,.7],[1.3,1.6],[.7,2.3],[.45,2.7],[.4,3.1],[.28,3.1],[.28,2.8]],14,s,{rib:1}),X.rstones(n,1.55,.8,30,"#ab6a50"),X.arch(n,0,0,1.56,.95,1.1,0,"#ff8a2a",{em:1.8,fr:"#8a3d20",fw:.18}),n.fires.push([...n.at(0,.15,1.55).toArray(),.6]),n.smokes.push(n.at(0,3.2,0).toArray()),n.pop();let r=(a,o,c,l)=>{n.push(a,0,o,l);for(let u=0;u<c;u++)for(let h=0;h<4;h++)for(let f=0;f<2;f++)n.box((h-1.5)*.34,u*.19,(f-.5)*.5,.3,.17,.46,s,{j:.16});n.pop()};r(1.6,.4,2+i,.1),r(1.9,1.7,1+i,-.2),i>2&&r(.4,2.3,i,.4),n.ball(-2.4,0,1.7,.8,"#94604a",{sy:.55,d:1,rough:.1});for(let a of[-1,1])n.box(2.4,0,-1.5+a*.8,.14,1.7,.14,t.dark);n.slope([1.3,1.6,-.4],[3.4,1.6,-.4],[3.4,2.2,-2.4],[1.3,2.2,-2.4],5,.4,Kn(t,i),{kind:e===2?3:1}),r(2.4,-1.6,3,0),n.workers.push([.6,1.1,1.8,1])},f3(n,t,e,i){n.lathe(0,-.9,0,[[1.1,0],[1.6,.25],[1.7,.5],[2.2,.62],[2.35,.92],[2.7,1.02],[3,.88]],16,"#93604a",{rib:1}),n.cyl(0,-.86,0,1.2,1.2,.02,12,"#6b3a28",{cap:1,top:"#7d4a38"}),n.push(0,0,0);for(let s of[-1,1])n.beam([s*1.9,-.2,-1.2],[s*.1,2.7,0],.17,t.dark),n.beam([s*1.9,-.2,1.2],[s*.1,2.7,0],.17,t.dark);n.beam([-.5,2.7,0],[.5,2.7,0],.15,t.wood2,{n:6}),n.beam([0,2.7,0],[0,.7,0],.04,"#d6c08a"),n.cyl(0,.35,0,.24,.32,.4,8,t.wood2,{cap:1,top:"#93604a"}),n.pop(),n.beam([-2.6,.1,1.2],[-1.2,-.75,.5],.1,t.wood),n.beam([-2.3,.1,1.6],[-.9,-.75,.9],.1,t.wood);for(let s=1;s<6;s++){let r=s/6;n.beam([-2.6+1.4*r,.1-.85*r,1.2-.7*r],[-2.3+1.4*r,.1-.85*r,1.6-.7*r],.07,t.wood2)}n.ball(2.9,0,1.5,.8,"#9c644c",{sy:.6,rough:.1}),n.ball(2.4,0,2.3,.5,"#9c644c",{sy:.6,rough:.1}),X.cart(n,1.2,3.1,1.3,"#9c644c"),i>1&&(n.push(-2.6,0,-2,.4,.6+i*.03),Pe(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop()),n.workers.push([2.2,1.6,1,1]);for(let s=0;s<i;s++)n.lathe(-2.4+s*.5,0,2.9,[[.13,0],[.24,.2],[.2,.42],[.1,.5],[.14,.58]],8,"#b8683f")},f4(n,t,e,i){let s=e===1?"#b98a58":"#75777a";n.kind=1;for(let[r,a,o,c]of[[0,.3,-2.2,2.9],[-2.2,.1,-1.4,1.9],[2.3,.1,-1.6,2],[.8,1.8,-2.8,1.8],[-1.2,1.4,-3,1.6]])n.with("kaya",()=>n.ball(r,a,o,c,s,{d:2,rough:.12,j:.05}));n.kind=0,n.box(0,0,.4,1.7,1.9,1.4,"#17110d",{j:0});for(let r of[-1,1])n.box(r*.95,0,1.15,.28,2,.28,t.dark);n.box(0,1.95,1.15,2.5,.3,.34,t.dark),n.beam([-.95,1.5,1.15],[-.5,2,1.15],.13,t.wood),n.beam([.95,1.5,1.15],[.5,2,1.15],.13,t.wood),n.em=1.2,n.box(.7,1.3,1.34,.16,.24,.16,"#ffb347",{j:0}),n.em=0,n.lamps.push([...n.at(.7,1.4,1.5).toArray(),1]);for(let r of[-.35,.35])n.beam([r,.1,.6],[r,.1,4.2],.07,"#5d6168");for(let r=0;r<9;r++)n.box(0,.02,.9+r*.4,1.05,.07,.14,t.wood);n.push(0,.1,2.7),n.box(0,.22,0,.85,.5,1.05,"#54402e",{tp:1.15});for(let r of[-1,1])for(let a of[-.3,.3])n.push(r*.38,.16,a,0,1,0,Mt/2),n.cyl(0,-.05,0,.17,.17,.1,8,"#33363b",{cap:1,bot:1}),n.pop();for(let r=0;r<9;r++)n.ball((n.r()-.5)*.6,.76,(n.r()-.5)*.8,.2,r%3?"#6f7f92":"#b7c4d2",{d:0,j:.15});n.pop();for(let r=0;r<4+i*3;r++)n.ball(1.9+(n.r()-.5)*1.1,.15+n.r()*.15*i,1.9+(n.r()-.5)*1.1,.26,r%3?"#6d7c8f":"#c4d0dc",{d:0,j:.15});n.workers.push([-1.6,1.8,2.8,1]),i>2&&(n.push(-2.8,0,1.7,.4,.55),Pe(n,t,e,i,0,0,2.8,2.4,1.6,{}),n.pop())},f5(n,t,e,i){let s=e===1?"#d2aa72":e===0?"#9299a1":"#9a9a8c",r=[3.4,2.3,1.2];n.kind=1,r.forEach((a,o)=>{for(let c=0;c<6;c++){let l=-3+c*1.2,u=-2.7+o*1.05;n.box(l+(n.r()-.5)*.2,-.2,u,1.24,a+n.r()*.45,1.25,s,{j:.08})}}),n.kind=0,X.rocks(n,0,.9,10,3,s,.35);for(let a=0;a<2+i*2;a++)n.box(-1.9+a%4*.8,(a/4|0)*.5,2.3,.72,.48,.6,se(s,"#fff",.18),{j:.06,ry:(n.r()-.5)*.1});n.push(2.3,0,1.1,-.5),n.beam([0,0,0],[0,3.1,0],.24,t.dark);for(let a of[-1,1])n.beam([a*.8,0,.3],[0,1.7,0],.13,t.dark);n.beam([.8,2.6,0],[-1.9,3.9,0],.17,t.wood2),n.beam([-1.85,3.85,0],[-1.85,1.9,0],.04,"#d6c08a"),n.box(-1.85,1.45,0,.6,.45,.5,se(s,"#fff",.2)),X.wheel(n,.1,1,.25,.5),n.pop(),n.workers.push([-.4,1.5,Mt,1],[.9,1.8,2.6,1]),i>2&&X.cart(n,.8,3.3,1.4,s)},f6(n,t,e,i){mh(n,t,e,i,4.4,3.4,0)},f7(n,t,e,i){mh(n,t,e,i,4.2,3.4,1)},f8(n,t,e,i){mh(n,t,e,i,4.4,3.2,2)}};X.palmPot=(n,t,e)=>{n.lathe(t,0,e,[[.2,0],[.32,.3],[.28,.4],[.2,.36],[0,.36]],8,"#b8683f");for(let i=0;i<7;i++){let s=i*.9;n.beam([t,.4,e],[t+Math.sin(s)*.5,.95+i%2*.25,e+Math.cos(s)*.5],.1,"#4f8a3a",{d:.03,tp:.2})}};function mh(n,t,e,i,s,r,a){let o=s,c=r,l=e===1?"#a87a44":"#6b4a2b",u=a===1?["#b8933f","#d3b566"]:a===0?["#ab8839","#c8aa58"]:["#76893c","#b9a04c"];n.box(0,-.12,.3,o*2,.2,c*2-.6,l,{j:.02});let h=9,f=.55+i*.09;for(let g=0;g<h;g++){let x=-c+.95+g*(c*2-1.3)/(h-1);n.box(0,.04,x,o*1.94,.1,.36,l,{tz:.5,tp:.99,j:.08});let p=Math.round(o*2/.26*f);for(let m=0;m<p;m++){let M=-o+.25+(m+n.r()*.7)*(o*2-.5)/p;if(a===0&&M<-o+3&&x<-c+3||a===1&&M>-1.7&&M<3.6&&x<-c+3.2)continue;let b=(.55+i*.06)*(.8+n.r()*.4),S=n.r()*3,E=Math.cos(S)*.13,w=Math.sin(S)*.13,y=se(u[0],u[1],n.r()),T=se(y,l,.5);for(let[N,D]of[[E,w],[-w,E]]){let B=[M-N,.1,x-D],H=[M+N,.1,x+D],z=[M+N*1.25,.1+b,x+D*1.25],W=[M-N*1.25,.1+b,x-D*1.25],G=[0,1,.25],at=n.ao,k=n.kind;n.ao=0,n.kind=2,n.tri(B,H,z,[T,T,y],G,G,G,[0,0,.28]),n.tri(B,z,W,[T,y,y],G,G,G,[0,.28,.28]),n.tri(H,B,W,[T,T,y],G,G,G,[0,0,.28]),n.tri(H,W,z,[T,y,y],G,G,G,[0,.28,.28]),n.ao=at,n.kind=k}}}if(X.fence(n,[[-o-.3,-c+.2],[-o-.3,c+.3],[-.9,c+.3]],t.wood2,.65),X.fence(n,[[.9,c+.3],[o+.3,c+.3],[o+.3,-c+.2]],t.wood2,.65),a===0)n.push(-o+1.3,0,-c+1.1,.2,.62+i*.03),Pe(n,t,e,i,0,0,3.2,2.7,1.7,{chim:1}),n.pop(),X.hay(n,o-.8,-c+.5,1);else if(a===1){let g=2.7+i*.3;n.push(0,0,-c+1.2),e===0?n.cyl(0,0,0,1.25,.85,g,8,t.wood2,{j:.12}):(n.cyl(0,0,0,1.3,.9,g,12,t.wall,{j:.04}),e===2&&X.rstones(n,1.28,g,40,t.stone,0,.9)),X.door(n,t,e,0,0,1.22,0,.7,1.15),X.win(n,t,e,0,g*.6,1.05,0,.36,.45),e===1?X.dome(n,0,g,0,.95,t.trim,{n:12}):n.croof(0,g-.05,0,1.2,1.2,12,Kn(t,i),{bell:1,kind:e===2?3:1});let x=n.sub([0,g*.97,1.35],[0,0,1],.7);for(let p=0;p<4;p++){x.push(0,0,0,0,1,0,p*Mt/2+.3),x.beam([0,0,0],[0,2.3,0],.1,t.dark);for(let M=0;M<6;M++)x.box(.24,.55+M*.3,.02,.5,.05,.04,t.wood);let m=x.kind;x.kind=4,x.quad([.02,.5,.05],[.5,.5,.05],[.5,2.2,.05],[.02,2.2,.05],"#efe2c0"),x.quad([.5,.5,.03],[.02,.5,.03],[.02,2.2,.03],[.5,2.2,.03],"#cdbd96"),x.kind=m,x.pop()}if(x.ball(0,0,.05,.16,t.trim,{d:0}),n.beam([0,g*.97,.6],[0,g*.97,1.35],.16,t.dark,{n:6}),i>2){if(n.push(2.5,0,.1),e===0){for(let p=0;p<12;p++){let m=p/12*6.283;n.box(Math.sin(m)*.8,0,Math.cos(m)*.8,.43,2.5,.12,t.wood2,{ry:m,j:.14})}n.cyl(0,0,0,.78,.78,2.5,12,t.dark);for(let p of[.5,1.5])n.cyl(0,p,0,.89,.89,.11,12,t.dark);n.croof(0,2.45,0,1.15,.75,12,t.low)}else if(e===1)n.cyl(0,0,0,.82,.8,.6,14,t.stone2),n.cyl(0,.6,0,.8,.78,1.8,14,t.wall),n.cyl(0,2.1,0,.81,.81,.3,14,t.acc),X.dome(n,0,2.4,0,.78,t.wall,{n:14});else{for(let p=0;p<4;p++){let m=p*1.571+.8;n.beam([Math.sin(m)*.6,0,Math.cos(m)*.6],[Math.sin(m)*.6,.5,Math.cos(m)*.6],.14,t.dark)}n.with("saz",()=>n.cyl(0,.5,0,.76,.8,1.8,12,"#8d7044")),n.croof(0,2.25,0,1.15,.65,12,t.low2)}n.pop()}n.pop()}else for(let g=0;g<2+(i>>1);g++)X.hay(n,o-.9-g*1.3,-c+.4,.8);let d=a===1?2.6:1.2;n.beam([d,0,.6],[d,1.7,.6],.08,t.dark),n.beam([d-.55,1.2,.6],[d+.55,1.2,.6],.07,t.dark),n.box(d,.7,.6,.42,.62,.26,t.acc,{tp:.8}),n.box(d-.42,1.08,.6,.4,.2,.18,t.acc),n.box(d+.42,1.08,.6,.4,.2,.18,t.acc),n.ball(d,1.55,.6,.18,"#d8bb7c"),n.cyl(d,1.66,.6,.34,.3,.05,8,"#8a6a30",{cap:1}),n.cyl(d,1.7,.6,.17,.1,.22,8,"#8a6a30",{cap:1}),n.workers.push([-1.2,c-.4,2.6,1]),i>1&&X.sack(n,1.5,c+.9,.36)}function Xg(n,t,e){for(let s=0;s<6;s++){let r=s/6*6.283+.5,a=(s+1)/6*6.283+.5;n.box(Math.sin(r)*e,0,Math.cos(r)*e,.13,.62,.13,t.wood2,{j:.15}),n.beam([Math.sin(r)*e,.5,Math.cos(r)*e],[Math.sin(a)*e,.5,Math.cos(a)*e],.035,"#dcc48e")}n.box(0,0,e*.4,.1,1,.1,t.post),n.box(0,.7,e*.4+.06,.8,.45,.07,t.wood2),n.box(0,.88,e*.4+.11,.3,.07,.03,"#f3e2b4",{j:0}),n.box(0,.77,e*.4+.11,.07,.3,.03,"#f3e2b4",{j:0}),X.logs(n,-e*.35,-e*.1,2,1.4,.5,.13),X.crate(n,e*.4,-.2,.45,.3)}function fa(n,t,e,i,s){let r=ki[t],a=new En(n.length*31+n.charCodeAt(0)*7+n.charCodeAt(n.length-1)+t*101);a.workers=[],a.subs=[],a.sub=(l,u,h)=>{let f=new En(5);return f.ao=0,a.subs.push({g:f,p:a.at(...l),ax:u,sp:h,m:a.m.clone()}),f};let o=Is(e),c=If(n);return a.t=o,c&&(Yg(a,r,t,n,i),a.push(0,c,0)),!o&&n[0]!=="f"?(Xg(a,r,i*.62),a.workers=[]):(a.skel=!!s,Wg[n](a,r,t,Math.max(1,o)),s&&(a.skel=!1,a.fires=[],a.smokes=[],a.workers=[],a.subs=[],X.scaf(a,r,i,Math.min(4.6,Math.max(2.6,a.top*.62))))),a.workers.forEach(l=>l[3]=c),a}var Rf={main:"a",palace:"a",acad:"a",treas:"c",embassy:"c",market:"d",smith:"d",barr:"b",stab:"b",work:"b",ware:"b",gran:"c",tower:"c",cranny:"c"},qg=[{a:"z0a",b:"z0b",c:"z0c",d:"z0d"},{a:"z1a",b:"z1b",c:"z1b",d:"z1d"},{a:"z2a",b:"z2b",c:"z2b",d:"z2d"}],If=n=>n==="main"?.34:Rf[n]?.2:0;function Yg(n,t,e,i,s){let r=qg[e][Rf[i]];e===0&&i==="market"&&(r="z0c"),e===1&&i==="embassy"&&(r="z1a"),e===2&&i==="market"&&(r="z2b");let a=If(i),o=i==="main"?7.3:s*.94,c=4,l=n.ao,u=Ee(r,e===1?.94:1),h=e===1&&r==="z1d"?"#bf7a60":t.stone;n.ao=0,n.kind=2;for(let f=0;f<c;f++)for(let d=0;d<c;d++){let g=-o+f*2*o/c,x=g+2*o/c,p=-o+d*2*o/c,m=p+2*o/c,M=Math.max(1,Math.round(2*o/4.6)),b=f/c*M,S=(f+1)/c*M,E=(1-d/c)*M,w=(1-(d+1)/c)*M;n.quad([g,a,m],[x,a,m],[x,a,p],[g,a,p],u,0,[[b,w],[S,w],[S,E],[b,E]])}n.kind=0;for(let[f,d,g]of[[0,o,0],[o,0,Mt/2],[0,-o,Mt],[-o,0,-Mt/2]]){n.push(f,0,d,g);let x=Math.round(2*o/1.05);for(let p=0;p<x;p++){let m=2*o/x;n.with(e===1?r==="z1a"&&p%1===0?"siva":"kumtasi":"kaya",()=>n.box(-o+(p+.5)*m,-.1,-.04,m-.04,a+.08+n.r()*.05,.3,h,{j:.1,tz:.86,tp:.97}))}e===1&&i==="main"&&n.box(0,.02,.13,2*o,a*.7,.06,t.trim),n.pop()}if(r==="z2d"){n.em=1.5;for(let[f,d]of[[0,-.8],[.73,0],[0,.78],[-.76,0]])for(let g=0;g<4;g++){let x=g*1.571+.4;n.box(f*o+Math.sin(x)*.13,a-.02,d*o+Math.cos(x)*.13,.15,.05,.15,"#58d66c",{ry:x,j:0})}n.em=0}if(i==="tower"){if(e===1)for(let f=0;f<3;f++)n.box(0,0,o+.55-f*.25,1.7,.08+f*.07,.28,t.stone);else X.rocks(n,0,0,9,o*.1,t.stone,.1);n.with("kaya",()=>{for(let f=0;f<9;f++){let d=f*.7+.3,g=o*(1+n.r()*.15);n.ball(Math.sin(d)*g,.1,Math.cos(d)*g,.28+n.r()*.32,e===1?"#cdb084":t.stone,{d:1,rough:.17,sy:.75,j:.08})}})}n.ao=l}function Pf(n,t,e,i){let s=ki[n],r=new En(77+n),a=Is(t),o=e.n,c=i;r.workers=[],r.subs=[];let l=x=>e.at(x),u=120,h=e.gate,f=[];for(let x=0;x<=u;x++){let p=h+e.gap+(6.28318-2*e.gap)*x/u,m=l(p);f.push([m[0],c(m[0],m[1]),m[1],p])}let d=[.9,2.1,2.5,3,3.4,3.8][a],g=a<3&&n!==1||!a;for(let x=0;x<u;x++){let p=f[x],m=f[x+1],M=m[0]-p[0],b=m[2]-p[2],S=Math.hypot(M,b),E=Math.atan2(-b,M),w=Math.min(p[1],m[1])-.3;if(r.push((p[0]+m[0])/2,w,(p[2]+m[2])/2,E),a)if(g){let y=Math.round(S/.42);for(let T=0;T<y;T++){let N=-S/2+(T+.5)*S/y,D=d+.3+r.r()*.25;r.cyl(N,0,0,.23,.2,D,6,r.j(s.wood,.16)),r.cyl(N,D,0,.2,0,.36,6,s.wood2)}r.box(0,d*.45,-.2,S,.14,.1,s.dark),r.box(0,d*.85,-.2,S,.14,.1,s.dark),r.box(0,d*.45,.22,S,.12,.08,s.dark),a>1&&(r.box(0,d*.62,-.62,S+.05,.12,.8,s.wood2,{j:.1}),r.box(0,.2,-.9,.14,d*.62,.14,s.dark))}else{let y=n===1?s.wall:s.stone,T=2.1;r.box(0,0,0,S+.12,d+.3,T,y,{j:.05,tz:.86,tp:1});for(let D=0;D<(n===1?5:11);D++){let B=(r.r()-.5)*(S-.3),H=.2+r.r()*(d-.3);for(let z of[1,-1])r.r()<.7&&r.box(B,H,z*T/2*(1-.14*H/d),.3+r.r()*.35,.17+r.r()*.15,.1,y,{j:.2})}n===1&&r.box(0,d*.78,0,S+.1,.16,T*.96,s.trim),r.box(0,d+.28,0,S+.1,.12,T*.95,n===1?s.stone:s.stone2);let N=Math.max(1,Math.round(S/.8));for(let D=0;D<N;D++){let B=-S/2+(D+.5)*S/N;n===0?(r.cyl(B-.2,d+.3,T*.38,.16,.13,.85,5,r.j(s.wood,.15)),r.cyl(B-.2,d+1.15,T*.38,.13,0,.25,5,s.wood2),r.cyl(B+.18,d+.3,T*.38,.16,.13,.75,5,r.j(s.wood,.15)),r.cyl(B+.18,d+1.05,T*.38,.13,0,.25,5,s.wood2)):n===1?r.box(B,d+.36,T*.38,.44,.5,.26,y,{tp:.7}):r.box(B,d+.36,T*.38,.5,.42,.3,y,{j:.12})}r.box(0,d+.36,-T*.4,S,.3,.1,n===1?y:s.wood,{})}else if(r.box(-S/2,0,0,.16,1.3,.16,s.wood2,{j:.15}),x%9)for(let y of[.7,1.1])r.box(0,y,0,S,.1,.08,s.wood2,{j:.12});r.pop()}if(a){let x=a<3?[1,3,5,7]:[1,2,3,4,5,6,7];for(let p of x){let m=p/8*6.28318,M=l(m),b=c(M[0],M[1])-.3;if(r.push(M[0],b,M[1],0),g)Ti(r,s,0,2,0,0,.95,d+1.5,{fire:1});else if(n===0){r.cyl(0,0,0,1.45,1.3,d+1.3,12,s.stone,{j:.08}),X.rstones(r,1.42,d+1.2,54,s.stone,0,1.3),r.cyl(0,d+1.2,0,1.6,1.6,.2,12,s.dark,{cap:1});for(let S=0;S<8;S++){let E=S/8*6.283;r.box(Math.sin(E)*1.35,d+1.4,Math.cos(E)*1.35,.16,1.1,.16,s.dark)}r.cyl(0,d+1.4,0,1.45,1.45,.45,12,s.wood,{j:.12}),r.croof(0,d+2.4,0,2,1.7,18,s.roof,{bell:1}),X.flag(r,0,d+4.6,0,1.1,.5,s.ban,.5),r.beam([0,d+3.9,0],[0,d+4.9,0],.07,s.trim),r.lamps.push([...r.at(0,d+1.9,0).toArray(),1.1])}else Ti(r,s,n,a,0,0,n===1?1.35:1.3,d+(n===1?2.2:1.5),{wall:1});r.pop()}}if(a){let x=l(h),p=c(x[0],x[1])-.3,m=2.2;r.push(x[0],p,x[1]);let M=g?s.wood:n===1?s.wall:s.stone,b=d+1.6;for(let S of[-1,1]){if(r.push(S*(m+.5),0,0),n===2&&!g)r.cyl(0,0,0,1.45,1.25,b,14,M,{j:.08}),X.rstones(r,1.42,b,60,M,0,1.25),r.cyl(0,b,0,1.5,1.5,.25,14,s.wood2,{cap:1}),X.brazier(r,0,0,.5,1.5,b+.2);else{if(r.box(0,0,0,2.2,b,2.3,M,{j:.04,tp:.94}),g)for(let E=0;E<6;E++)for(let w of[-1.12,1.12])r.box(-.95+E*.38,0,w,.3,b,.14,s.wood2,{j:.14});else X.stones(r,2.2,b,2.3,n===1?26:60,M);if(n===1&&!g)r.box(0,b-.7,0,2.24,.2,2.34,s.trim),X.crenel(r,2,2.1,b,M),X.dome(r,0,b,0,.72,s.gold,{n:14});else{r.box(0,b,0,2.5,.16,2.6,s.wood2);for(let E of[-1,1])for(let w of[-1,1])r.box(E*1.05,b,w*1.1,.16,1.2,.16,s.dark);for(let E of[-1.2,1.2])r.box(0,b+.1,E,2.4,.5,.1,s.wood);r.croof(0,b+1.2,0,1.95,1.5,16,g?s.low:s.roof,{bell:1,kind:1})}}X.cloth(r,0,b-.5,1.32,1,2,s.ban,s.trim),r.pop(),X.brazier(r,S*1.75,2.3,1.1,1.1,.3)}r.box(0,2.6,0,m*2-.8,b-2.9,1.5,M,{bot:1,j:.03}),n===0||g?r.gable(0,b-.3,0,m*2-1,2,1.1,g?s.low:s.roof,{trim:s.trim,e:.25}):X.crenel(r,m*2-1,1.4,b-.3,M);for(let S of[-1,1]){r.push(S*(m-.75),.3,-.7,S*-1.25);for(let E=0;E<4;E++)r.box(-S*(.2+E*.34),0,0,.32,2.35,.12,s.door,{j:.12});r.box(-S*.7,.5,.08,1.35,.12,.06,"#45474c"),r.box(-S*.7,1.7,.08,1.35,.12,.06,"#45474c"),r.pop()}for(let S=0;S<6;S++)r.beam([-1.25+S*.5,2.2,.3],[-1.25+S*.5,3,.3],.09,"#3a3c40");r.pop()}return r}var Zg=["#e8b48a","#c98c5c","#dfa87c"],xh=class extends En{part(t,e){let i=this.fxv;this.fxv=t,e(),this.fxv=i}tri(t,e,i,s,r,a,o){let c=this.fxv||0;super.tri(t,e,i,s,r,a,o,[c,c,c])}};function Kg(n,t){let e=new xh(3+t),i=ki[t],s=i.ban,r=Zg[t],a=t===1?"#d9b04a":"#b6bec6",o="#3a2a1e";e.ao=0,e.mat=me.duz;let c=(g,x)=>{for(let[p,m]of[[-1,1],[1,2]])e.part(m,()=>{e.box(p*.11,.1,0,.15,.44,.17,g,{j:0}),e.box(p*.11,0,.03,.17,.13,.27,x,{j:0})})},l=(g,x,p)=>{for(let[m,M,b]of[[-1,3,x],[1,4,p]])e.part(M,()=>{e.box(m*.3,.62,0,.13,.38,.15,g,{j:0}),e.ball(m*.3,.58,.01,.08,r,{d:0,j:0}),b&&b(m*.3)})},u=(g=1.3)=>{e.ball(0,g,0,.2,r,{d:1,j:0,smooth:1}),e.box(0,g-.03,.19,.05,.06,.05,se(r,"#a05a30",.3),{j:0})},h=(g,x=o)=>{e.box(0,.5,0,.42,.56,.28,g,{tp:.9,j:0}),e.box(0,.54,0,.45,.08,.31,x,{j:0})},f=(g=1.36)=>{if(t===0)e.cyl(0,g,0,.23,.05,.24,9,a,{cap:1}),e.cyl(0,g-.03,0,.245,.245,.07,9,"#c99a3c"),e.box(0,g-.16,.2,.05,.18,.05,a,{j:0});else if(t===1)e.lathe(0,g-.06,0,[[.23,0],[.27,.1],[.2,.24],[.05,.33],[0,.42]],9,"#f0e6cc"),e.ball(0,g+.16,.19,.06,"#16a09a",{d:0});else{e.cyl(0,g,0,.23,.1,.2,9,a,{cap:1});for(let x of[-1,1])e.beam([x*.2,g+.06,0],[x*.36,g+.16,0],.08,"#efe6cf"),e.beam([x*.36,g+.16,0],[x*.38,g+.34,0],.06,"#efe6cf",{tp:.3})}},d=g=>{e.push(g-.1,.68,.12,-Math.PI/2+.25,1,Math.PI/2),e.cyl(0,0,0,.33,.33,.05,12,s,{cap:1,bot:1}),e.cyl(0,.02,0,.35,.35,.05,12,i.trim),e.ball(0,.07,0,.09,a,{d:0}),e.pop()};if(n==="inf")c("#6d5a45",o),h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0,tp:.92}),l(s,d,g=>{e.beam([g,.56,.05],[g,.62,.78],.07,"#dfe5ea",{d:.03,tp:.4}),e.box(g,.53,.14,.22,.06,.06,"#c99a3c",{j:0})}),u(),f(),e.box(0,.62,-.19,.4,.5,.04,se(s,"#000",.2),{j:0});else if(n==="spr")c("#6d5a45",o),h(se(s,"#fff",.15)),e.box(0,.74,0,.47,.26,.32,"#8c6a42",{j:0,tp:.92}),l(s,d,g=>{e.beam([g,.1,.12],[g,1.95,.12],.05,"#8a5c34"),e.box(g,1.93,.12,.11,.3,.04,a,{tp:.05,j:0}),e.box(g,1.7,.12,.02,.2,.02,s,{j:0})}),u(),f();else if(n==="arc"){c("#7d6a4c","#5b3f28"),h(se(s,"#6b7a3a",.35),"#7a5230"),l("#a98a5c",g=>{for(let p=0;p<6;p++){let m=(p/6-.5)*2.4,M=((p+1)/6-.5)*2.4;e.beam([g,.62+Math.sin(m)*.55,.1+Math.cos(m)*.24],[g,.62+Math.sin(M)*.55,.1+Math.cos(M)*.24],.05,"#7a4a24")}e.beam([g,.11,.18],[g,1.13,.18],.015,"#efe6cf")}),u(),e.cyl(0,1.22,-.03,.25,.06,.36,8,s,{cap:1}),e.beam([.14,.62,-.2],[-.12,1.12,-.22],.15,"#7a5230",{n:6});for(let g=0;g<3;g++)e.beam([-.1+g*.04,1.1,-.22],[-.16+g*.05,1.28,-.23],.03,"#f3e6c6")}else if(n==="cav"){let g=["#8a5a34","#c9b190","#5a3a26"][t],x=se(g,"#1c120a",.55);for(let[p,m,M]of[[-.17,.42,5],[.17,.42,6],[-.17,-.46,7],[.17,-.46,8]])e.part(M,()=>{e.beam([p,.78,m],[p,.1,m],.15,g,{tp:.7}),e.box(p,0,m+.02,.15,.13,.18,x,{j:0})});e.push(0,.96,0,0,[.66,.74,1.6]),e.ball(0,0,0,.42,g,{d:1,j:0,smooth:1}),e.pop(),e.beam([0,1.05,.46],[0,1.68,.95],.3,g,{d:.38,tp:.7}),e.beam([0,1.7,.88],[0,1.5,1.34],.22,g,{d:.27,tp:.7});for(let p of[-1,1])e.box(p*.07,1.78,.92,.05,.14,.05,g,{j:0});e.beam([0,1.25,.4],[0,1.82,.82],.08,x,{d:.24}),e.beam([0,1.14,-.64],[0,.5,-.95],.14,x),e.box(0,1.08,-.05,.62,.22,.8,s,{j:0}),e.box(0,.84,-.05,.64,.26,.6,s,{j:0}),e.box(0,.8,-.05,.66,.07,.62,i.trim,{j:0}),e.push(0,.72,-.05);for(let p of[-1,1])e.box(p*.3,.1,.08,.16,.5,.2,"#6d5a45",{j:0});h(s),e.box(0,.74,0,.47,.3,.32,a,{j:0}),e.box(-.3,.62,0,.13,.38,.15,s,{j:0}),e.box(.3,.62,.06,.13,.38,.15,s,{j:0}),d(-.3),e.beam([.34,.2,-.5],[.34,1.3,1.1],.055,"#8a5c34"),e.beam([.34,1.28,1.08],[.34,1.5,1.4],.1,a,{tp:.1}),u(),f(),e.pop()}else if(n==="sheep"){for(let[g,x,p]of[[-.13,.2,5],[.13,.2,6],[-.13,-.2,7],[.13,-.2,8]])e.part(p,()=>e.box(g,0,x,.08,.34,.08,"#3b332e",{j:0}));e.push(0,.5,0,0,[.8,.8,1.15]),e.ball(0,0,0,.36,"#f6f1e4",{d:1,rough:.1,j:.03}),e.pop(),e.ball(0,.62,.44,.14,"#3b332e",{d:1,j:0,sy:1.1}),e.ball(0,.72,.36,.12,"#f6f1e4",{d:0})}else{let g=+n[1];e.kind=9,g===1?(e.cyl(0,.06,0,.33,.2,.6,9,"#ffffff",{cap:1}),e.kind=0):(e.kind=0,c("#6b5138",o)),e.kind=9,e.box(0,.5,0,.4,.55,.27,"#ffffff",{tp:.88,j:0}),e.kind=0,e.box(0,.55,0,.43,.07,.3,o,{j:0}),g===1&&e.box(0,.3,.2,.24,.5,.06,"#efe3c6",{j:0,rx:-.1}),e.kind=9,l("#ffffff",0,g===2?x=>{e.kind=0,e.beam([x,.56,-.2],[x,.56,.55],.05,"#8a5c34"),e.box(x,.44,.52,.12,.24,.16,"#8b929a",{j:0}),e.kind=9}:0),e.kind=0,u(),g===1?e.ball(0,1.36,-.04,.23,["#a8522a","#efe6cf","#c98a3a"][t],{d:1,sy:.85,j:0}):t===1?e.lathe(0,1.34,0,[[.23,0],[.27,.08],[.19,.2],[0,.25]],8,"#f3ead2"):t===2?(e.cyl(0,1.38,0,.36,.33,.04,9,"#c9a24a",{cap:1}),e.cyl(0,1.41,0,.2,.13,.17,8,"#c9a24a",{cap:1})):(e.ball(0,1.37,-.02,.22,"#6b4528",{d:1,sy:.8,j:0}),e.ball(0,1.18,.12,.15,"#6b4528",{d:0,sy:.9,j:0}))}return e.done()}function jg(n,t,e,i,s){let r=new kn(t,e,i),a=new Float32Array(i*4);return t.setAttribute("an",new sn(a,4)),r.frustumCulled=!1,r.instanceMatrix.setUsage(na),r.count=0,r.receiveShadow=!0,n.add(r),{m:r,an:a,attr:t.getAttribute("an")}}var Lf={inf:"inf",spr:"eli",arc:"arc",cav:"cav",v0:"koy",v1:"kad",v2:"isc"},Df={},Jg=n=>Df[n]||(Df[n]=(t=>[t.r*.62,t.g*.62,t.b*.62])(new Ct(n)));function Uf(n,t,e,{blobG:i,blobM:s,quad:r,WALL:a,HS:o,asker:c}){let l=wi(5+t),u=[],h=new re,f=new Fe,d=new j(0,1,0),g=new j,x=new j,p={},m={v0:40,v1:24,v2:40,inf:60,spr:60,arc:60,cav:24,sheep:16};for(let k in m){let nt=Kg(k,t);k[0],p[k]=jg(n,nt,e,m[k]),p[k].list=[]}let M=[["#3f6fb5","#b5483a","#c99a3c","#5d7d3c","#8a6a4a"],["#1f9a98","#f0e0b8","#c4552b","#d99a2b","#7a5a8a"],["#4d8a3a","#b5512a","#c9a24a","#5a7a9a","#8a6a4a"]][t],b=new Ct,S=[[[2.9,7.6],[2.9,13],[6.4,19],[2.9,25],[2.9,36],[-2.9,36],[-2.9,25],[-6.4,19],[-2.9,13],[-2.9,7.6]],[[8.3,8.3],[8.3,-8.3],[-8.3,-8.3],[-8.3,8.3]],[[8,1.2],[34,1.2],[34,-1.2],[8,-1.2]],[[-8,-1.2],[-34,-1.2],[-34,1.2],[-8,1.2]],[[3,14.2],[34.6,14.2],[34.6,1],[9,1],[8.4,8],[2.9,9]],[[-3,14.2],[-34.6,14.2],[-34.6,.6],[-9,.6],[-8.4,8],[-2.9,9]],[[1.2,-8],[1.2,-24.4],[34.6,-24.4],[34.6,-12.8],[2.6,-12.8]],[[-1.2,-8],[-1.2,-23.8],[-33,-23.8],[-33,-23.4],[-8.7,-23.4],[-8.7,-3],[-3,-8.4]],[[1,34],[1,48],[-1,48],[-1,34]]],E=k=>{let nt=[],Q=0;for(let ot=0;ot<k.length;ot++){let xt=k[ot],St=k[(ot+1)%k.length],kt=Math.hypot(St[0]-xt[0],St[1]-xt[1]);nt.push([xt,St,kt,Q]),Q+=kt}return{o:nt,s:Q}},w=S.map(E),y=(k,nt)=>{nt=(nt%k.s+k.s)%k.s;for(let[Q,ot,xt,St]of k.o)if(nt<=St+xt){let kt=(nt-St)/xt;return[Q[0]+(ot[0]-Q[0])*kt,Q[1]+(ot[1]-Q[1])*kt,Math.atan2(ot[0]-Q[0],ot[1]-Q[1])]}return[k.o[0][0][0],k.o[0][0][1],0]},T=(k,nt)=>(p[k].list.push(nt),u.push(nt),nt.k=k,nt.ph=l()*6.28,nt.s=nt.s||1,nt),N=1.12;for(let k=0;k<34;k++){let nt=w[k%w.length];T(["v0","v1","v0"][k%3],{lp:nt,d:l()*nt.s,v:(.9+l()*.5)*(l()<.5?1:-1),off:(l()-.5)*1.1,s:N*(.94+l()*.1),c:M[k%5]})}for(let k=0;k<16;k++){let nt=k>>1,Q=k%2?.62:-.62;T(k<4?"cav":k<10?"inf":"spr",{lp:w[0],d:-(nt*(k<4?2.3:1.35))-(k>=4?1.9:0)+20,v:1.55,off:Q,s:k<4?1.2:1.25,sync:1})}for(let k=0;k<20;k++)T(k<12?"inf":"arc",{x:-20+k%4*1.35-(k<12,0),z:28.4+(k>>2)*1.25,ry:0,drill:k<12?1:0,s:1.22,sync:1});for(let k=0;k<9;k++)T("cav",{x:-31.4+k%3*1.9,z:28.6+(k/3|0)*2.5,ry:0,s:1.15});for(let k=0;k<12;k++)T("spr",{x:15.6+k%4*1.35,z:28.6+(k>>2)*1.35,ry:0,s:1.22,sync:1});for(let k=0;k<18;k++){let nt=(k+.5)/18*6.283,Q=a.at(nt);Math.abs(Q[0])<6&&Q[1]>30||T(k%3?"spr":"arc",{wall:nt,v:.0022*(k%2?1:-1),s:1.15})}for(let k of[-1,1])T("spr",{x:k*2.1,z:40.4,ry:0,s:1.25}),T("inf",{x:k*3.3,z:7.9,ry:0,s:1.25});for(let k=0;k<8;k++)T("sheep",{x:24.5+l()*8.5,z:26.5+l()*7.5,ry:l()*6,s:1,gr:1});let D=0,B=[],H=300,z=new Float32Array(H*4);i.index=r.index,i.setAttribute("position",r.attributes.position),i.setAttribute("uv",r.attributes.uv),i.setAttribute("ip",new sn(z,4));let W=new Se(i,s);W.frustumCulled=!1,W.renderOrder=2,n.add(W);let G=0;return{workers(k){p.v2.list=p.v2.list.filter(nt=>!nt.wk),u.splice(0,u.length,...u.filter(nt=>!nt.wk)),k.forEach(([nt,Q,ot,xt],St)=>T("v2",{x:nt,z:Q,ry:ot,y:xt,wk:1,s:N,c:M[St%5]}))},wallH(k){G=k},tick(k,nt){let Q=0;for(let ot in p){let xt=p[ot],St=xt.list,kt=Lf[ot]&&c?c(Lf[ot]):null;if(xt.m.count=kt?0:St.length,kt&&kt.bas(),St.forEach((q,_t)=>{let Rt=q.x,zt=q.z,bt=q.ry||0,Wt=q.y||0,oe=0,Vt=0,$t=0;if(q.lp){q.d+=q.v*nt;let Ht=y(q.lp,q.d),le=q.v<0?Math.PI:0;q.a==null&&(q.a=Ht[2]+le);let xe=Ht[2]+le-q.a;xe=Math.atan2(Math.sin(xe),Math.cos(xe)),q.a+=xe*Math.min(1,nt*5),bt=q.a,Rt=Ht[0]+Math.cos(Ht[2])*q.off,zt=Ht[1]-Math.sin(Ht[2])*q.off,oe=.55,$t=Math.abs(q.v)*(ot==="cav"?4.6:5.6)}else if(q.wall!=null){q.wall+=q.v*nt;let Ht=a.at(q.wall),le=a.at(q.wall+.002*Math.sign(q.v));Math.abs(Ht[0])<6&&Ht[1]>30&&(q.v=-q.v),Rt=Ht[0],zt=Ht[1],bt=Math.atan2(le[0]-Ht[0],le[1]-Ht[1]),Wt=G,oe=.4,$t=5}else q.wk?Vt=1:q.drill?Vt=.7:q.gr&&(oe=0);if(Wt+=q.wk||q.drill||q.lp?0:Math.abs(Math.sin(k*1.6+q.ph))*.02,kt){let Ht=q.ph*.4,le=q.wk?0:q.drill||ot==="arc"&&!q.lp&&q.wall==null?(k+(q.drill?0:(_t>>2)*.35))%2.5:9;kt.ekle(Rt,(q.y||0)+(q.wall!=null?G:0)+.04,zt,bt,q.s*.86,q.wk?"sal":q.lp||q.wall!=null?"yur":le<1.35?"sal":q.drill?"haz":"dur",q.lp||q.wall!=null?k*Math.max(.75,Math.abs(q.v)*.62)+(q.sync?0:Ht):q.wk?k+q.ph:le<1.35?le:k+Ht,q.c?Jg(q.c):null)}else xt.m.setMatrixAt(_t,h.compose(g.set(Rt,Wt+.04,zt),f.setFromAxisAngle(d,bt),x.setScalar(q.s)));let ce=q.sync?0:q.ph;xt.an[_t*4]=ce,xt.an[_t*4+1]=$t,xt.an[_t*4+2]=oe,xt.an[_t*4+3]=Vt,q.c&&!q.cs&&xt.m.setColorAt(_t,b.set(q.c)),Q<H&&Wt<1&&(z[Q*4+3]=Wt+.1,z[Q*4]=Rt+.12,z[Q*4+1]=zt-.06,z[Q*4+2]=(ot==="cav"?2.1:1.05)*q.s,Q++)}),kt){kt.son();continue}xt.m.instanceMatrix.needsUpdate=!0,xt.attr.needsUpdate=!0,xt.m.instanceColor&&(xt.m.instanceColor.needsUpdate=!0)}i.instanceCount=Q,i.attributes.ip.needsUpdate=!0},dispose(){for(let k in p)n.remove(p[k].m),p[k].m.geometry.dispose(),p[k].m.dispose();n.remove(W)}}}var Oi={kuk0:[.1,3.3362],kuk1:[3.5562,3.3492],kuk2:[7.0253,2.6393],kuk3:[9.7846,2.7093],kuk4:[12.6139,2.9854],sal0:[15.7193,1.7783],sal1:[17.6176,2.4293],sal2:[20.1669,1.5404],sal3:[21.8273,.8867],sal4:[22.834,1.4725],olum:[24.4266,4.2999],kilic0:[28.8465,.2989],kilic1:[29.2654,.3134],kilic2:[29.6988,.532],ok:[30.3509,.22],okvur:[30.6909,.4305],ah0:[31.2414,.4896],ah1:[31.851,.5631],ah2:[32.5341,.5389],boru:[33.193,2.6196],zafer:[35.9326,2.814],yenilgi:[38.8665,3.1896],tik:[42.1761,.1883],ac:[42.4844,.4228],para:[43.0271,.4824],cekic:[43.6295,.2511],uluma:[44.0006,2.3962],d_ruzgar:[46.6668,6.5],d_kus:[53.5668,8],d_gece:[61.9668,4.5],d_ordu:[66.8668,3.2]};var He=null,pr=null,Ps=null,mr=!0,_h=0,Nf="",vh={},yh={},Mh={},$g={kilic:.05,ok:.07,okvur:.09,ah:.22,kuk:.8,sal:.3,tik:.05},on={kur(n,t){Nf=n,mr=t;let e=()=>{mr&&on.uyan()};for(let i of["pointerup","touchend","keydown"])addEventListener(i,e,{passive:!0});document.addEventListener("visibilitychange",()=>{He&&(document.hidden?He.suspend():mr&&He.resume())})},uyan(){try{if(!He){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;He=new n,Ps=He.createGain();let t=He.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,Ps.gain.value=.85,Ps.connect(t),t.connect(He.destination)}He.state==="suspended"&&He.resume(),_h||(_h=1,fetch(Nf).then(n=>{if(!n.ok)throw new Error("ses y\xFCklenemedi");return n.arrayBuffer()}).then(n=>new Promise((t,e)=>He.decodeAudioData(n,t,e))).then(n=>{pr=n;for(let t in Mh)on.dongu(t,Mh[t])}).catch(n=>{console.error(n),setTimeout(()=>_h=0,5e3)}))}catch(n){console.error(n)}},acik:()=>mr,ayar(n){mr=n,n&&on.uyan(),Ps&&Ps.gain.setTargetAtTime(n?.85:0,He.currentTime,.08)},cal(n,t=1,e=0,i=1){if(!pr||!mr||!Oi[n]||t<.02)return;let s=n.replace(/\d+$/,""),r=He.currentTime;if(vh[s]&&r-vh[s]<($g[s]||.03))return;vh[s]=r;let a=He.createBufferSource(),o=He.createGain();a.buffer=pr,a.playbackRate.value=i*(.96+Math.random()*.08),o.gain.value=t;let c=o;He.createStereoPanner&&e&&(c=He.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,e)),o.connect(c)),a.connect(o),c.connect(Ps),a.start(0,Oi[n][0],Oi[n][1]+.05)},dongu(n,t){if(Mh[n]=t,!pr)return;let e=yh[n];if(!e){if(t<.01)return;let i=He.createBufferSource(),s=He.createGain();i.buffer=pr,i.loop=!0,i.loopStart=Oi[n][0],i.loopEnd=Oi[n][0]+Oi[n][1],s.gain.value=0,i.connect(s),s.connect(Ps),i.start(0,Oi[n][0]+Math.random()*Oi[n][1]),e=yh[n]={n:s,v:0}}Math.abs(e.v-t)>.01&&(e.v=t,e.n.gain.setTargetAtTime(t,He.currentTime,.5))},durum:()=>({ac:He&&He.state,buf:!!pr,d:Object.fromEntries(Object.entries(yh).map(([n,t])=>[n,t.v]))})};var jn={tC:{value:null},uT:{value:0},uN:{value:0},uSD:{value:new j(0,1,0)}};async function Pc(n){if(jn.tC.value)return;let t=await new Promise((o,c)=>{let l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("doku y\xFCklenemedi: "+n)),l.src=n}),e=512,i=document.createElement("canvas"),s=i.getContext("2d",{willReadFrequently:!0});i.width=i.height=e;let r=new Uint8Array(e*e*4*12);for(let o=0;o<12;o++)s.drawImage(t,o%4*e,Math.floor(o/4)*e,e,e,0,0,e,e),r.set(s.getImageData(0,0,e,e).data,o*e*e*4);let a=new ri(r,e,e,12);a.format=rn,a.wrapS=a.wrapT=mi,a.minFilter=dn,a.magFilter=Ve,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,jn.tC.value=a}async function da(n){let t=await fetch(n);if(!t.ok)throw new Error("model y\xFCklenemedi: "+n);let e=await t.arrayBuffer(),i=new Uint8Array(e,0,2);return i[0]===31&&i[1]===139&&(e=await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Qg(e)}function Qg(n){let t=new DataView(n),e=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,e))),s=8+e,r=(u,h)=>{let[f,d]=i.off[u];return new h(n.slice(s+f,s+f+d*h.BYTES_PER_ELEMENT))},a={p:r("p",Uint16Array),nm:r("nm",Int8Array),c:r("c",Uint8Array),bi:r("bi",Uint8Array),bw:r("bw",Uint8Array),ix:r("ix",i.i32?Uint32Array:Uint16Array)},o=r("an",Uint16Array),c=i.nb*3,l=new vs(o,c,i.fr,rn,Gn);return l.minFilter=l.magFilter=Ve,l.generateMipmaps=!1,l.needsUpdate=!0,{H:i,g:a,tb:l}}var Ff=`attribute vec4 rp; attribute vec4 rn; attribute vec4 rc; attribute vec4 rb; attribute vec4 rw; attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; uniform sampler2D tB; uniform vec4 uQ; uniform vec2 uW; varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI;
mat4 kem(float b,float f){ float y=(f+.5)/uW.y,x=b*3.; vec4 a=textureLod(tB,vec2((x+.5)/uW.x,y),0.),c=textureLod(tB,vec2((x+1.5)/uW.x,y),0.),d=textureLod(tB,vec2((x+2.5)/uW.x,y),0.); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
mat4 isk(float f){ vec3 j=floor(rb.xyz*255.+.5); mat4 m=kem(j.x,f)*rw.x; if(rw.y>.01)m+=kem(j.y,f)*rw.y; if(rw.z>.01)m+=kem(j.z,f)*rw.z; return m; }
mat3 don(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}`,kf="vec3 bp=rp.xyz*uQ.w+uQ.xyz; mat4 K=isk(iB.y); if(iB.w>.01)K=K*(1.-iB.w)+isk(iB.z)*iB.w; float kw=rw.x+rw.y+rw.z; mat3 Y=don(iA.w); vec3 q=(K*vec4(bp,1.)).xyz/kw;",tx={v:n=>n.replace("#include <common>",`#include <common>
`+Ff).replace("#include <beginnormal_vertex>",kf+`
vec3 objectNormal=Y*(mat3(K)*rn.xyz);`).replace("#include <begin_vertex>","vec3 transformed=Y*q*iB.x+iA.xyz; vBp=bp; vBn=rn.xyz; vC=vec4(rc.rgb*rc.rgb,rc.a); vE=rb.w; vM=floor(rn.w*127.+.5); vI=iC;")},ex=`varying vec3 vBp,vBn; varying vec4 vC; varying float vE; flat varying float vM; flat varying vec4 vI; uniform sampler2DArray tC; uniform float uT,uN; uniform vec3 uGl,uSD; uniform float uTs[12]; vec3 gTx; float gM;
vec3 tri(vec3 p,vec3 n,float l){ vec3 w=pow(abs(n),vec3(4.)); w/=w.x+w.y+w.z; vec3 r=vec3(0.); vec2 dx=dFdx(p.xy),dy=dFdy(p.xy); if(w.x>.02)r+=texture(tC,vec3(p.z,p.y,l)).rgb*w.x; if(w.y>.02)r+=texture(tC,vec3(p.x,p.z,l)).rgb*w.y; if(w.z>.02)r+=texture(tC,vec3(p.x,p.y,l)).rgb*w.z; return r; }
vec3 kab(vec3 vp,vec3 N,float h,float k){ vec3 sx=dFdx(vp),sy=dFdy(vp); vec3 a=cross(sy,N),b=cross(N,sx); float d=dot(sx,a); vec3 g=sign(d)*(dFdx(h)*a+dFdy(h)*b); float lod=clamp(1.15-length(fwidth(vBp))*7.,0.,1.); return normalize(abs(d)*N-k*lod*g); }`;function nx(n,{gl:t="#ff7a20",ts:e,kb:i=.05,boya:s=0}={}){let r={tB:{value:n.tb},uQ:{value:new Te(...n.H.lo,n.H.s)},uW:{value:new ie(n.H.nb*3,n.H.fr)},uGl:{value:new Ct(t)},uTs:{value:e||[.5,.62,.34,.3,.6,.55,.7,.4,1.6,1,1,1.5]}},a=new fn({shadowSide:ke});a.onBeforeCompile=c=>{Object.assign(c.uniforms,r,jn),c.vertexShader=tx.v(c.vertexShader),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
`+ex).replace("#include <color_fragment>",`gM=vM; gTx=tri(vBp*uTs[int(gM)],vBn,gM); vec3 al=vC.rgb; ${s?"float bo=step(.4,vE)*step(vE,.6); al=mix(al,vI.rgb*(dot(al,vec3(.33))*2.4),bo);":""} diffuseColor.rgb=al*(gTx.r*2.)*(.35+.65*vC.a);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=kab(-vViewPosition,normal,gTx.g,${i.toFixed(3)});`).replace("#include <emissivemap_fragment>",`{ float cr=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?smoothstep(.25,.9,gTx.b)*1.5+.1:gM>6.5&&gM<7.5?gTx.b*.8+.35:1.; ${s?"float e=0.;":"float e=vE;"} vec3 gc=(gM>.5&&gM<2.5||gM>3.5&&gM<4.5)?uGl:mix(vC.rgb,uGl,.25); totalEmissiveRadiance+=gc*e*cr*(.95+.25*sin(uT*2.2+vBp.y*1.3))*(1.+uN*.5); totalEmissiveRadiance+=vec3(1.,.55,.35)*vI.w*.55; }`).replace("#include <opaque_fragment>",`{ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normal,H)),rim=pow(1.-max(0.,dot(normal,V)),3.); float gz=gM>7.5&&gM<9.5?1.:gM>2.5&&gM<3.5?1.2:gM>.5&&gM<1.5?.2:gM<.5?.3:gM>3.5&&gM<4.5?.5:gM>5.5&&gM<6.5?.4:.08; float pw=gM>2.5&&gM<3.5?60.:gM>7.5&&gM<9.5?34.:18.; outgoingLight+=mix(vec3(1.),diffuseColor.rgb*3.,gM>7.5&&gM<9.5?.6:.25)*pow(nh,pw)*gz*vec3(1.,.95,.84)*(1.-uN*.75)*(.4+.6*gTx.b+.3*gTx.g); outgoingLight+=(diffuseColor.rgb*.6+.05)*rim*(uSD.y*.5+.5)*${s?".35":".7"}; }
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>"canli"+s+i;let o=new $i({depthPacking:ea,side:ke});return o.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
`+Ff).replace("#include <begin_vertex>",kf+"vec3 transformed=Y*q*iB.x+iA.xyz;")},o.customProgramCacheKey=()=>"canliD",{m:a,d:o}}var Ls=class{constructor(t,e={}){this.M=t,this.max=e.max||1;let i=new ai,s=t.g,r=(c,l,u)=>new Ie(c,l,u);i.setAttribute("position",r(s.p,4,!0)),i.setAttribute("rp",i.attributes.position),i.setAttribute("rn",r(s.nm,4,!1)),i.setAttribute("rc",r(s.c,4,!0)),i.setAttribute("rb",r(s.bi,4,!0)),i.setAttribute("rw",r(s.bw,4,!0)),i.setIndex(r(s.ix,1)),i.attributes.rn.normalized=!0,this.a=["iA","iB","iC"].map(c=>{let l=new sn(new Float32Array(this.max*4),4);return l.setUsage(na),i.setAttribute(c,l),l}),i.instanceCount=0;let{m:a,d:o}=nx(t,e);this.mesh=new Se(i,a),this.mesh.customDepthMaterial=o,this.mesh.castShadow=e.golge!==!1,this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.n=0}bas(){this.n=0}kare(t,e){let i=this.M.H.clip[t];return i[0]+(i[3]?(e/i[2]%1+1)%1:Math.min(1,Math.max(0,e/i[2])))*i[1]}ekle(t,e,i,s,r,a,o,c,l,u,h,f=0){if(this.n>=this.max)return;let d=this.n++*4,[g,x,p]=this.a;g.array[d]=t,g.array[d+1]=e,g.array[d+2]=i,g.array[d+3]=s,x.array[d]=r,x.array[d+1]=this.kare(a,o),x.array[d+2]=u>0?this.kare(c,l):0,x.array[d+3]=u||0,p.array[d]=h?h[0]:1,p.array[d+1]=h?h[1]:1,p.array[d+2]=h?h[2]:1,p.array[d+3]=f}son(){let t=this.mesh.geometry;t.instanceCount=this.n,this.mesh.visible=this.n>0;for(let e of this.a)e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0}sure(t){return this.M.H.clip[t][2]}},Of=[{gl:"#ff6a18",kb:.05},{gl:"#3dff86",kb:.07,ts:[.5,.62,.42,.3,.6,.55,.7,.4,1,1,1,1]},{gl:"#7fdcff",kb:.05},{gl:"#ff9a20",kb:.045},{gl:"#38f0c0",kb:.045}];var Jn={main:[0,0,7.4,0],palace:[10.5,-18,4.6,0],treas:[20,-18.6,3.8,0],acad:[14,-7.6,4,0],embassy:[23.6,-7.4,3.8,0],tower:[32,-7.4,2.6,0],smith:[-13.5,8.2,3.9,0],work:[-24,8.4,4.3,0],stab:[-13.2,20.6,4.5,0],barr:[-24.4,20.4,4.8,0],rally:[0,19,4.4,0],market:[13.4,8.4,4,0],ware:[23.8,8.4,4.2,0],gran:[13.4,20,3.8,0],cranny:[22.6,20,3,0],trap:[8.4,31,2.8,0],wall:[0,38,4,0],f6:[-10,-29.6,5,0],f7:[-20.4,-29.6,5,0],f8:[-30.6,-29.6,5,0],f1:[-13.6,-19.6,4.2,0],f0:[-14,-9.4,4.2,0],f2:[9.4,-30,4,0],f3:[18.6,-30,4,0],f4:[29.8,-30.4,4.4,0],f5:[30.4,-19,4.2,0]},Gi="e1e623f",ma=38,pa=6,Je=(n,t,e)=>Math.max(t,Math.min(e,n)),Ye=(n,t,e)=>(e=Je((e-n)/(t-n),0,1),e*e*(3-2*e)),Bf=(()=>{let n=ma-pa,t=Math.PI*pa/2,e=2*n+t,i=e*4;return{gate:0,gap:3.5/i*6.28318,cz:0,at(s){let r=(s/6.28318%1+1)%1*i,a=Math.floor((r+n)/e)%4,o=r+n-Math.floor((r+n)/e)*e,c,l;if(o<2*n)c=o-n,l=ma;else{let u=(o-2*n)/pa;c=n+Math.sin(u)*pa,l=n+Math.cos(u)*pa}for(let u=0;u<a;u++)[c,l]=[l,-c];return[c,l]}}})(),Vi=(n,t)=>{let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},Hi=(n,t)=>{let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),o=r*r*(3-2*r);return(Vi(e,i)*(1-a)+Vi(e+1,i)*a)*(1-o)+(Vi(e,i+1)*(1-a)+Vi(e+1,i+1)*a)*o},Wn=(n,t)=>Hi(n,t)*.55+Hi(n*2.1+9,t*2.1)*.3+Hi(n*4.3,t*4.3+5)*.15,pn=[-23.6,-14.4,5.4,8],Lc=[-66,44,21,26],zi=(n,t,e,i=1)=>{let s=Math.atan2(t-e[1],n-e[0]);return Math.hypot((n-e[0])/e[2],(t-e[1])/e[3])-1-i*(.09*Math.sin(s*3+1)+.06*Math.sin(s*5))},Dc=(n,t)=>{let e=58+7*Math.sin(t*.045)+3*Math.sin(t*.11);return(Math.abs(n-e)-5.2)/5},Bi=(n,t)=>{let e=Math.max(Math.abs(n),Math.abs(t)),i=Math.hypot(n,t),s=Ye(43,62,e),r=s*((Wn(n*.05+3,t*.05)-.42)*9)+Ye(78,135,i)*(Wn(n*.035,t*.035+8)*40-4)+(Wn(n*.2,t*.2)-.5)*.5*s,a=Math.abs(n+3*Math.sin((t-40)*.06));t>36&&t<110&&(r*=Ye(3,12,a)*.9+.1*0),r=Math.max(r,0);let o=c=>{let l=Ye(.45,-.35,c);r=r*(1-Ye(1.1,.2,c))-l*2.4};return o(zi(n,t,pn)),o(zi(n,t,Lc)),o(Dc(n,t)),r};var zf=[{g0:"#74893f",g1:"#8f9f52",g2:"#5a7433",dirt:"#a88a5c",pave:"#dcd6c6",pave2:"#b9b2a2",edge:"#f2ecdc",sky:"#a9d3ee",fog:"#c5dfeb",w0:"#1f7fae",w1:"#5cc6d6",rock:"#8d949c",trees:["cam","cam","ikiz","ikiz","cam","hus","egri","kuru"],row:["cam","ikiz","hus"],hi:"#eef4f8"},{g0:"#d3b27c",g1:"#e2c795",g2:"#b9a468",dirt:"#bd8f52",pave:"#f0dcb2",pave2:"#d3b483",edge:"#fff0cc",sky:"#a8d8ee",fog:"#eedfbe",w0:"#1589a5",w1:"#63d3cd",rock:"#c39a64",trees:["hurma","palm","akasya","palm","hurma","ilgin","yuka","akasya"],row:["hurma","palm","ilgin"],hi:"#e6c48a"},{g0:"#6d8a3b",g1:"#8aa34c",g2:"#4f7230",dirt:"#a08350",pave:"#d8cfb4",pave2:"#b3a98c",edge:"#efe6cb",sky:"#a4d6ea",fog:"#cbe3da",w0:"#22809c",w1:"#62c9c2",rock:"#96968a",trees:["mese","kiraz","akhus","uvez","mese","sogut","uvez","akhus"],row:["mese","kiraz","uvez"],hi:"#a9ad9c"}],Gf=(n,t,e,i)=>{let s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0});s.width=s.height=e;let a=new Uint8Array(e*e*4*i);for(let c=0;c<i;c++){let l=n.naturalWidth/t;r.drawImage(n,c%t*l,Math.floor(c/t)*l,l,l,0,0,e,e),a.set(r.getImageData(0,0,e,e).data,c*e*e*4)}let o=new ri(a,e,e,i);return o.format=rn,o.colorSpace=en,o.wrapS=o.wrapT=mi,o.minFilter=dn,o.magFilter=Ve,o.generateMipmaps=!0,o.anisotropy=6,o.needsUpdate=!0,o},bh=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("doku y\xFCklenemedi: "+n)),i.src=n}),Cn={tA:{value:null},tG:{value:null},mA:{value:bc.map(n=>new j(...n))},mG:{value:ch.map(n=>new j(...n))},uSD:{value:new j(0,1,0)}};async function Hf(n="",t=1){if(Cn.tA.value)return;let[e,i,s]=await Promise.all([bh(n+"doku.webp?v="+Gi),bh(n+"zemin.webp?v="+Gi),bh(n+"agac.webp?v="+Gi),Sf(n+"kit.bin?v="+Gi),Ef(n,Gi,ee,t)]),r=Ds.tT.value=new un(s);r.colorSpace=en,r.generateMipmaps=!0,r.minFilter=dn,r.anisotropy=4,r.premultiplyAlpha=!1,r.needsUpdate=!0,Cn.tA.value=Gf(e,5,t?512:256,As.length),Cn.tG.value=Gf(i,2,t?1024:512,ch.length)}var ee={time:{value:0},night:{value:0},snow:{value:0},tr:{value:0}},gr=(n,t,e=ee.snow)=>(n.onBeforeCompile=i=>{Object.assign(i.uniforms,{uT:ee.time,uN:ee.night,uS:e,tA:Cn.tA,mA:Cn.mA,uSD:Cn.uSD});let s=t==="inst"||t==="char";i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
varying vec3 vUvm; uniform sampler2DArray tA; uniform vec3 mA[${As.length}]; uniform vec3 uSD; varying vec3 vFx; varying vec3 vWp; varying float vNy; uniform float uN,uS; float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <color_fragment>",`#include <color_fragment>
float ly=floor(vUvm.z+.5); int li=int(ly); vec3 tx=texture(tA,vec3(vUvm.xy,ly)).rgb/mA[li]; float nz=n3(vWp*1.7);
${t==="std"?`if(vFx.z>2.5&&vFx.z<3.5&&ly==${me.saz}.){ float mn=n3(vWp*vec3(.75,.5,.75)+7.)*.62+n3(vWp*2.3)*.38; float ms=smoothstep(.50,.60,mn); vec3 mo=texture(tA,vec3(vWp.x*.42+vWp.y*.2,vWp.z*.42+vWp.y*.33,${me.yosun}.)).rgb; diffuseColor.rgb=mix(diffuseColor.rgb*tx,mo*vec3(1.12,1.08,1.05),ms*.93); } else`:""} diffuseColor.rgb*=mix(vec3(1.),tx,${t==="char"?".6":"1."});
diffuseColor.rgb*=.93+.14*nz; ${t==="char"?"":`float kd=vFx.z; if(kd>5.5&&kd<6.5&&uS<.5)discard; float sc=uS*smoothstep(.38,.68,vNy+(nz-.5)*.42)*(kd>1.5&&kd<2.5||kd>3.5&&kd<4.5?.25:1.)*(vFx.x>.3?0.:1.); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.9,.97)*(.78+.24*clamp(tx.g,.2,1.25)),sc*.93);
`}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{float e=vFx.x; vec3 hot=e>1.2?diffuseColor.rgb*2.2:vec3(1.,.62,.22)*1.5; if(e>.05) totalEmissiveRadiance+=hot*(e>1.2?mix(.75,1.3,uN):mix(.42,1.1,uN)*min(e,1.));}`).replace("#include <opaque_fragment>",`if(ly==${me.altin}.){ vec3 V=normalize(vViewPosition),H=normalize(V+uSD); float nh=max(0.,dot(normalize(normal),H)); float rf=.5+.5*dot(normalize(normal),uSD); outgoingLight*=.62+.62*rf; outgoingLight+=vec3(1.,.86,.52)*(pow(nh,70.)*1.1+pow(nh,12.)*.28)*(1.-uN*.85); }
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>"rr"+t,n),Sh={std:gr(new fn({vertexColors:!0,shadowSide:ke}),"std"),inst:gr(new fn({vertexColors:!0}),"inst"),char:gr(new fn({vertexColors:!0}),"char")},Ds={tT:{value:null},ag:{value:lh.map(n=>new Te(...n))},uT:ee.time,uN:ee.night,uS:ee.snow,fg:{value:new Ct}},_r={cam:[0,5,6.3],ikiz:[1,6,6.2],hus:[2,7,5.6],egri:[3,8,5.7],kuru:[4,9,5.5],hurma:[10,10,5.8],palm:[11,11,5.8],akasya:[12,12,6.6],ilgin:[13,13,5.8],yuka:[14,14,4.6],mese:[15,20,7],kiraz:[16,21,6.2],sogut:[17,22,6.3],uvez:[18,23,5.8],akhus:[19,24,5.8],cam2:[25,30,6.6],cam3:[26,31,6],hus2:[27,32,5.2],mese2:[28,33,7.2],uvez2:[29,34,5.4],hurma2:[35,35,5.6],akasya2:[36,36,6.2],kuru2:[37,37,4.2],ulu:[38,38,9],akhus2:[39,39,5.6]},sx={cam:["cam2","cam3"],ikiz:["cam2"],hus:["hus2"],mese:["mese2"],uvez:["uvez2"],hurma:["hurma2"],akasya:["akasya2"],kuru:["kuru2"],akhus:["akhus2"]},Wf=`attribute vec4 it; attribute vec4 iu; uniform vec4 ag[${lh.length}]; uniform float uT,uS; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ float ci=uS>.5?iu.y:iu.x; vec4 g=ag[int(max(ci,0.)+.5)]; vec2 q=position.xy+.5; vec3 R=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0])); float up=max(.2,viewMatrix[1][1]); float st=ISO; vec3 p=it.xyz; float bo=it.w*g.y, sw=(sin(uT*1.3+it.x*.4+it.z*.3)+.5*sin(uT*2.7+it.x))*.035*q.y*q.y; p+=R*((q.x-g.z)*iu.z+sw)*bo; p.y+=(q.y-g.w)*bo*st; float col=mod(ci,5.),row=floor(ci/5.); vQ=q; vU=vec2((col+q.x)/5.,1.-(row+1.-q.y)/${8}.); if(ci<-.5)p=vec3(0.,-90.,0.); vI=iu.w; vK=ci; vec4 m=viewMatrix*vec4(p,1.); vF=-m.z; gl_Position=projectionMatrix*m; }`,rx=new In({uniforms:Ds,side:ke,alphaToCoverage:!0,blending:ss,blendEquation:Bn,blendSrc:vi,blendDst:rs,blendSrcAlpha:rs,blendDstAlpha:vi,vertexShader:Wf.replace("ISO","clamp(1./up,1.,1.6)"),fragmentShader:`uniform sampler2D tT; uniform float uN,uS; uniform vec3 fg; varying vec2 vU,vQ; varying float vI,vF,vK; void main(){ vec4 t=texture2D(tT,vU); float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5; if(a<.04)discard; vec3 c=t.rgb; c*=vI*1.02*mix(vec3(1.05,1.,.93),vec3(.10,.15,.33),uN); c=mix(c,fg,smoothstep(170.,460.,vF)); gl_FragColor=vec4(c,clamp(a,0.,1.));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),ax=new In({uniforms:Ds,side:ke,vertexShader:Wf.replace("ISO","1.05"),fragmentShader:"uniform sampler2D tT; varying vec2 vU; void main(){ if(texture2D(tT,vU).a<.45)discard; gl_FragColor=vec4(1.); }"});function wh(n){let t=new ai,e=new bn(1,1),i=n.length,s=new Float32Array(i*4),r=new Float32Array(i*4);t.index=e.index,t.setAttribute("position",e.attributes.position),n.forEach(([o,c,l,u,h,f,d,g],x)=>{let p=sx[o],m=Vi(c,u);p&&m>.45&&(o=p[Math.floor((m-.45)/.5501*p.length)]),s.set([c,l,u,h],x*4),r.set([_r[o][g?1:0],_r[o][1],f,d],x*4)}),t.setAttribute("it",new sn(s,4)),t.setAttribute("iu",new sn(r,4)),t.instanceCount=i;let a=new Se(t,rx);return a.customDepthMaterial=ax,a.castShadow=!0,a.frustumCulled=!1,a}var Vf={round:["#4a6f2b","#93b04c"],olive:["#6c7d45","#a5b272"],autumn:["#a9602c","#d99a45"],blossom:["#b0669a","#e6acd0"]};function ox(n,t){let e=new En(t*7+n.length*13);e.ao=0;let i=(s,r,a,o,c)=>{e.kind=5,e.mat=me.yaprak,e.ball(s,r,a,o,se(c[0],"#1f3a18",.18),{c2:c[1],d:1,rough:.13,fx:r*.55,sy:.9,smooth:1}),e.kind=0,e.mat=null,e.sprig(s,r,a,o,se(c[0],"#1f3a18",.1),c[1],11,.34,.9,r*.55)};if(Vf[n]){let s=Vf[n];e.cyl(0,-.2,0,.24,.15,1.5+.6,6,"#7a5230"),e.beam([0,1,0],[.5,1.9,.1],.12,"#7a5230"),e.beam([0,1.1,0],[-.45,1.9,-.2],.12,"#7a5230"),[[0,2.7,0,1.12],[.82,2.15,.28,.8],[-.78,2.2,-.22,.84],[.1,2.1,.82,.78],[-.05,2.2,-.82,.74],[.35,3.3,-.2,.68]].slice(0,t?6:5).forEach(a=>i(...a,s))}else if(n==="pine"){e.cyl(0,-.2,0,.2,.14,1.2,6,"#6a452a"),e.kind=1,e.mat=me.igne;let s=4+t;for(let r=0;r<s;r++){let a=r/s,o=1.25*(1-a*.8),c=.75+r*.78,l=se("#33583a","#6b8f4f",a*.8),u=9,h=e.r();for(let f=0;f<u;f++){let d=(f+h)/u*6.283,g=(f+1+h)/u*6.283,x=(d+g)/2,p=c*.3;e.tri([Math.sin(d)*o*.84,c+.12,Math.cos(d)*o*.84],[Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[0,c+1.3,0],[se(l,"#1d3a24",.35),se(l,"#1d3a24",.3),l],0,0,0,[p,p,p+.3]),e.tri([Math.sin(x)*o*1.08,c-.16,Math.cos(x)*o*1.08],[Math.sin(g)*o*.84,c+.12,Math.cos(g)*o*.84],[0,c+1.3,0],[se(l,"#1d3a24",.3),se(l,"#1d3a24",.35),se(l,"#ffffff",.05)],0,0,0,[p,p,p+.3])}}}else if(n==="cyp")e.kind=5,e.cyl(0,-.2,0,.14,.1,.7,6,"#7a5230"),e.ball(0,2.3,0,.72,"#3c7d2f",{c2:"#86bb45",sy:2.5,d:2,rough:.06,fx:.7,smooth:1});else if(n==="palm"){let s=0,r=-.2,a=7,o=.1+t*.07;for(let l=0;l<a;l++){let u=s+o*l*.13,h=r+.56;e.beam([s,r,0],[u,h,0],.28-l*.018,l%2?"#a87c4c":"#94693c",{n:6}),s=u,r=h}let c=10;for(let l=0;l<c;l++){let u=l/c*6.283+t,h=l%2?.45:.15,f=se("#4b7a35","#8fae4e",e.r()),d=[s,r,0],g=.1;for(let x=1;x<=5;x++){let p=x/5,m=p*2.1,M=r+h*Math.sin(p*2.2)*1.2-p*p*1.25,b=[s+Math.sin(u)*m,M,Math.cos(u)*m],S=x===5?.02:.34*Math.sin(p*2.4+.4),E=Math.cos(u),w=-Math.sin(u),y=1.1+p*.9;for(let T of[-1,1]){let N=d,D=b,B=[b[0]+E*S*T,b[1]-.14,b[2]+w*S*T],H=[d[0]+E*g*T,d[1]-.06,d[2]+w*g*T],z=T>0?f:se(f,"#2a5a20",.25);e.quad(N,D,B,H,z,[y,y,y,y]),e.quad(H,B,D,N,se(z,"#1f4a1a",.35),[y,y,y,y])}d=b,g=S}}for(let l=0;l<4;l++)e.ball(s+Math.sin(l*1.6)*.2,r-.16,Math.cos(l*1.6)*.2,.14,"#c98a2e",{d:0})}else if(n==="bush")e.kind=5,e.mat=me.yaprak,e.ball(0,.28,0,.55,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15}),e.ball(.45,.2,.2,.38,"#48692b",{smooth:1,c2:"#8dab4b",rough:.12,d:1,sy:.8,fx:.15});else if(n==="rock")e.mat=me.kaya,e.ball(0,.15,0,.6,"#a9aaa6",{rough:.18,d:1,sy:.7,j:.08}),e.ball(.6,.05,.25,.32,"#999a96",{rough:.18,d:1,sy:.7,j:.08});else if(n==="fern")for(let s=0;s<9;s++){let r=s/9*6.283+t,a=.75+e.r()*.3;for(let o=0;o<6;o++){let c=(o+.5)/6,l=c*a,u=.5*Math.sin(c*2.3),h=.2*(1-c*.8),f=Math.sin(r)*l,d=Math.cos(r)*l,g=se("#3f6a2a","#8fb04a",c);for(let x of[-1,1]){let p=[f+Math.cos(r)*h*x+Math.sin(r)*.07,u-.03,d-Math.sin(r)*h*x+Math.cos(r)*.07],m=[f-Math.sin(r)*.06,u,d-Math.cos(r)*.06],M=[f+Math.sin(r)*.07,u+.02,d+Math.cos(r)*.07],b=[0,1,.1];e.tri(m,p,M,g,b,b,b,[.3,.3,.3]),e.tri(M,p,m,g,b,b,b,[.3,.3,.3])}}}else if(n==="reed")for(let s=0;s<12;s++){let r=s*2.4,a=.3*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.8+e.r()*.7,u=Math.sin(r)*.25,h=Math.cos(r)*.25,f=[0,1,0],d=ge("#4f6a2c"),g=ge("#9fae55");for(let x of[1,-1])e.tri([o-Math.cos(r)*.05*x,0,c+Math.sin(r)*.05*x],[o+Math.cos(r)*.05*x,0,c-Math.sin(r)*.05*x],[o+u,l,c+h],[d,d,g],f,f,f,[0,0,1.1]);s%4===0&&(e.beam([o,0,c],[o,l+.25,c],.03,"#7b8a45"),e.cyl(o,l,c,.06,.055,.28,5,"#6b4327",{cap:1}))}else if(n==="stump"){e.mat=me.kabuk,e.lathe(0,-.1,0,[[.8,0],[.55,.3],[.46,.75],[.44,.95]],9,"#6e5539");for(let s=0;s<6;s++){let r=s*1.05+.3;e.beam([Math.sin(r)*.4,.3,Math.cos(r)*.4],[Math.sin(r)*1.25,-.08,Math.cos(r)*1.25],.22,"#6e5539",{n:5,tp:.35})}e.mat=me.yosun,e.cyl(0,.82,0,.45,.3,.12,9,"#66803a",{cap:1}),e.mat=null}else if(n==="grass")for(let s=0;s<7;s++){let r=s*2.4,a=.16*e.r(),o=Math.sin(r)*a,c=Math.cos(r)*a,l=.3+e.r()*.28,u=Math.sin(r)*.16,h=Math.cos(r)*.16,f=.045,d=[0,1,0],g=ge("#4f6e2a"),x=ge("#9db458");for(let p of[1,-1]){let m=[o-Math.cos(r)*f*p,0,c+Math.sin(r)*f*p],M=[o+Math.cos(r)*f*p,0,c-Math.sin(r)*f*p];e.tri(m,M,[o+u,l,c+h],[g,g,x],d,d,d,[0,0,.9])}}else if(n==="flower"){let s=["#ffffff","#ffd84a","#f0688f","#8f7bf0"];for(let r=0;r<6;r++){let a=(e.r()-.5)*.9,o=(e.r()-.5)*.9,c=.2+e.r()*.16;e.beam([a,0,o],[a,c,o],.03,"#5f9232"),e.ball(a,c+.03,o,.085,s[(t+(r>4))%4],{d:0,sy:.6})}}return e.done()}var Xf=100,xr=[[-2,7,2,38],[7,-2,35,2],[-35,-2,-7,2],[-2,-35,2,-7],[-35.4,13.3,-2,15.1],[2,13.3,35.4,15.1],[2,-13.5,35.4,-11.9],[2,-25.3,35.4,-23.7],[-34.4,-24.5,-2,-22.9],[-9.5,-22.9,-7.9,-2],[-9,-9,9,9]];function cx(n,t,e){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d"),r=e/Xf,a=wi(12+n);s.fillStyle="#000",s.fillRect(0,0,e,e),s.setTransform(r,0,0,r,e/2,e/2),s.globalCompositeOperation="lighter";let o=(l,u,h,f,d)=>{let g=s.createRadialGradient(l,u,0,l,u,h),x=p=>`rgb(${[0,1,2].map(m=>m===f?Math.round(p*255):0).join()})`;g.addColorStop(0,x(d)),g.addColorStop(.55,x(d*.72)),g.addColorStop(1,x(0)),s.fillStyle=g,s.fillRect(l-h,u-h,2*h,2*h)};s.fillStyle="#f00";for(let[l,u,h,f]of xr)s.fillRect(l,u,h-l,f-u);s.beginPath(),s.arc(0,19,5.4,0,7),s.fill();for(let l in t){let[u,h,f]=t[l];if(l==="wall")continue;let d=l[0]==="f";for(let g=0;g<12;g++)o(u+(a()-.5)*f*1.5,h+(a()-.5)*f*1.5,f*(.55+a()*.5),2,d?.34:.26);if(!(["main","rally","trap"].includes(l)||d))for(let g=0;g<34;g++){let x=a()*4|0,p=(a()-.5)*2*f;o(u+(x<2?p:x===2?f:-f),h+(x<2?x?f:-f:p),.7+a()*.7,a()<.3?1:2,.5)}}for(let l=0;l<46;l++)o((a()-.5)*74,(a()-.5)*74,1+a()*2.2,2,.4);for(let[l,u,h,f]of[[-32.6,27,-14,35],[14.6,27.4,21,32.6]])for(let d=0;d<60;d++)o(l+a()*(h-l),u+a()*(f-u),1.3+a()*1.5,2,.4);for(let[l,u,h,f]of xr)for(let d=0;d<(h-l+f-u)*.8;d++){let g=a()*4|0;o(g<2?l+a()*(h-l):g===2?l:h,g<2?g?f:u:u+a()*(f-u),.5+a()*.6,2,.55)}for(let l=38;l<50;l+=.3){let u=-3*Math.sin((l-40)*.06);o(u+(a()-.5)*1.6,l,1.3+a()*.9,2,.5),a()<.3&&o(u+(a()-.5)*2,l,.7,1,.7)}for(let l=0;l<90;l++){let u=l/90*6.283,h=1;for(let f=.8;f<1.5;f+=.01)if(zi(pn[0]+Math.cos(u)*f*pn[2],pn[1]+Math.sin(u)*f*pn[3],pn)>.06){h=f;break}o(pn[0]+Math.cos(u)*h*pn[2],pn[1]+Math.sin(u)*h*pn[3],1+a()*.5,2,.8)}let c=new ys(i);return c.colorSpace=Vn,c.anisotropy=4,c.generateMipmaps=!0,c.minFilter=dn,c}function lx(n){let t=new En(8+n),e=ki[n];t.ao=0;let i=(r,a,o)=>xr.some((c,l)=>l!==o&&r>c[0]+.25&&r<c[2]-.25&&a>c[1]+.25&&a<c[3]-.25)||Math.hypot(r,a-19)<5.2||Math.abs(a)>36.4&&Math.abs(r)>2.4,s=(r,a,o,c)=>t.with(n===1?"siva":"kaya",()=>t.box(r,-.12,a,c,.24+t.r()*.07,.34+t.r()*.06,n===1?"#d9bf98":n===2?"#a5a797":"#a4a7a6",{j:.1,tp:.9,tz:.82,ry:o+(t.r()-.5)*.05}));xr.forEach(([r,a,o,c],l)=>{for(let[u,h,f,d,g]of[[r,a,o,a,0],[r,c,o,c,0],[r,a,r,c,Math.PI/2],[o,a,o,c,Math.PI/2]]){let x=Math.hypot(f-u,d-h),p=0;for(;p<x-.2;){let m=Math.min(x-p,.62+t.r()*.6),M=(p+m/2)/x,b=u+(f-u)*M,S=h+(d-h)*M;!i(b,S,l)&&t.r()>.03&&s(b,S,g,m-.06),p+=m}}});for(let r=0;r<40;r++){let a=r/40*6.283,o=Math.sin(a)*5.4,c=19+Math.cos(a)*5.4;xr.some(l=>o>l[0]&&o<l[2]&&c>l[1]&&c<l[3])||s(o,c,a,.8)}return t}function qf(n,t={}){let e=t.q??1,i=new vc({canvas:n,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!t.shot});i.setPixelRatio(Math.min(devicePixelRatio||1,e?2:1.4)),i.shadowMap.enabled=!0,i.shadowMap.type=bs,i.shadowMap.autoUpdate=!1,i.toneMapping=qr,i.toneMappingExposure=1.08;let s=new _s,r=new nn(28,1,4,700);s.fog=new xs("#c5dfeb",170,460),s.background=new Ct("#a9d3ee");let a=new Ni("#fff0d0",3.1),o=new Ms("#cfe6ff","#a08c5c",1.75),c=new Ni("#ffe0b8",.5);a.position.set(-46,88,62),c.position.set(60,40,10),a.castShadow=!0;let l=Math.min(i.capabilities.maxTextureSize,e?4096:2048);a.shadow.mapSize.set(l,l),Object.assign(a.shadow.camera,{left:-56,right:56,top:52,bottom:-52,near:20,far:220}),a.shadow.bias=-6e-4,a.shadow.normalBias=.06,a.shadow.radius=2.2,s.add(a,a.target,o,c);let u=new sr("#ff9a3c",0,26,1.6),h=new sr("#ffb860",0,30,1.6);u.position.set(0,2.4,19),h.position.set(0,4,8),s.add(u,h);let f=ee.tr.value=t.tr??0,d=t.lv||(()=>1),g={},x=null,p=null,m=0,M=!0,b=()=>{let F={...Jn};return f!==2&&delete F.trap,F},S=(F,$,it,L={})=>new In({vertexShader:F,fragmentShader:$,uniforms:it,transparent:!0,depthWrite:!1,...L}),E={tMap:{value:null},c0:{value:new Ct},c1:{value:new Ct},c2:{value:new Ct},rk:{value:new Ct},hi:{value:new Ct},sh:{value:new Ct("#d8c391")}},w=new fn({color:"#fff"});w.onBeforeCompile=F=>{Object.assign(F.uniforms,E,{uS:ee.snow,uT:ee.time,tG:Cn.tG,mG:Cn.mG,uTr:ee.tr}),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; varying vec3 vNw; uniform sampler2D tMap; uniform sampler2DArray tG; uniform vec3 mG[8]; uniform float uTr; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb;} uniform vec3 c0,c1,c2,rk,hi,sh; uniform float uS,uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.13)*.6+n2(w*.37+4.)*.4, b=n2(w*2.6)*.5+n2(w*7.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; bool des=uTr>.5&&uTr<1.5; int bl=des?4:0;
vec3 g=mix(c0,c1,smoothstep(.35,.75,a)); g=mix(g,c2,smoothstep(.6,.3,a)*.7); vec3 gt0=mix(G(w/(des?7.:4.6),bl),G(wr/(des?11.:7.3)+.37,bl),smoothstep(.35,.65,n2(w*.31+9.)))/mG[bl]; vec3 bs=g*gt0; if(!des){ float om=smoothstep(.56,.72,n2(w*.085+17.)*.65+n2(w*.23+3.)*.35)*smoothstep(44.,56.,max(abs(w.x),abs(w.y))); vec3 or0=mix(G(w/6.,7),G(wr/9.+.2,7),smoothstep(.4,.6,n2(w*.4))); bs=mix(bs,or0*1.15,om*.85); }
float sl=1.-vNw.y; vec3 rkt=G(vec2(w.x*.8+w.y*.6,vWp.y+w.y*.3)/7.,5)/mG[5]; bs=mix(bs,rk*rkt,smoothstep(.13,.27,sl+(b-.5)*.1)); bs=mix(bs,hi*mix(vec3(1.),rkt,.5),smoothstep(13.,21.,vWp.y+(b-.5)*5.)*.9);
vec3 soil=G(w/4.4,1); if(des) soil=soil*vec3(1.42,1.28,1.05); float in_=step(max(abs(w.x),abs(w.y)),49.); vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${Xf.toFixed(1)}+.5).rgb*in_; float nn=b-.5;
float dm=smoothstep(.34,.62,mk.b+nn*.5); bs=mix(bs,soil,dm*.92); vec3 mud=soil*.62; bs=mix(bs,mud,smoothstep(.12,-.12,vWp.y)*(1.-smoothstep(-.12,-.3,vWp.y))*.7); bs=mix(bs,sh*(.7+.4*soil/mG[1]),smoothstep(-.1,-.38,vWp.y));
float cm=smoothstep(.40,.56,mk.g+nn*.45), pm=smoothstep(.44,.54,mk.r+nn*.10); vec3 cb=G(w/5.2,3), pv=G(w/5.6,2); if(des){cb*=vec3(1.38,1.2,.98);pv*=vec3(1.28,1.12,.92);} else if(uTr>1.5){pv*=vec3(.96,.98,.9);} bs*=1.-.45*smoothstep(.15,.42,mk.g+nn*.3)*(1.-cm); bs=mix(bs,cb,cm); bs*=1.-.45*smoothstep(.1,.45,mk.r)*(1.-pm); bs=mix(bs,pv*(.9+.16*n2(w*.45)),pm);
float s=uS*smoothstep(.18,.5,a*.5+b*.4+.12)*(1.-.68*max(pm,cm*.8))*smoothstep(-.35,.1,vWp.y); vec3 kr=mix(G(w/9.,6),G(wr/13.+.3,6),smoothstep(.35,.65,n2(w*.2+5.)))/mG[6]; bs=mix(bs,vec3(.80,.86,.94)*(kr*.9+.1),s*.96); diffuseColor.rgb*=bs;`)};let y=e?200:130,T=new bn(300,300,y,y).rotateX(-Math.PI/2),N=T.attributes.position,D=F=>{let $=Math.sign(F),it=Math.abs(F)/150;return $*150*(it*.55+it*it*.45)};for(let F=0;F<N.count;F++){let $=D(N.getX(F)),it=D(N.getZ(F));N.setXYZ(F,$,Bi($,it),it)}T.computeVertexNormals();let B=new Se(T,w);B.receiveShadow=!0,B.frustumCulled=!1,s.add(B);let H={uT:ee.time,w0:{value:new Ct},w1:{value:new Ct},uN:ee.night,fg:{value:new Ct},uS:ee.snow},z=S("attribute float dp; varying float vD; varying vec3 vP; void main(){vD=dp;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`varying float vD; varying vec3 vP; uniform float uT,uN,uS; uniform vec3 w0,w1,fg; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){ if(vD<-.02)discard; vec2 p=vP.xz; float a=n2(p*.9+vec2(uT*.35,uT*.2)),b=n2(p*2.1-vec2(uT*.3,uT*.45)),c=n2(p*.35-uT*.1); float d=smoothstep(0.,1.7,vD); vec3 k=mix(w1,w0,d*.85+.15*c); float rp=smoothstep(.66,.8,a*.6+b*.4)*.07; k+=rp*.45; float sp=pow(max(0.,a*b*1.9-.8),2.)*1.1; k+=sp*vec3(1.,.97,.85)*(1.-uN)*.5; float f=smoothstep(.34,.0,vD+.12*sin(uT*1.3+p.x*1.7+p.y*1.3)+(b-.5)*.22); k=mix(k,vec3(.93,.98,1.),f*.8); vec2 iq=p*.55; vec2 ig=floor(iq); float i1=9.,i2=9.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)); vec2 h=vec2(h2(ig+o),h2(ig+o+17.)); float dd=length(o+h-fract(iq)); if(dd<i1){i2=i1;i1=dd;}else if(dd<i2)i2=dd;} float ck=smoothstep(.09,.0,i2-i1); vec3 ice=mix(vec3(.50,.68,.74),vec3(.72,.85,.89),.5*c+.3*b); ice=mix(ice,vec3(.93,.97,1.),ck*.8+f*.9+smoothstep(.62,.8,n2(p*.5+3.))*.7); k=mix(k,ice,smoothstep(.35,.8,uS)); k*=mix(1.,.13,uN); k+=uN*vec3(.02,.06,.13); float fd=smoothstep(170.,460.,distance(cameraPosition,vP)); k=mix(k,fg,fd); gl_FragColor=vec4(k,mix(.72,.94,d));
#include <colorspace_fragment>
}`,H),W=(F,$,it,L,O,et)=>{let rt=new bn(it-F,L-$,O,et).rotateX(-Math.PI/2).translate((F+it)/2,-.42,($+L)/2),ft=rt.attributes.position,pt=new Float32Array(ft.count);for(let ut=0;ut<ft.count;ut++)pt[ut]=-.42-Bi(ft.getX(ut),ft.getZ(ut));rt.setAttribute("dp",new Ie(pt,1));let Nt=new Se(rt,z);Nt.renderOrder=1,s.add(Nt)};W(-31,-25,-16.5,-4,48,64),W(-94,10,-40,78,60,70),W(42,-150,74,150,32,200);let G=new bn(1,1),at=(F,$,it)=>{let L=new ai;L.index=G.index,L.setAttribute("position",G.attributes.position),L.setAttribute("uv",G.attributes.uv),L.instanceCount=0;let O=new Se(L,S(F,$,{uT:ee.time,uN:ee.night},{blending:it?Wr:is}));return O.frustumCulled=!1,O.renderOrder=3,s.add(O),{g:L,m:O,set(et){let rt=new Float32Array(et.flat());L.setAttribute("ip",new sn(rt,4)),L.instanceCount=et.length}}},k="attribute vec4 ip; varying vec2 vU; varying float vA,vF; uniform float uT,uN; void bb(vec3 c,vec2 s){vec4 m=viewMatrix*vec4(c,1.); m.xy+=position.xy*s; gl_Position=projectionMatrix*m; vU=uv;}",Q=at(k+"void main(){vF=ip.x+ip.z; bb(ip.xyz+vec3(0.,ip.w*.75,0.),vec2(ip.w*1.25,ip.w*1.9));}",`varying vec2 vU; varying float vF; uniform float uT; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){vec2 p=vU*2.-1.; float y=vU.y, n=n2(vec2(p.x*2.2+vF*7.,y*2.4-uT*2.6))*.6+n2(vec2(p.x*5.,y*5.-uT*4.2+vF))*.4; float w=(1.-y)*.72*smoothstep(0.,.16,y)+.02; float d=abs(p.x+(n-.5)*.55*y)/w; float a=smoothstep(1.,.35,d)*smoothstep(1.,.5,y+(n-.5)*.7); vec3 c=mix(vec3(1.,.28,.04),vec3(1.,.8,.25),smoothstep(.8,.1,d+y*.55)); c=mix(c,vec3(1.,1.,.8),smoothstep(.45,0.,d+y)); gl_FragColor=vec4(c*1.25,a);
#include <colorspace_fragment>
}`),ot=at(k+"void main(){float s=ip.w, f=fract(uT*.09+s); vF=s; vec3 c=ip.xyz+vec3(f*1.9+.25*sin(f*6.+s*20.),f*4.6,f*-.7); float z=.45+f*1.9; vA=smoothstep(0.,.12,f)*(1.-f)*.5; bb(c,vec2(z));}",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){vec2 p=vU*2.-1.; float d=length(p+.12*vec2(sin(p.y*4.+vF*30.),cos(p.x*5.+vF*17.))); float a=smoothstep(1.,.2,d); vec3 c=mix(vec3(.72,.72,.74),vec3(1.),vU.y*.8+.1)*mix(1.,.3,uN); gl_FragColor=vec4(c,a*vA);
#include <colorspace_fragment>
}`),xt=at(k+"void main(){vF=ip.x; bb(ip.xyz,vec2(ip.w*(3.+.25*sin(uT*8.+ip.x*3.))));}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),2.2); gl_FragColor=vec4(vec3(1.,.62,.24)*a*(.12+.75*uN),a);
#include <colorspace_fragment>
}`,1),St=at("attribute vec4 ip; varying vec2 vU; uniform float uT; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.w,.25,ip.z-position.y*ip.w); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}",`varying vec2 vU; uniform float uN; void main(){float d=length(vU*2.-1.); float a=pow(max(0.,1.-d),1.7); gl_FragColor=vec4(vec3(1.,.55,.2)*a*.55*uN,a);
#include <colorspace_fragment>
}`,1),kt={value:new j},q=at(k.replace("uniform float uT,uN;","uniform float uT,uN,uS; uniform vec3 uC;")+"void main(){ vec3 B=vec3(74.,34.,74.); vec3 c=ip.xyz*B; c.y-=uT*(2.6+ip.w*2.2); c.x+=uT*1.5+sin(uT*.9+ip.w*40.)*.8; c.z+=uT*.6+cos(uT*.7+ip.w*30.)*.7; vec3 o=uC-vec3(B.x*.5,0.,B.z*.5); c=o+mod(c-o,B); vF=ip.w; vA=uS*smoothstep(0.,1.5,c.y); bb(c,vec2(.13+ip.w*.14)); }",`varying vec2 vU; varying float vA,vF; uniform float uN,uT; uniform sampler2D tT; void main(){ float a; vec3 k=vec3(1.); a=smoothstep(1.,.15,length(vU*2.-1.))*.9; gl_FragColor=vec4(k*mix(1.,.45,uN),a*vA*.92);
#include <colorspace_fragment>
}`);q.m.material.uniforms.uS=ee.snow,q.m.material.uniforms.uC=kt,q.m.material.uniforms.tT=Ds.tT;{let F=wi(4);q.set(Array.from({length:e?900:420},()=>[F(),F(),F(),F()]))}let _t=at(k+"void main(){ float f=fract(uT*.07+ip.y); vec3 c=vec3(ip.x+sin(uT*.8+ip.y*40.)*.5+f*1.6,ip.w*(1.-f)+.1,ip.z+cos(uT*.6+ip.y*30.)*.4); vF=ip.y; vA=smoothstep(0.,.08,f)*smoothstep(1.,.9,f); bb(c,vec2(.17*(.55+.45*abs(sin(uT*2.4+ip.y*50.))),.13)); }",`varying vec2 vU; varying float vA,vF; uniform float uN; void main(){ float d=length(vU*2.-1.); if(d>1.)discard; gl_FragColor=vec4(mix(vec3(.92,.55,.68),vec3(1.,.8,.87),vU.y)*mix(1.,.3,uN),vA);
#include <colorspace_fragment>
}`),Rt=new ai,zt=S("attribute vec4 ip; varying vec2 vU; void main(){vU=uv; vec3 c=vec3(ip.x+position.x*ip.z,.0,ip.y-position.y*ip.z*.8); c.y=ip.w+.04; gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}","varying vec2 vU; void main(){float d=length(vU*2.-1.); gl_FragColor=vec4(.08,.07,.12,smoothstep(1.,.25,d)*.42);}",{}),bt=(F,$)=>{let it=new Se(F.done(),Sh.std);return it.castShadow=it.receiveShadow=!0,$&&it.position.set(...$),it},Wt={};function oe(F){let $=g[F];$&&(s.remove($.grp),$.grp.traverse(It=>It.geometry&&!It.userData.ortak&&It.geometry.dispose()));let[it,L,O,et]=Jn[F],rt=d(F),ft=new si,pt;F==="wall"?pt=Pf(f,rt,Bf,()=>0):(pt=fa(F,f,rt,O,Wt[F]),ft.position.set(it,.02,L),ft.rotation.y=et),ft.add(bt(pt));let Nt=[];for(let It of pt.subs){let Dt=bt(It.g);Dt.position.copy(It.p);let Z=new Fe,Zt=new j,de=new j;It.m.decompose(Zt,Z,de),Dt.scale.copy(de),Dt.quaternion.copy(Z),Dt.receiveShadow=!1,ft.add(Dt),Nt.push([Dt,new j(...It.ax),It.sp])}if(pt.oak)for(let It of Rs([["ulu",pt.oak[0],pt.oak[1]+.1,pt.oak[2],pt.oak[3]*.92,1,1]],()=>.1))ft.add(It);s.add(ft);let ut=It=>[It[0]+(F==="wall"?0:it),It[1],It[2]+(F==="wall"?0:L),It[3]];g[F]={grp:ft,spin:Nt,l:rt,top:F==="wall"?6:pt.top,fires:pt.fires.map(ut),smokes:pt.smokes.map(ut),lamps:pt.lamps.map(ut),workers:pt.workers.map(It=>[It[0]+it,It[1]+L,It[2]+et,It[3]||0]),born:0}}function Vt(){let F=[],$=[],it=[],L=[];for(let O in g){for(let et of g[O].fires)F.push(et),it.push([et[0],et[1]+et[3]*.6,et[2],et[3]*1.5]),et[1]<4&&L.push([et[0],0,et[2],5+et[3]*5]);g[O].smokes.forEach((et,rt)=>{for(let ft=0;ft<7;ft++)$.push([et[0],et[1],et[2],(ft/7+Vi(et[0],et[2]+rt))%1])});for(let et of g[O].lamps)it.push([et[0],et[1],et[2],et[3]*.9]),et[1]<4&&L.push([et[0],0,et[2],7*et[3]]);O!=="wall"&&g[O].l&&O!=="rally"&&L.push([Jn[O][0]+1,0,Jn[O][1]+Jn[O][2]*.7,Jn[O][2]*2.1])}Q.set(F.length?F:[[0,-50,0,0]]),ot.set($.length?$:[[0,-50,0,0]]),xt.set(it),St.set(L),p&&p.wallH(g.wall?[0,1.6,1.9,3.15,3.55,3.95][Is(g.wall.l)]:0),p&&p.workers(Object.values(g).flatMap(O=>O.workers)),i.shadowMap.needsUpdate=!0}let $t=[],ce=null;function Ht(){$t.forEach(gt=>{s.remove(gt),gt.userData.ortak||gt.geometry.dispose(),gt.dispose&&gt.dispose()});let F=[],$=[],it=[[],[],[],[],[]];$t=[];let L=zf[f],O=wi(99+f),et={},rt=(gt,Et,Tt,Gt,Ot)=>{if(la[gt]){$.push(...Ec(gt,Et,Ot??Bi(Et,Tt),Tt,Gt*la[gt],O,Bi));return}if(_r[gt]){F.push([gt,Et,Ot??Bi(Et,Tt)-.04,Tt,Gt*_r[gt][2]*(.92+O()*.16),O()<.5?1:-1,.9+O()*.16]);return}if(ha[gt]){$.push([gt,Et,Ot??Bi(Et,Tt)-.03,Tt,Gt*ha[gt]*(.85+O()*.3),1,.9+O()*.2]);return}if(gt==="rock"||gt==="dikili"){let gn=gt==="dikili"?4:[0,1,2,3,1,0][Math.floor(O()*6)];it[gn].push([Et,Ot??Bi(Et,Tt)-.05,Tt,Gt*(gt==="rock"?1.9:1.55),O()*6.28]);return}let pe=O()<.5?0:1,_e=gt+pe;(et[_e]=et[_e]||[]).push([Et,Ot??Bi(Et,Tt)-.04,Tt,Gt,O()*6.28])},ft=b(),pt=[[-33,26.6,-12,36],[13.6,27,22,33],[25,24.2,32,31.4]],Nt=(gt,Et,Tt)=>{if(pt.some(Gt=>gt>Gt[0]-Tt*.3&&gt<Gt[2]+Tt*.3&&Et>Gt[1]-Tt*.3&&Et<Gt[3]+Tt*.3))return!1;for(let Gt in ft){let[Ot,pe,_e]=ft[Gt];if(Gt!=="wall"&&Math.abs(gt-Ot)<_e+Tt&&Math.abs(Et-pe)<_e+Tt)return!1}return!0},ut=(gt,Et,Tt)=>[...xr,[-5.6,13.4,5.6,24.6]].some(Ot=>gt>Ot[0]-Tt&&gt<Ot[2]+Tt&&Et>Ot[1]-Tt&&Et<Ot[3]+Tt);for(let gt=0;gt<7;gt++){let Et=gt/7*6.283+.2,Tt=28.4+Math.sin(Et)*3.1,Gt=27.8+Math.cos(Et)*3.1;it[gt%2?4:3].push([Tt,0,Gt,gt%2?1.35:1.8,Et+Math.PI])}it[0].push([28.4,0,27.8,3.4,.4]);for(let gt=0;gt<22;gt++){let Et=O()*6.283,Tt=48+O()*55,Gt=Math.cos(Et)*Tt,Ot=Math.sin(Et)*Tt;if(!(Math.max(Math.abs(Gt),Math.abs(Ot))<45||Dc(Gt,Ot)<.5||zi(Gt,Ot,Lc)<.2||Ot>36&&Math.abs(Gt)<6)){rt("dikili",Gt,Ot,1+O()*1.1);for(let pe=0;pe<3;pe++)rt("rock",Gt+(O()-.5)*5,Ot+(O()-.5)*5,.7+O()*.8)}}for(let[gt,Et]of[[4.6,40.6],[-4.6,40.6]])rt("dikili",gt,Et,.95);{let gt=(Et,Tt,Gt,Ot,pe)=>{for(let _e=0,gn=0;_e<Et*14&&gn<Et;_e++){let Ln=O()*6.283,Qe=Gt+O()*(Ot-Gt),qn=Ot<50,xn=qn?(O()-.5)*68:Math.cos(Ln)*Qe,Tn=qn?(O()-.5)*68:Math.sin(Ln)*Qe;(qn?!Nt(xn,Tn,1.1)||ut(xn,Tn,.8)||zi(xn,Tn,pn)<.25:Math.max(Math.abs(xn),Math.abs(Tn))<45||Dc(xn,Tn)<.5||zi(xn,Tn,Lc)<.2||Tn>36&&Math.abs(xn)<6)||(rt(Tt[Math.floor(O()*Tt.length)],xn,Tn,pe*(.8+O()*.4)),gn++)}};gt(9,["kayalar","kutukler"],0,1,.8),gt(f===1?6:22,["yigin","tumsek","tumsek","yigin"],0,1,.72),gt(26,["kayalar","kayalar","kutukler"],48,110,1.1),f!==1&&gt(34,["yigin","tumsek","dalga","sirt","buz","cukur"],47,95,1.25),f===0&&(rt("magara",-52,-30,1.6),rt("magara",48,34,1.4),rt("buz",-29.2,-21.5,.62),rt("buz",-18.6,-5.6,.55))}let It=ma-2.9;for(let gt=-It+2;gt<=It-2;gt+=2.7){let Et=()=>(O()-.5)*.5,Tt=L.row[Math.floor((gt+60)/9.5)%3];rt(Tt,gt+Et(),-It+Et(),.6+O()*.14),rt(Tt,-It+Et(),gt+Et(),.6+O()*.14),Math.abs(gt)>5&&rt(O()<.35?L.row[2]:"bush",gt+Et(),It+Et()-.2,O()<.5?.5:.6),rt(O()<.35?L.row[1]:"bush",It+Et()-.2,gt+Et(),.52)}for(let[gt,Et,Tt]of[[1,25.5,35],[0,26,35],[0,-35,-27]])for(let Gt=Et;Gt<Tt;Gt+=2.6)for(let Ot of[-1,1]){let pe=gt?Ot*3.1:Gt,_e=gt?Gt:Ot*3.1;Nt(pe,_e,-.4)&&rt("bush",pe,_e,.8)}for(let gt=0;gt<260;gt++){let Et=(O()-.5)*70,Tt=(O()-.5)*70;!Nt(Et,Tt,.9)||ut(Et,Tt,1)||zi(Et,Tt,pn)<.3||Wn(Et*.16+5,Tt*.16)>.52&&rt(O()<.7?L.trees[Math.floor(O()*8)]:"bush",Et,Tt,.6+O()*.22)}for(let gt=0;gt<(e?1500:600);gt++){let Et=(O()-.5)*90,Tt=(O()-.5)*90;if(!Nt(Et,Tt,.12)||ut(Et,Tt,.1)||zi(Et,Tt,pn)<.12||Math.abs(Math.max(Math.abs(Et),Math.abs(Tt))-ma)<1.9)continue;let Gt=O();Gt<.82?rt("grass",Et,Tt,.8+O()*.6):Gt<.92?rt(f===1?"grass":"flower",Et,Tt,.7+O()*.4):Gt<.965?rt("rock",Et,Tt,.4+O()*.5):f===1?rt("rock",Et,Tt,.6+O()*.4):rt("fern",Et,Tt,.8+O()*.5)}if(f!==1)for(let[gt,Et]of[[-31.5,-19.5],[31.5,12.4],[5.6,-14.8],[-31.8,3.6]])Nt(gt,Et,.3)&&rt("stump",gt,Et,.95);for(let gt=0;gt<26;gt++){let Et=O()*6.283,Tt=pn[0]+Math.cos(Et)*pn[2]*1.16,Gt=pn[1]+Math.sin(Et)*pn[3]*1.12;if(Nt(Tt,Gt,-.6)){let Ot=O();rt(Ot<.4?"rock":Ot<.8?"reed":"bush",Tt,Gt,Ot<.4||Ot>=.8?.4+O()*.4:.8+O()*.4)}}for(let gt=0;gt<(e?1500:800);gt++){let Et=O()*6.283,Tt=47+Math.pow(O(),.8)*95,Gt=Math.cos(Et)*Tt*1.02,Ot=Math.sin(Et)*Tt;if(Math.max(Math.abs(Gt),Math.abs(Ot))<45||Dc(Gt,Ot)<.5||zi(Gt,Ot,Lc)<.2||Ot>36&&Math.abs(Gt+3*Math.sin((Ot-40)*.06))<5||Wn(Gt*.06,Ot*.06+20)<.43&&O()<.85)continue;let _e=Bi(Gt,Ot);_e>17||rt(O()<.9?L.trees[Math.floor(O()*8)]:O()<.5?"rock":"bush",Gt,Ot,.85+O()*.5,_e-.1)}let Dt=new re,Z=new Fe,Zt=new j(0,1,0),de=new Ct;{let gt=e?60:44,Et=F.filter(Ot=>Es[Ot[0]]&&Math.hypot(Ot[1],Ot[3])<gt),Tt=F.filter(Ot=>!Et.includes(Ot)),Gt=wh(Tt);for(let Ot of[...Rs(Et,O),...Rs($.filter(pe=>pe[0]==="bush"||!ha[pe[0]]),O),...Rs($.filter(pe=>pe[0]!=="bush"&&ha[pe[0]]),O,!1)])s.add(Ot),$t.push(Ot);s.add(Gt),$t.push(Gt),_t.set(f===2?F.filter(Ot=>Ot[0]==="kiraz"&&Math.abs(Ot[1])<40&&Math.abs(Ot[3])<40).flatMap(Ot=>[0,1,2,3].map(pe=>[Ot[1]+(Vi(pe,Ot[1])-.5)*3,Vi(Ot[3],pe),Ot[3]+(Vi(Ot[1],pe)-.5)*3,3+pe*.4])):[[0,0,0,-50]])}it.forEach((gt,Et)=>{if(!gt.length)return;let Tt=new kn(Cc(Et,f===1),fh,gt.length),Gt=new Ct(f===1?"#fff0d8":f===2?"#e8efdf":"#e6edf5");Tt.customDepthMaterial=Cs,Tt.userData.ortak=1,gt.forEach(([Ot,pe,_e,gn,Ln],Qe)=>{Tt.setMatrixAt(Qe,Dt.compose(new j(Ot,pe,_e),Z.setFromAxisAngle(Zt,Ln),new j(gn,gn*(.9+O()*.25),gn))),Tt.setColorAt(Qe,de.copy(Gt).multiplyScalar(.95+O()*.3))}),Tt.castShadow=Tt.receiveShadow=!0,Tt.frustumCulled=!1,s.add(Tt),$t.push(Tt)});for(let gt in et){let Et=gt.slice(0,-1),Tt=new kn(ox(Et,+gt.slice(-1)),Sh.inst,et[gt].length);et[gt].forEach(([Gt,Ot,pe,_e,gn],Ln)=>{Tt.setMatrixAt(Ln,Dt.compose(new j(Gt,Ot,pe),Z.setFromAxisAngle(Zt,gn),new j(_e,_e*(.92+O()*.2),_e)));let Qe=.86+O()*.26;Tt.setColorAt(Ln,Et==="grass"||Et==="reed"?de.set((se(L.g1,"#ffffff",.25).map,"#fff")).setRGB(f===1?1.25:Qe,f===1?1:Qe,f===1?.7:Qe):Et==="rock"?de.set(L.rock).multiplyScalar(1.9):de.setRGB(Qe,Qe,Qe*.95))}),Tt.castShadow=!["grass","flower","fern","reed"].includes(Et),Tt.receiveShadow=!0,Tt.frustumCulled=!1,s.add(Tt),$t.push(Tt)}}function le(){let F=zf[f],$=ee.night.value;E.c0.value.set(F.g0),E.c1.value.set(F.g1),E.c2.value.set(F.g2),E.rk.value.set(F.rock),E.hi.value.set(F.hi),H.w0.value.set(F.w0),H.w1.value.set(F.w1);let it=new Ct(F.sky).lerp(new Ct("#0e1a35"),$),L=new Ct(F.fog).lerp(new Ct("#142240"),$);s.background.copy(it.lerp(L,.6)),s.fog.color.copy(L),H.fg.value.copy(L),Ds.fg.value.copy(L),a.color.set("#fff0d2").lerp(new Ct("#7fa4ff"),$),a.intensity=3.1*(1-$)+.95*$,o.intensity=1.75*(1-$)+.62*$,o.color.set("#d2e8ff").lerp(new Ct("#5a76c8"),$),o.groundColor.set(f===1?"#c09a5c":"#9a9a5c").lerp(new Ct("#28305a"),$),c.intensity=.5*(1-$)+.06*$,u.intensity=26*(.25+$*2.2),h.intensity=60*$}let xe=0,ne={},ye=F=>{let $="u"+f+F;return ne[$]?ne[$].mesh?ne[$]:null:(ne[$]={},Promise.all([da($+".bin?v="+Gi),Pc("canli.webp?v="+Gi)]).then(([it])=>{let L=[[.16,.36,.72],[.04,.5,.46],[.26,.52,.14]][+$[1]],O=new Ls(it,{max:70,boya:1,kb:.012,ts:[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],golge:!1}),et=O.ekle;O.ekle=(rt,ft,pt,Nt,ut,It,Dt,Z)=>et.call(O,rt,ft,pt,Nt,ut,It,Dt,0,0,0,Z||L,0),s.add(O.mesh),ne[$]=O}).catch(it=>{console.error(it)}),null)};function ln(){for(let F in ne)ne[F].mesh&&(ne[F].mesh.visible=!1);E.tMap.value&&E.tMap.value.dispose(),E.tMap.value=cx(f,b(),e?2048:1024),ce&&(s.remove(ce),ce.geometry.dispose()),ce=bt(lx(f)),s.add(ce);for(let F in g)F in b()||(s.remove(g[F].grp),delete g[F]);for(let F in b())oe(F);Ht(),p&&p.dispose(),p=Uf(s,f,Sh.char,{blobG:Rt,blobM:zt,quad:G,WALL:Bf,HS:ma,asker:ye}),Vt(),le()}let Lt={x:1,z:7,d:130,a:Math.PI/4,p:.78,tx:1,tz:7,td:130,ta:Math.PI/4,tp:.78},ze=()=>{Lt.td=Je(Lt.td,34,210),Lt.tx=Je(Lt.tx,-36,36),Lt.tz=Je(Lt.tz,-36,40),Lt.tp=Je(Lt.tp,.42,1.2)},$e=()=>{let F=Math.cos(Lt.p)*Lt.d;r.position.set(Lt.x+Math.sin(Lt.a)*F,Math.sin(Lt.p)*Lt.d,Lt.z+Math.cos(Lt.a)*F),r.lookAt(Lt.x,1,Lt.z)},Ce=new Map,Y=0,We=0,fe=0,Me=0,At=(F,$)=>{let it=2*Math.tan(r.fov*Math.PI/360)*Lt.d/n.clientHeight,L=-F*it,O=-$*it/Math.sin(Lt.p),et=Math.sin(Lt.a),rt=Math.cos(Lt.a);return[L*rt+O*et,-L*et+O*rt]},Re=null;n.addEventListener("pointerdown",F=>{if(!Re){try{n.setPointerCapture(F.pointerId)}catch{}Ce.set(F.pointerId,[F.clientX,F.clientY]),Ce.size===1&&(Y=0),We=fe=0,t.touch&&t.touch()}}),n.addEventListener("pointermove",F=>{let $=Ce.get(F.pointerId);if(!$)return;let it=[F.clientX,F.clientY];if(Ce.size===1){let L=it[0]-$[0],O=it[1]-$[1];if(Y+=Math.abs(L)+Math.abs(O),Y<7)return;if(F.buttons===2||F.shiftKey)Lt.ta-=L*.006,Lt.tp+=O*.004;else{let[et,rt]=At(L,O);Lt.tx+=et,Lt.tz+=rt,Lt.x+=et,Lt.z+=rt,We=et,fe=rt}}else{Y=99;let L=[...Ce.entries()].find(([It])=>It!==F.pointerId)[1],O=Math.hypot($[0]-L[0],$[1]-L[1]),et=Math.hypot(it[0]-L[0],it[1]-L[1]),rt=Math.atan2($[1]-L[1],$[0]-L[0]),ft=Math.atan2(it[1]-L[1],it[0]-L[0]);O>8&&et>8&&(Lt.td*=O/et);let pt=ft-rt;pt>3&&(pt-=6.283),pt<-3&&(pt+=6.283),Lt.ta+=pt;let[Nt,ut]=At((it[0]-$[0])/2,(it[1]-$[1])/2);Lt.tx+=Nt,Lt.tz+=ut}Ce.set(F.pointerId,it),ze()});let Xt=F=>{if(Ce.has(F.pointerId)){if(Ce.delete(F.pointerId),F.type==="pointerup"&&Y<7&&!Ce.size){let $=n.getBoundingClientRect(),it=C(F.clientX-$.left,F.clientY-$.top);t.tap&&t.tap(it)}Ce.size&&(Y=99)}};n.addEventListener("pointerup",Xt),n.addEventListener("pointercancel",Xt),n.addEventListener("contextmenu",F=>F.preventDefault()),n.addEventListener("wheel",F=>{F.preventDefault(),!Re&&(Lt.td*=Math.exp(F.deltaY*.0012),ze())},{passive:!1});let qt=new j,U=(F,$,it)=>(qt.set(F,$,it).project(r),[(qt.x*.5+.5)*n.clientWidth,(-qt.y*.5+.5)*n.clientHeight,qt.z]);function C(F,$){let it=null,L=1;for(let O in g){let[et,rt,ft]=Jn[O],pt=Math.min(g[O].top,9),Nt=U(et,pt*.4,rt),ut=U(et+Math.cos(Lt.a)*ft,pt*.4,rt-Math.sin(Lt.a)*ft),It=Math.hypot(ut[0]-Nt[0],ut[1]-Nt[1]),Dt=Math.hypot((F-Nt[0])/It,($-Nt[1])/(It*.9));Dt<L&&(L=Dt,it=O)}return it}let J=()=>{let F=n.clientWidth,$=n.clientHeight;!F||!$||(i.setSize(F,$,!1),r.aspect=F/$,r.updateProjectionMatrix())};new ResizeObserver(J).observe(n),J(),ln(),$e();let mt=performance.now(),ht=0,yt=0,wt=0;function ct(F){if(m=requestAnimationFrame(ct),!M)return;let $=Math.min(.1,(F-Me)/1e3||.016);Me=F;let it=ee.time.value=(F-mt)/1e3;if(wt++,Re){Re.kare($,F,it);return}if(Cn.uSD.value.copy(a.position).normalize().transformDirection(r.matrixWorldInverse),(xe-=$)<0){xe=.3+Math.random()*.4;let O=ee.night.value,et=ee.snow.value;if(on.dongu("d_ruzgar",.08+et*.24),on.dongu("d_kus",(1-et)*(1-O)*.34),on.dongu("d_gece",(1-et)*O*.3),O<.5&&Math.random()<.5){let rt=Jn.smith;if(rt){let ft=Math.hypot(rt[0]-Lt.x,rt[1]-Lt.z);on.cal("cekic",.22*Math.max(0,1-ft/(Lt.d*.6+10)),0,1)}}}jn.uT.value=it,jn.uN.value=ee.night.value,jn.uSD.value.copy(Cn.uSD.value),Ce.size||(Lt.tx+=We,Lt.tz+=fe,We*=.92,fe*=.92,ze());let L=1-Math.exp(-$*11);for(let O of["x","z","d","a","p"])Lt[O]+=(Lt["t"+O]-Lt[O])*L;if($e(),Math.abs(ht-ee.night.value)>.002&&(ee.night.value+=(ht-ee.night.value)*Math.min(1,$*2.2),le()),Math.abs(yt-ee.snow.value)>.002){let O=ee.snow.value;ee.snow.value+=(yt-O)*Math.min(1,$*1.6),O>.5!=ee.snow.value>.5&&(i.shadowMap.needsUpdate=!0)}for(let O in g){let et=g[O];for(let[rt,ft,pt]of et.spin)rt.rotateOnAxis(ft,pt*$);if(et.born){let rt=(F-et.born)/620;if(rt<1){let ft=1+.16*Math.sin(rt*Math.PI)*(1-rt)-Math.pow(1-rt,4)*.5;et.grp.scale.set(2-ft,ft,2-ft)}else et.grp.scale.set(1,1,1),et.born=0}}u.intensity=26*(.25+ee.night.value*2.2)*(1+.14*Math.sin(it*11)*Math.sin(it*7.3)),kt.value.set(Lt.x+Math.sin(Lt.a)*8,0,Lt.z+Math.cos(Lt.a)*8),q.m.visible=ee.snow.value>.02,p&&p.tick(it,$),i.render(s,r),t.frame&&t.frame(U,F)}return m=requestAnimationFrame(ct),{ic:{wm:z,WU:H,smat:S,look:le},alt(F){Re=F,Ce.clear(),We=fe=0,F||(le(),J(),i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0)},size:J,C:Lt,S:g,re:i,SLOT:Jn,scr:U,pick:C,stage:Is,lim:ze,set(F){if(F.lv&&(d=F.lv),F.tr!=null&&F.tr!==f)f=F.tr,ee.tr.value=f,ln();else if(F.lv){let $=0;for(let it in b())(!g[it]||g[it].l!==d(it))&&((g[it]?Is(g[it].l):-1)!==Is(d(it))&&!Wt[it]?(oe(it),g[it].born=performance.now(),$=1):g[it].l=d(it));$&&Vt()}F.night!=null&&(ht=F.night?1:0),F.snow!=null&&(yt=F.snow?1:0)},insa(F,$){["wall","rally","trap"].includes(F)||!g[F]||!!Wt[F]==!!$||(Wt[F]=$?1:0,oe(F),g[F].born=performance.now(),Vt())},focus(F,$){let[it,L,O]=Jn[F];Lt.tx=it+.5,Lt.tz=L+.5,Lt.td=$||Math.max(46,O*11),We=fe=0,ze()},live(F){M=F},frames:()=>wt,info:()=>i.info.render}}var Be=150,wn=6.28318,Ai=(n,t,e)=>new j(n,t,e),li=(n,t,e)=>n+(t-n)*e,cn=[{id:"ev",tip:"koy",ad:"K\xF6y\xFCm",x:0,z:2,R:14,tr:0,l:12,ben:1},{id:"k1",tip:"koy",ad:"Kuzgun Yurdu",x:-50,z:-80,R:13,tr:0,l:9},{id:"k2",tip:"koy",ad:"Ayaz Kalesi",x:72,z:-92,R:13,tr:0,l:17},{id:"k3",tip:"koy",ad:"Serap Vahas\u0131",x:-66,z:88,R:13,tr:1,l:11},{id:"k4",tip:"koy",ad:"Kumkap\u0131",x:26,z:84,R:13,tr:1,l:18},{id:"k5",tip:"koy",ad:"Ye\u015Fil Vadi",x:-48,z:0,R:13,tr:2,l:8},{id:"k6",tip:"koy",ad:"Me\u015Fe Kalesi",x:88,z:16,R:13,tr:2,l:15},{id:"k7",tip:"koy",ad:"Alt\u0131n Kum",x:86,z:78,R:13,tr:1,l:7},{id:"b0",tip:"boss",b:0,ad:"Fafnir",tur:"Runik Ejder",l:40,x:106,z:-36,R:17,s:1.8},{id:"b1",tip:"boss",b:1,ad:"Gorgoroth",tur:"Kaya Titan\u0131",l:30,x:-92,z:-42,R:15,s:1.8},{id:"b2",tip:"boss",b:2,ad:"Jormung",tur:"Buz Devi",l:35,x:6,z:-112,R:15,s:1.8},{id:"b3",tip:"boss",b:3,ad:"Azazel",tur:"\xC7\xF6l Deh\u015Feti",l:25,x:-14,z:116,R:15,s:1.75},{id:"b4",tip:"boss",b:4,ad:"Kelpie",tur:"Deniz Canavar\u0131",l:20,x:-78,z:36,R:0,s:1.85,sy:-.25},{id:"n0",tip:"kay",k:"f6",ad:"Bu\u011Fday Tarlas\u0131",r:"tah\u0131l",x:24,z:14,R:6,l:4},{id:"n1",tip:"kay",k:"f7",ad:"Vadi Tarlas\u0131",r:"tah\u0131l",x:-22,z:22,R:6,l:3},{id:"n2",tip:"kay",k:"f0",ad:"Orman Kamp\u0131",r:"odun",x:-24,z:-24,R:6,l:5},{id:"n3",tip:"kay",k:"f5",ad:"Ta\u015F Oca\u011F\u0131",r:"ta\u015F",x:24,z:-28,R:6,l:5},{id:"n4",tip:"kay",k:"f4",ad:"Demir Madeni",r:"demir",x:68,z:-20,R:6,l:7},{id:"n5",tip:"kay",k:"f5",ad:"Buz Oca\u011F\u0131",r:"ta\u015F",x:-18,z:-74,R:6,l:6,tr:0},{id:"n6",tip:"kay",k:"f4",ad:"Kum Madeni",r:"demir",x:-34,z:66,R:6,l:6,tr:1},{id:"n7",tip:"kay",k:"f8",ad:"Vaha Tarlas\u0131",r:"tah\u0131l",x:58,z:98,R:6,l:6,tr:1},{id:"n8",tip:"kay",k:"f0",ad:"\xC7am Kamp\u0131",r:"odun",x:60,z:-62,R:6,l:6,tr:0},{id:"c0",tip:"kamp",ad:"Haydut Kamp\u0131",x:14,z:38,R:6,l:6},{id:"c1",tip:"kamp",ad:"Ya\u011Fmac\u0131 Kamp\u0131",x:-4,z:-42,R:6,l:9},{id:"c2",tip:"kamp",ad:"\xC7\xF6l Haydutlar\u0131",x:60,z:52,R:6,l:14},{id:"c3",tip:"kamp",ad:"Buzul Ya\u011Fmac\u0131lar\u0131",x:-88,z:-102,R:6,l:18}],cs=[-93,36,25,20],Bc=(n,t)=>{let e=Math.atan2(t-cs[1],n-cs[0]);return Math.hypot((n-cs[0])/cs[2],(t-cs[1])/cs[3])-1-.07*Math.sin(e*3+1)-.05*Math.sin(e*5)},vr=n=>46+13*Math.sin(n*.029+.7)+5*Math.sin(n*.083),zc=(n,t)=>(Math.abs(n-vr(t))-3.4)/3.2,Gc=[-58,-14,40,92],ci=(n,t)=>{let e=t+26*(Wn(n*.018+3,t*.018+7)-.5);return[1-Ye(-58,-42,e),Ye(42,58,e)]},Uc=(n,t)=>1-Ye(14,25,Math.hypot(n-106,t+36)+7*(Hi(n*.12,t*.12)-.5)),Yf=[];var xa=null,Ae=121,ls=2*Be/(Ae-1),Ah=(n,t)=>{let e=1-Math.abs(2*Hi(n*.021+7.3,t*.021+2.1)-1),i=Math.max(Math.abs(n),Math.abs(t)),s=Ye(.8,.97,e)*Ye(.38,.55,Hi(n*.012+40,t*.012))+Ye(118,148,i+10*(Hi(n*.05,t*.05)-.5))*1.25;for(let r of cn){let a=r.tip==="boss"&&r.b===4?22:r.R+3,o=Math.hypot(n-r.x,t-r.z);o<a+16&&(s*=Ye(a,a+15,o))}return s*=Ye(.4,3,zc(n,t))*Ye(.15,.7,Bc(n,t)),s},Fc=(n,t)=>{if(!xa)return 0;let e=Je((n+Be)/ls,0,Ae-1.001),i=Je((t+Be)/ls,0,Ae-1.001),s=e|0,r=i|0,a=e-s,o=i-r,c=(l,u)=>xa[l+u*Ae];return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-o)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*o},_a=(n,t)=>1-Math.abs(2*Hi(n,t)-1),Xn=(n,t)=>{let e=Ah(n,t)*(1-.88*Fc(n,t)),i=Math.max(0,(Wn(n*.035+3,t*.035)-.42)*5)+(e>.002?e*(3+17*Math.pow(_a(n*.043+9,t*.043+3),1.5)+7*_a(n*.11+2,t*.11)+2.6*_a(n*.27,t*.27+7)):0)+(Wn(n*.25,t*.25)-.5)*.5,s=0;for(let a of cn)if(a.R){let o=Math.hypot(n-a.x,t-a.z);o<a.R+8&&(s=Math.max(s,1-Ye(a.R,a.R+8,o)))}i*=1-s;let r=a=>{let o=Ye(.35,-.4,a);i=i*(1-Ye(1.4,.15,a))-o*2.2};return r(zc(n,t)),r(Bc(n,t)*5),i},hx=(n,t)=>{for(let e of Gc){let i=n-vr(e);if(Math.abs(t-e)<2.2&&Math.abs(i)<8.4)return .5+1.15*Math.sqrt(Math.max(0,1-(i/8.4)**2))}return-9},ga=(n,t)=>Math.max(Xn(n,t),hx(n,t),-.75),Us=null,kc=(n,t)=>[Je(Math.round((n+Be)/ls),1,Ae-2),Je(Math.round((t+Be)/ls),1,Ae-2)];function ux(){Us=new Float32Array(Ae*Ae);for(let n=0;n<Ae;n++)for(let t=0;t<Ae;t++){let e=-Be+t*ls,i=-Be+n*ls,r=1+Ah(e,i)*26;zc(e,i)<.55&&(r=Gc.some(a=>Math.abs(i-a)<1.8)?1:900),Bc(e,i)<.05&&(r=900),Math.max(Math.abs(e),Math.abs(i))>126&&(r+=40);for(let a of cn)a.R&&Math.hypot(e-a.x,i-a.z)<a.R-1&&(r+=7);Us[t+n*Ae]=r}}function Nc(n,t){let[e,i]=kc(...n),[s,r]=kc(...t),a=Ae*Ae,o=new Float32Array(a).fill(1e9),c=new Int32Array(a).fill(-1),l=[],u=e+i*Ae,h=s+r*Ae,f=p=>Math.hypot(p%Ae-s,(p/Ae|0)-r)*.28,d=(p,m)=>{l.push([m,p]);let M=l.length-1;for(;M;){let b=M-1>>1;if(l[b][0]<=l[M][0])break;[l[b],l[M]]=[l[M],l[b]],M=b}},g=()=>{let p=l[0],m=l.pop();if(l.length){l[0]=m;let M=0;for(;;){let b=2*M+1;if(b>=l.length||(b+1<l.length&&l[b+1][0]<l[b][0]&&b++,l[M][0]<=l[b][0]))break;[l[b],l[M]]=[l[M],l[b]],M=b}}return p};for(o[u]=0,d(u,f(u));l.length;){let[p,m]=g();if(m===h)break;if(p>o[m]+f(m)+.001)continue;let M=m%Ae,b=m/Ae|0;for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){if(!S&&!E)continue;let w=M+S,y=b+E;if(w<1||y<1||w>Ae-2||y>Ae-2)continue;let T=w+y*Ae,N=o[m]+(S&&E?1.414:1)*(Us[m]+Us[T])/2;N<o[T]&&(o[T]=N,c[T]=m,d(T,N+f(T)))}}let x=[];for(let p=h;p!==-1;p=c[p])x.push([-Be+p%Ae*ls,-Be+(p/Ae|0)*ls]);x.reverse(),x[0]=[...n],x[x.length-1]=[...t];for(let p=0;p<4;p++)x=x.map((m,M)=>M&&M<x.length-1&&!Gc.some(b=>Math.abs(m[1]-b)<3&&Math.abs(m[0]-vr(b))<10)?[(x[M-1][0]+2*m[0]+x[M+1][0])/4,(x[M-1][1]+2*m[1]+x[M+1][1])/4]:m);return x}var Oc=class n{constructor(t){this.L=t,this.d=[0];for(let e=1;e<t.length;e++)this.d.push(this.d[e-1]+Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]));this.u=this.d[t.length-1]}at(t){let{L:e,d:i}=this;if(t<=0){let c=Math.atan2(e[1][0]-e[0][0],e[1][1]-e[0][1]);return[e[0][0]+Math.sin(c)*t,e[0][1]+Math.cos(c)*t,c]}t=Math.min(t,this.u);let s=1;for(;s<i.length-1&&i[s]<t;)s++;let r=(t-i[s-1])/(i[s]-i[s-1]||1),a=e[s-1],o=e[s];return[li(a[0],o[0],r),li(a[1],o[1],r),Math.atan2(o[0]-a[0],o[1]-a[1])]}kes(t){let e=[];for(let i=0;i<this.L.length;i++)this.d[i]<t&&e.push(this.L[i]);return e.push(this.at(t).slice(0,2)),new n(e)}ters(){return new n([...this.L].reverse())}};function Zf(n,t){let e=fa("main",n,t,7.4),i=ki[n],s=t<8?2:t<13?3:t<18?4:5,r=13.2;e.ao=0;let a=7,o=n===1?i.wall:t<9?i.wood:i.stone,c=1.9+s*.28;e.push(0,0,0);for(let h=0;h<a;h++){let f=.62+h/(a-1)*(wn-1.24),d=10.1;Pe(e,i,n,Math.max(1,s-1),Math.sin(f)*d,Math.cos(f)*d,2.5,2.1,1.35,{ry:f+Math.PI,rh:n===1?.8:1.3})}let l=34,u=.2;for(let h=0;h<l;h++){let f=u+(wn-2*u)*(h+.5)/l,d=wn*r/l*.96;e.push(Math.sin(f)*r,0,Math.cos(f)*r,f),e.with(n===1?"siva":t<9?"kalas":"kaya",()=>{e.box(0,-.5,0,d,c+.5,.8,o,{j:.05,tz:.85});for(let g of[-1,1])e.box(g*d*.25,c,.18,d*.26,.42,.32,o,{j:.06})}),e.box(0,c*.72,.4,d,.14,.08,n===1?i.trim:i.wood2),e.pop()}for(let h=0;h<8;h++){let f=h<2?(h?1:-1)*u*1.05:u+(wn-2*u)*(h-1)/7,d=Math.sin(f)*r,g=Math.cos(f)*r;e.push(d,0,g,f),e.with(n===1?"siva":"kaya",()=>e.cyl(0,-.5,0,1.05,.92,c+1.7,9,o===i.wood?i.stone:o,{j:.06})),n===1?X.dome(e,0,c+1.2,0,.85,h<2?i.gold:i.roof,{n:10}):(e.cyl(0,c+1.15,0,1.15,1.15,.22,9,i.dark,{cap:1}),e.croof(0,c+1.35,0,1.35,1.5,9,i.roof,{bell:1})),h<2&&X.flag(e,0,c+3,0,1.3,.7,i.ban,.5),e.pop()}return e.pop(),e}function fx(n){let t=new En(31),e=ki[n];t.workers=[],t.subs=[];for(let i=0;i<4;i++){let s=i*1.45+2.2,r=4.1;t.push(Math.sin(s)*r,0,Math.cos(s)*r,s),t.with("kumas",()=>{t.cyl(0,0,0,1.5,0,2.3,8,i%2?"#8a4a3a":"#6d5a48",{j:.06})});for(let a=0;a<4;a++)t.beam([0,2,0],[Math.sin(a*1.57+.4)*.5,2.8,Math.cos(a*1.57+.4)*.5],.08,e.wood2);t.pop()}for(let i=0;i<12;i++){let s=i/12*wn+.1;i>9||(t.push(Math.sin(s+1)*6.2,0,Math.cos(s+1)*6.2,s+1),t.beam([0,-.2,0],[0,1.6,.7],.22,e.wood,{tp:.3}),t.beam([.5,-.2,0],[.5,1.4,.6],.2,e.wood2,{tp:.3}),t.pop())}return X.logs,t.with("kaya",()=>{for(let i=0;i<7;i++)t.box(Math.sin(i*.9)*.75,0,Math.cos(i*.9)*.75,.4,.28,.3,"#8a8a86",{j:.15,ry:i})}),X.flag(t,2.2,3.2,-1.4,1.4,.8,"#7a1f1a",.5),t.beam([2.2,0,-1.4],[2.2,3.6,-1.4],.1,e.wood),t}function dx(){let n=new En(8);n.ao=0;let t=14,e=8.4;return n.with("kaya",()=>{for(let i=0;i<t;i++){let s=-e+2*e*i/t,r=s+2*e/t,a=(s+r)/2,o=.4+1.15*Math.sqrt(1-(a/e)**2);n.box(a,o-.55,0,2*e/t+.06,.6,4.2,"#a9aaa2",{j:.08});for(let c of[-1,1])n.box(a,o,c*2,2*e/t+.04,.6,.34,"#b8b8ae",{j:.12})}for(let i of[-2.8,2.8])n.box(i,-3,0,1.1,4.2,3.6,"#8f918c",{j:.06});for(let i of[-e,e])for(let s of[-1,1])n.box(i,-.3,s*2.1,.8,1.9,.8,"#b0b0a6",{j:.08})}),n}var Th=class{constructor(t,e,i=520){this.n=i,this.i=0,this.p=Array.from({length:i},()=>({o:9,u:1}));let s=this.g=new ai,r=new bn(1,1);s.index=r.index,s.setAttribute("position",r.attributes.position),s.setAttribute("uv",r.attributes.uv),this.a=new sn(new Float32Array(i*4),4),this.c=new sn(new Float32Array(i*4),4),this.e=new sn(new Float32Array(i*2),2),s.setAttribute("ip",this.a),s.setAttribute("ic",this.c),s.setAttribute("ie",this.e);let a=new Se(s,e("attribute vec4 ip,ic; attribute vec2 ie; varying vec2 vU; varying vec4 vC; varying vec2 vE; void main(){ vU=uv*2.-1.; vC=ic; vE=ie; vec4 m=viewMatrix*vec4(ip.xyz,1.); float c=cos(ie.y),s=sin(ie.y); m.xy+=mat2(c,s,-s,c)*position.xy*ip.w; gl_Position=projectionMatrix*m; }",`varying vec2 vU; varying vec4 vC; varying vec2 vE; float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} void main(){ float d=length(vU); float n=n2(vU*2.3+vE.y*7.)*.6+n2(vU*5.+vE.y*3.)*.4; float a=smoothstep(1.,.15,d+(n-.5)*.75)*vC.a; if(a<.004)discard; vec3 c=vC.rgb*(.72+.6*n)*(1.+vE.x*.8*(1.-d)); gl_FragColor=vec4(c*a,a*(1.-vE.x));
#include <colorspace_fragment>
}`,{},{blending:ss,blendEquation:Bn,blendSrc:vi,blendDst:Xr}));a.frustumCulled=!1,a.renderOrder=4,t.add(a),this.m=a}at(t,e,i,s,r,a,o,c,l,u,h,f=0,d=0,g=1.2){let x=this.p[this.i=(this.i+1)%this.n];Object.assign(x,{x:t,y:e,z:i,vx:s,vy:r,vz:a,r:o,r2:c,u:l,a:h,ek:f,g:d,sr:g,o:0,d:Math.random()*6}),x.c=u}kare(t){let e=0;for(let i of this.p){if(i.o>=i.u)continue;i.o+=t;let s=i.o/i.u;if(s>=1)continue;let r=Math.exp(-i.sr*t);i.vx*=r,i.vz*=r,i.vy=i.vy*r-i.g*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;let a=e++;this.a.setXYZW(a,i.x,i.y,i.z,li(i.r,i.r2,Math.sqrt(s)));let o=i.c[0],c=i.c[1]||o;this.c.setXYZW(a,li(o.r,c.r,s),li(o.g,c.g,s),li(o.b,c.b,s),i.a*Math.min(1,s*9)*(1-s)**.8),this.e.setXY(a,i.ek,i.d+i.o*.5)}if(this.g.instanceCount=e,this.m.visible=e>0,e)for(let i of[this.a,this.c,this.e])i.clearUpdateRanges(),i.addUpdateRange(0,e*i.itemSize),i.needsUpdate=!0}},Le=n=>new Ct(n),mn={ates:[Le("#ff9a2e"),Le("#c81e04")],duman:[Le("#5a4a44"),Le("#2a2526")],toz:[Le("#cbb48c"),Le("#a8946c")],buz:[Le("#d4f1ff"),Le("#74bfe6")],kaya:[Le("#8f8d80"),Le("#6b6a60")],yesil:[Le("#b8ffcf"),Le("#2fdc7c")],zehir:[Le("#ffe28a"),Le("#e08a1c")],su:[Le("#ffffff"),Le("#9fdfe0")],sudk:[Le("#5fd8c0"),Le("#2b8f98")],kan:[Le("#ffd8b0"),Le("#c8583a")],altin:[Le("#fff3b0"),Le("#ffc23a")],kar:[Le("#ffffff"),Le("#dbe8f4")]},Kf=["#6fa3e0","#35c2b8","#8cc45c"].map(Le),px=Le("#a03028"),mx=[.8,1,1.6,1,2,1.6,2,1,3,1.5,1.6,2.6],gx=1.3;async function jf(n,t){let{re:e,ic:i}=n,s=e.domElement,r=t.q??1,a=new _s,o=new nn(30,1,3,620);a.fog=new xs("#c5dfeb",150,420),a.background=new Ct("#a9d3ee"),await Pc("canli.webp?v="+t.v);let c=_=>new Promise(v=>setTimeout(()=>v(_&&_()),0)),l=new Ni("#fff0d0",3.1),u=new Ms("#cfe6ff","#a08c5c",1.75),h=new Ni("#ffe0b8",.45);l.castShadow=!0;let f=r?2048:1024;l.shadow.mapSize.set(f,f),l.shadow.bias=-7e-4,l.shadow.normalBias=.09,l.shadow.radius=2,h.position.set(60,40,10),a.add(l,l.target,u,h);let d=cn[0];d.tr=t.tr||0,await c(ux);let g=cn.filter(_=>!_.ben).sort((_,v)=>Math.hypot(_.x,_.z)-Math.hypot(v.x,v.z)),x=[],p=_=>{let v=Math.atan2(d.x-_.x,d.z-_.z),A=_.R?_.R-(_.tip==="koy"?.5:_.tip==="boss"?3:1.5):16;return _.b===4?[-64,35]:(_.tip==="koy"&&(v=0),[_.x+Math.sin(v)*A,_.z+Math.cos(v)*A])},m=[d.x,d.z+13.4];for(let _ of g){_.on=p(_);let v=Nc(m,_.on);x.push(v);for(let[A,I]of v){let[R,P]=kc(A,I),V=R+P*Ae;Us[V]<100&&(Us[V]=Math.min(Us[V],.28)),Yf.push([A,I])}}await c(),xa=new Float32Array(Ae*Ae);for(let[_,v]of Yf){let[A,I]=kc(_,v);for(let R=-3;R<=3;R++)for(let P=-3;P<=3;P++){let V=A+P+(I+R)*Ae;A+P>=0&&I+R>=0&&A+P<Ae&&I+R<Ae&&(xa[V]=Math.max(xa[V],1-Ye(1,3.4,Math.hypot(P,R))))}}let M=(()=>{let _=document.createElement("canvas"),v=_.width=_.height=r?1536:1024,A=_.getContext("2d"),I=v/(2*Be),R=tt=>(tt+Be)*I;A.fillStyle="#000",A.fillRect(0,0,v,v),A.lineCap=A.lineJoin="round",A.globalCompositeOperation="lighter";let P=(tt,K,st,dt)=>{let Pt=A.createRadialGradient(R(tt),R(K),0,R(tt),R(K),st*I);Pt.addColorStop(0,dt),Pt.addColorStop(.72,dt),Pt.addColorStop(1,"#000"),A.fillStyle=Pt,A.fillRect(R(tt)-st*I,R(K)-st*I,2*st*I,2*st*I)};A.globalCompositeOperation="lighten";for(let[tt,K]of[[3,"#400000"],[2.1,"#900000"],[1.3,"#ff0000"]]){A.strokeStyle=K,A.lineWidth=tt*I;for(let st of x)A.beginPath(),st.forEach(([dt,Pt],Ft)=>A[Ft?"lineTo":"moveTo"](R(dt),R(Pt))),A.stroke()}for(let tt of cn)tt.tip==="koy"?(P(tt.x,tt.z,16.4,"#0000d0"),P(tt.x,tt.z+14,3,"#b00000")):tt.tip==="kamp"?P(tt.x,tt.z,8.5,"#d00000"):tt.tip==="kay"?P(tt.x,tt.z,7.4,"#900000"):tt.b!==4&&P(tt.x,tt.z,13,tt.b===0?"#300000":"#a00000");let V=new ys(_);return V.colorSpace=Vn,V.anisotropy=4,V.generateMipmaps=!0,V.minFilter=dn,V})();await c();let b={tMap:{value:M},tC:jn.tC,uT:ee.time,tG:Cn.tG,mG:Cn.mG,uN:ee.night},S=new fn({color:"#fff"});S.onBeforeCompile=_=>{Object.assign(_.uniforms,b),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aw; varying vec3 vWp,vNw; varying vec4 vA;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp=position; vNw=normal; vA=aw;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp,vNw; varying vec4 vA; uniform sampler2D tMap; uniform sampler2DArray tG,tC; uniform vec3 mG[8]; uniform float uT,uN; float gLv,gKy; vec3 G(vec2 p,int l){return texture(tG,vec3(p,float(l))).rgb/mG[l];} float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);} float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`vec2 w=vWp.xz; float a=n2(w*.09)*.6+n2(w*.24+4.)*.4, b=n2(w*2.2)*.5+n2(w*6.)*.5; vec2 wr=mat2(.8,-.6,.6,.8)*w; float e=(b-.5)*.45+(a-.5)*.5; float sn=smoothstep(.36,.64,vA.x+e*step(.01,vA.x)), ds=smoothstep(.36,.64,vA.y+e*step(.01,vA.y)), yn=smoothstep(.3,.7,vA.z+e*step(.01,vA.z)); float mx=smoothstep(.35,.65,n2(w*.21+9.));
vec3 gA=mix(G(w/6.5,0),G(wr/10.+.37,0),mx), gr=mix(vec3(.100,.155,.040),vec3(.205,.235,.065),smoothstep(.3,.75,a)); gr=mix(gr,vec3(.055,.105,.03),smoothstep(.58,.3,n2(w*.045+30.))*.6); vec3 bs=gr*gA*1.12; float om=vA.w*smoothstep(.25,.6,n2(w*.35+21.)*.5+vA.w*.45)*(1.-ds); if(om>.003){ vec3 or0=mix(G(w/7.5,7),G(wr/11.+.2,7),mx); bs=mix(bs,vec3(.095,.098,.038)*or0*1.15,om*.8); }
if(ds>.003){ vec3 gB=mix(G(w/9.,4),G(wr/14.+.37,4),mx); bs=mix(bs,mix(vec3(.60,.40,.20),vec3(.70,.51,.28),a)*gB,ds); }
if(sn>.003){ vec3 kr=mix(G(w/11.,6),G(wr/17.+.3,6),mx); bs=mix(bs,vec3(.78,.84,.93)*(.84+.14*a)*(kr*.9+.1),sn*.97); }
float sl=1.-vNw.y; vec3 rk=mix(G(vec2(w.x*.8+w.y*.6,vWp.y*1.1+w.y*.3)/9.,5),G(vec2(w.x*.6-w.y*.8,vWp.y)/21.,5),.45), rc=mix(mix(vec3(.24,.25,.235),vec3(.52,.335,.175),ds),vec3(.29,.33,.39),sn); float rm=smoothstep(.10,.24,sl+(b-.5)*.12); bs=mix(bs,rc*rk,rm);
bs=mix(bs,vec3(.84,.89,.96),smoothstep(mix(.55,.42,sn),mix(.8,.66,sn),vNw.y+(b-.5)*.3)*smoothstep(mix(9.,.5,sn),mix(15.,4.,sn),vWp.y+(b-.5)*5.)*(1.-ds)*.95);
vec3 mk=texture2D(tMap,vec2(w.x,-w.y)/${(2*Be).toFixed(1)}+.5).rgb; vec3 so=G(w/5.,1)*mix(mix(vec3(.30,.20,.11),vec3(.47,.31,.165),ds),vec3(.40,.37,.36),sn*.75); float rd=smoothstep(.30,.62,mk.r+(b-.5)*.45); bs*=1.-.3*smoothstep(.08,.4,mk.r)*(1.-rd); bs=mix(bs,so,rd*.93); gKy=smoothstep(.1,.75,mk.b)*n2(w*.35); float cp=smoothstep(.35,.6,mk.b+(b-.5)*.25); bs=mix(bs,mix(G(w/5.6,2)*mix(vec3(.33,.32,.29),vec3(.52,.38,.22),ds),vec3(.62,.66,.72),sn*.35),cp);
bs=mix(bs,so*.62,smoothstep(.15,-.15,vWp.y)*(1.-ds)); bs=mix(bs,mix(vec3(.40,.33,.20),vec3(.55,.42,.24),ds)*(.7+.5*so),smoothstep(-.12,-.42,vWp.y));
if(yn>.003){ vec3 c2=texture(tC,vec3(w/17.,2.)).rgb; bs=mix(bs,vec3(.062,.052,.05)*(rk*.8+.5)*(.55+c2.g),yn*.96); gLv=smoothstep(.62,1.,c2.b)*smoothstep(.55,.95,yn)*(1.-rd*.5)*smoothstep(3.,.8,vWp.y); } else gLv=0.;
float gb=n2(w*.013+vec2(uT*.012,uT*.008))*.65+n2(w*.03+vec2(uT*.02,0.))*.35; bs*=1.-.26*smoothstep(.5,.68,gb)*(1.-uN); diffuseColor.rgb=bs;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=vec3(.42,.2,.07)*uN*gKy*.55+mix(vec3(.75,.09,.005),vec3(1.,.36,.03),gLv)*gLv*(1.05+.3*sin(uT*1.4+vWp.x*.5+vWp.z*.4));")};let E=5,w=2*Be/E,y=r?46:32;for(let _=0;_<E;_++){for(let v=0;v<E;v++){let A=new bn(w,w,y,y).rotateX(-Math.PI/2).translate(-Be+w*(v+.5),0,-Be+w*(_+.5)),I=A.attributes.position,R=A.attributes.normal,P=new Float32Array(I.count*4),V=.8;for(let K=0;K<I.count;K++){let st=I.getX(K),dt=I.getZ(K);I.setY(K,Xn(st,dt));let Pt=Ai(Xn(st-V,dt)-Xn(st+V,dt),2*V,Xn(st,dt-V)-Xn(st,dt+V)).normalize();R.setXYZ(K,Pt.x,Pt.y,Pt.z);let Ft=ci(st,dt);P[K*4]=Ft[0],P[K*4+1]=Ft[1],P[K*4+2]=Uc(st,dt),P[K*4+3]=Ye(.44,.56,Wn(st*.05+11,dt*.05+3))}A.setAttribute("aw",new Ie(P,4)),A.computeBoundingSphere();let tt=new Se(A,S);tt.receiveShadow=!0,a.add(tt)}await c()}{let A=new bn(660,660,78,78).rotateX(-Math.PI/2),I=A.attributes.position,R=new Float32Array(I.count*4);for(let V=0;V<I.count;V++){let tt=I.getX(V),K=I.getZ(V),st=Math.max(Math.abs(tt),Math.abs(K));I.setY(V,st<147?-14:st<152?Xn(Je(tt,-Be,Be),Je(K,-Be,Be))-.6:5+26*Math.pow(_a(tt*.021+9,K*.021),1.3)+9*_a(tt*.06,K*.06));let dt=ci(tt,K);R[V*4]=dt[0],R[V*4+1]=dt[1]}A.computeVertexNormals(),A.setAttribute("aw",new Ie(R,4));let P=new Se(A,S);a.add(P)}let T=(_,v,A,I,R,P)=>{let V=new bn(A-_,I-v,R,P).rotateX(-Math.PI/2).translate((_+A)/2,-.42,(v+I)/2),tt=V.attributes.position,K=new Float32Array(tt.count);for(let dt=0;dt<tt.count;dt++)K[dt]=-.42-Xn(tt.getX(dt),tt.getZ(dt));V.setAttribute("dp",new Ie(K,1));let st=new Se(V,i.wm);st.renderOrder=1,a.add(st)};for(let _=-150;_<150;_+=60){let v=[0,15,30,45,60].map(A=>vr(_+A));T(Math.min(...v)-9,_,Math.max(...v)+9,_+60,26,44)}T(-122,12,-62,62,44,38),await c();let N={value:1},D={value:0},B=gr(new fn({vertexColors:!0,shadowSide:ke}),"std",D),H=gr(new fn({vertexColors:!0,shadowSide:ke}),"std",N),z=[],W=(_,v,A=0,I=1)=>{let R=new si,P=ci(v.x,v.z)[0]>.5,V=tt=>{let K=new Se(tt.done(),P?H:B);return K.castShadow=K.receiveShadow=!0,K};R.add(V(_));for(let tt of _.subs||[]){let K=V(tt.g);K.position.copy(tt.p);let st=Ai(0,0,0),dt=new Fe,Pt=Ai(1,1,1);tt.m.decompose(st,dt,Pt),K.scale.copy(Pt),K.quaternion.copy(dt),R.add(K),z.push([K,new j(...tt.ax),tt.sp,R])}return R.position.set(v.x,.03,v.z),R.rotation.y=A,R.scale.setScalar(I),a.add(R),v.G=R,R};for(let _ of cn)_.tip==="koy"?W(Zf(_.tr,_.l),_):_.tip==="kay"?W(fa(_.k,_.tr??2,6+_.l,4.2),_,Math.atan2(d.x-_.x,d.z-_.z)*.3,1.15):_.tip==="kamp"&&W(fx(ci(_.x,_.z)[1]>.5?1:0),_),await c();{let v=dx().done();for(let A of Gc){let I=new Se(v,ci(vr(A),A)[0]>.5?H:B);I.position.set(vr(A),0,A),I.castShadow=I.receiveShadow=!0,a.add(I)}}let G=wi(71),at=[],k=[[],[],[]].map(()=>[[],[],[],[],[]]),nt=(_,v,A)=>{for(let I of cn)if(Math.hypot(_-I.x,v-I.z)<(I.b===4?9:I.R+A))return!1;return zc(_,v)>.55&&Bc(_,v)>.06&&Fc(_,v)<.72},Q=["cam","cam","ikiz","hus","cam","egri","kuru"],ot=["mese","uvez","akhus","cam","ikiz","mese","hus","akhus","cam","sogut","mese","ulu","mese","kiraz"],xt=["hurma","palm","akasya","yuka","ilgin","hurma"];for(let _=0;_<(r?9e3:5200);_++){let v=(G()-.5)*2*(Be-6),A=(G()-.5)*2*(Be-6),I=ci(v,A),R=Wn(v*.05+11,A*.05+3);if(!nt(v,A,1.2))continue;if(Uc(v,A)>.25){G()<.16&&at.push(["kuru",v,Xn(v,A)-.1,A,4.2+G()*1.5,G()<.5?1:-1,.42]);continue}let P=I[1]>.5;if(R<(P?.55:.47)?G()>(P?.035:.07):G()>(P?.42:.78))continue;let V=Xn(v,A);if(V>(I[0]>.5?12:9.5))continue;let tt=I[0]>.5,K=G(),st=tt?Q:P?xt:ot,dt=tt&&Wn(v*.09,A*.09)>.56?"cam":st[Math.floor((Wn(v*.06+50,A*.06)*1.7+G()*.55)%1*st.length)];dt==="kiraz"&&K>.3||dt==="ilgin"&&K>.4||at.push([dt,v,V-.12,A,_r[dt][2]*(.72+G()*.38),G()<.5?1:-1,.88+G()*.2,tt?1:0])}let St=[[],[]];for(let _=0;_<260;_++){let v=(G()-.5)*270,A=(G()-.5)*270,I=ci(v,A);if(!nt(v,A,1.5)||Uc(v,A)>.3)continue;let R=I[0]>.5?["yigin","tumsek","dalga","sirt","buz"]:["kayalar","kutukler","kayalar"],P=R[Math.floor(G()*R.length)];St[I[0]>.5?1:0].push(...Ec(P,v,0,A,la[P]*(.9+G()*.5),G,Xn))}for(let _ of[0,1])for(let v of Rs(St[_],G,!0,_?dh:ph))a.add(v);{let _=wh(at);a.add(_)}let kt=(_,v,A,I,R=.05)=>{let P=ci(_,v),V=P[1]>.5?0:P[0]>.5?2:1;k[V][I??[0,1,2,3,1,0][Math.floor(G()*6)]].push([_,Xn(_,v)-A*R,v,A,G()*wn])};for(let _=0;_<2600;_++){let v=(G()-.5)*292,A=(G()-.5)*292,I=Ah(v,A)*(1-Fc(v,A));Fc(v,A)>.3||!nt(v,A,0)||(I>.3&&G()<.3?kt(v,A,3+G()*5.5,null,.16):G()<.1&&kt(v,A,.8+G()*1.7))}for(let _ of cn)if(_.tip==="boss"&&_.b!==4)for(let v=0;v<16;v++){let A=v/16*wn,I=_.x+Math.sin(A)*(_.R+G()*2),R=_.z+Math.cos(A)*(_.R+G()*2);Math.hypot(I-_.on[0],R-_.on[1])<8||kt(I,R,2+G()*2.6,G()<.45?4:null)}for(let _=0;_<18;_++){let v=_/18*wn;kt(cs[0]+Math.sin(v)*26,cs[1]+Math.cos(v)*21,1.4+G()*1.8)}{let _=new re,v=new Fe,A=Ai(0,1,0),I=new Ct,R=["#fff0d8","#e6e9df","#e6edf5"].map(P=>new Ct(P));k.forEach((P,V)=>P.forEach((tt,K)=>{let st={};for(let dt of tt){let Pt=Math.floor((dt[0]+Be)/60)+"_"+Math.floor((dt[2]+Be)/60);(st[Pt]=st[Pt]||[]).push(dt)}for(let dt in st){let Pt=st[dt],Ft=new kn(Cc(K,V===0),V===2?dh:ph,Pt.length);Ft.customDepthMaterial=Cs,Pt.forEach(([lt,vt,Yt,Qt,Kt],Ge)=>{let Bt=Uc(lt,Yt);Ft.setMatrixAt(Ge,_.compose(Ai(lt,vt,Yt),v.setFromAxisAngle(A,Kt),Ai(Qt,Qt*(.9+G()*.4),Qt))),Ft.setColorAt(Ge,I.copy(R[V]).multiplyScalar((.95+G()*.3)*(1-.78*Bt)))}),Ft.castShadow=Ft.receiveShadow=!0,Ft.computeBoundingSphere(),a.add(Ft)}}))}await c();let q=cn.filter(_=>_.tip==="kamp").map(_=>[_.x,.4,_.z,1.5]);for(let _=0;_<6;_++)q.push([106+Math.sin(_*1.05+.5)*14,.2,-36+Math.cos(_*1.05+.5)*14,1.2]);let _t=new Th(a,i.smat,r?620:360),Rt=new En(2);Rt.ao=0,Rt.beam([0,0,-.55],[0,0,.5],.05,"#c9a878"),Rt.box(0,-.04,-.5,.16,.08,.22,"#f2ead8",{j:0});let zt=new kn(Rt.done(),Wt(),80);zt.frustumCulled=!1,zt.count=0,a.add(zt);let bt=[];function Wt(){return new fn({vertexColors:!0})}let oe=new Se(new bn(2,2).rotateX(-Math.PI/2),i.smat("varying vec2 vU; void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT; uniform vec3 uC; void main(){float d=length(vU),a=atan(vU.y,vU.x); float r=smoothstep(.80,.84,d)*smoothstep(.95,.91,d)*(.45+.55*step(.25,fract(a*2.5465+uT*.25)))+smoothstep(.94,.955,d)*smoothstep(1.,.98,d)*.8; gl_FragColor=vec4(uC,r*.95+smoothstep(1.,.3,d)*0.+.12*smoothstep(.98,.5,d));
#include <colorspace_fragment>
}`,{uT:ee.time,uC:{value:new Ct("#ffe08a")}},{depthTest:!1}));oe.renderOrder=2,oe.visible=!1,a.add(oe);let Vt=(_,v)=>{let A=new Mn,I=[],R=[],P=[],V=Math.ceil(_.u/1.2);for(let K=0;K<=V;K++){let st=_.u*K/V,[dt,Pt,Ft]=_.at(st),lt=Math.cos(Ft)*.55,vt=-Math.sin(Ft)*.55;for(let Yt of[-1,1]){let Qt=dt+lt*Yt,Kt=Pt+vt*Yt;I.push(Qt,ga(Qt,Kt)+.22,Kt),R.push(Yt*.5+.5,st)}if(K){let Yt=K*2;P.push(Yt-2,Yt-1,Yt,Yt-1,Yt+1,Yt)}}A.setAttribute("position",new Ne(I,3)),A.setAttribute("uv",new Ne(R,2)),A.setIndex(P);let tt=new Se(A,i.smat("varying vec2 vU; void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`varying vec2 vU; uniform float uT,uB; uniform vec3 uC; void main(){ if(vU.y<uB)discard; float f=fract((vU.y-abs(vU.x-.5)*1.3)*.42-uT*.7); float a=smoothstep(.0,.08,f)*smoothstep(.55,.45,f); gl_FragColor=vec4(uC,a*.85);
#include <colorspace_fragment>
}`,{uT:ee.time,uC:{value:new Ct(v)},uB:{value:0}},{side:ke,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));return tt.renderOrder=2,tt.frustumCulled=!1,a.add(tt),tt},$t={},ce={},Ht=(_,v)=>{let A="u"+_+v;return $t[A]?$t[A]:(ce[A]||(ce[A]=da(A+".bin?v="+t.v).then(I=>{let R=$t[A]=new Ls(I,{max:100,boya:1,kb:.012,ts:mx});a.add(R.mesh)}).catch(I=>{console.error(I),setTimeout(()=>delete ce[A],4e3)})),null)},le=cn.filter(_=>_.tip==="boss");for(let _ of le)Object.assign(_,{k:"dur",t0:0,k0:"dur",t:Math.random()*3,bl:0,a:Math.atan2(_.on[0]-_.x,_.on[1]-_.z),fl:0,can:1,y:0,next:4+Math.random()*8});let xe=_=>{_.K||_.yk||(_.yk=1,da("bos"+_.b+".bin?v="+t.v).then(v=>{_.K=new Ls(v,{max:1,...Of[_.b]}),a.add(_.K.mesh)}).catch(v=>{console.error(v),setTimeout(()=>_.yk=0,4e3)}))},ne=(_,v,A=0)=>{_.k===v&&v!=="sal"&&v!=="vur"||(_.k0=_.k,_.t0=_.t,_.bl=1,_.k=v,_.t=A)},ye={sal:1.35,ol:1.7,vur:.35},ln=(_,v,A,I,R,P={})=>({tr:_,tp:v,x:A,z:I,y:ga(A,I),a:R,k:"dur",t:Math.random()*2,k0:"dur",t0:0,bl:0,hp:1,next:0,fl:0,hz:.92+Math.random()*.16,s:gx*(.96+Math.random()*.08),...P}),Lt=[],ze=cn.filter(_=>_.tip==="kamp");for(let _ of ze)_.D=[],_.can=1,$e(_);function $e(_){_.D=[],_.can=1;let v=ci(_.x,_.z)[1]>.5?1:0;for(let A=0;A<7;A++){let I=A/7*wn+.4,R=2.4;_.D.push(ln(v,A%3===2?"arc":"inf",_.x+Math.sin(I)*R,_.z+Math.cos(I)*R,I+(A%2?Math.PI:0),{c:px}))}}let Ce=(_=1)=>{let v=[],A=(I,R,P,V)=>{for(let tt=0;tt<R;tt++)v.push([I,(tt-(R-1)/2)*V,P])};return _?(A("cav",1,0,0),A("cav",4,3,1.75),A("eli",4,5.6,1.35),A("inf",5,7.4,1.2),A("inf",5,9,1.2),A("arc",5,10.8,1.2)):(A("cav",1,0,0),A("inf",3,2.6,1.2),A("inf",3,4.2,1.2)),v};function Y(_,v,A,I,R={}){let P=new Oc(v),V={tr:_,y:P,s:0,hiz:6.2,dr:"git",sahip:I,col:A,U:Ce(I?1:0).map(([tt,K,st])=>{let dt=P.at(-st);return ln(_,tt,dt[0],dt[1],dt[2],{w:K,b:st,c:A})}),...R};return V.n0=V.U.length,I&&(V.ser=Vt(P,"#7fc4ff")),Lt.push(V),V}function We(_){let v=cn.find(R=>R.id===_);if(!v||v.ben||v.olu)return null;if(Lt.filter(R=>R.sahip).length>=3)return"dolu";let A=Nc(m,v.on),I=Y(d.tr,A,Kf[d.tr],1,{h:v,ad:["Birinci","\u0130kinci","\xDC\xE7\xFCnc\xFC"].find(R=>!Lt.some(P=>P.ad===R+" Ordu"))+" Ordu"});return Z.iz=I,on.cal("boru",.5),v.tip==="boss"&&xe(v),I}let fe=_=>{_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser.material.dispose()),Lt.splice(Lt.indexOf(_),1),Z.iz===_&&(Z.iz=null)},Me=(_,v)=>{_.dr="don";let A=_.U.find(R=>R.hp>0),I=A?Nc([A.x,A.z],m):null;if(!I)return fe(_);_.y=new Oc(I),_.s=0,_.ser&&(a.remove(_.ser),_.ser.geometry.dispose(),_.ser=Vt(_.y,"#b9e59a")),_.U=_.U.filter(R=>R.hp>0),_.topla=1};function At(_){let v=_.h,A=v.tip==="boss",I=_.U[0],R=Math.atan2(I.x-v.x,I.z-v.z),P=A?[8.2,7,6.8,7.8,8][v.b]:5.2;v.sal=_;let V=_.U.filter(st=>st.tp!=="arc"),tt=_.U.filter(st=>st.tp==="arc"),K=(st,dt,Pt,Ft)=>st.forEach((lt,vt)=>{let Yt=st.length,Qt=R+(Yt>1?(vt/(Yt-1)-.5)*Pt:0),Kt=dt+(lt.tp==="cav"?.6:0);for(;Xn(v.x+Math.sin(Qt)*Kt,v.z+Math.cos(Qt)*Kt)<-.35&&Kt<34;)Kt+=.5;lt.hx=v.x+Math.sin(Qt)*Kt,lt.hz2=v.z+Math.cos(Qt)*Kt,lt.yr=1,lt.next=.4+Math.random()*1.2});K(V.slice(0,10),P+.4,2.5),K(V.slice(10),P+2.7,1.9),K(tt,P+8,1.15),A&&v.k==="dur"&&(v.dav="ulu",v.next=.3),_.dr="savas",_.st=0}let Re=Ai(0,0,0),Xt=new re,qt=new Fe,U=new Fn,C=Ai(1,1,1),J=0,mt=(_,v)=>{let A=Math.hypot(_-Z.x,v-Z.z),I=Z.d*.75+12;return A>I?0:(1-(A/I)**2)*Je(1.25-Z.d/170,.25,1)},ht=(_,v)=>((_-Z.x)*Math.cos(Z.a)-(v-Z.z)*Math.sin(Z.a))/(Z.d*.5),yt=(_,v,A,I=1,R=1)=>de&&on.cal(_,mt(v,A)*I,ht(v,A),R),wt=(_,v,A,I,R)=>t.sayi&&t.sayi(_,v,A,I,R),ct=(_,v,A)=>{if(!(_.can<=0)&&(_.can=Math.max(0,_.can-v),_.fl=1,_.tip==="boss"&&Math.random()<.035&&_.k==="dur"&&ne(_,"vur"),_.can<=0)){_.olu=1,_.dt=0,_.tip==="boss"&&(ne(_,"ol"),yt("olum",_.x,_.z,1),wt(_.x,9,_.z,_.ad+" yenildi!","z")),A.dr="zafer",A.bek=_.tip==="boss"?3.6:2;for(let I of A.U)I.hp>0&&ne(I,"dur",Math.random())}},F=(_,v)=>{_.hp<=0||(_.hp-=v,_.fl=1,_.hp<=0?(ne(_,"ol"),_.ob=0,yt("ah"+(Math.random()*3|0),_.x,_.z,.32)):Math.random()<.5&&ne(_,"vur"))},$=(_,v,A,I)=>{let R=Math.sin(_.a),P=Math.cos(_.a),V=_.s;return[_.x+(v*P+I*R)*V,_.y+(_.sy||0)+A*V,_.z+(-v*R+I*P)*V]},it=(_=1)=>(Math.random()-.5)*2*_;function L(_,v,A,I){let R=Math.sin(_.a),P=Math.cos(_.a);if(_.b===0){if(v>.3&&A<=.3&&yt("sal0",_.x,_.z,.9),v>.36&&v<.84){let[tt,K,st]=$(_,0,4.3,4.1);for(_.pb=(_.pb||0)+I*110;_.pb>1;){_.pb--;let dt=it(.26),Pt=13+Math.random()*5;_t.at(tt+it(.2),K+it(.2),st+it(.2),Math.sin(_.a+dt)*Pt,-9.5+it(1.6),Math.cos(_.a+dt)*Pt,.9,4,.55+Math.random()*.45,Math.random()<.2?mn.duman:mn.ates,.42,Math.random()<.2?0:.7,-7,1.6)}}v>.55&&A<=.55&&O(_,10,2);return}let V=[0,.5,.5,.47,.48][_.b];if(v>V&&A<=V){let[tt,,K]=$(_,0,0,[0,3.1,3.1,3.2,4][_.b]),st=Math.max(ga(tt,K),-.4);J=1,yt("sal"+_.b,_.x,_.z,1);let dt=[0,mn.kaya,mn.buz,mn.toz,mn.su][_.b],Pt=[0,mn.yesil,mn.buz,mn.zehir,mn.sudk][_.b];for(let Ft=0;Ft<34;Ft++){let lt=Ft/34*wn,vt=7+Math.random()*5;_t.at(tt,st+.3,K,Math.sin(lt)*vt,1.2+Math.random()*2,Math.cos(lt)*vt,1.1,3.4,.8+Math.random()*.5,dt,.42,0,0,2.2)}for(let Ft=0;Ft<40;Ft++){let lt=Math.random()*wn,vt=Math.random()*5;_t.at(tt+it(),st+.4,K+it(),Math.sin(lt)*vt,7+Math.random()*8,Math.cos(lt)*vt,.55,.25,.7+Math.random()*.6,Ft%2?Pt:dt,.9,Ft%2&&_.b!==4?.35:.05,18,.3)}O(_,9,2)}}function O(_,v,A){let I=_.sal;if(!I)return;let R=I.U.filter(V=>V.hp>0).map(V=>[Math.hypot(V.x-_.x,V.z-_.z)+Math.abs(Math.atan2(Math.sin(Math.atan2(V.x-_.x,V.z-_.z)-_.a),Math.cos(Math.atan2(V.x-_.x,V.z-_.z)-_.a)))*6+Math.random()*3,V]).sort((V,tt)=>V[0]-tt[0]).slice(0,A+1),P=0;for(let[,V]of R)F(V,.3+Math.random()*[.75,.6,.65,.55,.5][_.b]),V.hp<=0&&P++;R.length&&wt(R[0][1].x,3,R[0][1].z,"\u2212"+(P*40+60+(Math.random()*90|0)),"k")}function et(_,v){if(_.olu){if(_.dt+=v,_.dt>5&&(_.y=-(_.dt-5)*1.6),_.dt>1.2&&_.dt<3&&Math.random()<v*14){let V=Math.random()*wn,tt=Math.random()*5;_t.at(_.x+Math.sin(V)*tt,1,_.z+Math.cos(V)*tt,0,2.5,0,.5,.2,1.6,mn.altin,.9,.9,-.5,.3)}_.dt>22&&(_.olu=0,_.y=0,_.can=1,_.k="dur",ne(_,"ulu"))}if(!_.K)return;let A=_.K,I=A.sure(_.k),R=_.t/I;_.t+=v;let P=_.t/I;if(_.k==="sal"&&L(_,P,R,v),_.k==="ulu"&&P>.12&&R<=.12&&yt("kuk"+_.b,_.x,_.z,_.sal?.95:.7),_.k==="ulu"&&P>.25&&R<=.25&&(J=Math.max(J,_.sal||Z.d<90&&Math.hypot(Z.x-_.x,Z.z-_.z)<25?.35:0)),!_.olu&&_.k!=="dur"&&P>=1&&ne(_,"dur"),_.next-=v,!_.olu&&_.k==="dur"&&_.next<=0&&(_.dav?(ne(_,_.dav),_.dav=null,_.next=3.4):_.sal?(ne(_,"sal"),_.next=3.6+Math.random()):(ne(_,Math.random()<.6?"ulu":"sal"),_.next=9+Math.random()*9)),_.sal&&!_.olu){let V=0,tt=0,K=0;for(let st of _.sal.U)st.hp>0&&st.tp!=="arc"&&(V+=st.x,tt+=st.z,K++);if(K){let st=Math.atan2(V/K-_.x,tt/K-_.z)-_.a;st=Math.atan2(Math.sin(st),Math.cos(st)),_.a+=st*Math.min(1,v*1.4)}}if(_.bl=Math.max(0,_.bl-v/.28),_.fl=Math.max(0,_.fl-v*5),_.t0+=v,_.b===4&&!_.olu&&Math.random()<v*5){let V=Math.random()*wn;_t.at(_.x+Math.sin(V)*3.6,-.3,_.z+Math.cos(V)*3.6,0,1.2,0,.7,1.6,.9,mn.su,.5,0,2)}A.bas(),A.ekle(_.x,_.y+(_.sy||0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,null,_.fl*.1),A.son()}let rt=(_,v,A,I,R,P)=>{let V=v-_.x,tt=A-_.z,K=Math.hypot(V,tt);if(K<.12)return P!=null&&ft(_,P,R,6),!0;let st=Math.min(K,I*R);return _.x+=V/K*st,_.z+=tt/K*st,ft(_,Math.atan2(V,tt),R,9),K<.3},ft=(_,v,A,I)=>{let R=v-_.a;R=Math.atan2(Math.sin(R),Math.cos(R)),_.a+=R*Math.min(1,A*I)};function pt(_,v,A,I){let R=v.x,P=v.z;if(ft(_,Math.atan2(R-_.x,P-_.z),A,7),_.k==="sal"){let V=_.t/ye.sal,tt=_.tp==="arc"?.64:.5;if(V>tt&&!_.vr)if(_.vr=1,yt(_.tp==="arc"?"ok":"kilic"+(Math.random()*3|0),_.x,_.z,_.tp==="arc"?.3:.42),_.tp==="arc"){let K=Math.sin(_.a),st=Math.cos(_.a);bt.push({x:_.x+K,y:_.y+1.9,z:_.z+st,h:v,A:I,tx:R+it(1.4),ty:v.tip==="boss"?2.5+Math.random()*4:1.2,tz:P+it(1.4),t:0})}else{ct(v,v.tip==="boss"?.0043:.015,I);let K=v.tip==="boss"?1.6:1.3;Math.random()<.6&&_t.at(_.x+Math.sin(_.a)*K,_.y+1.6,_.z+Math.cos(_.a)*K,it(2),2,it(2),.5,.15,.3,mn.kan,.9,.6,6),Math.random()<.12&&wt(R+it(3),v.tip==="boss"?6:3,P+it(3),40+(Math.random()*140|0),"b")}V>=1&&(ne(_,"haz"),_.next=.15+Math.random()*.9)}else _.k==="vur"?_.t>ye.vur&&ne(_,"haz"):(ne(_,"haz"),_.next-=A,_.next<=0&&(ne(_,"sal"),_.vr=0))}function Nt(_,v){let A=_.U.filter(I=>I.hp>0);if(_.dr==="git"||_.dr==="don"){_.topla||(_.s+=_.hiz*v);let I=0;for(let R of _.U){if(R.hp<=0)continue;let[P,V,tt]=_.y.at(_.s-R.b),K=P+Math.cos(tt)*R.w,st=V-Math.sin(tt)*R.w,dt=Math.hypot(K-R.x,st-R.z);_.topla?(rt(R,K,st,7,v,tt),dt>1.2&&I++):rt(R,K,st,_.hiz*(dt>2.5?1.8:dt>.8?1.25:1.02),v),ne(R,"kos",Math.random()*.3)}if(_.topla&&(I<2||(_.topla+=v)>5)&&(_.topla=0),_.ser&&(_.ser.material.uniforms.uB.value=_.s),_.s>=_.y.u){if(_.dr==="don"){t.olay&&t.olay("don",_),fe(_);return}if(!_.sahip){_.y=_.y.ters(),_.s=-9;for(let P of _.U)P.b;return}let R=_.h;if(_.ser&&(_.ser.visible=!1),R.tip==="boss"||R.tip==="kamp"){if(R.olu||R.sal){Me(_);return}At(_)}else{_.dr="topla",_.st=0,_.top=R.tip==="kay"?9:3.5;let P=0;for(let V of _.U){let tt=P++/_.U.length*wn,K=R.tip==="kay"?7.2:0;V.hx=R.tip==="kay"?R.x+Math.sin(tt)*K:V.x,V.hz2=R.tip==="kay"?R.z+Math.cos(tt)*K:V.z}}}}else if(_.dr==="savas"){_.st+=v;let I=_.h;for(let R of _.U)R.hp<=0||(R.yr?(ne(R,"kos",Math.random()*.3),rt(R,R.hx,R.hz2,6.4*R.hz,v)&&(R.yr=0)):pt(R,I,v,_));A.length||(I.sal=null,I.tip==="boss"&&(I.can=1),t.olay&&t.olay("yenilgi",_),fe(_))}else if(_.dr==="zafer")_.bek-=v,_.bek<=0&&(_.h.sal=null,t.olay&&t.olay("zafer",_),Me(_));else if(_.dr==="topla"){_.st+=v;for(let I of _.U)rt(I,I.hx,I.hz2,4,v,Math.atan2(_.h.x-I.x,_.h.z-I.z))?ne(I,_.h.tip==="kay"&&I.tp!=="cav"&&I.tp!=="arc"?I.k==="sal"&&I.t<ye.sal?"sal":"haz":"dur"):ne(I,"yur");if(_.h.tip==="kay")for(let I of _.U)I.k==="haz"&&Math.random()<v*.5&&ne(I,"sal");_.st>_.top&&(t.olay&&t.olay(_.h.tip==="kay"?"topla":"destek",_),Me(_))}}function ut(_,v){if(_.olu){_.dt+=v;for(let I of _.D)I.hp>0&&F(I,9);_.dt>25&&(_.olu=0,$e(_))}let A=_.sal;if(A&&!_.olu){let I=Math.ceil(_.can*_.D.length),R=_.D.filter(P=>P.hp>0);R.length>I&&F(R[Math.random()*R.length|0],9);for(let P of R){if(P.hp<=0)continue;(!P.hd||P.hd.hp<=0)&&(P.hd=A.U.filter(K=>K.hp>0).sort((K,st)=>Math.hypot(K.x-P.x,K.z-P.z)-Math.hypot(st.x-P.x,st.z-P.z))[Math.random()*3|0]);let V=P.hd;if(!V)continue;let tt=Math.hypot(V.x-P.x,V.z-P.z);if(ft(P,Math.atan2(V.x-P.x,V.z-P.z),v,7),P.tp!=="arc"&&tt>2.1&&!V.yr){ne(P,"kos"),rt(P,V.x,V.z,4,v);continue}P.k==="sal"?(P.t>.6&&!P.vr&&(P.vr=1,yt("kilic"+(Math.random()*3|0),P.x,P.z,.4),Math.random()<.3&&F(V,.3+Math.random()*.3),P.tp==="arc"&&bt.push({x:P.x,y:P.y+1.9,z:P.z,tx:V.x,ty:V.y+1.2,tz:V.z,t:0})),P.t>ye.sal&&(ne(P,"haz"),P.next=Math.random())):P.k==="vur"&&P.t<ye.vur||(ne(P,"haz"),P.next-=v,P.next<=0&&(ne(P,"sal"),P.vr=0))}}else if(!_.olu)for(let I of _.D)I.hp>0&&ne(I,"dur",Math.random())}let It=(_,v,A)=>{_.t+=v*(_.k==="kos"?1.15*_.hz:1),_.t0+=v,_.bl=Math.max(0,_.bl-v/.2),_.fl=Math.max(0,_.fl-v*5);let I=ga(_.x,_.z);if(_.y+=(I-_.y)*Math.min(1,v*12),_.hp<=0&&(_.ob+=v,_.ob>5))return!1;if(Math.abs(_.x-Z.x)+Math.abs(_.z-Z.z)>Z.d*1.25+14)return!0;let R=Ht(_.tr,_.tp);return R&&R.ekle(_.x,_.y-(_.hp<=0&&_.ob>3.4?(_.ob-3.4)*.55:0),_.z,_.a,_.s,_.k,_.t,_.k0,_.t0,_.bl,[_.c.r,_.c.g,_.c.b],_.fl*.5),!0},Dt=[["k5","n2",2],["k1","n5",0],["k6","n4",2],["k4","n7",1],["k3","n6",1]];for(let[_,v,A]of Dt){let I=cn.find(V=>V.id===_),R=cn.find(V=>V.id===v),P=Y(A,Nc(I.on,R.on),Kf[A],0,{hiz:4.6+Math.random()});P.s=Math.random()*P.y.u*.7;for(let V of P.U){let tt=P.y.at(P.s-V.b);V.x=tt[0],V.z=tt[1]}}let Z={x:d.x,z:d.z+6,d:190,a:.5,p:.8,tx:d.x,tz:d.z+6,td:s.clientWidth<s.clientHeight?125:100,ta:.5,tp:.86,iz:null},Zt=()=>{Z.td=Je(Z.td,30,190),Z.tx=Je(Z.tx,-114,114),Z.tz=Je(Z.tz,-116,120),Z.tp=Je(Z.tp,.5,1.25)},de=0,gt=new Map,Et=0,Tt=0,Gt=0,Ot=(_,v)=>{let A=2*Math.tan(o.fov*Math.PI/360)*Z.d/s.clientHeight,I=-_*A,R=-v*A/Math.sin(Z.p),P=Math.sin(Z.a),V=Math.cos(Z.a);return[I*V+R*P,-I*P+R*V]};s.addEventListener("pointerdown",_=>{if(de){try{s.setPointerCapture(_.pointerId)}catch{}gt.set(_.pointerId,[_.clientX,_.clientY]),gt.size===1&&(Et=0),Tt=Gt=0}}),s.addEventListener("pointermove",_=>{let v=gt.get(_.pointerId);if(!v||!de)return;let A=[_.clientX,_.clientY];if(gt.size===1){let I=A[0]-v[0],R=A[1]-v[1];if(Et+=Math.abs(I)+Math.abs(R),Et<7)return;if(Z.iz=null,_.buttons===2||_.shiftKey)Z.ta-=I*.006,Z.tp+=R*.004;else{let[P,V]=Ot(I,R);Z.tx+=P,Z.tz+=V,Z.x+=P,Z.z+=V,Tt=P,Gt=V}}else{Et=99;let I=[...gt.entries()].find(([st])=>st!==_.pointerId)[1],R=Math.hypot(v[0]-I[0],v[1]-I[1]),P=Math.hypot(A[0]-I[0],A[1]-I[1]),V=Math.atan2(v[1]-I[1],v[0]-I[0]),tt=Math.atan2(A[1]-I[1],A[0]-I[0]);R>8&&P>8&&(Z.td*=R/P);let K=tt-V;if(K>3&&(K-=wn),K<-3&&(K+=wn),Z.ta+=K,!Z.iz){let[st,dt]=Ot((A[0]-v[0])/2,(A[1]-v[1])/2);Z.tx+=st,Z.tz+=dt}}gt.set(_.pointerId,A),Zt()});let pe=Ai(0,0,0),_e=(_,v,A)=>(pe.set(_,v,A).project(o),[(pe.x*.5+.5)*s.clientWidth,(-pe.y*.5+.5)*s.clientHeight,pe.z]),gn=(_,v)=>{let A=null,I=1;for(let R of cn){let P=R.tip==="boss"?4.5:1.5,V=R.tip==="koy"?12:R.tip==="boss"?7:6,tt=_e(R.x,P,R.z);if(tt[2]>1)continue;let K=_e(R.x+Math.cos(Z.a)*V,P,R.z-Math.sin(Z.a)*V),st=Math.max(26,Math.hypot(K[0]-tt[0],K[1]-tt[1])),dt=Math.hypot(_-tt[0],v-tt[1])/st;dt<I&&(I=dt,A=R)}return A},Ln=_=>{if(gt.has(_.pointerId)){if(gt.delete(_.pointerId),de&&_.type==="pointerup"&&Et<7&&!gt.size){let v=s.getBoundingClientRect(),A=gn(_.clientX-v.left,_.clientY-v.top);qn(A)}gt.size&&(Et=99)}};s.addEventListener("pointerup",Ln),s.addEventListener("pointercancel",Ln),s.addEventListener("wheel",_=>{de&&(Z.td*=Math.exp(_.deltaY*.0012),Zt())},{passive:!0});let Qe=null,qn=_=>{if(Qe=_,oe.visible=!!_,_){let v=_.tip==="koy"?17.5:_.tip==="boss"?9:8.6;oe.position.set(_.x,.25,_.z),oe.scale.set(v,1,v),oe.material.uniforms.uC.value.set(_.tip==="boss"||_.tip==="kamp"?"#ff7a5a":"#ffe08a"),Z.iz=null,Z.tx=_.x,Z.tz=_.z+1}t.sec&&t.sec(_)},xn=()=>{let _=s.clientWidth,v=s.clientHeight;!_||!v||(o.aspect=_/v,o.fov=_<v?34:28,o.updateProjectionMatrix())};new ResizeObserver(xn).observe(s),xn();let Tn=ee.night.value,Ei=()=>{let _=ee.night.value,v=new Ct("#c9dde6").lerp(new Ct("#142240"),_);a.background.copy(v),a.fog.color.copy(v),Ds.fg.value.copy(v),i.WU.fg.value.copy(v),i.WU.w0.value.set("#1f7a9c"),i.WU.w1.value.set("#5cc0c8"),l.color.set("#fff0d2").lerp(new Ct("#7fa4ff"),_),l.intensity=3.1*(1-_)+1.7*_,u.intensity=1.75*(1-_)+1.35*_,u.color.set("#d2e8ff").lerp(new Ct("#5a76c8"),_),u.groundColor.set("#a09a62").lerp(new Ct("#28305a"),_),h.intensity=.45*(1-_)+.05*_},yr=0,Ns=0,Mr=0,va=Ai(-46,88,62).normalize();function Vc(_,v,A){Math.abs(Tn-ee.night.value)>.002&&(ee.night.value+=(Tn-ee.night.value)*Math.min(1,_*2.2),Ei()),jn.uT.value=A,jn.uN.value=ee.night.value;for(let lt in $t)$t[lt].bas();for(let lt of le){let vt=Math.hypot(lt.x-Z.x,lt.z-Z.z)<Z.d*1.2+25;vt&&xe(lt),vt||lt.sal||lt.olu?et(lt,_):lt.K&&(lt.K.mesh.visible=!1)}for(let lt of ze){ut(lt,_);for(let vt of lt.D)It(vt,_)}for(let lt of[...Lt])Nt(lt,_),lt.U=lt.U.filter(vt=>It(vt,_));for(let lt in $t)$t[lt].son();let I=0;for(let lt=bt.length-1;lt>=0;lt--){let vt=bt[lt],Yt=Math.hypot(vt.tx-vt.x,vt.tz-vt.z),Qt=Math.max(.25,Yt/24);if(vt.t+=_/Qt,vt.t>=1){bt.splice(lt,1),yt("okvur",vt.tx,vt.tz,.28),vt.h&&(ct(vt.h,vt.h.tip==="boss"?.0046:.014,vt.A),_t.at(vt.tx,vt.ty,vt.tz,0,1,0,.4,.1,.25,mn.kan,.9,.5));continue}if(I>79)continue;let Kt=vt.t,Ge=Yt*.16,Bt=li(vt.y,vt.ty,Kt)+Ge*4*Kt*(1-Kt),hn=vt.ty-vt.y+Ge*4*(1-2*Kt);U.set(-Math.atan2(hn,Yt),Math.atan2(vt.tx-vt.x,vt.tz-vt.z),0,"YXZ"),zt.setMatrixAt(I++,Xt.compose(Re.set(li(vt.x,vt.tx,Kt),Bt,li(vt.z,vt.tz,Kt)),qt.setFromEuler(U),C))}if(zt.count=I,I&&(zt.instanceMatrix.needsUpdate=!0),Ns-=_,Ns<0){Ns=.055;for(let lt of q)Math.abs(lt[0]-Z.x)+Math.abs(lt[2]-Z.z)<Z.d&&(_t.at(lt[0]+it(.25),lt[1],lt[2]+it(.25),it(.3),2+Math.random(),it(.3),lt[3]*.75,.2,.6,mn.ates,.8,.85,-.5,.5),Math.random()<.16&&_t.at(lt[0],lt[1]+1.6,lt[2],.7,1.7,.2,.7,2.6,2.4,mn.duman,.3,0,-.2,.2))}for(yr+=_*(ci(Z.x,Z.z)[0]>.5?26:0);yr>1;){yr--;let lt=Z.d*.42;_t.at(Z.x+it(lt),9+Math.random()*9,Z.z+it(lt),1.2+it(.6),-3.2,.6,.22,.22,4,mn.kar,.95,0,0,0)}_t.kare(_);for(let[lt,vt,Yt,Qt]of z)Math.abs(Qt.position.x-Z.x)+Math.abs(Qt.position.z-Z.z)<Z.d*1.3&&lt.rotateOnAxis(vt,Yt*_);if((Mr-=_)<0){Mr=.25;let lt=0;for(let Qt of Lt)if(Qt.dr==="git"||Qt.dr==="don"){let Kt=Qt.U[0];Kt&&(lt=Math.max(lt,mt(Kt.x,Kt.z)*(Qt.sahip?.6:.35)))}on.dongu("d_ordu",lt);let vt=ci(Z.x,Z.z),Yt=ee.night.value;on.dongu("d_ruzgar",Je(.12+vt[0]*.4+vt[1]*.2+(Z.d-90)*.002,.05,.55)),on.dongu("d_kus",(1-vt[0])*(1-vt[1]*.7)*(1-Yt)*.3),on.dongu("d_gece",(1-vt[0])*Yt*.3)}if(Z.iz){let lt=Z.iz.U.filter(vt=>vt.hp>0);if(lt.length){let vt=lt[0],Yt=Z.iz.dr==="savas"||Z.iz.dr==="zafer"?.55:0;Z.tx=li(vt.x,Z.iz.h?.x??vt.x,Yt),Z.tz=li(vt.z,Z.iz.h?.z??vt.z,Yt)}}else gt.size||(Z.tx+=Tt,Z.tz+=Gt,Tt*=.92,Gt*=.92);Zt();let R=1-Math.exp(-_*(Z.iz?5:10));for(let lt of["x","z","d","a","p"])Z[lt]+=(Z["t"+lt]-Z[lt])*R;J=Math.max(0,J-_*2.2);let P=Math.cos(Z.p)*Z.d,V=J*J*.5,tt=Math.max(0,ga(Z.x,Z.z))*.5+1;o.position.set(Z.x+Math.sin(Z.a)*P+Math.sin(v*.05)*V,tt+Math.sin(Z.p)*Z.d+Math.cos(v*.061)*V,Z.z+Math.cos(Z.a)*P),o.lookAt(Z.x,tt,Z.z),o.updateMatrixWorld();let K=Je(Z.d*.62,26,74),st=K*2/f*4,dt=Math.round(Z.x/st)*st,Pt=Math.round(Z.z/st)*st,Ft=l.shadow.camera;Math.abs(Ft.right-K)>2&&(Ft.left=-K,Ft.right=K,Ft.top=K,Ft.bottom=-K,Ft.near=10,Ft.far=260,Ft.updateProjectionMatrix()),l.target.position.set(dt,0,Pt),l.position.set(dt,0,Pt).addScaledVector(va,130),Cn.uSD.value.copy(va).transformDirection(o.matrixWorldInverse),jn.uSD.value.copy(Cn.uSD.value),e.render(a,o),t.kare&&t.kare(_e,v,Z)}let ya=0;return{kare:Vc,C:Z,YER:cn,ORD:Lt,BS:le,scr:_e,sec:qn,gonder:We,boyut:xn,isik:Ei,sc:a,cam:o,geriCagir(_){_.dr==="git"&&(_.ser&&(_.ser.visible=!0),Me(_))},odak(_,v=70){let A=cn.find(I=>I.id===_);Z.iz=null,Z.tx=A.x,Z.tz=A.z,Z.td=v,Zt()},gece(_){Tn=_},halk(_,v=d.l){if(!(_===d.tr&&v===d.l)){d.tr=_,d.l=v,a.remove(d.G),d.G.traverse(A=>A.geometry&&A.geometry.dispose()),W(Zf(_,d.l),d);for(let A of["inf","arc","cav","eli"])Ht(_,A)}},goster(_){if(de=_,_||on.dongu("d_ordu",0),gt.clear(),Tt=Gt=0,_){ya=ee.snow.value,ee.snow.value=0,e.shadowMap.autoUpdate=!0;for(let v of["inf","arc","cav","eli"])Ht(d.tr,v);Ei(),xn(),n.alt(this)}else ee.snow.value=ya,qn(null),n.alt(null)},secili:()=>Qe}}return nd(xx);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
