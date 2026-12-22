(()=>{var Aa=1;var ca=3,Mn=0,Gs=1,it=2;var la=1,Vr=2;var ha=100;var fa=204,ua=205;var vr=0,xr=1,Qr=2,fs=3,yr=4,Sr=5,br=6,_r=7,Wr=0,da=1,ga=2;var Xr=1,Jr=2,Kr=3,Zr=4,qr=5,jr=6,$r=7;var eo=300;var pa=302;var Je=1e3,ci=1001,Tr=1002,Ir=1003;var ma=1006;var Ba=1008;var wa=1009;var to=1015;var Ca=1023;var Ea=1028;var gi=2300,us=2301,As=2302,Rr=2303,Pr=2400,Ur=2401,Lr=2402;var Ma=0;var Zn="",tt="srgb",Fr="srgb-linear",Nr="linear",cs="srgb";var ls=7680;var Da=519;var va=35044;var li=2e3,Hr=2001;function MA(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function DA(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var Po={},gs=null;function xa(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Fe(...s){s=xa(s);let e="THREE."+s.shift();if(gs)gs("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Re(...s){s=xa(s);let e="THREE."+s.shift();if(gs)gs("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function On(...s){let e=s.join(" ");e in Po||(Po[e]=!0,Fe(...s))}var vA={[vr]:vr,[Qr]:br,[yr]:yr,[fs]:Sr,[xr]:xr,[br]:Qr,[_r]:_r,[Sr]:fs},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},st=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uo=1234567,Qa=Math.PI/180,no=180/Math.PI;function Dn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(st[s&255]+st[s>>8&255]+st[s>>16&255]+st[s>>24&255]+"-"+st[e&255]+st[e>>8&255]+"-"+st[e>>16&15|64]+st[e>>24&255]+"-"+st[t&63|128]+st[t>>8&255]+"-"+st[t>>16&255]+st[t>>24&255]+st[n&255]+st[n>>8&255]+st[n>>16&255]+st[n>>24&255]).toLowerCase()}function pe(s,e,t){return Math.max(e,Math.min(t,s))}function io(s,e){return(s%e+e)%e}function xA(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function QA(s,e,t){return s!==e?(t-s)/(e-s):0}function fi(s,e,t){return(1-t)*s+t*e}function yA(s,e,t,n){return fi(s,e,1-Math.exp(-t*n))}function SA(s,e=1){return e-Math.abs(io(s,e*2)-e)}function bA(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _A(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function TA(s,e){return s+Math.floor(Math.random()*(e-s+1))}function IA(s,e){return s+Math.random()*(e-s)}function RA(s){return s*(.5-Math.random())}function PA(s){s!==void 0&&(Uo=s);let e=Uo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function UA(s){return s*Qa}function LA(s){return s*no}function FA(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function NA(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ya(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function HA(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),A=r((e+n)/2),l=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),u=r((n-e)/2),f=a((n-e)/2);switch(i){case"XYX":s.set(o*l,c*h,c*d,o*A);break;case"YZY":s.set(c*d,o*l,c*h,o*A);break;case"ZXZ":s.set(c*h,c*d,o*l,o*A);break;case"XZX":s.set(o*l,c*f,c*u,o*A);break;case"YXY":s.set(c*u,o*l,c*f,o*A);break;case"ZYZ":s.set(c*f,c*u,o*l,o*A);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function so(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sa(s,e){if(e.constructor===Float32Array)return s;let t=so(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ba(s,e){if(e.constructor===Float32Array)return s;let t=so(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var ln={DEG2RAD:Qa,RAD2DEG:no,generateUUID:Dn,clamp:pe,euclideanModulo:io,mapLinear:xA,inverseLerp:QA,lerp:fi,damp:yA,pingpong:SA,smoothstep:bA,smootherstep:_A,randInt:TA,randFloat:IA,randFloatSpread:RA,seededRandom:PA,degToRad:UA,radToDeg:LA,isPowerOfTwo:FA,ceilPowerOfTwo:NA,floorPowerOfTwo:ya,setQuaternionFromProperEuler:HA,normalize:ba,denormalize:Sa},Ao=class Ao{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pe(this.x,e.x,t.x),this.y=pe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pe(this.x,e,t),this.y=pe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ao.prototype.isVector2=!0;var V=Ao,Ne=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],A=n[i+1],l=n[i+2],h=n[i+3],d=r[a+0],u=r[a+1],f=r[a+2],g=r[a+3];if(h!==g||c!==d||A!==u||l!==f){let B=c*d+A*u+l*f+h*g;B<0&&(d=-d,u=-u,f=-f,g=-g,B=-B);let p=1-o;if(B<.9995){let C=Math.acos(B),D=Math.sin(C);p=Math.sin(p*C)/D,o=Math.sin(o*C)/D,c=c*p+d*o,A=A*p+u*o,l=l*p+f*o,h=h*p+g*o}else{c=c*p+d*o,A=A*p+u*o,l=l*p+f*o,h=h*p+g*o;let C=1/Math.sqrt(c*c+A*A+l*l+h*h);c*=C,A*=C,l*=C,h*=C}}e[t]=c,e[t+1]=A,e[t+2]=l,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],c=n[i+1],A=n[i+2],l=n[i+3],h=r[a],d=r[a+1],u=r[a+2],f=r[a+3];return e[t]=o*f+l*h+c*u-A*d,e[t+1]=c*f+l*d+A*h-o*u,e[t+2]=A*f+l*u+o*d-c*h,e[t+3]=l*f-o*h-c*d-A*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,A=o(n/2),l=o(i/2),h=o(r/2),d=c(n/2),u=c(i/2),f=c(r/2);switch(a){case"XYZ":this._x=d*l*h+A*u*f,this._y=A*u*h-d*l*f,this._z=A*l*f+d*u*h,this._w=A*l*h-d*u*f;break;case"YXZ":this._x=d*l*h+A*u*f,this._y=A*u*h-d*l*f,this._z=A*l*f-d*u*h,this._w=A*l*h+d*u*f;break;case"ZXY":this._x=d*l*h-A*u*f,this._y=A*u*h+d*l*f,this._z=A*l*f+d*u*h,this._w=A*l*h-d*u*f;break;case"ZYX":this._x=d*l*h-A*u*f,this._y=A*u*h+d*l*f,this._z=A*l*f-d*u*h,this._w=A*l*h+d*u*f;break;case"YZX":this._x=d*l*h+A*u*f,this._y=A*u*h+d*l*f,this._z=A*l*f-d*u*h,this._w=A*l*h-d*u*f;break;case"XZY":this._x=d*l*h-A*u*f,this._y=A*u*h-d*l*f,this._z=A*l*f+d*u*h,this._w=A*l*h+d*u*f;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],A=t[2],l=t[6],h=t[10],d=n+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(r-A)*u,this._z=(a-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(l-c)/u,this._x=.25*u,this._y=(i+a)/u,this._z=(r+A)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(r-A)/u,this._x=(i+a)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(a-i)/u,this._x=(r+A)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,A=t._z,l=t._w;return this._x=n*l+a*o+i*A-r*c,this._y=i*l+a*c+r*o-n*A,this._z=r*l+a*A+n*c-i*o,this._w=a*l-n*o-i*c-r*A,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let A=Math.acos(o),l=Math.sin(A);c=Math.sin(c*A)/l,t=Math.sin(t*A)/l,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},co=class co{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lo.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,A=2*(a*i-o*n),l=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+c*A+a*h-o*l,this.y=n+c*l+o*A-r*h,this.z=i+c*h+r*l-a*A,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pe(this.x,e.x,t.x),this.y=pe(this.y,e.y,t.y),this.z=pe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pe(this.x,e,t),this.y=pe(this.y,e,t),this.z=pe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nr.copy(this).projectOnVector(e),this.sub(nr)}reflect(e){return this.sub(nr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};co.prototype.isVector3=!0;var P=co,nr=new P,Lo=new Ne,lo=class lo{constructor(e,t,n,i,r,a,o,c,A){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,A)}set(e,t,n,i,r,a,o,c,A){let l=this.elements;return l[0]=e,l[1]=i,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=A,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],A=n[1],l=n[4],h=n[7],d=n[2],u=n[5],f=n[8],g=i[0],B=i[3],p=i[6],C=i[1],D=i[4],m=i[7],E=i[2],S=i[5],R=i[8];return r[0]=a*g+o*C+c*E,r[3]=a*B+o*D+c*S,r[6]=a*p+o*m+c*R,r[1]=A*g+l*C+h*E,r[4]=A*B+l*D+h*S,r[7]=A*p+l*m+h*R,r[2]=d*g+u*C+f*E,r[5]=d*B+u*D+f*S,r[8]=d*p+u*m+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8];return t*a*l-t*o*A-n*r*l+n*o*c+i*r*A-i*a*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8],h=l*a-o*A,d=o*c-l*r,u=A*r-a*c,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=h*g,e[1]=(i*A-l*n)*g,e[2]=(o*n-i*a)*g,e[3]=d*g,e[4]=(l*t-i*c)*g,e[5]=(i*r-o*t)*g,e[6]=u*g,e[7]=(n*c-A*t)*g,e[8]=(a*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let c=Math.cos(r),A=Math.sin(r);return this.set(n*c,n*A,-n*(c*a+A*o)+a+e,-i*A,i*c,-i*(-A*a+c*o)+o+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ir.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ir.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};lo.prototype.isMatrix3=!0;var Ae=lo,ir=new Ae,Fo=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),No=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function GA(){let s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===cs&&(i.r=Xt(i.r),i.g=Xt(i.g),i.b=Xt(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===cs&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?Nr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:Fo,fromXYZ:No,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:n,transfer:cs,toXYZ:Fo,fromXYZ:No,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),s}var Dt=GA();function Xt(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function kn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Sn,ps=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sn===void 0&&(Sn=ds("canvas")),Sn.width=e.width,Sn.height=e.height;let i=Sn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Sn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Xt(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xt(t[n]/255)*255):t[n]=Xt(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},OA=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OA++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(sr(i[a].image)):r.push(sr(i[a]))}else r=sr(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function sr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ps.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var kA=0,rr=new P,Jt=class s extends sn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=ci,i=ci,r=ma,a=Ba,o=Ca,c=wa,A=s.DEFAULT_ANISOTROPY,l=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kA++}),this.uuid=Dn(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=A,this.format=o,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rr).x}get height(){return this.source.getSize(rr).y}get depth(){return this.source.getSize(rr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Je:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Je:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null;Jt.DEFAULT_MAPPING=eo;Jt.DEFAULT_ANISOTROPY=1;var ho=class ho{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,c=e.elements,A=c[0],l=c[4],h=c[8],d=c[1],u=c[5],f=c[9],g=c[2],B=c[6],p=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-g)<.01&&Math.abs(f-B)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+g)<.1&&Math.abs(f+B)<.1&&Math.abs(A+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(A+1)/2,m=(u+1)/2,E=(p+1)/2,S=(l+d)/4,R=(h+g)/4,x=(f+B)/4;return D>m&&D>E?D<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(D),i=S/n,r=R/n):m>E?m<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(m),n=S/i,r=x/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=x/r),this.set(n,i,r,t),this}let C=Math.sqrt((B-f)*(B-f)+(h-g)*(h-g)+(d-l)*(d-l));return Math.abs(C)<.001&&(C=1),this.x=(B-f)/C,this.y=(h-g)/C,this.z=(d-l)/C,this.w=Math.acos((A+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pe(this.x,e.x,t.x),this.y=pe(this.y,e.y,t.y),this.z=pe(this.z,e.z,t.z),this.w=pe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pe(this.x,e,t),this.y=pe(this.y,e,t),this.z=pe(this.z,e,t),this.w=pe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ho.prototype.isVector4=!0;var Yn=ho;var Hs=class Hs{constructor(e,t,n,i,r,a,o,c,A,l,h,d,u,f,g,B){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,A,l,h,d,u,f,g,B)}set(e,t,n,i,r,a,o,c,A,l,h,d,u,f,g,B){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=A,p[6]=l,p[10]=h,p[14]=d,p[3]=u,p[7]=f,p[11]=g,p[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hs().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/bn.setFromMatrixColumn(e,0).length(),r=1/bn.setFromMatrixColumn(e,1).length(),a=1/bn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),A=Math.sin(i),l=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*l,u=a*h,f=o*l,g=o*h;t[0]=c*l,t[4]=-c*h,t[8]=A,t[1]=u+f*A,t[5]=d-g*A,t[9]=-o*c,t[2]=g-d*A,t[6]=f+u*A,t[10]=a*c}else if(e.order==="YXZ"){let d=c*l,u=c*h,f=A*l,g=A*h;t[0]=d+g*o,t[4]=f*o-u,t[8]=a*A,t[1]=a*h,t[5]=a*l,t[9]=-o,t[2]=u*o-f,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*l,u=c*h,f=A*l,g=A*h;t[0]=d-g*o,t[4]=-a*h,t[8]=f+u*o,t[1]=u+f*o,t[5]=a*l,t[9]=g-d*o,t[2]=-a*A,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*l,u=a*h,f=o*l,g=o*h;t[0]=c*l,t[4]=f*A-u,t[8]=d*A+g,t[1]=c*h,t[5]=g*A+d,t[9]=u*A-f,t[2]=-A,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,u=a*A,f=o*c,g=o*A;t[0]=c*l,t[4]=g-d*h,t[8]=f*h+u,t[1]=h,t[5]=a*l,t[9]=-o*l,t[2]=-A*l,t[6]=u*h+f,t[10]=d-g*h}else if(e.order==="XZY"){let d=a*c,u=a*A,f=o*c,g=o*A;t[0]=c*l,t[4]=-h,t[8]=A*l,t[1]=d*h+g,t[5]=a*l,t[9]=u*h-f,t[2]=f*h-u,t[6]=o*l,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(YA,e,zA)}lookAt(e,t,n){let i=this.elements;return dt.subVectors(e,t),dt.lengthSq()===0&&(dt.z=1),dt.normalize(),jt.crossVectors(n,dt),jt.lengthSq()===0&&(Math.abs(n.z)===1?dt.x+=1e-4:dt.z+=1e-4,dt.normalize(),jt.crossVectors(n,dt)),jt.normalize(),ki.crossVectors(dt,jt),i[0]=jt.x,i[4]=ki.x,i[8]=dt.x,i[1]=jt.y,i[5]=ki.y,i[9]=dt.y,i[2]=jt.z,i[6]=ki.z,i[10]=dt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],A=n[12],l=n[1],h=n[5],d=n[9],u=n[13],f=n[2],g=n[6],B=n[10],p=n[14],C=n[3],D=n[7],m=n[11],E=n[15],S=i[0],R=i[4],x=i[8],_=i[12],w=i[1],y=i[5],M=i[9],b=i[13],v=i[2],Q=i[6],T=i[10],I=i[14],L=i[3],U=i[7],F=i[11],H=i[15];return r[0]=a*S+o*w+c*v+A*L,r[4]=a*R+o*y+c*Q+A*U,r[8]=a*x+o*M+c*T+A*F,r[12]=a*_+o*b+c*I+A*H,r[1]=l*S+h*w+d*v+u*L,r[5]=l*R+h*y+d*Q+u*U,r[9]=l*x+h*M+d*T+u*F,r[13]=l*_+h*b+d*I+u*H,r[2]=f*S+g*w+B*v+p*L,r[6]=f*R+g*y+B*Q+p*U,r[10]=f*x+g*M+B*T+p*F,r[14]=f*_+g*b+B*I+p*H,r[3]=C*S+D*w+m*v+E*L,r[7]=C*R+D*y+m*Q+E*U,r[11]=C*x+D*M+m*T+E*F,r[15]=C*_+D*b+m*I+E*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],A=e[13],l=e[2],h=e[6],d=e[10],u=e[14],f=e[3],g=e[7],B=e[11],p=e[15],C=c*u-A*d,D=o*u-A*h,m=o*d-c*h,E=a*u-A*l,S=a*d-c*l,R=a*h-o*l;return t*(g*C-B*D+p*m)-n*(f*C-B*E+p*S)+i*(f*D-g*E+p*R)-r*(f*m-g*S+B*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],c=e[2],A=e[6],l=e[10];return t*(a*l-o*A)-n*(r*l-o*c)+i*(r*A-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],A=e[7],l=e[8],h=e[9],d=e[10],u=e[11],f=e[12],g=e[13],B=e[14],p=e[15],C=t*o-n*a,D=t*c-i*a,m=t*A-r*a,E=n*c-i*o,S=n*A-r*o,R=i*A-r*c,x=l*g-h*f,_=l*B-d*f,w=l*p-u*f,y=h*B-d*g,M=h*p-u*g,b=d*p-u*B,v=C*b-D*M+m*y+E*w-S*_+R*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/v;return e[0]=(o*b-c*M+A*y)*Q,e[1]=(i*M-n*b-r*y)*Q,e[2]=(g*R-B*S+p*E)*Q,e[3]=(d*S-h*R-u*E)*Q,e[4]=(c*w-a*b-A*_)*Q,e[5]=(t*b-i*w+r*_)*Q,e[6]=(B*m-f*R-p*D)*Q,e[7]=(l*R-d*m+u*D)*Q,e[8]=(a*M-o*w+A*x)*Q,e[9]=(n*w-t*M-r*x)*Q,e[10]=(f*S-g*m+p*C)*Q,e[11]=(h*m-l*S-u*C)*Q,e[12]=(o*_-a*y-c*x)*Q,e[13]=(t*y-n*_+i*x)*Q,e[14]=(g*D-f*E-B*C)*Q,e[15]=(l*E-h*D+d*C)*Q,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,A=r*a,l=r*o;return this.set(A*a+n,A*o-i*c,A*c+i*o,0,A*o+i*c,l*o+n,l*c-i*a,0,A*c-i*o,l*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,A=r+r,l=a+a,h=o+o,d=r*A,u=r*l,f=r*h,g=a*l,B=a*h,p=o*h,C=c*A,D=c*l,m=c*h,E=n.x,S=n.y,R=n.z;return i[0]=(1-(g+p))*E,i[1]=(u+m)*E,i[2]=(f-D)*E,i[3]=0,i[4]=(u-m)*S,i[5]=(1-(d+p))*S,i[6]=(B+C)*S,i[7]=0,i[8]=(f+D)*R,i[9]=(B-C)*R,i[10]=(1-(d+g))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bn.set(i[0],i[1],i[2]).length(),o=bn.set(i[4],i[5],i[6]).length(),c=bn.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bt.copy(this);let A=1/a,l=1/o,h=1/c;return bt.elements[0]*=A,bt.elements[1]*=A,bt.elements[2]*=A,bt.elements[4]*=l,bt.elements[5]*=l,bt.elements[6]*=l,bt.elements[8]*=h,bt.elements[9]*=h,bt.elements[10]*=h,t.setFromRotationMatrix(bt),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,i,r,a,o=li,c=!1){let A=this.elements,l=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,g;if(c)f=r/(a-r),g=a*r/(a-r);else if(o===li)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return A[0]=l,A[4]=0,A[8]=d,A[12]=0,A[1]=0,A[5]=h,A[9]=u,A[13]=0,A[2]=0,A[6]=0,A[10]=f,A[14]=g,A[3]=0,A[7]=0,A[11]=-1,A[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=li,c=!1){let A=this.elements,l=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,g;if(c)f=1/(a-r),g=a/(a-r);else if(o===li)f=-2/(a-r),g=-(a+r)/(a-r);else if(o===Hr)f=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return A[0]=l,A[4]=0,A[8]=0,A[12]=d,A[1]=0,A[5]=h,A[9]=0,A[13]=u,A[2]=0,A[6]=0,A[10]=f,A[14]=g,A[3]=0,A[7]=0,A[11]=0,A[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Hs.prototype.isMatrix4=!0;var me=Hs,bn=new P,bt=new me,YA=new P(0,0,0),zA=new P(1,1,1),jt=new P,ki=new P,dt=new P,Ho=new me,Go=new Ne,nt=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],A=i[5],l=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,A),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,A)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,A)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,A));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,A),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,A),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ho.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ho,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Go.setFromEuler(this),this.setFromQuaternion(Go,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nt.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},VA=0,Oo=new P,_n=new Ne,kt=new me,Yi=new P,ii=new P,WA=new P,XA=new Ne,ko=new P(1,0,0),Yo=new P(0,1,0),zo=new P(0,0,1),Vo={type:"added"},JA={type:"removed"},Tn={type:"childadded",child:null},or={type:"childremoved",child:null},Ft=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new nt,n=new Ne,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Ae}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.multiply(_n),this}rotateOnWorldAxis(e,t){return _n.setFromAxisAngle(e,t),this.quaternion.premultiply(_n),this}rotateX(e){return this.rotateOnAxis(ko,e)}rotateY(e){return this.rotateOnAxis(Yo,e)}rotateZ(e){return this.rotateOnAxis(zo,e)}translateOnAxis(e,t){return Oo.copy(e).applyQuaternion(this.quaternion),this.position.add(Oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ko,e)}translateY(e){return this.translateOnAxis(Yo,e)}translateZ(e){return this.translateOnAxis(zo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yi.copy(e):Yi.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kt.lookAt(ii,Yi,this.up):kt.lookAt(Yi,ii,this.up),this.quaternion.setFromRotationMatrix(kt),i&&(kt.extractRotation(i.matrixWorld),_n.setFromRotationMatrix(kt),this.quaternion.premultiply(_n.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Re("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vo),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):Re("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(JA),or.child=e,this.dispatchEvent(or),or.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kt.multiply(e.parent.matrixWorld)),e.applyMatrix4(kt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vo),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,WA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,XA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let A=0,l=c.length;A<l;A++){let h=c[A];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,A=this.material.length;c<A;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),A=a(e.textures),l=a(e.images),h=a(e.shapes),d=a(e.skeletons),u=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),A.length>0&&(n.textures=A),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function a(o){let c=[];for(let A in o){let l=o[A];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new P(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var He=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}};var _a={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$t={h:0,s:0,l:0},zi={h:0,s:0,l:0};function ar(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Dt.workingColorSpace){if(e=io(e,1),t=pe(t,0,1),n=pe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ar(a,r,e+1/3),this.g=ar(a,r,e),this.b=ar(a,r,e-1/3)}return Dt.colorSpaceToWorking(this,i),this}setStyle(e,t=tt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=_a[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xt(e.r),this.g=Xt(e.g),this.b=Xt(e.b),this}copyLinearToSRGB(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return Dt.workingToColorSpace(rt.copy(this),e),Math.round(pe(rt.r*255,0,255))*65536+Math.round(pe(rt.g*255,0,255))*256+Math.round(pe(rt.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(rt.copy(this),t);let n=rt.r,i=rt.g,r=rt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,A,l=(o+a)/2;if(o===a)c=0,A=0;else{let h=a-o;switch(A=l<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=A,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(rt.copy(this),t),e.r=rt.r,e.g=rt.g,e.b=rt.b,e}getStyle(e=tt){Dt.workingToColorSpace(rt.copy(this),e);let t=rt.r,n=rt.g,i=rt.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($t),this.setHSL($t.h+e,$t.s+t,$t.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($t),e.getHSL(zi);let n=fi($t.h,zi.h,t),i=fi($t.s,zi.s,t),r=fi($t.l,zi.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rt=new ie;ie.NAMES=_a;var pi=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nt,this.environmentIntensity=1,this.environmentRotation=new nt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_t=new P,Yt=new P,Ar=new P,zt=new P,In=new P,Rn=new P,Wo=new P,cr=new P,lr=new P,hr=new P,fr=new Yn,ur=new Yn,dr=new Yn,nn=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_t.subVectors(e,t),i.cross(_t);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_t.subVectors(i,t),Yt.subVectors(n,t),Ar.subVectors(e,t);let a=_t.dot(_t),o=_t.dot(Yt),c=_t.dot(Ar),A=Yt.dot(Yt),l=Yt.dot(Ar),h=a*A-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(A*c-o*l)*d,f=(a*l-o*c)*d;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,zt)===null?!1:zt.x>=0&&zt.y>=0&&zt.x+zt.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,zt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zt.x),c.addScaledVector(a,zt.y),c.addScaledVector(o,zt.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return fr.setScalar(0),ur.setScalar(0),dr.setScalar(0),fr.fromBufferAttribute(e,t),ur.fromBufferAttribute(e,n),dr.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(fr,r.x),a.addScaledVector(ur,r.y),a.addScaledVector(dr,r.z),a}static isFrontFacing(e,t,n,i){return _t.subVectors(n,t),Yt.subVectors(e,t),_t.cross(Yt).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _t.subVectors(this.c,this.b),Yt.subVectors(this.a,this.b),_t.cross(Yt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;In.subVectors(i,n),Rn.subVectors(r,n),cr.subVectors(e,n);let c=In.dot(cr),A=Rn.dot(cr);if(c<=0&&A<=0)return t.copy(n);lr.subVectors(e,i);let l=In.dot(lr),h=Rn.dot(lr);if(l>=0&&h<=l)return t.copy(i);let d=c*h-l*A;if(d<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),t.copy(n).addScaledVector(In,a);hr.subVectors(e,r);let u=In.dot(hr),f=Rn.dot(hr);if(f>=0&&u<=f)return t.copy(r);let g=u*A-c*f;if(g<=0&&A>=0&&f<=0)return o=A/(A-f),t.copy(n).addScaledVector(Rn,o);let B=l*f-u*h;if(B<=0&&h-l>=0&&u-f>=0)return Wo.subVectors(r,i),o=(h-l)/(h-l+(u-f)),t.copy(i).addScaledVector(Wo,o);let p=1/(B+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(In,a).addScaledVector(Rn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vt=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Tt):Tt.fromBufferAttribute(r,a),Tt.applyMatrix4(e.matrixWorld),this.expandByPoint(Tt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vi.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vi.copy(n.boundingBox)),Vi.applyMatrix4(e.matrixWorld),this.union(Vi)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Tt),Tt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(si),Wi.subVectors(this.max,si),Pn.subVectors(e.a,si),Un.subVectors(e.b,si),Ln.subVectors(e.c,si),en.subVectors(Un,Pn),tn.subVectors(Ln,Un),pn.subVectors(Pn,Ln);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-pn.z,pn.y,en.z,0,-en.x,tn.z,0,-tn.x,pn.z,0,-pn.x,-en.y,en.x,0,-tn.y,tn.x,0,-pn.y,pn.x,0];return!gr(t,Pn,Un,Ln,Wi)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,Pn,Un,Ln,Wi))?!1:(Xi.crossVectors(en,tn),t=[Xi.x,Xi.y,Xi.z],gr(t,Pn,Un,Ln,Wi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vt=[new P,new P,new P,new P,new P,new P,new P,new P],Tt=new P,Vi=new vt,Pn=new P,Un=new P,Ln=new P,en=new P,tn=new P,pn=new P,si=new P,Wi=new P,Xi=new P,mn=new P;function gr(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mn.fromArray(s,r);let o=i.x*Math.abs(mn.x)+i.y*Math.abs(mn.y)+i.z*Math.abs(mn.z),c=e.dot(mn),A=t.dot(mn),l=n.dot(mn);if(Math.max(-Math.max(c,A,l),Math.min(c,A,l))>o)return!1}return!0}var ke=new P,Ji=new V,KA=0,be=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=va,this.updateRanges=[],this.gpuType=to,this.version=0,this._normalizationScale=e!==void 0?so(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ji.fromBufferAttribute(this,t),Ji.applyMatrix3(e),this.setXY(t,Ji.x,Ji.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ke.fromBufferAttribute(this,t),ke.applyMatrix3(e),this.setXYZ(t,ke.x,ke.y,ke.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ke.fromBufferAttribute(this,t),ke.applyMatrix4(e),this.setXYZ(t,ke.x,ke.y,ke.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ke.fromBufferAttribute(this,t),ke.applyNormalMatrix(e),this.setXYZ(t,ke.x,ke.y,ke.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ke.fromBufferAttribute(this,t),ke.transformDirection(e),this.setXYZ(t,ke.x,ke.y,ke.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sa(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ba(e,this.array)}};var ws=class extends be{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends be{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ne=class extends be{constructor(e,t,n){super(new Float32Array(e),t,n)}},ZA=new vt,ri=new P,pr=new P,wn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ZA.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ri.subVectors(e,this.center);let t=ri.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ri,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ri.copy(e.center).add(pr)),this.expandByPoint(ri.copy(e.center).sub(pr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qA=0,Mt=new me,mr=new Ft,Fn=new P,gt=new vt,oi=new vt,Xe=new P,Ce=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qA++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(MA(e)?Cs:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mt.makeRotationFromQuaternion(e),this.applyMatrix4(Mt),this}rotateX(e){return Mt.makeRotationX(e),this.applyMatrix4(Mt),this}rotateY(e){return Mt.makeRotationY(e),this.applyMatrix4(Mt),this}rotateZ(e){return Mt.makeRotationZ(e),this.applyMatrix4(Mt),this}translate(e,t,n){return Mt.makeTranslation(e,t,n),this.applyMatrix4(Mt),this}scale(e,t,n){return Mt.makeScale(e,t,n),this.applyMatrix4(Mt),this}lookAt(e){return mr.lookAt(e),mr.updateMatrix(),this.applyMatrix4(mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fn).negate(),this.translate(Fn.x,Fn.y,Fn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];gt.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,gt.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,gt.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(gt.min),this.boundingBox.expandByPoint(gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(gt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];oi.setFromBufferAttribute(o),this.morphTargetsRelative?(Xe.addVectors(gt.min,oi.min),gt.expandByPoint(Xe),Xe.addVectors(gt.max,oi.max),gt.expandByPoint(Xe)):(gt.expandByPoint(oi.min),gt.expandByPoint(oi.max))}gt.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Xe.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xe));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let A=0,l=o.count;A<l;A++)Xe.fromBufferAttribute(o,A),c&&(Fn.fromBufferAttribute(e,A),Xe.add(Fn)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new be(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],A=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new P,c[_]=new P;let l=new P,h=new P,d=new P,u=new V,f=new V,g=new V,B=new P,p=new P;function C(_,w,y){A[_]=A[w]=A[y]=1,l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(B.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(M),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(M),o[_].add(B),o[w].add(B),o[y].add(B),c[_].add(p),c[w].add(p),c[y].add(p))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let _=0,w=D.length;_<w;++_){let y=D[_],M=y.start,b=y.count;for(let v=M,Q=M+b;v<Q;v+=3)C(e.getX(v+0),e.getX(v+1),e.getX(v+2))}let m=new P,E=new P,S=new P,R=new P;function x(_){S.fromBufferAttribute(i,_),R.copy(S);let w=o[_];m.copy(w),m.sub(S.multiplyScalar(S.dot(w))).normalize(),E.crossVectors(R,w);let M=E.dot(c[_])<0?-1:1;a.setXYZW(_,m.x,m.y,m.z,M)}for(let _=0,w=n.count;_<w;++_)A[_]&&x(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new be(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,a=new P,o=new P,c=new P,A=new P,l=new P,h=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),g=e.getX(d+1),B=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,B),l.subVectors(a,r),h.subVectors(i,r),l.cross(h),o.fromBufferAttribute(n,f),c.fromBufferAttribute(n,g),A.fromBufferAttribute(n,B),o.add(l),c.add(l),A.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(B,A.x,A.y,A.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,r),h.subVectors(i,r),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xe.fromBufferAttribute(e,t),Xe.normalize(),e.setXYZ(t,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function e(o,c){let A=o.array,l=o.itemSize,h=o.normalized,d=new A.constructor(c.length*l),u=0,f=0;for(let g=0,B=c.length;g<B;g++){o.isInterleavedBufferAttribute?u=c[g]*o.data.stride+o.offset:u=c[g]*l;for(let p=0;p<l;p++)d[f++]=A[u++]}return new be(d,l,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],A=e(c,n);t.setAttribute(o,A)}let r=this.morphAttributes;for(let o in r){let c=[],A=r[o];for(let l=0,h=A.length;l<h;l++){let d=A[l],u=e(d,n);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let A=a[o];t.addGroup(A.start,A.count,A.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let A in c)c[A]!==void 0&&(e[A]=c[A]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let A=n[c];e.data.attributes[c]=A.toJSON(e.data)}let i={},r=!1;for(let c in this.morphAttributes){let A=this.morphAttributes[c],l=[];for(let h=0,d=A.length;h<d;h++){let u=A[h];l.push(u.toJSON(e.data))}l.length>0&&(i[c]=l,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let A in i){let l=i[A];this.setAttribute(A,l.clone(t))}let r=e.morphAttributes;for(let A in r){let l=[],h=r[A];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(t));this.morphAttributes[A]=l}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let A=0,l=a.length;A<l;A++){let h=a[A];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Br=new P,jA=new P,$A=new Ae,Es=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Br.subVectors(n,t).cross(jA.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Br),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$A.getNormalMatrix(e),i=this.coplanarPoint(Br).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ec=0,mi=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ec++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=la,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fa,this.blendDst=ua,this.blendEquation=ha,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Da,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Es().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new V().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wt=new P,wr=new P,Ki=new P,Zi=new P,Ms=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wt.copy(this.origin).addScaledVector(this.direction,t),Wt.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){wr.copy(e).add(t).multiplyScalar(.5),Ki.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(wr);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ki),o=Zi.dot(this.direction),c=-Zi.dot(Ki),A=Zi.lengthSq(),l=Math.abs(1-a*a),h,d,u,f;if(l>0)if(h=a*c-o,d=a*o-c,f=r*l,h>=0)if(d>=-f)if(d<=f){let g=1/l;h*=g,d*=g,u=h*(h+a*d+2*o)+d*(a*h+d+2*c)+A}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+A;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+A;else d<=-f?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A):d<=f?(h=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+A):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),u=-h*h+d*(d+2*c)+A);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*c)+A;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(wr).addScaledVector(Ki,d),u}intersectSphere(e,t){if(e.radius<0)return null;Wt.subVectors(e.center,this.origin);let n=Wt.dot(this.direction),i=Wt.dot(Wt)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c,A=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return A>=0?(n=(e.min.x-d.x)*A,i=(e.max.x-d.x)*A):(n=(e.max.x-d.x)*A,i=(e.min.x-d.x)*A),l>=0?(r=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wt)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,c=o.x,A=o.y,l=o.z,h=e.x-a.x,d=e.y-a.y,u=e.z-a.z,f=t.x-a.x,g=t.y-a.y,B=t.z-a.z,p=n.x-a.x,C=n.y-a.y,D=n.z-a.z,m=Math.abs(c),E=Math.abs(A),S=Math.abs(l),R,x,_,w,y,M,b,v,Q,T,I,L;if(m>=E&&m>=S?(_=c,M=h,Q=f,L=p,c>=0?(R=A,x=l,w=d,y=u,b=g,v=B,T=C,I=D):(R=l,x=A,w=u,y=d,b=B,v=g,T=D,I=C)):E>=S?(_=A,M=d,Q=g,L=C,A>=0?(R=l,x=c,w=u,y=h,b=B,v=f,T=D,I=p):(R=c,x=l,w=h,y=u,b=f,v=B,T=p,I=D)):(_=l,M=u,Q=B,L=D,l>=0?(R=c,x=A,w=h,y=d,b=f,v=g,T=p,I=C):(R=A,x=c,w=d,y=h,b=g,v=f,T=C,I=p)),_===0)return null;let U=R/_,F=x/_,H=1/_,k=w-U*M,X=y-F*M,se=b-U*Q,G=v-F*Q,O=T-U*L,he=I-F*L,ae=O*G-he*se,Qe=k*he-X*O,we=se*X-G*k;if(i){if(ae<0||Qe<0||we<0)return null}else if((ae<0||Qe<0||we<0)&&(ae>0||Qe>0||we>0))return null;let ye=ae+Qe+we;if(ye===0)return null;let K=H*(ae*M+Qe*Q+we*L);return(ye>0?K<0:K>0)?null:this.at(K/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nt,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xo=new me,Bn=new Ms,qi=new wn,Jo=new P,ji=new P,$i=new P,es=new P,Cr=new P,ts=new P,Ko=new P,ns=new P,re=class extends Ft{constructor(e=new Ce,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){ts.set(0,0,0);for(let c=0,A=r.length;c<A;c++){let l=o[c],h=r[c];l!==0&&(Cr.fromBufferAttribute(h,e),a?ts.addScaledVector(Cr,l):ts.addScaledVector(Cr.sub(t),l))}t.add(ts)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qi.copy(n.boundingSphere),qi.applyMatrix4(r),Bn.copy(e.ray).recast(e.near),!(qi.containsPoint(Bn.origin)===!1&&(Bn.intersectSphere(qi,Jo)===null||Bn.origin.distanceToSquared(Jo)>(e.far-e.near)**2))&&(Xo.copy(r).invert(),Bn.copy(e.ray).applyMatrix4(Xo),!(n.boundingBox!==null&&Bn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bn)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,A=r.attributes.uv,l=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let B=d[f],p=a[B.materialIndex],C=Math.max(B.start,u.start),D=Math.min(o.count,Math.min(B.start+B.count,u.start+u.count));for(let m=C,E=D;m<E;m+=3){let S=o.getX(m),R=o.getX(m+1),x=o.getX(m+2);i=is(this,p,e,n,A,l,h,S,R,x),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=B.materialIndex,t.push(i))}}else{let f=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let B=f,p=g;B<p;B+=3){let C=o.getX(B),D=o.getX(B+1),m=o.getX(B+2);i=is(this,a,e,n,A,l,h,C,D,m),i&&(i.faceIndex=Math.floor(B/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let f=0,g=d.length;f<g;f++){let B=d[f],p=a[B.materialIndex],C=Math.max(B.start,u.start),D=Math.min(c.count,Math.min(B.start+B.count,u.start+u.count));for(let m=C,E=D;m<E;m+=3){let S=m,R=m+1,x=m+2;i=is(this,p,e,n,A,l,h,S,R,x),i&&(i.faceIndex=Math.floor(m/3),i.face.materialIndex=B.materialIndex,t.push(i))}}else{let f=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let B=f,p=g;B<p;B+=3){let C=B,D=B+1,m=B+2;i=is(this,a,e,n,A,l,h,C,D,m),i&&(i.faceIndex=Math.floor(B/3),t.push(i))}}}};function tc(s,e,t,n,i,r,a,o){let c;if(e.side===Gs?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===Mn,o),c===null)return null;ns.copy(o),ns.applyMatrix4(s.matrixWorld);let A=t.ray.origin.distanceTo(ns);return A<t.near||A>t.far?null:{distance:A,point:ns.clone(),object:s}}function is(s,e,t,n,i,r,a,o,c,A){s.getVertexPosition(o,ji),s.getVertexPosition(c,$i),s.getVertexPosition(A,es);let l=tc(s,e,t,n,ji,$i,es,Ko);if(l){let h=new P;nn.getBarycoord(Ko,ji,$i,es,h),i&&(l.uv=nn.getInterpolatedAttribute(i,o,c,A,h,new V)),r&&(l.uv1=nn.getInterpolatedAttribute(r,o,c,A,h,new V)),a&&(l.normal=nn.getInterpolatedAttribute(a,o,c,A,h,new P),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a:o,b:c,c:A,normal:new P,materialIndex:0};nn.getNormal(ji,$i,es,d.normal),l.face=d,l.barycoord=h}return l}var Ds=class extends Jt{constructor(e=null,t=1,n=1,i,r,a,o,c,A=Ir,l=Ir,h,d){super(null,a,o,c,A,l,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class extends be{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nn=new me,Zo=new me,ss=[],qo=new vt,nc=new me,ai=new re,Ai=new wn,It=class extends re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,nc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nn),qo.copy(e.boundingBox).applyMatrix4(Nn),this.boundingBox.union(qo)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nn),Ai.copy(e.boundingSphere).applyMatrix4(Nn),this.boundingSphere.union(Ai)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ai.geometry=this.geometry,ai.material=this.material,ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ai.copy(this.boundingSphere),Ai.applyMatrix4(n),e.ray.intersectsSphere(Ai)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nn),Zo.multiplyMatrices(n,Nn),ai.matrixWorld=Zo,ai.raycast(e,ss);for(let a=0,o=ss.length;a<o;a++){let c=ss[a];c.instanceId=r,c.object=this,t.push(c)}ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(i*this.count),i,this.count,Ea,to));let r=this.morphTexture.source.data.data,a=0;for(let A=0;A<n.length;A++)a+=n[A];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Bi=class extends Jt{constructor(e,t,n,i,r,a,o,c,A){super(e,t,n,i,r,a,o,c,A),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ee=class s extends Ce{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],A=[],l=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,i,a,2),f("x","z","y",1,-1,e,n,-t,i,a,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ne(A,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2));function f(g,B,p,C,D,m,E,S,R,x,_){let w=m/R,y=E/x,M=m/2,b=E/2,v=S/2,Q=R+1,T=x+1,I=0,L=0,U=new P;for(let F=0;F<T;F++){let H=F*y-b;for(let k=0;k<Q;k++){let X=k*w-M;U[g]=X*C,U[B]=H*D,U[p]=v,A.push(U.x,U.y,U.z),U[g]=0,U[B]=0,U[p]=S>0?1:-1,l.push(U.x,U.y,U.z),h.push(k/R),h.push(1-F/x),I+=1}}for(let F=0;F<x;F++)for(let H=0;H<R;H++){let k=d+H+Q*F,X=d+H+Q*(F+1),se=d+(H+1)+Q*(F+1),G=d+(H+1)+Q*F;c.push(k,X,G),c.push(X,se,G),L+=6}o.addGroup(u,L,_),u+=L,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wn=class s extends Ce{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],A=[],l=t/2,h=Math.PI/2*e,d=t,u=2*h+d,f=n*2+r,g=i+1,B=new P,p=new P;for(let C=0;C<=f;C++){let D=0,m=0,E=0,S=0;if(C<=n){let _=C/n,w=_*Math.PI/2;m=-l-e*Math.cos(w),E=e*Math.sin(w),S=-e*Math.cos(w),D=_*h}else if(C<=n+r){let _=(C-n)/r;m=-l+_*t,E=e,S=0,D=h+_*d}else{let _=(C-n-r)/n,w=_*Math.PI/2;m=l+e*Math.sin(w),E=e*Math.cos(w),S=e*Math.sin(w),D=h+d+_*h}let R=Math.max(0,Math.min(1,D/u)),x=0;C===0?x=.5/i:C===f&&(x=-.5/i);for(let _=0;_<=i;_++){let w=_/i,y=w*Math.PI*2,M=Math.sin(y),b=Math.cos(y);p.x=-E*b,p.y=m,p.z=E*M,o.push(p.x,p.y,p.z),B.set(-E*b,S,E*M),B.normalize(),c.push(B.x,B.y,B.z),A.push(w+x,R)}if(C>0){let _=(C-1)*g;for(let w=0;w<i;w++){let y=_+w,M=_+w+1,b=C*g+w,v=C*g+w+1;a.push(y,M,b),a.push(M,v,b)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Kt=class s extends Ce{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],c=[],A=new P,l=new V;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;A.x=e*Math.cos(u),A.y=e*Math.sin(u),a.push(A.x,A.y,A.z),o.push(0,0,1),l.x=(a[d]/e+1)/2,l.y=(a[d+1]/e+1)/2,c.push(l.x,l.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pe=class s extends Ce{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let A=this;i=Math.floor(i),r=Math.floor(r);let l=[],h=[],d=[],u=[],f=0,g=[],B=n/2,p=0;C(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(l),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function C(){let m=new P,E=new P,S=0,R=(t-e)/n;for(let x=0;x<=r;x++){let _=[],w=x/r,y=w*(t-e)+e;for(let M=0;M<=i;M++){let b=M/i,v=b*c+o,Q=Math.sin(v),T=Math.cos(v);E.x=y*Q,E.y=-w*n+B,E.z=y*T,h.push(E.x,E.y,E.z),m.set(Q,R,T).normalize(),d.push(m.x,m.y,m.z),u.push(b,1-w),_.push(f++)}g.push(_)}for(let x=0;x<i;x++)for(let _=0;_<r;_++){let w=g[_][x],y=g[_+1][x],M=g[_+1][x+1],b=g[_][x+1];(e>0||_!==0)&&(l.push(w,y,b),S+=3),(t>0||_!==r-1)&&(l.push(y,M,b),S+=3)}A.addGroup(p,S,0),p+=S}function D(m){let E=f,S=new V,R=new P,x=0,_=m===!0?e:t,w=m===!0?1:-1;for(let M=1;M<=i;M++)h.push(0,B*w,0),d.push(0,w,0),u.push(.5,.5),f++;let y=f;for(let M=0;M<=i;M++){let v=M/i*c+o,Q=Math.cos(v),T=Math.sin(v);R.x=_*T,R.y=B*w,R.z=_*Q,h.push(R.x,R.y,R.z),d.push(0,w,0),S.x=Q*.5+.5,S.y=T*.5*w+.5,u.push(S.x,S.y),f++}for(let M=0;M<i;M++){let b=E+M,v=y+M;m===!0?l.push(v,v+1,b):l.push(v+1,v,b),x+=3}A.addGroup(p,x,m===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,A;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),A=n[i]-a,A<0)o=i+1;else if(A>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let l=n[i],d=n[i+1]-l,u=(a-l)/d;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=t||(a.isVector2?new V:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],a=[],o=new P,c=new me;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let A=Number.MAX_VALUE,l=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=A&&(A=l,n.set(1,0,0)),h<=A&&(A=h,n.set(0,1,0)),d<=A&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(pe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,f))}a[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(pe(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(i[f],u*f)),a[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xn=class extends pt{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new V){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),A=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let l=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,u=A-this.aY;c=d*l-u*h+this.aX,A=d*h+u*l+this.aY}return n.set(c,A)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vs=class extends Xn{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ro(){let s=0,e=0,t=0,n=0;function i(r,a,o,c){s=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,A){i(a,o,A*(o-r),A*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,A,l,h){let d=(a-r)/A-(o-r)/(A+l)+(o-a)/l,u=(o-a)/l-(c-a)/(l+h)+(c-o)/h;d*=l,u*=l,i(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var jo=new P,$o=new P,Er=new ro,Mr=new ro,Dr=new ro,Nt=class extends pt{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let A,l;this.closed||o>0?A=i[(o-1)%r]:($o.subVectors(i[0],i[1]).add(i[0]),A=$o);let h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?l=i[(o+2)%r]:(jo.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(A.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),B=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),f<1e-4&&(f=g),B<1e-4&&(B=g),Er.initNonuniformCatmullRom(A.x,h.x,d.x,l.x,f,g,B),Mr.initNonuniformCatmullRom(A.y,h.y,d.y,l.y,f,g,B),Dr.initNonuniformCatmullRom(A.z,h.z,d.z,l.z,f,g,B)}else this.curveType==="catmullrom"&&(Er.initCatmullRom(A.x,h.x,d.x,l.x,this.tension),Mr.initCatmullRom(A.y,h.y,d.y,l.y,this.tension),Dr.initCatmullRom(A.z,h.z,d.z,l.z,this.tension));return n.set(Er.calc(c),Mr.calc(c),Dr.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ea(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,c=s*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*s+t}function ic(s,e){let t=1-s;return t*t*e}function sc(s,e){return 2*(1-s)*s*e}function rc(s,e){return s*s*e}function ui(s,e,t,n){return ic(s,e)+sc(s,t)+rc(s,n)}function oc(s,e){let t=1-s;return t*t*t*e}function ac(s,e){let t=1-s;return 3*t*t*s*e}function Ac(s,e){return 3*(1-s)*s*s*e}function cc(s,e){return s*s*s*e}function di(s,e,t,n,i){return oc(s,e)+ac(s,t)+Ac(s,n)+cc(s,i)}var wi=class extends pt{constructor(e=new V,t=new V,n=new V,i=new V){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new V){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(di(e,i.x,r.x,a.x,o.x),di(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xs=class extends pt{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(di(e,i.x,r.x,a.x,o.x),di(e,i.y,r.y,a.y,o.y),di(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ci=class extends pt{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends pt{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ei=class extends pt{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ui(e,i.x,r.x,a.x),ui(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mi=class extends pt{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ui(e,i.x,r.x,a.x),ui(e,i.y,r.y,a.y),ui(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Di=class extends pt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new V){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],A=i[a],l=i[a>i.length-2?i.length-1:a+1],h=i[a>i.length-3?i.length-1:a+2];return n.set(ea(o,c.x,A.x,l.x,h.x),ea(o,c.y,A.y,l.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new V().fromArray(i))}return this}},ys=Object.freeze({__proto__:null,ArcCurve:vs,CatmullRomCurve3:Nt,CubicBezierCurve:wi,CubicBezierCurve3:xs,EllipseCurve:Xn,LineCurve:Ci,LineCurve3:Qs,QuadraticBezierCurve:Ei,QuadraticBezierCurve3:Mi,SplineCurve:Di}),Ss=class extends pt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ys[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),A=c===0?0:1-a/c;return o.getPointAt(A,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let A=0;A<c.length;A++){let l=c[A];n&&n.equals(l)||(t.push(l),n=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ys[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},vi=class extends Ss{constructor(e){super(),this.type="Path",this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ci(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ei(this.currentPoint.clone(),new V(e,t),new V(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new wi(this.currentPoint.clone(),new V(e,t),new V(n,i),new V(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Di(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,c){let A=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+A,t+l,n,i,r,a,o,c),this}absellipse(e,t,n,i,r,a,o,c){let A=new Xn(e,t,n,i,r,a,o,c);if(this.curves.length>0){let h=A.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(A);let l=A.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ke=class extends vi{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new vi().fromJSON(i))}return this}};function lc(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Ta(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,A;if(n&&(r=gc(s,e,r,t)),s.length>80*t){o=s[0],c=s[1];let l=o,h=c;for(let d=t;d<i;d+=t){let u=s[d],f=s[d+1];u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f)}A=Math.max(l-o,h-c),A=A!==0?32767/A:0}return xi(r,a,t,o,c,A,0),a}function Ta(s,e,t,n,i){let r;if(i===Qc(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=ta(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ta(a/n|0,s[a],s[a+1],r);return r&&Jn(r,r.next)&&(yi(r),r=r.next),r}function Cn(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Jn(t,t.next)||Le(t.prev,t,t.next)===0)){if(yi(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xi(s,e,t,n,i,r,a){if(!s)return;!a&&r&&Cc(s,n,i,r);let o=s;for(;s.prev!==s.next;){let c=s.prev,A=s.next;if(r?fc(s,n,i,r):hc(s)){e.push(c.i,s.i,A.i),yi(s),s=A.next,o=A.next;continue}if(s=A,s===o){a?a===1?(s=uc(Cn(s),e),xi(s,e,t,n,i,r,2)):a===2&&dc(s,e,t,n,i,r):xi(Cn(s),e,t,n,i,r,1);break}}}function hc(s){let e=s.prev,t=s,n=s.next;if(Le(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,c=t.y,A=n.y,l=Math.min(i,r,a),h=Math.min(o,c,A),d=Math.max(i,r,a),u=Math.max(o,c,A),f=n.next;for(;f!==e;){if(f.x>=l&&f.x<=d&&f.y>=h&&f.y<=u&&hi(i,o,r,c,a,A,f.x,f.y)&&Le(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function fc(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Le(i,r,a)>=0)return!1;let o=i.x,c=r.x,A=a.x,l=i.y,h=r.y,d=a.y,u=Math.min(o,c,A),f=Math.min(l,h,d),g=Math.max(o,c,A),B=Math.max(l,h,d),p=Gr(u,f,e,t,n),C=Gr(g,B,e,t,n),D=s.prevZ,m=s.nextZ;for(;D&&D.z>=p&&m&&m.z<=C;){if(D.x>=u&&D.x<=g&&D.y>=f&&D.y<=B&&D!==i&&D!==a&&hi(o,l,c,h,A,d,D.x,D.y)&&Le(D.prev,D,D.next)>=0||(D=D.prevZ,m.x>=u&&m.x<=g&&m.y>=f&&m.y<=B&&m!==i&&m!==a&&hi(o,l,c,h,A,d,m.x,m.y)&&Le(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;D&&D.z>=p;){if(D.x>=u&&D.x<=g&&D.y>=f&&D.y<=B&&D!==i&&D!==a&&hi(o,l,c,h,A,d,D.x,D.y)&&Le(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;m&&m.z<=C;){if(m.x>=u&&m.x<=g&&m.y>=f&&m.y<=B&&m!==i&&m!==a&&hi(o,l,c,h,A,d,m.x,m.y)&&Le(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function uc(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Jn(n,i)&&Ra(n,t,t.next,i)&&Qi(n,i)&&Qi(i,n)&&(e.push(n.i,t.i,i.i),yi(t),yi(t.next),t=s=i),t=t.next}while(t!==s);return Cn(t)}function dc(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Dc(a,o)){let c=Pa(a,o);a=Cn(a,a.next),c=Cn(c,c.next),xi(a,e,t,n,i,r,0),xi(c,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function gc(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:s.length,A=Ta(s,o,c,n,!1);A===A.next&&(A.steiner=!0),i.push(Mc(A))}i.sort(pc);for(let r=0;r<i.length;r++)t=mc(i[r],t);return t}function pc(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function mc(s,e){let t=Bc(s,e);if(!t)return e;let n=Pa(t,s);return Cn(n,n.next),Cn(t,t.next)}function Bc(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Jn(s,t))return t;do{if(Jn(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,A=a.y,l=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ia(i<A?n:r,i,c,A,i<A?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Qi(t,s)&&(h<l||h===l&&(t.x>a.x||t.x===a.x&&wc(a,t)))&&(a=t,l=h)}t=t.next}while(t!==o);return a}function wc(s,e){return Le(s.prev,s,e.prev)<0&&Le(e.next,s,s.next)<0}function Cc(s,e,t,n){let i=s;do i.z===0&&(i.z=Gr(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ec(i)}function Ec(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let A=0;A<t&&(o++,a=a.nextZ,!!a);A++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Gr(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Mc(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Ia(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function hi(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&Ia(s,e,t,n,i,r,a,o)}function Dc(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!vc(s,e)&&(Qi(s,e)&&Qi(e,s)&&xc(s,e)&&(Le(s.prev,s,e.prev)||Le(s,e.prev,e))||Jn(s,e)&&Le(s.prev,s,s.next)>0&&Le(e.prev,e,e.next)>0)}function Le(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Jn(s,e){return s.x===e.x&&s.y===e.y}function Ra(s,e,t,n){let i=os(Le(s,e,t)),r=os(Le(s,e,n)),a=os(Le(t,n,s)),o=os(Le(t,n,e));return!!(i!==r&&a!==o||i===0&&rs(s,t,e)||r===0&&rs(s,n,e)||a===0&&rs(t,s,n)||o===0&&rs(t,e,n))}function rs(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function os(s){return s>0?1:s<0?-1:0}function vc(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ra(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Qi(s,e){return Le(s.prev,s,s.next)<0?Le(s,e,s.next)>=0&&Le(s,s.prev,e)>=0:Le(s,e,s.prev)<0||Le(s,s.next,e)<0}function xc(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Pa(s,e){let t=Or(s.i,s.x,s.y),n=Or(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ta(s,e,t,n){let i=Or(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function yi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Or(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qc(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var kr=class{static triangulate(e,t,n=2){return lc(e,t,n)}},Lt=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];na(e),ia(n,e);let a=e.length;t.forEach(na);for(let c=0;c<t.length;c++)i.push(a),a+=t[c].length,ia(n,t[c]);let o=kr.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function na(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ia(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var mt=class s extends Ce{constructor(e=new Ke([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,c=e.length;o<c;o++){let A=e[o];a(A)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let c=[],A=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,B=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:yc,D,m=!1,E,S,R,x;if(p){D=p.getSpacedPoints(l),m=!0,d=!1;let Y=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(l,Y),S=new P,R=new P,x=new P}d||(B=0,u=0,f=0,g=0);let _=o.extractPoints(A),w=_.shape,y=_.holes;if(!Lt.isClockWise(w)){w=w.reverse();for(let Y=0,Z=y.length;Y<Z;Y++){let z=y[Y];Lt.isClockWise(z)&&(y[Y]=z.reverse())}}function b(Y){let z=10000000000000001e-36,q=Y[0];for(let j=1;j<=Y.length;j++){let Be=j%Y.length,de=Y[Be],Se=de.x-q.x,Ue=de.y-q.y,ze=Se*Se+Ue*Ue,ft=Math.max(Math.abs(de.x),Math.abs(de.y),Math.abs(q.x),Math.abs(q.y)),gn=z*ft*ft;if(ze<=gn){Y.splice(Be,1),j--;continue}q=de}}b(w),y.forEach(b);let v=y.length,Q=w;for(let Y=0;Y<v;Y++){let Z=y[Y];w=w.concat(Z)}function T(Y,Z,z){return Z||Re("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Z,z)}let I=w.length;function L(Y,Z,z){let q,j,Be,de=Y.x-Z.x,Se=Y.y-Z.y,Ue=z.x-Y.x,ze=z.y-Y.y,ft=de*de+Se*Se,gn=de*ze-Se*Ue;if(Math.abs(gn)>Number.EPSILON){let ut=Math.sqrt(ft),bo=Math.sqrt(Ue*Ue+ze*ze),_o=Z.x-Se/ut,To=Z.y+de/ut,CA=z.x-ze/bo,EA=z.y+Ue/bo,Io=((CA-_o)*ze-(EA-To)*Ue)/(de*ze-Se*Ue);q=_o+de*Io-Y.x,j=To+Se*Io-Y.y;let Ro=q*q+j*j;if(Ro<=2)return new V(q,j);Be=Math.sqrt(Ro/2)}else{let ut=!1;de>Number.EPSILON?Ue>Number.EPSILON&&(ut=!0):de<-Number.EPSILON?Ue<-Number.EPSILON&&(ut=!0):Math.sign(Se)===Math.sign(ze)&&(ut=!0),ut?(q=-Se,j=de,Be=Math.sqrt(ft)):(q=de,j=Se,Be=Math.sqrt(ft/2))}return new V(q/Be,j/Be)}let U=[];for(let Y=0,Z=Q.length,z=Z-1,q=Y+1;Y<Z;Y++,z++,q++)z===Z&&(z=0),q===Z&&(q=0),U[Y]=L(Q[Y],Q[z],Q[q]);let F=[],H,k=U.concat();for(let Y=0,Z=v;Y<Z;Y++){let z=y[Y];H=[];for(let q=0,j=z.length,Be=j-1,de=q+1;q<j;q++,Be++,de++)Be===j&&(Be=0),de===j&&(de=0),H[q]=L(z[q],z[Be],z[de]);F.push(H),k=k.concat(H)}let X;if(B===0)X=Lt.triangulateShape(Q,y);else{let Y=[],Z=[];for(let z=0;z<B;z++){let q=z/B,j=u*Math.cos(q*Math.PI/2),Be=f*Math.sin(q*Math.PI/2)+g;for(let de=0,Se=Q.length;de<Se;de++){let Ue=T(Q[de],U[de],Be);Qe(Ue.x,Ue.y,-j),q===0&&Y.push(Ue)}for(let de=0,Se=v;de<Se;de++){let Ue=y[de];H=F[de];let ze=[];for(let ft=0,gn=Ue.length;ft<gn;ft++){let ut=T(Ue[ft],H[ft],Be);Qe(ut.x,ut.y,-j),q===0&&ze.push(ut)}q===0&&Z.push(ze)}}X=Lt.triangulateShape(Y,Z)}let se=X.length,G=f+g;for(let Y=0;Y<I;Y++){let Z=d?T(w[Y],k[Y],G):w[Y];m?(R.copy(E.normals[0]).multiplyScalar(Z.x),S.copy(E.binormals[0]).multiplyScalar(Z.y),x.copy(D[0]).add(R).add(S),Qe(x.x,x.y,x.z)):Qe(Z.x,Z.y,0)}for(let Y=1;Y<=l;Y++)for(let Z=0;Z<I;Z++){let z=d?T(w[Z],k[Z],G):w[Z];m?(R.copy(E.normals[Y]).multiplyScalar(z.x),S.copy(E.binormals[Y]).multiplyScalar(z.y),x.copy(D[Y]).add(R).add(S),Qe(x.x,x.y,x.z)):Qe(z.x,z.y,h/l*Y)}for(let Y=B-1;Y>=0;Y--){let Z=Y/B,z=u*Math.cos(Z*Math.PI/2),q=f*Math.sin(Z*Math.PI/2)+g;for(let j=0,Be=Q.length;j<Be;j++){let de=T(Q[j],U[j],q);Qe(de.x,de.y,h+z)}for(let j=0,Be=y.length;j<Be;j++){let de=y[j];H=F[j];for(let Se=0,Ue=de.length;Se<Ue;Se++){let ze=T(de[Se],H[Se],q);m?Qe(ze.x,ze.y+D[l-1].y,D[l-1].x+z):Qe(ze.x,ze.y,h+z)}}}O(),he();function O(){let Y=i.length/3;if(d){let Z=0,z=I*Z;for(let q=0;q<se;q++){let j=X[q];we(j[2]+z,j[1]+z,j[0]+z)}Z=l+B*2,z=I*Z;for(let q=0;q<se;q++){let j=X[q];we(j[0]+z,j[1]+z,j[2]+z)}}else{for(let Z=0;Z<se;Z++){let z=X[Z];we(z[2],z[1],z[0])}for(let Z=0;Z<se;Z++){let z=X[Z];we(z[0]+I*l,z[1]+I*l,z[2]+I*l)}}n.addGroup(Y,i.length/3-Y,0)}function he(){let Y=i.length/3,Z=0;ae(Q,Z),Z+=Q.length;for(let z=0,q=y.length;z<q;z++){let j=y[z];ae(j,Z),Z+=j.length}n.addGroup(Y,i.length/3-Y,1)}function ae(Y,Z){let z=Y.length;for(;--z>=0;){let q=z,j=z-1;j<0&&(j=Y.length-1);for(let Be=0,de=l+B*2;Be<de;Be++){let Se=I*Be,Ue=I*(Be+1),ze=Z+q+Se,ft=Z+j+Se,gn=Z+j+Ue,ut=Z+q+Ue;ye(ze,ft,gn,ut)}}}function Qe(Y,Z,z){c.push(Y),c.push(Z),c.push(z)}function we(Y,Z,z){K(Y),K(Z),K(z);let q=i.length/3,j=C.generateTopUV(n,i,q-3,q-2,q-1);ve(j[0]),ve(j[1]),ve(j[2])}function ye(Y,Z,z,q){K(Y),K(Z),K(q),K(Z),K(z),K(q);let j=i.length/3,Be=C.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);ve(Be[0]),ve(Be[1]),ve(Be[3]),ve(Be[1]),ve(Be[2]),ve(Be[3])}function K(Y){i.push(c[Y*3+0]),i.push(c[Y*3+1]),i.push(c[Y*3+2])}function ve(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sc(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ys[i.type]().fromJSON(i)),new s(n,e.options)}},yc={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],A=e[i*3],l=e[i*3+1];return[new V(r,a),new V(o,c),new V(A,l)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],A=e[n*3],l=e[n*3+1],h=e[n*3+2],d=e[i*3],u=e[i*3+1],f=e[i*3+2],g=e[r*3],B=e[r*3+1],p=e[r*3+2];return Math.abs(o-l)<Math.abs(a-A)?[new V(a,1-c),new V(A,1-h),new V(d,1-f),new V(g,1-p)]:[new V(o,1-c),new V(l,1-h),new V(u,1-f),new V(B,1-p)]}};function Sc(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var En=class s extends Ce{constructor(e=[new V(0,-.5),new V(.5,0),new V(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=pe(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],A=[],l=1/t,h=new P,d=new V,u=new P,f=new P,g=new P,B=0,p=0;for(let C=0;C<=e.length-1;C++)switch(C){case 0:B=e[C+1].x-e[C].x,p=e[C+1].y-e[C].y,u.x=p*1,u.y=-B,u.z=p*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:g.normalize(),c.push(g.x,g.y,g.z);break;default:B=e[C+1].x-e[C].x,p=e[C+1].y-e[C].y,u.x=p*1,u.y=-B,u.z=p*0,f.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(f)}for(let C=0;C<=t;C++){let D=n+C*l*i,m=Math.sin(D),E=Math.cos(D);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*m,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),d.x=C/t,d.y=S/(e.length-1),o.push(d.x,d.y);let R=c[3*S+0]*m,x=c[3*S+1],_=c[3*S+0]*E;A.push(R,x,_)}}for(let C=0;C<t;C++)for(let D=0;D<e.length-1;D++){let m=D+C*e.length,E=m,S=m+e.length,R=m+e.length+1,x=m+1;r.push(E,S,x),r.push(R,x,S)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(A,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var xe=class s extends Ce{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),A=o+1,l=c+1,h=e/o,d=t/c,u=[],f=[],g=[],B=[];for(let p=0;p<l;p++){let C=p*d-a;for(let D=0;D<A;D++){let m=D*h-r;f.push(m,-C,0),g.push(0,0,1),B.push(D/o),B.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){let D=C+A*p,m=C+A*(p+1),E=C+1+A*(p+1),S=C+1+A*p;u.push(D,m,S),u.push(m,E,S)}this.setIndex(u),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(B,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Si=class s extends Ce{constructor(e=new Ke([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)A(e);else for(let l=0;l<e.length;l++)A(e[l]),this.addGroup(o,c,l),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ne(i,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function A(l){let h=i.length/3,d=l.extractPoints(t),u=d.shape,f=d.holes;Lt.isClockWise(u)===!1&&(u=u.reverse());for(let B=0,p=f.length;B<p;B++){let C=f[B];Lt.isClockWise(C)===!0&&(f[B]=C.reverse())}let g=Lt.triangulateShape(u,f);for(let B=0,p=f.length;B<p;B++){let C=f[B];u=u.concat(C)}for(let B=0,p=u.length;B<p;B++){let C=u[B];i.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let B=0,p=g.length;B<p;B++){let C=g[B],D=C[0]+h,m=C[1]+h,E=C[2]+h;n.push(D,m,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return bc(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function bc(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var at=class s extends Ce{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),A=0,l=[],h=new P,d=new P,u=[],f=[],g=[],B=[];for(let p=0;p<=n;p++){let C=[],D=p/n,m=a+D*o,E=e*Math.cos(m),S=Math.sqrt(e*e-E*E),R=0;p===0&&a===0?R=.5/t:p===n&&c===Math.PI&&(R=-.5/t);for(let x=0;x<=t;x++){let _=x/t,w=i+_*r;h.x=-S*Math.cos(w),h.y=E,h.z=S*Math.sin(w),f.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),B.push(_+R,1-D),C.push(A++)}l.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){let D=l[p][C+1],m=l[p][C],E=l[p+1][C],S=l[p+1][C+1];(p!==0||a>0)&&u.push(D,m,S),(p!==n-1||c<Math.PI)&&u.push(m,E,S)}this.setIndex(u),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(g,3)),this.setAttribute("uv",new ne(B,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class s extends Ce{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let c=[],A=[],l=[],h=[],d=new P,u=new P,f=new P;for(let g=0;g<=n;g++){let B=a+g/n*o;for(let p=0;p<=i;p++){let C=p/i*r;u.x=(e+t*Math.cos(B))*Math.cos(C),u.y=(e+t*Math.cos(B))*Math.sin(C),u.z=t*Math.sin(B),A.push(u.x,u.y,u.z),d.x=e*Math.cos(C),d.y=e*Math.sin(C),f.subVectors(u,d).normalize(),l.push(f.x,f.y,f.z),h.push(p/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let B=1;B<=i;B++){let p=(i+1)*g+B-1,C=(i+1)*(g-1)+B-1,D=(i+1)*(g-1)+B,m=(i+1)*g+B;c.push(p,C,m),c.push(C,D,m)}this.setIndex(c),this.setAttribute("position",new ne(A,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var on=class s extends Ce{constructor(e=new Mi(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,A=new V,l=new P,h=[],d=[],u=[],f=[];g(),this.setIndex(f),this.setAttribute("position",new ne(h,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function g(){for(let D=0;D<t;D++)B(D);B(r===!1?t:0),C(),p()}function B(D){l=e.getPointAt(D/t,l);let m=a.normals[D],E=a.binormals[D];for(let S=0;S<=i;S++){let R=S/i*Math.PI*2,x=Math.sin(R),_=-Math.cos(R);c.x=_*m.x+x*E.x,c.y=_*m.y+x*E.y,c.z=_*m.z+x*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=l.x+n*c.x,o.y=l.y+n*c.y,o.z=l.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let D=1;D<=t;D++)for(let m=1;m<=i;m++){let E=(i+1)*(D-1)+(m-1),S=(i+1)*D+(m-1),R=(i+1)*D+m,x=(i+1)*(D-1)+m;f.push(E,S,x),f.push(S,R,x)}}function C(){for(let D=0;D<=t;D++)for(let m=0;m<=i;m++)A.x=D/t,A.y=m/i,u.push(A.x,A.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ys[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ua(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(sa(i))i.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(sa(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function At(s){let e={};for(let t=0;t<s.length;t++){let n=Ua(s[t]);for(let i in n)e[i]=n[i]}return e}function sa(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var ge=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ht=class extends ge{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new V(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Hn(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function as(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var an=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bs=class extends an{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pr,endingEnd:Pr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ur:r=e,o=2*t-n;break;case Lr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ur:a=e,c=2*n-t;break;case Lr:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}let A=(n-t)*.5,l=this.valueSize;this._weightPrev=A/(t-o),this._weightNext=A/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,A=c-o,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),g=f*f,B=g*f,p=-d*B+2*d*g-d*f,C=(1+d)*B+(-1.5-2*d)*g+(-.5+d)*f+1,D=(-1-u)*B+(1.5+u)*g+.5*f,m=u*B-u*g;for(let E=0;E!==o;++E)r[E]=p*a[l+E]+C*a[A+E]+D*a[c+E]+m*a[h+E];return r}},_s=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,A=c-o,l=(n-t)/(i-t),h=1-l;for(let d=0;d!==o;++d)r[d]=a[A+d]*h+a[c+d]*l;return r}},Ts=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Is=class extends an{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,A=c-o,l=this.inTangents,h=this.outTangents;if(!l||!h){let f=(n-t)/(i-t),g=1-f;for(let B=0;B!==o;++B)r[B]=a[A+B]*g+a[c+B]*f;return r}let d=o*2,u=e-1;for(let f=0;f!==o;++f){let g=a[A+f],B=a[c+f],p=u*d+f*2,C=h[p],D=h[p+1],m=e*d+f*2,E=l[m],S=l[m+1],R=Tc(n,t,C,E,i);r[f]=La(R,g,D,S,B)}return r}};function La(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function _c(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Tc(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=La(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let c=_c(r,e,t,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Bt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hn(t,this.TimeBufferType),this.values=Hn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hn(e.times,Array),values:Hn(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),as(e.settings)&&(n.settings={inTangents:Hn(e.settings.inTangents,Array),outTangents:Hn(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _s(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Is(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gi:t=this.InterpolantFactoryMethodDiscrete;break;case us:t=this.InterpolantFactoryMethodLinear;break;case As:t=this.InterpolantFactoryMethodSmooth;break;case Rr:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gi;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return As;case this.InterpolantFactoryMethodBezier:return Rr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;as(this.settings)&&(ra(this.settings.inTangents,e),ra(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;as(this.settings)&&(oa(this.settings.inTangents,e),oa(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Re("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Re("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Re("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Re("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&DA(i))for(let o=0,c=i.length;o!==c;++o){let A=i[o];if(isNaN(A)){Re("KeyframeTrack: Value is not a valid number.",this,o,A),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===As,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,A=e[o],l=e[o+1];if(A!==l&&(o!==1||A!==e[0]))if(i)c=!0;else{let h=o*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let g=t[h+f];if(g!==t[d+f]||g!==t[u+f]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,A=0;A!==n;++A)t[c+A]=t[o+A];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,as(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ra(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function oa(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Bt.prototype.ValueTypeName="";Bt.prototype.TimeBufferType=Float32Array;Bt.prototype.ValueBufferType=Float32Array;Bt.prototype.DefaultInterpolation=us;var An=class extends Bt{constructor(e,t,n){super(e,t,n)}};An.prototype.ValueTypeName="bool";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=gi;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}};Rs.prototype.ValueTypeName="color";var Ps=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}};Ps.prototype.ValueTypeName="number";var Us=class extends an{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t),A=e*o;for(let l=A+o;A!==l;A+=4)Ne.slerpFlat(r,0,a,A-o,a,A,c);return r}},bi=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Us(this.times,this.values,this.getValueSize(),e)}};bi.prototype.ValueTypeName="quaternion";bi.prototype.InterpolantFactoryMethodSmooth=void 0;var cn=class extends Bt{constructor(e,t,n){super(e,t,n)}};cn.prototype.ValueTypeName="string";cn.prototype.ValueBufferType=Array;cn.prototype.DefaultInterpolation=gi;cn.prototype.InterpolantFactoryMethodLinear=void 0;cn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Bt{constructor(e,t,n,i){super(e,t,n,i)}};Ls.prototype.ValueTypeName="vector";var hs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(aa(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!aa(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function aa(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Fs=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,c,A=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&i.onStart!==void 0&&i.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return A.push(l,h),this},this.removeHandler=function(l){let h=A.indexOf(l);return h!==-1&&A.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=A.length;h<d;h+=2){let u=A[h],f=A[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fa=new Fs,Kn=class{constructor(e){this.manager=e!==void 0?e:Fa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gn=new WeakMap,Ns=class extends Kn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=hs.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Gn.get(a);h===void 0&&(h=[],Gn.set(a,h)),h.push({onLoad:t,onError:i})}return a}let o=ds("img");function c(){l(),t&&t(this);let h=Gn.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Gn.delete(this),r.manager.itemEnd(e)}function A(h){l(),i&&i(h),hs.remove(`image:${e}`);let d=Gn.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onError&&f.onError(h)}Gn.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",A,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",A,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),hs.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _i=class extends Kn{constructor(e){super(e)}load(e,t,n,i){let r=new Jt,a=new Ns(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}};var oo="\\[\\]\\.:\\/",Ic=new RegExp("["+oo+"]","g"),ao="[^"+oo+"]",Rc="[^"+oo.replace("\\.","")+"]",Pc=/((?:WC+[\/:])*)/.source.replace("WC",ao),Uc=/(WCOD+)?/.source.replace("WCOD",Rc),Lc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ao),Fc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ao),Nc=new RegExp("^"+Pc+Uc+Lc+Fc+"$"),Hc=["material","materials","bones","map"],Yr=class{constructor(e,t,n){let i=n||Te.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Te=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ic,"")}static parseTrackName(e){let t=Nc.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let A=t.objectIndex;switch(n){case"materials":if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===A){A=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(A!==void 0){if(e[A]===void 0){Re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[A]}}let a=e[i];if(a===void 0){let A=t.nodeName;Re("PropertyBinding: Trying to update property for track: "+A+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Yr;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cu=new Float32Array(1);var fo=class fo{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};fo.prototype.isMatrix2=!0;var zr=fo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Vc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wc=`#ifdef USE_ALPHAHASH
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
#endif`,Xc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qc=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$c=`#ifdef USE_BATCHING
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
#endif`,el=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,il=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sl=`#ifdef USE_IRIDESCENCE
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
#endif`,rl=`#ifdef USE_BUMPMAP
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
#endif`,ol=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Al=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ll=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fl=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ul=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dl=`#define PI 3.141592653589793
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
} // validated`,gl=`vec3 transformedNormal = objectNormal;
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
#endif`,pl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ml=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bl=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cl="gl_FragColor = linearToOutputTexel( gl_FragColor );",El=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ml=`#ifdef USE_ENVMAP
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
#endif`,Dl=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vl=`#ifdef USE_ENVMAP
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
#endif`,xl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ql=`#ifdef USE_ENVMAP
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
#endif`,yl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_l=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tl=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Il=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ul=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Ll=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Fl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ol=`PhysicalMaterial material;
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
#endif`,kl=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yl=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,zl=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Vl=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wl=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Xl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ql=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jl=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$l=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eh=`#if defined( USE_POINTS_UV )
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
#endif`,th=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ih=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sh=`#if defined( USE_MORPHCOLORS )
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
#endif`,rh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oh=`#ifdef USE_MORPHTARGETS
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
#endif`,ah=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ah=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ch=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uh=`#ifdef USE_NORMALMAP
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
#endif`,dh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gh=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ph=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ch=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bh=`float getShadowMask() {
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
}`,_h=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Th=`#ifdef USE_SKINNING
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
#endif`,Ih=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rh=`#ifdef USE_SKINNING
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
#endif`,Ph=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nh=`#ifdef USE_TRANSMISSION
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
#endif`,Hh=`#ifdef USE_TRANSMISSION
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
#endif`,Gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vh=`uniform sampler2D t2D;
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
}`,Wh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xh=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zh=`#include <common>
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
}`,qh=`#if DEPTH_PACKING == 3200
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
}`,jh=`#define DISTANCE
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
}`,$h=`#define DISTANCE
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`uniform float scale;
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#include <common>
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
}`,of=`uniform vec3 diffuse;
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
}`,af=`#define LAMBERT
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
}`,Af=`#define LAMBERT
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
}`,cf=`#define MATCAP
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
}`,lf=`#define MATCAP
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
}`,hf=`#define NORMAL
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
}`,ff=`#define NORMAL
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
}`,uf=`#define PHONG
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
}`,df=`#define PHONG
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
}`,gf=`#define STANDARD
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
}`,pf=`#define STANDARD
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
}`,mf=`#define TOON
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
}`,Bf=`#define TOON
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
}`,wf=`uniform float size;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Ef=`#include <common>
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
}`,Mf=`uniform vec3 color;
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
}`,Df=`uniform float rotation;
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
}`,vf=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Vc,alphahash_pars_fragment:Wc,alphamap_fragment:Xc,alphamap_pars_fragment:Jc,alphatest_fragment:Kc,alphatest_pars_fragment:Zc,aomap_fragment:qc,aomap_pars_fragment:jc,batching_pars_vertex:$c,batching_vertex:el,begin_vertex:tl,beginnormal_vertex:nl,bsdfs:il,iridescence_fragment:sl,bumpmap_pars_fragment:rl,clipping_planes_fragment:ol,clipping_planes_pars_fragment:al,clipping_planes_pars_vertex:Al,clipping_planes_vertex:cl,color_fragment:ll,color_pars_fragment:hl,color_pars_vertex:fl,color_vertex:ul,common:dl,defaultnormal_vertex:gl,displacementmap_pars_vertex:pl,displacementmap_vertex:ml,emissivemap_fragment:Bl,emissivemap_pars_fragment:wl,colorspace_fragment:Cl,colorspace_pars_fragment:El,envmap_fragment:Ml,envmap_common_pars_fragment:Dl,envmap_pars_fragment:vl,envmap_pars_vertex:xl,envmap_physical_pars_fragment:Ll,envmap_vertex:Ql,fog_vertex:yl,fog_pars_vertex:Sl,fog_fragment:bl,fog_pars_fragment:_l,gradientmap_pars_fragment:Tl,lightmap_pars_fragment:Il,lights_lambert_fragment:Rl,lights_lambert_pars_fragment:Pl,lights_pars_begin:Ul,lights_toon_fragment:Fl,lights_toon_pars_fragment:Nl,lights_phong_fragment:Hl,lights_phong_pars_fragment:Gl,lights_physical_fragment:Ol,lights_physical_pars_fragment:kl,lights_fragment_begin:Yl,lights_fragment_maps:zl,lights_fragment_end:Vl,lightprobes_pars_fragment:Wl,logdepthbuf_fragment:Xl,logdepthbuf_pars_fragment:Jl,logdepthbuf_pars_vertex:Kl,logdepthbuf_vertex:Zl,map_fragment:ql,map_pars_fragment:jl,map_particle_fragment:$l,map_particle_pars_fragment:eh,metalnessmap_fragment:th,metalnessmap_pars_fragment:nh,morphinstance_vertex:ih,morphcolor_vertex:sh,morphnormal_vertex:rh,morphtarget_pars_vertex:oh,morphtarget_vertex:ah,normal_fragment_begin:Ah,normal_fragment_maps:ch,normal_pars_fragment:lh,normal_pars_vertex:hh,normal_vertex:fh,normalmap_pars_fragment:uh,clearcoat_normal_fragment_begin:dh,clearcoat_normal_fragment_maps:gh,clearcoat_pars_fragment:ph,iridescence_pars_fragment:mh,opaque_fragment:Bh,packing:wh,premultiplied_alpha_fragment:Ch,project_vertex:Eh,dithering_fragment:Mh,dithering_pars_fragment:Dh,roughnessmap_fragment:vh,roughnessmap_pars_fragment:xh,shadowmap_pars_fragment:Qh,shadowmap_pars_vertex:yh,shadowmap_vertex:Sh,shadowmask_pars_fragment:bh,skinbase_vertex:_h,skinning_pars_vertex:Th,skinning_vertex:Ih,skinnormal_vertex:Rh,specularmap_fragment:Ph,specularmap_pars_fragment:Uh,tonemapping_fragment:Lh,tonemapping_pars_fragment:Fh,transmission_fragment:Nh,transmission_pars_fragment:Hh,uv_pars_fragment:Gh,uv_pars_vertex:Oh,uv_vertex:kh,worldpos_vertex:Yh,background_vert:zh,background_frag:Vh,backgroundCube_vert:Wh,backgroundCube_frag:Xh,cube_vert:Jh,cube_frag:Kh,depth_vert:Zh,depth_frag:qh,distance_vert:jh,distance_frag:$h,equirect_vert:ef,equirect_frag:tf,linedashed_vert:nf,linedashed_frag:sf,meshbasic_vert:rf,meshbasic_frag:of,meshlambert_vert:af,meshlambert_frag:Af,meshmatcap_vert:cf,meshmatcap_frag:lf,meshnormal_vert:hf,meshnormal_frag:ff,meshphong_vert:uf,meshphong_frag:df,meshphysical_vert:gf,meshphysical_frag:pf,meshtoon_vert:mf,meshtoon_frag:Bf,points_vert:wf,points_frag:Cf,shadow_vert:Ef,shadow_frag:Mf,sprite_vert:Df,sprite_frag:vf},J={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Na={basic:{uniforms:At([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:At([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:At([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:At([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:At([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new ie(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:At([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:At([J.points,J.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:At([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:At([J.common,J.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:At([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:At([J.sprite,J.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:At([J.common,J.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:At([J.lights,J.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Na.physical={uniforms:At([Na.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var xf=new Ae;xf.set(-1,0,0,0,1,0,0,0,1);var km={[Xr]:"LINEAR_TONE_MAPPING",[Jr]:"REINHARD_TONE_MAPPING",[Kr]:"CINEON_TONE_MAPPING",[Zr]:"ACES_FILMIC_TONE_MAPPING",[jr]:"AGX_TONE_MAPPING",[$r]:"NEUTRAL_TONE_MAPPING",[qr]:"CUSTOM_TONE_MAPPING"};var Ym=new Float32Array(16),zm=new Float32Array(9),Vm=new Float32Array(4);var Wm={[Xr]:"Linear",[Jr]:"Reinhard",[Kr]:"Cineon",[Zr]:"ACESFilmic",[jr]:"AgX",[$r]:"Neutral",[qr]:"Custom"};var Xm={[Aa]:"SHADOWMAP_TYPE_PCF",[ca]:"SHADOWMAP_TYPE_VSM"};var Jm={[pa]:"ENVMAP_MODE_REFRACTION"};var Km={[Wr]:"ENVMAP_BLENDING_MULTIPLY",[da]:"ENVMAP_BLENDING_MIX",[ga]:"ENVMAP_BLENDING_ADD"};var Qf=new Ae;Qf.set(-1,0,0,0,1,0,0,0,1);var Zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Qt(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Ce;c.morphTargetsRelative=o;let A=0;for(let l=0;l<s.length;++l){let h=s[l],d=0,u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[f].length!==s[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(A,f,l),A+=f}}if(t){let l=0,h=[];for(let d=0;d<s.length;++d){let u=s[d].index;for(let f=0;f<u.count;++f)h.push(u.getX(f)+l);l+=s[d].attributes.position.count}c.setIndex(h)}for(let l in r){let h=Ha(r[l]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,h)}for(let l in a){let h=a[l][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<h;++d){let u=[];for(let g=0;g<a[l].length;++g)u.push(a[l][g][d]);let f=Ha(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(f)}}}return c}function Ha(s){let e,t,n,i=-1,r=0;for(let A=0;A<s.length;++A){let l=s[A];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}let a=new e(r),o=new be(a,t,n),c=0;for(let A=0;A<s.length;++A){let l=s[A];if(l.isInterleavedBufferAttribute){let h=c/t;for(let d=0,u=l.count;d<u;d++)for(let f=0;f<t;f++){let g=l.getComponent(d,f);o.setComponent(d+h,f,g)}}else a.set(l.array,c);c+=l.count*t}return i!==void 0&&(o.gpuType=i),o}function Ga(s,e=Math.PI/3){let t=s.index?s.toNonIndexed():s,n=t.attributes.position,i=n.count,r;if(n.isBufferAttribute===!0&&n.itemSize===3&&n.normalized===!1)r=n.array;else{r=new Float64Array(i*3);for(let m=0;m<i;m++)r[3*m+0]=n.getX(m),r[3*m+1]=n.getY(m),r[3*m+2]=n.getZ(m)}let a=Math.cos(e),o=(1+1e-10)*100,c=i/3,A=new Float64Array(c*3);for(let m=0;m<c;m++){let E=9*m,S=r[E+0],R=r[E+1],x=r[E+2],_=r[E+3],w=r[E+4],y=r[E+5],M=r[E+6],b=r[E+7],v=r[E+8],Q=M-_,T=b-w,I=v-y,L=S-_,U=R-w,F=x-y,H=T*F-I*U,k=I*L-Q*F,X=Q*U-T*L,se=1/(Math.sqrt(H*H+k*k+X*X)||1);A[3*m+0]=H*se,A[3*m+1]=k*se,A[3*m+2]=X*se}let l=new Int32Array(i),h=new Float64Array(i*3),d=1;for(;d<i*2;)d<<=1;let u=d-1,f=new Int32Array(d),g=0;for(let m=0;m<i;m++){let E=3*m,S=Math.trunc(r[E+0]*o),R=Math.trunc(r[E+1]*o),x=Math.trunc(r[E+2]*o),_=(Math.imul(S,73856093)^Math.imul(R,19349663)^Math.imul(x,83492791))&u;for(;;){let w=f[_];if(w===0){let M=3*g;h[M+0]=S,h[M+1]=R,h[M+2]=x,f[_]=g+1,l[m]=g++;break}let y=3*(w-1);if(h[y+0]===S&&h[y+1]===R&&h[y+2]===x){l[m]=w-1;break}_=_+1&u}}let B=new Int32Array(g+1);for(let m=0;m<i;m++)B[l[m]+1]++;for(let m=0;m<g;m++)B[m+1]+=B[m];let p=new Int32Array(i),C=B.slice(0,g);for(let m=0;m<c;m++){let E=3*m;p[C[l[E+0]]++]=m,p[C[l[E+1]]++]=m,p[C[l[E+2]]++]=m}let D=new Float32Array(i*3);for(let m=0;m<c;m++){let E=3*m,S=A[E+0],R=A[E+1],x=A[E+2];for(let _=0;_<3;_++){let w=E+_,y=l[w],M=0,b=0,v=0;for(let T=B[y],I=B[y+1];T<I;T++){let L=3*p[T],U=A[L+0],F=A[L+1],H=A[L+2];S*U+R*F+x*H>a&&(M+=U,b+=F,v+=H)}let Q=1/(Math.sqrt(M*M+b*b+v*v)||1);D[3*w+0]=M*Q,D[3*w+1]=b*Q,D[3*w+2]=v*Q}}return t.setAttribute("normal",new be(D,3,!1)),t}var qn=-4,uo=0,fn=1.067,Oa=0,Me=3.5,Ge=1.3,Ze={x0:-4.8,x1:4.8,z0:-2.4,z1:2.4},ct={z0:-17,z1:-5,centre:-11},hn=-19.6,Os={z0:-42,z1:-21,y:-3.6},Ti=5,Ie={foot:4,top:90,grade:.14},Ii=.15,ka=s=>Oe(s)+2.6+1.6*(s-4)/116,eB=new P(.19,.113,-.975).normalize(),tB=new ie(1,.74,.5);var Ya=new P(1600,qn,-3100);function Oe(s){let e=s-Ie.foot;if(e<=0)return 0;let t=8;return e<t?Ie.grade*e*e/(2*t):Ie.grade*(e-t/2)}function Ri(s,e){if(e<hn-1.2)return Os.y;let t=Oe(e),n=Math.abs(s);return e>Ze.z1+.4&&n>Me&&n<Me+Ge&&(t+=.15),e<ct.z0&&e>hn&&(t+=.15),t}var go={slope:{x:-.2,z:16.5,yaw:.03,pitch:-.075,hfov:78},crossing:{x:2.2,z:4.2,yaw:.35,pitch:.02},sea:{x:-1.5,z:-18.6,yaw:Math.PI-.15,pitch:.05},r134:{x:8,z:-16,yaw:.9,pitch:0},top:{x:.5,z:60,yaw:0,pitch:-.08}};var yf=new _i,po=new Map;function Sf(s,e){let t=s+(e?":s":":l");if(po.has(t))return po.get(t);let n=yf.load(s);return n.wrapS=n.wrapT=Je,n.anisotropy=8,n.colorSpace=e?tt:Zn,po.set(t,n),n}function qe(s,e={}){let t=e.tile??2,n=["diff"].map(r=>{let a=Sf(`assets/tex/${s}_${r}.jpg`,r==="diff").clone();return a.needsUpdate=!0,a.repeat.set(1/t,1/t),a}),i=new ge({map:n[0],color:e.color??16777215,roughness:e.roughness??1,metalness:e.metalness??0,normalScale:new V(e.normal??1,e.normal??1),aoMapIntensity:.8});return i.userData.weather=e.weather??{},i.name=e.name??s,i}function oe(s,e={}){let t=new ge({color:s,roughness:e.rough??.55,metalness:e.metal??0,emissive:e.emissive??0,emissiveIntensity:e.emissiveIntensity??1,side:e.side??Mn});return t.userData.weather=e.weather,t.name=e.name??"paint",t}var za=s=>(s.userData.wire=!0,s),ce={galvanised:()=>oe(11120047,{rough:.42,metal:.85,weather:{salt:.6,rust:.25,grime:.3},name:"galvanised"}),rail:()=>oe(9209216,{rough:.25,metal:1,weather:{rust:.35,grime:.2},name:"rail"}),railSide:()=>qe("rusty_metal_04",{tile:1.5,color:10123878,weather:{grime:.4},name:"railSide"}),rustySteel:()=>qe("rusty_metal_04",{tile:1.2,weather:{grime:.3},name:"rustySteel"}),concrete:()=>qe("concrete_wall_008",{tile:2.5,weather:{streaks:.7,moss:.4,grime:.4,salt:.2},name:"concrete"}),concreteMoss:()=>qe("concrete_moss",{tile:2,weather:{streaks:.4,grime:.3},name:"concreteMoss"}),kerb:()=>qe("concrete_floor_worn_001",{tile:1.5,color:14210252,weather:{grime:.5,moss:.2},name:"kerb"}),stoneWall:()=>qe("stone_wall",{tile:2.2,weather:{moss:.7,streaks:.5,grime:.4},name:"stoneWall"}),rock:()=>qe("rock_wall_02",{tile:3,weather:{moss:.3},name:"rock"}),asphalt:()=>qe("asphalt_02",{tile:3,color:12104880,weather:{wear:.6,grime:.3},name:"asphalt"}),ballast:()=>qe("gravel_stones",{tile:1.6,color:11577502,normal:1.4,weather:{grime:.3,rust:.15},name:"ballast"}),paintedMetal:(s,e=.45)=>oe(s,{rough:e,metal:0,weather:{salt:.45,rust:.18,grime:.25},name:"paintedMetal"}),plastic:(s,e=.5)=>oe(s,{rough:e,weather:{salt:.2,grime:.2},name:"plastic"}),rubber:()=>oe(1710618,{rough:.9,name:"rubber"}),wood:()=>oe(7166019,{rough:.85,weather:{grime:.4,moss:.2},name:"wood"}),glass:()=>new Ht({color:2240568,roughness:.04,metalness:0,transmission:0,transparent:!0,opacity:.55,envMapIntensity:1.2}),mirror:()=>oe(15265007,{rough:.03,metal:1,name:"mirror"}),lamp:(s,e=30)=>{let t=new ge({color:1118481,emissive:s,emissiveIntensity:e,roughness:.2});return t.name="lamp",t},cable:()=>za(oe(1447446,{rough:.6,name:"cable"})),copper:()=>za(oe(7297594,{rough:.35,metal:1,weather:{salt:.3},name:"copper"})),foliage:(s=4151850)=>{let e=oe(s,{rough:.8,side:it,name:"foliage"});return e.userData.foliage=!0,e}};function je(s,e="box"){let t=s.attributes.position;s.computeVertexNormals();let n=s.attributes.normal,i=new Float32Array(t.count*2);for(let r=0;r<t.count;r++){let a=t.getX(r),o=t.getY(r),c=t.getZ(r),A=e;if(A==="box"){let l=Math.abs(n.getX(r)),h=Math.abs(n.getY(r)),d=Math.abs(n.getZ(r));A=h>=l&&h>=d?"xz":l>=d?"zy":"xy"}A==="xz"?(i[r*2]=a,i[r*2+1]=c):A==="xy"?(i[r*2]=a,i[r*2+1]=o):(i[r*2]=c,i[r*2+1]=o)}return s.setAttribute("uv",new be(i,2)),s}function De(s,e,t,n=!0){let i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"),s,e);let r=new Bi(i);return r.colorSpace=n?tt:Zn,r.anisotropy=8,r}function bf(){return De(512,512,(s,e,t)=>{s.fillStyle="#f2f0ea",s.fillRect(0,0,e,t);let n=t/(2/.455);for(let i=0,r=0;i<t;i+=n,r++){s.fillStyle="rgba(0,0,0,0.16)",s.fillRect(0,i,e,2),s.fillStyle="rgba(255,255,255,0.25)",s.fillRect(0,i+2,e,1);let a=r%2*e*.37;for(let o=a;o<e+a;o+=e*.91)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(o%e,i,2,n)}for(let i=0;i<2200;i++)s.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,255,255"},${Math.random()*.05})`,s.fillRect(Math.random()*e,Math.random()*t,1+Math.random()*3,1+Math.random()*3)})}function _f(){return De(512,512,(s,e,t)=>{s.fillStyle="#d8d8d8",s.fillRect(0,0,e,t);let n=t/10;for(let i=0,r=0;i<t;i+=n,r++){s.fillStyle="rgba(0,0,0,0.45)",s.fillRect(0,i,e,3);let a=r%2*e/12;for(let o=a;o<e;o+=e/6)s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(o,i,2,n);for(let o=0;o<e;o+=e/6){let c=.85+Math.random()*.3;s.fillStyle=`rgba(${c>1?255:0},${c>1?255:0},${c>1?255:0},${Math.abs(c-1)*.35})`,s.fillRect(o+a+2,i+3,e/6-4,n-3)}}})}var Va=[15130834,14208178,13224129,9204316,10200233,15524294,6974572,12168085,13881544],Wa=[3027252,4864817,3884883,6643029,3815992],Xa=[14274493,12568521,14735044,10129280,13154464];function Tf(){let s=77,e=()=>((s=s*16807%2147483647)-1)/2147483646;return De(512,512,(t,n,i)=>{t.fillStyle="#6e665b",t.fillRect(0,0,n,i);let r=i/(2/.3),a=n/(2/.6);for(let o=0,c=0;o<i;o+=r,c++){let A=c%2*a/2;for(let l=-a;l<n+a;l+=a){let h=196+e()*34,d=e()*14;t.fillStyle=`rgb(${h+d|0},${h+d*.4|0},${h-22|0})`,t.fillRect(l+A+2,o+2,a-4,r-4);for(let u=0;u<30;u++)t.fillStyle=`rgba(${e()<.5?"90,80,64":"255,250,235"},${e()*.18})`,t.fillRect(l+A+2+e()*(a-8),o+2+e()*(r-8),2+e()*6,1+e()*3)}}})}function If(s,e){let o=Tf();o.wrapS=o.wrapT=Je,o.repeat.set(.5,.5);let c=new ge({map:o,roughness:.8});c.name="stoneTile",c.userData.weather={streaks:.7,grime:.45,salt:.3};let A=new ge({color:9407364,roughness:.7});A.name="buildingTrim",A.userData.weather={streaks:.6,grime:.4};let l=new ge({color:1910315,roughness:.05,metalness:.65});l.name="houseGlass";let h=new ge({color:13224904,roughness:.3,metalness:.85});h.name="terraceRail",h.userData.weather={salt:.4,grime:.2};let d=new ge({color:10466488,roughness:.05,metalness:.5,transparent:!0,opacity:.28});d.name="glassFence";let u=(E,S,R,x,_)=>{S.translate(R,x,_);let w=new re(je(S,"box"),E);w.castShadow=E!==d,w.receiveShadow=!0,s.add(w)},f=(-13.6+-7.6)/2,g=(5.6+12.6)/2,B=-7.6- -13.6,p=12.6-5.6;u(c,new ee(B,6.4,p),f,e+6.4/2,g),u(A,new ee(B+.2,.25,p+.2),f,e+6.4+.12,g),u(A,new ee(B+.04,.18,p+.04),f,e+3.2,g);for(let E of[1.1,4.3]){for(let S of[-1.6,1.4])u(l,new ee(1.8,1.3,.05),f+S,e+E+.55,5.6-.01),u(h,new ee(1.9,.06,.1),f+S,e+E-.13,5.6-.04);u(l,new ee(.05,1.2,.9),-7.6+.01,e+E+.6,g+1.6),u(h,new ee(.1,.06,1),-7.6+.04,e+E-.03,g+1.6)}let C=e+6.4+.25,D=1.05,m=(E,S,R,x)=>{let _=Math.hypot(R-E,x-S),w=Math.max(1,Math.round(_/1.2));for(let M=0;M<=w;M++)u(h,new ee(.05,D,.05),E+(R-E)*M/w,C+D/2,S+(x-S)*M/w);let y=Math.abs(R-E)>Math.abs(x-S);u(d,new ee(y?_:.015,D-.12,y?.015:_),(E+R)/2,C+D/2-.02,(S+x)/2),u(h,new ee(y?_+.05:.07,.05,y?.07:_+.05),(E+R)/2,C+D,(S+x)/2)};m(-13.6+.1,5.6+.1,-7.6-.1,5.6+.1),m(-7.6-.1,5.6+.1,-7.6-.1,12.6-.1)}function Ja(s){let e=(()=>{let p=11;return()=>(p=p*16807%2147483647)/2147483647})(),t={wall:[],roof:[],frame:[],glass:[],curtain:[],dark:[],slab:[],unit:[]},n=new ie,i=new me,r=new Ne,a=new nt,o=new P,c=new P(1,1,1);function A(p,C,D,m,E,S=0,R=0,x=null,_=!0){_&&je(C,"box"),a.set(R,S,0,"YXZ"),r.setFromEuler(a),o.set(D,m,E),i.compose(o,r,c),C.applyMatrix4(i),C.index&&(C=C.toNonIndexed());let w=C.attributes.position.count,y=new Float32Array(w*3);n.set(x??16777215);for(let M=0;M<w;M++)y[M*3]=n.r,y[M*3+1]=n.g,y[M*3+2]=n.b;C.setAttribute("color",new be(y,3)),p.push(C)}let l=(p,C,D)=>new ee(p,C,D);function h(p,C,D,m,E,S,R){let x=Math.sin(m),_=Math.cos(m),w=y=>[p+x*y,C,D+_*y];if(A(t.frame,l(E+.1,S+.1,.07),...w(.02),m),A(t.glass,new xe(E-.04,S-.04),...w(.062),m,0,null,!1),R!=="single"&&A(t.frame,l(.05,S,.03),...w(.075),m),e()<.55){let y=Xa[e()*Xa.length|0],M=.25+e()*.5;A(t.curtain,new xe(E*M,S-.1),p+x*-.12+Math.cos(m)*(E*(1-M)/2),C,D+_*-.12-Math.sin(m)*(E*(1-M)/2),m,0,y,!1)}(R==="shutter"||e()<.3)&&A(t.dark,l(.5,S+.15,.14),p+Math.cos(m)*(E/2+.3)+x*.07,C,D-Math.sin(m)*(E/2+.3)+_*.07,m,0,9277326),A(t.frame,l(E+.3,.05,.22),...w(.11).map((y,M)=>M===1?C+S/2+.12:y),m)}function d(p,C,D,m,E,S,R={}){let x=Va[e()*Va.length|0],_=E>6.4?3:2,w=E/_;A(t.wall,l(D,E+.6,m),p,S+E/2-.3,C,0,0,x),A(t.slab,l(D+.04,.45,m+.04),p,S-.05,C,0,0,10131086);let y=e()<.65,M=Wa[e()*Wa.length|0];if(y){let v=D>m?e()<.8:e()<.2,Q=v?m:D,T=v?D:m,I=.36+e()*.12,L=Q/2+.45,U=Math.tan(I)*L,F=Math.hypot(L,U);for(let X of[-1,1]){let se=l(v?T+.9:F,.14,v?F:T+.9),G=X*L/2,O=Math.tan(I),he=S+E+O*Q/2-O*L/2+.07;v?A(t.roof,se,p,he,C+G,0,X*I,M):(se.rotateZ(-X*I),A(t.roof,se,p+G,he,C,0,0,M))}let H=new Ke;H.moveTo(-Q/2,0),H.lineTo(Q/2,0),H.lineTo(0,Math.tan(I)*Q/2),H.closePath();let k=new mt(H,{depth:T-.02,bevelEnabled:!1});k.translate(0,0,-(T-.02)/2),v&&k.rotateY(Math.PI/2),A(t.wall,k,p,S+E,C,0,0,x),A(t.dark,l(v?T+.9:.25,.12,v?.25:T+.9),p,S+E+Math.tan(I)*Q/2+.1,C,0,0,3815994)}else A(t.slab,l(D+.12,.5,m+.12),p,S+E+.2,C,0,0,11052187),e()<.5&&A(t.unit,l(1.6,1.2,1),p+(e()-.5)*D*.5,S+E+1,C+(e()-.5)*m*.5,0,0,12567234);let b=[{ry:Math.PI,cx:p,cz:C-m/2,len:D,along:[1,0]},{ry:0,cx:p,cz:C+m/2,len:D,along:[1,0]},{ry:Math.PI/2,cx:p+D/2,cz:C,len:m,along:[0,1]},{ry:-Math.PI/2,cx:p-D/2,cz:C,len:m,along:[0,1]}];for(let v of b){let Q=Math.max(1,Math.floor(v.len/2.6));for(let T=0;T<_;T++)for(let I=0;I<Q;I++){if(e()<(v.ry===Math.PI?.15:.4))continue;let L=(I+.5)/Q-.5,U=v.ry===Math.PI&&e()<.5,F=U?1.7:e()<.4?.8:1.5,H=U?T===0?1.9:1.3:1.1,k=S+T*w+(U&&T===0?1.15:1.45);h(v.cx+v.along[0]*L*v.len,k,v.cz+v.along[1]*L*v.len,v.ry,F,H,F<1?"single":U?"shutter":"slide")}if(v.ry===Math.PI&&_>=2&&e()<.75){let T=Math.min(D-.6,3+e()*3),I=S+w;if(A(t.slab,l(T,.16,1),p,I,C-m/2-.5,0,0,12104358),e()<.5)A(t.wall,l(T,1.05,.08),p,I+.6,C-m/2-.97,0,0,x);else{A(t.dark,l(T,.05,.06),p,I+1.1,C-m/2-.97,0,0,5921884);for(let L=-T/2+.06;L<T/2;L+=.12)A(t.dark,l(.025,1,.025),p+L,I+.6,C-m/2-.97,0,0,5921884)}A(t.unit,l(.8,.6,.3),p+T/2-.6,I+.38,C-m/2-.25,0,0,13817042)}}A(t.unit,l(.8,.6,.3),p+(e()-.5)*(D-1),S+.3,C+m/2+.2,0,0,13619663),A(t.dark,l(.08,E,.08),p+D/2+.06,S+E/2,C-m/2+.2,0,0,7301730)}let u=p=>Oe(p)+2.6+1.6*(p-4)/(Ie.top+26);If(s,u(5.6)+.1);for(let p=16;p<Ie.top+20;p+=9.5+e()*5){let C=7+e()*3,D=7.5+e()*2.5,m=5.4+e()*2.8;d(-Me-Ge-4.5-C/2-e()*2.5,p,C,D,m,u(p)+.1)}for(let p=10;p<Ie.top+20;p+=9.5+e()*6){let C=7+e()*3,D=7.5+e()*2.5,m=5.4+e()*3;d(Me+Ge+3.2+C/2+e()*2,p,C,D,m,Oe(p)+.1)}for(let p=-130;p<130;p+=9+e()*5){if(Math.abs(p)<15)continue;let C=7+e()*2.5,D=8+e()*2,m=5.6+e()*3.5,E=9.5+D/2+e()*3;d(p,E,C,D,m,(p<0?u(E)*.5:0)+.1)}let f=bf();f.wrapS=f.wrapT=Je,f.repeat.set(.5,.5);let g=_f();g.wrapS=g.wrapT=Je,g.repeat.set(.5,.5);let B={wall:Object.assign(new ge({map:f,vertexColors:!0,roughness:.82}),{name:"houseWall"}),roof:Object.assign(new ge({map:g,vertexColors:!0,roughness:.6,metalness:.1}),{name:"houseRoof"}),frame:Object.assign(new ge({color:10987686,roughness:.35,metalness:.8}),{name:"sash"}),glass:Object.assign(new ge({color:1778472,roughness:.05,metalness:.65}),{name:"houseGlass"}),curtain:Object.assign(new ge({vertexColors:!0,roughness:.9}),{name:"curtain"}),dark:Object.assign(new ge({vertexColors:!0,roughness:.6,metalness:.3}),{name:"houseDark"}),slab:Object.assign(new ge({vertexColors:!0,roughness:.9}),{name:"houseSlab"}),unit:Object.assign(new ge({vertexColors:!0,roughness:.55}),{name:"acUnit"})};B.wall.userData.weather={streaks:.8,grime:.45,salt:.35,moss:.25},B.roof.userData.weather={salt:.5,grime:.4,moss:.3},B.frame.userData.weather={salt:.4,grime:.2},B.dark.userData.weather={rust:.3,grime:.3},B.slab.userData.weather={streaks:.8,grime:.5,moss:.4},B.unit.userData.weather={salt:.5,grime:.4,rust:.2};for(let[p,C]of Object.entries(t)){if(!C.length)continue;for(let E of C)E.attributes.uv||E.setAttribute("uv",new be(new Float32Array(E.attributes.position.count*2),2)),E.attributes.normal||E.computeVertexNormals();let D=Qt(C),m=new re(D,B[p]);m.castShadow=p!=="glass"&&p!=="curtain",m.receiveShadow=!0,m.name="houses_"+p,s.add(m)}}function Ka(s){return De(512,512,(e,t,n)=>{e.clearRect(0,0,t,n);let i=s==="grass"?520:950;for(let r=0;r<i;r++){let a=Math.sqrt(Math.random())*.48,o=Math.random()*Math.PI*2,c=t/2+Math.cos(o)*a*t,A=n/2+Math.sin(o)*a*n,l=78+Math.random()*38,h=28+Math.random()*30,d=18+Math.random()*26;if(e.save(),e.translate(c,A),s==="grass")e.rotate(-Math.PI/2+(Math.random()-.5)*.9),e.fillStyle=`hsl(${l},${h}%,${d+6}%)`,e.beginPath(),e.ellipse(0,0,26+Math.random()*30,2.2,0,0,Math.PI*2),e.fill();else{e.rotate(Math.random()*Math.PI*2);let u=9+Math.random()*9,f=u*(.38+Math.random()*.2);e.fillStyle=`hsl(${l},${h}%,${d}%)`,e.beginPath(),e.ellipse(0,0,u,f,0,0,Math.PI*2),e.fill(),e.strokeStyle=`hsla(${l},${h}%,${d+14}%,0.5)`,e.lineWidth=1,e.beginPath(),e.moveTo(-u,0),e.lineTo(u,0),e.stroke()}e.restore()}e.strokeStyle="rgba(60,45,30,0.9)",e.lineWidth=2;for(let r=0;r<10;r++)e.beginPath(),e.moveTo(t/2,n/2),e.lineTo(t/2+(Math.random()-.5)*t*.7,n/2+(Math.random()-.5)*n*.7),e.stroke()})}function Za(s=14,e=1){let t=e*7919,n=()=>(t=t*16807%2147483647)/2147483647,i=[];for(let A=0;A<s;A++){let l=new xe(1.15,1.15);l.rotateX(n()*Math.PI),l.rotateY(n()*Math.PI*2),l.rotateZ(n()*Math.PI);let h=Math.cbrt(n())*.42,d=n()*Math.PI*2,u=Math.acos(n()*2-1);l.translate(h*Math.sin(u)*Math.cos(d),h*Math.cos(u)*.8,h*Math.sin(u)*Math.sin(d)),i.push(l)}let r=Qt(i),a=r.attributes.position,o=r.attributes.normal,c=new P;for(let A=0;A<a.count;A++)c.fromBufferAttribute(a,A),c.y+=.25,c.normalize(),o.setXYZ(A,c.x,c.y,c.z);return r}function qa(s){let e=(()=>{let E=99;return()=>(E=E*16807%2147483647)/2147483647})(),t=Ka("leaf"),n=Ka("grass"),i=(E,S)=>{let R=new ge({map:E,color:S,alphaTest:.45,side:it,roughness:.75});return R.userData.foliage=!0,R.name="leaves",R},r=[i(t,14213320),i(t,12372136),i(t,15261872),i(n,14211256)],a=Za(14,3),o=Za(6,5),c=[[],[],[],[]],A=(E,S,R,x,_,w=1)=>c[E].push([S,R,x,_,w]),l=()=>e()*3|0,h=[];function d(E,S,R,x,_){let w=new Pe(.12*_,.22*_,x*.7,7);w.translate(E,R+x*.35,S),h.push(w);let y=5+(e()*4|0);for(let M=0;M<y;M++){let b=e()*Math.PI*2,v=.5+e()*.6,Q=_*(1.4+e()),T=new Pe(.04*_,.1*_,Q,5);T.translate(0,Q/2,0),T.rotateZ(v),T.rotateY(b);let I=R+x*(.45+e()*.25);T.translate(E,I,S),h.push(T);for(let L=0;L<4;L++){let U=.45+L*.2,F=E+Math.cos(b)*Math.sin(v)*Q*U*-1,H=S+Math.sin(b)*Math.sin(v)*Q*U;A(l(),F+(e()-.5),I+Math.cos(v)*Q*U+e()*.6,H+(e()-.5),_*(.9+e()*.7))}}for(let M=0;M<10;M++)A(l(),E+(e()-.5)*_*2.6,R+x*(.75+e()*.35),S+(e()-.5)*_*2.6,_*(1+e()*.8))}let u=E=>Oe(E)+2.6+1.6*(E-4)/(Ie.top+26);d(-7.8,5.6,u(5.6),8.5,1.5);for(let E=8;E<85;E+=6+e()*7)d(-Me-Ge-2.5-e()*1.8,E,u(E),4.5+e()*3,.9+e()*.4);for(let E=12;E<85;E+=9+e()*9)d(Me+Ge+1.6+e()*1.2,E,Oe(E),3.8+e()*2.5,.8+e()*.3);for(let E=108;E<150;E+=5+e()*4)for(let S=-46;S<46;S+=4.5+e()*4)Math.abs(S)<7&&E<131||d(S+(e()-.5)*2,E,Oe(Math.min(E,Ie.top+40))-.5+(E>131?(E-131)*.25:0),7+e()*5,1.3+e()*.6);for(let E=-110;E<110;E+=14+e()*12)Math.abs(E)>16&&d(E,6.2+e()*2,0,5+e()*4,1+e()*.5);for(let E=4.4;E<70;E+=.55)for(let S=0;S<2;S++)A(l(),Me+Ge+.45+e()*.45,Oe(E)+1.15+e()*.45,E+(e()-.5)*.4,.7+e()*.35,.8);for(let E=4.2;E<85;E+=.6)if(A(l(),-Me-Ge-.75-e()*.6,u(E)+.35+e()*.5,E,.65+e()*.5),e()<.3){let S=u(E)-.4-e()*1.1;A(l(),-Me-Ge-.05-Ii*(S-Oe(E)),S,E,.35+e()*.3,1.8)}for(let E=-120;E<120;E+=.45+e()*.9)if(!(Math.abs(E)<Ze.x1+.4))for(let S of[2.3+e()*1.1,-2.3-e()*1.1])A(3,E,-.3,S,.35+e()*.4,.8);for(let E=4.5;E<60;E+=.7)for(let S of[-1,1])e()<.6&&A(3,S*(Me+Ge-.12),Oe(E)+.2,E,.25+e()*.25,.7);let f=new me,g=new Ne,B=new P,p=new P,C=new nt;c.forEach((E,S)=>{if(!E.length)return;let R=new It(S===3?o:a,r[S],E.length);E.forEach(([x,_,w,y,M],b)=>{C.set((e()-.5)*.4,e()*Math.PI*2,(e()-.5)*.4),g.setFromEuler(C),B.set(y,y*M*(.8+e()*.3),y),p.set(x,_,w),f.compose(p,g,B),R.setMatrixAt(b,f)}),R.castShadow=R.receiveShadow=!0,R.userData.noGI=!0,R.name="foliage"+S,s.add(R)});let D=ce.wood();D.color.set(4864556);let m=new re(Qt(h),D);m.castShadow=m.receiveShadow=!0,m.name="trunks",s.add(m)}function wt(s,e,t,n,i=0,r=1,a=24,o=null){let c=new xe(1,1,r,a);c.rotateX(-Math.PI/2);let A=c.attributes.position;for(let l=0;l<A.count;l++){let h=s+(A.getX(l)+.5)*(e-s),d=n-(A.getZ(l)+.5)*(n-t)*-1-(n-t);A.setXYZ(l,h,(o?o(h,d):Oe(d))+i,d)}return c.computeVertexNormals(),je(c,"xz")}function mo(s,e,t,n,i,r,a=24,o=-.6){let c=[],A=[],l=(g,B)=>{let p=Oe(g),C=p+i+(r-i)*B;return[[s,p+o,g],[s,C,g],[e,C,g],[e,p+o,g]]};for(let g=0;g<=a;g++){let B=g/a;for(let p of l(t+(n-t)*B,B))c.push(...p)}for(let g=0;g<a;g++)for(let B=0;B<3;B++){let p=g*4+B,C=p+1,D=p+4,m=p+5;A.push(p,D,C,C,D,m)}let h=new Ce;h.setAttribute("position",new ne(c,3)),h.setIndex(A),h.computeVertexNormals();let d=(g,B)=>{let p=l(g,B),C=new Ce;return C.setAttribute("position",new ne(p.flat(),3)),C.setIndex(g===t?[0,1,2,0,2,3]:[0,2,1,0,3,2]),C},u=[h.toNonIndexed(),d(t,0).toNonIndexed(),d(n,1).toNonIndexed()];for(let g of u)g.deleteAttribute("normal");let f=Qt(u);return f.computeVertexNormals(),je(f,"box")}function Rf(s,e,t,n,i,r=7){let a=r,o=()=>((a=a*16807%2147483647)-1)/2147483646,c=.46,A=.011,l=.16,h=new P(1,i,0).normalize(),d=b=>Oe(b)-.08,u=(b,v,Q)=>{let T=Math.max(0,v-d(b));return[s-i*T+h.x*Q,v+h.y*Q,b]},f=[],g=[],B=(b,v,Q,T)=>{f.push(...b,...v,...Q);for(let I=0;I<3;I++)g.push(...T)},p=d(e),C=n(t)+.3;for(let b=Math.floor(p/(c/2))-1;b*c/2<C;b++){let v=b*c/2;for(let Q=Math.floor(e/c)-1;Q*c<t+c;Q++){let T=Q*c+(b&1?c/2:0);if(T<e-c/2||T>t+c/2)continue;let I=d(T),L=n(T);if(v<I-c/2||v>L+c/2)continue;let U=1-2*A/c,F=(o()-.5)*.03,H=(o()-.5)*.03,k=[[T-c/2*U,v],[T,v-c/2*U],[T+c/2*U,v],[T,v+c/2*U]].map(([z,q])=>{let j=Math.min(t,Math.max(e,z));return[j,Math.min(n(j)-l-.01,Math.max(d(j)+.06,q))]});if(Math.abs((k[2][0]-k[0][0])*(k[3][1]-k[1][1]))<.004)continue;let se=(k[0][0]+k[2][0])/2+F,G=(k[1][1]+k[3][1])/2+H,O=.02+o()*.035,he=.012+o()*.01,ae=.5+o()*.36,Qe=(o()<.15?.06:-.03)+(o()-.5)*.05,we=Math.exp(-(G-d(se))/.7)*(.4+o()*.6),ye=[ae*(1+Qe)*(1-.45*we),ae*(1-.3*we),ae*(1-Qe)*(1-.55*we)],K=k.map(([z,q])=>u(z,q,0)),ve=k.map(([z,q])=>u(z,q,he)),Y=u(se,G,O),Z=[0,1,2,3].map(z=>{let[q,j]=k[z],[Be,de]=k[(z+1)%4],Se=.35+o()*.3;return u(q+(Be-q)*Se,j+(de-j)*Se,he+O*(.25+o()*.45))});for(let z=0;z<4;z++){let q=z,j=(z+1)%4;B(ve[q],Y,Z[z],ye),B(Z[z],Y,ve[j],ye),B(K[q],ve[q],ve[j],ye.map(Be=>Be*.8)),B(K[q],ve[j],K[j],ye.map(Be=>Be*.8))}}}let D=new Ce;D.setAttribute("position",new ne(f,3)),D.setAttribute("color",new ne(g,3)),D.computeVertexNormals(),je(D,"zy");let m=[],E=[],S=Math.ceil((t-e)/.5);for(let b=0;b<=S;b++){let v=e+(t-e)*b/S;m.push(...u(v,d(v),-.005),...u(v,n(v),-.005))}for(let b=0;b<S;b++){let v=b*2;E.push(v,v+1,v+2,v+1,v+3,v+2)}let R=new Ce;R.setAttribute("position",new ne(m,3)),R.setIndex(E),R.computeVertexNormals(),je(R,"zy");let x=[],_=[],w=s-1.3;for(let b=0;b<=S;b++){let v=e+(t-e)*b/S,Q=n(v),T=Q-l,I=u(v,T,.07)[0];x.push(I,T,v,I,Q,v,w,Q,v)}for(let b=0;b<S;b++){let v=b*3,Q=v+3;_.push(v,v+1,Q,v+1,Q+1,Q),_.push(v+1,v+2,Q+1,v+2,Q+2,Q+1)}let y=new Ce;y.setAttribute("position",new ne(x,3)),y.setIndex(_);let M=y.toNonIndexed();return M.computeVertexNormals(),je(M,"box"),{stones:D,bed:R,cap:M}}function ks(s,e,t,n,i,r,a,o=0){let c=je(new ee(s,e,t),"box"),A=new re(c,a);return A.position.set(n,i,r),A.rotation.y=o,A.castShadow=A.receiveShadow=!0,A}function Gt(s,e,t){let n=De(e,t,s,!0),i=new ge({map:n,transparent:!0,roughness:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return i.userData.weather={wear:1,grime:.3},i.userData.marking=!0,i.name="marking",i}function Zt(s,e,t,n=1){let i=n*9301+49297,r=()=>(i=(i*9301+49297)%233280)/233280;s.globalCompositeOperation="destination-out";for(let a=0;a<e*t/260;a++){let o=r()*r()*3.5+.5;s.globalAlpha=.35+r()*.65,s.beginPath(),s.arc(r()*e,r()*t,o,0,Math.PI*2),s.fill()}for(let a=0;a<18;a++)s.globalAlpha=.25+r()*.4,s.fillRect(r()*e,0,3+r()*20,t);s.globalAlpha=1,s.globalCompositeOperation="source-over"}function Rt(s,e,t,n,i,r=.012,a=8){let o=wt(s-t/2,s+t/2,e-n/2,e+n/2,r,1,a),c=o.attributes.uv,A=o.attributes.position;for(let h=0;h<c.count;h++)c.setXY(h,(A.getX(h)-(s-t/2))/t,1-(A.getZ(h)-(e-n/2))/n);let l=new re(o,i);return l.receiveShadow=!0,l.renderOrder=1,l}function Pf(s){let e=-Me,t=Me,n=3.6,i=34,r=512,a=2048,o=r/(t-e),c=a/(i-n),A=(f,g)=>[(f-e)*o,(g-n)*c],l=29,h=()=>((l=l*16807%2147483647)-1)/2147483646,d=De(r,a,f=>{f.clearRect(0,0,r,a);for(let[g,B,p,C]of[[1.2,10.5,1.9,2.6],[-2.1,17,1.4,1.7],[.3,24,3.2,1.2],[-.6,29.5,1.6,2.2]]){let D=[];for(let m=0;m<16;m++){let E=m/16*Math.PI*2,S=Math.cos(E),R=Math.sin(E),x=1/Math.max(Math.abs(S),Math.abs(R))*.8+.2;D.push(A(g+S*x*p/2*(.9+h()*.15),B+R*x*C/2*(.9+h()*.15)))}f.beginPath(),D.forEach(([m,E],S)=>S?f.lineTo(m,E):f.moveTo(m,E)),f.closePath(),f.fillStyle="rgba(22,21,20,0.26)",f.fill(),f.strokeStyle="rgba(12,12,12,0.45)",f.lineWidth=2,f.stroke()}for(let g of[-1.75,1.75])for(let B of[-.78,.78])for(let p=n;p<i;p+=.25){let[C,D]=A(g+B+Math.sin(p*.21+g)*.06,p),m=(.42+h()*.12)*o,E=f.createLinearGradient(C-m/2,0,C+m/2,0),S=.12+h()*.06;E.addColorStop(0,"rgba(14,14,14,0)"),E.addColorStop(.3,`rgba(14,14,14,${S})`),E.addColorStop(.7,`rgba(14,14,14,${S})`),E.addColorStop(1,"rgba(14,14,14,0)"),f.fillStyle=E,f.fillRect(C-m/2,D,m,.25*c+1)}for(let g=0;g<60;g++){let[B,p]=A(e+h()*(t-e),n+h()*(i-n)),C=(.6+h()*1.6)*o,D=f.createRadialGradient(B,p,0,B,p,C),m=h()<.5;D.addColorStop(0,m?"rgba(200,196,188,0.06)":"rgba(10,10,10,0.07)"),D.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=D,f.save(),f.translate(B,p),f.scale(1,1.5+h()),f.translate(-B,-p),f.beginPath(),f.arc(B,p,C,0,Math.PI*2),f.fill(),f.restore()}for(let g=0;g<26;g++){let B=h()<.5?-1.75:1.75,[p,C]=A(B+(h()-.5)*.8,n+1.5+h()*(i-n-2)),D=(.15+h()*.4)*o,m=f.createRadialGradient(p,C,0,p,C,D);m.addColorStop(0,`rgba(12,12,12,${.15+h()*.25})`),m.addColorStop(1,"rgba(12,12,12,0)"),f.fillStyle=m,f.save(),f.translate(p,C),f.scale(1,1.8+h()*2),f.translate(-p,-C),f.beginPath(),f.arc(p,C,D,0,Math.PI*2),f.fill(),f.restore()}f.lineCap="round",f.lineJoin="round";for(let g=0;g<22;g++){let B=h()<.7,p=e+.3+h()*(t-e-.6),C=n+.5+h()*(i-n-1),D=B?h()<.5?0:Math.PI:Math.PI/2*(h()<.5?1:-1),m=1.5+h()*(B?7:3);f.strokeStyle=`rgba(8,8,8,${.7+h()*.25})`,f.lineWidth=2.5+h()*4,f.beginPath(),f.moveTo(...A(p,C));for(let E=0;E<m&&(D+=(h()-.5)*.5,p+=Math.sin(D)*.12,C+=Math.cos(D)*.12,!(p<e+.1||p>t-.1));E+=.12)f.lineTo(...A(p,C));f.stroke()}for(let[g,B]of[[.9,10.2],[.3,14.2]]){let[p,C]=A(g,B),D=.32*o,m=.32*c;f.save(),f.translate(p,C),f.scale(1,m/D),f.fillStyle="rgba(70,52,38,0.95)",f.beginPath(),f.arc(0,0,D*1.12,0,Math.PI*2),f.fill(),f.fillStyle="rgba(28,27,26,1)",f.beginPath(),f.arc(0,0,D,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(120,114,104,0.95)",f.lineWidth=2.5;for(let E=1;E<=4;E++)f.beginPath(),f.arc(0,0,D*E/4.6,0,Math.PI*2),f.stroke();for(let E=0;E<16;E++){let S=E/16*Math.PI*2;f.beginPath(),f.moveTo(Math.cos(S)*D*.22,Math.sin(S)*D*.22),f.lineTo(Math.cos(S)*D*.9,Math.sin(S)*D*.9),f.stroke()}f.restore()}},!0),u=new ge({map:d,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});u.name="roadWear",s.add(Rt(0,(n+i)/2,t-e,i-n,u,.006,60))}function Uf(s){let e=De(64,256,(l,h,d)=>{l.fillStyle="#0d0c0b",l.fillRect(0,0,h,d),l.fillStyle="rgba(48,38,30,0.6)",l.fillRect(6,0,h-12,d);for(let u=2;u<d-4;u+=8.5)l.fillStyle="#56544f",l.fillRect(5,u,h-10,3.2),l.fillStyle="rgba(105,72,48,0.25)",l.fillRect(5+u*7%30,u,8+u*3%12,3.2);l.fillStyle="#4a4844",l.fillRect(0,0,5,d),l.fillRect(h-5,0,5,d),l.fillRect(0,0,h,3),l.fillRect(0,d-3,h,3),l.fillStyle="#000",l.fillRect(0,d-1,h,1)},!0);e.wrapT=Je;let t=new ge({map:e,roughness:.55,metalness:.3,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});t.userData.weather={grime:.6,rust:.12},t.name="gutterGrating";let n=De(128,192,(l,h,d)=>{l.fillStyle="#5a554e",l.fillRect(0,0,h,d),l.fillStyle="#0b0a09";for(let u=14;u<d-14;u+=11)l.fillRect(12,u,h-24,6);l.fillStyle="rgba(110,70,40,0.35)",l.fillRect(0,0,6,d),l.fillRect(h-6,0,6,d),l.strokeStyle="#3c3935",l.lineWidth=3,l.strokeRect(8,8,h-16,d-16)},!0),i=new ge({map:n,roughness:.5,metalness:.35,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3});i.userData.weather={grime:.7,rust:.2},i.name="catchBasin",s.add(Rt(-Me+.22,15.6,.42,1,i,.006,4));let r=8,a=46,o=.25,c=Rt(-Me+.01+o/2,(r+a)/2,o,a-r,t,.004,80),A=c.geometry.attributes.uv;for(let l=0;l<A.count;l++)A.setY(l,A.getY(l)*(a-r));s.add(c)}function Lf(s){let e="#f3f1ea",t=Gt((f,g,B)=>{f.fillStyle=e,f.fillRect(0,0,g,B),Zt(f,g,B,3)},512,32);s.add(Rt(-Me/2-.1,9.2,Me-.3,.45,t));let n=Gt((f,g,B)=>{f.fillStyle=e,f.font='bold 420px "Yu Gothic","Hiragino Sans","Noto Sans JP",sans-serif',f.textAlign="center",f.textBaseline="middle",f.save(),f.scale(1,.92),f.fillText("\u6B62",g/2,B*.17/.92),f.fillText("\u307E",g/2,B*.5/.92),f.fillText("\u308C",g/2,B*.83/.92),f.restore(),Zt(f,g,B,7)},512,1536);s.add(Rt(-Me/2-.1,12.6,2.2,5,n));let i=Gt((f,g,B)=>{f.fillStyle=e;let p=9;for(let C=0;C<p;C++)f.fillRect(C/p*g+g/p*.25,0,g/p*.5,B);Zt(f,g,B,11)},1024,128);s.add(Rt(0,7.2,Me*2-.3,2.6,i));let r=Gt((f,g,B)=>{f.fillStyle="#4a4a47",f.fillRect(0,0,g,B),f.fillStyle="#121212";for(let p=4;p<g;p+=10)f.fillRect(p,5,5,B-10);f.fillStyle="#6a6964",f.fillRect(0,0,g,3),f.fillRect(0,B-3,g,3)},2048,48);r.color?.set?.(16777215),s.add(Rt(0,5.55,Me*2-.2,.28,r,.008));let a=Gt((f,g,B)=>{f.fillStyle=e;let p=g*.12,C=B*.06,D=g*.8,m=B*.86,E=D-p,S=m-C,R=Math.hypot(E,S),x=E/R,_=S/R,w=-_,y=x,M=17,b=60,v=150,Q=D-x*v,T=m-_*v;f.beginPath(),f.moveTo(p+w*M,C+y*M),f.lineTo(Q+w*M,T+y*M),f.lineTo(Q+w*b,T+y*b),f.lineTo(D+x*10,m+_*10),f.lineTo(Q-w*b,T-y*b),f.lineTo(Q-w*M,T-y*M),f.lineTo(p-w*M,C-y*M),f.closePath(),f.fill(),Zt(f,g,B,19)},512,670);s.add(Rt(Me/2+.25,10.3,2.6,3.4,a));let o=Gt((f,g,B)=>{f.fillStyle=e,f.fillRect(0,0,g,B),Zt(f,g,B,23)},16,1024);for(let f of[-1,1])s.add(Rt(f*(Me-(f<0?.5:.22)),(8.5+Ie.top)/2,.15,Ie.top-8.5,o,.012,48));let c=Gt((f,g,B)=>{f.fillStyle=e;for(let p=0;p<10;p++)f.fillRect(0,p/10*B,g,B/10*.5);Zt(f,g,B,29)},16,1024);s.add(Rt(0,(17+Ie.top)/2,.15,Ie.top-17,c,.012,48));let A=Gt((f,g,B)=>{f.fillStyle="#e3b12c",f.fillRect(0,0,g,B),Zt(f,g,B,31)},2048,16),l=Gt((f,g,B)=>{f.fillStyle=e,f.fillRect(0,0,g,B),Zt(f,g,B,37)},2048,16),h=()=>0,d=(f,g,B)=>{let p=wt(-260,260,f-g/2,f+g/2,.012,1,1,h),C=p.attributes.uv;for(let m=0;m<C.count;m++)C.setXY(m,C.getX(m)/520*6,C.getY(m));B.map.wrapS=Je;let D=new re(p,B);return D.receiveShadow=!0,D.renderOrder=1,D};s.add(d(ct.centre-.12,.15,A)),s.add(d(ct.centre+.12,.15,A)),s.add(d(ct.z1-.4,.15,l)),s.add(d(ct.z0+.4,.15,l));let u=Gt((f,g,B)=>{f.fillStyle=e;let p=12;for(let C=0;C<p;C++)f.fillRect(0,C/p*B+B/p*.25,g,B/p*.5);Zt(f,g,B,41)},128,1024);s.add(Rt(7.5,ct.centre,3,11.2,u,.012,1))}function Ff(s){let t=()=>0,r=new Ke;r.moveTo(-3.2/2-.7,-.35-.1),r.lineTo(-3.2/2,-.2),r.lineTo(3.2/2,-.2),r.lineTo(3.2/2+.7,-.35-.1);let a=new mt(r,{depth:520,bevelEnabled:!1,steps:1});a.rotateY(Math.PI/2),a.translate(-520/2,0,0);let o=ce.ballast(),c=a.clone(),A=c.attributes.position;for(let w=0;w<A.count;w++){let y=A.getX(w);A.setX(w,y<0?y:Ze.x0)}let l=a.clone(),h=l.attributes.position;for(let w=0;w<h.count;w++){let y=h.getX(w);h.setX(w,y>0?y:Ze.x1)}for(let w of[c,l]){je(w,"box");let y=new re(w,o);y.receiveShadow=!0,y.castShadow=!1,s.add(y)}let d=je(new ee(.2,.16,2),"box"),u=ce.kerb();u.color.set(11051928);let f=[];for(let w=-520/2;w<520/2;w+=.62)(w<Ze.x0-.2||w>Ze.x1+.2)&&f.push(w);let g=new It(d,u,f.length),B=new me;f.forEach((w,y)=>{let M=Math.sin(w*12.9898)*.012;B.makeRotationY(M),B.setPosition(w,-.245,0),g.setMatrixAt(y,B)}),g.receiveShadow=g.castShadow=!0,s.add(g);let p=new Ke,C=[[-.065,0],[.065,0],[.065,.012],[.012,.03],[.009,.11],[.033,.122],[.033,.153],[-.033,.153],[-.033,.122],[-.009,.11],[-.012,.03],[-.065,.012]];p.moveTo(C[0][0],C[0][1]);for(let[w,y]of C.slice(1))p.lineTo(w,y);let D=new mt(p,{depth:520,bevelEnabled:!1});D.rotateY(Math.PI/2),D.translate(-520/2,-.153,0);let m=ce.rail();for(let w of[-1,1]){let y=new re(D,m);y.position.z=w*fn/2+w*.035,y.castShadow=y.receiveShadow=!0,y.name="rail",s.add(y)}let E=De(1024,256,(w,y,M)=>{w.fillStyle="#2a2017",w.fillRect(0,0,y,M);let b=14,v=2;for(let Q=0;Q<b;Q++)for(let T=0;T<v;T++){let I=.9+Math.random()*.16;w.fillStyle=`rgb(${226*I|0},${150*I|0},${42*I|0})`,w.fillRect(Q/b*y+3,T/v*M+3,y/b-6,M/v-6),w.fillStyle="rgba(120,70,15,.35)";for(let L=T/v*M+10;L<(T+1)/v*M-8;L+=9)for(let U=Q/b*y+9;U<(Q+1)/b*y-7;U+=9)w.fillRect(U,L,3,3)}w.globalCompositeOperation="multiply";for(let Q=0;Q<1800;Q++)w.fillStyle=`rgba(90,80,70,${Math.random()*.14})`,w.fillRect(Math.random()*y,Math.random()*M,2+Math.random()*8,1+Math.random()*3);for(let Q of[.2,.36,.64,.8])w.fillStyle="rgba(110,100,90,.22)",w.fillRect(Q*y-18,0,36,M);w.globalCompositeOperation="source-over"}),S=new ge({map:E,roughness:.82});S.userData.weather={grime:.35,wear:.25},S.name="deck";let R=new re(new ee(Ze.x1-Ze.x0,.05,fn-.16),S);R.position.set(0,-.025,0),R.receiveShadow=!0,s.add(R);for(let w of[-1,1]){let y=new re(new ee(Ze.x1-Ze.x0,.05,.95),S);y.position.set(0,-.025,w*(fn/2+.07+.475)),y.receiveShadow=!0,s.add(y)}let x=ce.asphalt();for(let[w,y]of[[1.75,3.4],[-3.4,-1.75]]){let M=new re(wt(Ze.x0,Ze.x1,w,y,-.002,1,1,t),x);M.receiveShadow=!0,s.add(M)}let _=qe("gravel_stones",{tile:2.4,color:9273968,weather:{moss:.3,grime:.4}});for(let[w,y]of[[1.9,3.6],[-3.6,-1.9]])for(let[M,b]of[[-520/2,Ze.x0],[Ze.x1,520/2]]){let v=new re(wt(M,b,w,y,-.36,1,1,t),_);v.receiveShadow=!0,s.add(v);let Q=new re(je(new ee(b-M,.42,.06),"box"),ce.kerb());Q.position.set((M+b)/2,-.17,w>0?y:w),Q.receiveShadow=!0,s.add(Q)}}function Nf(s){let e=ce.asphalt(),t=new re(wt(-Me,Me,3.4,Ie.top+40,0,6,80),e);t.receiveShadow=!0,s.add(t);let n=ce.kerb(),i=qe("concrete_floor_worn_001",{tile:1.2,color:12235688,weather:{grime:.5,moss:.2,wear:.4}});for(let R of[-1,1]){let x=R*Me,_=R*(Me+Ge),w=new re(mo(Math.min(x,x+R*.18),Math.max(x,x+R*.18),4.2,Ie.top+40,.15,.15,60,-.1),n);w.receiveShadow=w.castShadow=!0,s.add(w);let y=new re(wt(Math.min(x,_),Math.max(x,_),4.2,Ie.top+40,.15,1,60),i);y.receiveShadow=!0,s.add(y)}let r=()=>0;for(let[R,x]of[[-30,-Me-Ge],[Me+Ge,30]]){let _=new re(wt(R,x,3.6,7,0,1,1,r),e);_.receiveShadow=!0,s.add(_)}let a=-Me-Ge-1.2,o=-Me-Ge,c=Rf(o,4,Ie.top+30,ka,Ii),A=qe("rock_wall_02",{tile:1.1,color:10263188,weather:{streaks:.6,grime:.45,moss:.35},name:"kenchiStone"});A.vertexColors=!0;let l=new re(c.stones,A);l.castShadow=l.receiveShadow=!0,l.name="retainingWall",s.add(l);let h=new re(c.bed,qe("concrete_wall_008",{tile:2,color:6446163,name:"kenchiMortar"}));h.castShadow=h.receiveShadow=!0,s.add(h);let d=new re(mo(a,o-Ii*4.4,4,Ie.top+30,2.6,4.2,60),ce.stoneWall());d.castShadow=d.receiveShadow=!0,s.add(d);let u=new re(c.cap,ce.concrete());u.castShadow=u.receiveShadow=!0,s.add(u);let f=ce.foliage(4872748);f.side=Mn;let g=new re(wt(-40,a,4,Ie.top+30,0,1,30,(R,x)=>Oe(x)+2.6+1.6*(x-4)/(Ie.top+26)),qe("rock_wall_02",{tile:3,color:7105106,weather:{moss:.6}}));g.receiveShadow=!0,s.add(g);let B=new re(je(new ee(a+40,3.3,.3),"box"),ce.stoneWall());B.position.set((a-40)/2,2.6/2-.35+.05,4-.15),B.castShadow=B.receiveShadow=!0,s.add(B);for(let[R,x,_]of[[-260,-40,1.4],[40,260,.05]]){let w=new re(wt(R,x,3.6,40,0,1,1,()=>_),qe("concrete_floor_worn_001",{tile:2,color:9406845,weather:{grime:.5,moss:.4}}));w.receiveShadow=!0,w.userData.distant=!0,s.add(w)}let p=new re(je(new ee(220,2,.3),"box"),ce.stoneWall());p.position.set(-150,.4,3.75),p.castShadow=p.receiveShadow=!0,p.userData.distant=!0,s.add(p);let C=ce.concrete(),D=Me+Ge,m=Me+Ge+.2,E=new re(mo(D,m,4,Ie.top+30,.95,.95,60),C);E.castShadow=E.receiveShadow=!0,s.add(E);let S=new re(wt(m,40,4,Ie.top+30,.1,1,30),qe("concrete_floor_worn_001",{tile:2,color:10327690,weather:{grime:.5,moss:.4}}));S.receiveShadow=!0,s.add(S)}function Hf(s){let e=()=>0,t=ce.asphalt(),n=new re(wt(-260,260,ct.z0,-3.4,0,40,2,e),t);n.receiveShadow=!0,s.add(n);let i=ce.kerb();for(let[l,h]of[[-260,Ze.x0],[Ze.x1,260]]){let d=ks(h-l,.2,.25,(l+h)/2,.05,ct.z1+.1,i);s.add(d)}let r=qe("concrete_floor_worn_001",{tile:1.5,color:12762289,weather:{grime:.4,salt:.5,wear:.4}}),a=new re(wt(-260,260,hn,ct.z0,.15,40,1,e),r);a.receiveShadow=!0,s.add(a),s.add(ks(520,.2,.22,0,.05,ct.z0-.05,i));let o=ce.concrete();o.userData.weather={streaks:.9,salt:.8,grime:.5,moss:.5};let c=ks(520,4.3,.9,0,-1.95,hn-.45,o);s.add(c);let A=ce.concrete();A.userData.weather={salt:1,moss:.8,grime:.6},s.add(ks(520,1.2,2.4,0,Os.y+.2,hn-2,A))}function Gf(s){let e=41,t=()=>((e=e*16807%2147483647)-1)/2147483646,n=De(1024,1024,(B,p,C)=>{let D=B.createImageData(p,C),m=64,E=new Float32Array(m*m).map(()=>t()),S=(R,x)=>{let _=Math.floor(R),w=Math.floor(x),y=R-_,M=x-w,b=(T,I)=>E[(I%m+m)%m*m+(T%m+m)%m],v=y*y*(3-2*y),Q=M*M*(3-2*M);return(b(_,w)*(1-v)+b(_+1,w)*v)*(1-Q)+(b(_,w+1)*(1-v)+b(_+1,w+1)*v)*Q};for(let R=0;R<C;R++)for(let x=0;x<p;x++){let _=x/p*m,w=R/C*m,y=S(_*.25,w*.25)*.6+S(_,w)*.4,M=Math.sin(R/C*2*Math.PI*22+S(_*.35,w*.35)*9+x/p*2*Math.PI*2),b=Math.pow(Math.max(0,M),3)*.16-Math.pow(Math.max(0,-M),2)*.08,v=(t()-.5)*.22,Q=.78+(y-.5)*.3+b+v,T=(R*p+x)*4;D.data[T]=205*Q,D.data[T+1]=184*Q,D.data[T+2]=150*Q,D.data[T+3]=255}B.putImageData(D,0,0);for(let R=0;R<900;R++){let x=t()*p,_=t()*C,w=.8+t()*t()*4,y=t();B.fillStyle=y<.55?`rgba(${70+t()*40},${62+t()*30},${55+t()*25},0.9)`:y<.85?"rgba(235,228,214,0.85)":"rgba(120,95,70,0.8)",B.beginPath(),B.ellipse(x,_,w,w*(.5+t()*.5),t()*3,0,Math.PI*2),B.fill()}});n.wrapS=n.wrapT=Je,n.repeat.set(1/4,1/4);let i=new ge({map:n,roughness:.95,color:11049604,vertexColors:!0});i.name="sand";let a=wt(-600,600,-70,-20.5,0,240,70,(B,p)=>Os.y+Math.max(-1.4,(p+21)*.02)-.12*Math.sin(B*.05)+.07*Math.sin(B*.31+p*.17)*Math.sin(p*.43-B*.11)),o=a.attributes.position,c=new Float32Array(o.count*3);for(let B=0;B<o.count;B++){let p=o.getZ(B),C=o.getX(B),D=-42+Math.sin(C*.05)*1.5,m=Math.min(1,Math.max(0,(D+6-p)/6)),E=1-.5*m*m;c[B*3]=E*(1-.06*m),c[B*3+1]=E*(1-.03*m),c[B*3+2]=E}a.setAttribute("color",new be(c,3));let A=new re(a,i);A.receiveShadow=!0,s.add(A),s.add(Of());let l=new He,h=new Ce;h.setAttribute("position",new ne([0,.8,0,0,9,0,3.2,.8,0],3)),h.computeVertexNormals();let d=oe(16052714,{rough:.7,side:it});l.add(new re(h,d));let u=new re(new ee(5,.8,1.6),oe(15263456,{rough:.5}));u.position.set(1.4,.4,0),l.add(u),l.position.set(150,qn,-1500),l.rotation.y=.9,l.traverse(B=>{B.userData.distant=!0}),s.add(l);let f=(B,p,C,D,m,E)=>{let S=new at(1,48,16,0,Math.PI*2,0,Math.PI/2),R=new re(S,oe(E,{rough:1}));return R.scale.set(C,D,m),R.position.set(B,qn-1,p),R.userData.distant=!0,R};s.add(f(-3800,-2600,1500,170,700,3424302)),s.add(f(-9e3,-16e3,6e3,600,2500,5595514)),s.add(f(9e3,-26e3,9e3,1400,3e3,6976144)),s.add(f(3500,-3e4,6e3,900,2e3,8028312)),s.add(f(26e3,6e3,12e3,1800,6e3,6976144));let g=oe(5986892,{rough:1});for(let B of[-1,1]){let p=new re(new ee(2400,30,400),g);p.position.set(B*1500,-12,240),p.userData.distant=!0,s.add(p)}}function Of(){let r=new xe(1,1,96,48);r.rotateX(-Math.PI/2);let a=r.attributes.position,o=new Float32Array(a.count*3),c=new ie(2503455),A=new ie(3359530),l=new ie(8022613),h=new ie(12169892),d=new ie,u=(m,E)=>{let S=Math.sin(m*12.9898+E*78.233)*43758.5453;return S-Math.floor(S)};for(let m=0;m<a.count;m++){let E=a.getX(m)*2,S=a.getZ(m)*2,R=Math.hypot(E,S*1.1),x=Math.max(0,1-Math.pow(R,6)),_=ln.smoothstep(E,-1,-.82),w=1-.18*(E+.2)*(E+.2),y=1-.55*ln.smoothstep(E,.25,.95),M=105*_*w*y*Math.pow(x,.35);M+=(u(E*40,S*40)-.5)*6*(M>5?1:0),a.setXYZ(m,E*860/2,Math.max(-2,M),S*460/2);let b=M>2&&(_<.98||x<.6);d.copy(u(E*9,S*9)>.5?c:A),b&&d.copy(l),E>.45&&M<55&&M>4&&d.lerp(h,.65),o[m*3]=d.r,o[m*3+1]=d.g,o[m*3+2]=d.b}r.setAttribute("color",new be(o,3)),r.computeVertexNormals();let f=new He;f.add(new re(r,new ge({vertexColors:!0,roughness:.95})));let g=oe(13223356,{rough:.6}),B=new re(new Pe(4,6,56,10),g);B.position.set(-60,127,20),f.add(B);let p=new re(new Pe(13,8,8,12),g);p.position.set(-60,157,20),f.add(p);let C=new re(new Pe(1.2,2.5,14,8),g);C.position.set(-60,168,20),f.add(C);let D=oe(14209734,{rough:.7});for(let m=0;m<40;m++){let E=.45+u(m,1)*.5,S=(u(m,2)-.5)*.9,R=10+u(m,3)*22,x=6+u(m,4)*16,_=new re(new ee(R,x,R*.7),D),w=E*860/2,y=S*460/2,M=1-.55*ln.smoothstep(E,.25,.95);_.position.set(w,Math.max(0,105*M*.9-30)*u(m,5)+x/2,y),f.add(_)}return f.position.copy(Ya),f.traverse(m=>{m.userData.distant=!0}),f}function kf(s){let e=77,t=()=>((e=e*16807%2147483647)-1)/2147483646,n=48,i=new Float32Array(n*n).map(()=>t()),r=(C,D)=>{let m=Math.floor(C),E=Math.floor(D),S=C-m,R=D-E,x=(y,M)=>i[(M%n+n)%n*n+(y%n+n)%n],_=S*S*(3-2*S),w=R*R*(3-2*R);return(x(m,E)*(1-_)+x(m+1,E)*_)*(1-w)+(x(m,E+1)*(1-_)+x(m+1,E+1)*_)*w},a=-320,o=320,c=112,A=520,l=260,h=120,d=[],u=[],f=[];for(let C=0;C<=h;C++)for(let D=0;D<=l;D++){let m=a+(o-a)*D/l,E=c+(A-c)*Math.pow(C/h,1.4),S=Oe(Math.min(E,Ie.top+40)),R=Math.max(0,Math.abs(m)-30)*.12*Math.min(1,Math.max(0,(E-20)/60)),x=3.2*r(m*.12,E*.12)+2*r(m*.35+9,E*.35)+1.8*Math.pow(r(m*.55,E*.55),.6),_=Math.max(0,E-125)*.22+6*r(m*.01,E*.01)+R+x+4,w=(I,L,U)=>{let F=Math.min(1,Math.max(0,(U-I)/(L-I)));return F*F*(3-2*F)},y=Math.max(w(12,30,Math.abs(m)),w(130,150,E))*w(108,125,E);d.push(m,S-1.5+(_+1.5)*y,E);let M=.45+.55*Math.min(1,(x-1.2)/4),b=.55+.45*r(m*.2+3,E*.2),v=.7+.3*r(m*.5,E*.5),Q=r(m*.07+20,E*.07),T=.42*b*v*M;u.push((.05+.05*Q)*T,(.1+.03*Q)*T,.035*T)}for(let C=0;C<h;C++)for(let D=0;D<l;D++){let m=C*(l+1)+D,E=m+1,S=m+l+1,R=S+1;f.push(m,S,E,E,S,R)}let g=new Ce;g.setAttribute("position",new ne(d,3)),g.setAttribute("color",new ne(u,3)),g.setIndex(f),g.computeVertexNormals(),je(g,"xz");let B=new ge({vertexColors:!0,roughness:.95,color:16777215});B.name="forestHill";let p=new re(g,B);p.receiveShadow=!0,p.castShadow=!1,s.add(p)}function ja(){let s=new He;return s.name="terrain",Ff(s),Nf(s),Hf(s),Pf(s),Uf(s),Lf(s),Gf(s),kf(s),Ja(s),qa(s),s.traverse(e=>{e.isMesh&&e.receiveShadow===!1&&!e.userData.distant&&(e.receiveShadow=!0)}),s}var $e='"Yu Gothic","Hiragino Sans","Noto Sans JP","Meiryo",sans-serif';function Ys(s){let e=s;return()=>(e=e*16807%2147483647)/2147483647}function lt(s,e,t,n=3,i=1){let r=Ys(n);for(let a=0;a<e*t/60*i;a++)s.fillStyle=r()<.7?`rgba(40,35,30,${r()*.12})`:`rgba(255,250,240,${r()*.1})`,s.fillRect(r()*e,r()*t,1+r()*3,1+r()*2)}var Yf=[232,176,12],zf=[24,22,20];function Bo(s,e,t=Yf,n=zf,i=5){let r=De(256,256,(a,o,c)=>{let A=a.createImageData(o,c),l=Ys(i);for(let h=0;h<c;h++)for(let d=0;d<o;d++){let u=s==="diag"?(d+h)/o:h/c,g=Math.floor(u*e*2)%2===0?t:n,B=.93+l()*.12,p=(h*o+d)*4;A.data[p]=Math.min(255,g[0]*B),A.data[p+1]=Math.min(255,g[1]*B),A.data[p+2]=Math.min(255,g[2]*B),A.data[p+3]=255}a.putImageData(A,0,0),lt(a,o,c,i,.6)});return r.wrapS=r.wrapT=Je,r}function Vf(s,e){let t=document.createElement("canvas");t.width=s,t.height=e;let n=t.getContext("2d"),i=e*.47,r=s*.52,a=n.createLinearGradient(0,0,0,i);a.addColorStop(0,"#6f93c4"),a.addColorStop(.6,"#b9c4cf"),a.addColorStop(1,"#efd6a6"),n.fillStyle=a,n.fillRect(0,0,s,i);let o=Ys(11);for(let d=-10;d<s+10;d+=14+o()*18){let u=16+o()*26,f=14+o()*26;n.fillStyle=o()<.5?"#cbbfa8":o()<.5?"#9c9a94":"#e3ddcf",n.fillRect(d,i-f,u,f),n.fillStyle="#4b4b4f",n.beginPath(),n.moveTo(d-3,i-f),n.lineTo(d+u/2,i-f-8-o()*6),n.lineTo(d+u+3,i-f),n.fill(),n.fillStyle="rgba(60,70,80,0.55)";for(let g=0;g<2;g++)n.fillRect(d+3+g*u/2,i-f+5,u/4,f/4)}for(let d=0;d<9;d++)n.fillStyle=`rgb(${40+o()*30},${70+o()*30},${35+o()*20})`,n.beginPath(),n.arc(o()*s,i-8-o()*20,10+o()*16,0,Math.PI*2),n.fill();n.fillStyle="#5d564c",n.beginPath(),n.moveTo(0,i-60),n.lineTo(r-18,i-4),n.lineTo(r-18,i+2),n.lineTo(0,e),n.fill(),n.strokeStyle="rgba(30,26,22,0.6)",n.lineWidth=1;for(let d=-12;d<30;d++)n.beginPath(),n.moveTo(0,i-60+d*14),n.lineTo(r-18,i-1),n.stroke();n.fillStyle="#3c5a2c",n.beginPath(),n.moveTo(s,i-30),n.lineTo(r+20,i-3),n.lineTo(r+20,i+2),n.lineTo(s,e*.8),n.fill(),n.fillStyle="#8f8a82",n.beginPath(),n.moveTo(0,e),n.lineTo(r-18,i+2),n.lineTo(r+20,i+2),n.lineTo(s,e*.8),n.lineTo(s,e),n.fill(),n.fillStyle="#4e4d4c",n.beginPath(),n.moveTo(s*.08,e),n.lineTo(r-10,i+2),n.lineTo(r+12,i+2),n.lineTo(s*.98,e),n.fill(),n.strokeStyle="#d9d6cf",n.lineWidth=2;for(let[d,u]of[[s*.12,r-9],[s*.94,r+11]])n.beginPath(),n.moveTo(d,e),n.lineTo(u,i+2),n.stroke();n.fillStyle="#56524c";for(let[d,u]of[[s*.2,.9],[s*.83,.75],[s*.64,.5]])n.fillRect(d,i-90*u,3*u+1,100*u);let c=n.getImageData(0,0,s,e).data,A=document.createElement("canvas");A.width=s,A.height=e;let l=A.getContext("2d"),h=l.createImageData(s,e);for(let d=0;d<e;d++)for(let u=0;u<s;u++){let f=(u+.5)/s*2-1,g=(d+.5)/e*2-1,B=Math.hypot(f,g),p=.55+.45*B*B,C=Math.min(s-1,Math.max(0,Math.round((f*p+1)/2*s-.5))),D=Math.min(e-1,Math.max(0,Math.round((g*p+1)/2*e-.5))),m=(d*s+u)*4,E=(D*s+C)*4,S=1-.35*Math.pow(Math.min(1,B),3);h.data[m]=c[E]*S*.95,h.data[m+1]=c[E+1]*S*.98,h.data[m+2]=Math.min(255,c[E+2]*S*1.04),h.data[m+3]=255}return l.putImageData(h,0,0),A}var Ye={mirrorView:()=>De(256,256,(s,e,t)=>s.drawImage(Vf(e,t),0,0)),diag:()=>Bo("diag",2),band:()=>Bo("band",1),redWhite:()=>Bo("band",2,[200,30,28],[236,234,228],9),noParking:()=>De(256,256,(s,e,t)=>{let n=e/2,i=t/2,r=e/2;s.fillStyle="#eeeeea",s.beginPath(),s.arc(n,i,r,0,Math.PI*2),s.fill(),s.fillStyle="#c42020",s.beginPath(),s.arc(n,i,r*.965,0,Math.PI*2),s.fill(),s.fillStyle="#1d4c9c",s.beginPath(),s.arc(n,i,r*.79,0,Math.PI*2),s.fill(),s.save(),s.beginPath(),s.arc(n,i,r*.8,0,Math.PI*2),s.clip(),s.strokeStyle="#c42020",s.lineWidth=e*.1,s.beginPath(),s.moveTo(n-r,i-r),s.lineTo(n+r,i+r),s.stroke(),s.restore(),lt(s,e,t,11)}),pedestrian:()=>De(256,256,(s,e,t)=>{s.fillStyle="#f0f0ec",s.fillRect(0,0,e,t),s.fillStyle="#1f55a8",s.fillRect(6,6,e-12,t-12),s.fillStyle="#f4f4f0",s.beginPath(),s.moveTo(e/2,t*.1),s.lineTo(e*.9,t*.86),s.lineTo(e*.1,t*.86),s.closePath(),s.fill(),s.fillStyle="#151515";for(let n=0;n<4;n++)s.fillRect(e*(.3+n*.11),t*.76,e*.06,t*.06);s.beginPath(),s.arc(e*.5,t*.36,e*.045,0,Math.PI*2),s.fill(),s.lineCap="round",s.strokeStyle="#151515",s.lineWidth=e*.045,s.beginPath(),s.moveTo(e*.5,t*.43),s.lineTo(e*.47,t*.6),s.moveTo(e*.47,t*.6),s.lineTo(e*.4,t*.73),s.moveTo(e*.47,t*.6),s.lineTo(e*.57,t*.72),s.moveTo(e*.42,t*.52),s.lineTo(e*.5,t*.45),s.lineTo(e*.59,t*.53),s.stroke(),lt(s,e,t,13)}),stop:()=>De(256,222,(s,e,t)=>{let n=(i,r)=>{s.fillStyle=r,s.beginPath(),s.moveTo(i*1.7,i),s.lineTo(e-i*1.7,i),s.lineTo(e/2,t-i*2),s.closePath(),s.fill()};n(0,"#f0f0ea"),n(9,"#c8231e"),s.fillStyle="#f6f6f2",s.textAlign="center",s.textBaseline="middle",s.font=`bold 50px ${$e}`,s.fillText("\u6B62\u307E\u308C",e/2,t*.3),lt(s,e,t,17)}),crossingAhead:()=>De(256,256,(s,e,t)=>{let n=(i,r)=>{s.fillStyle=r,s.beginPath(),s.moveTo(e/2,i),s.lineTo(e-i,t/2),s.lineTo(e/2,t-i),s.lineTo(i,t/2),s.closePath(),s.fill()};n(0,"#1a1a1a"),n(8,"#f2c21b"),n(16,"#1a1a1a"),n(20,"#f2c21b"),s.fillStyle="#1a1a1a",s.fillRect(e*.3,t*.45,e*.36,t*.1),s.fillRect(e*.55,t*.37,e*.13,t*.18),s.fillRect(e*.34,t*.39,e*.05,t*.07);for(let i of[.36,.47,.6])s.beginPath(),s.arc(e*i,t*.58,e*.045,0,Math.PI*2),s.fill();s.fillRect(e*.27,t*.63,e*.46,t*.015),lt(s,e,t,19)}),intersectionName:()=>De(512,128,(s,e,t)=>{s.fillStyle="#e6e8ea",s.fillRect(0,0,e,t),s.fillStyle="#1d4a96",s.fillRect(4,4,e-8,t-8),s.fillStyle="#f5f5f2",s.textAlign="center",s.textBaseline="middle",s.font=`bold 60px ${$e}`,s.fillText("\u938C\u5009\u9AD8\u6821\u524D",e/2,t*.4),s.font="26px sans-serif",s.fillText("Kamakurakokomae",e/2,t*.8),lt(s,e,t,23)}),routeSign:()=>De(512,296,(s,e,t)=>{s.fillStyle="#e6e8ea",s.fillRect(0,0,e,t),s.fillStyle="#1d4a96",s.fillRect(5,5,e-10,t-10),s.strokeStyle="#f2f2ee",s.fillStyle="#f2f2ee",s.lineWidth=10,s.beginPath(),s.moveTo(40,t*.62),s.lineTo(e-40,t*.62),s.moveTo(e/2,t*.62),s.lineTo(e/2,t*.9),s.stroke();let n=(a,o)=>{s.beginPath(),s.moveTo(a,t*.62-20),s.lineTo(a+o*26,t*.62),s.lineTo(a,t*.62+20),s.fill()};n(36,-1),n(e-36,1),s.textBaseline="middle",s.font=`bold 44px ${$e}`,s.textAlign="left",s.fillText("\u938C\u5009",34,t*.3),s.textAlign="right",s.fillText("\u6C5F\u306E\u5CF6",e-34,t*.3),s.font="18px sans-serif",s.textAlign="left",s.fillText("Kamakura",36,t*.46),s.textAlign="right",s.fillText("Enoshima",e-36,t*.46);let i=e/2,r=t*.28;s.fillStyle="#f2f2ee",s.beginPath(),s.moveTo(i-46,r-40),s.lineTo(i+46,r-40),s.lineTo(i+46,r+14),s.lineTo(i,r+46),s.lineTo(i-46,r+14),s.closePath(),s.fill(),s.fillStyle="#1d4a96",s.beginPath(),s.moveTo(i-40,r-34),s.lineTo(i+40,r-34),s.lineTo(i+40,r+11),s.lineTo(i,r+39),s.lineTo(i-40,r+11),s.closePath(),s.fill(),s.fillStyle="#f2f2ee",s.textAlign="center",s.font="bold 36px sans-serif",s.fillText("134",i,r+2),s.font=`bold 13px ${$e}`,s.fillText("\u56FD\u9053",i,r-24),lt(s,e,t,29)}),cabinetSticker:()=>De(256,340,(s,e,t)=>{s.fillStyle="#f3f1ea",s.fillRect(0,0,e,t),s.strokeStyle="#d02420",s.lineWidth=6,s.strokeRect(6,6,e-12,t-12);let n=e/2,i=t*.33,r=e*.27;s.fillStyle="#1a1a1a",s.beginPath(),s.arc(n,i-r*.45,r*.14,0,Math.PI*2),s.fill(),s.lineCap="round",s.strokeStyle="#1a1a1a",s.lineWidth=11,s.beginPath(),s.moveTo(n,i-r*.28),s.lineTo(n-3,i+r*.2),s.lineTo(n-r*.3,i+r*.62),s.moveTo(n-3,i+r*.2),s.lineTo(n+r*.3,i+r*.6),s.moveTo(n-r*.35,i),s.lineTo(n,i-r*.2),s.lineTo(n+r*.35,i+r*.05),s.stroke(),s.strokeStyle="#d02420",s.lineWidth=14,s.beginPath(),s.arc(n,i,r,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(n-r*.7,i-r*.7),s.lineTo(n+r*.7,i+r*.7),s.stroke(),s.fillStyle="#c81f1b",s.textAlign="center",s.textBaseline="middle",s.font=`bold 40px ${$e}`,s.fillText("\u7ACB\u5165\u7981\u6B62",e/2,t*.7),s.fillStyle="#222",s.font=`bold 19px ${$e}`,s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916",e/2,t*.82),s.font=`15px ${$e}`,s.fillText("\u6C5F\u30CE\u5CF6\u96FB\u9244",e/2,t*.9),lt(s,e,t,31,1.5)}),cabinetLabel:()=>De(256,160,(s,e,t)=>{s.fillStyle="#f2f2ec",s.fillRect(0,0,e,t),s.fillStyle="#2f8a4a",s.fillRect(0,0,e,t*.3),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font=`bold 26px ${$e}`,s.fillText("\u8E0F\u5207\u5236\u5FA1\u7BB1",e/2,t*.15),s.fillStyle="#222",s.font=`18px ${$e}`,s.fillText("\u938C\u5009\u9AD8\u6821\u524D1\u53F7\u8E0F\u5207",e/2,t*.5),s.fillText("\u7570\u5E38\u6642\u9023\u7D61\u5148",e/2,t*.68),s.font="bold 18px sans-serif",s.fillText("0466-xx-xxxx",e/2,t*.85),lt(s,e,t,37,1.5)}),noticeMap:()=>De(256,352,(s,e,t)=>{s.fillStyle="#eef0ea",s.fillRect(0,0,e,t),s.fillStyle="#2d6a8e",s.fillRect(0,0,e,44),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font=`bold 26px ${$e}`,s.fillText("\u5468\u8FBA\u6848\u5185\u56F3",e/2,23);let n=Ys(41);s.fillStyle="#9cc8dc",s.fillRect(10,230,e-20,112),s.fillStyle="#e8e2c8",s.fillRect(10,214,e-20,18),s.fillStyle="#cfe0b8",s.fillRect(10,54,e-20,160),s.strokeStyle="#fafafa",s.lineWidth=9,s.beginPath(),s.moveTo(10,205),s.bezierCurveTo(90,200,170,212,e-10,196),s.stroke(),s.strokeStyle="#4b8a4e",s.lineWidth=4,s.beginPath(),s.moveTo(10,186),s.bezierCurveTo(90,182,170,192,e-10,178),s.stroke(),s.strokeStyle="#fafafa",s.lineWidth=6;for(let i=0;i<6;i++){let r=30+n()*(e-60);s.beginPath(),s.moveTo(r,186),s.lineTo(r+(n()-.5)*60,56),s.stroke()}for(let i=0;i<26;i++)s.fillStyle=n()<.5?"#e6d6b6":"#d8c8c0",s.fillRect(14+n()*(e-40),60+n()*110,10+n()*16,8+n()*12);s.fillStyle="#d43a2a",s.beginPath(),s.arc(e*.52,190,7,0,Math.PI*2),s.fill(),s.fillStyle="#333",s.font=`bold 12px ${$e}`,s.fillText("\u73FE\u5728\u5730",e*.52,172),lt(s,e,t,43,1.4),s.fillStyle="rgba(255,250,235,0.18)",s.fillRect(0,0,e,t)}),noticeManners:()=>De(256,352,(s,e,t)=>{s.fillStyle="#f4f2ea",s.fillRect(0,0,e,t),s.fillStyle="#c8322a",s.fillRect(0,0,e,44),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font=`bold 24px ${$e}`,s.fillText("\u304A\u9858\u3044",e/2,23);let n=["\u8E0F\u5207\u5185\u3067\u306E\u64AE\u5F71\u306F","\u304A\u3084\u3081\u304F\u3060\u3055\u3044","\u8ECA\u9053\u306B\u51FA\u306A\u3044\u3067","\u304F\u3060\u3055\u3044","\u30B4\u30DF\u306F\u6301\u3061\u5E30\u308A\u307E\u3057\u3087\u3046"];s.fillStyle="#222",s.font=`bold 17px ${$e}`,n.forEach((i,r)=>s.fillText(i,e/2+22,66+r*26+(r>1?8:0)+(r>3?8:0)));for(let[i,r]of[[70,"#c8322a"],[124,"#c8322a"],[182,"#2a64b0"]])s.strokeStyle=r,s.lineWidth=4,s.beginPath(),s.arc(30,i,17,0,Math.PI*2),s.stroke(),s.fillStyle="#333",s.fillRect(24,i-8,12,16),r!=="#2a64b0"&&(s.beginPath(),s.moveTo(18,i-12),s.lineTo(42,i+12),s.stroke());s.fillStyle="#555",s.font=`13px ${$e}`;for(let i=0;i<6;i++)s.fillRect(20,226+i*16,e-40-i%3*30,5);s.fillStyle="#2d6a8e",s.fillRect(0,t-28,e,28),lt(s,e,t,47,1.6),s.fillStyle="rgba(255,250,235,0.15)",s.fillRect(0,0,e,t)}),sosButton:()=>De(128,180,(s,e,t)=>{s.fillStyle="#eceae2",s.fillRect(0,0,e,t),s.fillStyle="#e8b414",s.fillRect(0,0,e,t*.3),s.fillStyle="#1a1a1a",s.textAlign="center",s.textBaseline="middle",s.font=`bold 20px ${$e}`,s.fillText("\u975E\u5E38\u30DC\u30BF\u30F3",e/2,t*.15),s.fillStyle="#b81c18",s.beginPath(),s.arc(e/2,t*.6,e*.26,0,Math.PI*2),s.fill(),s.fillStyle="#e03a30",s.beginPath(),s.arc(e/2-4,t*.6-4,e*.18,0,Math.PI*2),s.fill(),s.fillStyle="#222",s.font=`13px ${$e}`,s.fillText("\u62BC\u3057\u3066\u304F\u3060\u3055\u3044",e/2,t*.9),lt(s,e,t,41,1.5)}),polePlate:s=>De(64,192,(e,t,n)=>{e.fillStyle="#f0f0ea",e.fillRect(0,0,t,n),e.fillStyle="#1d4a96",e.fillRect(0,0,t,n*.22),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font=`bold 16px ${$e}`,e.fillText("\u6771\u96FB",t/2,n*.11),e.fillStyle="#111",e.font=`bold 17px ${$e}`,"\uFF2B\uFF2B\u9AD8\u6821".split("").forEach((i,r)=>e.fillText(i,t/2,n*(.32+r*.12))),e.font="bold 16px sans-serif",e.fillText(String(s),t/2,n*.92),lt(e,t,n,43+s,2)}),arrowLED:()=>De(128,96,(s,e,t)=>{let n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d");i.fillStyle="#fff",i.beginPath(),i.moveTo(e*.1,t/2),i.lineTo(e*.48,t*.1),i.lineTo(e*.48,t*.34),i.lineTo(e*.9,t*.34),i.lineTo(e*.9,t*.66),i.lineTo(e*.48,t*.66),i.lineTo(e*.48,t*.9),i.closePath(),i.fill();let r=i.getImageData(0,0,e,t).data;s.fillStyle="#000",s.fillRect(0,0,e,t);for(let a=3;a<t;a+=7)for(let o=3;o<e;o+=7){let c=r[(a*e+o)*4]>128;s.fillStyle=c?"#fff":"#0d0d0d",s.beginPath(),s.arc(o,a,2.6,0,Math.PI*2),s.fill()}}),speakerGrill:()=>De(64,64,(s,e,t)=>{s.fillStyle="#3a3c3e",s.fillRect(0,0,e,t),s.fillStyle="#0c0c0c";for(let n=6;n<t;n+=8)for(let i=6;i<e;i+=8)s.beginPath(),s.arc(i,n,2.2,0,Math.PI*2),s.fill()}),cabinetVent:()=>De(128,128,(s,e,t)=>{s.fillStyle="#b6b9b8",s.fillRect(0,0,e,t);for(let n=8;n<t-4;n+=10)s.fillStyle="#4d5050",s.fillRect(8,n,e-16,4),s.fillStyle="#dfe1df",s.fillRect(8,n+4,e-16,2);lt(s,e,t,47,2)})};var ue=Math.PI,te=(s=0,e=0,t=0)=>new P(s,e,t);function N(s=0,e=0,t=0,n=0,i=0,r=0,a=1){return new me().compose(te(s,e,t),new Ne().setFromEuler(new nt(n,i,r)),te(a,a,a))}var W=(...s)=>s.reduce((e,t)=>e.clone().multiply(t)),fe=(s,e,t)=>je(new ee(s,e,t),"box");function le(s,e,t,n=12,i=!1,r=0,a=ue*2){let o=new Pe(s,e,t,n,1,i,r,a),c=o.attributes.uv,A=2*ue*Math.max(s,e);for(let l=0;l<c.count;l++)c.setXY(l,c.getX(l)*A,c.getY(l)*t);return o}var un=(s,e,t=16,n=s)=>le(n,s,e,t).rotateX(ue/2);function ot(s,e,t,n=8){let i=e.clone().sub(s),r=i.length(),a=le(t,t,r,n);a.applyQuaternion(new Ne().setFromUnitVectors(te(0,1,0),i.normalize()));let o=s.clone().add(e).multiplyScalar(.5);return a.translate(o.x,o.y,o.z)}function Ct(s,e,t=4){let n=new Nt(s);return new on(n,Math.max(4,s.length*2),e,t,!1)}function jn(s,e,t,n=14){let i=[];for(let r=0;r<=n;r++){let a=r/n;i.push(s.clone().lerp(e,a).add(te(0,-4*t*a*(1-a),0)))}return i}function Wf(s){let e=new Si(s,24);e.computeBoundingBox();let t=e.boundingBox,n=e.attributes.position,i=e.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,(n.getX(r)-t.min.x)/(t.max.x-t.min.x),(n.getY(r)-t.min.y)/(t.max.y-t.min.y));return e}function Xf(s){return new mt(s,{depth:.012,bevelEnabled:!1,curveSegments:24}).translate(0,0,-.013)}var $n={circle:s=>new Ke().absarc(0,0,s,0,ue*2,!1),rect:(s,e)=>{let t=new Ke;return t.moveTo(-s/2,-e/2),t.lineTo(s/2,-e/2),t.lineTo(s/2,e/2),t.lineTo(-s/2,e/2),t.closePath(),t},invTri:s=>{let e=s*Math.sqrt(3)/2,t=new Ke;return t.moveTo(-s/2,e/3),t.lineTo(0,-2*e/3),t.lineTo(s/2,e/3),t.closePath(),t},diamond:s=>{let e=new Ke;return e.moveTo(0,s),e.lineTo(-s,0),e.lineTo(0,-s),e.lineTo(s,0),e.closePath(),e}},ei=class{constructor(){this.map=new Map}add(e,t,n){let i=t.index?t.toNonIndexed():t.clone();for(let r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new ne(new Float32Array(i.attributes.position.count*2),2)),i.clearGroups(),i.morphAttributes={},n&&i.applyMatrix4(n),this.map.has(e)||this.map.set(e,[]),this.map.get(e).push(i)}build(e,{cast:t=!0,receive:n=!0,dynamic:i=!1,name:r="props"}={}){let a=[];for(let[o,c]of this.map){let A=Qt(c,!1);if(!A){console.error("props: merge failed for",o.name);continue}A.computeBoundingSphere();let l=new re(A,o);l.castShadow=t,l.receiveShadow=n,l.name=`${r}:${o.name}`,i&&(l.userData.dynamic=!0),e.add(l),a.push(l)}return this.map.clear(),a}};function Pi(s,e,t,n,i){let r=new It(e,t,n.length);return n.forEach((a,o)=>r.setMatrixAt(o,a)),r.castShadow=r.receiveShadow=!0,r.name=i,r.computeBoundingSphere(),s.add(r),r}function $a(s){let e=new He;e.name="props",s.add(e);let t=(M,b,v)=>{M.repeat.set(1/b,1/b);let Q=ce.paintedMetal(16777215,.5);return Q.map=M,Q.name=v,Q},n=(M,b,v=.42)=>{let Q=oe(16777215,{rough:v,weather:{salt:.25,grime:.25},name:b});return Q.map=M,Q},i=M=>{let b=ce.lamp(M,.05);return b.color.set(2754309),b.roughness=.12,b},r=()=>{let M=ce.lamp(16742936,.04);return M.emissiveMap=a,M.color.set(657930),M.name="ledArrow",M},a=Ye.arrowLED(),o={diag:t(Ye.diag(),.7,"hazardDiag"),band:t(Ye.band(),.9,"hazardBand"),redWhite:t(Ye.redWhite(),.25,"redWhite"),yellow:ce.paintedMetal(14854672,.5),black:ce.paintedMetal(1447446,.5),hood:(()=>{let M=ce.paintedMetal(1184274,.55);return M.side=it,M.name="hood",M})(),dark:ce.paintedMetal(2895665,.45),signal:ce.paintedMetal(4540747,.5),galv:ce.galvanised(),steel:ce.paintedMetal(8225668,.5),cabinet:ce.paintedMetal(12567489,.48),white:ce.paintedMetal(15131868,.5),orange:ce.paintedMetal(14242844,.45),porcelain:oe(14276300,{rough:.25,weather:{grime:.3,salt:.2},name:"porcelain"}),insBrown:oe(5910044,{rough:.22,weather:{grime:.3},name:"insulatorBrown"}),pole:oe(11249308,{rough:.88,weather:{streaks:.6,grime:.45,moss:.15,salt:.25},name:"concretePole"}),concrete:ce.concrete(),cable:ce.cable(),copper:ce.copper(),mirror:ce.mirror(),lensOff:oe(1316888,{rough:.15,name:"lensOff"}),lampA:i(16718860),lampB:i(16718860),arrL:r(),arrR:r(),sigGreen:ce.lamp(1630384,22),sigRed:ce.lamp(16719888,22),streetLamp:ce.lamp(16763274,.6)};o.lampA.name="lampA",o.lampB.name="lampB",o.mirror.userData.weather=void 0;let c={noParking:n(Ye.noParking(),"sign:noParking"),pedestrian:n(Ye.pedestrian(),"sign:pedestrian"),stop:n(Ye.stop(),"sign:stop"),crossing:n(Ye.crossingAhead(),"sign:crossingAhead"),isect:n(Ye.intersectionName(),"sign:intersection"),route:n(Ye.routeSign(),"sign:route134"),sticker:n(Ye.cabinetSticker(),"sticker",.6),label:n(Ye.cabinetLabel(),"label",.6),sos:n(Ye.sosButton(),"sos",.5),grill:n(Ye.speakerGrill(),"grill",.7),vent:n(Ye.cabinetVent(),"vent",.5),plate:n(Ye.polePlate(17),"polePlate",.6)},A=new ei,l=new ei,h=new ei,d=[];function u(M,b){A.add(o.concrete,fe(.56,.25,.56),W(M,N(0,.025,0))),A.add(o.diag,fe(.3,.5,.3),W(M,N(0,.4,0))),A.add(o.black,fe(.34,.03,.34),W(M,N(0,.665,0))),A.add(o.diag,le(.06,.06,2.7,14),W(M,N(0,.65+1.35,0))),A.add(o.black,le(.068,.068,.06,14),W(M,N(0,3.33,0)));for(let Q of[-1,1])A.add(o.diag,fe(1.12,.16,.025),W(M,N(0,3.08,.085,0,0,Q*.64)));A.add(o.black,un(.035,.06),W(M,N(0,3.08,.1))),A.add(o.black,fe(.1,.12,.08),W(M,N(0,3.08,.04))),A.add(o.black,fe(.76,.07,.07),W(M,N(0,2.45,0)));for(let Q of[1,-1]){let T=W(M,N(0,2.45,0,0,Q>0?0:ue,0));for(let H of[-1,1]){let k=W(T,N(H*.265,0,0));A.add(o.black,un(.205,.02,28),W(k,N(0,0,.05))),A.add(o.dark,un(.125,.13,20),W(k,N(0,0,.125))),A.add(o.hood,le(.142,.142,.24,18,!0,ue/2,ue).rotateX(ue/2),W(k,N(0,0,.22)));let X=new at(.17,20,6,0,ue*2,0,.75).rotateX(ue/2).translate(0,0,-.17*Math.cos(.75));l.add(H<0?o.lampA:o.lampB,X,W(k,N(0,0,.19)))}let I=W(M,N(0,2.08,0,0,Q>0?0:ue,0)),L=new xe(.17,.12),U=L.clone(),F=U.attributes.uv;for(let H=0;H<F.count;H++)F.setX(H,1-F.getX(H));l.add(Q>0?o.arrL:o.arrR,L,W(I,N(-.1,0,.0665))),l.add(Q>0?o.arrR:o.arrL,U,W(I,N(.1,0,.0665))),A.add(o.dark,fe(.16,.16,.1),W(M,N(0,2.82,Q*.11))),A.add(c.grill,new xe(.13,.13),W(M,N(0,2.82,Q*.161,0,Q>0?0:ue,0)))}A.add(o.black,fe(.44,.17,.13),W(M,N(0,2.08,0))),A.add(o.black,fe(.46,.025,.17),W(M,N(0,2.175,0)));let v=W(M,N(b*.07,1.4,0,0,b*ue/2,0));A.add(o.white,fe(.18,.26,.1),W(v,N(0,0,.05))),A.add(c.sos,new xe(.16,.225),W(v,N(0,0,.101))),A.add(o.steel,ot(te(.075,.65,-.03),te(.075,2.4,-.03),.014),M)}function f(M,b){A.add(o.concrete,fe(.7,.25,.56),W(M,N(0,.025,0))),A.add(o.diag,fe(.42,.6,.36),W(M,N(0,.45,0))),A.add(o.yellow,fe(.46,.06,.4),W(M,N(0,.78,0))),A.add(o.black,fe(.12,.14,.1),W(M,N(0,.86,.2))),A.add(o.black,un(.03,.12),W(M,N(0,.92,.24)));let v=new He,Q=new P,T=new Ne,I=new P;W(M,N(0,.92,.3)).decompose(Q,T,I),v.position.copy(Q),v.quaternion.copy(T),e.add(v);let L=new He;L.rotation.z=1.5,v.add(L),d.push(L);let U=new ei,F=b-.18;U.add(o.band,le(.032,.044,F,12).rotateZ(-ue/2),N(.18+F/2,0,0)),U.add(o.black,un(.075,.1,18),N(0,0,0)),U.add(o.black,fe(.3,.1,.07),N(.12,0,0)),U.add(o.black,fe(.55,.05,.05),N(-.27,0,0)),U.add(o.dark,fe(.13,.26,.11),N(-.5,-.03,0)),U.add(o.dark,fe(.13,.26,.11),N(-.36,-.03,0)),U.add(o.black,le(.034,.034,.03,10).rotateZ(-ue/2),N(b+.005,0,0)),U.build(L,{dynamic:!0,name:"gateArm"})}u(N(-4.35,0,3.12),1),u(N(4.35,0,-3.12),-1),f(N(-4.2,0,2.45),3.95),f(N(4.2,0,2.45,0,ue,0),3.95),f(N(-4.2,0,-2.45),3.95),f(N(4.2,0,-2.45,0,ue,0),3.95);{A.add(o.concrete,fe(1.7,.5,.75),N(5.62,-.2,3.4));let b=(v,Q,T,I)=>(A.add(o.cabinet,fe(Q,T,I),N(v,.05+.08+T/2,3.4)),A.add(o.dark,fe(Q-.04,.08,I-.04),N(v,.09,3.4)),A.add(o.cabinet,fe(Q+.07,.04,I+.1),N(v,.13+T+.02,3.4+.02)),A.add(o.dark,fe(.006,T-.12,.006),N(v,.13+T/2,3.4+I/2+.003)),A.add(o.dark,fe(.025,.12,.03),N(v+Q*.38,.13+T*.55,3.4+I/2+.015)),A.add(c.vent,new xe(Q*.6,.22),N(v,.13+.25,3.4+I/2+.002)),.13+T);b(5.22,.72,1.42,.5),b(5.97,.62,1.1,.46),A.add(c.sticker,new xe(.27,.36),N(5.13,1.12,3.4+.252)),A.add(c.label,new xe(.3,.19),N(5.97,.95,3.4+.232)),A.add(o.steel,ot(te(5.4,.1,3.4-.2),te(5.4,-.25,2.6),.04),null),A.add(o.steel,ot(te(5.4,-.25,2.6),te(4,-.25,2),.04),null)}{let M=[],b=le(.03,.03,1.15,8);for(let[v,Q]of[[3,-.36],[-3.18,-.36]])for(let T of[-1,1]){let I=T*4.95,L=T*150;for(let U=I;Math.abs(U)<=150;U+=T*2)M.push(N(U,Q+.575,v));for(let U of[.32,.68,1.04])A.add(o.galv,ot(te(I,Q+U,v),te(L,Q+U,v),.022,8))}Pi(e,b,o.galv,M,"fencePosts")}{let M=T=>Oe(T)+2.6+1.6*(T-4)/116,b=-Me-Ge-.55,v=[],Q=[];for(let T=4.3;T<72;T+=.13)v.push(N(b,M(T)+.5,T));for(let T=4.3;T<72;T+=2)Q.push(N(b,M(T)+.55,T));Pi(e,le(.011,.011,1,5),o.galv,v,"wallRailBars"),Pi(e,le(.028,.028,1.1,8),o.galv,Q,"wallRailPosts");for(let T of[.08,1.02]){let I=[];for(let L=4.3;L<=72;L+=2)I.push(te(b,M(L)+T,L));A.add(o.galv,Ct(I,T>.5?.024:.016,8))}}{let M=[],b=[],v=hn-.22,Q=.2;for(let T=-150;T<=150;T+=3)M.push(N(T,Q+.52,v)),b.push(N(T,Q+1.06,v));Pi(e,le(.048,.05,1.04,10),o.galv,M,"seaRailPosts"),Pi(e,new at(.055,10,6,0,ue*2,0,ue/2),o.galv,b,"seaRailCaps");for(let T of[.55,.98])A.add(o.galv,ot(te(-150,Q+T,v+.05),te(150,Q+T,v+.05),.025,8));for(let T of[-2.4,-.8,.8,2.4])A.add(o.white,le(.09,.1,.8,12),N(T,.15+.4,-17.25))}{let v=[-140,-95,-50,-6.4,6.6,50,95,140],Q=Ti,T=Ti+.95,I=[];v.forEach((L,U)=>{let F=Math.abs(L)<10;A.add(o.concrete,le(.2,.22,.4,12),N(L,-.36-.1,2.45)),A.add(F?o.diag:o.galv,le(.085,.11,7.2,12),N(L,-.36+3.6,2.45)),A.add(o.galv,le(.095,.095,.05,12),N(L,-.36+7.2,2.45));let H=U%2?.2:-.2;A.add(o.galv,ot(te(L,6.3,2.45),te(L,6.3,H-.25),.032)),A.add(o.galv,ot(te(L,5.3,2.45),te(L,5.3,H+.05),.028)),A.add(o.galv,ot(te(L,5.32,2.45-.05),te(L,6.28,.6),.022));for(let k of[6.3,5.3])A.add(o.insBrown,un(.055,.28,12),N(L,k,2.45-.3));for(let k of[6.3,5.3])for(let X=0;X<4;X++)A.add(o.insBrown,un(.075,.02,12),N(L,k,2.45-.2-X*.065));A.add(o.insBrown,le(.04,.04,.22,10),N(L,6.15,H)),A.add(o.galv,ot(te(L,5.3,H+.05),te(L+.7,Q+.02,H),.012)),A.add(o.galv,ot(te(L,6.65,2.45),te(L,6.65,2.45+.45),.02)),A.add(o.porcelain,le(.05,.06,.16,10),N(L,6.75,2.45+.4)),I.push({x:L,st:H})});for(let L=0;L+1<I.length;L++){let U=I[L],F=I[L+1],H=F.x-U.x,k=.6*(H/45)**2+.03;h.add(o.copper,Ct([te(U.x+.7,Q,U.st),te(F.x+.7,Q,F.st)],.0075)),h.add(o.cable,Ct(jn(te(U.x,T,U.st),te(F.x,T,F.st),k,16),.008)),h.add(o.cable,Ct(jn(te(U.x,6.83,2.45+.4),te(F.x,6.83,2.45+.4),k*1.3+.1,16),.012));let X=Math.max(1,Math.round(H/5));for(let se=1;se<X;se++){let G=se/X,O=U.x+H*G,he=U.st+(F.st-U.st)*G,ae=T-4*k*G*(1-G);h.add(o.cable,ot(te(O,ae,he),te(O,Q,he),.003,4))}}}let g=0;function B(M,b,v={}){let Q=Ri(M,b),T=v.ang??0,I=N(M,Q,b,0,T,0),L=O=>.175-.075*(O+.5)/12.5;A.add(o.pole,le(.1,.175,12.5,16),W(I,N(0,5.75,0))),A.add(o.pole,le(.06,.1,.12,16),W(I,N(0,12.06,0)));let U=0;for(let O=2.5;O<10.4;O+=.45,U++){let he=U%2?.4:.4+ue,ae=L(O),Qe=te(Math.cos(he),0,Math.sin(he));A.add(o.galv,ot(Qe.clone().multiplyScalar(ae-.02).setY(O),Qe.clone().multiplyScalar(ae+.2).setY(O),.011,5),I)}A.add(o.galv,fe(.08,.08,1.8),W(I,N(0,11.35,0)));for(let O of[-1,1])A.add(o.galv,ot(te(0,10.85,0),te(0,11.32,O*.62),.014,5),I);let F=[];for(let O of[-.78,.78])A.add(o.porcelain,le(.045,.07,.16,10),W(I,N(0,11.47,O))),A.add(o.porcelain,le(.05,.05,.03,10),W(I,N(0,11.57,O))),F.push(te(0,11.6,O).applyMatrix4(I));A.add(o.porcelain,le(.045,.07,.16,10),W(I,N(0,12.2,0))),F.splice(1,0,te(0,12.3,0).applyMatrix4(I)),A.add(o.galv,fe(.07,.07,1),W(I,N(0,9.65,0)));let H=[];for(let O of[-.42,.42])A.add(o.porcelain,le(.04,.055,.12,10),W(I,N(0,9.75,O))),H.push(te(0,9.83,O).applyMatrix4(I));let k=te(0,7.35,.28).applyMatrix4(I),X=te(0,6.85,-.26).applyMatrix4(I);A.add(o.galv,fe(.06,.08,.3),W(I,N(0,7.4,.15))),A.add(o.galv,fe(.06,.08,.28),W(I,N(0,6.9,-.14)));for(let O of[7.4,6.9,9.65,11.35])A.add(o.galv,le(L(O)+.012,L(O)+.012,.06,16),W(I,N(0,O,0)));if(v.transformer){A.add(o.signal,le(.27,.27,.85,18),W(I,N(0,8.45,.55))),A.add(o.signal,le(.29,.29,.05,18),W(I,N(0,8.9,.55))),A.add(o.galv,fe(.08,.5,.35),W(I,N(0,8.45,.25)));for(let O of[-.12,0,.12])A.add(o.porcelain,le(.025,.035,.16,8),W(I,N(O,9,.55)));for(let O of[-.2,.2])A.add(o.porcelain,le(.03,.03,.3,8),W(I,N(O,10.4,.22)));for(let O of[-.2,.2])h.add(o.cable,Ct([te(O,10.25,.22),te(O*.7,9.6,.5),te(O*.5,9.05,.55)].map(he=>he.applyMatrix4(I)),.008))}if(v.coil){for(let[O,he]of[[7,.32],[6.75,.26]]){let ae=new rn(he,.014,5,28);A.add(o.cable,ae,W(I,N(0,O-he*.4,.45,.25,0,.2)))}A.add(o.cable,Ct([te(.16,9.6,.05),te(.17,6,.05),te(.17,2.6,.05)].map(O=>O.applyMatrix4(I)),.022),null),A.add(o.galv,le(.04,.04,2.2,8),W(I,N(.18,1.5,.05)))}if(v.streetLight){let O=v.streetLight;A.add(o.galv,Ct([te(0,7.6,0),te(O*.7,8,0),te(O*1.6,8.05,0)].map(he=>he.applyMatrix4(I)),.035,8)),A.add(o.steel,fe(.55,.1,.24),W(I,N(O*1.75,8.02,0))),A.add(o.streetLamp,new xe(.42,.16).rotateX(ue/2),W(I,N(O*1.75,7.965,0)))}let se=v.plateAng??0,G=L(2.2)+.006;return A.add(c.plate,new xe(.11,.33),W(I,N(Math.sin(se)*G,2.2,Math.cos(se)*G,0,se,0))),g++,{hv:F,lv:H,c1:k,c2:X}}let p=(M,b,v,Q=1)=>{let T=M.distanceTo(b);h.add(o.cable,Ct(jn(M,b,(.016*T+.08)*Q,Math.max(8,Math.round(T/2.5))),v))},C=(M,b,v)=>{let Q=M.distanceTo(b),T=Math.max(12,Math.round(Q/1.2)),I=jn(M,b,v,T),L=I.map(se=>se.clone().add(te(0,-.07,0)));h.add(o.cable,Ct(I,.006)),h.add(o.cable,Ct(L,.042,7));let U=new Nt(L),F=Math.round(Q/.45),H=[],k=b.clone().sub(M).setY(0).normalize(),X=te(-k.z,0,k.x);for(let se=0;se<=F*8;se++){let G=se/(F*8),O=se/8*ue*2,he=U.getPointAt(G);H.push(he.add(X.clone().multiplyScalar(Math.cos(O)*.05)).add(te(0,.03+Math.sin(O)*.07,0)))}h.add(o.cable,new on(new Nt(H),H.length,.0035,3,!1))},D=(M,b,v=1,Q=!1)=>{for(let T=0;T<3;T++)p(M.hv[T],b.hv[T],.011,v);for(let T=0;T<2;T++)p(M.lv[T],b.lv[T],.013,v*1.15);Q?C(M.c1,b.c1,.05*M.c1.distanceTo(b.c1)+.1):p(M.c1,b.c1,.03,v*1.35),p(M.c2,b.c2,.02,v*1.25)};{let M=[-130,-97,-63,-30,4.4,38,72,106,140].map(F=>({x:F,p:B(F,4.6,{transformer:F===-30||F===72,coil:F===4.4,plateAng:F===4.4?-ue/2:0})})),b=[-120,-82,-44,-4.6,34,72,110].map(F=>({x:F,p:B(F,-4.4,{transformer:F===34,streetLight:F===-4.6?1:0,plateAng:0})}));for(let F of[M,b])for(let H=0;H+1<F.length;H++)D(F[H].p,F[H+1].p,1,F===b);let v=M.find(F=>F.x===4.4).p,Q=b.find(F=>F.x===-4.6).p;for(let F=0;F<3;F++)p(v.hv[F],Q.hv[2-F],.011,.8);p(v.c1,Q.c1,.032,1.2),p(v.lv[0],Q.lv[1],.013,1);let T=6.3,I=9.5,L=Oe(I)+.1;A.add(o.galv,le(.05,.065,6.2,10),N(T,L+3.1,I)),A.add(o.galv,fe(.05,.05,.5),N(T,L+5.9,I));for(let[F,H,k,X]of[[v.lv[0],-.2,.01,3.5],[v.lv[1],.2,.01,3.2],[v.c2,0,.012,2.6]]){let se=te(T,L+5.95,I+H),G=F.distanceTo(se);h.add(o.cable,Ct(jn(F,se,.06*G*X/3,12),k))}let U=M.find(F=>F.x===-30).p;for(let[F,H]of[[-22,8.2],[-36,8.6]]){let k=te(F,5.2,H);h.add(o.cable,Ct(jn(U.lv[0],k,.5,12),.009))}}{let v=N(4.32,Ri(4.32,6.3),6.3,0,-.38,0);A.add(o.concrete,le(.09,.1,.12,12),W(v,N(0,.02,0))),A.add(o.orange,le(.038,.038,2.78,12),W(v,N(0,1.39,0))),A.add(o.redWhite,le(.041,.041,.5,12),W(v,N(0,1.15,0))),A.add(o.orange,le(.042,.042,.04,12),W(v,N(0,2.8,0))),A.add(o.orange,fe(.08,.16,.12),W(v,N(0,2.56,.05)));let Q=W(v,N(0,2.56,.12)),T=Math.asin(.3),I=new at(1,36,6,0,ue*2,0,T).rotateX(ue/2).translate(0,0,-Math.cos(T)),L=I.attributes.position,U=I.attributes.uv;for(let H=0;H<L.count;H++)U.setXY(H,L.getX(H)/.6+.5,L.getY(H)/.6+.5);let F=new ge({color:723981,emissive:16777215,emissiveMap:Ye.mirrorView(),emissiveIntensity:1.5,roughness:.06,metalness:0});F.name="mirrorView",A.add(F,I,Q),A.add(o.orange,new rn(.308,.024,8,40),W(Q,N(0,0,.01))),A.add(o.orange,un(.31,.06,32,.27),W(Q,N(0,0,-.03))),A.add(o.orange,le(.335,.335,.1,24,!0,ue/2+.5,ue-1).rotateX(ue/2),W(Q,N(0,0,.04)))}function m(M,b,v,Q,T){let I=Ri(M,b),L=N(M,I,b,0,v,0);A.add(o.concrete,le(.08,.09,.12,10),W(L,N(0,.02,0))),A.add(o.galv,le(.03,.03,Q,10),W(L,N(0,Q/2,0))),A.add(o.galv,new at(.032,10,5,0,ue*2,0,ue/2),W(L,N(0,Q,0)));for(let U of T){let F=W(L,N(0,U.y,.045));A.add(o.galv,Xf(U.shape),F),A.add(U.mat,Wf(U.shape),W(F,N(0,0,.002)));for(let H of[-U.clamp,U.clamp])A.add(o.galv,fe(.08,.035,.05),W(L,N(0,U.y+H,.015)))}}m(-4.25,9.6,0,2.75,[{shape:$n.circle(.3),mat:c.noParking,y:2.4,clamp:.15}]),m(-4.15,6.8,0,2.9,[{shape:$n.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]),m(-4.4,34,0,2.6,[{shape:$n.diamond(.43),mat:c.crossing,y:2.15,clamp:.18}]),m(4.4,40,0,2.6,[{shape:$n.diamond(.43),mat:c.crossing,y:2.15,clamp:.18}]),m(9.4,-17.55,0,2.9,[{shape:$n.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]),m(5.6,-5,ue,2.9,[{shape:$n.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]);{let M=[n(Ye.noticeMap(),"notice:map",.5),n(Ye.noticeManners(),"notice:manners",.5)];[[3.9,5.35,-.1],[4.25,3.95,.05]].forEach(([b,v,Q],T)=>{let I=N(b,Ri(b,v),v,0,Q,0);for(let L of[-.24,.24])A.add(o.galv,fe(.05,2.05,.05),W(I,N(L,1.02,0)));A.add(o.steel,fe(.6,.8,.04),W(I,N(0,1.55,.03))),A.add(M[T],new xe(.54,.74),W(I,N(0,1.55,.052))),A.add(o.steel,fe(.64,.04,.09),W(I,N(0,1.97,.04)))})}function E(M,b){A.add(o.signal,fe(1.2,.38,.14),M),A.add(o.signal,fe(1.26,.44,.02),W(M,N(0,0,-.08))),[-.4,0,.4].forEach((v,Q)=>{let T=Q===b?Q===0?o.sigGreen:o.sigRed:o.lensOff;A.add(T,new Kt(.13,24),W(M,N(v,0,.072))),A.add(o.hood,le(.155,.155,.12,16,!0,ue/2,ue).rotateX(ue/2),W(M,N(v,0,.13)))}),A.add(o.galv,fe(.06,.3,.06),W(M,N(0,.33,-.02)))}function S(M,b=!0){A.add(o.signal,fe(.32,.64,.18),M),A.add(b?o.sigRed:o.lensOff,new xe(.24,.24),W(M,N(0,.16,.091))),A.add(b?o.lensOff:o.sigGreen,new xe(.24,.24),W(M,N(0,-.16,.091)));for(let v of[.16,-.16])A.add(o.hood,le(.15,.15,.1,12,!0,ue/2,ue).rotateX(ue/2),W(M,N(0,v+.02,.13)))}function R(M,b,v){A.add(o.concrete,le(.2,.22,.2,12),N(M,.05,b)),A.add(o.galv,le(.09,.12,v,14),N(M,v/2,b)),A.add(o.galv,le(.1,.1,.04,14),N(M,v,b))}{R(-6.7,-4.75,6.2),E(N(-6.7-.2,4.7,-4.75,0,-ue/2,0),0);let v=5.7,Q=-4.75;R(v,Q,6),E(N(v+.2,4.6,Q,0,ue/2,0),0);let T=9,I=-17.75;R(T,I,6),A.add(o.galv,ot(te(T,5.6,I),te(T,5.6,I+4.2),.065,10)),E(N(T,5.25,I+3.6,0,ue/2,0),0),S(N(T,2.75,I+.2),!0);let L=26,U=-17.8;R(L,U,6.9),A.add(o.galv,ot(te(L,6.6,U),te(L,6.6,U+6),.1,12)),A.add(o.galv,ot(te(L,6.15,U),te(L,6.15,U+5.6),.05,10));let F=N(L+.08,5.65,U+4,0,ue/2,0);A.add(o.galv,fe(2.66,1.56,.05),W(F,N(0,0,-.03))),A.add(c.route,new xe(2.6,1.5),W(F,N(0,0,.001)))}for(let M=-116;M<=140;M+=32)A.add(o.concrete,le(.18,.2,.15,12),N(M,.15+.02,-17.6)),A.add(o.galv,le(.065,.09,7.8,12),N(M,.15+3.9,-17.6)),A.add(o.galv,Ct([te(M,.15+7.6,-17.6),te(M,.15+8.15,-17.6+.6),te(M,.15+8.25,-17.6+1.6),te(M,.15+8.2,-17.6+2)],.045,8)),A.add(o.steel,fe(.3,.12,.62),N(M,.15+8.16,-17.6+2.2)),A.add(o.streetLamp,new xe(.24,.5).rotateX(ue/2),N(M,.15+8.095,-17.6+2.2));A.build(e,{name:"props"}),l.build(e,{dynamic:!0,name:"propsLamp",cast:!1}),h.build(e,{cast:!0,receive:!1,name:"wires"});let x=(M,b,v)=>M+(b-M)*v,_=[0,0],w=[0,0],y=1.5;return{update(M,b){let v=!!b?.alarm,Q=Math.floor(M/.6)%2,T=v&&Q===0?1:0,I=v&&Q===1?1:0;_=[x(_[0],T,.6),x(_[1],I,.6)],o.lampA.emissiveIntensity=.05+50*_[0],o.lampB.emissiveIntensity=.05+50*_[1];let L=v&&b?.fromLeft?1:0,U=v&&b?.fromRight?1:0;w=[L,U],o.arrL.emissiveIntensity=.04+16*w[0],o.arrR.emissiveIntensity=.04+16*w[1],y=(1-ln.clamp(b?.gate??0,0,1))*1.5;for(let H of d)H.rotation.z=y}}}var eA=[["rim",0,1803,10818,9903],["black",30624,4478,57492,20637],["tyre",98768,288,100496,1422],["paint",103340,979,109214,4320],["glass",117856,183,118954,906],["lampGlass",120768,522,123900,2712],["chrome",129324,97,129906,363],["lampBack",130632,150,131532,612],["tailRed",132756,42,133008,123],["lampWhite",133256,75,133706,342],["rubber",134392,318,136300,1191],["plate",138684,24,138828,87]],tA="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DQVMAUIDDgVRAS4DKgVDAS4DHAVBAS4DMgVTAS4DLQVhAT8DFgViAS8DKAVjAS8D/wQCAUADCAX/AC4D+gQKAS4D4wQfAUID9wQOAUED7gTFADsD2AQPAUEDAAUgAUED+gQYAS4DFQUCAS8DHAUXAS8DFwUfAUADxwQ4AUIDzgQqAUID0AQsASUD7wQhASUDHAUJAT8DCQUjAS4DxAT+AD8DdAQiAToDoATeADsDswQTAT8DtQQJAS4DvgQiAUED1wQYAUEDyQQ7ASUDwwQjAS4D1gQYAS4D0QQCAS8D2gQkASUDwgRWAUEDugRiAS4DwgRWAS4DvQREAUEDoQRcAS8DowRGAS4DnARTAT8DpgRDAUADrwRAAS4DOQWoAUQDOgWfATsDTQWvATQDXAXDAS4DdwXuAUMDZgXKASADcQV+ATQDWQWhAfoCXAVmATsDQAW5AfoCxwWkAUEDogXfATADhAX9AUIDfgWtAZYCVQXWAZYCjwWUAR8DQwXiAR0DhwX6AYQCrgXQAYQCrgXQAXMCygWeAXMCegX2AUEDZwX8AUYDhAX9ATADQQXXAS4DLwW4AUMDYgUVAjADaAURAoQCbQVgAUMDewVeATQDywV+AUADkwVmAS4DngVmAR4DewUiATQDfAU1AfoCewVYAfoCbQWEAfoC1wVyAUED2gUcAUID3AVTATADnwUjAZYCogVAAR8DnAVsAZYC2QVnAXMC2QVnAYQC3AUtAYQC0QWMAYQCywUDAUADwAWMAUYDawV0AUYD0QWMATADYQV5ATkDvQWVAT4DiAWGAS4DZgUMAUMDZgUbAUQDWgUJATkDtwXqADsDiAX6AC4DkQX0AB4DcQUCATQDTQXRADQDYAXpAPoCdgUSAfoCrgWxADAD0QX0ADADuAXAAEIDzwXuAEIDZwW5ABsDhgXfAJYC1gUHAXMCuAXBAHMCygXjAIQCvQXzAEYDngUbAR0DcQUhAUMDbAUnATkDlgUaASwDwgUMATsDMAXIAEQDMgW+ADQDQgWmACwDYgWDAEQDXgWCADwDfQV+AEIDRAWfAB4D/ASuADMDRAXWAEQDIQW3APoCQAXIAPoCIQWQAJYCIgWPAB8DaAVwAHMCRgVeAIQCDgVPAHMCeAV6AIQCVQVlAEIDNAVYADADfQV+ADADYQWzAJYCewWQAD4DXgW7ACwDlQWTAHMClQWTAIQC1wSrADQD1wSPACwD3QS0AEQD1QS1ADcD3wRhAEUD1gRmADkD4wRUAEED8QRhAEUD1ASIAB4DugSzAPoC6ASrAPoCjASfAB4DywSJAJYCoQSVAJYC+wRNAIQCwgRPAIQC1QRNAHMCiwRfAHMCzgRNAEIDcwSBADsD9AS1AEQD/ASIAB4D+QSSAC4DwARPADAD6ARLADAD9wRcAD4DAgVNAEIDlATZAEMDoATQAEMDdAS9AC4DgwTRADQDjATfADkDaQTyAPoCfwTXAPoCCQTcAEEDUwR+AEIDVQSQAD4DOQSVADADSgTfAJYCPwTxAB8DawS3AB4DZQS9AJYCLgSiAHMCSQSGAIQCGATBAIQCaARwAHMCDgTuAEEDXASWAEMDcQSGAEMDngS+ADQDjgSmACwDewRlADADeQRmAIQCaAQXAUYDdAQbATsDWwQhAUMDDgQHAUMDMgQbAR0DBgT9AEEDOgQaASwDVQReATQDVwQdAfoCVQQiATQDXwQCATQD9AMtAUID+wMDATADNAQVAZYC9AMtAXMC+gMHAYQC9ANTAYQCBgTjAHMCLwRPAZYCDgR1ATsDLgROAR8D/QOFAUEDGwTvAEMDRQT5ACwD9AMtATADYwQHAUMDDwTPADADbARtAUQDdARfAToDdgR3ATkDXAR9ATMDRQSIASwDGwSRAUMDGQSWATsDCASPAUEDPgSOASADaQSOAfoCVQRYAfoCGATAAUIDOQTsATADBASaATADSQSiAR8DQwSUAZYCMwRmASAD/wOMAXMCDgSvAXMCLgTfAXMCDgSvAYQCLgTfAYQCawTJAR4DOgRnASwDWwRgAUMDDgR6AUMD+QNyATADnQS1AUYDngTDATQDbgT9AUQDjwTXAS4DrwTKAfoCfwSpAfoCbgQVAjADWAQGAnMCaAQRAoQCewTWAZYCWgTvAUMDcgTGASwDgwSvATQDjwSoAUMDlgSfATsDXATgATQD+QTVAcz89QQhAr38+QTyAdT86AQ1Ar787gQlArv8/QT5AeP8+gQgAsX8MgXDAcz8/wTTAQb9KQWsAcX88gSMAcH87gS7AcX8OgWfAcX87QRpAb/8+gR2AdL8+wR2Ab/84wRgAdv8DQVRAb/8AAVVAdv83wRrAdH8+ASEAdH86ASNAdL85QRiAb78xQTRAQb91wTVAcz86AQ1AtD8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4AR+ALr84AR5ALr8XgT1Abr8AAABAAIAAwAEAAUABgAHAAMACAADAAcACQAKAAcACwAMAAkADQALAA4ACwAPAA4AEAARABIACwAQAA8AEAASAA8ACQAHABAAEwAOAA8AEwAPABIAEAALAAkACwANABQAEAAHABEAAwAFABUAFgAXABgAGQAaABsAGwAaABwAGwAWABkAFwAdAAEAGAAXAAEABgAYAAEAHgAfACAAAAAeACAAAAAGAAEAIAAfAAcAIAAHAAYAAAAgAAYAFgAYACEAAgABAB0AHwAiAAcAHgACACMAFQAFACQAJQAVACIAJgAiABUAJwARAAcAJwAHACIADQAoABQADQApACcADQAnACgADQAOACoADQAqACkAEwASABEAJwApABMAEwAqAA4AEwApACoAEwARACcAKwACAB0AKwAsAC0ALgAhAC8AGQAwADEAGgAZADEAMAAZAC4ALgAZACEAAgArACMALwAjACsALwAyACMAKwAzACwAIwAyACUAKwAdADMAHgAiAB8AHgAlACIAJQAeACMAAAACAB4ABgADACUAAwAVACUAGAAGACUAGAAlADIAIQAyAC8AIQAYADIAFgAhABkANAA1AAoADAA2ADcANAA4ADkAOgA0ADkAOQA7ADwAOQA8AAwAOQAMADoAFAA9AD4APgA2AAwADAA8AAkACQA8AD8APwA7AAkACgA7ADgACgA4ADQAOwA/ADwAOwAKAAkAQABBAEIAQwBEAEAADAA3AEUANwBBAEAARABGAEcAQABFADcARgBIAEkASQBKAEcASQBHAEYASABGAEQARwBLAEQARABLAEUARABFAEAAOgBMADQARQBLAAwASwA6AAwASwBKAEwASwBHAEoATABKAEkATABJAEgATAA6AEsATQBOAE8ATwBQAFEAQgBSAE0AUwBUAFIAUgBCAFMAQgBVAFYAVwBRAFUAQgBXAFUAVwBPAFEAWABWAFEAUQBWAFUATwBXAE0AVwBCAE0ARABZAFoARABaAEgAVgBYAEMAWQBYAFsAWQBbAFAAQgBBAFMAWQBQAE8AQwBYAFkAUABbAFgAWQBEAEMAVgBDAEIAKABcAD0AKAAnAF0AVABcACgAKABdAF4AKABeAF8AYABhAGIAYwBgAGIAXQBjAF4AYwBiAGQAZABfAF4AZABeAGMAYwBdAGAAYABdACcAXwBSACgAUgBfAGQAUgBkAE0ATQBkAGIAUgBUACgATQBiAGEAZQBmAGcAaABpAGoAaABqAAgAZgBrAGgAbABoAGsAbQBuAG8AcABxAHIAcwB0AHUAcwB1AHYAZQB1AGYAdQBrAGYAdABrAHUAZgBoAAgAbwB2AHUAbwAdAHYAdwBnAHgAeQB3AHgAeQB4AHAAdwB1AGUAZQBnAHcAdAB6AGsAcwB2AHsAAwAIAAQAfAAIAHoABwBrAHoABwAKAGsAegAIAAcABAAIAGoAHQB9ADMAFgB4ABcAcQBwABwAHABwABsAGwB4ABYAewAdABcAbwBuAB0AcwB8AHoAcwB+AHQAfgB6AHQAcwB6AH4AfABmAAgAcwAXAHwAcwB7ABcAZgB8AGcAZwB8ABcAeABnABcAeAAbAHAAdgAdAHsAfQAdAG4AfwCAADUANQCBAIIAggB/ADUAgQA1AIMANACEADUAggCFAIYAhwCIAIkAigCLAIwAjQCLAIoAjgCLAI0AiACHAI8AhgB/AIIAhQCCAI8AhwCFAI8AjwCCAIEAjwCBAJAAkQCNAIoAiQCSAIcAbACAAJMAhgCAAH8AaABsAGkAawAKAGwAgABsAAoANQCAAAoAbACDAJQAbACUAGkAlQCQAIEAlQCBAJMAbwCWAJcAbwCXAG0AeQCVAHcAjQByAI4AjQBwAHIAcACNAHkAdQB3AJUAdQCVAJgAhwCSAJYAmACHAHUAdQCHAG8AhQCYAIYAhQCHAJgAkwCAAIYAmACTAIYAgQCDAJMAgwBsAJMAmACVAJMAlgBvAIcAlQCRAJAAeQCRAJUAkQB5AI0AlgCSAJcAmQCaAJsAnACdAJ4AnwCgAKEAmgCZAJ8AogCfAJkATACZADQAowCkAJ0ApQCmAKMAowCnAKUAigCoAKkAqgCKAKkAqwCsAKkArQCrAKgAqACrAKkAnQCkAJ4AnACuAJsAnACaAJ0AmwCuAJkAnACbAJoAnQCaAK8AsACvALEAsACxAKoAsACqAKkArgCEAJkAsgCEALMAswCEAKQApAC0ALMAgwCyAJQAsgChAJQAtQCyALMANQCEAIMAgwCEALIANACZAIQAtgCuAJwAsgCfAKEAtACvALUAiACkAKMAowCmAIkAowCJAIgAkQCxAJAAkACxALQArwC0ALEAqACKALcAqAC3AK0ArQC3AIwAtwCKAIwAigCxAJEAiACPAKQAtACkAI8AtACPAJAAnACkALYAtgCEAK4AnACeAKQAtgCkAIQAtAC1ALMAmgCyALUAmgCfALIArwCaALUAsQCKAKoAuAC5ALoAuwC4ALoAuwC8AL0AuwC+ALwAvAC+AL8AwADBAMIAvgC6AMIAugDAAMIAwwC6AEgASAC6ALkAxADFAMYAvQDEAMYAxwC/AMgAvwDJAMgAygDLAMwAygDMAKkAzADHAMgAzQC8AL8AvQDGAM4AzwC4ALsAuwC6AL4AyQC/ANAA0AC/AL4AvQC8AMQA0QCiALkAzwC9ANIAzwDSANAA0gDJANAAnwCiAKAAmQC5AKIATAC5AJkATABIALkA0QC5ALgAogDCAMEAogDBAKAAvQDOAKcApwDOAKUAsADJAK8AygCpAKwAvQCdANIArwDSAJ0A0gCvAMkAzwDQAKIAvQCnAKMAvQCjAJ0AzwDRALgAuwC9AM8A0QDPAKIAvgDCAKIAvgCiANAAsADIAMkAyACwAMwAsACpAMwAWgDTANQA1QDWANcA1QDYANkA1QBaANgA2gDbAFoA3ADaAFoAWgDbAN0A3gDfAOAA3wDhANcA4ADiAOMA3gDgAOMA5ADZAOUA5gDnAOgA5wDmAOkA5ADfANkA2QDfANYA1QDqAOsA3gDhAN8A6wDTANUA0wDrANQA1gDVANkA6gDVANcA1QDTAFoA5QDZAOwA5QDsAOkA5QDpAOYA1wDWAN8AwwDrAM0AzQDtAO4AwADdAMEA7gDAAMMAugDDAMAASABaAMMA1ADDAFoAwABaAN0AxADhAMUAvwDHAO0A6QDMAMsA5wDpAMsAzADpAMcAxAC8AM0A4QDEAM0AvwDtAM0A4QDNANcAzQDuAMMA6gDNAOsA6wDDANQA1wDNAOoA2ABaAMAA2ADAAO4A2QDYAO4A2QDuAO0AxwDsANkAxwDZAO0A7ADHAOkA4QDeAMUAxQDeAOMA7wDwAPEA8gDzAPQA8gD0APUA8QDwAPUA8ADyAPUATgDwAE8A9QD0APYA9wD4APkA+gD7APwA/QD+AP8A/QD/AAABAQHvAAIBAwECAfsAAgHvAPsA7wDxAPsABAHvAAEB7wAEAQUBBQEEAfAABQHwAO8A/ADxAAYB/AD7APEAAgH3AAEBBwEDAfsABwH7APoABwH6AAABBwEAAf8A9wD5AAgB3ADwAAQB2gDcAAYB3AAJAQYBCgH8AAYB2wDaAPYAWgBZANwAWQBPAPAAWQDwANwA2gD1APYA3wAIAeAACAHiAOAA5ADlAPwA/QAAAegAAAHmAOgA5gD6AOUACwHfAAoB5AD8AN8ACwEKAQEBCwEBAfcABAEBAQoBBAEKAQkBCQHcAAQBCQEKAQYBBgHxANoA8QD1ANoA3wALAQgBCAELAfcA5QD6APwA+gDmAAAB/AAKAd8A4gAIAfkADAENAQ4BDwEQAQ4BEQESARMBEQEQARQBFQEPAQ4BFQEOAQ0BYQANAU0AYQAVAQ0BDwEWARcBGAECARkBGQECARMBGAEZARoBGAEaARsBHAEdAR4BHAEeAR8BIAEhAR4BIgEjARIBFAEiARIBIwEZARIBEwECASQBEQEUARIBEQEOARABEQEMAQ4BJQEQASYBJQEUARABIQEiARQBIQEUAScBJwEUASUBIQEnAR4BEwESARkBTgAoASYBJgHyAE4A8ABOAPIATQANAU4A8gAPARcB8gAXAfMAAgH4APcABwEnAQMBAwEnASUBHgH/AB8BHwH/AP4AHwH+ABwB/wAnAQcBAwElAQIBAgElASQBJAElASYBEQEoAQwBEQEkASgBKAFOAA0BKAENAQwBEwEkAREBJAEmASgBJgEQAfIAEAEPAfIAJwH/AB4BAgEYARsBAgEbAfgAKQEqASsBLAEtAS4BLwEwASsBJwAqAWAAYQAqARUBYAAqAWEAKwEwATEBMgEzATQBMgE0ATUBNgEuATcBOAE5AToBOQE4ASABOwE5ASABMgE1ATwBMgEsATMBPQE+ASkBPwE9ATIBKQE+ASoBPQEsATIBLAErAS0BLAEpASsBPQEpASwBNwEuAS0BNwEtAUABPgEVASoBFgEVAUABPwEyASMBFgExARcBDwEVARYBPgE9AT8BFgErATEBGQE8ARoBQQE3ASIBIQFBASIBIAEdATsBIAEeAR0BIAFBASEBMgEZASMBNwEjASIBNwFAASMBIwFAAT4BPgFAARUBPwEjAT4BLQErARYBLQEWAUABQQE2ATcBNgFBATgBQQEgATgBGQEyATwBQgFDAUQBFQAkACYAQwFFASYAIgAmAEUBJwAiAEUBJgAkAEYBLQAsAEcBLwBEAS4ASAFJATAASQFKATEASQExADAASwFKAUkBTAErAC0ALwArAEQBRAErAEwBQgFEAUwBTQFOAU8BTQFPAUIBTwFQAUUBTQFCAUwBUQFNAUwBTwFFAUMBQgFPAUMBRAFDAVIBLgBEAVMBLgBTAUgBLgBIATAAUAFUAUUBLwFGATABUgEvAVQBKgEvASsBJwBFASoBVAEvASoBVAEqAUUBLwEmAEYBVQFEAVIBNgFTAVUBNgFVAS4BSAE6AUsBSQFIAUsBSAE4AToBOAFIAVMBOAFTATYBLgFVAVEBLgFRASwBLQBRAUwBLQBHATMBUQFSAVQBUQFVAVIBUQEzASwBTgFQAU8BTQFRAU4BTgFUAVABUQFUAU4BUgFDAS8BQwEmAC8BUQEtADMBUwFEAVUBNAEzAUcBCwAUAAwAPQAUACgAQABCAEMADAAUAD4AOAA7ADkAUABYAFEAVgFXAVgBWQFXAVoBWwFcAV0BWwFeAVoBWQFfAWABYQFiAVkBYwFkAWUBZgFnAWgBZQFpAWoBawFkAWMBYgFsAW0BZQFkAWwBawFtAWwBawFsAWQBbAFiAWUBYgFpAWUBZQFqAWMBVwFZAWIBWAFXAWIBbgFvAXABbwFuAXEBcgFzAXQBdQFyAXQBVgFaAVcBWwFdAV4BVgF2AVsBXAFxAXcBbwFcAXgBVgFYAXYBWwFaAVYBXgF5AVoBbwFxAVwBXgFdAXcBXQFcAXcBdgFYAXoBewF5AXoBfAF9AX4BfgF6AWIBagF/AYABgQGCAYMBfwFqAWYBagGEAWsBhQFtAYQBfAF+AYUBfAGFAYQBYgFtAYUBYgGFAX4BagFrAWMBhAFqAXwBWAFiAXoBewGGAV8BewFfAVkBhwF5AV4BeQFZAVoBiAGJAXgBbwF4AYkBigGLAYcBdAGMAXUBjQGOAYcBjgGNAVwBiQFwAW8BjwFbAXYBjwF6AXkBjgF5AYcBjwF5AY4BXAGNAXgBWwGPAVwBXAGPAY4BjwF2AXoBWQF5AXsBhwFeAZABigGHAZABdQGKAZABkAFyAXUBkQGSAZMBlAGVAYMBlAGRAZUBlgGUAYMBlgGDAWcBlgGXAZgBlgGYAZQBlAGZAZIBkQGUAZIBlAGYAZkBmgGZAZcBmQGYAZcBaQFiAZsBaQGcAZIBnQFpAZcBlgFnAZ0BZwGCAWgBZwFpAZ0BlwFpAZoBaQGZAZ4BaQGSAZkBmgFpAZ4BmQGaAZ4BbQFrAYQBlwGWAZ0BnwGgAaEBogGjAaQBogGkAaUBgwGmAaIBpwGoAaYBqAGpAaYBpgGpAaoBqwGqAaABqwGgAZ8BqwGfAaYBpgGqAasBqgGpAagBqAGsAaoBkQGhAaABgwGnAaYBpwGDAZUBlQGsAagBgQGiAaUBoAGqAawBoAGVAZEBlQGgAawBlQGoAacBrQGuAa8BowGwAbEBrQGyAbMBowGvAbQBtQG0AbYBsQGwAbIBtAG1AaMBrQGzAbcBsQGyAa0BuAGzAbIBuAGyAbABrQGvAbEBsQGvAaMBowG5AbgBowG1AaQBowG4AbABugG3AbMBuwG3AboBuQG7AbgBuAG7AboBnwGjAaIBnwGiAaYBuQGjAZ8BuwG5AZ8BuwGfAbcBvAG9Ab4BvgG/AcABvgF8AWoBwQHCAbwBvAFqAcMBvAHCAb0BvgG9Ab8BwAG/AcQBvgHAAXwBwAHFAXwBvwG9AcIBvwHGAcQBvgFqAbwBrwHFAcABwQHHAcYBrwHBAcMBtgG0AcgBtAGvAcMByAHDAYABwQHGAcIBxwHEAcYBtAHDAcgBxwHBAa8BxgG/AcIBxwGvAcABwQG8AcMBwAHEAccByQHKAZsBywHMAc0BzgHPAdABzQHOAcoB0QHKAc4BmwHKAZwB0gHJAdMBzgFhAc8B1AHVAdYB1wHYAcwB2AHZAcwB2gHbAdwB2AHdAdkBywHeAdcBywHXAcwB3gHLAdYB3wHNAcoB3wHSAdMB0wHUAd8B0gHKAckB1AHLAd8B3wHLAc0B3wHKAdIB4AHOAc0B1gHLAdQB2QHdAdoB1QHUAeEBmwFhAeIB0wHiAeAB0wHgAeMBWQFgAWEBYgFhAZsB4gHTAckBYAHPAWEB1AFxAW4BkAFeAdkBXgHjAdkB2gHkAXIB3AHkAdoB3AFzAeQB5AFzAXIBkAHZAXIBXgF3AeUB5QHjAV4B1AFuAeEB0wHjAeUB5QF3AXEB4gHJAZsB1AHTAeUB4gFhAeABzgHgAWEBzAHjAeABzAHgAc0BcQHUAeUB2QHjAcwB2QHaAXIBnAHmAecB6AHpAeYB5gHqAesB6AHmAewBkgGcAZMB7QHnAdAB7gHvAfAB7gHxAe8B8AHvAfIB8AHyAfMB3QH0AfUB9QH2AfcB9QH0AfYB+AH0AfkB6gHmAfMB5gHrAecB6AHsAfoB+wHpAegB7AGcAfoB5gGcAewB/AHRAecB/AHnAesB6gH8AesB8AHzAe4B7gHzAekB+AH5AeoB+QH0Ad0B6QHzAeYB0QH8AfoB+gGcAdEB+wHeAekBzgHQAdEBaQGbAZwBnAHKAdEB0QHQAecB7gHVAfEB7gHWAdUB2AHXAfkB+QHXAeoB9QH3Ad0B9wHbAd0B3QHbAdoB2AH5Ad0B7gHpAdYB+wHoAfoB+gH8Ad4B+wH6Ad4B3gH8AdcB6gHXAfwB6QHeAdYB/QH+AZEB/wEAAgECAgL+AQMCAgIDAgQCkQH+AQUCAAIGAgcCBwIGAggCCQIKAgsCCQIMAgoCDQIOAg8C9AEOAg0CCwIBAgcCAAIQAgYCAQIRAv4BAQIKAhEC/QESAv8B/wEBAv0B/QGRAZMBAQL+Af0BEQITAv4BFAIRAgoCDAIUAgoCCQIOAgwCCgIBAgsCAAIHAgECBgIQAggCEwIVApMBkwEVAhICEgIVAhQC5wHtARMCnAHnAZMBkwHnARMCEwLtAQMCEwIDAv4BFQITAhEC6gEUAvgB9AEWAvYBDQIWAvQB9AH4AQwCEgLqAQACAALzAfIBAALyARACEgL9ARcCFwL9AZMB/wESAgACEgIXApMBFAIVAhEC8wEAAuoB+AEUAgwCDAIOAvQB6gESAhQCGAIZAqEBGgIZAhsCHAIdAh4CnwGhARkCHwIdAiACHwIhAiICIAIhAh8CIwIkAiUCIwIlAiYCJAInAigCHQIcAiACGAIbAhkCHgIdAhgCGAIdAhsCHAIYAikCHAIeAhgCGAKhASkCKgIaAhsCJwIrAhsCKAInAhsCJwIkAiMCIAIsAiECKQKhAQUCKwItAgUCAgIEAhoCKgIFAhoC/gECAgUCBQICAhoCkQEFAqEBGgIEAi4CCwIrAgkCJgIPAiMCIwIPAg4CDgIJAiMCLQIHAiACLQIrAgsCCwIHAi0CHAIpAi0CLQIpAgUCKgIrAgUCGwIrAioCCQIrAicCCQInAiMCHAItAiACBwIIAiwCBwIsAiACLwIwAjECMQIwAp8BMAIvAjICMwI0AjUCNgI3AjICMAIyAjcCnwEwAjcCOAI5AjoCOwI6AjkCPAI0Aj0CJAI+Aj8CQAIkAkECJAI/AkECPwI+AkECOwI5Aj0CMwI9AjQCLwIxAkICLwJCAjMCMwI1Ai8CLwI1AjICQwJEAjQCRAI1AjQCPAJDAjQCPAI+AiQCMwI7Aj0CGgIuAkUCGgJFAkYCGQIaAkYCGQJGAp8BRgJHAjICRgJFAkcCRAJGAjUCKAIbAkgCGwJDAkgCJAJAAiUCJAIoAkgCQgIbAjsCGwIdAjsCOwIfAjoCQgKfAUQCQgJEAkMCQgI7AjMCOwIdAh8CMQJJAkICSQIxAp8BQgJJAp8BRAKfAUYCMgI1AkYCSAJDAjwCSAI8AiQCGwJCAkMCHwIiAjoCSgJLAkwCSwJNAjcCTgJNAk8CTQJKAk8CUAJOAlECTQKtATcCUQJOAlICUwI9Ak8CVAJVAlMCVAJTAlYCVQJXAlgCWAJZAloCWAJXAlkCVAJXAlUCVgJTAlsCXAJbAlMCXAJdAlsCSgJMAlwCSgJcAk8CSgJNAksCXgI2Ak8CNgJOAk8CTwJcAlMCPQJeAk8CXQJcAl8CVQI9AlMCVQJgAj0CVQJYAmACXQJfAmECXwJiAmECYwI3AjYCYwJLAjcCTAJeAj0CMgJHAlICMgJSAjYCnwE3ArcBtwE3Aq0BNgJSAk4CXwI5AmICPAI9AmACYAJYAj4CWgJkAlgCWAJkAj4CPgJkAkECPgI8AmACOQJcAmUCTAI2Al4CXAI5Al8CSwJjAkwCXAJMAmUCYwI2AkwCZQJMAj0CZQI9AjkCOQI4AmICZgJnAmgCZgKuAWkCZwJmAmkCZgJqAmsCrgFmAmwCrwGuAcUBbQJuAm8CcAJxAnICcwJXAnQCVwJ1AnQCdgJzAncCcwJ0AncCeAJXAnECWwJ5Am0CegJpAnsCegJnAmkCaQKuAXsCZwJyAmgCVgJoAnICVgJ8AmgCcQJWAnICcQJUAlYCVwJUAnECZwJtAnICbgJtAnkCfQJ7Aq4BfgJ7An0CfQJQAn4CfwJ8AlYCUAJRAoACrgFNAn0CTQJQAn0CTQJOAlACrQFNAq4BegJ+An8CUAKAAmoCUAJqAmYCWwJnAn8CWwJtAmcCWwJdAoECXQJhAoECdgJZAlcCcwJ2AlcCVgJbAn8CfwJQAnwCegJ7An4CegJ/AmcCfwJ+AlACaAJQAmYCaAJ8AlACWwKBAnkCggKDAoQCgwLFAYUChgKHAogCiQKKAosChAJsAoICfQHFAYwCfAHFAX0BggJsAokCbAKKAokCxQGDAowCgwKCAowCjQKOAoQChwKPApACkQKSApMCkwKSAo0ClAJ1ApUClgJ1ApQClQKSApEClQJ1ApICiAKHApACkAKNAogCkwKNApAChgKIAoUChQLFAZcCiAKEAoUCiAKNAoQChQKEAoMCkgKOAo0ChwKYAo8CbAKZApoClwLFAWwCmgKZAo4CZgJrAmwCrgFsAsUBbAJrAooCmQJsAoQCbwJuApgCcAJyAo4CdQJXAngClgJ3AnQClgJ0AnUCeAJwAnUCcQJwAngChwKaAm0ChwJvApgChwJtAm8ChgKFApcChwKGApoChgKXApoClwJsApoCjgKZAoQCcAKOApICkgJ1AnACcgJtApoCmgKOAnICmwJ+AX0BmwJ9AZwCfgGbAp0CewF+AYYBfgGeAoYBegF+AXsBnwKNAaACnwKIAXgBigGhAosBlQJ1AaICoQJ1AZUCdQGMAaMCogJ1AaMCpAKiAqMCdQGhAooBhwGLAY0BpQKLAZ0CjQGfAngBpgKlApsCpgKgAo0BmwKlAp0CpgKNAaUCnQKnAn4BiwGlAo0BnwKoAogBpwKpAowCiQKLAn4BggKJAowCjAKJAn4BpwKMAn4BnAKmApsCfgGLAp4CkAKPAqoCkQKTAqsCpAKUApUCogKkApUCrAKQAqACkAKrApMCrAKgAqYCnwKQAqgCpgKtAqwCnAKtAqYCnAJ9Aa0CrQJ9AYwCrAKtAqkCrQKMAqkCnQKpAqcCrAKpAqsCnQKrAqkCiwGrAp0CkAKfAqACkQKrAosBkQKLAaECoQKVApECqwKQAqwCqgKoApACaQFnAWoBZwFmAWoBgwGCAWcBgwGiAYEBagGAAcMBswG4AboBrgKvArACsQKuArICsgKuArMCsgKzArQCtQK2ArACtwK1ArACtwKwAq8CuAK5Aq8CugK7ArkCvAK4Ar0CvgK7AroCvwLAAr4CwQLCAsMCugK8AsICxALCArwCxAK8Ar0CuAK6ArkCvAK6ArgCwgLBAroCugLBAr4CsAK2AsUCxgLHAsgCxgLIAskCxwLKAsgCywK0AswCzQLOAs8C0ALOAs0CzQLLAswCxgLRAsoC0QKyAsoCsgLSAsoCtALSArIC0wKxArICsQKvAq4C0wKyAtECswKuArAC1AK0ArMC1AKzAtUCygLHAsYCtALUAswC1QLFAtYC1gLFAq8C1wLUAtUC2AKvAsUC2QKvAtgC2gLbAtkC3AK/AtoCvgLdAtoCvgLBAt0C3gLfAuACwQLDAt0C3QLbAtoCwwLEAt0CxAK9AuEC2gK/Ar4C2QLhAq8C2wLdAsQCvQK4AuECuAKvAuEC4QLZAtsC4QLbAsQC0wLWArECxQK2AuIC4wLGAuQC5ALGAskC5QLMAuYC5gLMAtQC0ALNAucC0ALnAugC5wLMAuUC4wLpAtcCxgLjAtcC5gLXAukC5gLUAtcC6gLpAuMC1wLVAtYC1gKvArECxgLXAtMC0wLRAsYC0wLXAtYCswKwAtUCsALFAtUCzALnAs0C6wLsAu0C7gLrAu8C7QLwAvEC6wLxAu8C7QLyAvAC7wLxAvAC8gLtAvMC7QLxAusC7wL0ArsC7gLvArsC7gK7Ar4C7gLAAt8C9QLyAvMCuwL0AvUC7wL1AvQC9QLzArsC9gL3AvgC+QL6At4C+gL5AvsC+QL8AvsC/QL6Av4C+gL4Av4C9gL/AvcC9gL6AvsCAAP3Av8CAAP+AvgC+AL6AvYC+gL9At4C6wIBA+wCAgMDAwQD3gLgAgUD9gLsAgYD3gIBA+sC/QL+AgcD/QIHAwADBgMAA/8CAAMHA/4C/wL2AgYDBgPsAgEDBgMBAwADAAMBA/0C/QIBA94CCAMJAwoDCQMIAwsDCwMIAwwDAwMJAw0DAwMNAw4DAgMEAw8DEAMLAwwDDQMJAwsDEQMQAxIDEAMMAxIDCwMQAw0DEAMOAw0D/AIKA/sC/AISAwgD+QIFAxMDAwMOA/kCEwMEAwMD+QITAwMDDgMQAxEDCAMSAwwD/AIRAxIDCAMKA/wCEQP8Ag4D/AL5Ag4DFAMVAxYDFwPaAhQDAgMPA9wCAgPcAtoCFAPZAhUD2QIYAxUDGAMWAxUDGAMZAxYDGgMYA9kC2QIUA9oCFAMWAxcDFwMJAwMD2gIXAwIDFwMbAwkDFgMcAxcDGgMZAxgDHAMZAxsDGwMaAwkDFgMZAxwDHAMbAxcDGgMbAxkDHQO5Ah4DHwMgAyEDHwMhAx4DIQMgAyIDIwMkAx8DIwMfAx4DJQMeA7kCJQO5ArsCHwMkAyYDJwMoAykDKgMiAysDKgMsAyIDLQMrAyIDLgMvAzADzwIuAzADMQMqAzADKgMrAzADMgMsAycDMgMiAywDIQMiAzIDMgMnAykDMwMhAzIDMwMyA9ICIQMdAx4DLQMiAyADKQPSAjIDKAM0AykDIQMzAx0DNQO3AtICNgO3ArkCNgPSArcCtwImA7UCNQMfA7cCrwK5ArcCtwIfAyYDyALKAjcDtALLAi0DOAPPAs4CLgPPAjgDzQLPAssC0gK0Ai0DNwMpAzQDKQM3A8oCygLSAikDMwM2Ax0DNgO5Ah0DMwPSAjYDIAMfAzUD0gItAzUDIAM1Ay0DywIrAy0DywLPAisDKwPPAjADOQMlAzoDOwM8Az0DPgM/A0ADPgNAAzoD7QIlA/MCOgNAA0EDQgNDA0QDRQNGAz0DRwNFAz0DSANJA0oDMQNLA0gDSwNJA0gDSANFA0cDPQNMAzsDOwM6AzwDQgM7A0MDOwNMA0MDTQNOAzkDTQM5AzsDOQNOAyUDOQM6AzsDRANPA0IDTgNQAyUDUQMsA1IDIwNBAyQDUgMjA1ADHgMlAyMDuwLzAiUDIwM6A0EDUAMjAyUDPQM8AywDJwNPAygDSwMxAzADSwMwAy8DMQNIAyoDLANRAycDQgNRAzsDQgNPAycDUgNQA1EDTQNRA04DTQM7A1EDUQNQA04DPAM6AyMDPAMjA1IDPANSAywDKgNHAywDLANHAz0DSANHAyoDUQNCAycDUwNUA1UDVgNXA1gDVgNZA1cDWgNbA1kD7AJZA1UD7AJVA+0CWwNcA1kDXQNeA18DYANfA14DYQNYA2IDYgNjA2QDZQNkA2MDVgNhA18DYANWA18DVgNYA2EDZgNWA2ADTANmA2ADZgNTA1YDVgNTA1UDVgNVA1kDYgNYA2cDYgNnA0UDYgNFA2MDZgNoA1MDVANpA1UDPgNoA2oDaQNoAz4DawNnA2oDJQNpAzoDOgNpAz4D7QJVAyUDJQNVA2kDWQNcAz4DPgNcAz8DagNXAz4DQwNMA2ADRQNnA0YDYwNIA0oDZQNjA0oDSANjA0UDRgNrAz0DPQNrA0wDZgNMA2gDTANrA2gDaANUA1MDaANpA1QDawNqA2gDVwNZAz4DWANqA2cDWANXA2oDRgNnA2sDQwNgA14DQwNeA0QDbAPsAm0DbgNsA20DbwNwA3EDbwNyA3ADbwNuA3ID+wJzA20D9gJtA+wCbANvA3QDbQN1A1oDdQN2A1oDdwN4A3IDeQN6A3sDfAN6A3kDcgN9A3ADcQN+A38DbAN0A+wCbgNvA2wDbgNtA1oDYQNyA24DcgNhA4ADdwNyA4ADewN3A4ADgAN5A3sDcQNwA30DfQN+A3EDWgOBA4IDWgPsAoEDgQNhA4IDWgN2A1sDWQPsAloDcQN/A10DcQNdA18DYgOAA2EDgwN5A2QDhANkA2UDeQODA4QDfAN5A4QDgwNkA4QDZAN5A4ADZAOAA2IDXwNhA4EDXwOBA3EDbwOBA3QDgQPsAnQDcQOBA28DbgNaA4IDbgOCA2EDhQOGA4cDhwP7AogDhQOHA4gDiQOKA4sDjAOJA4sDigOGA40DjgOPA4UDkAONA5EDkgOQA5EDkwOUA5UDlQOUA5YDkgORA5UDigONA5cDigOXA4sDmAOXA40DjAOZA4cDjAOHA4kDhwOZA/sChwOGA4oDiQOHA4oDhgOFA3MDmgOGA5sDmgONA4YDkQONA5oDlQORA3sDlwOcA50DmQNzA/sCjAOLA54DcwOPA3UDbQNzA3UD9gL7Am0DcwOFA48DiwOfA30DnwOdA34DnwN+A30DdwOaA3gDewN6A5MDlQN7A5MDngOLA30DmgOeA30DcgN4A30DeAOaA30DlwOdA58DngOaA5sDnwOLA5cDmQObA3MDjAObA5kDjAOeA5sDhgNzA5sDdwORA5oDkQN3A3sDoAOhAwoDogOgA6MDoAMKA6QDowOgA6QDowOlA6YDCQOkAwoDpwOoA6kDqAOnA6oDqwOsA60DqwOtA64DrwOwA7EDsgOwA68DrwOrA64DqQOtA6cDrQOzA6cDrAOzA60DtAOgA6IDtQO0A6kDogOjA7YDtwOiA7YDtAOtA6kDtAOiA60DCgOhA7YDhQO2A44DiAO2A4UD+wIKA4gDCgO2A4gDtgOjA6YDtgOmA44DqAOYA6kDnAOoA7gDqAOcA5cDrQOQA64DsgOvA5YDlgOUA7kDsAOyA7kDsgOWA7kDlQOWA5IDjQOQA5gDqAOqA7gDtQOYA7cDmAOQA7cDtQOgA7QDqAOXA5gDoAO1A6EDtQOpA5gDtQO3A7YDtQO2A6EDrQOiA5ADogO3A5ADkgOuA5ADkgOvA64DrwOSA5YDugO7A7wDvQO+A78DvQPAA74DwQPCA8MDwQPDAwkDwwPCA8QDvAMJA8MDuwMJA7wDpwPFA8YDvgOsA8cDyAPJA8oDywPJA8gDzAPHA8gDzQO/A84DzgO/A74DpwOzA78DzwO/A80DvQPDA8ADvwPPA8UDvQPQA7oDvQO6A7wDvQO8A8MDvgPAA6wDwAPDA8QDrAPAA9EDxQOnA78DzgO+A8cDzAPOA8cDxQPSA8YD0wPEA7sD0AOsA9EDowPEA6UDpAO7A8QDpAPEA6MDpAMJA7sDugPQA9MDxAPCA6UDpwPUA6oDywPIA68DyQPLA7EDywOvA7EDrAPQA7MDpwPGA9QD0APRA8QD0APEA9MDvQOzA9AD0wO7A7oDvwOzA70D0QPAA8QDqwPHA6wDxwOrA8gDyAOrA68D1QPWA9cD2APZA9cD2gPbA9wD3QPaA9kD1wPWAxoD2QLXAxoD3gPfA9gD4APhA+ID4wPdA+QD5APdA+UD5gPnA+gD5wPpA+oD5gPpA+cD5wPqA+gD6APkA+YD6wPcA9sD4APiA88D2gPdA9sD3APqAuAD2gPVA9cD2gPXA9kD5QPdA9kD5QPZA+wD4APPA9wD4wPbA90D7QPWA9UDwQPtA+wD7QPBA9YD7gPlA+wD7gPsA+0DwgPBA98DCQMaA8EDwQMaA9YD7QPVA9oDwQPYA98D7wPSA8UDzwPvA8UD5gPMA8gD5gPIA8oD6QPmA8oDzwPNA9wDzwPiA+8DzQPlA+4D2gPuA+0D2gPcA+4D2QPYA8ED2QPBA+wDzAPkA+UDzAPlA84D5APMA+YDzgPlA80D7gPcA80D8APYAvED5gLyA/MDxQLiAvQDxQL0A/ED2ALFAvED9AP1A/ED4wLkAvYD9wP4A+gC9wPoAucC5wLlAvkD5wL5A/cD6gLjAvYD8gPxA/MD8gPmAukC+gPwA/ID+gPyA+kC+gPpAuoC8gPwA/ED+wPzA/wD/APzA/ED6wPmAvMD6wPzA/sD5QLmAvkD/QP+A9gC/QP8A/4D+gPqAv8D3gP8A/UD2AP8A94D1wPYAv4D1wP+A9gD2AP+A/wD2QLYAtcD/QPYAvAD/APxA/UD6gLhA+AD5AP5A+MD6wP5A+YC+AP3A+oD9wPoA+oD5APoA/kD6AP3A/kD/wPqAtwD6wPbA+MD6wP/A9wD6gL2A+ED+gP7A/wD+wP6A/8D+gP9A/AD/QP6A/wD+wP/A+sD+QPrA+MD6wLuAt4C3gLuAt8C+QLeAgUDwALuAr4CAwMCAxcD8gL1Au8C8gLvAvACwgLEAsMC9wIAA/gCAAQBBAIEAwQBBAQEAQQFBAIEAQQGBAUEBwQABAgEBwQJBAAECQQKBAsEDAQKBAkEDQQOBA8EEAQRBBIEDQQTBA4EFAQVBAoEDgQUBA8EDgQVBBQEFAQKBA8EDQQPBBYEDwQRBBYEAAQJBAsECAQABBcEGAQABAIEAwQZBBoEGwQcBAUEHAQdBB4EHgQfBCAEHgQdBB8EBgQaBAUEIQQEBCIEBAQBBCIEIgQABAsEAwQGBAEEIgQBBAAEAwQaBAYEGgQZBCMEGAQkBCUEBAQhBAMEIQQkBCYEJwQXBBgEKAQnBAoEJwQYBAoEFgQpBCgEFgQQBCoEKwQWBCoEDQQWBBMEEwQWBCwEKAQVBC0ELAQoBC0EKAQKBBUEDgQtBBUEEwQtBA4EEwQsBC0ELAQWBCgEIgQKBBgECwQKBCIEGAQXBAAEJgQkBAUELgQvBBkEAwQuBBkEHAQeBDAEMAQxBDIEMwQ0BDAEHgQgBDAEIAQzBDAEJgQ1BC4EJgQuBAMEIgQlBCEEJQQiBBgEIQQlBCQEAgQkBBgEIQQmBAMEBQQkBAIEJgQFBBwEMgQmBBwEHAQwBDIENgQ3BDgEEQQ5BDoEOgQ7BDYEOAQ6BDYEOQQ7BDoEPAQ9BD4ENgQ+BD8EOwQ8BDYEPwQ3BDYEOwQ9BDwEQAQ9BDkEPAQ+BDYEDAQ+BEEEDwQMBEEEEQQQBBYEQgQRBA8EOARDBEQEOgRFBBIEEQRABDkEEQQ6BBIEQARCBD0EQgRBBD0EQQRCBA8EPQQ7BDkEPQRBBD4EQAQRBEIERgRHBEgEOARGBEMESQQ4BEQERgRKBEsETARLBE0ERwRMBE4ESwRKBE8ETwRQBFEETwRKBFAESwRPBE0EUARKBDgETARGBEsERgRMBEcESgRGBDgEPwRMBFIEOAQ3BFEETwRMBE0EUwRUBFUEOARRBFAEUQQ3BE8ENwQ/BFIETwQ3BFIETARPBFIEVgRXBFgEVgRZBFoEVQRDBFsEQwRWBFsEXARZBFYEVQRUBEMEXARaBFkEVgRdBFwEVgRDBF0EVwRWBFoEVwRHBFgEQwRGBEgEQwRUBF4EQwReBEQEXQRfBGAEXwRIBGEEXwRhBGAEXQRgBFwESARiBGEEYgRXBFoEYARhBFwEYgRIBFcEVwRIBEcEXwRdBEMEXwRDBEgEKQQWBCsEVARTBGMEKQRkBGUEKwQqBGMEKQRmBGQEKQRlBGcEKwRjBFMEZgRoBGcEZQRkBGYEZwRlBGYEaQRqBCkEKQQrBGYEZwRpBCkEawRsBGoEWwRsBGsEKwRbBGYEWwQrBFMEWwRWBGwEUwRVBFsEaQRrBGoEZgRbBGgEawRnBG0EaARrBG0EawRpBGcEWwRrBGgEbQRnBGgEbgQMBG8EcARxBG8EcgQMBG4EBwRzBG4EcwQHBHQEdQR2BHcEeAR5BHoEHQR7BHwEfAR7BH0EfAR9BH4EeAR7BHkEdgR/BHAEcAR/BHoEgARwBG8EbwRxBG4EgAR2BHAEcQQHBG4EeQR7BB0EcAR6BHEEdgSBBHcECQRvBAwEggRvBAkEgwSCBAkEgwQJBAcEBwQIBHQECgQMBA8EhARxBHoEhASFBHEEdgQaBCMEdgQjBIEEHAQbBHkEeQQbBIQEeQSEBHoEfgSGBHwEfASGBB0EHQSGBB8EHQQcBHkEhwQFBBoEiAQbBAUEiASEBBsEhwSDBAcEhwQHBIUEhwSABG8EbwSCBIMEbwSDBIcEhwSFBIgEgASHBHYEcQSFBAcEhQSEBIgEdgSHBBoEhwSIBAUEiQSKBIsEiwSMBI0EjgSJBIsEPwSPBIkEiQSOBJAEPgSPBD8EjgSRBJIEfwSTBJQEjQSVBJYElwSYBJkEewSXBJkElwR7BJUElASNBIwElASMBH8EkwR/BJoEigSMBIsEmwSPBJwEiQSPBJsEigR/BIwEnQR/BIoEnASKBJsEigSJBJsEjQSWBIsEngSOBIsEnwSVBI0EoASeBKEEoAShBHIEoQSiBJ0EoQScBKMElgShBJ4EbgRzBKAEcwSRBKAEcgRuBKAEDASPBD4EcgSPBAwEoASRBI4EdQR3BKQEfwR1BKQEeAR6BJYElgSVBHgEmQR9BHsElgR6BKIEegR/BKIEigScBKEEigShBJ0EnASPBHIEowScBHIEoQSjBHIEngSgBI4EoQSWBKIElgSeBIsEdQR/BHYElQR7BHgEnQSiBH8EpASaBH8EpQSmBKcEqAQ/BKkEpQQ/BKgEpgSqBKsEpgSsBKcEpwStBKUEpQStBK4ErQSvBK4EqgSwBLEEsgSzBLQEtQS2BLcEtQS3BJcEuASXBLcEsgS1BLMEqgSxBKsEqwSxBLkEtASrBLkEqgS6BLAEqQSmBKgEpgSlBKgEkAStBKcEpgSrBKwEswSsBLQEswS1BJcEtASsBKsEpgS7BKoEkAS7BD8EjgSSBJAEiQSQBD8EkASSBK0EqQS7BKYEkgSvBK0EnwSNBLwEvASsBLMElwS4BJgElwSVBLMElQSfBLMEuwS8BJQEvASNBJQEuwSQBLwEuwSpBD8EvASQBKcErAS8BKcEswSfBLwEqgS7BJQElAS6BKoElASTBLoEvQS+BE4EvwTABMEEvwTCBMAEwwTEBMUEwwTBBMQExgTBBMMERwROBMEExwS+BL0EvgTBBE4EvQTIBMcEwgTJBMAEygTLBMIEzATNBLUEzgTNBM8EtQTNBM4EzQTMBMsE0ATHBNEEvgS/BMEEvgTHBL8EyATRBMcE0gTBBMAEywTMBMIEzAS5BMIEwgS/BMoExwTQBL8E0wTUBNUE0ATUBNMEyATJBLkEyATSBMkEpQSuBNIEPwSlBNIEPwTSBEwETATSBE4E0gTEBMEErgTEBNIEyQTSBMAEsQSwBNQE0ASxBNQEzgTWBLUEtQTWBLYEyAS9BNcE1wS9BE4E1wROBNIEyATXBNIEuQTJBMIEsQTQBNEEsgS0BLkEzASyBLkEzAS1BLIEyAS5BLEEyASxBNEE2ATZBNoE2QTYBEcE2wTcBNoE3QTYBN4E2ATDBN4EwwTfBN4E4AThBOIE4wThBOAE5ATlBNwE5gTnBOgE5gTpBOcE6ATqBOYE2wTjBOQE5ATcBNsE4wTrBOEE7ATZBO0E2QRHBO0E4wTbBOwE7ATbBNkE2wTaBNkE7gTaBNwE5QTLBNwE5QTmBMsEwwTvBMYEwwTFBN8EwQTGBEcE2gTuBNgE4wTTBNUE5gTqBM0EzQToBM8E6gToBM0EygS/BPAEvwTQBPAE7wTDBO4E4wTQBNME8ATQBOME7ATtBO8ExgTtBEcE7ATvBPAE7ATwBOME7wTtBMYE2ATuBMME7wTKBPAEygTvBO4E3ATKBO4EywTKBNwEywTmBM0E1QTrBOME8QTyBPMEWATyBPEE9AT1BPYE9QTzBPYE9gTzBPIE8QT3BPgE8wT5BPEEbARYBPoE+gRYBPEE8gT7BPYE+QT3BPEE/AT9BP4E/wQABf0E/wT9BPwEAQUCBQMFBAUBBQUFAQUGBQUF9AT/BAcF9QT0BAcF/wT0BOAE/wQIBQAF/wTgBAgF8gRYBPsECQX5BPMECgXzBPUEBQUGBfUECQX7BFgECwUKBQwFCQXYBPkE2ATdBPkE2AQJBVgERwTYBFgE+QTdBPcE5AQMBQYF5QTkBAYFAQXpBOYEAQUDBekEAwXnBOkE5gTlBAYFDQXkBOME5AQNBQwFDQXgBPQE4AQNBeMECwUJBQoFCwX2BPsE9gQLBQ0F9gQNBfQE+wQJBQsFDQULBQwF8wQKBQkF9QQMBQoFBgUMBfUEBgUBBeYE4ATiBAAF4AQABQgFDgUPBRAFEQUOBWwEEgUTBQ8FDwUTBRAFFAVqBGwEbAQOBRQFDgUVBRYFDgUXBRUF+gQXBQ4F+gQOBRAFGAUZBRoFGwUTBRwFGwUdBRMFHgUfBSAFBAUeBSAFGwUeBR0FHAUSBSEFEgUcBRMFIQUSBRoFEgUiBRgFDwURBSMFEQVsBCMFIgUSBQ8FDwUOBREFGgUSBRgFHQUeBQQFGAUkBRkFBwUlBSYFbAT6BCUFJQUHBSIFJQUnBSYF+gT4BBcF8QT4BPoEVgRYBGwE+AQVBRcFGAX8BP4EBQUmBR0FBQX1BCYFHQUmBRMFBAUoBQIFIAUoBQQFBAUCBQEFBAUFBR0F9QQHBSYF/AQYBSIFJAUYBf4EJQX6BCcFIwUlBQ8FBwX/BPwEJQUjBWwEDwUlBSIFJgUnBRMFJwX6BBAFEAUTBScF/AQiBQcFKQVqBCoFKwUsBSkFKQUtBS4FLwVqBCkFKQRqBDAFKQUxBS0FMgUzBSEFNAUrBTUFNgU3BTgFNwU5BTgFNQUzBToFMgU7BTwFKgUzBSsFPQU+BSoFKgVqBD0FPwUhBTMFKgUrBSkFPgUzBSoFPwUzBT4FQAUpBSwFKwUcBSwFPAU6BTIFMgU6BTMFNAU3BUEFQQU3BTYFNQUrBTMFPAU7BUIFPQVDBT8FQwU9BWoEQwVqBBQFPwVABRwFDgUWBS0FDgUtBTEFFAUOBTEFPwU+BT0FGQU7BRoFGwUcBUEFHAUrBTQFQQUcBTQFOAUfBR4FNgU4BR4FHgUbBTYFGwVBBTYFGgUyBSEFQAUUBTEFPwUUBUAFPwVDBRQFQAUxBSkFPwUcBSEFHAVABSwFGgU7BTIFRAVFBTAFJwRGBUcFRQUnBEgFSQVKBUsFSwVGBUUFRgU1BEcFJwRMBRcEKARIBScEMAVIBSgELwVMBScEMAVFBUgFTAUvBS4FRwVNBS8FTgUvBC4EJgQyBDUENQRPBTUFMQQwBDQEUAUxBDQERgUuBDUELgRKBUkFSQVFBUQFSQVLBUUFSwVKBUYFRgUnBEUFLwUnBEcFNQVHBTUEMgRPBTUEMgQxBE8FSgUuBEYFLwROBVEFUgVNBTUFKQUuBS8FKQQwBSgEMAVqBC8FPAVCBVMFOgU8BVMFNAU1BU8FMQRUBTcFMQRQBVQFUAU5BVQFVAU5BTcFNwU0BU8FNQU6BVIFOgUuBEkFOgVTBVEFOgVRBU4FVQUvBU0FTgUuBDoFSQVEBVUFVQVEBTAFVQUwBS8FUgVVBU0FSQVVBVIFNQVNBUcFTwUxBDcFOgVJBVIFOARFBDoEOARJBEUEYgRaBFwEYgRcBGEEVgVXBVgFVgVZBVcFWQVaBVsFWgVZBVYFWgVWBVwFXQVeBV8FYAVhBWIFYwVfBV4FYwVeBWQFZAVeBWAFYAViBWQFZQVmBWcFZgVoBWkFaAVmBWoFagVmBWUFawVsBW0FbAVrBW4FbAVvBW0FawVwBW4FcQVyBXMFcgVxBXQFcwV1BXEFdAV2BXIFcwV3BXUFeAV5BXoFewV8BX0FewV9BX4FeQV4BXsFewV/BXkFewV+BX8FgAWBBYIFgwWEBYUFgwWCBYQFgQWABYYFgwWABYIFgwWFBYcFiAWJBYoFiwWMBYgFjAWNBY4FiAWKBYsFjAWPBY0FjwWMBYsFkAWRBZIFkwWUBZUFkQWUBZMFlAWRBZAFlgWXBZgFlwWZBZoFmQWXBZsFmwWXBZYFmQWcBZoFlgWdBZsFXAVYBVcFXAVXBVkFWQVbBVwFXAVWBVgFXAVbBVoFYQVgBV8FXwVgBV4FYQVfBZ4FXwVeBV0FYQWeBWIFXwVjBWQFngVfBWQFaAVnBWYFaAVmBWkFZQVnBWoFZwVoBWoFbQVsBWsFawVwBZ8FbQVvBWwFawVuBXAFawVsBW4FcwVxBXcFcgV2BXEFcQVzBXIFdwVxBXUFdgV0BXEFfAV7BXgFfAV4BX4FfwV+BXgFeAV6BXkFeAV5BX8FfAV+BX0FhgWCBYEFhQWEBYIFggWGBYAFgAWDBYIFgwWFBYIFhQWDBYcFigWJBYgFigWIBYwFjAWOBY8FjgWNBY8FjwWLBYwFiwWKBYwFkAWRBZMFkAWSBZEFkAWTBZUFkAWVBZQFlwWcBZsFmwWYBZcFmwWWBZgFlwWaBZwFmwWcBZkFZAViBZ4FcAVrBZ8FnQWWBZsFoAWhBaIFowWkBaUFoAWiBaMFpAWmBacFoQWgBagFqQWlBaQFpwWpBaQFpwWmBaoFpQWrBacFqQWrBaUFqQWnBasFoAWlBawFoAWjBaUFrQWuBa8FrQWvBbAFrgWtBbEFsgWuBbEFrwWuBbAFrgWzBbAFsgWxBbQFsQW1BbQFsAWzBbYFtwW4BbkFuQW4BboFuQW6BbsFvAW7Bb0FvAW9Bb4FuwW8BbkFuAW/BcAFtwW/BbgFwQW6BbgFwQW7BboFwgXDBcQFxQXEBcYFxgXHBcgFxgXDBccFxgXIBckFxgXJBcoFyQXIBcoFwgXLBcwFxQXNBcQFxgXNBcUFzgXKBcgFwwXCBcwFwwXGBcQFyAXHBcMFzwXQBdEF0gXTBc8F0gXUBdMF0wXUBdUF0wXQBc8F1QXWBdMF1wXYBc8FzwXYBdIF2AXUBdIF2QXRBdoFzwXRBdkF1gXVBdsF1gXbBdwF2AXXBdQF1wXPBdQF3QXeBd8F4AXhBeIF4gXjBeAF3gXjBd8F5AXiBeUF5AXfBeMF5AXjBeIF3wXkBeYF5wXoBekF6gXoBesF6QXsBecF6AXqBekF6wXtBeoF5wXrBegF7gXnBewF6wXvBfAF7wXrBecF8QXyBfMF8QXzBfQF8wXyBfUF8wX1BfQF9gX3BfgF+AXxBfQF8gX5BfUF9gX4BfoF9QX4BfQF+wX3BfYF/AX7BfYF9wXxBfgF9wX7Bf0F/gX/BQAGAQYCBgMGBAYCBgEGBQYABgYGBAYHBggG/wUJBgAGCgYLBgwGCgYMBgEGCwYBBgwGBQYLBgoGCwYGBgEGBQYGBgsGAAYJBgYGBAYIBgIGAwYKBgEGAwYABgUGAwYFBgoGAwYCBgAGDQYOBg8GEAYRBg8GEAYPBhIGEwYOBhQGFQYWBhcGFAYVBhcGDgYTBg8GEwYUBhcGDwYTBhIGrAWiBaEFpAUYBqcFpAWjBaUFowWiBawFowWsBaUFpAWqBaYFpAWnBaoFoQWoBawFGAakBaUFGAalBacFrQWwBbIFGQatBbIFGQa1BbEFGQaxBa0FtgWzBa4FsgW0BRkGrgWyBbAFsAW2Ba4FGQa0BbUFuwXBBb0FvAXBBbkFwAW/BbcFuQXABbcFwQW8Bb0FuAXABRoGwAW5BRoGuAUaBsEFGga5BcEFzAXCBRsGxAUbBsIFzAUbBsQFwgXMBcsFxAXDBcwFxgXDBc0FwwXEBc0FwwXKBRwGwwXGBcoFHAYdBsgFyAUdBsoFHAbKBR0GygXOBcgFHAbIBcMF2gXRBdAF2wUeBtYF2wXWBdwF0AXTBR8G0wUgBh8GIAbWBdUF1gUeBtUFIAbTBdYF0AXPBdoF2wXVBR4G1AXPBdAF0AUfBtQFIQYgBtUF1AUfBiAG1AUgBiEGzwXZBdoF2wUiBtUF1QXUBSEGIwbkBeEFIwbhBSQGJAbjBSUG4QXkBeIFJAbhBeAF4wUkBuAF5gXjBd4F3QXmBd4F5AUmBuIFIwYkBuQF5gUlBuMF5AUkBiUG3wXmBd0F5QXiBSYG5AXlBSYGJQbmBeQF6gXrBScGKAbsBekF6gUoBukF7QXrBeoFKAbuBewFKAbqBecF5wXqBe8F7wXqBScG7wUnBvAFJwbrBfAFKAbnBe4F+gX3BSkG+gUpBv0F8gX1BfkF9wX1BfIF+gX9BfYF9wX6BfgF/QX8BfYF/QX7BfwF/QUpBvcF9QX3BfgF9wXyBfEFAgYIBgQG/wUqBgkGBgYqBgAGCQYqBgYGBAYIBgcGAQYCBgQGBgYCBgEG/wUABioGAgYGBgAG/wX+BQAGKwYVBg4GDgYNBisGDwYRBhAGFQYUBg4GEgYNBg8GEAYSBg8GDQYTBisGEgYTBg0GrAWoBaAFvgW9BbwF1QUiBtsFFQYrBhYGFgYrBhcGFwYrBhMGLAYtBi4GLAYvBjAGLwYsBi4GLQYxBi4GMgYzBjQGNAY1BjIGNAYzBjYGNAY2BjcGOAY5BjoGOwY8Bj0GOgY8BjgGOAY8BjsGOwY9Bj4GPwZABkEGQgZDBj8GQAY/BkQGQAZEBkUGPwZDBkQGRgZHBkgGSQZKBkcGSwZGBkgGSAZHBkoGTAZNBk4GTgZPBkwGUAZRBk8GTAZPBlEGUgZTBlQGVQZSBlYGUgZUBlYGVQZXBlIGVQZYBlcGWQZaBlsGXAZaBl0GWQZdBloGWQZeBl0GXwZgBmEGYAZiBmEGYgZjBmEGXwZkBmAGYAZlBmIGZgZnBmgGZgZpBmcGagZpBmYGaQZqBmsGLQYsBjAGMAYvBi0GLwYxBi0GMgY0BjYGNgY0BjcGNgYzBjIGNAYyBjUGOgY4Bj0GPQY4BjsGPQY8BjoGOgY5BjgGPQY7Bj4GQgY/BkUGPwZABkUGPwZBBkAGQgZEBkMGQgZFBkQGRgZIBkcGSgZJBkcGSAZKBkcGSAZGBksGTwZRBlAGTgZNBkwGTAZPBk4GTwZMBlEGVwZTBlIGVwZUBlMGVwZVBlYGVwZWBlQGVQZXBlgGXQZbBlwGWwZaBlwGWwZeBlkGWwZdBl4GYQZgBl8GYAZhBmMGYAZjBmIGYgZjBmwGXwZgBmQGYAZiBmUGagZpBmsGagZnBmkGagZoBmcGagZmBmgGLgYxBi8GYwZiBmwGaQZtBmcGbQZpBmcGbgZvBnAGcQZyBnMGdAZyBnEGdQZyBnQGbgZzBm8GcwZyBm8GcQZ2BnQGcQZzBm4GcQZ3BngGdwZxBm4GdwZuBngGdgZ4BnkGdgZxBngGegZ7BnwGfQZ6Bn4GfQZ/BnoGegZ/BoAGegaABoEGegZ8BoIGggZ+BnoGfQaABn8GfAZ7BoMGggZ8BoQGgAZ9BoUGfQZ+BoYGhwaIBokGigaIBosGhwaMBosGiwaIBocGjAaHBo0GigaOBo8GiwaMBo0GigaLBo4GkAaRBpIGkgaTBpAGkAaUBpUGlgaSBpcGmAaVBpkGlAaQBpMGkgaUBpMGmQaVBpoGmwaSBpYGkgabBpQGlQaUBpoGnAadBp4GnQacBp8GoAafBqEGnwagBp0GogajBp8GnwajBqEGnAaeBqQGnAakBp8GoQajBqUGpganBqgGpgaoBqkGqganBqYGpgapBqsGqwapBqwGqwasBqYGrAatBqYGpgauBq8GsAaxBq4GsAauBqYGrgaxBrIGrwauBrMGrAapBrQGsAamBq0GsAatBrEGtQa2BrcGuAa5BrcGuAa6BrkGtwa5BrUGtQa5BrYGtwa7BrwGtwa8BrgGvQa+Br8GwAbBBr0GwQbABsIGwQa+Br0GwwbBBsIGxAbFBsYGxgbFBscGwgbIBsMGyAbJBsMGygbFBskGygbJBsgGxQbEBskGyQbEBssGxgbHBsQGygbIBsIGygbCBsUGzAbNBs4GzAbOBs8GzwbOBtAGzQbQBs4GzwbQBs0GzwbNBtEG0gbTBtQGzQbMBtUG1QbMBtIG0gbUBtUG0QbNBtYG1wbUBtgG1QbUBtcG2QbaBtsG3AbdBt4G3AbfBtkG3AbeBt8G3gbdBuAG4AbdBuEG4AbhBuIG2QbbBuMG3QbZBuMG2QbdBtwG3gbgBuIG3gbiBuQGbwZyBnAGcAZyBngGcgblBngGdQZ0BuUG5QZyBnUGdAZ4BuUGdAZ5BngGdAZ2BnkG5gbnBugGegbpBnsG6gbnBusG7AboBucG7AbnBuoG6QZ8BoMG6QaDBu0G6QbtBnsG5gaBBoAG5gboBoEG7gZ6BuoG6AbsBoEG7AbqBoEG6QZ6BnwGhgbrBuYG6wbnBuYG5gaFBn0G5gaABoUGegaEBnwGegaCBoQGegZ+BoIG7gZ+BnoG6gZ+Bu4G6gaGBu8G6gbvBn4G6waGBuoG5gZ9BoYGhwaJBogGiAbwBocGiAaLBvAG8QaIBooGiwaIBvEGiwbyBvMG8wbyBo4G8gbxBo4GiwbxBvIG8Qb0Bo4G8waOBosG9QaXBpIGmwaSBpEGmwb1BpIGkQb2BpoG9gaVBpoGlQaYBpkG9gaRBpAGlQb2BpAG9QabBpcGlQaZBvcGlQb3BpoGmQaaBvcGmgabBpEGmwaWBpcGmgaUBpsGnQahBqIGnQakBp4GnwadBqIGpAadBp8GowaiBqUGogahBqUG+Ab5BvoG+Ab6BvsG/Ab7BqcGpwapBqgG+Ab8BqoG+Ab7BvwGswb5Bq8GswayBq0GrAb7BvoGtAapBvsGqQanBvsGrAb6BvkGrAb5Bq0GrQb5BrMGsgaxBq0GswauBrIGrAa0BvsGrQb9Bv4G/wa6BgAHtga8BrcG/wa4BroGuAYBB7oGvAa2BrkGvAa6BgEHvAa5BroG/wYAB7gGxwbFBssGvwbDBsIGyQbLBsUGwQa/Br4Gwwa/BsEGwgYCBwMHAgfDBgMHwgbDBgIHBAe/BsIGAwfDBskGAwfJBsUGBAfABr0GBAe9Br8GwgbABgQHzQbSBs8G0gbVBtMG0wbVBtgG0QbNBs8G1QbXBtgG0QbWBs0G0gbNBtUG4gbfBt4G4gbeBuQG2gbZBtsG4gbhBt8G4wbZBgUH2QbfBgUHBQffBt0G3QbfBuEG2QbjBtsGBQfdBuMG3QbhBgYHbgZwBngGewbtBoMGgQbqBnoGfgbvBoYGjwbxBooGjQbwBgcHhwbwBo0Gjgb0BvEGjgbxBo8GjQYHB4sGBwfwBosGoAahBp0Gpgb4BqoGCAf4BqYGqgb8BqcGrwb5BgkHrwYJBwgHrwYIB6YGCQf4BggH+Qb4BgkHrQb+Bv0GrQb9BrEGsQb9Bq0Guwa3BrwGuAYAB7oGuAa8BgEHxAbHBssGxQbCBgMH0wbYBtQGzAbPBtIG4QbiBgoH4QYKB+IG3QYGB+EGAvtPAUIDEPteASQDAPtKASQDAPs2AUID//o7ASQDQPtFAUIDQPs7ASQDP/tKASQDM/smAUIDGvsgAUIDDPsmASQDKftfAUIDEPteAUIDH/thASQDKftgASQDOvtUASQDGvsgASQDJPsgASQDPfsxASQDM/smASQD//o7Adz8AvtPAdz8BftUAb78FftgAdz8GvthAb78//o7Ab78LvsjAb78M/smAdz8JPsgAdz8QPtAAdz8PfsxAdz8OvstAb78EPsjAdz8BfstAdz8CPspAb78MvtbAb78PvtKAb78JPthAdz8LvteAdz8H/sgAb78OvtUAdz88/oSAT0D9PoSAUID/voZAUID9PoFAT0D7/oSATAD9PoFATADAvsEAT0DAvsEATADC/sPATAD7/oSAT0D9/odATADC/sPAT0DBfscAT0D9/odAT0DAvsYAT0DBvsQAUIDBvsQAT0D9/oJAUIDAPsJAUID/PoHAT0DBfscATADOvscAT0DOvscATADNPsPATADNPsPAT0DPPsEAT0DPPsEATADSvsFATADSvsFAT0DT/sSAT0DUPsSATADSPsdAT0DSPsdATADSPsJAT0DS/sSAT0DQfsaAT0DPfsYAUIDSfsWAUIDSvsNAUIDPvsJAUIDOfsQAUID2vpXAT0D3fpJATAD3fpJAT0D9fpOAT0D9fpPATAD8vpcATAD8vpcAT0D5PpgATAD6vpFATAD6vpFAT0D3vpQAT0D5PpgAT0D8PpPAT0D8PpUAUID7fpMAUID4fpNAUID4fpZAUED7vpZAT0D6vpbAUID5fpcAT0D4PpMAT0D2vpXATADH/ttAT0DH/ttATADK/t0ATADE/t0AT0DE/uCAT0DE/t0ATADK/uCATADK/t0AT0DH/uJAT0DF/uAAT0DG/tzAT0DH/tyAUIDFvt7AUEDJPuDAT0DH/uEAUIDJ/uAAUIDKPt2AT0DJ/t3AUIDK/uCAT0DE/uCATADH/uJATADVPtFAT0DXvtNAUIDVftKAUIDSvtOAT0DVPtFATADTftcAT0DTftcATADSvtOATADXvtaAT0DWftbAUIDT/tUAUIDUPtZAT0DYvtJAT0DYvtJATADZftXAT0DWvtgAT0DYftQAT0DWvtgATADZftXATAD9PoNAcP89voWAb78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FAAVABYAFgAVABcAFgAXABgAGQAUABYAGgAbABwAHQAeAB8AIAAhACIAIQAUABkAHwAYACMAHwAjACQAJQAmACMAHAAgACcAHwAiABYAFgAiABkAGAAfABYAIwAmACgAKAAdACQAIwAoACQAHwAeABsAHwAbABoAAAAMAAEACQAAAAMACAAJABEACAARABMACwAFAA8ADAALAA0AFwAlABgAIQAZACIAJwAgACIAHAAnABoAHwAnACIAGgAnAB8AHQAfACQAJQAjABgADAANAAEAKQAqACsALAAtAC4ALwAwADEAMgAzAC0ALwAxADQANQAzADYANwArADgANwA4ADkAKQA6ACoAOQA4ADsANQA2ACkAKQAyACwAKQAsADwAOQA0ADUAOQA1ADcAKQA2ADIANwA1ACkAPAAvADkAPAA6ACkAOQA7ADwAPAA7ADoALwA0ADkALAAvADwAMwAyADYANQA9ADMAMgAtACwAPQA1ADQAPQA0ADEALgAwAC8ALAAuAC8AKQArADcAOwArADoAKwA7ADgAKwAqADoAPgA/AEAAPgBAAEEAQgBDAEQAQgBEAEUARgBHAEgAPgBJAD8ASgBFAEYASgBGAEsASABJAD4ATABNAE4ASwBOAE8ASgBPAFAARgBIAEwATABIAD4AQQBCAEoATAA+AEEASwBGAEwAQQBRAE0ASwBPAEoAUABRAEEAQgBFAEoAQgBAAEMAQABCAEEASQBIAEcARQBEAEYARgBEAEcASgBQAEEAQQBNAEwATABOAEsAUQBPAE4AUQBOAE0ATwBRAFAAUgBTAFQAVQBWAFcAWABXAFkAWgBWAFsAVABTAFoAXABSAFQAVQBXAFgAWABZAF0AXgBfAGAAXABhAGIAYwBkAF8AXgBVAFgAXgBYAGMAZQBdAFwAWwBVAF4AWABdAGUAYwBYAGUAZgBUAFsAXABUAGYAYABhAGYAYwBfAF4AZgBhAFwAZQBkAGMAZQBiAGQAZABgAF8AUgBcAF0AXQBZAGcAWgBbAFQAXQBnAFIAWwBWAFUAUgBnAFMAXgBgAFsAXABiAGUAWwBgAGYAYQBgAGIAYgBgAGQAaABpAGoAawBsAG0AagBuAG8AcABsAHEAaABqAG8AcgBzAHQAdQB2AHcAeAB5AHMAegBuAHAAcgBoAG8AdQB6AHAAcQBsAGsAawBoAHIAeABvAHoAeAB6AHUAcgBvAHgAcQBrAHIAdQBwAHEAcQB0AHYAdQB3AHgAeAB3AHkAbwBuAHoAaQBoAGsAbAB7AG0AbABwAHwAbQBpAGsAfABwAG4AbAB8AHsAcQB2AHUAeABzAHIAcgB0AHEAdgB0AHMAeQB2AHMAdgB5AHcAfQB+AH8AgACBAH0AggCDAIQAhQCGAH4AgAB/AIcAiACHAIYAiQCKAIsAhQCMAIIAiACCAIAAjQCJAIsAjQCLAIUAfQCJAI0AhQCCAIgAiACGAIUAhQB+AI0AiwCMAIUAgACEAIEAggCMAI4AgQCKAH0AigCJAH0AggCEAIAAgwCCAI4AjwCLAIoAiwCPAIwAjACPAI4AjQB+AH0AfQB/AIAAgACHAIgAhwB+AIYAfwB+AIcAkACRAJIAkQCTAJQAlQCWAJcAmACZAJoAlQCTAJAAmwCSAJwAmwCQAJIAkwCVAJgAnQCTAJgAmwCdAJ4AnQCYAJ4AnACSAJQAnwCQAJsAnwCVAJAAlQCfAJYAmgCeAJgAmgCgAJ4AoQCbAJ4AlwCYAJUAlwCZAJgAoQCeAKAAoQCfAJsAoQCWAJ8AkACTAJEAkwCdAJQAnQCbAJwAnACUAJ0AkgCRAJQAogCjAKQApQCkAKYAowCnAKgAqQCmAKoAqwCpAKwApwCtAKsArQCpAKsArgCnAKMApQCuAKIArgCjAKIApwCuAK8AqQCtAK8AsACpAK8AsQClALAAsACvALEArgCxAK8AqQClAKYAowCoALIAqgCsAKkAqwCsAKcArACoAKcApAClAKIApACjALIApQCpALAArQCnAK8ArgClALEAswC0ALUAtAC2ALUAtwC4ALkAtwC6ALgAtAC7ALYAvAC9AL4AvAC+AL8AugDAAMEAwgC8ALcAugDDAMAAvAC6ALcAxAC8AMIAxADCALQAxADDAL0AwwDFAMYAvADEAL0AxQC6AL8AvQDDAMYAvwC+AL0AswDAAMMAtACzAMMAtADDAMQAugDBALgAtADCALsAwgC5ALsAwgC3ALkAwACzAMEAwQCzALUAugC8AL8AwwC6AMUAvQDGAL8AvwDGAMUAxwDIAMkAygDLAMwAywDNAMwAxwDOAMgAzwDQANEA0gDTANAA1ADSANUA0gDWANUAygDXAMsAzwDKAM4AzwDOAMcA0gDPANYA1wDUAMsA0wDUANcA2ADKANEA1QDLANQAxwDWAM8A1gDHANkA2QDHAMkA2gDVANkA2gDLANUAzgDKAMwAzADIAM4A2QDVANYA2gDNAMsAygDPANEAzwDSANAA1wDKANgA0gDUANMA0QDTANcA0QDQANMA1wDYANEA2wDcAN0A3gDfAOAA4QDiAOMA5ADlAOYA5wDgAOUA3ADoAOkA6gDrAOkA6wDsAN0A2wDiAOEA2wDdAOIA6ADbAN4A2wDhAN4A6ADeAO0A6gDoAOcA6ADtAOcA7ADnAOQA7ADqAOcA3QDsAOQA3QDkAOIA6QDrAN0A3QDcAOkA3wDhAO4A7gDhAOMA5QDkAOcA3gDhAN8A5wDtAOAA7QDeAOAA4wDiAOYA4gDkAOYA2wDoANwA6ADqAOkA6gDsAOsA7wDwAPEA7wDxAPIA8wDvAPIA9ADzAPUA9gD0APUA9wD0APYA+AD5APoA+gD5APsA/AD6AP0A/gD/AAABAQH4APcA+gDvAPQA+gD0APgA/QD7AAIB+gDwAO8AAwH5AAQBBQEGAQcBBQEHAf8ACAEJAQoBCwEMAQYBBQH+AAgBCAH+AA0BAAEOAQ0BDwEQAQwBCAEPAQUBBQEPAQsBDQEOAREBDQERARIB8AD6APwA9ADvAPMA+AD0APcA+QD4AAEB+QABAQQB+wADAQIB+wD5AAMB+gD7AP0A/wD+AAUBCwEGAQUBDAELAQ8BCgEQAQ8BCgEPAQgBEwEJAQgBEgETAQgBEgEIAQ0BAAENAf4A8AD8APEAFAEVARYBFwEYARkBFQEaARYBGwEcAR0BFAEWAR4BHgEfASABFwEZARQBFgEbAR0BIQEiARcBHQEiASEBHgEWASMBIwEWAR0BIAEXAR4BFwEUAR4BIwEfAR4BIAEkARcBFwEkASUBJQEfASEBHAEiAR0BIgEYARcBJgEYASIBJgEiARwBHAEbARoBGgEbARYBFQEUARkBFwElASEBIQEfAR0BHQEfASMBJAEgAR8BJAEfASUBJwEoASkBKgErASwBKQEoAS0BKQEtAS4BLwEwASwBLgExATIBMwE0ATUBNgEzATUBNQE0ATcBOAEzATYBOAEuATIBNwEsATUBNQEsAScBNwEvASwBOQEyAS8BOQEvATcBOAEyATkBNgEpAS4BNgEuATgBNQEnASkBNQEpATYBOQE6ATgBOgE7ATgBOwEzATgBNwE6ATkBOwE3ATQBMAEqASwBMQEwATIBKwEnASwBMAEvATIBMQEuAS0BJwErASgBOwE0ATMBOwE6ATcBPAE9AT4BPwFAAT0BPgFBAUIBPgFCAUMBPwFEAUABRQFCAUYBPAE+AUcBRQFIAUQBSQFHAUoBSgFLAUwBTQFOAU8BUAFFAUQBQwFFAVABSQE/ATwBSQE8AUcBTAFEAT8BTAE/AUkBUAFEAUwBTQFDAVABTQE+AUMBRwE+AU0BTQFPAUcBSwFOAU0BUAFLAU0BSQFKAUwBTwFOAUoBRQFGAUgBPQE8AT8BQAFEAUgBQgFFAUMBPQFBAT4BTAFLAVABSgFOAUsBSgFHAU8BUQFSAVMBVAFVAVYBVwFYAVkBWgFbAVUBXAFdAVoBVAFWAV4BVwFfAVEBYAFaAVQBUwFeAVcBUwFXAVEBYQFeAVMBYAFUAWEBYAFiAVwBYQFTAWMBYQFjAWABYgFSAVwBYwFiAWABVAFeAWEBWgFgAVwBXgFYAVcBWAFeAVYBWgFVAVQBWwFaAV0BXwFdAVwBWQFdAV8BWQFfAVcBXwFcAVIBXwFSAVEBYwFSAWIBYwFTAVIBZAFlAWYBZwFoAWkBZAFmAWoBaQFrAWcBagFoAWwBbAFoAW0BZAFqAWwBZQFkAW4BbgFkAW8BZwFrAXABcQFyAW8BbgFzAXQBdQFyAXEBbwFyAXYBcAF3AWUBbAFtAW8BcAFlAW4BcQFtAWcBbwFtAXEBbwF2AW4BdgFzAW4BcAF0AXUBcwF2AXIBZAFsAW8BawF3AXABbQFoAWcBZgFlAXcBcAF1AWcBbgF0AXABZwF1AXEBcwFyAXUBcwF1AXQBeAF5AXoBewF8AX0BeQF+AXoBfwF+AXkBfwF7AX0BgAGBAYIBgwGEAYUBhAGGAYUBgAGEAYEBhAF4AYEBewGEAYABeAGEAYMBewGHAYYBiAGGAYcBiAGDAYUBgQGJAYIBggF8AYABfAF7AYABfQF+AX8BegGJAXgBeAGJAYEBfwGHAXsBeQF4AYMBeQGDAYgBhAF7AYYBfwF5AYcBeQGIAYcBhQGGAYgBigGLAYwBjQGOAY8BkAGNAY8BkAGRAY0BkgGKAYwBkwGUAZUBlgGXAZQBigGRAZABlgGYAY0BkQGWAY0BmQGRAYoBmQGKAZIBmgGTAZIBkwGZAZIBkwGaAZgBkQGZAZsBmQGVAZsBlQGUAZcBlwGRAZsBmwGVAZcBjgGaAZwBmgGdAZwBjwGLAZABiwGKAZABnQGSAYwBmAGaAY4BmgGSAZ0BjgGNAZgBlgGRAZcBkwGYAZQBmAGWAZQBmQGTAZUBngGfAaABoQGiAaMBogGkAaMBpAGlAaMBpgGnAagBqQGqAasBrAGtAa4BrwGuAaoBngGwAaUBpAGsAZ4BqQGkAaIBqQGiAacBrwGpAacBrAGvAZ8BnwGvAaYBrAGfAZ4BrwGsAa4BrQGkAbEBqwGuAa0BsQGpAasBqwGtAbEBpgGvAacBnwGoAaABpAGeAaUBpwGhAagBpwGiAaEBqAGfAaYBngGgAbABpAGpAbEBqQGvAaoBrAGkAa0BqwGqAa4BsgGzAbQBtQG2AbcBuAG5AboBuwGzAbUBvAGyAbQBvAG0AbkBvAG5AbgBswGyAb0BvgG/AcABwQG2Ab0BwgG9AbIBwgHBAb0BwwHCAbIBvgG8AbgBwQG+AbYBtgG+AbgBvgHBAb8BwgHDAcABvwHBAcIBvwHCAcABsgG8AcMBswG9AbUBtgG6AbcBvQG2AbUBuwG0AbMBuAG6AbYBvAHAAcMBvAG+AcABxAHFAcYBxwHIAckBygHJAcsBzAHNAc4BzwHQAdEBzQHKAcsB0gHRAdMB0QHNAcwB0AHPAccBxQHHAcoB0gHFAc0BzQHFAcoB0gHNAdEBxgHSAdMB0wHQAcQBxgHTAcQBygHHAckBzQHLAc4B0QHUAdUB0QHMAdQBzgHUAcwByAHHAc8BzwHRAdUBzwHVAcgBxwHFAcQB0QHQAdMB0AHHAcQBxQHSAcYB1gHXAdgB2QHWAdgB1gHaAdsB1gHbAdwB1gHcAdcB3QHeAdgB3gHZAdgB3wHYAdcB3QHYAd8B4AHdAeEB2wHiAdwB2QHaAdYB4AHeAd0B4wHkAeUB4wHlAeYB4wHnAegB6QHnAeMB6gHrAewB4AHZAd4B6AHtAe4B4wHvAeQB8AHpAewB8QHyAdkB7AHmAdkB8wH0AfUB9gH3AfgB+QH6AfsB3wH8Af0B/gH/AQAC3wH9AQAC4QHdAQEC3QHfAQEC3AHiAdcB1wHiAd8B3wHiAfwBAQLfAf8BAgLkAQMCBAIFAgYC+gH5AQcCCALvAQkC7wEFAgkC5AECAgoC9gHlAQsC5AELAuUBCwIMAgcC+wEFAu4B7wEIAuQBCAIDAuQB+wH6AQ0CCwIKAgwC5AEKAgsCCQIFAgQCDQL6AQ4C+gEHAg8CBwIMAg8CDgL6AQ8C+wENAgUCBQINAgYCEALxAdkB2QERAtoB2QHlAREC2QHmAeUBEgITAhQCFQISAhQCFgIXAhgCGQIaAhsCGQIbAhwCHQIYAh4CHwIdAh4CIAIhAiICIwISAiQCEgIjAhMCGgIZAiUCJQIhAhoCJgL3AfQBJgL0AfMBJwIoAikCJAIqAiMCIgL4ASQCIgIlAvgBIgIhAiUCJAL4ASYCJgL4AfcBGgIrAhYC2gEsAtsBLAL2AS0C2wEuAuIBLAIuAtsBLAItAi4CLwItAiUCGQIvAiUCLwLiAS4CLwIuAi0CLQL2AfgBJQItAvgB7gH5AfsBCwIHAvcB9gELAvcB9gEsAtoB7AHjAeYBMAIxAjICGgIhAiACMwLwATQCMAIzAjQCNQI2AjcCMAI0AjECOAI5Au0BJAInAikCJAIpAioCNQI3AjoCOQI1AjoCOQL1AfkB7QE5AvkBFgIUAhcC6AE1Au0BIAIiAiQCGQI7AvwBGQI8AjsC4gEZAvwBLwIZAuIBKwIVAhYCPQIfAh4CKwISAhUCHwIbAh0CHQIaAhYCMwIwAjYCJwLzAfUBKAI5AjoCJgLzAScCJgInAj4CMAIyAjYCNgI/AkAC4wEFAu8B3wEAAv8BQQJCAkMCQQJDAkQCAQJDAkIC4AHhAUUC4QEBAkUCQwJGAkQCRAJGAkcCRQJCAkECSAJJAkoCSwJMAk0CNALqAfIB7AHyAeoB8QFFAkECTgJPAlACUQJKAlICUwJSAkoCUQJIAkoC/wH+AVQCVAJVAv8B/wFWAlcC/wFVAlYCAQL/AUMCQwL/AUYCSQJYAlkCSQJZAloCUwJbAlwCXQJcAl4CXwJgAmECYgJjAmQCYgJZAmMCYAJlAkwCZgJnAmgCTgJMAksCTAJlAmkCWgJKAkkCYgJKAloCZQJdAl4CWgJZAmICSwJNAlgCUwJcAl0CSQJLAlgCZAJjAlsCZAJbAlMCXgJpAmUCTAJpAk0CQQJOAksC4AFFAvEB8QFIAvIBSAJBAkkCQQJLAkkCagJrAmwCbQJuAm8CcAJrAmoCcQJyAnMCcwJ0AnUCdgJoAl8CbQJvAncCdwJvAngCcwJ1Am8CbwJxAnMCeQJ0AmECdQJ0AnkCegJ7AnwCbwJ1An0CdQJ+An0CeQJ+AnUCfwJrAnACgAJqAnICcgKBAnQCcgJ0AnMCegKCAnsCRwJGAoMCgwJGAv8BdwJ4AoQChAKFAoMChAKDAv8BhAJ4AoUCeAJ+AoUCfgJQAoMChQJ+AoMCeAJvAn0CfQJ+AngCYAKGAmUCUgJTAl0CYAJMAnkCTgJ5AkwCUAJ5Ak4ChwKIAjICUQKIAocCRwKDAlACeQJQAn4CiQKKAogCiwIxAjQCMgKKAj8CdgJmAmgCjAJfAmECdAJ8Ao0CdAKNAmECcgKOAnoCjQKPAowCewKPAo0CkAJmAnYCbAKRAmoCagKRAo4CdAKBAnwC/wFXAoQChAKSApMCkgKEAlcCgAJxAm8CdwKEAm0CbQKEApMCgAJuAmoCcgJqApQCiwKHAjECiAKVAokCjAKWApUCjwKWAowCYAJ5AmECMQKHAjICYgJkAkoCSgJkAlMCRQIBAkIClwKIAlECkAKXAlEC2QHgARACEALgAfEBEQLlAdoB7gHtAfkB7AHZAfIB7AHpAeMB6gHwAesBNALwAeoB8AHsAesBGwIaAh0CGgIgAisCHAIbAh8CFgIYAh0CIAISAisCJwIkAj4CPgIkAiYCJAISAiACKAInAjkCOQInAvUBNQI4Au0BNQI5AjgCBwL5AfQBBwL0AfcB6AE2AjUCPwI2AjIC6QEzAucBMwLoAecBQAI3AjYCFgIVAhQCPQI8AhwCHAI8AhkCHwI9AhwCMwI2AugB9AH5AfUB5QH2AdoBBQLjAegB7gEFAugBMwLpAfABQQJIAvEBZgKQAmcCkAJSAmcCZwJSAl0CQQJEAk8CQQJPAk4CaAJnAl0CSAJRAosC8gFIAjQCNAJIAosCgAJyAnECagKOApQCjgJyApQCkwJwAm0CcAJuAm0CbgKAAm8CcAJqAm4CfAJ7Ao0CgQJ6AnwCXwKMAnYCdgKMAogCiAKMApUCjAJhAo0CcgJ6AoECkAJ2AogCjgKCAnoCYAJfAoYClwKQAogCiwJRAocCiAKKAjICkQKCAo4CkwKSApgCkwKYAnACcAKYAn8ChgJfAmgCaAJdAmUCaAJlAoYCRAJQAk8CRwJQAkQCkAJRAlICmQKaApsCnAKbApoCnQKeAp8CngKdAqACoQKiAqMCpAKlAqYCpQKnAqgCogKhAqkCoQKqAqsCqQKhAqsCrAKtAq4CrAKfAq0CpQKvApwCsAKxArICsgKfAqwCnwKyArECpQKpArMCmgKpAqUCtAK1Aq8CtQKcAq8CmQKpApoCswKpArYCmwKpApkCmwKiAqkCmwKjAqICtAK3ArUCtwK4ArUCnAK1ApsCmwK1ArkCuQKjApsCsgKsAroCrAK7AroCpAKvAqUCrwK8ArQCrwKkArwCpAKmAr0CvgK/AsACwAKtAsECwQK1ArgCpQLCAqcCsgK6ArACwwLEAsUCxQLEArECsALGArECnwKxAp0CwwLFAscCtQLIArkCvwLJAqwCwAK/Aq4CrgK/AqwCygKfAp4CoAKhAqMCywLBAq0CywKtAsoCowLMAp4CygLNAssCwQLOAsgCzgLPAsgCzgLQAs8CywLRAs4CywLOAsECzgLRAtACowK5AswCuQLSAtMC1ALVAp4CuQLTAswCzALTAp4CzwLQAtICyALPArkCngKgAqMCngLNAsoCzwLSArkCpQKoAqYCyQK7AqwCwAKuAq0CygKtAp8CpQKcApoCwQLIArUC1gLXAtgC2QLWAtgCqQLYAtoC2ALXAtoCqwLYAqkC2QLbAtYC2wLcAtYC1gLcAtcCsQLEAp0C3QLDAp0CnQLDAqACwwLHAqACxALdAp0CxALDAt0CvgLeAskC3wLgAsECuALfAsEC4QLiArcCwQLgAuMCwALeAr4CtwLiArgCuALiAt8CtAK8AuEC5ALlAqQCpALlArwCvQLkAqQCwALjAt4CwQLjAsACtALhArcCvgLJAr8C5gLnAugC6QLmAugC6gLmAukC6wK2AuYC6wLmAuwC7QLuAu8C8ALxAvIC7wLuAqoCpQLzAsIC9AKrAqoC2gKrAvQCsALvAsYC7AL1AvMC9gLsAuoCtgLrArMC9gLqAvcC6ALqAukC+ALvArAC7QLvAvgC6wLzAqUC8wLrAuwC+AKwAvkC+gL7AuwC9gL6AuwC/AL9AvEC7AL7AvUC6gLoAvcC/gL8AvAC/wIAA/4C/wL+AvACAAMBAwID8AL8AvECAwP3AugCAwPoAv0C6ALxAv0CBAPHAgUDpQKzAusC5gK2AtoC2gL0AuYC+QKwAroCBQPHAgYDxgLvAgYDBwMEA6oCBAPvAqoCqgKhAqACBwOqAqACBwOgAscCCAMJAwQD7wIEAwkD7wIJAwYDBgPHAsUC+AL/AvACqgLuAvQCAQP4AvkC+ALwAu0C8ALuAu0C8gLuAvAC7gLyAgoDCwMKAwwD6AINAw4D8QIPA/ICCgMLA+4C5gIQA+cC5gILAxAD6ALnAhAD5gL0AgsDDwPxAugCDwPoAg4D9ALuAgsD6AIQAw0DAAP4AgEDAAP/AvgC7ALmAuoC2QLcAtsCqwLaAtkC2QLaAtwCtgKpAtoC2AKrAtkC3ALaAtcCxgIRA7ECCQMIAwYDBAMHA8cCsQIRA8UCxgIGAxEDCAMEAwUDCAMFAwYDBgPFAhEDEgMDAxMDFAP3AhUD/QL8AhYD/AL+AhcD/gIYAxcD/AIXAxkDAwP9AhYDAwMWAxMDAwMSAxUDFgP8AhkDGgP2AhsD9gIUAxsD+wL6AhoDGAMAAwID/gIAAxgD+gL2AhoDHAP7AhoD9gL3AhQD9wIDAxUDzQLRAssCngIdA9QC0wIdA54CHQPVAtQC1QLNAp4CHgMfAyADHQMhAyIDIwMkAyUDIgMmAx0DIQMmAyIDJwMlA9AC0QIoAycDKQMkAyEDHwMqAyADJAMrAywDKAMjAycDJAMtAy4DLwMwAyYDIAMxAx4DJgMhAy8DMAMyAzMDNAMqAzUDJgMgAygDIQMuAy8DLgM2Ay8DHgMxAyQDJgMwAyADMAMxAyADMQMrAyQDIwMlAycDNAM1AyMDLAMtAyQDJAMuAyEDKAMgAzQDKAM0AyMDNwMeAyQDJAMjAzcDIwMeAzcDLwM2AzIDLwMyAzADLgMtAzYDMQMzAysDMAMzAzEDLAMrAy0DNgMzAzIDLQMrAzMDNQM4AyMDIwM4AzkDIwM5Ax4DNAMgAyoDHgM5Ax8DMwM2Ay0D0AI6A9ICJgPNAtUCHQMmA9UCzQIoA9EC0wIpAyED0AIlAzoDOgPTAtICOgMkA9MCJgMoA80C0wIhAx0D0wIkAykDOgMlAyQD0QInA9AC8gIPAzsDDQMQAzwD8gI7Az0DDwMOAz4DPAMQAz8DPAM/A0ADDANBAwsDDAMKA0IDEAMLAz8DDgMNA0MDCgPyAj0DOwMPAz4DPgMOA0MDQgMKAz0DPwMLA0EDQwMNAzwDRANFA0YDRQNEA0cDPQNIA0IDSAM7A0kDSgMMA0sDSwNCA0wDOwNNA0kDPwNKA04DQAM/A04DTgNKA08DUANAA1EDQANOA1EDQwNQA1IDTANIA0YDTwNRA04DUwNGA0UDUQNPA1QDVQNWA1cDWANZA1oDVgNQA1sDRgNTA0wDSgNLA08DWANFA1kDUANWA1IDRgNIA0kDTANYA1wDRgNJA10DXQNJA1UDTwNLA0wDTwNMA14DWANMA1MDRQNYA1MDUgNJA00DSQNWA1UDUQNZA1sDUANRA1sDSQNSA1YDWQNFA1sDXgNMA1wDTwNeA1QDWgNZA18DWQNRA18DUQNUA18DWANaA1wDXANaA1QDWwNHA1YDVgNHA1cDRgNdA0QDWwNFA0cDXANUA14DWgNfA1QDQwM8A0ADDANCA0sDPgNDA1IDOwM+A00DPQM7A0gDDAM/A0EDDANKAz8DQwNAA1ADPgNSA00DQgNIA0wDYANhA2IDYwNkA2UDYwNlA2YDZwNoA2kDZwNpA2oDawNoA2wDZwNqA20DawNsA24DaANvA2wDbwNwA2wDbANxA3IDbANyA24DbANwA3EDZwNvA2gDbQNzA2cDZwNzA28DcwNwA28DdAN1A3YDYAN1A3QDdQNgA2IDagN1A20DdgN1A2oDdQNiA20DbQNiA3cDbQN3A3MDeAN5A3oDegN7A3wDfQNkA2MDfgN/A2oDagN/A3YDegOAA3gDaAOBA2kDaQN+A2oDggODA4QDhAODA4UDhAOFA2sDhAOGA4cDbgNyA4gDbgOIA2sDawOJA4QDiQOKA4sDiQOLA4QDawOIA4oDawOKA4kDhAOLA4YDYwOMA40DhwONA4QDYwNmA4wDhAONA4IDjQOMA4IDgwOOA4UDjwN0A3wDeQN9A5ADdAOPA2ADegN5A5EDegORA3sDkgOTA5QDlQOWA5cDmAOZA5YDgAOaA5sDmgOcA5sDnQObA54DmwOcA58DmwOfA6ADoQOiA6MDgQOkA6UDpgOnA4EDqAOiA6kDqgOoA6kDqwOsA6gDrAOtA6gDqgOrA6gDgQOnA6QDgQN+A2kDjgOuA6cDjgOnA6YDrwOwA7EDsQOwA64DZgOyA4wDeAObA50DeAOAA5sDdgN/A6sDnwOZA6ADdgOqA3QDqgOpA3QDZAOYA2UDowOaA4ADjgOmA4UDhQOmA7MDfgOlA6wDngOgA2QDZAOgA5gDZgOVA7IDggOxA4MDgwOxA44DdgOrA6oDjAOUA4IDdAOpA7QDtAOhA3oDkwOwA68DswOBA2gDpQN+A4EDowOAA6EDoQOAA3oDqwN/A6wDmQOYA6ADoQOpA6IDoQO0A6kDgQOzA6YDoAOeA5sDlQOYA5YDmANmA2UDrgOOA7EDsQOCA68DlwOyA5UDkgOyA5cDrwOUA5MDrwOCA5QDlAOyA5IDlAOMA7IDlQNmA5gDfgOsA38DYQNgA48DewO1A7YDtwO1A3kDYwO4A30DtgOPA3wDkAO4A7cDhwOGA40DjQOGA7kDfQO4A5ADeQO1A5EDkQO1A3sDewO2A3wDkAO3A3kDYwONA7kDawOFA7MDtAN8A3QDngN9A3kDZAN9A54DnQOeA3kDeQN4A50DtAN6A3wDaANrA7MDugO7A7wDugO9A74DugO+A78DugO/A8ADwQPCA8MDxAPFA8YDxAPHA8UDxQPHA78DyAPJA8oDyAPLA8wDzAPLA8QDyAPMA8kDywPNA8QDzQPHA8QDxwPAA78DzgPPA8gD0APLA8gD0APIA88D0APPA9EDywPQA9ID0gPQA9EDzQPLA9IDzQPSA9MDzQPTA9QDugPAA7sDzQPUA8cDxwPUA9UDwAPVA7sDwAPHA9UDvwO+A9YD1wPYA8ED2APXA9kDyQPMA9oDvgPbA9wD3QPCA94D3wPgA+EDyAPiA84DyAPKA+IDzgPiA+MDzgPjA88DygPkA+UDygPlA+ID5gPlA+cD5QPkA+cD5QPmA+ID4wPiA+YD5APfA+ED5wPkA+EDygPJA+gD2QPpA+oD6QPfA+sD6gPpA+sD6wPoA+wDwQPDA+0D3wPkA+sD6wPkA+gD2QPXA+kD3wPpA+AD7gPvA/AD6wPsA/ED8gPzA+4D9AP1A/YD9QPyA/YD9AP2A/cD+AP5A/oD+QP7A/oD+QP4A/wD/QPYA/sD/gPeA/8D/gP/AwAEAQQCBAMEBAT+AwAEBQQEBAAE3AMEBAUEBgTcAwUEBwQIBAkECATcAwYECAQGBAkECgQLBAwE3gP5A/8D8QPsAw0E7AMKBA0E6APJAwsEwgP9A/kD+QP9A/sD1gMIBAcEDgT3A/oD6gPrA+8D+QP8A/8D2gPMAwIEzAPGAwIEDwQQBAIEAgQQBAME2QP1A/QD2QPzA/UD2QPqA/MDxgPFAw8E1gO+AwgEvgPcAwgExQPWAwcE2wPdA/4D2wP+AwQE3QPeA/4D8QMNBPADDwQCBMYDCQQQBA8ECQQPBAcEBwQPBMUD+QPeA8IDDgT6A/sDDgT7A9gDBATcA9sD9wMOBPQD9AMOBNgD9APYA9kDDATaAwIEAQQMBAIECwQKBOwDCwTsA+gD8APvA/ED8gP1A/MD8QPvA+sD7gPzA+8D7wPzA+oDDAQLBNoD2gMLBMkDwQPtAxEEEgTDAxMEEwS9AxQEFQS9AxME7QPDAxIEwwMVBBME6QPXAxYE6QMWBOAD1wPBAxEEugO8AxQEugMUBL0D2wMVBMMDygPoA+QD/QPBA9gD/QPCA8ED3QPbA8MDwgPdA8MDxQO/A9YDzAPEA8YDvQMVBL4DFQTbA74DFwQYBBkEGgQbBBwEHAQdBB4EHAQbBB0EHwQgBCEEHwQhBCIEHgQdBCMEHQQbBCIEJAQXBBsEJAQlBCYEJwQoBCkEHgQqBBoEHgQaBBwEIAQrBCEEJwQpBCUEKwQeBCMEIgQjBB0EIgQhBCMEIwQhBCsEJAQbBCwELAQbBBoEJgQtBCQELQQXBCQELgQvBDAELgQwBBkEMQQXBBkEMQQZBDAEGwQxBDAEGwQXBDEEGwQwBCIEKQQmBCUEHwQiBDAEMgQzBDAEMwQfBDAENAQ1BB8ENQQgBB8ELAQaBCoENgQsBCoENgQ3BCcENgQnBCUEJQQsBDYEJAQsBCUENwQ4BCcEJwQ4BDkEOgQ7BDUEJwQ5BCgENQQ8BCAEPQQ+BCYEKQQ/BEAEOwRBBEIEOwRCBDUEKQRABD0EQwREBCsEJgQ+BEUEOQRGBD8EPQRABD4ENgRHBEgENgRIBDcEOwRJBEEEJgRFBEoEJgRKBC0EOARGBDkENARLBEwETQRLBDQEOQQ/BCgENARMBDoEOgRMBEkEOAQ3BEYENwRIBEYEOgRJBDsELgROBE8ELgRPBC8EMgRQBDMEMgQvBFAEKwREBFEENQRCBDwEMwRQBEsEKwRRBB4EIAQ8BEMEGARSBE4EKgRHBDYEIARDBCsEGAROBC4EKAQ/BCkEKgQeBEcELQRTBFIELQRSBBgELQRKBFMEMwRNBB8EHwRNBDQEFwQtBBgEGQQYBC4EMgQwBC8EKQQ9BCYENQQ0BDoEMwRLBE0EVARVBFYEVwRYBFkEWgRbBFwEXQReBFsEXwRaBFwEYARaBF8EYQRiBGAEYwRhBGAEXQRkBGUEZARmBGUEXQRmBGQEYQRlBGIEWwRnBGYEZwRiBGYEaARpBGAEagRYBFcEawRjBGwEXgRtBG4EbgRtBG8EcARxBG0EagRXBGkEVARpBGgEagRpBFQEcgRdBGUEcwRqBFYEZgRiBGUEaQR0BGAEdARjBGAEdARsBGMEVwRsBHQEVARoBHUEaARgBHUEdQRgBF8EagRUBFYEYARnBFoEZgRdBFsEYARiBGcEWgRnBFsEdgReBF0EXgRuBHcEXgR3BFsEbQReBHYEcQRvBG0EaQRXBHQEVwR4BGwEYwRrBGEEYQRrBHIEYQRyBGUEbAR4BGsEXQRyBHYEagRzBFgEVAR1BHkEcgRrBHoEcARtBHsEcwRWBHwEVQRUBHkEVQR5BH0EVgR9BHwEVwRZBH4EVwR+BH8EWARzBIAEWASABIEEVwR/BIIEcQRwBIMEcAR7BIMEbwRxBIQEhQRvBIQEWQRYBIEEWQSBBIYEXASHBIgEbQSJBHsEdwRuBIoEhwR3BIoEdgRyBIsEiwRyBIwEdgSLBIkEbQR2BIkEbwSFBIoEawSNBHoEbgRvBIoEcgR6BIwEXwRcBI4EeARXBIIEXASIBI4EdQSPBHkEhwSQBIgEcwR8BIAEeASCBJEEcQSDBIQEawR4BJEEawSRBI0EdQRfBI4EdQSOBI8EWQSGBH4EVgRVBH0EhwRcBFsEWwR3BIcEkgSTBJQElASTBJUElgSSBJcElASYBJkElgSTBJIElASVBJgEmgSXBJsElwSSBJsEmgSbBJwEmgScBJ0EmASeBJ8EmASVBKAElgSXBKEEkwSWBKEEogSTBKEElQSTBKAEkwSiBKAEmASgBJ4ElwSaBJ0ElwSdBKEEmQSYBJ8EkgSUBKMEkgSjBKQEkgSkBKUEmwSSBKUEmwSlBJwEmQSfBKMElASZBKMEpgSnBKgEqQSqBKgEqASqBKYEqwSnBKwEpwSrBK0ErgSqBKkEpwSmBKwEqQSvBLAEqQSwBK4EqwSxBLIEqwSyBK0ErQSyBLMEpwStBLMEqASnBLQEqAS0BKkEqQS0BK8ErgSwBLUErgS1BLYEpgS3BLgEpgS4BKwEqgS2BLcEqgS3BKYErgS2BKoErAS4BLEErASxBKsEuQS6BLsEvAS9BL4EvAS+BL8EuQS7BMAEugS9BLsEuQTABMEEvgS9BLoEvATCBMMEvQS8BMMEwATEBMUEvQTDBMYEvgTHBL8EvwTHBMIEvgS6BMcEugTIBMcEvAS/BMIEuQTBBMkEugS5BMoEugTKBMgEuQTJBMoEwQTFBMkEvQTGBMQEuwS9BMQEwAS7BMQEwQTABMUEywTMBM0EzgTLBM0EzwTOBM0E0ATRBNIE0wTMBMsEzgTPBNEE0wTUBMwEzwTSBNEE0gTVBNAE0gTWBNUE0wTXBNgE0QTZBNoEywTaBNcE0QTVBNkEzwTWBNIEzQTbBNYEzQTWBM8EzATcBNsEzATbBM0E1ATYBNwE1ATcBMwE0wTYBN0E0wTdBNQE3QTYBNQEywTXBNME0QTaBM4EzgTaBMsE0ATVBNEE3gTfBOAE4QTiBOME3gTkBOUE3gTlBN8E5gTnBOIE6ATpBOAE6gTrBOwE7QTuBO8E6wTwBOwE8QThBOME8QTjBPIE5ATtBO8E5ATvBPME9AT1BPYE9wTuBOQE+ATxBPkE+AT5BPoE9wT7BPwE9wT8BP0E9wT9BP4E9QT/BAAFAQUCBQMFAQUDBQQFBQUGBQcFBQUHBQgFCQUBBQQFCQUEBQoF+wQLBQwF+wQMBfwEBQUIBQ0F6wQNBQ4F8ATrBA4F8AQOBQ8FEAXwBA8F9wT+BBEFCwXeBOkE6wQFBQ0FAQXxBAIFEgUJBQoF8QQBBeEE9QQQBf8EAgUTBQMF9gQUBRUF3gT3BOQE9wQWBe4EAQUJBeEE4QQJBegEFwX4BBgFAgXxBPgEEgULBegECwXpBOgE6wTqBAUFGQUaBRsFHAX0BB0FHgUfBSAFHgUgBSEFIgUjBRsFJAUlBSYF7ATwBBwF8AT0BBwFHwUZBSAFHgUnBSgF7gQpBSoFJAUmBSMFKwXqBBwFJwUeBSEFKQUnBSwFKQUsBS0FKQUtBSoFGgUiBRsFHQUuBS8FHQUvBTAFMQUyBTMFBgU0BQcFNQU2BTIFNAUrBTcFNAU3BTgFOQU6BTYFOQUeBTsFFwUkBTEFKwU8BTcFNQU5BTYFKAUWBREFKAURBT0FOwUoBT4FOwU+BT8FOwUeBSgFHQUwBUAFHAVBBUAFHAVABUIFQQUdBUAFFwUzBUMFLgX2BBUFOQU/BToF9gQuBfQE9AQuBR0FKAXuBBYFKAUnBe4EMQUkBSIFHwUeBTkFGgUfBTkF6gTsBBwFNAXqBCsF6QTeBOAE5gToBOAE5gTgBOcE7gQqBe8E4QTmBOIE8QTyBPkE9gT1BAAF9gQABRQFCwX7BN4E+wT3BN4EEAUPBf8E6gQ0BQUFCwUSBQwFCQUSBegERAUCBfgEFwVEBfgEFgX3BBEFAgVEBRMFEgUKBQwFIgUkBSMFGAX4BEUF+AT6BEUFJAUYBUUFJAVFBSUFJwUhBSwFFwUYBSQFKAU9BT4FFwUxBTMFHAVCBTwFNQUiBRoFMQUiBTUFMQU1BTIFNQUaBTkFNAU4BQcFRAVDBRMFLgUVBS8FRAUXBUMF5ATuBO0E4QToBOYE9ATwBBAFBQU0BQYF9AQQBfUEKQXuBCcFGQUfBRoFPwU5BTsFHAU8BSsFQQUcBR0F5ATzBOUERgVHBUgFSQVKBUsFTAVKBUkFTQVMBUkFTQVJBU4FTwVQBVEFUgVNBU4FUgVOBVEFUwVUBU8FVQVWBVcFWAVZBVoFWwVUBVkFWQVUBVwFXQVVBV4FVAVbBV8FVAVXBWAFVgVhBWAFYgVjBWQFYgVkBWUFZgVnBWgFVAVgBVwFXwVSBVEFaQVMBU0FTAVpBUoFaQVqBUoFagVrBUoFUAVPBVQFVAVTBWwFSAVtBW4FXgVVBW8FSwVwBXEFcQVyBUsFcgVxBXMFdAV1BXYFdAVyBXUFXwVbBVIFVwVUBWwFRgVIBXcFRwVGBWIFawVqBWkFVQV4BVYFVQVXBXkFTgVyBVEFcgVJBUsFTgVJBXIFRwV6BW0FSAVHBW0FegVdBW0FYAVXBVYFVgV4BXoFVgVmBWEFUQVyBXQFTwVRBXQFVAVfBVAFewVZBXwFZgV7BXwFZgV8BX0FegV4BVUFegVVBV0FegVmBVYFcgVzBXUFUAVfBVEFRwViBXoFWwVNBVIFWwVpBU0FZgVoBXsFaQVbBVkFegVnBWYFegViBWcFYgVlBX4FawVZBX8FfwVZBVgFRgV3BWIFWQV7BYAFaQVZBWsFgQVoBYIFaAVnBYIFewVoBYMFgwVoBYEFgAV7BYMFWgVZBYAFZwViBX4FZwV+BYIFhAWFBYYFhAWHBYUFhwWIBYUFhQWIBYkFhQWJBYoFiwWFBYoFhgWFBYsFjAWNBYcFhAWMBYcFjgWMBYQFjwWMBY4FjQVsBYcFjQWQBWwFkAVXBWwFeQVXBZAFbAVTBYgFhwVsBYgFhgWRBY4FeQWSBZMFlAWVBY8FVQV5BZMFVQWTBW8FlgWJBZcFlgWXBZgFdAV2BYkFlwWJBXYFkQWZBZoFkQWaBZsFiAVTBXQFUwVPBXQFiwWKBZYFmQWLBZYFmQWWBZwFigWJBZYFiQWIBXQFnQWMBXkFjAWVBZIFeQWMBZIFmQWcBZoFlAWeBZUFhgWZBZEFiwWZBYYFmAWfBZwFjQWMBZ0FkAWdBXkFjgWRBZQFjQWdBZAFkQWbBZ4FZgWgBaEFWQVcBXwFZgWhBWEFfQV8BaIFXAVgBaMFpAVcBaUFoAVmBaYFowVgBacFfQWiBagFZgWoBaYFZgV9BagFXAWjBaUFYAVhBakFqQVhBaEFogV8BaQFpwVgBakFfAVcBaQFnAWfBZoFnAWWBZgFjAWPBZUFjgWEBYYFlAWRBZ4FjgWUBY8FYwWqBasFrAWtBUoFSgWtBUsFrAWuBa0FrgWvBa0FsAWxBbIFrgWzBa8FtAWzBa4FtQW2BbcFtQW3BbgFuQW6BX8FfwW7BbwFWAW7BX8FfwW9BbcFvgW9Bb8FwAW+BcEFwgXDBcQFsQXFBbIFsgXFBcYFYwXHBWQFyAW/BckFtAWuBcoFywWuBawFywWsBWsFawWsBUoFtwWxBbgFSAXMBaoFSAVuBcwFzQXEBc4FzQXOBc8FzAXQBaoFwgWrBcMFSwXRBXAFrQXSBdMFrQXUBdIF0wXRBUsF1QXUBdYFtwW0BdcF1wW0BcoFsAW4BbEFdwVIBdgFwgXNBbIFwgXGBcgFqwXCBcgFwgWyBcYFtwXABbEF1wXKBbcFfwW3BcoFywVrBX8FywV/BcoFzQWwBbIFrQXTBUsFswXWBa0FswWtBa8FwgXEBc0FSAWqBdgFqgXQBasFxQWxBdkFwAXZBbEFtwW2BbQFtAW2BdYF2QXABcEFtwW9Bb4FyAXJBasF0AXDBasF1gXUBa0FtAXWBbMFtwW+BcAFqwXJBWMFygWuBcsFvwXaBckF2wXaBb8F2wW/Bb0FxwVjBdwF2wXdBdoF2gXeBckFYwViBXcFqgVjBXcFqgV3BdgFyQXeBd8FvAW5BX8F3QXeBdoFvQW6Bd0FvQXdBdsFfwW6Bb0FyQXfBdwFyQXcBWMF4AXhBeIF4AXiBeMF4gXkBeMF4gXlBeYF4gXmBeQF5QXnBeYF4QXlBeIF4AXjBegF4wXkBbgF6QW4BbAF6QXjBbgFuAXqBbUF5gXqBeQF5AXqBbgF5QXrBecF5QXhBewF6AXPBe0FzQXPBegF7gXvBfAF5wXxBe4F8AXnBe4F8gXzBfQF9AXxBecFtgXwBdYF8AXvBdYF1gXvBdUF6wX1BfYF9wX2BfMF6wX2BfcF7AX1BesF6gXwBbYFtQXqBbYF9wXyBecF5gXnBfAF5gXwBeoF6AXtBfgF9wXzBfIF+QX6BfsF6wXlBewF9wXnBesF6QWwBc0F7AX7BfUF+QX7BewF4wXpBegF9QX7BfoF6QXNBegFyAX8Bb8FvgW/Bf0FvgX9Bf4FyAX/BfwF2QUABgEG2QUBBsUFAgYABsEF/AX9Bb8FwQUABtkFxQUDBsYFvgX+BQQGyAUDBv8FxgUDBsgFxQUBBgUGxQUFBgMGvgUEBgIGvgUCBsEF4QX5BewF8gX0BecF+QUGBvoF6AX4BQYG6AUGBvkF+QXhBeAF6AX5BeAFBwYIBgkGCgYIBgcGCwYMBg0GCAYOBgkGDwYHBgkGDwYJBhAGCQYRBhIGEwYQBgkGCAYUBhUGCAYVBg4GFgYXBhgGEwYJBhIGGQYXBhYGGgYbBhwGGgYcBh0GCAYeBhQGFAYeBh8GGQYgBiEGIgYhBiMGJAYlBhIGFwYZBiEGIQYiBiYGFwYhBiYGFwYmBicGGAYXBhoGGgYXBigGFwYnBigGGgYoBikGHgYqBisGLAYKBgcGHAYtBiwGLAYtBi4GLgYtBi8GLQYcBhsGLQYbBi8GGwYaBjAGMAYaBikGGwYwBi8GMQYeBgoGLAYyBgoGMgYxBgoGCgYeBggGEwYzBjQGLAYuBjIGNQY2BgcGBwY3BjUGNwYHBg8GNgY4BgcGOQY6BjsGPAY9Bj4GHQY/BkAGPgZBBkIGQwY/BkQGOwYWBjkGFgZFBjkGPgZGBkEGQgYQBhMGRwYgBhkGPgZIBkcGSAZJBkoGRwZIBkoGIQYgBiMGIAZLBiMGSAYTBkkGSQYTBjQGIAZHBkwGTAZHBk0GIAZMBksGTAZNBksGRwZKBk0GGQZOBkcGNwZPBjUGRAY/Bh0GPQZGBj4GTwZQBjUGNQZRBjYGUgZTBk4GNwZUBk8GPAZVBj0GVgZXBjgGWAZZBloGOgZTBlIGDwZaBlQGTgZVBjwGNgZRBlsGVwZcBl0GOQZeBl8GYAZZBmEGYgZjBmQGUwZkBmMGUQZlBmYGZwY9BmMGOgZfBmgGaQY/BmoGEAZaBg8GOAZXBkQGWAZaBhAGOwY6BlIGWwZWBjgGQgZYBhAGNgZbBjgGQgZBBlgGQQZrBlkGWAZBBlkGTwZUBmwGbAZUBmAGQwZXBj8GPwZXBmoGUAZPBm0GUAZtBmUGRgY9BmcGWwZcBlYGUQZQBmUGVQZjBj0GVQZTBmMGUwY6BmgGUwZoBmQGVwZdBmoGPwZpBkUGOgY5Bl8GVAZaBmAGRQZpBl4GQQZGBmcGQQZnBmsGYAZaBlkGWwZRBmYGWwZmBlwGOQZFBl4GTwZsBm0GVgZcBlcGbgYRBgkGFQYUBm8GCwYNBnAGcQYLBnAGcgYMBgsGHgYxBioGDgZuBgkGEwYSBjMGcAYNBnMGJAYSBhEGDQYMBnQGbgYOBnUGdgZuBnUGbgZ2BncGcwYNBngGeQYRBnoGJAYRBnsGDAZyBnwGEQZuBncGcgZ9Bn4GcgZ+Bn8GDgYVBoAGgAYVBoEGcAZzBoIGcAaCBoMGcAaDBoQGewYRBnkGEQZ3BnoGDAZ8BnQGDgaABnUGcgZ/BoUGfAZyBoUGDQZ0BngGcwZ4BoIGFAYfBoYGFAaGBocGFAaHBm8GhwaGBogGbwaHBokGigaJBocGiAaKBocGUwZVBk4GDwZUBjcGQAY/BkUGQAZFBhYGUAZRBjUGRAZXBkMGHAYsBgcGHAY4BkQGGAYdBkAGPgZHBjwGQgZIBj4GEwZIBkIGRwZOBjwGTgYZBlIGGAYaBh0GHQYcBkQGHAYHBjgGGQYWBjsGUgYZBjsGFgYYBkAGiwaMBo0GjAaOBo0GCwaPBpAGkQaSBpMGlAaMBpUGlAaWBowGlwaVBosGiwaVBowGmAaZBpIGjQaOBh8GmgabBpwGnQaeBp8GoAafBpsGmgacBqEGoQacBqIGmwaaBqAGoQaiBqMGlwaLBpEGjQYfBqQGnwalBqYGJQYzBhIGJQanBjMGoAalBp8GoAaoBqUGoQapBpoGqQaoBqAGmgapBqAGqgapBqEGqwaRBqwGmAatBq4GmAauBpkGmQajBqIGowauBqoGowaqBqEGmQauBqMGrAaRBq8GkQakBq8GpAaRBosGsAaxBrIGkQarBpgGmAarBq0GkQaYBpIGlwaRBpMGmQaiBpIGswaXBrQGtQaVBrYGtwaVBpcGtwaXBrMGlwaTBrQGuAa5BroGuwaeBrwGvQa+Br8GvgbABr8GwQa/BsIGmwbDBr4GuQbEBsUGuQbFBsYGuQa4BscGxwaeBp0GsgaWBpQGsgaUBrAGsAbIBrEGnwamBp0GnQamBskGygbLBp0GyQbKBp0GnQbLBscGxwbIBrAGywbIBscGxwawBrkGxwa4Bp4GswbMBrcGlAaVBs0Gzga9BsEGlAbNBs8GvAaeBrgGuwbQBp4GwQa9Br8Gtga3BtEGtwbMBtEG0gaTBtMGuAa6BrwGzAbUBtUGxQbWBtcG2AbZBtoG2wbcBs0G3QbeBtgGvwbaBsIG0wbfBuAGvAbhBuIGvAbiBt0GzwbcBuMG5AbUBuUGxgbXBuEGxgbhBroGwwbdBtgGugbhBrwGtgbbBrUGzwbjBtYGlQa1Bs0Gmwa7BsMGmwbQBrsGtAbSBuUGuga5BsYGvgbDBsAGtAaTBtIGlQa3BrYGxQbEBs8GxAaUBs8GwQbCBtMGuwbdBsMGzAblBtQG0gbgBuYGzQbcBs8Guwa8Bt0GwgbfBtMGtQbbBs0GwAbaBr8GzwbWBsUG0gbmBuQG0gbkBuUGwwbYBsAG2AbaBsAGxgbFBtcGzAbbBtEGzAbVBtsG0QbbBrYG0wbgBtIGjgaMBucG5waWBugG5waMBpYGHgYrBqQGsgYlBiQGlgayBukGcgYLBn0GiwaNBqQGsganBiUGsgaxBqcG6AaWBukGfQYLBpAGcQbqBo8GCwZxBo8GJAbpBrIGcQbrBuoGcAaEBnEGJAbsBukG6QbsBu0G7gbvBo4GjgbvBvAGJAZ7BuwGhAbrBnEGjwbxBvIGjwbyBpAG7QbzBukG6AbzBvQG6QbzBugGjwb1BvEG5wb2Bu4G5wbuBo4G5wb0BvYG6Ab0BucGkAbyBvcGkAb3Bn4GkAZ+Bn0G6wb4BuoG6gb4BvUG6gb1Bo8GHgakBh8GKwavBqQGjgYVBm8GHwaOBoYGjgZvBoYGbwb5BoYGiAaGBvkG+QZvBvoG+gZvBokGFQaOBvAG8AaBBhUGzAazBuUGswa0BuUGkwbOBtMGzgbBBtMGnAa+Br0GvQbOBqIGlAbEBrAGsAbEBrkG0AabBp8GngbQBp8Gmwa+BpwGnAa9BqIGogbOBpIGkgbOBpMG+wb8Bv0G/gb/BgAHAQcCBwMHBAcDBwUHBgcHBwgHCQcKBwsHDAcNBw4HDwcMBw4HEAcRBxIHEwcUBxUHEwcVBxYHFwcOBxgHCwcRBxAHEAcZBxoHGwcIBxwH/AYdBx4H/AYeBx8HEAcSByAHIQciByMHIAckBxMHJQciByEHJgcnBygHJwcABwcHDAccBw0HEAcTBxYHEAcWBxkHKQcJByoHKwcYBywHEwckByEHLQcEBy4HHwceBwoHHwcKBwkHLwcwBx0HKAcbBzEH/gYyBzMHNAcPBzUHKAc2BwYHAgf8BvsG/gYnByYH/gYmBzcH/gY3BzIHNQcPBxcHNQcXBzgHMQcbBzQHNAcbBwwHLQc3ByYHLQcuBzcHNwcuBzIHJgcwBy0HKAceBx0HNAcSBxEHMQcKBx4HMQcRBwoHMQc0BxEHCgcRBwsHKAcxBx4HOAcrByUHNAc1BxIHNQcgBxIHNQckByAHNQc4ByQHJgcoBzAHMAcoBx0HNgcnBwcHJQc5ByIHOAclByQHJAclByEHJQc6BzkHIwc7BxQHPAciBzkHPQc7ByMHPgc/B0AHPgdAB0EHQgdDB0QHRQdGB0cHSAdJB0AHSgdLBz4HPgdLB0wHTQdOB08HTwdOB1AHUAdOB1EHUAdRB1IHUwdUB1UHTwdWB00HSQdXB1gHSAdZB1oHSAdaB1cHUQdbB1wHSgc+B0EHSgdBB10HXgdfB1gHXwdTB2AHYQdFB0cHYgddB2MHYgdjB2QHZQdSB2MHWgdUB1MHXgdaB1MHZgdnB1YHZgdWB08HaAdpB2YHZQdqB1AHYAdrB2wHXAdbB20HbQdbB24HbwdFB2EHbwdhB3AHbwdwB3EHbwdyB0UHcwdKB10HcAdzB3EHcwddB3EHawd0B3UHYgdkB3YHXQdlB2MHdwd4B3IHagdPB1AHPgdMBz8HPwdMB3kHcwd6B0sHcwdLB0oHVwdeB1gHdwdEB3sHdgd3B3IHfAdPB2oHZQdQB1IHfAdmB08HcQdiB28HYgd2B28Hbwd2B3IHYgdxB10HXQdBB0AHZQdYB2oHZQdAB0kHZQdJB1gHXQdAB2UHfAdoB2YHagdYB18HagdgB3wHagdfB2AHfAdgB2wHZAduB0MHZAdDB0IHaQdoB2cHaAd9B34HZwdoB34HfAdsB2gHdQd9B2gHIwciBz0HPAc9ByIHAAcnB/4GfwctBwEHLQcwBwEHfwcBBwMHfwcDBwQHMwf/Bv4GfwcEBy0HLwcCBwEHLwcBBzAH/AYCBy8H/AYvBx0HBwcGBzYHKQf9Bh8HKQcfBwkHEAcaB4AHGgcqB4AHEAeABwsHCAcbBwYHBgcbBygHHAcMBxsHKgcJB4AHgAcJBwsHEwcQByAHFAcTByMHIwcTByEHDAcPBzQHDgcXBw8HGAcrBxcHFwcrBzgH/Qb8Bh8HNgcoBycHPAc7Bz0HOgcsBzkHLAc6BysHKwc6ByUHdwd2B0IHdwdCB0QHYQdHB3AHRwd6B3AHeAd3B3sHcwdwB3oHdgdkB0IHYwdtB2QHZAdtB24HXgdXB1oHVwdJB0gHYwdSB1wHXAdSB1EHSAdABz8HSAc/B3kHSAd5B1kHbQdjB1wHXwdeB1MHYAdTB2sHUwdVB3QHawdTB3QHaQdnB2YHbAeBB2gHgQd1B2gHbAdrB4EHgQdrB3UHggeDB4QHhQeGB4cHiAeJB4oHiQeLB4wHjQeOB48HgweQB5EHkgeNB5MHkwePB5QHggeVB5YHggeXB5UHlgeYB4IHmQeLB5oHmwecB50HnAeYB54HnwegB4MHgwegB5AHoQeEB4cHhAeRB4cHhAeDB5EHoAefB6IHoAejB6QHiAejB4sHggefB4MHpQemB5kHjAeZB6YHggecB58HnAeiB58HpweXB4QHpweEB6EHlweCB4QHiweiB5sHiwebB5oHmwedB5oHiAeLB4kHowegB6IHiwejB6IHjgeoB48HjweoB5QHqQeFB5EHkAepB5EHjQepB5AHjweTB40HqQeNB5IHhgeFB6oHhQepB6oHqQeSB6oHkgeTB6oHqwesB60HqAeOB4oHoAeNB5AHpAeOB40HpAeNB6AHkQeFB4cHjgekB6MHoweIB44HiAeKB44HigeJB6YHpgeoB4oHrgeTB68HlAevB5MHqgewB6sHkweuB7AHqgeTB7AHqwewB6wHsQeuB7IHrweUB7MHlAeoB7MHswemB6UHiQeMB6YHnAeeB50HjAeLB5kHnAeCB5gHsweoB6YHsAeuB6wHrgexB6wHrgevB7IHogecB5sHtAe1B7YHtwe4B7UHuQe6B7sHpwehB7UHvAe9B74Hvwe8B7sHwAfBB8IHwwfEB8UHtAfGB70Htge4B8YHqgerB8cHyAfHB8kHyAfJB8oHywfMB8IHzQfMB8sHywfDB84HygfNB84HywfOB80HlwfPB5UHtAfQB88H0QfSB7sHuwfSB9MHtgfGB7QHoQeHB7cHoQe3B7UHtQe4B7YHvAe+B7kHuwe8B7kHuAeGB9QH1QfSB9EHvQe/B9YHpwe1B7QHvwfTB9cHtAe9B9YHvQfGB74H1wfQB9YHywfEB8MH1AfIB9gHxAfLB8IHuQfEB7oHxAe5B8UHtweHB4YHhgeqB9QH1AeqB8gHzgfIB8oH2AfIB8MHyAfOB8MHwgfBB8QHxge4B9gH2Ae4B9QHwwfFB74HvgfFB7kHxgfYB8MHvgfGB8MHhge4B7cHugfBB8AHugfRB7sHxAfBB7oHzAfNB8oHqgfHB8gHygfJB9kHrQfaB6sH2gfbB8cH2QfcB8oH1QfAB8IH3AfVB8IH3AfCB8wHugfAB9EHvwe7B9MHvwfXB9YHpwe0B5cHtAfPB5cH1gfQB7QHygfcB8wHxwfbB8kHxwerB9oHwAfVB9EHvAe/B70H3QfeB98H4AfhB+IH4AfiB+MH5AfgB+MH5QfmB90H5wfoB+kH5AfjB94H6gfoB+cH6gfnB+EH6wfsB+QH6wfkB94H4QfnB+IH7QfuB+YH7gfvB+YH5gfvB90H7QfmB+UH7AfqB+EH7AfhB+AH7AfgB+QH7wfrB94H7wfeB90H8AftB+UH6AfxB/IH6QfoB/IH8wf0B+oH8wfqB+wH9QfzB+wH9gf3B+sH9gfrB+8H+AfuB+0H+Af2B+4H7gf2B+8H9wf1B+sH9QfsB+sH9Af5B+gH9AfoB+oH6Af5B/EH+Qf6B/EH3wfeB/sH4wfiB/wH/QflB/4H5QfdB/4H/gfdB98H/gffB/8H4gfnB+kH4gfpBwAI+wfeB+MHAQj8BwAIAQgACAIIAwgECAUI+wfjBwQIBgj7BwQIBQj8BwEI/AfiBwAIBwgICAYIBwgGCAkICgj9B/4HCgj+BwgICAj+B/8HBAjjB/wHBAj8BwUICAj/BwYI/wffB/sHBgj/B/sHCggLCP0HDAgLCAoIDAgKCA0IAggOCAEIAwgFCA8IBQgBCA8ICggICA0IDQgICAcICQgGCAQIAQgOCA8IDwgOCBAIEQjwB+UHEggRCOUHEwjtB/AHEQgTCPAH9Qf3B/MH9AfzB/kH+AftBxQIEwgUCO0H5Qf9BxII/QcLCBIIAwgJCAQIAAjpBwII6QfyBwIIFQgWCBcIFQgYCBYIGQgaCBsIGggcCBsIHQgYCBUIFwgWCBoIFggcCBoIHggfCCAIHgggCCEIHwgiCCAIIwgXCBkIFwgaCBkIJAgZCB8IJAgfCB4IGQgbCB8IHwgbCCIIJQgVCCYIJQgdCBUIJwgdCCUIIwgZCCQIJggVCBcIJggXCCMIKAgpCCoIKAgqCB0IKwgoCCcIKAgdCCcILAgrCCcILAgnCC0IIgguCCAILwgkCB4IMAgjCCQIMQgmCCMIMQgjCDAILQgmCDEILQglCCYIJwglCC0ILwgeCCEIGAgyCBYIMwg0CBwIKgg1CB0INQgYCB0INggiCBsIMggcCBYINwg4CDIIOQg6CDMIMwg7CDQIOgg7CDMINAgbCBwINAg2CBsINAg7CDYIPAg3CD0IPAg+CDcIPwg9CDUIPwg1CCoINQg3CBgIPQg3CDUIOAg5CDMIOAgzCDIIMggzCBwINwgyCBgIIgg2CC4IQAg/CCoIQAgqCCkIQQhCCD8INgg7CEMIOwg6CEMIRAhFCDoIRAg6CDkIQgg9CD8IQgg8CD0IPgg4CDcIOghFCEYIOghGCEMIKQgoCCsILwgwCCQIIQhHCC8ISAggCC4IRwghCCAIRwggCEgIRAg5CDgIRAg4CD4INghDCC4IQAhBCD8ISQhKCEsITAhNCE4ITwhQCFEIUghTCFQIVAhTCFUIUghWCFMIVwhYCE8IUAhZCFEITAhaCE0ITAhKCFoIWwhMCE4IXAhKCEwIWghJCE0ISghdCFoISgheCEsIUwhWCFgIWQhWCFQIUwhYCFcIUwhXCFUIXAhbCF8IVghSCFQITwhgCFAIXAhMCFsIXghKCF8IXwhKCFwISghJCF0IVghZCGEIVghhCFgIWAhgCE8IWQhQCGEIYQhQCFgIWAhQCGAIWwheCF8IXQhJCFoIYghjCGQIZQhmCGIIZwhoCGkIaAhqCGsIYghkCGwIbQhqCGgIbghvCGUIbQhwCGoIcQhmCHIIcwh0CHUIZghlCG8IawhpCGgIcwhyCHQIcQhiCGYIaAhnCHYIZwh3CHYIaQh3CGcIdAhyCHgIdQh0CHkIZgh6CHsIaghwCHwIawhqCHwIbgh1CH0IcghmCHsIbwhuCH4IaAh/CHAIdwhpCIAIcgh7CHgIaQhrCHwIeQh0CHgIaAiBCH8IbQhoCHAIfghuCIIIaQh8CIAIfQh1CHkIbgh9CIIIaAh2CIEIeghmCH4IZghvCH4IZQhiCGwIcwhsCIMIdQhuCGUIYgiECGMIcQiFCIQIhQhzCIMIcQiECGIIdQhlCHMIcwhlCGwIcwiFCHEIcQhyCHMIhgiHCIgIiQiKCIsIhwiGCIwIjQiOCI8IkAiRCJIIkwiKCJQIjAiVCIcIlgiXCJMIkwiXCIsIlwiYCIsIkwiRCJYIhwiVCJkIhgiICJoImAibCJwImAidCJsIhwieCIgIkAifCKAIkAigCJEIlQiMCJkIlgihCJcIkQigCJYIlwidCJgIlgigCKIIkAicCKMImQieCIcIkAijCJ8ImwijCJwIjAikCJkIjAiGCKUIjAilCKQIoQidCJcIiAieCKYIiAimCJoIlgiiCKEImgilCIYIpwiRCJMIqAiQCJIIqAiNCJAIjQicCJAIkgiRCKcIqQiqCJIIqAiqCI4InAiPCJgImAiPCIsIjwiOCIkIqAiOCI0IpwiUCJIIkgiqCKgIkgiUCKkIiwiKCJMIjwiJCIsIpwiTCJQIjwicCI0IqwisCK0IrQisCK4IrwiuCLAIsQiwCLIIsAizCLIIsgi0CKsIsQivCLAIrQiuCLUIrgivCLUIsgi2CLcIqwitCLYIsgirCLYIsQiyCLcIsgizCLQIuAi5CLoIuwi8CL0Ivgi/CMAIwQi7CMAIwgjDCMQIuQjBCL8IxQi8CMYIvwjHCLoIvAjFCMgIyQjCCMoIywjMCM0IzgjPCNAIzQjRCNIIvwjBCMAIuwjBCM8IzwjTCNQIwQi5CM8I1QjWCNcI0QjYCNkI1AjaCNsI0wi5CNoI3Ai4CMcI2gjcCN0I3AjDCN0IxQjeCN8IwgjJCOAIzAjJCOEIvAi7CM4I4gjLCM0I4wjGCOQI5QjjCOQI2AjjCOUI3gjFCNgI5gjZCOUI1gjeCNgI0QjWCNgI1wjWCNEI5wjXCNEI0gjRCOgI5wjRCM0IzAjnCM0I6QjqCOIIyQjMCMsI4AjLCOoI4AjJCMsI3QjgCOsI3QjCCOAIwwjCCN0I2gjdCOwI2wjaCOwIuAjcCNoIuQi4CNoI0wjaCNQIzwi5CNMI7QjOCNAIxgjOCO0I7gjvCPAI8QjyCPMI9Aj1CPYI9wj0CPgI+Qj6CPsI/Aj7CPoI/Qj5CP4I/wgACQEJ/wgCCQMJ/Qj8CPoIBAn/CAMJ7gj9CAUJBgnxCPQIBAkDCfIIAgkHCQgJCQn/CAEJCgn4CAsJDAkNCfcI/wgECQAJDgkKCQsJDAkPCRAJ8wgDCREJ8ggSCQQJEwkOCRQJ+Qj7CA8J8QgSCfII8wgVCfEI/ggTCRYJ+Qj9CPoIFwkVCRgJ8QgGCRkJGgkFCRsJBgn0CBwJBwkaCR0J7wgeCfAI+AgfCRgJ7wgJCR4J+AgYCSAJ9AjxCBcJ8QgVCRcJ8ggDCfMICQkHCQIJ/wgJCQIJCQnvCAcJ7wgaCQcJ7wjuCBoJ7ggFCRoJ+QgTCf4I+QgOCRMJIQkUCQsJDwkMCQ4JDAkKCQ4JDAn3CAoJ9wj4CAoJ9AgfCfgIIgkjCccIJAklCSYJJAkmCScJKAkkCScJKQm+CMgIKgnhCMoIKwkqCcoIKgkrCSwJIwktCccIKAknCSYJKgkuCeEILwkwCTEJKgkyCS4JMwnECC0JNAm/CL4INAk1Cb8IMgkqCTYJMgk3CS4JJAkoCd8IOAkzCTEJMwk4CcQINQk5CSIJNwnVCC4JNwkyCToJOAnKCMQIOAkxCTsJNQkiCb8IKAnICN8IKAkpCcgINwkkCdUIKQkoCTwJIgk9CSMJIgnHCL8IJAnfCNUINgnSCD4JMAk/CewIIwkvCS0JMQkwCesILwkzCS0JKwnKCDgJKQk0Cb4INgksCdIIQAnkCO0IKQk8CUAJQAk8CeQIPAkmCeQIJgnlCOQIJgnmCOUIJgklCeYIJAk6CSUJOgnZCOYIJQk6CeYIJAk3CToJPgnoCNkIOgk+CdkIMgk2CT4JPgnSCOgI0ggsCeIILAnpCOIIKwk4CSwJLAk7CekIOAk7CSwJOwnqCOkIMQnrCOoIOwkxCeoIMwkvCTEJMAnsCOsILwk/CTAJPwnbCOwIPwnUCNsIPwk9CdQIIwk9CT8JIgk5CT0JOQlBCdQIPQk5CdQINQk0CTkJQgnQCEEJOQlCCUEJNAkpCUIJKQlACUIJQgntCNAIQglACe0IQwlECRIJ+whFCRAJGQlECUMJRglECUcJSAlECRkJHglJCfAI8AhJCUoJSwlMCRwJ9QhLCRwJ+whNCUUJSwlOCU8JAQlQCR4J/AhNCfsIUQlNCfwITglLCfUIDQlOCfUIUglQCQEJAAlSCQEJUwlRCfwI8AhTCfwIVAlOCQ0JVQlTCVYJEAlUCQ0JRglSCQAJEglGCQAJUglGCVcJHAlICRkJTAlICRwJSglTCfAIRAlGCRIJWAlQCVkJWQlQCVoJUAlSCVoJTglUCVsJEAlFCVQJFAlcCV0JRQlNCVwJFgldCV4JTQlRCV4JTQleCV0JVwlHCREJXglVCV8JUQlTCVUJRAlICUcJXwlVCRsJVQlWCRsJUwlKCVYJSAlMCWAJVglKCUkJYAlMCU8JVglYCR0JUAlJCR4JTAlLCU8JWAlZCWEJSQlQCVgJYAlPCRgJYglgCRgJRwlgCWIJEQlHCWIJRglHCVcJYwlXCREJWglXCWMJCAlaCWMJWQlaCQgJYQlZCQgJHQlYCWEJVglJCVgJGwlWCR0JFgleCV8JXglRCVUJFAldCRYJXAlNCV0JIQlcCRQJWwlcCSEJVAlFCVwJWwlUCVwJCwlbCSEJZAlbCQsJIAlkCQsJTwlkCSAJTwlOCWQJZQlPCSAJGAlPCWUJ5AjGCO0I0AjPCEEJQQnPCNQI7AjdCOsI6wjgCOoI6gjLCOII4gjNCNII6AjRCNkI2QjYCOUIyAjFCN8IvAjICL0Ivgi7CL0IwAi7CL4Iugi5CL8Ixwi4CLoILQncCMcIxAjDCC0JwwjcCC0JygjCCMQI4QjJCMoI5wjMCC4JLgnMCOEI1wjnCC4J1QjXCC4JZgnWCNUI3gjWCGYJ3ghmCd8IFQnzCBEJFQkRCRgJHwkXCRgJ+AggCQsJDgkLCRQJEwkUCRYJ/ggWCV8JBQn+CF8JBQlfCRsJGgkbCR0JBwkdCWEJBwlhCQgJAgkICWMJAwkCCWMJEQkDCWMJ8QgZCUMJBgkcCRkJ9Aj2CBwJ9QgcCfYI9Aj3CPUI9wgNCfUIDQkMCRAJDwn7CBAJ/QjuCPwI7gjwCPwICQkBCR4JAAkECWcJBAkSCWcJEgkACWcJEgnxCEMJxQjjCNgIxQjGCOMIvAjOCMYIuwjPCM4IGAkRCWIJIAkYCWUJFwkfCfQI/ggFCf0IDgn5CA8JPAkoCSYJOQk0CUIJLAk2CSoJPgk6CTIJvQjICL4IZgnVCN8IPwkvCSMJSAlgCUcJTglbCWQJUglXCVoJaAlpCWoJaglpCWsJbAltCW4JbAlvCXAJbgltCXEJcglzCW4JaglrCXQJawl1CXYJaQl3CWsJawl3CXUJawl2CXgJeAl5CW0JeAl2CXkJbwlzCXoJcgluCXsJdAl8CX0JdAl9CX4JcwlyCXoJdAlrCXwJbQlsCXwJfAlsCXAJfAlwCX0JbAluCXMJaAlqCXQJdAl+CX8JbAlzCW8JfAl4CW0JeAl8CWsJaAl/CYAJgQmCCYMJgQmECYUJaAmACYYJaQloCYYJaQmGCXcJgAmFCYYJhgmFCYcJhQmECYgJhQmICYcJgwmJCYoJigmJCXoJfwl+CYIJgAl/CYUJfwmCCYEJewmKCXIJigl6CXIJaAl0CX8JhAmBCYoJgQmDCYoJfwmBCYUJiwmMCW4JjQmOCY8JkAluCXEJjQmQCY4JjwmRCZIJjwmOCZMJjwmTCZEJjgmUCZMJcQltCXkJcQl5CZQJjglxCZQJbgmVCYsJjQmWCZcJjQmXCZAJjgmQCXEJbgmMCXsJkAmXCZUJkAmVCW4JmAmZCYwJlgmPCZoJlgmaCZsJlgmcCZcJnQmECZkJmQmECYoJmgmeCZsJmwmeCZ8JjwmSCZoJmgmSCZ4JhAmgCYgJmwmfCaAJmwmgCYQJmQl7CYwJjQmPCZYJigl7CZkJmwmdCZYJnQmhCZwJlgmdCZwJnQmZCZgJnQmYCaEJnQmbCYQJogmjCaQJpQmmCacJqAmpCaoJqwmsCaUJqAmtCa4JqgmpCa8JpQmqCaYJpwmmCbAJpwmwCbEJqgmyCbAJpgmqCbAJqQmzCa8JrwmzCbIJqgmvCbIJrgmjCaIJpQmsCaoJqgmsCa0JqgmtCagJqAmiCakJqAmuCaIJqQmiCaQJpwm0CbUJtQm0CbYJpQmnCbUJtwm4CbkJugm3CbkJugm7CbcJtwm7CbwJvQm3CbwJpwmxCbQJtAmxCb4Jvgm/CbYJtAm+CbYJtgm/CbsJuwnACcEJuwnBCbwJuwm/CcAJtwnCCbgJwwmjCcIJpAm9CcQJugm5CasJwwm3Cb0Jugm1CbYJvQmkCcMJwwmkCaMJpQm1CasJugmrCbUJtwnDCcIJugm2CbsJxQnGCccJyAnJCcoJywnICcoJzAnNCakJxwnOCcgJzwnQCc4JxwnPCc4JxgnRCccJxwnRCc8JzgnQCc0J0gmzCakJzQnSCakJ0AnSCc0JzAnTCckJxAmpCaQJxQnHCcgJ1AnICcsJxQnICdQJzAmpCcQJzAnECdMJyAnMCckJyAnOCc0JzQnMCcgJ1QnWCcYJ1wm9CbwJ1wnYCdkJ1wnZCdoJxgnWCdsJxgnbCdEJ1gncCdsJvAncCdYJvAnBCdwJvQnZCd0J1wnUCdgJ1QnUCdcJ1QnXCdYJxQnVCcYJvQndCdMJvQnTCcQJ1wnaCb0JxQnUCdUJ2gnZCb0J1wm8CdYJ3gnfCeAJ4AnhCd4J4AniCeMJ5AnlCeAJ5gngCeUJ5wngCeMJ4AnmCeEJ6AnhCeYJ6QnqCesJ7AntCe4J7wnwCfEJ8gnzCewJ7AnzCe0J9An1CfIJ9gnqCekJ9wn4CfkJ+An6CfkJ+wn8Cf0J9wn+CfgJ8gnnCf8J/wkACgEK7gn8CfsJAgoDCvQJAQoCCvQJAQr0Cf8JBAr2CekJBQoGCgcK+Qn6CQQKCAoJCgUK7wnxCf4JCgriCQgKBwoGCgIKBwoCCgEK9QkLCvMJCAoMCgkKDQrkCewJ7wn9CfAJ/QkOCvAJDwoQCu8J4gkRCggKCAoRCusJ6wnfCRIK6QkTCvkJ+QneCeEJ+QnhCfcJ+QkTCt4J7wnmCRQKBwriCQoK/wnnCQAK8gngCecJ5QnkCQ0K+wnlCQ0KFArmCfsJFQoWChcKFQoXChgKGQoaChsKGAobChwKHQoeChsKGwoYChcKHwogCiEKHQobCiIKIgobCiMKJAocChsKJQomCicKKAopCioKKAoqCisKJQonCiwKFQotCi4KLwowCjEKMgorCjMKMgozCjQKNQoxCikKGwoeCiQKGQo2CjcKMAoZCjcKOAo5CjYKOgo7CiYKJgo7CjwKPQo0Cj4KPgo0Cj8KOQouCkAKFgpBChcKKAogCh8KIAoyCkIKQwolChwKMgo9Ch0KGQovChoKRApFCiQKOAoZChsKRQo6CiQKJQpGCkcKRgoVChgKRgoYCkcKQQobCkgKFwpBCkgKIgooCh8KNQoiCiMK4AnfCREKEQrfCesJ4QnoCfcJ3wneCRMK6AnmCUkKSQrmCe8J3wkTChIKEgoTCukJ4wkHCgEK6AlJChAKEApJCu8J6AkQCg8K4AkRCuIJ4wniCQcK4wkACucJ5AngCewJAQoACuMJ5gnlCfsJBQoKCggKDwr3CegJ6QnrCRIKBArpCfkJ7wn+CQ8K/gn3CQ8K/QnvCRQK+wn9CRQKBQoHCgoK/wn0CfIJ9QnzCfIJ8gnsCeAJ7gn7CQ0K7AnuCQ0KRAokCh4KJAo6CkoKSgocCiQKOgpDChwKOgocCkoKHAolCkcKRwoYChwKHQo9Ch4KFwpIChsKGgovCiMKGgojChsKMgpLCkIKQgpLCh0KIQoiCh8KIQogCkIKIQpCCiIKIgpCCh0KHQpLCjIKRQpECj4KRQo+CjsKOgpFCjsKFgoVCi4KFgouCjkKQQoWCjkKQwo6CiYKQwomCiUKRgolCiwKRgosCi0KFQpGCi0KGQo4CjYKGwpBCjgKOApBCjkKLwoZCjAKHgo9CkQKRAo9Cj4KMgogCisKIAooCisKIgo1CigKKAo1CikKPQoyCjQKIwovCjUKNQovCjEK6wnqCQwK6wkMCggKTApNCk4KTwpQClEKUgpTClQKVQpWClcKVQpXClgKWQpaCk4KWwpcCl0KXgpPClsKXwpgCmEKYgpcCmMKZApWClUKXgpdClAKYgpdClwKYgpQCl0KZQpkClUKUQpQCmIKZgpRCmIKZwpoCmQKZwpkCmUKaQpqCmYKagpRCmYKZwprCmgKbAprCmcKWgptCm4KbgptCm8KcApRCmAKcQpgClEKcQpRCmoKcgpuCm8KcQphCmAKWApxCnMKdApjCnIKcgp1Cm4KVAphClcKdgp1ClwKYwp1CnIKYwpcCnUKVwpWClMKWApXCmEKWAphCnEKcwpxCmoKcwp3CngKZgpiCmkKaQpiCnkKeQpiCnoKegpiCmMKegpjCnQKewpyCm8KewpvCnwKfApvCmwKbwptCmsKbwprCmwKfApnCn0KfApsCmcKfgpnCmUKfwpVClgKgAqBCoIKgwqCCoQKhQqGCocKiAqJCooKiwqDCoQKjAqNCo4KjwqHCoYKkAqPCpEKjwqQCocKjQqMCpIKkwqHCpQKlQqMCpYKlwqYCpkKmgqbCpwKkQqdCpQKngqfCosKnQqRCqAKoQqUCokKogqLCqMKpAqACpwKggqaCpwKpQqZCpsKpgqDCqcKqAqLCoQKpgqnCqIKjAqYCpIKqQqqCpcKlQqZCpgKnwqjCosKlQqWCpkKqwqiCoUKnwqsCqMKrAqGCqMKrQqbCpkKrAqPCoYKqwquCpMKrwqTCrAKkQqUCocKsQqlCpoKpAqcCpsKoQqvCrAKnQqJCpQKgAqCCpwKsgqaCoMKiAqzCqEKgQqECoIKjgqKCokKjQqSCooKgwqaCoIKmgqlCpsKpQqXCpkKlwqSCpgKlwqqCpIKtAqpCrUKqgqICpIKiAqKCpIKiAqhCokKsAqUCqEKsAqTCpQKqwq2CrcKrgqFCocKkwquCocKhQqjCoYKhQqiCqMKogqnCosKpwqDCosKXwpUCrgKuQp2CroKuQq6CrsKTgq8Cr0KVApTCrgKvgq7CroKTgq/CrwKUwrACrgKTgpaCr8KUwrBCsAKTwpwCsIKcApfCsMKWwpPCsQKcArDCsIKWgq5CsUKwQpMCsYKTApOCr0KTwrCCsQKXwq4CsMKugp2Cr4KdgpbCr4KxwrICskKWwrECr4KwQrGCsAKeQrKCssKTAq9CsYKWgrFCr8Kcwp4CswKeArNCswKcwrMCs4KewrPCtAKuQq7CsUKdArRCtIKzgrMCrgKzArDCrgKzArNCsMKzQrCCsMKzQrTCsIKeAp3Cs0KdwrTCs0K0wrECsIKdwppCtMK0wrLCsQKaQrLCtMKaQp5CssKywrKCsQKeQp6CsoKygrSCsQK0gq+CsQKegrSCsoKegp0CtIK0gq7Cr4K0grRCrsKdAp7CtEKewrQCtEK0QrQCsUK0QrFCrsK0ArPCsUKzwq/CsUKewrUCs8KzwrUCr8K1Aq8Cr8Kewp8CtQKfArVCtQK1ArVCrwK1QrWCr0K1Qq9CrwKfAp9CtUKfQrWCtUK1grGCr0KfQp+CtYK1grHCsYKfgrHCtYKfgrICscKxwrJCsAKxwrACsYKyAp/CskKyQq4CsAKyQrOCrgKfwrOCskKfwpzCs4KrQqWCtcKgQrYCqgKrArZCo8K2grXCtsKlgrbCtcKjgrcCt0KqArYCp4KjwrZCt4K2ArfCp4KjgrgCowKngrfCuEKkQreCuIKkQriCuMKngrhCp8KnwrhCuQKjArgCuUKrQrXCuYKrQrmCqQKkQrjCqAKjArlCpYKlgrlCtsKpArmCoEK2ArmCtoKnwrZCqwK5ArZCp8K4wrdCtwK5wrhCtgKpgroCukK6QrhCucK6grgCusK6ArhCukKqQrsCuoK2wrlCuAK2QrkCuEK7ArbCuAK7ArgCuoK7QreCtkKjwreCpEKtgruCu8K7greCu8KsQrwCvEK2grmCtcKoArjCtwK8AraCvEK7grjCuIKgQrmCtgKoArcCo4K5wrYCvAKjgrdCuAK4QrfCtgK6wrdCvIKsgrnCvAKsgrwCrEK8ArYCtoK8wrxCvQKsQrxCvMK8QraCvQK9AraCtsK8wr0CvUK9Qr0CuwK9ArbCuwK9QrsCqkKqQrqCrUKtQrqCusKtQrrCrQK6wrgCt0KtArrCvIKtAryCvYKtAr2CrMK8grdCuMK8grjCvYKswr2Cq8Krwr2Cu4K9grjCu4KrwruCrYK7griCt4Ktwq2Cu8KtwrvCu0KtwrtCqsK7wreCu0KqwrtCvcK7QrZCvgK9wrtCvgK9wr4CugK9wroCqYK+ArZCuEK+ArhCugKpgrpCvkK+QrpCucK+QrnCrIKcwpqCncKfwpYCnMKfgpVCn8Kfgp/CsgKfgplClUKfQpnCn4KdApyCnsKdwpqCmkKcApgCl8KXwphClQKUgpUClcKUgpXClMKUwpWCsEKwQpWCmQKwQpkCkwKTApkCmgKTApoCk0KTgpoCmsKTQpoCk4KTgprClkKWQptCloKWQprCm0KWgpuCrkKuQpuCnUKuQp1CnYKdgpcClsKWwpdCl4KXgpQCk8KTwpRCnAKsgqxCpoK+QqyCoMKpgr5CoMKpgqiCvcKqwr3CqIKqwqFCq4KtgqrCpMKrwq2CpMKswqvCqEKtAqzCogKtAqICqoKqQq0CqoK9QqpCpcK8wr1CpcK8wqXCqUKsQrzCqUKgAqkCoEKgQqoCoQKqAqeCosKkAqRCocKnQqgCokKoAqOCokKjgqNCooKjAqVCpgKlgqtCpkKrQqkCpsK+gr7CvwK/Qr+Cv8KAAv9CgELAQv9CgILAQsDCwQLBQsBCwYLAQsECwYLAAsBCwUL/QoHCwgLCAsHCwkLCAsKCwsLCQsMCw0LDQsMCw4LCAsJCw8LCAsPCwoLDAsQCw4LCQsNCw8LDAsRCxALBwsSCwkLDAv6ChELEgv/ChMLFAsVCxYL/AoXCxgL/AoYCxULEQsUCxYLEAsRCxYLFwsZCxoLFAv8ChULGQsbCxoLFwsaCxgL+gr8ChQLHAsdCxkLGQseCx8LGQsfCxsLHgsgCyELFwscCxkLHQsiCx4LHgshCx8LIAsFCwYLIAsjCyELHQseCxkLIAskCwULIAsGCyMLAQsCCwMLIgskCyALHgsiCyALEgsMCwkLAgv9CggLAgsICwsLAgsLCwML+goUCxELJAslCyYL+gonCxML+goTCygLHAspCyoLIgsqCysL/QoACyYL/QomC/4KKQv6CigLJAsACwULJwv6CgwLEgsnCwwLJAsiCyULIgsrCyULJwsSCxML+wocC/wK/AocCxcLLAstCy4LLAsuCy8L/womCxML/wr+CiYLKwsmCyULKwsqCyYLKgspCyYLKQsoCyYLKAsTCyYLMAsxCzILMgsxCzMLLws0CzILNQs2CzcLNAs1CzcLLgs4Cy8LNws2CzkLNws5CzoLOwssCy8LPAs9Cz4LMgs6Cz8LPws6CzALPgs9C0ALOgs5Cz0LOgs9CzwLMAtBC0ILQQtDC0QLRAtDC0ULPgtAC0ELRAtFC0YLRgtFC0cLPgtBCzALSAtEC0kLRgtHC0oLRgtKC0sLSwtKC0wLSwtMC00LQgtBC0QLQgtEC0gLSQtGC00LTQtOC08LTwtOC1ALTQtPC1ELSQtNC1ELUQtSC1MLUwtSCywLLws1CzQLUgtUCy0LUgstCywLUwssCzsLTwtQC1ILUgtQC1QLTwtSC1ELSQtEC0YLOgs+CzALLws4CzULTQtMC04LQQtAC0MLMgs0CzcLNws6CzILSAtVC0ILMgszC1YLUQtXC0kLSAtYC1ULSQtXC1gLOwtWC1kLOwsvCzILMAtVCzELUwtZC1cLWAsxC1ULVwsxC1gLVwtZCzELWQtWCzELMwsxC1YLKQscC/sK+gopC/sKJgsACyQLKgsiCx0L/Qr/ChIL/QoSCwcLHAsqCx0LPgs6CzwLTQtGC0sLPwswCzILUQtTC1cLOwsyC1YLOwtZC1MLQgtVCzALSAtJC1gLWgtbC1wLXQteC18LXQtgC2ELXQtiC14LYwtkC2ULZgtjC2cLaAtfC14LXQtlC2ILaQtdC2ELXQtnC2ULXQtqC2cLZwtqC2sLXQtsC2ALbQtuC28LcAttC3ELcgtzC2wLdAt1C2oLbAtdC18LdgtbC1oLdwtyC18LaAt3C18LeAtoC2ILWwtwC1wLeQt6C3sLegt8C3sLdQt9C2sLZAt4C2ULcAtbC34LcAt+C38LbgttC4ALbguAC4ELaAuCC4MLggt4C4QLZAuFC4QLhgt0C4cLdAuBC4cLdwtoC4gLdwuIC4kLgAttC4oLcgt3C4kLcgtsC18LbQtwC4oLcAt/C4oLiwtyC4kLfgt2C4wLcwuNC2wLjgt2C2kLjwuQC2ALjwtgC40LjgtpC2ELeguOC2ELkQtdC28LcAtxC1wLbgt0C5ELfQtmC2sLagtdC5ELkgtzC4sLkwuUC5ULlguTC5cLkwuWC5gLkwuZC5oLkwuVC5sLmQuTC5wLmgudC5MLkwubC54LkwufC6ALkwuhC6ILkwuiC58LkwugC5cLkwudC5QLkwueC6ELowukC6ULowulC6YLpwuoC6kLqgubC6sLrAutC64LrwuXC7ALsQuyC7MLsQuzC6sLtAudC7ULpwuhC7YLtQuaC7cLuAu5C7oLuwu8C60LuwutC6wLqQu9C74LvwuyC7ELugvAC8ELqgvCC8MLvQu5C7gLxAvCC6oLowuWC8ELxQu/C7ELxgvFC7ELqwuzC8QLqwvEC6oLxwvIC7ULtQvIC8kLtQvJC7QLpgulC7sLuwulC7wLrAucC7sLqwuVC7ELsQuUC8YLrAuZC5wLyguUC50LtwuZC6wLowuYC5YLpguYC6MLpwuiC6ELsAugC7gLnwuiC6cLvgufC6cLuAufC74LygudC7QLbAuNC2ALWgtcC2kLdgtaC2kLYAuQC8sLkAt6C2ELkAthC8sLywthC2ALcQttC28LcQtvC1wLXAtvC10LXAtdC2kLbguRC28LeAtiC2ULYwtlC2cLdQtrC2oLawtmC2cLXgtiC2gLdAtqC5ELcwtyC4sLjwtzC5ILjwuSC8wLWwt2C34LkAuPC8wLdguOC3kLdgt5C4wLkAvMC3wLeguQC3wLjgt6C3kLdAtuC4ELaAt4C4ILYwtmC2QLZAtmC4ULeAtkC4QLfQt1C80LZgvOC4ULZgt9C80LZgvNC84LaAuDC4gLdQt0C4YLdQuGC80LlQuUC7ELkwuYC5wLnQuaC7ULmguZC7cLngubC6oLnAuYC7sLuwuYC6YLlguXC68LlguvC8ELmwuVC6sLngvPC7YLoQueC7YLoAufC7gLlwugC7AL0AvKC7QL0AvFC8YL0AvGC8oLygvGC5QLrgu3C6wLrgvHC7cLwAukC8ELpAujC8ELyQvQC7QLxwu1C7cLwwvRC7YLwwu2C88L0QuoC7YLqAunC7YLuAu6C7ALpwupC74Lvgu9C7gLqgvDC88LqgvPC54LugvBC68LuguvC7ALcwuPC40L0gvTC9QL1QvWC9cL1QvXC9gL2QvaC9sL3AvdC9IL0gvdC94L3wvgC9IL4QvdC9wL3gviC+ML0gveC9oL2gvkC9sL2wvkC9YL2wvWC9UL4AvUC+UL1gvmC9cL0gvgC9wL2gvjC+YL2gvmC+QL0gvZC+cL3QvhC+IL3QviC94L2wvoC+kL2wvqC9kL3gvjC9oL0gvUC98L5AvmC9YL3AvlC+EL1QvYC9sL2AvoC9sL2QvrC+cL2QvqC+sL2QvSC9oL2wvpC+oL5wvTC9IL7AvtC+4L7wvwC/EL8gvvC/EL8wv0C/AL9Qv2C/cL+AvuC/kL8gv5C/UL+gv7C/wL+gv8C+0L+Qv9C/YL/Qv5C/4L+QvuC/4L/wsADPUL7gsBDP4L+AvyCwIM9Qv3C/8L8gv4C/kLAwzsCwQM8wvvCwAM7wvyC/UL+wv6CwMM7Qv8CwEM7Av6C+0L8wsADP8L8wv/C/QL+AvsC+4L+AsCDAUM7Av4CwUMBgzsCwUM7AsGDAQM7wv1CwAM8gvxCwIM4AvfC9QL3AvgC+ULAwz6C+wLAQzuC+0L9gv1C/kL8wvwC+8LBwwIDAkMCgwIDAcMCwwMDA0MDgwMDA8MEAwRDBIMEgwTDBQMFQwQDBYMFwwYDBkMCQwODAcMDQwMDBgMCgwZDBgMCgwYDAgMCwwODA8MDgwIDBgMDQwXDAcMEQwQDBUMEAwUDBMMGgwTDBIMBwwODAsMFwwNDBgMGgwSDBUMFwwZDAcMGQwKDAcMGwwaDBUMEwwcDB0MDgwYDAwMFQwWDB0MFQwdDBsMCwwPDAwMGgwcDBMMEAwSDBQMHgwfDCAMIAwhDCIMIwwkDCUMJgwjDCcMIwwoDCQMKQwhDB8MKAwmDCcMJwwqDCsMHwwsDCkMJwwjDCoMJQwrDC0MLAwuDCkMJAwnDC8MMAwxDCoMHwweDCwMMgwgDCIMLgwiDCkMMgweDCAMJQwxDDAMIwwwDCoMKgwtDCsMLwwnDCsMJAwvDCsMLAweDC4MHgwiDC4MMQwlDC0MJQwkDCsMDQwHDAsMEAwTDBYMEwwdDBYMCQwIDA4MGwwdDBoMHAwaDB0MEQwVDBIMMAwjDCUMJgwoDCMMIQwpDCIMKAwnDCQMIgweDDIMHwwhDCAMLQwqDDEMMww0DDUMNAw2DDUMNww1DDgMOQw6DDsMPAw5DDsMOgw9DD4MOww+DD8MNAxADDwMPAw7DDYMNAw8DDYMNgw7DDgMNgw4DDUMQQxCDEMMQwxCDEQMRAxCDDkMRAw5DDwMPwxFDDgMQgxBDEYMQgxGDEcMSAxDDEAMQAxDDEQMQAxEDDwMSQxKDEsMTAxNDEUMTAxFDE4MTgxFDD8MPQxPDFAMPQxQDD4MTAxODE8MUAxODD8MPgxQDD8MUQxJDFIMRgxRDFIMQQxRDEYMUgxJDEsMRwxGDFMMQgxHDDkMQwxIDEEMUQxBDFQMVQxBDFYMQQxVDFQMVwxYDEAMVwxADDQMUQxKDEkMVAxKDFEMSAxADFgMWQxKDFQMMwxXDDQMVgxBDEgMOww/DDgMUwxGDFIMWgxNDFsMTAxbDE0MSwxcDF0MUAxPDE4MWgxdDFwMXQxSDEsMWwxMDF4MWwxeDF8MWgxbDGAMWwxfDGAMTAxhDF4MXQxaDGIMWgxgDGIMYwxSDGQMUgxdDGQMXQxiDGQMPQxlDGEMOgxmDGUMOQxnDGYMOww6DD4MRQw3DDgMOgw5DGYMPQw6DGUMRwxoDGcMPQxhDE8MOQxHDGcMRwxTDGMMRwxjDGgMUwxSDGMMTAxPDGEMXAxNDFoMVwxIDFgMWQxcDEsMaQxqDDUMagwzDDUMawxsDEUMawxFDE0MSgxZDEsMbQxIDFcMbAxpDDUMNQw3DEUMbAw1DEUMbgxvDFwMbQxWDEgMbgxcDFkMbwxrDFwMagxtDFcMagxXDDMMXAxrDE0McAxxDHIMcAxzDHEMcwx0DHEMdQx2DHcMdwx2DHAMeAx2DHUMeAx5DHYMdgx5DHMMdgxzDHAMeQx0DHMMegx1DHsMegx4DHUMfAx9DH4MfAx3DH0MfQxwDHIMdwxwDH0McQx/DIAMgQx+DIIMggx+DIMMhAx7DHwMewx1DHwMdQx3DHwMhQyGDIcMiAyJDIoMiQyLDIoMiQx/DIsMjAyADI0MiAyNDIkMgAx/DIkMggyDDIYMiwx/DI4MfgyPDIMMgwyPDJAMgQx8DH4MfwxxDHQMkQyCDIYMkQyBDIIMfAyBDIQMkQySDIEMkgyTDIEMgQyTDIQMlAySDJEMlAyRDIUMkQyGDIUMkwyVDIQMlgyXDIcMmAyWDIcMhgyYDIcMjQyADIkMmAyDDJAMhgyDDJgMiAyKDJcMiAyZDI0MiAyaDJsMlwycDJoMlwyaDIgMiAybDJkMnQyeDJgMmAyeDJ8MmAyfDJYMlgyfDJwMkAydDJgMjQyZDKAMcQyADIwMcQyMDHIMjgx/DHQMfgx9DI8MjwyhDJAMjAygDKIMjAyiDHIMjQygDIwMjwyjDKEMogyjDH0MkAyhDJ0MlgycDJcMcgyiDH0MowyPDH0MpAx7DJUMewyEDJUMegx7DKUMpQx7DKQMiwyODHQMpgyLDHQMeQx4DKcMqAyLDKYMigyLDKgMqQx4DKUMpgx0DKoMqgx0DHkMqgx5DKcMqQynDHgMqwyHDJcMqwyXDKwMrAyXDIoMrAyKDKgMpQx4DHoMlAyFDKsMhQyHDKsMrQyuDK8MsAyxDLIMsAyyDLMMtAy1DLYMtQy3DLYMuAy3DLUMtAy2DK4MuQyvDLEMugywDLMMswyyDLcMuAyzDLcMuQyxDLoMtAyuDK0MugyxDLAMrQyvDLkMuwy8DL0MvQy+DL8MvgzADMEMwgzDDLwMxAzBDMAMxAzADMUMwQy/DL4Mwgy8DLsMvwy7DL0MwwzEDMUMwwzFDLwMxgzHDMgMxgzIDMkMygzLDMgMzAzLDM0MyQzIDMwMzQzLDMYMxwzGDMsMygzHDMsMyAzLDMwMygzIDM4MxgzJDM8MygzIDMcM0AzRDNIM0wzUDNUM1gzXDNUM1gzVDNQM0wzYDNQM1QzRDNkM2AzQDNQM1QzXDNEM1gzSDNcM0QzXDNoM0gzRDNoM1QzbDNMM2QzbDNUM0AzSDNQM0gzWDNQM3AzdDN4M3AzeDN8M4AzhDOIM4AziDOMM3AzfDN4M3AzeDN0M4AzjDOIM4AziDOEM5AzlDOYM5AzmDOcM6AzpDOoM6AzqDOsM5AznDOYM5AzmDOUM6AzrDOoM6AzqDOkM7AztDO4M7wzwDOwM7gzxDPIM7AzuDO8M7wzzDPQM8gz1DPMM7wz0DPAM9gz3DPgM7gztDPEM7gzzDO8M8wz5DPQM9Qz5DPMM7gzyDPMM8Qz1DPIM9gz6DPcM+wz2DPgM+wz4DPwM+gz9DP4M+wz8DP8M+gz2DP8M/Qz/DAAN/QwADf4M9gz7DP8MAQ3/DPwM+gz/DP0M+gz+DPcM/wwBDQINAA3/DAIN7AzwDO0MAw0EDQUNBg0HDQgNBA0GDQgNCQ0GDQQNCQ0DDQoNAw0JDQQNCw0MDQ0NDQ0GDQ4NBg0JDQoNDg0PDRANCg0DDRENDw0KDRINCw0ODRANCw0QDRMNEQ0DDRINEg0DDRQNFQ0WDRcNFQ0XDRgNGQ0aDRsNGQ0bDRwNHQ0bDRoNGA0XDR4NGA0fDSANGQ0NDQwNHw0hDSANDA0iDSMNGg0MDSQNJQ0mDR8NHw0mDSENIA0hDScNJA0jDSUNIA0oDRUNJA0lDR8NIA0nDSgNHA0HDQ0NBw0GDQ0NEw0MDQsNEw0iDQwNBg0KDQ4NDg0KDQ8NCg0RDRINDQ0ODQsNGg0ZDQwNGQ0cDQ0NGg0fDRgNGg0YDR0NGA0eDR0NGA0gDRUNJA0fDRoNIw0kDQwNKQ0qDSsNKQ0rDSwNLQ0sDSsNLQ0rDS4NLw0wDTENMg0wDSoNMg0qDSkNMQ0zDTQNMQ00DS8NMw0tDS4NMw0uDTQNNQ02DTcNNQ03DTgNOQ06DTgNOw08DTUNOw01DTgNOA03DTkNOQ03DTYNOQ09DToNPg09DT8NPA07DT4NPA0+DT8NPQ0+DToNMA0vDS4NMA0yDTENLA0yDSkNMg0sDS0NKg0wDS4NKg0uDSsNMg0tDTENMQ0tDTMNLg0vDTQNNQ05DTYNPA05DTUNPA09DTkNPA0/DT0NOw06DT4NOg07DTgNQA1BDUINQw1ADUINQw1CDUQNRQ1GDUENRQ1BDUANRw1IDUkNRw1JDUoNSw1MDU0NSw1NDU4NSA1DDUQNSA1EDUkNTw1QDVENTg1PDVINTg1SDUsNUA1TDVENUQ1SDU8NUA1UDVMNTQ1MDVUNTQ1VDVQNVA1VDVMNRw1FDUMNSg1EDUYNSw1TDUwNUA1ODU0NRg1FDUcNRg1HDUoNRQ1ADUMNRg1CDUENQg1GDUQNRw1DDUgNRA1KDUkNSw1SDVENUA1PDU4NUQ1TDUsNTQ1UDVANVQ1MDVMNVg1XDVgNWQ1aDVYNVg1aDVsNXA1dDVcNVg1YDV4NWw1aDV8NVg1bDVwNYA1ZDV4NYQ1bDV8NWQ1iDVoNVw1WDVwNWg1iDV8NVw1dDVgNVg1eDVkNXA1bDWENYA1eDWMNYA1cDWINYA1dDVwNXA1hDWINYA1jDV0NWQ1gDWINZA1lDWYNZw1kDWYNaA1pDWUNaA1lDWQNZw1mDWkNag1rDWwNZw1pDWgNbQ1qDW4NbQ1uDW8NbQ1rDWoNcA1xDW0NcA1tDW8NcA1vDXINbQ1xDWsNcA1yDXMNcA1zDXQNdA11DW4NdA1uDWoNcA12DXENdA1qDWwNcA10DWwNcA1sDXYNdA1zDXUNcw1yDXUNdw14DXkNdw15DXoNew18DXgNew14DXcNeg15DX0Neg19DXwNew16DXwNYQ1fDWINZA1nDWgNaQ1mDWUNcg1vDXUNbg11DW8New13DXoNfQ15DXgNfQ14DXwNfg1/DYANfg2ADYENfg2BDYINfg2CDYMNgQ2ADYQNfg2DDYUNhg1/DX4NgQ2HDYINhg2EDYgNhA2ADYkNfg2FDYYNhA2HDYENhA2JDYgNhg2HDYQNhg2IDX8Nhg2FDYcNig2LDYwNjQ2ODYsNig2NDYsNjw2ODY0Nig2MDZANig2QDZENkg2TDZQNkQ2QDY8Njw2QDY4NlQ2TDZINlQ2WDZcNlQ2SDZYNkg2UDZgNkg2YDZYNmQ2VDZcNmQ2XDZoNlA2TDZsNlQ2cDZMNmg2XDZgNlQ2ZDZ0NlQ2dDZwNlA2bDZ0NmA2UDZoNmQ2aDZQNlA2dDZkNng2fDaANoQ2iDZ8NoQ2fDZ4NoA2fDaMNpA2gDaMNpA2jDaUNoQ2kDaUNoQ2lDaINiQ2ADX8NiQ1/DYgNig2RDY0NkA2MDYsNkA2LDY4NkQ2PDY0NmA2XDZYNoA2hDZ4NpQ2jDZ8Nnw2iDaUNoA2kDaENpg2nDagNpg2oDakNpw2mDakNpw2pDagNqg2rDawNqw2tDawNqg2sDa0NrQ2rDaoNrg2vDbANsQ2yDbMNrw20DbMNtQ22DbcNtQ23DbgNsg2xDbkNsg25DboNtA2xDbMNrw2zDbANuw28Db0Nuw29Db4Nuw26DbkNuw25DbwNsA2zDbINrg2wDbYNrg22DbUNsQ20Db8NsQ2/DcANvQ28DcENuA29DcENuA3BDcINrg3DDcQNvA25DcUNtQ24DcINtQ3CDcMNrg21DcMNrw3EDcYNrw3GDb8Nrw2uDcQNvA3HDcENvA3FDccNuQ2xDcANuQ3ADcUNtA2vDb8NuA23Db4NuA2+Db0Ntg2+DbcNug22DbANuw22DboNuw2+DbYNug2wDbINwQ3DDcINww3BDccNww3HDcUNww3FDcQNxA3FDcANxA3ADb8NxA2/DcYNyA3JDcoNyA3LDckNzA3NDc4NzA3ODc8N0A3RDcwN0A3MDdIN0g3MDc8N0g3PDdMN0A3UDc0N0A3NDdEN0Q3NDcwN1Q3ODc0N1Q3NDdQN1A3SDdUN1A3QDdINzw3ODdUNzw3VDdMN0w3VDdIN1g3XDdgN1g3YDdkN2g3bDdYN2g3WDdwN3A3WDdkN3A3ZDd0N2g3eDdcN2g3XDdsN2w3XDdYN3Q3YDdcN3Q3XDd4N3g3aDdwN3g3cDd0N2Q3YDd0N3w3gDeEN4g3jDeQN3w3hDeAN5A3jDeIN5Q3mDecN6A3pDeoN6Q3rDeoN7A3qDesN7Q3rDe4N6w3pDe8N6w3vDe4N8A3xDfIN8w3vDfEN6Q3yDe8N7w3yDfEN9A31DfAN9A3wDfIN9g30DfIN9g3yDekN9w32DekN9w3pDegN+A35DfoN+Q37DfoN6g38DfoN/A34DfoN/Q3nDeYN+g33DeoN+Q39Df4N+Q3+DfsN8A31Df8N8A3/DQAO7Q3sDesN6g33DegN/Q3mDf4N7A3tDfwN7Q0BDvwN7A38DeoNAA7/DQIO/w0DDgIOAg4DDgQOBA4DDgUOAg4EDgYO5Q0HDggO5Q3nDQcOBw4JDgoOCw4MDg0OCw4NDg4ODQ4PDhAODg4NDhEODg4RDhIOEQ4NDhMODQ4QDhMOEg4RDhQOFQ4UDhYOFg4UDhEOFw4WDhEOGA4XDhEOEw4YDhEOGQ4UDhUOGg4SDhQOGg4UDhkOGw4LDg4OEg4bDg4OHA4dDh4OCg4fDggOHg4KDiAOHg4fDgoOIQ4cDgwOIQ4MDgsOFQ4iDhkOIg4jDhkOHA4hDh0OJA4NDgwODw4NDiQOCw4bDiEOJQ4eDiAOJg4MDhwOJA4MDiYOHA4eDiUOCA4HDgoOIw4nDigOIg4nDiMOJw4GDigOBg4EDigOBQ4pDgQOCA4HDuUNBw7nDeUNKg4rDiwOKg4tDisOKw7tDe4NLA4rDi4OLA4uDi8OKw7uDS4OLg7uDe8NMA4vDvEN8w0vDu8N8w3xDS8O7w0vDi4O9A0wDvUN9Q0wDvANMA7xDfAN9g0vDjAO9g0wDvQN9g0sDi8O9w0sDvYNKg4sDvcN+A36DfkN/Q37Df4N5w3+DeYNLQ7tDSsO+Q36DfsNAg4GDgMO9Q0ADv8N8A0ADvUN9w36DTEOMQ76DfgNLQ4qDjEOMQ4qDvcN+w39DfkNLQ4xDvwNAQ4tDvwN/Q3+DecN/A0xDvgN7Q0tDgEO5Q3nDeYNAA4CDv8NAg4DDv8NMg4bDjMOMw4QDjQODw40DhAOMw41DhMOMw4SDjUOMw4TDhAOFg4XDjUOGA41DhcOEw41DhgOGQ4VDhoOFQ4WDjUOEg4aDjUOGg4VDjUOGw4SDjMOHA4lDjYOMg4hDhsOCg4IDh8ONg43DhwOMg4zDjcONg4hDjIONg4yDjcOFQ4ZDiIOGQ4jDiIONg4lDh0ONg4dDiEOJQ4eDh0ONw4zDjQOIA4eDiUOIA4fDh4OJA4mDjcOCg4JDggOIA4KDh8OJg4cDjcODw4kDjQONA4kDjcOBw4IDgkOIg4jDicOIw4oDicOJw4oDgYOBg4oDgQOBA4pDgUOBQ4DDgQOBA4DDgYOOA45DjoOOw44DjoOPA44DjsOPA47Dj0OPg4/DjoOQA5BDkIOQg5BDkMORA4/Dj4ORQ5GDkQOPg5FDkQOQA5CDkcORQ5IDkYORg5IDkkOSA5HDkkOSA5ADkcOSg5LDj0OSw48Dj0OSg5MDksOTQ5MDkoOTQ5ODkwOTw5ODk0OOQ4+DjoOTw5QDk4OUA5RDk4OTw5SDlAOUw5UDlUOUw5VDlYOVw5YDlQOVw5UDlMOVg5VDlkOVg5ZDloOWw5DDkEOXA5aDl0OXA5WDloOWw5eDkMOXQ5fDmAOXA5dDmAOYA5fDlsOXw5eDlsOYQ5iDlcOYg5YDlcOYw5hDmQOYw5iDmEOTw5kDlIOTw5jDmQOOA46DjkOOA47DjoOPA47DjgORA46Dj8OPg46DkQOQA5CDkEOQg5DDkEORQ5EDkYOPg5EDkUOQA5HDkIORQ5JDkgORQ5GDkkOSA5HDkAOSA5JDkcOSw49DjwOSg49DksOSg5LDkwOTQ5KDkwOTQ5MDk4OTw5NDk4OOQ46Dj4OUg5RDlAOTg5RDlIOPA49DjsOVA5TDlUOUw5WDlUOUw5UDlcOWA5XDlQOVg5aDlkOWw5BDkMOVg5cDloOXA5dDloOWw5DDl4OXA5gDl0OYA5fDl0OYA5bDl8OWw5eDl8OYg5hDlcOYg5XDlgOYw5hDmIOYw5kDmEOTw5kDmMOUg5kDk8OTg5SDk8OVg5ZDlUOZQ5mDmcOZg5oDmcOaQ5qDmsObA5tDm4Obw5sDnAOcQ5yDnMOcw5yDmwOcw5sDm8OZw5oDnQOZw50DnUOcA5uDmoObA5uDnAOag5uDmsOdg53DngOeA5xDnMOdA55DnUOdA56DnkOeQ53DnYOdg51DnkOeA53DnEOaw57DmkOfA59Dn4OfQ5/DoAOZQ6BDmYOgg6DDoQOgw5+Dn0Ogw59DoQOZQ6FDoEOaQ57Dn8Ohg6HDoUOhQ6HDogOhQ6IDoEOfA5pDn0OfQ5pDn8OiQ6KDosOig6DDoIOhg6LDowOjQ6JDosOjQ6LDoYOhw6GDowOiQ6DDooOjg6PDpAOkQ6SDpMOlA6VDpYOlw6VDpQOlQ6YDpkOjw6aDpAOmw6RDpMOnA6dDp4Onw6gDqEOnw6hDqIOow6fDqIOmA6kDpkOpQ6mDqcOpw6mDqMOmQ6kDp8Olw6oDpUOnw6pDqAOqg6dDpwOqw6sDq0Org6vDrAOsQ6sDqsOsg6zDq8Osg6vDrQOtQ62DrMOtQ6zDrIOtw6eDrgOrQ62DrUOtA6vDq4Ong6dDrkOug67DrwOvQ6+Dr8OpA66Dp8OwA7BDsIOww7ADsIOxA7FDsYOxA7GDr8OxQ7HDsYOyA7DDsIOvg7EDr8Oxw7JDroOnw66DsoOnw7KDqkOyw6YDqwOyw6sDrEOmA6cDp4Oug68DsoOng65DrgOlg6ZDswOzQ6kDs4Ozw6QDpoOzw6aDtAO0Q7SDtMO0Q6TDtQO0Q7UDtIOlQ7VDpAOkA7VDo4Okw6SDtQO1Q6VDqgO1Q6oDo4Okw7PDpsOzw7QDpsOnA7RDtMOnA7TDtYO1w6qDpwOmA6VDpwOzA7YDpYO2Q7aDtsO2Q7bDtwO2Q7cDt0O2Q7dDt4O3w6mDqUO3w6lDuAOzA7ZDt4OzA7eDuEO3w7gDuIOzA7hDtgO2g7fDuIO2g7iDuMO2Q7fDtoO2g7jDtsOpg6fDqMOmQ6fDswOlQ6ZDpYO5A7lDuYO5Q7nDugO5Q7oDuYOrQ6sDrYOtg6sDp4O5w6wDugOsA6vDugOtw7pDp4Orw6zDrYO6Q7kDuYO6Q7mDp4OmA7LDuoOmA6eDqwOyQ7rDroOwg7BDuwOyA7CDu0O7Q7CDqQO7g7IDu0O7g7tDqQOzQ7uDqQO7w69Dr8O7w6/DuwOwQ7vDuwOxw66DsYOxg66Dr8Ouw66DusO6g7ODqQO6g6kDpgO1g7XDpwOzA6fDtkO2Q6fDqYO2Q6mDt8OnA6VDtEO0Q6VDpMOkw6VDpAOkw6QDs8Oug6kDr8Ovw6kDsIOwg7sDr8Ong7mDrYOtg7mDugOtg7oDq8O8A7xDvIO8A7yDvMO9A71DvYO9A72DvcO+A75DvoO+A76DvsO/A79DvsO/A77DvoO/Q78DvUO/Q71DvQO/g7/DgAP/g4ADwEPAQ8ADwIPAQ8CDwMPBA8FDwYPBA8GDwcPCA8HDwkPCA8JDwoPBA8HDwgPCw8MDw0PCw8NDw4PDw8QDxEPDw8RDxIPDw8TDxAPFA8VDxYPFA8WDxcPFw8WDxMPFw8TDxgPGA8TDw8PGQ8aDxsPGw8aDxwPGw8cDx0PHQ8cDx4PHQ8eDx8PHw8eDyAPIQ8iDyMPIg8hDyQPIg8kDyUPJQ8kDyYPJQ8mDycPJw8mDygPKQ8qDysPKQ8rDywPLQ8uDy8PLQ8vDzAPMA8vDzEPMA8xDzIPMw80DzUPMw81DzYPNg81DzcPNg83DzgPOA83DzkPOg85DzsPOg87DzwPPA87Dz0PPA89Dz4POA85DzoPPw9AD0EPQQ9AD0IPQQ9CD0MPQw9CD0QPRA9CD0UPRg9HD0gPRg9ID0kPSQ9ID0oPRg9LD0cPRg9MD00PRg9ND0sPTA9OD08PTA9PD00PTg9QD1EPTg9RD08PUA9SD1MPUA9TD1EPUg9UD1MPVA9VD1MPVg9XD1gPVg9ZD1cPWg9bD1wPWg9cD10PWg9dD14PWg9eD18PXw9eD2APXw9gD2EPYQ9gD2IPYQ9iD2MPYw9iD2QPYw9kD2UPZQ9kD2YPZQ9mD2cPZw9mD2gPZw9oD2kPaQ9oD2oPaQ9qD2sPaw9qD2wPaw9sD20Pbg9vD3APbg9wD3EPbw9uD3IPbw9yD3MPcw9yD3QPcw90D3UPcw91D3YPdw94D3kPdw95D3oPew98D30Pew99D34Pfw+AD4EPfw+BD4IPgQ+AD4MPgQ+DD4QPfw+CD4UPfw+FD4YPhw+ID4kPhw+JD4oPig+JD4sPjA+ND44PjA+OD48PkA+RD5IPkA+SD5MPlA+VD5YPlA+WD5cPmA+ZD5UPmA+VD5QPmg+bD5wPmg+cD50P+A6eD58P+A6fD/kOoA+hD6IPoA+iD6MPng+kD6UPng+lD58Ppg+lD6QPpg+kD6cPpw+gD6MPpw+jD6YPqA+pD6oPqA+qD6sPqQ+sD60PqQ+tD6oPrg+vD7APrg+wD7EPsg+zD68Psg+0D7MPrg+yD68PtQ+2D7cPtg+4D7cPuQ8SDxEPuQ8RD7oPuw+5D7oPuw+6D7wPuw+8D70Pvg+/D8APwA/BD74PwQ+9D74PwQ/CD70Pwg+7D70Pww/ED8UPxA/GD8cPxA/HD8UPxg/ID8kPxg/JD8cPyA/KD8kPyw/MD80PzQ/OD88PzQ/PD8sPzg/QD9EPzg/RD88P0A/SD9EP0w/UD9UP0w/VD9YP1w/YD9kP1w/ZD9oP2A/bD9wP2A/cD9kP3Q/eD98P3Q/fD+AP3g/hD98P3g/iD+EP4g/jD+EP5A/lD+YP5A/mD+MP5Q/nD+gP5Q/oD+YP4g/kD+MP6Q/qD+sP6g/sD+0P6g/tD+sP7A/uD+0P7g/vD+0P8A9JD0oP8A9KD/EP8g/wD/MP8A/xD/MP8g/zD/QP8g/0D/UP8g/1D/YP9g/1D/cP9g/3D/gP+A/3D/kP+A/5D/oP+g/5D/sP+g/7D/wP/Q9VD1QP/A/7D/0P/Q/7D1UP/g9WD1gP/g9YD/8P/g//DwAQARACEAMQARADEAQQARAFEAYQARAGEAIQBRAHEAgQBRAIEAYQBxAJEAoQBxAKEAgQCRALEAwQCRAMEAoQCxANEA4QCxAOEAwQDRAPEBAQDRAQEA4QDxAREBIQDxASEBAQERATEBQQERAUEBIQFRAWEBcQFRAXEBgQGBAZEBoQGBAaEBUQGRAbEBoQGRAcEB0QGRAdEBsQdw8eEB8Qdw8fEHgPIBAhECIQIBAiECMQJBAlECYQJxAkECYQKBApECoQKBAqECsQKhAsEC0QKhAtECsQKBAuEC8QKBAvECkQMBAxEDIQMBAyEDMQMRA0EDIQMRCKD4sPMRCLDzQQNRA2EDcQNRA3EDgQORA6EDsQORA7EDwQPRA+ED8QPRA/EEAQQRBCEEMQQRBDEEQQRRBGEEcQRRBHEEgQSRBKEEsQSRBLEEwQTRBOEE8QTxBOEFAQURBSEFMQVBBVEFMQVhBXEFEQVBBTEFgQUxBZEFEQWhBYEFIQVhBREFkQUhBYEFMQVRBWEFkQWhBSEFcQVxBSEFEQVRBZEFMQWxBcEF0QXhBfEGAQYBBcEGEQXRBiEF8QYhBcEGAQXxBiEGAQXRBcEGIQXhBgEGEQWxBhEFwQYxBkEGUQZhBnEGgQaRBlEGcQahBoEGcQaRBjEGUQZBBqEGcQZxBmEGkQZxBlEGQQaxBsEG0QbhBvEHAQbhBxEG8QchBwEG8QcRBsEHIQbxBxEHIQcxByEGsQbRBsEHQQcBByEHMQdBBxEG4QcRB0EGwQchBsEGsQdRB2EHcQdxB2EHgQeRB6EHsQfBB7EHoQfRB+EH8QfRCAEIEQfRCBEH4QghCDEIQQghCEEIUQghCFEIYQhxCIEIkQhxCJEIoQixCMEI0QixCNEI4QjxCQEJEQkhCTEJQQlRCWEJcQlxCWEJgQkBCZEJoQlRCbEJwQlRCcEJYQnRCXEJoQmRCdEJoQlBCeEJ8QkRCgEKEQmhCiEJEQoxCiEJoQmBCjEKQQpRCmEKcQphCoEKcQoBCpEKoQoxCqEKkQpRCrEKYQpxCsEKUQpxCoEKwQrRCsEKgQrhCvELAQrxCxELAQshCzEK4QtBCtELUQrRCoELUQtBCsEK0QthC3ELgQuRC6ELsQvBC9EL4QvBC+EL8QvxC+EL0QwBDBEMIQwRC/EL0QwBDDEMQQxRDDEMIQxRDCEL0QuxC/EMYQuxDGELkQuxC6ELwQuxC8EMcQyBC5EMkQyhDIEMkQyhDJEMsQwRC9EMIQuRDIELoQzBDNEM4QzxDMEM4Q0BDRENIQ0xDUENEQ0RDVENYQ1xDYENAQzBDPENkQ0hDXENAQ2hDbEM8Q3BDdENMQzxDOENoQ2hDeEN8Q2hDfENsQ4BDhEN0Q4hDjEOEQ4RDjENUQ4hDXEOMQ1hDjENcQzhDNEOQQzhDeENoQ5RDOEOQQzhDlEN4Q4hDgEN0Q4xDmENUQ4BDiEOEQ1xDiEN0Q3BDQEN0QzxDfENkQ3BDRENAQ5xDoEOkQ6hDrEOwQ7RDMENkQ7hDvEPAQ6xDuEPAQ7RDxEPIQ8RDZEPMQ8RDtENkQ9BDnEOkQ5RD1EPYQ9xDeEOUQ8xD4EN4Q+RD6EOoQ7xDqEPoQ8xD7EPgQ9xDzEN4Q6hD0EPkQ8xD3EPEQ6xD0EOwQzBDtEPUQ2RDfEPwQ8BDvEP0Q+RD+EPoQ/xAAEQERABH/EAIRAxEEEQURBBEGEQcRCBEAEQkRChELEQwRCBEHEQERAREHEQ0RDhEPERARCREAEQIREREFEQgRBREHEQgRDhESEQ8RDxESERMRFBEVERYRDxETERcRGBEZERQRFhEYERQRFhEVEQ4REBEYERYRDhEVERIRGhEbERwRHREeERcRHxEgERURIREiESMRJBElERoRJhEnESgRJBEpESURKhErESwRLREuES8RMBEtESMRMREyETARMhEzETQRNREwESIRMBEjESIRMRE2ETIRMRE3ETYRNxE4ETMROREcEToRNxEzETYROhE7ETwRJRE9ET4RPxE1ESIROxEbET4RQBFBEUIRQxFAEUIRJRFEET0RRREuEUYRRxFFEUYRHBEqERoRMBEyES0RGhEsESQRJBEsESkRMxFIEScRLBErEUkRPxFAEUoRKRFLET0RNBEnESYRTBFNEU4RLBFLESkRGxElET4RTxFJET0RUBFREVIRURFTEVIRTBFOESsRTBErEVQRURFVEVMRVhFXETERWBFZEVcRNRFaETARMBFaETERNxEoETgRWxFcESYRWxEmEV0RXhFfEVURPBFgEU0RTRFhEV4RYBE+EWERYhFFEUcRQxFiEUcRQxFHEVkRQBFDEWMRYxFDEWQRQhFiEUMRWxFdEWURRxFGEVsRRxFbEWURSRFmEWcRMRFXETcRThFREVARThFQESsRVhFYEVcRVhFoEVgRVxFZEWURaRFjETURVBErESoRahE1ET8RUBFmESsRXhFhEV8RaxFfEWYRShFjEWkRahFpETURsBC1ELIQ0hDWENcQ7xBsEf0QBREREQwRABFtEQIRQBEiESERIRFBEUARSxFPET0RaBFWEWMRaxFQEVIRUhFVEWsRnxBuEW8RnxBvEXARnxBwEZQQcBFvEZQQoBCUEKEQoRCUEJMQoRCTEHERoRBxEZEQkRBxEY8QmhCREJAQoxCaEKQQmBCkEJoQmBCaEJcQlhCqEJgQchGWEJwQbhFyEZwQbhGcEG8RbxGcEJsQbxGbEHMRoBBuEZ8QoBCfEJ4QoBCeEJQQqRCgEJEQohCpEJEQoxCpEKIQqhCjEJgQchGqEJYQoBCqEG4RqhByEW4RdBGlEKwQqxClEHURdBGvEK4QphCzEKgQphCrEHURphB1Ea4QsxCmEK4QpRB0EXURdRF0Ea4QrxB0EawQtRCoELMQsBCyEK4QtRCzELIQsBC0ELUQrBC0ELEQrBCxEK8QtBCwELEQvxC7EMcQtxC2EMYQthC5EMYQtxDGEL8QuhDIELwQvBDIEMoQwRDAEMQQvRC8EMoQxBDDEHYRwRDEELcQvxDBELcQtxDEEHYRtxB2EbgQyxDFEMoQyhDFEL0QvxDHELwQwhDDEMAQ0xDRENwQ2BDdENAQ0RDWENIQ9RDNEMwQ3RDUENMQdxHYENcQ1BDVENEQ1RDmENYQ2xDfEM8Q5RDkEPUQ9RDkEM0Q4RDUEN0Q1xDdEHcRdxHdENgQ4RDVENQQ1hDmEOMQ6xDwEOcQ6xDnEPQQ5xDwEOgQ7hDrEOoQ+BDZEPwQ7RDyEPUQ6BDwEP0Q6hDvEO4Q+xDzENkQ8hDxEPYQ6hDsEHgR2RD4EPsQ9BDpEPkQ6RD+EPkQ5RD2EPcQ/BDfEPgQ+BDfEN4Q/RBsEfoQ/RD6EP4Q6RDoEP4Q7BD0EHgReBH0EOoQ6BD9EP4Q7xD6EGwR8RD3EPYQ8hD2EPUQeRH/EAQRBBEDEXkRAREGEf8QBhENEQcR/xALEQIRCxH/EAMRARENEQYReREDEf8QAhFtEQAR/xAGEQQRBBEHEQUREREKEQwRChEREQgRDBEDEQURABEIEQERAhELEQoRDBELEQMRAhEKEQkRCREKEQgREBEPERkREBEWEQ4RGBEQERkRFxEZEQ8REhEVEXoRFxETEXsRIBEeER0RIBEfER4REhEgER0REhEdERMRFxEeERkRFREUER8REhF6ERUREhEVESARFBEZER4RExEdEXsRHxEUER4RFxF7ER0RMhE0ES0RLRE0ES4RKhEcETkRVBEqETkRKhEsERoRMxE4EUgRMxEnETQRIxEtEXwRNhEzETIRPxEiEUARTxEsEUkRSxEsEU8RQREhESMRHBEbEToROhEbETsRLxFFEUIRLxEuEUURGhElERsRYBE8ETsRYBE7ET4RXBFbEUYRNBEmES4RJhFGES4RJhFcEUYRPhE9EWcRLREvEXwRfBEvEUIRIxF8EUERQRF8EUIRQhFFEWIRRBEpET0RRBElESkRPRFJEWcRShFAEWMRORFMEVQRZREoEVcRVxEoETcRKBFIETgRKBEnEUgRZBFYEWgRVhExEVoRVhFaETURSRErEWYRZhFQEWsRNRFjEVYROhE8EU0ROhFNEUwROhFMETkRRxFlEVkRXhFVEVERYxFkEX0RfRFkEWgRTRFeEU4RXhFREU4RYBFhEU0RXREmESgRQxFZEWQRZBFZEVgRZRFdESgRaRFqEUoRYRE+EWcRYRFnEV8RXxFnEWYRVRFfEWsRaBFjEX0RUxFVEVIRShFqET8RcxGSEJQQbxFzEZQQAAB2+ikCRAMf+30COQM/+iACOQMi/IQAMQM+/K4AjQJW/A8BOwP4+xkCQQMl/P4BGwOz+2ECBgNR+wcAOQPa+0AAOQM6/NABOQOB+24COQM0+o0BQAMF+tABOQNF+1EAMwNM+m0AQwP3+9IAMwPL+5UAMwMP/GYBMwPU+icCMwNH+tIAMwON+xgCMwPL++wBMwO8+nECMQNi+kUCJAPi+UABOQPt+aQBJAPy+d4AOQMf+oYAOQOP+iYAOQPu+gcAOQNS/KQBJAN0+pUAMwP5+lEAMwMw+mYBMwN0+uwBMwNf/EABgAIB/CICfALi+UABeALt+d0AjQI/+iACeALt+gIAjQIf+wcAdAK9+m8CfAJR+3wCgAKP+iYAeAKv+yYAeAJU/A8BdAJN/KIBeAI/+mAAeAIH+s8BdgLu+aQBhgLu+nUCdAIg/IYAeAJF+1EAfgLU+loAfgIG/IsBfgKR+gQCfgKN+xgCfgJb+s8BfgJH+tIAfgKR+nwAfgIG/PUAfgIw+mYBfgIB+q4AhgKC+3ECgAIf+zMCfgLL++wBfgKu+3wAfgJp+jsCwfy9+m4Cx/yt+1cCw/xm+kEAxfzt+gMA1fyM+h8AS/0B/CICy/zc+0MCgP0l/P4Bav02/M4Bw/xQ/KMBz/xQ+wsAw/xS+wAAVf2P+2QAwPxR/BABwfzt+RABwfwD+tEBy/zm+9EBwfwP/BoBzfzU+icCzfwf+zMCzfxb+s8Bzfyx+mgAzfw5+vUAzfz7+9AAwfww+mYBzfwf+4IC1fw7+iUC5fzf+UABz/zt+d0A3Pwb+oMA3Pza+0AAx/w7/LAAy/xa/A4By/yN+xgCzfzj+7IAzfwG/IsBzfwf+04Azfyu+3wAzfx0+pUAzfxY/HIBiP0c+vwBgP1n+j0CjP3t+gUAhP1j+j0AgP0b+oMAev07/LAAhP2C+xAAgP3w+aMBhP3i+Q4Bev2s+1QCjv3t+nsChP2C+28ChP1Q+wsAjP1G+mcAkP0R/PABkv1O/BABkP1s+ysCj/0N+pkBk/3w+RABkP0f+04Agv37+7ABjv3j+7IAgv2P+ggCjv2R+nwAgv1H+tIAgv2u+3wAgv05+osBgv3b+z4AhP1d/A4Bev2u+wQCgv10+uwBgv35+jACgv0G/IsBgv0P/BoBgv0t+kABgv3IBWAAOQPrBYQAgAIEBrAANQOoAw4BBgPIA64AlgLmA4UANQPoA4YAeAIuBEAAOQM/BCkCRAN2BVcCPQO2BHkCOQMjBkABOwMhBnIBeAIXBqMBNQPNBSYCtQKjBUICNQNKBRMAOQOmBToAoAIaBQcAOQPDBbABPgPeBRkBQQO2AxABPwMzBVoAMwOdBFoAMwNZBAQCMwPCBDACMwMBBPUAMwOTBZUAMwMOBTACMwMhBNEBPwPBA6ABPwMrBEQCKwPMA9EBNQOrA3MBKwOEBA4AJANLBXECMQPoBIMCJAOGBG4CeALPBYsBMwPPBfUAMwP5A2YBMwOsBc8BMwNZBHwAMwNWBRgCMwMoBg4BoALLA9IBgAK1BAAAqwIaBQcAeAKvAw8BeAIWBt4AeAIsBD0AgAKGBBMAeAJLBXECgAJ5BV0CgALFBR0CdALGBc8AcAIIBCACeAJWBF8CjQIhBLAAcgKvA3IBeALoBE4AfgJZBHwAfgLaBUABfgJ6BBgCfgLoBDMCfgJWBRgCfgIQBK4BfgIEBtEBfALABdIAfgIBBPUAfgLABa4BfgJ3BXwAfgL5A2YBfgKvA0ABw/y1A90A3PyrAw4Bev12BSoAw/zoBYYAx/ykBT0AgP3rBYQAgP3PA88BxfwIBCACx/xYBFsCx/wMBuEAv/whBnIBx/woBg4B+vzHBR8CxfxLBXECz/x6BV8Cc/3oBH8Cy/waBXkCiP1MBQ0A5fzoBAMAx/xYBWQAwPwuBEAAx/x6BGgAzfx6BBgCzfzoBDMCzfyTBZUAzfz2A0ABzfxWBRgCzfzoA4YAx/xXBCQAy/y1BAAA7/wHBtMB3PxWBWgAzfzoBE4AzfwQBK4BzfysBc8BzfwBBPUAzfzXBRoBzfw9BJUAzfzPBYsBzfwdBg8BjP3rA/gBjP1aBCoAjP0bBQAAVf2HBGoCjP3mA4UAhP22BAcAiP3/Bc4BjP3FBR0CjP0kBnIBgP1KBREAhP26A6IBiP3oBE4Agv16BGgAgv3UBfQAkP3oBDMCgv0BBPUAgv1wBTYAkv3DBbABjf35A2YBgv0QBK4Bgv0tBEIChP13BQQCgv3XBWYBgv13BXwAgv2sBbIAgv3XBRoBgv0kBLIAgv16BBgCgv0AAAEAAgADAAQABQAGAAcACAAFAAkACgAGAAUACwABAAYADAANAAIADgANAAAAAgAPABAACQAFABEAEgATAAUABgAAABQAAQAVAA0AEAASAAkABQAWABcABgAXABMABgAWAAYAAQACAAEAGAACABgAGQANAA4AGgAaAA4AGwANABoAHAAQABwAHQAQAA0AHAAQAB0AHgAQAB4AHwAJABAAHwAFAAoAAwALAAUAIAAGAAsABwAMAAYACAAMAAgAAQAhAA8AIgANABUAIwANACQAAAAkABQAAAASAA8ACQAUABYAAQAhABUAEAATABEABQAPACEAEAAkAA0AIwAgAAUAJQALACAABwAIAAcAJgAaACcAKAAaABsAJwAcABoAKAAOAAIAKQACABkAKQAfAB4AKgAfACoAKwAZABgALAAYAAEALQAdABwAKAAeAB0ALgADAAoALwAKAAkALwAJAB8AKwAwACUABAAxACYABwAvACsAMgAmADEAMAAzADQAKQAzACkANQAwADYALwA3ADIAOAA5ACYAMAA6ADUAOwA8ADUAOgA9ADIAJwA+ADIAPQA5ADAAPwAnADMAPQBAAD0AMwA/AC8ANwA/ADAALwA3AC8AMgA7ADUAJgA7ACYAOQA8ADMANQBAADMAPAApACwANQAnADQAMwAyAEEAJwBBACgAJwArAC4AMgArACoALgAwAAQANgAxACUAMAA1AEIAJgA1AC0AQgA1ACwAGAAtADUAGAA4ADIAPgA7AEMAOgA5AEQAOwA3AEUAPwAtAAgAQgAtAAEACABCAAgAJgAxACAAJQAlAAUABAAHACAAMQAnABsANAA0AA4AKQA0ABsADgAqAB4ALgApABkALAAyAB0AQQAuAB0AMgBBAB0AKAAEAAMANgA2AAMALwAvAAkAKwBGAEcASABJAEoASwBMAEgATQBMAE0ATgBPAEwAUABKAFEAUgBTAFEASQBUAFEAUwBVAFYARgBXAE8AWABXAEgATwBZAEYAWgBbAEYAWQBcAFUAXQBcAEkAVQBYAE8AVABYAFQAXgBeAFQAUwBaAEYASABdAFUAXwBbAFUARgBHAGAASABGAGEARwBWAGEARgBVAGIAVgBVAGMAYgBJAGQAVQBkAGMAVQBRAEoASQBUAGUAUQBmAGUAVABUAGcAZgBPAGcAVABPAFAAZwBIAEwATwBXAGgAWgBeAGkAWABXAGoAaABTAGsAbABfAFUAWwBaAEgAVwBTAEkAXABeAGwAaQBTAGwAXgBdAG0AXABYAGoAVwBcAGsAUwBQAG4AZwBMAE4AUABWAG8AYQBhAG8AcABKAHEASwBJAEsAcgBKAFIAcQBhAHAARwBkAHMAYwBnAHQAZgBlAHUAUQBRAHUAUgB2AGIAdwBwAHgAeQByAEsAcQB6AGAAeQBuAFAATgB7AFIAdQB7AHwAcQB9AH4AbgB/AHgAcAB8AIAAgQB8AIEAcwCAAHAAbwCAAG8AdgB+AHsAdAB7AIIAfACDAH4AfQCDAIQAfgCAAIUAcACCAIYAfACGAIcAfAB+AIQAewCEAIgAewCFAH8AcACHAIAAfACHAIkAgAB4AIMAfQCBAIAAdgCBAHYAdwB8AHMAcgBzAIEAdwBxAHwAcgB7AHUAigB7AHEAUgB0AHsAigBuAH4AiwB+AHQAiwB4AH0ATQBNAG4ATgB9AG4ATQB4AHoAeQB4AE0AegB5AEcAcACDAH8AjACFAI0AjgCFAIkAjQCDAIwAjwCJAIUAgAB/AIMAeACDAJAAhACIAIIAewB/AIUAjgCQAIMAjwCJAIcAkQBgAHoASAB6AE0ASABuAIsAZwCLAHQAZwB3AGIAYwB2AFYAYgB2AG8AVgB5AGAARwBzAGQASQByAHMASQBzAHcAYwB0AIoAZQB0AGUAZgCKAHUAZQB/AI4AjACSAJMAlACVAJYAlwCXAJgAmQCaAJsAnACdAJ4AnwCfAKAAoQCiAKMAkgCSAJkApACSAKQAogClAKYAnQClAJ0AnwCbAKUAnwCZAKcAlwCoAKkAmQCoAJkAkgCqAKsAmgCrAJsAmgCZAKwApwCpAKwAmQCmAK0AkgCrAK4AmwCsAK8AsACsALAApwCtAKgAkgCuAKUAmwCvAJoAsACvAKoAmgCaAJwAsQCwAJoAsgCzALAAsgCyAJoAsQCnALAAswCnALMAlQCXAKcAlQCkAJkAtACmAJIAlACdAKYAlACbAJ8AoQCcAJsAtQCbAKEAtQCcALUAtgCcALcAsQC2ALcAnACmAKUAuACmALgAuQCvALoAqgClALsAuACpALwArACtAKYAuQClAK4AuwCuAL0AuwCvAKwAugCeAJ0AvgCdAJQAvgCzALIAvwCkALQAwACXAJYAmACiAKQAwQCiAMEAowCkAMAAwQDCAJYAlQCTAMMAlACjAJMAkgDDAL4AlADEAMUAwADGALcAtgDGALYAtQCgAMcAoQDIAJ4AyQDKAL8AsgDLAMoAsQDFAJgAzADMAJgAzQDJAJMAwQDOAMUAzwDPAMUAzADQAMgAyQDRALcA0gDSAMgA0wDSALcAyADOAMEAxQDUAMoAtwDUAM0AygDKAMsAtwDNAL8AygCYAMIAzQDFAMQAmACYAJYAwgDBAMAAxQCTAKMAwQDJAMMAkwCeAMMAyQCeAL4AwwDIANUAngDHAKAAyADIAKAA1QC3AMYAyADIAMYAxwDWANAAyQDMANcAzwDYANMAyADIANAA2ADZAMEAzgDaAM0A1ADJAMEA2QDMAM0A2gDRANQAtwDZANYAyQDaANcAzADGALUAxwDHALUAoQCgAJ8A1QDVAJ8AngDCAJUAzQCVALMAzQDNALMAvwCyALEAygDAALQAxADEALQAmQDLALEAtwDEAJkAmADbANwA3QDeAN8A4ADgAN8A4QDiAOMA5ADlAOYA5wDoAOkA6gDpAOsA7ADeAOAA7QDeAO4A7wDvAO4A8ADoAOYA5QDkAOsA6ADlAN8A3gDxAPAA2wDvAPAA8QDyAOQA8wDkAOgA8wD0AOUA3gD0AN4A7wD1ANsA4gD2AOgA5QD3ANwA2wDwAPcA2wDuAPgA8ADuAPkA+ADeAO0A7gDoAPoA5gDrAOkA6AD7AO8A/AD9AOIA8gD2AOUA/gD1AOIA/QD/ANsA9QDzAOgA9gAAAeUA9ADxANsA/wDyAOIA5AD+AOUAAAH/AAEB8QAAAQIB/gDxAPwA7wDvAPsA9ADpAOwA6gDnAAMB5QDiAAQB4wD5AAUB+ADuAAYB+QDkAAcB6wDjAAcB5AD3AN0A3ADlAAMB3wDtAAYB7gAIAfAABQHdAPcACAEFAfkACQEJAfkABgEKAegACwEKAfoA6AAMAfoACgENAe0A4AALAQMBDAEHAQsB7AAFAQ4B3QAPARABCQEQAQUBCQELAREBAwESAQcBBAEQARMBBQETAQ4BBQERAQ8BAwEHARIBCwEDAQ8BFAEPAQkBFAESARUBCwEWAQQBDgEXARIBBAEWARcBBAEEAQcBGAEFAd0ACAEUAQkBDQENAQkBBgEUAQ0B4ADhABQB4AADARQB4QALAQwBCgHsAAsB6gAHAeMAGAEVARIBGQEVARkBGgETARYBDgERARsBDwELARUBEQEbAREBHAERAR0BHAETARABHgESARcBHwERARoBHQERARUBGgEMAQMB5wAMAecA5gD6AAwB5gDqAAsB6ADdAA4B2wDbAA4B4gAEARgB4wAOAQQB4gAFAfAA+AAHAewA6wAIAfcA8AADAeEA3wANAQYB7QCT+pYCYQMI+7ICYgOU+t4CYAMl/EcCYANg/PoBWwOJ/DICXAMr/JwCYAOu+5YCYgM9+/UCYQMo/DMDLwNr+1ADIgPS+l8DCAPn+vICYQM2+lID9gIm+fIC0QIY+psCXAPI/HICRQNT/BEDNgOt+98CYQPM/HQDHQOv+UID2wL1+mgD+wLL/HgDEAPN/HEDEAPW+VwCVQPW/LYBSwPh/GAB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HwARABAAEwBAAEEAQgBDAEQARQBEAEYARQBHAEQAQwBIAEIASQBKAEsATABEAE0ATgBIAE8AUABPAEoAUQBIAEoATwBSAE4ATQBTAFQATABKAEwAUQBEAFUAVgBEAE4AVQBLAEkAVwBWAFgAUwBEAEcATQBGAFkAWgBaAFkAVgBbAFAAQABLAFoATABLAEYAWgBIAEkASgBIAFsAQgBbAEAAQgBEAFkARgBaAFYATABZAEQAVgBMAFQAUQBRAFwAUABQAFwAXQBRAF4AXABfAGAAVQBVAFgAVgBhAGIAYwBVAGAAWABiAGAAXwBfAFUATgBkAGIAXwBOAGQAXwBiAGEAYABSAGQATgBKAEkASwBLAFcARgBGAGUARQBGAGYAZQBDAEUAZwBBAGgAQgBoAGkAQgBCAGoASQBCAGkAagBJAGoAawBJAGsAbABJAGwAVwBGAGwAZgBXAGwARgBTAG0AbgBTAG4AVABYAG8AbQBYAG0AUwBYAHAAbwBAAGgAQQBAAHEAaABQAFsASABQAF0AQABdAHEAQABUAG4AXgBUAF4AUQBNAHIAUgBDAGcAcwBSAHIAdABSAHUAdgBSAHQAdQBDAHMARwBHAHMATQBNAHMAcgBgAHAAWABkAHcAYgBiAHcAYwBhAGMAeAB2AHUAdwBgAHkAcABhAHkAYABkAHYAdwBSAHYAZAB4AHkAYQBWAFMATABQAE8AUQB6AHsAfAB9AH4AfwCAAIEAggCCAH0AfACDAIQAhQCGAIcAiACJAIUAigCEAIsAjAB+AH0AjQCOAI8AkACRAH4AkgCTAIkAlAB+AI0AhgCVAIMAhQCSAH4AhgCOAJIAhgCOAIYAjACWAI4AjAB8AH0AfwB8AH8AegCAAIIAlwCDAJgAhACEAJgAiwCFAIQAmQCFAJkAigCGAI0AhwCUAIkAmgCJAJUAhQCMAIYAiACbAJkAnACHAJ0AngCIAIcAngCJAIoAmgCfAJoAoACKAJsAoACKAKAAmgCZAIgAnACIAJ4AnACKAJkAmwCZAIwAiACEAIwAmQB9AIEAjQChAKIAowCkAJEAkgCTAJUAiQCDAKUAmACiAKEAmACiAJgApQCmAKcAlQCnAKgAgwCTAKYAlQCoAKUAgwCpAKIApQCoAKcApgCoAKYAqgCpAKYAogCnAIMAlQCoAKkApQB9AIIAgQCrAKwArQCmAKkAqwCpAKgAqwCrAKgArACoAKoArACmAKsAqgCLAKQAlgCWAK4AjwCMAIsAlgCSAI4AkACWAJIArgCSAK8ArgCkAJIAlgCSAJAArwCCALAAsQCyAIIAfACxALIAlwCyALAAggCxAJcAggCOAJYAjwB8ALMAsgCyALMAlwB8AHsAswB/AH4AkQB/ALQAegC1AJcAtgCXALMAtgCzALcAtgB7ALgAtwCzAHsAtwC5AIAAtQCBALkAugCAAJcAtQC7AIEAugCHALsAnQCYALwAvQCLAJgAvQChAL4AvwChAL8AvACYAKEAvAB/AMAAtACkAMEAkQCkAIsAwQDBAIsAvQB6ALQAuACRAMEAwAB/AJEAwACNALsAhwCNAIEAuwB7AHoAuACBAIAAuQDCAMMAxADFAMQAwwDDAMYAxwDHAMgAyQDGAMgAxwDDAMcAygDHAMkAygDLAMwAzQDOAM8A0ADRANIA0wDLAM0A1ADVANIA0QDWAMwA1wDJANgAygDIANkAyQDJANoA0ADaANsA0ADZANoAyQCUAJoA3ADdAJQA3ADdANwA1gDYAN4AygDJANAA2ADNANAA0QDRANAA2wDfAMMAygDGAMMAwgDMAMsA1wDgAM4A3ADNAM4A0ADQAOEA2ADhAOIA4wCaAJ8A5ADcAJoA4ACaAOQA4ADQAM8A4QDOAOIAzwDPAOIA4QDOAOUA4gDcAM4AzADgAOQAzgDkAOUAzgDMAM4AzQDYAOEA3gDEAOYA3wDnANcA6ADoANcAywCTAJQA3QDpANcA6gDqANcA5wDWANwAzADWANcA6QCmAJMA3QDnAKMAogCmAN0A6wDdANYA6wDsAOkA6gCiAKYA6wDnAKIA6wDrANYA6QCjAOcA7QDrAOkA7ADeAO4AygDnAO8A8ADsAPEA6wDqAPAA8QDrAO8A5wDqAPEA7ADwAOoA5wDxAO8A6wDUANEA2QDZANEA2gDNANEA1ADyANUA2wDyANoA0wDfAMoA7gDFAMMA3wDFAN8A5gDFAOYAxADFAOYA8wDaAPIA2wDbANUA0QDRANMA2gDtAOcA6ADGAMIA9AChAKMA7QDEAPUAwgDCAPUA9ADuAPYA3wDeAPcA7gDeAOEA9wDhAOMA9wDuAPcA+ADfAPYA+QDuAPgA9gD5APUAxADUAPoAywDLAPoA+wDtAPwAvgDtAL4AoQDoAMsA7QDLAPsA7QDtAPsA/ADIAP0A/gDZAP4A/wD/APoA1ADZAP8A1AD0AAABxgDGAAAB/QDGAP0AyADIAP4A2QDfAPkAxAABAQIBAwEEAQEBBQEGAQcBAgEEAQUBCAEJAQoBCwEMAQ0BCgEOAQ8BEAERARIBDQETARQBFQEWARQBEwEXARgBGQEYARYBGQEaARABGwEJARwBGAEJAQsBHAEdAR4BGwELARABGgEfASABIQEiASMBHgEkAR8BJQEDAQ0BDAEFAQoBCQEmASQBAwEFAQkBJwEKAQ0BEAEKARABCwENAQMBJAEoARsBKQEPAR0BGwEiASoBIwErARYBGAEsAS0BLgEUAS8BMAEFAQEBAwEFAQMBDAEFAQwBCgEmAR8BJAElAREBJAERAQ0BJAEPARsBEAESARABDQEOARABEgEpARsBHgEjASoBMQEjASkBHgEFAScBMgEJARgBJwEyAQgBBQEzATEBKgEmAQMBAgEYARwBKwErATQBFgEcARoBNQE1ARoBNgELARoBHAE0ATUBIwEjATEBNAE1ATYBKAE1ASgBIwE2ARsBKAE2ARoBGwEoASkBIwEsAS4BLwE0ATcBFgEcATQBKwE0ARwBNQEWATcBFAEtATgBLgEWARMBGQEvAS4BMAEUATABFQEBAQYBAgEZARMBOQE6ARkBOQEZAToBOwEuATwBPQE+AS4BPQE/ATABPgEVATABPwFAARUBPwETAUABQQETAUEBOQEBAQQBQgEBAUIBQwEXARkBOwEYARcBRAEyAUUBRgEnAUcBRQEIATIBRgFIAQEBQwEHAUgBSQEmAUoBIAECAQcBSgEfASYBIAFCAQgBSwEsAS8BTAEsAUwBTQE0ATMBTgFPATcBTgEUAVABUQE4AU0BPAEXATsBRAFKAQcBSQEIAUYBSwEHAQYBSAE4AS0BTQE3AU8BUAEUATcBUAE3ATQBTgE0ATEBMwEUAVEBUgEvARQBUgEvAVIBTAEtASwBTQEEAQgBQgEGAQEBSAEmAQIBSgEYAUQBRwEnARgBRwEyAScBRQETARUBQAEwAS4BPgEuATgBPAFTAVQBVQFUAVMBVgFUAVcBVQFYAVkBVwFVAVoBWwFcAVkBXQFeAV8BYAFgAV8BYQFhAWIBYwFkAWUBZgFeAWcBaAFpAWoBXgFrAVsBbAFaAVwBbQFaAW0BbgFsAVsBbwFwAXEBcgFzAXQBdQF2AVMBVQFVAVcBWgFXAVwBWgF3AVMBcAFTAXYBcAFXAVkBXAF4AXkBegF2AVUBWwFvAW4BeAF7AXwBdAF7AX0BfAF+AWMBZgFjAWIBZAFwAXYBfwF/AXYBawFbAW4BbwFbAVoBbgFrAXYBWwF4AW4BeQFuAW0BeQF8AXUBdAFxAXABfwFpAYABagFdAWkBXAGBAVYBdwFcAWkBggGDAX0BggGCAXkBbQFpAYMBggGCAW0BXAF7AXkBfQGEAXUBgwF6AXkBewGDAXwBfQGCAX0BeQF8AYMBdQFeAWABhQFeAYUBgwFpAV4BgwGDAYUBhAFqAWcBXgFjAWQBZgFgAWEBYwFeAWgBXwFWAVMBdwGGAVcBVAFYAVcBhgGHAYgBZwFqAYcBZwFlAYkBigFiAYsBZAFkAYsBiQFhAYwBYgGMAYsBYgFfAY0BjAFoAY0BXwFoAYgBjQFUAY4BjwFUAY8BhgGQAZEBXQFYAZABWQFdAZEBgAGSAY4BVAGPAVgBhgFmAZMBlAFmAZQBfgF+AZQBlQGVAZYBYwGWAZcBYAFgAZcBmAGZAZoBhAFgAZgBhQGFAZgBmwFlAYoBkwFqAYABhwF3AZwBnQF3AZ0BgQGBAZIBVgFlAZMBZgGEAZsBmQGEAYUBmwGEAZoBcwGEAXMBdQFjAZYBYAF+AZUBYwFwAXIBnAFWAZIBVAFwAZwBdwGBAZ0BkgFZAZABXQFdAYABaQFnAYgBaAFfAYwBYQFkAYkBZQGeAZ8BoAGeAaABoQGiAaMBpAGjAaUBngGlAZ8BngGjAZ4BpgGhAacBpgGhAaYBngGlAaMBqAGoAaMBogGgAakBoQGqAagBogGlAagBnwGrAaMBpgGjAasBrAGjAa0BpAGjAawBrQGnAa4BqwGnAasBpgGuAa8BqwGpAbABpwGhAakBpwGxAbIBswGxAbQBtQG2AbEBswGyAbcBuAG5AbcBsgG6AbQBsQG7AbwBugG6AbwBtAG4AbMBsgG6AbEBtgG9AbcBuQG+AbcBvQG3Ab4BuAGzAbgBtgG6AbYBuAGsAa8BsgGsAbIBsQGsAbUBrQGxAbUBrAGvAawBqwG5AbIBrwG/Aa4BsAGwAa4BpwG5Aa4BvwG5Aa8BrgG9AbkBvwHAAcEBwgHDAcABwgHDAcIBxAHBAcABxQHGAccByAHIAckBxgHGAcoBywHLAccBxgHKAcYBzAHKAcwBywHNAc4BzwHQAdEB0gHTAdAB0gHUAdUB0AHQAdUB0QHWAdcB2AHZAdoB0QHbAdwB3QHVAd4B2QHVAdkB0QHaAdkB3wHaAd8B4AHRAdoB0gHhAdIB2gHiAc8B4wHcAdkB5AHlAdcB1gHmAdcB5wHoAekB6gHrAecB7AHgAd8B7QHgAe0B7gHUAd4B1QHNAc8B4gHNAe8B0wHvAc0B8AHwAc0B4gHlAfEB8gHlAfIB8wH0AfEB5QHcAfUB2QHOAc0B4QHNAdIB4QHzAfIB6AHoAfIB6QHoAeUB8wH2AfcB5gHmAfcB3wHmAd8B2QH3Ae0B3wHXAegB5wHnAegB7AH4AdQB0AHWAdgB+QH6AfgB0AHxAfQB+wHxAfsB/AH7Af0B/gH7Af8B/QH/AQAC/QH/AfkBAAL8AfsB/gH/AfsB1gH5Af8B1gEBAgAC+QH9AQAC/gH+AQECAgIDAv4BAgL+AQACAQLoAeoB7AHeAeQB2QHXAeUB6AEEAvQBBQL7AQYC1gH0AQYC+wEGAvQBBAIHAgUC9AEHAvQB1gHWAfQB5QHWAQYCBwL2AeYB6wHZAfUB5gHkAQgC3QHcAeQB3QHXAQkC2AEJAgoC2AHmAecB6wH1AdcB5gHXAfUBCQIJAvUB2wH1AdwB2wEKAuQB3gEJAgsCCgLkAQsCCAIJAtsBCwLkAQoCCwLNAdMB0gH6AdAB4gHiAdABDALiAQwC8AHQAe8BDALQAdMB7wHiAQ0CDgL5AdgBDwL5AQ8CEALUARECEgLeAdQBEgLeARICEwL6AQ4CFAIVAs4BFgLhAdoBFwIYAuEBFwLOAeEBFgLhARgCFgLaAeABFwLUAfgBEQLiAeMBDQIBAvkBGQIZAvkBEAICAgECGQIKAt4BEwIKAhMCGgLYARoCDwLYAQoCGgL6ARQCEQL4AfoBEQLPAc4BFQLjAc8BFQIXAuAB7gH6AeIBDgIbAhwCHQIbAh4CHwIeAhsCIAIdAhwCIQIbAh0CIgIjAiQCJQImAicCKAIpAioCKAIrAioCKQIsAi0C8gEuAiICJwIuAicCJgInAi8CMAIfAh4CMQIcAjECMgIzAjQCNQIsAiMCNgIiAi8CJwI3AukB8gEwAjgCOQI6AjsCPAI9Ai4CPgI+Ai4CKgIcAhsCMQIbAj8CMQIzAvIB8QEsAvIBMwIoAjACQAIwAigCJwI2Ai0CLAI2AkACLQIwAjkCLQIwAjoCPAI4AjACPAI6AjACLwI6Ai8CQQItAkIC8gEtAjkCQgI7AjoCQwJBAkMCOgIzAvEB/AEiAj0CGwIuAiYCKgIqAiYCKAJEAisCKQI2AiMCJQI2AiUCKwI9AiICLgIgAhsCPQIkAiMCRQJGAiQCRQI0AgMCRwIDAkgCRwL8Af4BAwJHAkgCRgJGAkUCRwI0AjMC/AFFAjQCRwJIAgMCAgICAiQCRgICAkYCSAIDAjQC/AFJAkoCIwLyAUICNwJFAksCTAJNAkkCNQJKAksCIwI1AiMCMwIzAiMCLAJFAkwCTQI1AjQCRQI1AkkCIwIjAksCRQJFAk0CNQJOAk8CKQJQAigCQAIwAi0CQAI2AisCQAIrAkQCQAJAAkQCUAJEAk8CUQIpAk8CRAJEAlECUAIoAk4CKQJQAk4CKAIbAlICPwJSAlMCPwIxAj8CHwIfAlICGwJUAlUCMgIeAlQCMQIeAlYCVAIeAlcCVgI+AlgCPQIrAlkCWgIlAlsCWQJaAlwCKgIqAlwCWAIqAlgCPgIgAl0CVwIgAlcCHgIcAlUCXgIcAl4CIQJeAl8CIQJgAmECLwIhAl8CYgIhAmICYAJgAmICYQIvAmECQwIvAkMCQQJYAmMCPQIkAlsCJQJkAlsCJAICAhkCZAIyAlUCHAIrAloCKgIlAlkCKwI9AmMCXQI9Al0CIAIxAlQCMgICAmQCJAJgAh0CIQIiAh0CLwIvAh0CYAJlAmYCZwJmAmgCaQJqAmYCawJmAmkCawJmAmwCaAJlAmwCZgJtAmYCagJuAm0CagJvAnACcQJtAnICbwJtAm4CcgJzAnACbwJoAnQCaQJ1Am4CcwJuAmoCcwJ2AncCcAJwAncCcQJvAnUCcwJ4AnUCbwJyAngCbwJnAmYCbQJpAnkCegJrAmkCegJrAnoCewJlAmcCfAJ9AmoCewJwAn4CdgJzAn0CfgJnAm0CfwJnAn8CgAJvAnECgQJ/Am0CbwJvAoECfwKBAnECdwKCAmUCfAJsAmUCggJsAoICaAJ0AmgCgwJ0AoMCeQJpAnQCeQJyAoQChQJ1AoYChwJuAocCiAJuAnUChwJyAm4CiQJyAokChAJ1AngChgJuAogCiQJ4AnIChQJ8AmcCgAJzAn4CcAJzAmoCfQJqAmsCewKKAosCjAKKAo0CiwKOAo8CkAKOApACiwKQApECiwKNAo4CiwKMAosCkQKSAooCjAKTApQClQKVApYCkwKWApcCmAKYApkCjQKXApkCmgKXApYClQKNAooCmAKQApsCkQKNAo8CjgKZAo8CjQKVApQCnAKYApcCnQKeApkCnwKgApgCoQKdApcCmgKhApgCnQKfApkCoAKgApkCmAKaApkCngKQAqICowKSAqQCpQKSAqUCigKPAqYCpwKXApwCpgKPAqcCogKoAqkCmAKWAqkClAKKAqUCqAKKAqgCmAKWApQCkwKQAqMCmwKbAqMCkQKjAqoCkQKSApECpAKhAqsCrAKfAq0CngKeAq4CmgKaAq4CnQKhAqwCoAKgAq0CnwKdAqsCoQKMApECkgKYAqkClgKXAqYCmQKPAqICkAKZAqYCjwKVApwClwKvArACsQKyArMCtAK1ArACswK2ArUCswK3ArQCswK3ArMCsAKwArUCsQK4ArkCugKvArcCsAKyArsCswK7ArYCswK8Ar0CvgK9ArwCugK6ArwCuAKxArUCvwK/ArUCwAK/AsACwQLCArwCvgLBAsICvgLDAsACtgK2AsACtQLEAsACwwK8AsICuALCAsUCuALAAsQCwgLBAsACwgLEAsUCwgK0AsYCsgKvAscCyALHArECyQKyAsYCygKyAsoCywK7ArICywK7AssCzAK2AswCzQLOArYCzQLDArYCzgKxAr8CyQLBAr0CzwLBAr4CvQK5AsUC0ALEAtACxQLEAtEC0gLEAtIC0ALEAsMC0QK3Aq8CyALGArQCygK0ArcCygLDAs4C0QK4AsUCuQK/AsECzwK/As8CyQK2ArsCzAKvArECxwLTAtQC1QLWAtMC1QLXAtUC2ALUAtgC1QLUAtkC2ALaAtsC3ALdAtwC3gLcAt8C2gLdAuAC3ALgAt8C3ALhAtYC1QLhAtUC1wLXAtgC4gLjAt0C5ALdAt4C5ALlAtgC2QLlAuIC2ALmAuEC1wLXAuIC5ALiAuMC5ALlAuMC4gLeAtwC5wLXAuQC3gLnAtcC3gLoAtkC1ALpAuoC5QLWAusC7ALhAu0C6wLmAu4C4QLuAu0C4QLlAuoC4wLqAu8C4wLXAu4C5gLvAvAC3QLnAtsC8QLXAvIC8wLxAvIC5wLzAu4C1wLsAvQC0wLZAvUC6QLUAvYC9QLUAvUC6ALTAvQC9gLTAvYC1ALoAvUC2QLnAvIC1wLnAtwC2wLdAvAC3wLdAt8C4ALjAu8C3QLhAusC1gLWAuwC0wLZAukC5QL3AvgC+QL6AvsC/AL8AvsC/QL7Av4C/QL9Av8C+QL9AvkCAAMBAwIDAwMDAwQDBQMDAwUDBgMHAwgDCQP3AggDBwP7AgoDCwP7AgsD/gL+AgsDDAMLAw0DDAMMAw0D9wICAwEDDgMOAwEDDwMQAxEDEgMQAxIDEwMEAwMDFAP9Av4C/wL+AgwD/wIMA/cC/wIVAw8DAQMVAwEDFgMUAwMDAgMUAwIDFwMCAxgDFwMZA/sC+gIYAxkDGgMVAxEDEAMOAw8DCgMOAwoD+wIZAw4D+wIYAwIDGQMCAw4DGQP9AgADGwP3AgcD+AIPAwsDCgMPAxUDCwMLAxUDEAMSAwkDCAMSAwgDEwMLAxMDDQMLAxADEwMNAxMDCAMNAwgD9wIWAwEDHAP8Av0CGwMBAwMDHQP/AvcC+QIeAwcDCQP4AgcDHwMgAyEDBQMFAyEDIgMjAx0DBgMGAx0DAwMdAyMDJAP8AhsDJQMmAyMDBgMFAyYDBgMBAx0DHAMcAx0DJAMnAxwDJAMWAxEDFQMFAyIDJgP8AiUDKAMEAyADBQMpA/wCKAMXAxgDGgMpA/oC/AIaAxkD+gL6AikDKgP6AioDKwP6AisDLAMaA/oCLAMaAywDLQMXAxoDLgMpAy8DMAMUAxcDLgMUAy4DMQMUAzIDMwMaAy0DLgMyAxQDMQMpAzADKgMHAx4DHwMfAx4DNAMRAzUDNgMWAzcDNQMeAwkDOAMeAzgDNAMWAzUDEQMJAxIDOAM4AxIDNgMWAycDNwMSAxEDNgMWAxwDJwM5AzoDOwMpAygDLwM8Az0DPgM+Az0DPwNAA0EDQgNAA0MDQQM8A0ADPQM9A0ADQgNEAzoDOQNFA0QDOQNGAz4DRwNIA0kDSgNLA0wDTQNMA04DTQNNA04DTwNDA1ADQQNBA1ADRQM/A1EDUgM9A0IDPwM/A0IDUQNCA0sDUQNCAzkDSwNBAzkDQgM+A1MDRwNHA1MDSANHA0gDSgNUA1UDVgNPA04DVwNYA0YDWQNYA1oDRgM5A0wDSwNBA0UDOQNYAxQDWwNcA0gDUwNZA0YDSgNGA0cDSgNdA0YDWgNeA18DPAMvA0ADPANGA10DPANdA14DPAM+Az8DUwNTAz8DUgNGAzwDPgNgA0QDRQMoA2EDYgNjA2IDYQNcA0kDSANKA0kDWQNjA2ADQwNDA2ADUAM5AzsDTANTA1IDZANkA2UDXANkA1QDZQNSA1QDZANWA1UDTwNmA1cDTgNcA1MDZANRA0sDVQNRA1UDVANSA1EDVANLA00DVQNNA08DVQNYAyADBANYAwQDFANQA2ADRQM7A2cDTANnA04DTANoAyEDaQMhA0kDaQNJA2oDaQMhA1gDWQNAA2IDQwMiAyEDaAMhA1kDSQNJA2sDagNsA0kDXANsA2sDSQNhAygDJQNUA1YDZQNWA08DVwNaA1gDWwNYAyEDIANiA2MDQwMvAygDQANfAy8DPAMoA2IDQANbA20DbgMvA28DcANfA3EDbwNfA28DLwNeA3IDcQNeA3EDXwNdA3MDcgMvA3ADMANaA24DcwNaA3MDXQMUAzMDbQMUA20DWwNbA24DWgNdA3IDXgNOA2cDZgNmA2cDdANXA3QDdQNXA2YDdANWA3UDdgNWA3YDdwNcA3gDawNcA2sDbANlA3gDXANlA3cDeANlA1YDdwNXA3UDVgN5A3oDewN8A30DfgN+A38DfAN8A4ADfQOBA4IDgwOBA4MDhAOFA4YDhwOIA4cDhgOJA4oDiwOJA4sDjAONA44DjwOQA44DjQORA5IDkwORA5MDlAOVA5YDlwOVA5gDlgOZA5oDmwOcA5sDmgObA50DmQOeA58DoAOgA6EDngOiA6MDpAOlA6MDogOmA6cDqAOmA6kDpwOqA6sDrAOqA6wDrQOuA68DsAOxA7IDrwOuA7ADrQOqA7MDqwO0A7UDsgO0A7YDtQO3A7MDuAOyA7EDuQOxA68DrgOuA60DugO7A7YDtAO8A7MDtwO4A70DtwO0A7IDuQO8A6sDswO4A74DvQO6A60DrAO/A8ADwQPCA8ADwwPEA8UDxgPHA8gDyQPKA78DyQPCA8UDxAPHA8sDzAO/A8EDyQPDA8UDwgPNA84DzwPGA88DxAPQA8wDywPMA9EDxwPGA80DzwPDA8ADvwPIA8oDyQPRA8gDxwPPA84D0gOyA7UDrwO4A7MDvgOrA7wDrAPJA8EDxwMAANH+lgUmArf+rwWk/9P+lQUkAlMCwAUEAvMA0AUOApX/sAUVApX/vwUXApgEygWpAJgEsAXxAZcErgXvAZcEygVVANH+lgXa/dP+lQXc/ZgEwgWx/pcErgUR/pX/sAXr/Vv/uAXm/csCygUA/pgEsAUP/jYAygXu/csCyAX+AZAAywUOAlz/tgUYAvMAzQX0/csCyAUC/pb/vQXr/b/+qAUTAY4D4QSGAs8DlwUlAtQBrAUwAvIDIwTRAhYEJQVcAqUBFQTZAr0B5ARz/dQBrAXQ/RYEJQWk/c8DlwXb/aUBFQQn/fIDIwQv/eEGKARr/yMGxQT2ANAGKARSAQ4FjAXN//0EjQU/AY4FNwXGAN8F1wTvAUsFTgWzAdUEjAXjAWAGNARfAoEF4QRXAqwEiwUcAqMGKAQNAksFZQU7/+8F7gQL/60GKAQQ/isGigTg/dAGKASu/kUFTgU3/qkFvgSg/SUFTgXz/awEiwXk/c0EjAUO/oUGKgS+/fkEjAWg/iUGVQSS/SoGwQQAAEoGlARxAdQF1AQCArMFAQVc/ukFswTW/aj/nAU8AisB4wSOAlgBqwUzAvwAEgTZAvj+cgVOArz9rgSTApL9AgTNAvj+cgWy/VgBqwXN/R8BsQRf/fwAEgQn/bz9rgRt/ZL9AgQz/Y79AgTMArf9qgSTAuX8/QPFArf9qgRt/Y79AgQ0/eX8/QM7/Xj8XwRYAbP74wP3AO/74QPvAR392gQ1AKf75AOG/77+pwUTAfL9SQUI/zL+bAXCAG39AAUEAUP+ZgWBAS3+OAVIAlH9pgR6AtT+lAUhAlr84wO5AoX8XgRv/u/74QMR/tz8sgST/7z+qQUa/9T+lAXf/bz9IwWe/jz91wSN/h39fwR5/Vr84wNH/Zv8hgQ4AKb9JQUzAD391QRzATT91gTB/hv9qgQc/mr9/gQw/8b9HwVt/uEBzAWVANABzAWMANABzAWQANQBzAWFANEBzAWTANYBzAWXAN8BzAWFAOQBzAWQAOMBzAWKAN4BzAWEAN4BzAWXANgBzAWYAOQBzAWOANABzAWKANIBzAWGAM8BzAWOANwBzAVo/9IBzAVr/88BzAVy/9YBzAV8/+EBzAV6/+MBzAV2/94BzAV8/9YBzAVp/+QBzAVy/+MBzAVv/+EBzAVr/9gBzAVo/+IBzAV4/9oBzAV9/9IBzAV6/9ABzAV0/9ABzAVw/98BzAWWANwBzAWYANoBzAWYAOMBzAWRAOIBzAWTAOEBzAWGAOIBzAWIAOQBzAWMANoBzAWDANwBzAWDANYBzAWEANgBzAWDANEBzAWIANABzAWRANQBzAWWANIBzAWVAN4BzAVp/98BzAVq/+QBzAVw/+IBzAVt/+QBzAV0/9wBzAV9/98BzAV7/9QBzAV7/9gBzAV9/9ABzAV2/9EBzAV4/9EBzAVt/9ABzAVv/9oBzAVo/9QBzAVq/wAAAQACAAMABAAFAAYAAAACAAUABgACAAcACAAJAAcACQAKAAgAAwAJAAsADAABAA0ACgAOAAcACgANAA8ADAAQABEAEgAPAAQABgAFAAQAAwAIAA8AEAATAA8AEwARABAADAALABIADQAOAAkAAwAUABQABQAVABYABQACABUABQAWAAMABQAUABcADgAYABcAGQAPABkADAAPAAEADAAaAAEAGgACAA8AEgAXABIADgAXABsAHAAdABsAHgAfABwAGwAfAB0AIAAeAB0AHgAbACEAIgAjACIAJAAjACUAIQAmACEAIwAmAB0AHwAeAB8AHQAcAB0AHgAgACIAJgAjACQAIgAjACEAJQAmACEAJgAiACcAKAApACoAKwAsACkAKAAtAC4AKwAvACgALgAtADAALQAxAC0AMgAxAC4ALwAyAC0ALgAyADMALQAwACkALQAzACgALAAuACwAKwAuACoALAA0ACwANQA0ACwAKAA1ADUANgA3ACcAOAA2ACcANgA1ADUANwA5ADcAOgA7ADsAOgA8ADsAPAA9ADkAOwA9ADcAOwA5AD4ANwA2ACgAJwA1ADUAOQA0ADkAPQA0ADQAPQA/ACoANAA/AEAAOgA+ADoANwA+AEEAJwApACoAQQArAEIAQwArAEIAMwBDACsAQwAvADEAMgBDAEMAMgAvADMAMQBDAEEAQgArACkAQgBBADMAQgApADEAMwAwAEEAOAAnADgARABFADgARQA2AD8APQBEAEQAPQBFAEUAPQA6ADoAPQA8AD4ANgBFAEUAOgA+AEEAKgBEACoAPwBEAEEARAA4ADoAQAA+AEYARwBIAEkARwBKAEoARwBGAEsASQBKAEkASwBMAE0ATgBPAFAAUQBPAFEATQBPAFAAUgBRAEoARgBHAEcARgBIAEkASwBHAEkATABLAEcASwBKAE0ATwBOAFIAUABNAFAATwBNAFIATQBRAFMAVABVAFYAVwBYAFQAUwBVAFgAVwBWAFkAWgBbAFwAXQBaAFwAWgBZAF4AXwBgAF8AXABgAFwAWQBhAGAAXABhAF4AYABiAGAAYQBiAGIAYQBjAGEAWQBkAGEAZABjAF4AYgBlAGUAYgBjAFkAWwBkAFsAZgBkAF0AZwBoAFwAaQBdAF4AagBfAF8AaQBcAF8AawBsAF8AbABpAG0AZwBdAGkAbQBdAGkAbABtAGwAawBuAGwAbgBtAGoAawBfAG4AbwBoAG0AbgBnAGcAbgBoAHAAWgBdAGoAXgBxAHEAXgByAHEAWgBwAHEAcgBaAF4AYwByAF4AZQBjAFoAcgBbAGMAZAByAFsAZABmAHIAZABbAHMAXQBoAHMAaAB0AHAAXQBzAHEAdQBqAHUAcABzAHEAcAB1AGoAdgBrAGoAdQB2AHUAcwB2AHYAdABuAHYAbgBrAHYAcwB0AGgAbwBuAHQAaABuAHcAeAB5AHcAegB4AHcAewB8AHcAfQB6AHcAfgB/AHcAeQB7AHcAfwB9AIAAdwCBAIAAgQCCAIAAgwB3AIAAhACFAIAAhgCEAIAAewCGAIAAggB7AIcAiACJAIcAiQCKAIcAiwCMAIcAigCNAIcAjQCLAIcAjgCIAIcAjwCQAIcAjACPAJEAkgCHAJEAkwCUAJEAlQCWAJEAlACVAJEAlgCXAJEAlwCIAJEAiACSAHcAmACBAJkAmgCBAIMAfgCbAJsAdwCDAJwAdwCbAJ0AngCAAH8AnwCeAJ8AgwCeAJ4AgwCAAKAAoQCAAH0AnQCAAIUAegCAAKIAowCgAKIAoAB6AHoAoACAAIYAeACEAKQAhQCEAKUAeQCGAKUAhgB7AJoAggCBAHwApgCCAIIApgB7AKYApwB7AHcAgQCYAHcAfACBAHwAmgCBAIEAmgCZAH4AnACbAH4AdwCcAH0AfwCeAH0AngCdAH8AfgCfAH4AgwCfAHoAoQCgAHoAfQChAKEAfQCAAHoAowCiAHoAoACjAHgAegCkAHgApACEAKQAegCFAHsAeQClAHkAeACGAJoAfACCAHwAewCnAHwApwCmAJEAhwCoAJEAqACpAJEAqgCPAKoAkQCrAKoAqwCQAJMArACMAJMAkQCPAJMAjwCsAJQAjQCtAJQArgCNAJQAkwCuAK4AkwCLAJUAlACvAK8AlACwAK8AsACKAJcAlgCJALEAlgCyAJYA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IAAeACEAHwAeACIAIAAjACQAIwAlACQAIwAmACUAJwAoACMAKQAqACsAKQAsAC0AKQAtACoAIQAeAB0AIwAuACEAIwAgAC4ALgAgACEAJwAvACgAKQAvACcAKQArAC8AMAAdACkAMAApACcALAApAB0AMQAwACcAHQAwADIAMgAwADEAIwAhADEAJwAjADEAHQAyADEAHQAxACEAKwAzAC8ANAAgACQAJQA0ACQANQA2ADcANQA3ADgANwA5ADoANgA7ADcAPAA9AD4APQA6AD8AQABBAEIAQwA8AEIARABDAEIARQBGAEcARQBBAEAASABJAEoASgBHAEsATABIAE0ATQBIAEoATgBMAE8ATgBQADsAOQA7AFEAUgBTAFQAUQBUAFMAUgBVAE8AUgBPAFMANQA7ADYAVgBXAEQARABXAFgARABYAFkAVwBJADgAWABXAFkAWgBJAFcAWgBXAFsAWwBXAFYAWwBWAEQARABZAEMAVwA4AFkAQwBZADgASQA1ADgAXABbAEQAXQBcAEQAXQBEAF4AXABdAF4AXgBEAEIAXgBCAEEASQBBAEUATgBJAEgATgBIAEwAXwBgAFsAXwBhAGAAXgBiAGEAYgBeAEkAYgBJAGEAXgBhAFwAXABhAF8AXABfAFsAWwBJAFoAWwBgAEkAYABhAEkAQQBJAF4AOwBJAE4ANQBJADsATgBVAFAATgBPAFUAUABVAFIAVABQAFIAOwBQAFQAOwBUAFEASgBjAE0ASQBFAEcASgBJAEcAOAA6AD0AQwA4AD0APABDAGQAZABDAD0APABkAD0ANwA7ADkAOAA3ADoAZQBmAGcAZgBlAGgAZgBpAGoAaQBnAGoAawBsAG0AbgBrAG0AbwBwAHEAawBuAHAAcABuAHEAcgBvAHEAcwBwAHIAcABvAHIAdABzAHUAdgB0AHUAdgB3AHgAdgB4AHkAdgB1AHcAegB0AHYAewB6AHwAewB8AGkAewBpAH0AfQB6AHsAbABpAGYAfQBpAGwAfQBsAGsAfgBrAHMAcwBrAHAAfwBrAH4AgAB+AHMAgABzAHQAfwB+AIAAfQCAAHQAdAB6AH0AawB/AH0AfwCAAH0AaQB8AIEAfAB6AIEAZgCCAG0AbQBsAGYAaQCBAGcAagBnAGYAgwCEAIUAhACGAIUAhwCIAIkAigCLAIgAjACNAI4AjgCNAIgAjwCLAJAAkQCPAJIAkgCPAJAAkQCTAJQAlACMAI8AiwCMAIgAhwCKAIgAiwCKAIcAlQCRAJYAkQCVAJcAkQCYAJYAmACVAJYAmACZAJoAmACaAJsAmQCcAJoAmgCcAJsAmwCcAJ0AmACcAJkAngCfAJ0AmwCVAJgAngCcAKAAoAChAJ4AoQCiAJ4AoACcAJgAowCkAKUAowClAKIAoACjAKEAowCiAKEAoACkAKYAoACmAKMApACjAKYApwCoAKkAhgCpAKgAhgCqAKsAqwCsAKkAqQCsAK0AqQCtAKQArACrAK0AoACpAKQApwCpAKAArgCoAKcArwCJAK4AiACuAIkArgCGAKgAsACxALIAsACJALEAsACQAIkAswCQALAAtACQALMAtAC1AJAAtQCSAJAAkACLAIcAiQCQAIcAsQCJALIAmACRALQAkQCSALQAtACSALUAswCYALQAoACYALYAtwCyALMAswCyALYAuACwALIAtgCyALkAswC2AJgAsAC4ALMAuACyALcAuAC3ALMAtgC5AKcApwCgALYAiQCnALoAiQC6ALIAugCnALIArwCuAKcArwCnAIkApwC5ALIAhgCrAKkApQCkAKIAnACeAJ0AjwCMAIsAjwCRAJQAiACDAK4AjACOAIgAhgCDAIUArgCDAIYAHwBlAGcAHAAfAGcAHABnAIEAHQAcAIEAHgAgAGYAHgBmAGgAIgAeAGgAHwAiAGgAHwBoAGUAJQBuAG0ANAAlAG0AIAA0AG0AIABtAIIAIACCAGYAIwByAHEAJgAjAHEAJgBxAG4AJQAmAG4AMwB1AHMALwAzAHMAKAAvAHMAKABzAHIAIwAoAHIAKwAqAHcAKwB3AHUAMwArAHUALQB2AHkALQB5AHgAKgAtAHgAKgB4AHcAHQCBAHoALAAdAHoALQAsAHoALQB6AHYAPwA6AIQAPwCEAIMAOgCGAIQAOgA5AKoAOgCqAIYAPACNAIwAPAA+AI0APgCIAI0APgA9AIgAPQA/AIMAPQCDAIgAQACTAJEAQABCAJQAQACUAJMAQgCMAJQAQgA8AIwARwBGAJcARwCXAJUARgBFAJcARQBAAJEARQCRAJcASgCdAJ8ASgCbAJ0ASgBLAJsASwBHAJsARwCVAJsATQCeAKIATQBjAJ4AYwBKAJ8AYwCfAJ4ATwCkAK0ATwBMAKQATACiAKQATABNAKIAOQBRAKsAOQCrAKoAUQBTAKsAUwCtAKsAUwBPAK0AuwC8AL0AvQC8AL4AvAC/AL4AwADBAMIAvADDAMAAwQDEAMIAxADBAMUAxgDHAMEAwwC7AMgAwwDIAMkAyAC7AMoAuwDDALwAwADDAMEAwQDDAMYAxgDDAMkAywDBAMcAywDFAMEAzADNAM4AzwDQANEAzwDSANAA0wDSAM8A1ADVANYA0QDQANQA1gDXANgA1gDVANcA2ADZANoA2ADaANYA0QDMAM4AzgDPANEA0QDUANYA0QDWANoA2gDbANEA0QDbAMwA1QDcANcAygDOAM0AxwDaANkAxwDZAMsAyADMAMkA2wDaAMYA1QDUAMAA2QDYAMsAuwDPAM4AygDNAMgAxgDaAMcAvADQAL8AvwDQANIAxADcAMIAxADXANwAvgDTAM8AvgDPAL0AywDYAMUAuwDOAMoAyQDMANsAwADUALwAvADUANAA0gDTAL8AvwDTAL4AyADNAMwAxQDYANcAxQDXAMQAyQDbAMYAvQDPALsAwgDcANUAwgDVAMAA3QDeAN8A3QDgAOEA4ADiAOEA3QDjAOQA5QDmAOQA3gDkAOcA3gDoAN8A3QDpAOMA3QDhAOkA3gDdAOQA3gDnAOgA3QDfAOAA5ADmAOcA6gDjAOkA6wDsAO0A7ADuAO8A7gDwAPEA8ADyAPEA8gDzAPQA8wD1APQA9AD1APYA8ADrAPcA8ADsAOsA8ADuAOwA8ADzAPIA+AD5APMA8wD5APUA+ADwAPcA+ADzAPAA7wD6APsA7wDuAPoA9QD8APYA4wDuAPEA5gDlAPYA6gDvAPsA5ADxAPIA5wD8APUA4QDtAOwA4gDgAOsA9gDlAPQA6gDpAO8A5wDmAPYA5wD2APwA4wDqAPoA4wD6AO4A5QDkAPQA4AD3AOsA3wD4APcA5ADjAPEA6ADnAPUA6AD1APkA4QDiAO0A4gDrAO0A6gD7APoA4ADfAPcA3wDoAPgA+ADoAPkA6QDsAO8A6QDhAOwA9ADkAPIA/QD+AP8AAAH/AAEBAgH/AP4AAQH/AAIBAwEEAQUBBQEGAQcBAwEFAQcBAwEIAQkBCAEKAQkBCQEEAQMBBQEJAQsBBAEJAQUBDAENAQUBCwEMAQUBDgEPAQ0BDAEPAQ4BDAEOAQ0BBQENAQYBBgENAQcBBwENAQMBDQEPAQMBEAERARIBEQETARIBEwEUARIBFQEWARIBFQEXARYBFwEYARYBFQEYARcBFAECARIBEgEWARkBEAEUARoBEwEaARQBEAEaARMBEQEQARMBEgECARUBGAEbARYBHAEdAR4BHQEfAR4BHQEgAR8BIQEfASABIgEjASABHQEiASABGQH/AAABGQEWAf8AEAEAAQEBFAEQAQEBEgEZAQABEAESAQABFQECAf4AGAEVAf4AGAH+AP0AGwEYAf0AAgEUAQEBGwH9AP8AFgEbAf8AHwEhAQMBIwEiAQoBIAEjAQgBIwEKAQgBIQEgAQMBIAEIAQMBIgEdAQkBIgEJAQoBHAEeAQsBHgEMAQsBHgEPAQwBHgEfAQ8BHQEcAQkBHAELAQkBHwEDAQ8BJAElASYBJwEoASkBKgEmASsBKQEsAS0BKgErAS4BLQEsAS8BKgEuATABKgEwATEBMAEyATEBMwEvATQBNAElATUBNAE2ASUBJwExATIBNwE4ATkBOgE7ATwBOwE9ATwBPgE/AUABPgFBAT8BPQFCAUMBQQFEAT8BPwFEAUUBRAFGAUUBMQEnATIBJwEoATIBKQEtASgBKgEwAS4BMQEyATABKAEtASwBLQEvASwBKwEmAUcBPQFIAUIBPQFDAUgBQgFIATkBNwE5AUkBOQE4AUkBSQE4AT4BSQE+AUABSQFAAUEBRAE/AUUBOwE8AT0BPQE8AUMBKQEoAScBMwE0AS8BRwE0ATMBJAFHATUBJAErAUcBKgErASQBKgEuASsBMQEwASoBRwElATQBJQE2ATQBNwFCATkBPwFEAUEBRgFEAUUBOgFEAUYBOwFEAToBQAE/AUEBPAE7AToBNAE1ATMBNQFHATMBJAE1ASUBJgEqASQBMgEoAScBKAEsASkBRwEmASUBNwFIAUIBSQE4ATcBPgE4AUkBQQE+AUkBOwFGAUQBOwE6AUYBSAFDAUIBNwE5AUgBPQFDATwBSgFLAUwBTQFOAU8BUAFRAVIBUwFUAVUBVgFPAVcBWAFZAVoBWwFcAV0BXgFcAVsBXwFgAWEBYgFjAWQBZQFmAWcBUgFRAVABXgFcAWgBXgFoAWkBagFrAU4BbAFtAW4BUQFvAVABZwFmAXABbAFxAW0BcgFLAXMBYgF0AXUBYwF0AWIBdgF3AXgBeQFnAXoBUwFVAVQBVAF3AXYBewF8AX0BfgF8AXsBTwFrAWoBfwGAAYEBggGAAX8BgwGEAYUBWQGEAYMBewF8AX4BhgGHAYgBiQGHAYYBWAGEAVkBhQGEAVgBiAGHAYoBiwF3AVQBTgGMAU8BfwGBAYIBgQGAAYIBYgF0AWMBjQF0AWIBUAGOAVEBjgFvAVEBaQFoAV4BXgFoAVwBbQFxAV8BXwFxAWwBcgFKAUwBZwFmAWUBcAFmAWcBWAFaAYMBfQF8AXsBjwGQAZEBkgGTAZQBlQGTAZIBlgGXAZgBmQGaAZsBnAGdAZ4BnwGgAaEBmQGiAZoBowGkAaUBjwGRAaYBnwGnAaABqAGpAaoBqwGsAa0BpQGuAaQBngGdAa8BsAGkAaMBpQGkAbABrQGsAbEBlAGyAZMBswGyAZQBoAG0AacBtQG2AbcBtAG4AacBuQG6AZ0BuwG8AakBvQG8AbsBvgG/AZcBwAG/Ab4BkQGQAaYBmQGaAaIBwQHCAcMBxAHCAcEBtwG2AcUBkQHGAZABxwHGAZEBrQGxAcgBngG5AZ0BvgGXAZYByQHKAcsBmwHMAZoBzQHMAZsBrgHOAaQBoQGnAZ8BywHPAdABngG6AbkBnQG6AZ4BpQHOAa4BpAHOAaUBkQHGAccBkAHGAZEBlAHRAbMBkwHRAZQBmgHNAZsBmgHMAc0BwQHCAcQBwwHCAcEBtwHSAbUBxQHSAbcBlwG/AdMB1AHFAdUBtwHFAdQBoAG4AbQBpwG4AaABqQG9AaoBqQHWAb0BrQGsAdcBsQGsAa0BmAG+AZYBsgGzAdEBuwGoAaoBSgFyAXMBYgF1AY0B2AF+AdkB0wHAAb4BvgGYAdMB2gHQAckBygHPAcsBtgHSAcUBqAG7AdsBigGHAYkBawGMAU4BdQF0AY0BSwFKAXMBfgHYAXsBiAHcAYYBXwFsAWABcgFMAd0BWQHeAVoBggHfAX8BggHgAd8BYgFkAeEBTAHiAd0BZQF5AWcB3QHiAXIB4QFjAWIB3wGCAX8B3AGKAeMB5AGKAdwB3gFZAYMB5QFRAVIB2QF+AXsB4AGCAd8BeQFlAWcBVgFXAWoBVwFPAWoBYQFgAWwB4wGJAYYB4wGGAdwBeAF3AYsBigGJAeMBiAHkAdwBVAFTAXYBiwFUAXYBTwFWAU0BUQHlAVIBZwF5AXoBWwFdAV4B2AHZAXsB4gFLAXIBYQFsAW4BUwFUAXYB3gGDAVoBbwGOAVABXAFeAV0B4QFkAWMBawFPAYwB5AGIAYoBgwGFAVgBbgFtAV8BYQFuAV8BiwF2AXgBTQFqAU4BVgFqAU0B4gFMAUsB1gG8Ab0B5gHLAdAB5wHDAcEB1QHFAbcBmAGXAdMByAGxAa0B2gHmAdABrwGcAZ4BsAGjAaUB5wHBAegB1AHVAbcB2wGpAagB6QHIAa0BwwHnAcEBmgGZAZsBrQHIAekBlAGVAZIBkwGVAZQBkwGyAdEBqgG9AbsB1wGsAasB0gG2AbUByQHQAc8BwAHTAb8ByQHLAdoBkAGPAaYBnQGcAa8BywHmAdoBqQHbAbsBpwGhAaAByQHPAcoBwQHnAegBvAHWAakB1wGrAa0B6gHrAewB7QHuAe8B7AHwAesB6wHxAewB7AHxAeoB8gHzAfQB9AHzAfUB9gH0AfUB6gHxAfcB9gH1AfgB9wHxAfkB9wH5AfoB+AH7AfAB8AH7AfwB+QHzAf0B8AH8AesB/QHzAfIB/gH/Ae0BAAIBAgICAAICAgMCBAIAAgMCAQIFAgYC7gEAAgQC7gEEAgcC7QHvAQcC7wHuAQcCCAIFAgEC/wHvAe0B8gHzAfkB8gH1AfMB9gH4AfUB8AH7AfgB8AH8AfsB6wH8AfAB7AHrAfAB6gHxAesB9wH5AfEB9AH1AfIB9gH1AfQB9wHxAeoB+gH5AfcBBQIIAgkCCQIIAgECAQIAAgMCBwLuAe0BAgIBAgMCAwIAAgQCBAIAAgcC7QHvAf4B/gHvAf8BBgIFAgkC/QHyAfkBAALuAQcCCQIBAgYCv/gdAf8Bwfg+Ae0BxPgdAegByPg+ARUCx/gdASgCyfg+AU4Cwvg+AScC0/gdATkCu/g+Af8BuPgdAdkBtPg+AdgBx/gdAdj9v/gdAQH+x/g+AfH9wvg+Adj9zvgdAbL9yfg+AbL9u/g+AQH+uPgdASf+tPg+ASj+wPg+ARj+xPgdARX+0AYiA1QC2QYTA1sC2QYTA0UC2QYTAy8CzwYrAzcC2QZUA0UC2QYTAwIC2AZUAxUC2QYTAxgC2QZUAy8C2QZUA1sC2QZUAwICzgYzA8b92QYTA7v92QYTA6X92QZUA+j92QZUA9H92QYTA/792QYTA+j92QZUA/791QYRA8n92QZUA7v92QZUA6X9PAcvA0IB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AwfPAtL9/AbeAtL9AwfcAgT+AwczAyb+AwfcAgT+/AbcAp/9/AaKA5/9AwdmA3r94wZvA/T94wZ4A9L94wZvAwwC/AZmA3r94wZ4Ay4C5AYzA+kB6QZWA2oC4wZvA1EC4wZzA0kC4wZ4Ay8C5AZWA/MB4wZVA5b96gYzA4394wZWA5b9AAABAAIAAwAEAAUABgAHAAgACQAKAAsADAANAA4AAwAFAA8AEAAJAAsAEQASABMAFAAVABYADAAXAA0AGAAZABoAGwAcAB0AHgAZABgAHwAgACEAHwAhACIAIwACAAEAJAAQACUAJgAnACgAJgAoACkAKgADAAQAKwAUACwALQArACwALQAsAC4AAAACACMABwAIAC8AMAAMABcAMAAXADEAMgAvADMANAADACoAMgAHAC8ANQA2ADcAJQAQAAkAAgA4ADkAOgA2ADUAOwAcABsAJwA8AD0APgA/AEAANQBBADoAFQAuACwALQAVACsAOwAbAB0AOwAdABwAQgAvAAcAJAAlAAkAJAAJABAAPgBAABEAPgARAD8AMAAxABcAMAAXAAwANAAqAAQANAAEAAMAAAAjAAEAJgApACgAJgAoACcAIgAhACAAHwAiACAAGAAaABkAHgAYABkAFQAsABYANQA3AEEAQwBEAEUARgBHAEgASQBKAEsASQBLAEwATQBOAE8AUABRAFIAUwBUAFUARABWAFcAWABOAE0AVQBUAFkAUABSAFoAUABaAFEARQBEAFsAXABdAF4AXwBgAGEAXwBhAGIAYwBkAFIAZQBmAGcARgBIAGgAaABpAGoAawBsAG0AbgBvAHAAcQBVAFMAbgByAG8AcwB0AE0AcwBNAFgAdQBcAF4AdgB3AHgARgBoAEcAeQB6AFwAYQB7AHwARwBoAGoAfQBMAEkAYgBhAHwAZQBnAH4AcQB/AFUAWABPAE4AgABrAIEAgACCAGsAQwBFAFsAZQB+AGcAZQBnAGYAcQBTAFUAcQBVAH8AQwCDAEQAeQB1AFwAeQBcAHoAhABSAGQAhABQAFIAgACBAGsAgABrAIIAQwBbAIMASABHAGgAfQBJAEwAfQBMAIUAcwBNAHQASQBMAEoAcwBYAE0AcgBwAG8AbgBwAHIAhgB2AHcAhgB3AIcAZwCIAIkAXwBiAGEAXwBhAGAAgwBbAFYANgBBADcAigA2ADoACwAKAAkAdwCLAIcAOgBBAIwAKwAVABQAHAAdAI0ABwAvAAgAPwARABMAIAAhAI4AIACOAI8AOgCMAIoAAQA5ADgAJwAoAD0AJwA9ADwAGQAaAJAAkQCQABkAjwCOACEAFAAWACwAjwAhACAADAANABcAPwARAEAADwAFAAMAigCMADYAkAAaABkAjQCSAB0AOQABAAIANgCMAEEAMgAzAEIAFQAtAC4ALwBCADMAAgABADgAGQCQAJEAjQAdAJIABQAEAAMAEwASABEAEwARAD8APQAoACcAjQAdABwACwAJABAABgAIAAcADgANAAwAMgBCAAcAiABnAH4AVgBEAIMAXgBcAHUAbQBrAIEAagBoAEcAkwCUAG8AkwBvAHAAewBhAGIAXgBdAFwAUQBaAFIAbQBsAGsAagBpAGgAeACVAHcAeAB3AHYAfAB7AGIAeAB3AJUAhgCLAHcAWABNAE8AUwBVAFkAUwBZAFQAfgBnAIgAVgBbAFcAcABvAJMAYwBSAFAAkwBvAJQAhABkAGMAfQCFAEwAhgCHAIsASgBMAEsAZwCJAIgAdgCGAHcAgQBrAG0AeQBcAHUAWwBEAFcAYwBQAIQA5AYMA2IC4gZEA20C5AYrA28C4gY8A+4B4gYWA/sB5AYeA/EB5Ab7Ag4C4gZvA0cC5AZbA2IC4gb5AksC5AbzAiYC4gZ0AyYC4gZbA/sB5AZsAw4C4gYPA5v94gZAA5L95AZQA5f95AZkA6f95AZtA8b94gZ0A8395AZxA+b94gbzAsX95AYCA6f94gZXA6P94gZkA/z9VAd5AUsCYwddARUCYwd/ARUCawdeAeMBVwdeAUICawd+AeMBbAdoAdgBYwddAev9Ywd/Aev9awd+AR3+VwdeAb79VAdjAbX9VAd5AbX9bAd0ASj+bAdjASX+bAd0AdgBVAdjAUsCAAABAAIAAwAEAAUABQAEAAYAAQAHAAgABgAJAAoACwAMAA0ADgAPABAAEAARABIAEgARABMAEgATABQAFQAWAA4AAAACAAEAAwAFAAQAAQAIAAcABQAGAAQABgAKAAkACwANAAwADwAXABEAFwASABEAEQASABMAFQAOABYAEwAYABQAFAATABIAFAAYABMAEAAPAA4AEAAXAA8AEgAXABAAEAAPABEAGQAaABsAGgAcABsAHQAaABkAGwAcAB4AHgAcAB8AIAAhACIAIwAhACAAJAAlACMAIgAmACcAIwAlACEAIAAiACcAKAAeAB8AKQAdABkAAAAd+aACYgId+b8CbwIf+dgCbQIf+dAC7gEd+bMC8QEf+aoC+wEd+Y8CDgId+e8CYgIf+QQDRwId+YcCJgIf+Y0CSwIf+QgDJgId+QADDgIf+e8C+wEd+ZoCo/0f+c8Cl/0f+cMCkP0f+eQCl/0f+f4Crf0f+cwCEv4f+ZEC9v0f+asCDP4f+QcDxf0f+f4C9v0d+QcD3v0m+awCFgIn+awCIgIo+awCPwIm+a0CSQIs+a8CSwIt+bsCVAIo+bcCUgIo+cgCVgIg+b8CRQIe+bQCLwIf+b8CHgIo+bcCCwIt+dUCVAIm+eMCRwIe+dsCLwIm+eMCFgIo+dgCCwIu+cgCBwIs+a8CEgIo+dgCUgIr+eMCRwIs+eICFAIm+b8CRQIi+b8CLwIm+dACGAIj+dsCLwIm+eMCuf0l+eMC6P0m+eMC0f0g+awC1v0m+awCuf0m+awC2v0n+a8C7v0o+cMCqv0g+cgCu/0d+b8Cxv0d+cMC3f0o+dUCrP0t+bsCrP0o+bsC9v0f+d4Czf0o+cwC+f0s+eICt/0i+b8C0f0s+a8Ctf0k+cwCwP0r+awC6v0s+eEC7v0t+dUC9v0m+cwC6P0AAAEAAgADAAQABQAEAAYABQACAAcACAAGAAkACgALAAwADQAOAA8AEAAPABEAEAAPABIAEQATABQAFQAWABcAGAAAAAIAAQADAAUABAACAAgABwAEAAUABgAGAAoACQALAA0ADAAOABAADwAQABEADwATABUAFAAWABgAFwASAA8AEQAZABoAGwAcAB0AHgAcAB4AHwAgACEAHAAhACIAHAAjABkAIgAjACQAGQAgAB4AJQAmACEAIAAmACcAIQAnACIAIQAnACgAIwAnACMAIgAoACkAIwAjACkAJAAkACoAKwAsACUALQAsAC0AJgAZABsAHAAcABsAHQAmAC0AKAAtAC4AKAAeAB0ALwAvAB0AGwAvABsAMAAwABoAMQAxABoAKwAxACsAKgAlAB4ALwAvADAAMgAyADAAMQAtACUALwAtAC8AMgAyADEALgAxACoALgAwABsAGgAtADIALgAgACUALAAsACYAIAAZACsAGgAfACAAHAAcACIAGQAmACgAJwAfAB4AIAAzADQANQA2ADcAOAA2ADgAOQA6ADcAOwA7ADcAPAA8ADYAPQA9ADYAOQA6AD4APwA9ADkAQABBADwAPQA9AEAAQgA+ADMAQwA7ADwAQQA0AD0AQgAzADsAQQBBAD0ANAA/AEQARQBGAEQAPwBEAEcAOABIAEkASgBEAEoARwBKAEkARwBDAEYAPwA1AEQARgA1AEgARABEAEgASgBDADUARgBEADgARQAzAEEANAA0AEgANQA+ADoAOwAzAD4AOwA8ADcANgAZACQAKwAkACkAKgApACgALgAqACkALgBHAEAAOQBJAEgAQgBFADcAOgA/AEUAOgBIADQAQgA1AEMAMwBAAEkAQgBFADgANwA4AEcAOQBHAEkAQABDAD8APgAAAOj8XQSQAmH86wOwAlf86gOjAin+OwVFAuH8XQSBArz+jwUYAu79GwVCAr7+jQUoAkn9qwSZ/bv99gSj/VX87QNc/WH86wNQ/SX+PAXL/b7+jAXY/bz+igXo/aT+qAUAALD+ngVtAbT+rgUAAMD+pAWU/qv+nAXs/sD+pAVsAcD+hgUoAs7+lAUkAs/+lAXc/cD+jgXY/Zf9CwTHAo39DATMArH9nASZAqYBHQTYAssBogU0AtIBpAU3AggBGgQr/VcBogXN/WABowXJ/Z4BHAQq/csBowXK/bIBkART/QsEDQVpAg0ELwVVAusDKgTSAhsEGQVlAhsEGAWa/QsEDgWX/QwELwWq/cj98wO3Adb9ewO3Adb9ewPfAMj98wPfAIv97wK3AYv97wLfAEEEKQTFAkEEHwTFAqsBEgTRAqsBHATRAkEEKQQ7/asBEgQv/UEEHwQ7/aH9DATDAvYAGgTSAqH9AgTDAvYAEATSAvYAGgQu/aH9AgQ9/fYAEAQu/aH9DAQ9/SAEHwVXAkME1gR3AgoEHgVaAucDHwTQAl0EHgS9AgsEHwWl/UIE1wSI/SAEHwWn/V4EHwRD/egDHwQw/TkAlgU0AiQBmwUrAigBpgUyAjYBnQUfArP9gQSXAoz9+gPHApX99gPDAiT/cwU+Ajf/ggUuAnv/hgU7AkIBfgU2Ak4BSgVTAkUBkgU3AjEBlQUtAu8AywPdAkABTAVQAhABcASXAjgBigUkArH9dwSHAqT9ewSFAsr9nAR8AkMBbgUuAlABXQU0ArP9nASSAh/+8AR2AtT9qgSDAq/+SQVWAhYBTgS5AvoAqwUxAnn/lQU8ApT99wOqAqb9hgSZAvkAywPgAo3+JwVYAiD/gAVDAkIBkgUiAhYBTgShAoz9BgSmAvgAzAPDAvAAywPDAt79vwRyAvT+aQU3Ao3/lAUoAhQBpwUeAg//ZgU2AkUBbgXE/Q8BcARW/e8AywMj/UMBXgXL/TgBigXc/TEBlQXT/a79eARr/ZX99gM9/b39pwRy/Yz9+gM5/T8BfQXF/UUBkgXJ/VABbwW8/REBmQXf/RcAlgXQ/TgBnwXN/bT9gQR9/RQBpwXi/TYBnQXh/bX9mwSE/df9pwSH/fr+XAXG/U7+CwWn/RMBPgRa/QUBQQRa/fgAzAM9/aH/mgXG/RQBqgXP/S4BtgRu/Xn/kQXX/Wf/gQXT/ZT99wNW/Yz9BgRa/ab9hgRn/UsBggXZ/aL+MwWt/Qr/dwW6/VD/gAXH/fkAywMg/Zv+PgWm/fj9xQSH/U4BSwXF/fT+aQXJ/aT9ewR7/dcBiQUlAu0BjAUiAtEBYQVBApMDuAKYApMDuAKrAg4EVwOkAlMDEwKYAkEDmQGgAmoDbwKrAuYDcAUfAj0EpAR6AuADYQUkAmsDbwKYAsYBZQUzArYBfQSUAjADnwUqAjECqQUvAvcBowUyAhMCmwUpAoIDiwUiAucDcAU1AssDhwUtAtADdgUnAp8BMgTDApcB3APZAr4BywSKAsIBUQVSAlUEUAStAkwElgSXAkYEOgSuAp8DsAKuAhkEUQOtAjEEtAOuAj8EsAOxAngDagKuAk8DogGuAkIDmQGrAuMBmQU2AkEElASOAjMEwwR7AkcEUASXAjIEtAObAqEBzQPZAmoDQAKXAksDmQGXAlUEUASWAj8EsAOaAhkEUQOWAgIEQwOXAp8DsAKXAkgEqAR6ApgB0APBAqUBYwScAqEBzQPEAvkBoAUbAtYDfgUZAjADnAUTArkDiwUVAtcBiQXb/eEBggXG/f0BlgXP/dQBYAW5/TcEygNj/TEEtANS/Q4EVwNc/UgEOgRQ/dYDfgXn/cQDegXo/dsDaAXf/RMCmAXl/fkBoAXl/YIDhwXq/aEBzQM9/bMBYQRj/asBlgR2/TcEsgSL/RIEBwWw/UQEtwSM/UYEOgRl/QwEPANq/e8DKwNo/WsDbwJo/Z8DsAJp/VUEUARq/UIDmQFo/WoDQAJp/TADnwXW/VwDjwXe/TICmgXS/TECqQXR/bkDjgXV/dgDfwXR/dADdgXZ/esDaQXI/fcBowXO/eMBmQXK/cYBZAW2/bcBlQRg/ZwBGQQ2/VQEOQRP/UwElgRp/TYEsgR4/Z8DsAJS/ZMDuAJV/RkEUQNT/T8EsANP/U8DogFS/UIDmQFV/VwDRAJV/XgDagJS/WsDbwJY/ZoBzwMk/aEBzQMn/T8EsANm/UsDmQFp/eYDcAXh/cIBUQXF/ZgB0AM//f0CngXs/aIDkAXt/UoBfQU7AtgBfgU9AgoCqQUpAh8BqAUnAlABWwVLAswBXAVMAuwDawU0Au4DlQUiAp8DmAUiAkoBfQXF/R8BqAXZ/QoCqQXX/dgBfgXD/VABWwW1/cwBXAW0/ewDawXM/Z8DmAXe/e4DlQXe/ZT9+AOmAof9+wOmAof9+wOGApT9+AOGAqT9QARu/ZT9+ANa/Yf9+wNa/Zb9QwRu/Zb9QwSSApf9RgRxAqT9QwRxAqT9QASSApT9+AN6/Yf9+wN6/Zf9RgSP/aT9QwSP/QAAAQACAAMAAAAEAAUABgAHAAcABgADAAUABwAGAAgACQAKAAgACgALAAkACAALAAwACQANAA4ADAANAAoACQALAAQAAgABAAQAAAAGAAMABgAAAAQAAQAAAAIABAAAAAQABgADAAcAAwAGAAgADAAJAA0ACQAMAAgACQAMAAwADgANAA8AEAARABIADwARABIAEwAPABEAEAAUABQADwARABUAEAAPABUADwAUABAAFQAWABAAFgAUABUAFAAWABIAEQAXABMAEgAYABEADwATABcAEQATABIAFwAYABcAEwAYABkAGgAbABsAGgAZABwAHQAeABwAHgAdAB8AIAAhACIAIwAkACIAJAAjACAAHwAhACUAJgAnACUAKAAmACUAJgAoACcAJgAlACkAKgArACoAKQArACwALQAuACwALgAvAC4ALQAwAC4AMAAxADIAMwA0ADUAMgA0ADIANQAzADUANAAzADYANwA4ADcANgA4ADkAOgA7ADoAPAA7ADoAOQA7ADoAOwA8AD0APgA/AD0AQAA+AEAAPQA/AEAAPwA+AEEAQgBDAEQAQgBFAEYARwBIAEYASQBHAEYASgBJAEMARABCAEMAQgBBAEIARABFAEYASABHAEYARwBKAEcASQBKAEMAQgBEAEsATABNAE4ATABLAE8AUABRAFIAUwBUAFUAVgBXAFUAVwBYAFkAWgBbAFoAVgBVAE4AXABYAFwAVQBYAF0ATwBRAF4AXwBdAGAAYQBbAGIATwBjAGMATwBkAGMAZABlAGYAVgBaAE0AZwBoAGkAXgBdAGoAUABiAGIAUABPAFkAawBmAGwAUgBlAGUAUgBtAEwATgBYAFQASwBoAFkAZgBaAFQAUwBLAFIAVABoAFIAaABtAFgAVwBNAEwAWABNAEsATQBoAGwAZQBkAG4AYQBcAFwAYQBgAG8AWwBhAHAAXgBpAHEAcgBbAE4AbgBcAG8AcQBbAHMAdABfAF4AcwBfAHUAdgBOAHUATgBTAHQAUwB3AHQAdwBsAF8AZABPAF8ATwBdAGAAWgBVAFsAcgBZAGwAdwBSAF0AUQBpAFsAWgBgAHQAbABfAF8AbABkAE4ASwBTAHcAUwBSAGAAVQBcAHgAeQB6AHsAfAB4AHwAfQB4AH4AfwCAAIAAfwCBAIIAgwCEAIUAhgCHAIgAfwB+AIkAhQB8AIkAfACKAIsAjACNAIsAjQCOAI8AkACRAJIAkwCGAJQAggCEAIMAfQCHAJUAlgCFAJcAiACYAJkAgACBAHwAewCaAJsAnACdAHoAeQCeAJsAnwCcAIYAkwCHAJ0AnACSAJ0AkgCGAJsAoACfAHkAggCUAKAAfgCAAKAAgACfAHkAlACeAIwAiAB+AH0AgwCCAIIAeAB9AKAAjAB+AHkAeACCAIoAfACaAKEAewCPAJoAewChAHsAkACPAI4AjQCiAKMAmACIAKMAiACMAKMAjACLAKIAlgCVAKIAjQCWAJUAhQCJAI0AmwCdAJAAegCRAIUAhwB9AIUAfQB8AIgAlwB/AI0AnQCWAJAAewB4AJAAeAB6AJYAnQCGAI0AoACbAI0AjACgAJYAhgCFAKQApQCmAKcAqACpAKoAqwCsAK0ArgCvAKcAqgCwALEApACyALMAtAC1ALMAtQC2ALMAtgC3ALgAuQC3ALgAtwC6ALkAswC3ALsAvAC9AL4AvQCmAL4AuwC9AL8AwADBAMIAwwCpAMIAqQCoAMMAxACpAKwAwgCoAMMAxQDEALgAugDAAMUAvwDBAMUAwQDEAMYAwgCsAMcAxgCsAMcArADIAMkAvgCmAMkApgC1AMoAwQDLAMsAwQDAALYAtQClAK4AzADKAMsAwAC6AM0AxADMAL0AvADOALUApgClAMQAwQDMAMwAwQDKAMgArACrAMsAugCvAL0AzgCmAM8A0ACqANEA0gDNANEAzQDMANMA1ADNANIA0wDNANUAzwCnAM8AqgCnANMA1QCnANMApwDUANYA0QCuANEAzACuAK0A1gCuANcA2ACyANcAsgDZANgAsQCyAKQA2gClAK0ArwDbANwA3QDaALIApgDOALIAzgDZANoAtgClAK8ArgDLAKQApgCyAN0AtgDaAK4AygDLANAAqwCqAK8AugDbAN0A2wC6AN0AugC3AKoArACwALAArACoALAAqACnANQApwCpALYA3QC3AM0A1ACpAMQAzQCpAN4A3wDgAN8A3gDhAOIA4wDkAOUA4wDiAOYA5wDoAN4A6QDqAOoA6QDrAOwA7QDuAO8A5gDwAPEA7wDyAPMA9AD1APMA9QD2AOYA6ADwAPcA8gDiAPUA+AD5APoA+wD8APoA/AD9AP4A+wD6AP8AAAH7AP8A+wD+AAEBAAH/AAIB4AADAf0A/ADgAP0A4AACAd8A4QAEAQQB4QAFAQQBBQEGAQcB5QAIAQgBCQEAAQgB5QAJAQgBAAEBAQoBCwEMAQwB5AANAQ0B5ADjAA4BDwEQAQ0B4wDlAA0B5QAHAREBCwEKAQ4BEAERAeAA3wADAQMB3wAEAQABCQHwAOkA4AD8APAA6AAAARIBCwERARABEgERAfgAEgEPAeQADAELAQUBEwEGAQUBFAETAeUA7wAJARABDwESAQUB4QAUAfcA4gAVARYB+QD4ABUB4gDzAPYA9QD5APMA4gD0APEA8gD3APEA5gDvABcB5gDxAO4A3gAYAe4A7QDeABkB7ADuAOoA6wAaARoB6wAbARsB6wDnABsB5wDmAPQA4gDkAPgA9QASAekA3gDgAO8A8AAJAe0A7AAUAeEA7QAUAfUA9AALARIB9QALAesA6QD8AOsA/AD7AO8A5QDyAPIA5QDiAOgA5wAAAesA+wDnAOcA+wAAAfQA5AALAd4A7QDhABwBHQEeARwBHgEfASABIQEdASABHQEcASIBIwEkASUBJgEnASUBJwEoASkBJQEoASkBKAEqASsBLAEtAS4BLwEwAS4BMAExATIBMwE0ATIBNAE1ATYBNwEwATYBMAEvATgBNwE2ATgBNgE5ATkBLgExATkBMQE4ATEBMAE3ATEBNwE4ATMBOgE7ATMBOwE0ATUBNAE7ATUBOwE8AT0BMgE1AT0BNQE8ATIBPQE6ATIBOgEzAToBPQE8AToBPAE7ATkBNgEvATkBLwEuAQAAefjeAeYAePh/AT4AfPiCAe0AdfjfAQAAfPjeAeoAd/jfAQAAevh+AQAAf/iAAeoAffjYAe8Af/iFAe8AfPjcARP/fPiJARD/f/iFARH/f/iAARb/aweJAe0AaweJARP/ZAfvARb/YQftAe4AaAeMAfAAaAeGAeoAZAfqARL/aAeMARD/YQftARL/aAeFARr/AAABAAIAAAADAAEAAAAEAAUAAQAGAAcAAAAIAAQAAgABAAcAAgAHAAkACgALAAMACwABAAMACwAMAA0AAwAFAAoADQAGAAEACgAMAAsACAAAAAIACQAIAAIACwANAAEAAwAAAAUADgAPABAADgAQABEADgASABMAFAAQAA8AFAAPABUAFgAUABUAEAAUABYAFQAPABcADwATABcADwAOABMADgARABIAEAAWABEAAAA=";var Jf=0,Ui=null;function Kf(){if(Ui)return Ui;let s=typeof atob=="function"?Uint8Array.from(atob(tA),e=>e.charCodeAt(0)):null;Ui={};for(let[e,t,n,i,r]of eA){let a=new Int16Array(s.buffer,t,n*3),o=new Uint16Array(s.buffer,i,r),c=new Float32Array(n*3);for(let l=0;l<n*3;l++)c[l]=a[l]/1e3;let A=new Ce;A.setAttribute("position",new be(c,3)),A.setIndex(new be(new Uint16Array(o),1)),A=Ga(A,e==="paint"||e==="glass"?.6:.5),Ui[e]=A}return Ui}function nA(s,e=-1){let t=(g,B,p=.03)=>new Ht({color:g,roughness:p,metalness:0,transparent:!0,opacity:B,side:it,depthWrite:!1}),n={black:oe(789517,{rough:.3,name:"carBlack"}),rubber:oe(657930,{rough:.75,name:"carRubber"}),tyre:oe(1776411,{rough:.92,name:"tyre"}),rim:oe(3816768,{rough:.35,metal:.6,name:"wheelRim"}),glass:t(659218,.82),lampGlass:t(14673642,.22,.02),chrome:oe(13620182,{rough:.1,metal:1,name:"carChrome"}),lampWhite:oe(14541542,{rough:.25,metal:.3,name:"carLamp"}),lampBack:oe(2763307,{rough:.3,name:"carLampBack"}),tailRed:oe(9310736,{rough:.15,name:"carTail"}),plate:oe(15329245,{rough:.45,name:"plate"})};n.glass.name="carGlass",n.lampGlass.name="carLampGlass";let i=oe(1052688,{rough:.9,name:"carInterior"}),r={},a=g=>r[g]??(r[g]=oe(g,{rough:.2,metal:.1,weather:{grime:.1,salt:.08},name:"carPaint"})),o=Kf(),c=new vt().setFromBufferAttribute(o.paint.attributes.position),A=600,l=170,h=[{z:ct.z0+3,dir:1,v:12.5,cars:[[0,"kei",15329507]]},{z:ct.z1-3,dir:-1,v:11.5,cars:[[330,"kei",5593436]]}],d=new He;d.name="cars";let u=[];for(let g of h)for(let[B,,p]of g.cars){let C=new He;C.name="car";let D=(S,R)=>{let x=new re(S,R);x.castShadow=x.receiveShadow=!0,x.userData.dynamic=!0,x.name="car:"+R.name,C.add(x)};for(let[S,R]of Object.entries(o))D(R,S==="paint"?a(p):n[S]);let m=c.getSize(new P),E=c.getCenter(new P);D(new ee(m.x*.4,.46,m.z*.56).translate(E.x+.1,.96,E.z),i),C.rotation.y=(g.dir>0?Math.PI:0)+Jf,C.position.set(0,0,g.z),d.add(C),u.push({g:C,x0:B,lane:g})}s.add(d);function f(g){if(g===e){u.forEach(({g:B},p)=>{B.position.x=-24+p%8*6.5});return}for(let{g:B,x0:p,lane:C}of u){let D=((p+C.v*g)%A+A)%A-A/2;C.dir<0&&(D=-D),B.position.x=D,B.position.y=Math.abs(D)<l?0:-50}}return f(0),{group:d,update:f}}var Li=new P;function yt(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;Li.copy(e),Li[n]=0,Li.normalize();let A=.5*a/(a+o),l=1-Li.angleTo(s)/c;return Math.sign(Li[t])===1?l*A:o/(a+o)+A+A*(1-l)}var qt=class s extends ee{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,A=new P,l=new P(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new P,B=.5/a;for(let p=0,C=0;p<h.length;p+=3,C+=2)switch(c.fromArray(h,p),A.copy(c),A.x-=Math.sign(A.x)*B,A.y-=Math.sign(A.y)*B,A.z-=Math.sign(A.z)*B,A.normalize(),h[p+0]=l.x*Math.sign(c.x)+A.x*r,h[p+1]=l.y*Math.sign(c.y)+A.y*r,h[p+2]=l.z*Math.sign(c.z)+A.z*r,d[p+0]=A.x,d[p+1]=A.y,d[p+2]=A.z,Math.floor(p/f)){case 0:g.set(1,0,0),u[C+0]=yt(g,A,"z","y",r,n),u[C+1]=1-yt(g,A,"y","z",r,t);break;case 1:g.set(-1,0,0),u[C+0]=1-yt(g,A,"z","y",r,n),u[C+1]=1-yt(g,A,"y","z",r,t);break;case 2:g.set(0,1,0),u[C+0]=1-yt(g,A,"x","z",r,e),u[C+1]=yt(g,A,"z","x",r,n);break;case 3:g.set(0,-1,0),u[C+0]=1-yt(g,A,"x","z",r,e),u[C+1]=1-yt(g,A,"z","x",r,n);break;case 4:g.set(0,0,1),u[C+0]=1-yt(g,A,"x","y",r,e),u[C+1]=1-yt(g,A,"y","x",r,t);break;case 5:g.set(0,0,-1),u[C+0]=yt(g,A,"x","y",r,e),u[C+1]=1-yt(g,A,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};function sA(s){let e=Math.abs(s),t=15,n=0;if(e>25)n=t*.5+(e-25);else if(e>10){let i=(e-10)/t;n=t*(i*i*i-.5*i*i*i*i)}return Math.sign(s)*(6.5*e+(12-6.5)*n)}function Zf(s){let e=Math.abs(s),t=Math.min(1,Math.max(0,(e-10)/15));return 6.5+(12-6.5)*t*t*(3-2*t)}function rA(s){let e=-60,t=60;for(let n=0;n<50;n++){let i=(e+t)/2;sA(i)<s?e=i:t=i}return(e+t)/2}var wo=rA(-(25.2/2+4.8)),zs=rA(25.2/2+4.8),iA=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function oA(s){let e=Math.round((s-12)/75),t=12+e*75,n=s-t,i=(e&1)===0?1:-1,r=i*sA(n),a=wo-30;a=Math.max(a,-t+.5);let o=wo-1.5-a,c=Math.min(5,Math.max(.5,o-7)),A=a+c,l=Math.min(7,wo-1.5-A),h=zs+4,d=n>=a&&n<h,u=0;return n>=A&&n<zs?u=iA((n-A)/l):n>=zs&&(u=1-iA((n-zs)/6)),{alarm:d,gate:u,fromLeft:d&&i>0,fromRight:d&&i<0,x:r,dir:i,speed:Zf(n),pass:e,tau:n}}var _e=1.225,Ve=12.6,ht=.24,Fi=.78,Hi=3,Co=.1,aA=6,Ot=.43,Ks=9,Et=1.9,qf=6,xn=[[3.05,0],[3.13,.012],[3.2,.04],[3.26,.085],[3.31,.15],[3.36,.25],[3.42,.4],[3.47,.58],[3.51,.78],[3.54,.98],[3.555,1.12],[3.56,_e]],Eo=s=>{for(let e=1;e<xn.length;e++){let[t,n]=xn[e-1],[i,r]=xn[e];if(s<=r)return t+(i-t)*(s-n)/Math.max(1e-6,r-n)}return xn[xn.length-1][0]},Ut={green:new ie(2055229),cream:new ie(15260856),roof:new ie(5003858),inLow:new ie(9275256),inHigh:new ie(13617336),ceil:new ie(15921126)},jf=(s,e)=>e>.11?Ut.roof:s>=2.92?Ut.green:s>=1.72?Ut.cream:Ut.green,vn=[1.85,2.72],ni=[1.58,2.72],Js=[1.8,2.74],Ni=[[10.25,11.15],[2.72,3.62]],Zs=[[11.32,11.78],[8.85,9.9],[7.63,8.68],[6.41,7.46],[5.19,6.24],[3.97,5.02],[.95,2.37]],Mo=Ni.map(([s,e])=>[s+.2,e-.2]),Do=[[-1,-.07],[.07,1]],Pt=(()=>{let s=[],e=(t,n)=>s.push({y:t,d:n,c:jf(t,n)});e(.9,.07),e(.96,.025),e(1.04,.004),e(1.12,0),e(1.58,0),e(1.72,0),s.push({y:1.72,d:0,c:Ut.cream}),e(1.8,0),e(1.85,0),e(2.72,0),e(2.74,0),e(2.84,0),s.push({y:2.92,d:0,c:Ut.cream}),e(2.92,0),e(3,0);for(let[t,n]of xn){if(n>.11&&s[s.length-1].d<=.11){let i=Eo(.11);s.push({y:i,d:.11,c:Ut.green}),s.push({y:i,d:.11,c:Ut.roof})}e(t,n)}return s})(),Vs=(s,e)=>Math.sign(s)*Math.pow(Math.abs(s),2/e);function $f(){let s=[],e=new Set;for(let r=0;r<=28;r++)e.add(-Math.PI/2+Math.PI*r/28);for(let[r,a]of Do)for(let o of[r,a])e.add(Math.asin(Math.sign(o)*Math.pow(Math.abs(o)/_e,Hi/2)));for(let r of[-.8,.8,-.45,.45])e.add(Math.asin(Math.sign(r)*Math.pow(Math.abs(r)/_e,Hi/2)));let t=[...e].sort((r,a)=>r-a),n=new Set([Ve-Fi,ht+Co]);for(let r of[...Zs,...Ni,...Mo])n.add(r[0]),n.add(r[1]);for(let r=1;r<12;r+=1.5)n.add(r);let i=[...n].sort((r,a)=>a-r);for(let r of t)r>-Math.PI/2+1e-6&&r<Math.PI/2-1e-6&&s.push({k:"f",p:r});for(let r of i)s.push({k:"s",x:r,s:1});for(let r=1;r<12;r++)s.push({k:"i",p:Math.PI/2-Math.PI*r/12});for(let r of[...i].reverse())s.push({k:"s",x:r,s:-1});return s}function Qn(s,e){let t=Math.max(0,_e-e),n=Ve-.9*e,i=Math.max(Fi-.45*e,.22),r=n-i;return s.k==="f"?[r+i*Vs(Math.cos(s.p),Hi),t*Vs(Math.sin(s.p),Hi)]:s.k==="i"?[ht+.04*Math.max(0,e-.3)+Co-Co*Vs(Math.cos(s.p),aA),t*Vs(Math.sin(s.p),aA)]:[Math.min(s.x,r-1e-4),s.s*t]}var ti=(s,e)=>s>e[0]&&s<e[1];function Ws(s,e,t,n){let i=(t+n)/2,[r,a]=Qn(s,0),[o,c]=Qn(e,0),A=(r+o)/2,l=(a+c)/2;return s.k==="s"&&e.k==="s"&&(Zs.some(h=>ti(A,h))&&ti(i,vn)||Mo.some(h=>ti(A,h))&&ti(i,ni))?"win":s.k==="f"&&e.k==="f"&&Do.some(h=>ti(l,h))&&ti(i,Js)?"screen":null}var qs=class{constructor(){this.m=new Map}add(e,t,n=null,i=null){this.m.has(e)||this.m.set(e,[]);let r=t.index?t.toNonIndexed():t.clone();r.attributes.normal||r.computeVertexNormals(),n&&r.applyMatrix4(n);let a=r.attributes.position.count,o=new Ce;if(o.setAttribute("position",r.attributes.position),o.setAttribute("normal",r.attributes.normal),o.setAttribute("uv",r.attributes.uv??new be(new Float32Array(a*2),2)),e.vertexColors)if(r.attributes.color&&!i)o.setAttribute("color",r.attributes.color);else{let c=i??new ie(1,1,1),A=new Float32Array(a*3);for(let l=0;l<a;l++)A[l*3]=c.r,A[l*3+1]=c.g,A[l*3+2]=c.b;o.setAttribute("color",new be(A,3))}this.m.get(e).push(o)}build(e){for(let[t,n]of this.m){let i=new re(Qt(n,!1),t);i.castShadow=i.receiveShadow=!0,i.userData.dynamic=!0,i.name="train:"+(t.name||"part"),e.add(i)}}},OB=new me,eu=new Ne,vo=new P(1,1,1),$=(s,e,t,n=0,i=0,r=0)=>new me().compose(new P(s,e,t),eu.setFromEuler(new nt(n,i,r)),vo);function et(s,e,t,n=8){let i=new P(...s),r=new P(...e),a=i.distanceTo(r),o=new Pe(t,t,a,n,1),c=new Ne().setFromUnitVectors(new P(0,1,0),r.clone().sub(i).normalize());return o.applyMatrix4(new me().compose(i.clone().add(r).multiplyScalar(.5),c,vo)),o}function js(s,e,t=24,n=6){return new on(new Nt(s.map(i=>new P(...i))),t,e,n,!1)}function AA(s,e,t){let n=new Ke,i=-s/2,r=-e/2;return n.moveTo(i+t,r),n.lineTo(i+s-t,r),n.quadraticCurveTo(i+s,r,i+s,r+t),n.lineTo(i+s,r+e-t),n.quadraticCurveTo(i+s,r+e,i+s-t,r+e),n.lineTo(i+t,r+e),n.quadraticCurveTo(i,r+e,i,r+e-t),n.lineTo(i,r+t),n.quadraticCurveTo(i,r,i+t,r),n}function tu(){let s=new Ht({vertexColors:!0,roughness:.38,metalness:0,clearcoat:.55,clearcoatRoughness:.18});s.userData.weather={grime:.12,salt:.06},s.name="enodenBody";let e=new ge({vertexColors:!0,roughness:.75,side:it,emissive:new ie(1,.86,.68),emissiveIntensity:.1});e.name="lining";let t=new Ht({color:1317920,roughness:.03,metalness:0,transparent:!0,opacity:.55,envMapIntensity:1.8,side:it,depthWrite:!1});t.name="trainGlass";let n=t.clone();n.opacity=.5,n.name="screenGlass";let i={body:s,lining:e,glass:t,screen:n,alu:oe(12172476,{rough:.32,metal:.85,weather:{grime:.2},name:"trainAlu",side:it}),gasket:oe(1447446,{rough:.7,name:"gasket"}),under:oe(2566182,{rough:.7,metal:.2,weather:{grime:.75,rust:.25},name:"underfloor"}),bogie:oe(1974046,{rough:.6,metal:.3,weather:{grime:.8,rust:.35},name:"bogie"}),spring:oe(3814963,{rough:.5,metal:.6,weather:{rust:.5,grime:.5},name:"spring"}),roofEq:oe(9409679,{rough:.55,metal:.3,weather:{grime:.55,salt:.3},name:"roofEquipment"}),darkRoof:oe(3882812,{rough:.7,weather:{grime:.5},name:"roofDark"}),panto:oe(8225668,{rough:.4,metal:.8,weather:{grime:.35},name:"pantograph"}),pantoBlack:oe(2237218,{rough:.45,metal:.4,weather:{grime:.4},name:"pantoBlack"}),insulator:oe(9063212,{rough:.25,name:"insulator"}),rubber:ce.rubber(),seat:oe(8141360,{rough:.95,name:"seatMoquette"}),floor:oe(7235420,{rough:.8,name:"trainFloor",emissive:new ie(1,.86,.68),emissiveIntensity:.08}),people:new ge({vertexColors:!0,roughness:.85,emissive:new ie(1,.86,.68),emissiveIntensity:.05}),strap:oe(15263454,{rough:.5,name:"strap",emissive:new ie(1,.9,.75),emissiveIntensity:.15}),ceilLight:ce.lamp(new ie(1,.86,.68),5.5),wheel:oe(4867392,{rough:.42,metal:.9,weather:{rust:.35,grime:.55},name:"wheel"}),chrome:oe(13685716,{rough:.18,metal:1,name:"chrome"})};return i.people.name="passengers",i.ceilLight.name="ceilLight",i}function nu(s){return De(256,96,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle="#e7d9a8",e.font='bold 78px "Arial Narrow", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,t/2,n/2+4)})}function iu(){return De(256,64,(s,e,t)=>{s.fillStyle="#f4f1e8",s.fillRect(0,0,e,t),s.fillStyle="#121212",s.font='bold 40px "Yu Gothic", "Meiryo", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u85E4 \u6CA2",e*.38,t/2+2),s.fillStyle="#1f5c3d",s.fillRect(e*.72,8,e*.22,t-16),s.fillStyle="#f4f1e8",s.font="bold 30px sans-serif",s.fillText("\u5404",e*.83,t/2+2)})}function cA(s,e,t){let n=new He,i=new qs,r=$f(),a=r.length;{let x=[],_=[],w=[];for(let M of Pt)for(let b of r){let[v,Q]=Qn(b,M.d);x.push(v,M.y,Q),_.push(M.c.r,M.c.g,M.c.b)}for(let M=0;M<Pt.length-1;M++)for(let b=0;b<a;b++){let v=(b+1)%a;if(Ws(r[b],r[v],Pt[M].y,Pt[M+1].y))continue;let Q=M*a+b,T=M*a+v,I=(M+1)*a+v,L=(M+1)*a+b;w.push(Q,I,T,Q,L,I)}let y=new Ce;y.setAttribute("position",new ne(x,3)),y.setAttribute("color",new ne(_,3)),y.setIndex(w),Xs(y,!0),y.computeVertexNormals(),i.add(s.body,y)}let o=.07,c=[{y:1.05,d:0},...Pt.filter(x=>x.y>=1.12).map(x=>({y:x.y,d:x.d}))],A=x=>x.y-(x.d>0?.1*Math.min(1,x.d/.3):0),l=x=>x.d>.05?Ut.ceil:x.y<1.84?Ut.inLow:Ut.inHigh;{let x=[],_=[],w=[];for(let T of c)for(let I of r){let[L,U]=Qn(I,T.d+o),F=l(T);x.push(L,A(T),U),_.push(F.r,F.g,F.b)}for(let T=0;T<c.length-1;T++)for(let I=0;I<a;I++){let L=(I+1)%a;if(Ws(r[I],r[L],c[T].y,c[T+1].y))continue;let U=T*a+I,F=T*a+L,H=(T+1)*a+L,k=(T+1)*a+I;w.push(U,H,F,U,k,H)}let y=new Ce;y.setAttribute("position",new ne(x,3)),y.setAttribute("color",new ne(_,3)),y.setIndex(w),Xs(y,!1),y.computeVertexNormals(),i.add(s.lining,y);let M=[],b=[],v=(Ve+ht)/2;M.push(v,1.05,0);for(let T of r){let[I,L]=Qn(T,o);M.push(I,1.05,L)}for(let T=0;T<a;T++)b.push(0,1+(T+1)%a,1+T);let Q=new Ce;Q.setAttribute("position",new ne(M,3)),Q.setIndex(b),Xs(Q,null,new P(0,1,0)),Q.computeVertexNormals(),i.add(s.floor,Q)}{let x=[],_=[],w=[],y=(b,v,Q)=>{let[T,I]=Qn(b,Q);return[T,v,I]};for(let b=0;b<Pt.length-1;b++)for(let v=0;v<a;v++){let Q=(v+1)%a,T=Pt[b].y,I=Pt[b+1].y,L=Ws(r[v],r[Q],T,I);if(!L)continue;let U=(k,X,se,G,O)=>k.push(...X,...se,...G,...X,...G,...O),F=L==="screen"?.025:.04;U(L==="screen"?w:_,y(r[v],T,F),y(r[Q],T,F),y(r[Q],I,F),y(r[v],I,F));let H=(k,X)=>X<0||X>=Pt.length-1||!Ws(r[(k+a)%a],r[(k+1+a)%a],Pt[X].y,Pt[X+1].y);H(v,b-1)&&U(x,y(r[v],T,0),y(r[Q],T,0),y(r[Q],T,o),y(r[v],T,o)),H(v,b+1)&&U(x,y(r[v],I,0),y(r[Q],I,0),y(r[Q],I,o),y(r[v],I,o)),H(v-1,b)&&U(x,y(r[v],T,0),y(r[v],I,0),y(r[v],I,o),y(r[v],T,o)),H(v+1,b)&&U(x,y(r[Q],T,0),y(r[Q],I,0),y(r[Q],I,o),y(r[Q],T,o))}let M=b=>{let v=new Ce;return v.setAttribute("position",new ne(b,3)),v.computeVertexNormals(),v};i.add(s.alu,M(x)),i.add(s.glass,M(_)),i.add(s.screen,M(w))}for(let x of[1,-1]){let _=x*(_e+.004);for(let[w,y]of Zs){y-w>.8&&i.add(s.alu,new ee(y-w,.035,.03),$((w+y)/2,2.44,x*(_e-.03)));for(let M of vn)i.add(s.gasket,new ee(y-w+.03,.022,.012),$((w+y)/2,M+(M===vn[0]?-.008:.008),_));for(let M of[w,y])i.add(s.gasket,new ee(.022,vn[1]-vn[0]+.03,.012),$(M+(M===w?-.008:.008),(vn[0]+vn[1])/2,_))}for(let[w,y]of Ni){for(let M of[w,y])i.add(s.gasket,new ee(.014,1.86,.01),$(M,.98+.93,_));i.add(s.gasket,new ee(y-w,.014,.01),$((w+y)/2,2.84,_)),i.add(s.alu,new ee(y-w-.02,.05,.22),$((w+y)/2,.93,x*(_e-.09)));for(let[M,b]of Mo.filter(v=>v[0]>w&&v[1]<y)){for(let v of ni)i.add(s.gasket,new ee(b-M+.03,.022,.012),$((M+b)/2,v,_));for(let v of[M,b])i.add(s.gasket,new ee(.022,ni[1]-ni[0]+.03,.012),$(v,(ni[0]+ni[1])/2,_))}i.add(s.chrome,et([w-.08,1.25,x*(_e+.04)],[w-.08,1.85,x*(_e+.04)],.012)),i.add(s.alu,new ee(y-w+.2,.02,.03),$((w+y)/2,3,x*(_e+.012)))}{let w=[...Zs,...Ni].sort((v,Q)=>v[0]-Q[0]);for(let v=0;v+1<w.length;v++){let Q=(w[v][1]+w[v+1][0])/2;w[v+1][0]-w[v][1]<.25||i.add(s.gasket,new ee(.006,1.86,.004),$(Q,2.02,x*(_e+.001)))}let y=ht+.3,M=Ve-Fi-.1;i.add(s.alu,new ee(M-y,.016,.01),$((y+M)/2,1.72,x*(_e+.004)));let b=new at(.008,5,3);for(let v of[1.17,2.97])for(let Q=y;Q<=M;Q+=.11)v<2&&Ni.some(([T,I])=>Q>T-.03&&Q<I+.03)||i.add(s.alu,b,$(Q,v,x*(_e+.002)))}i.add(s.alu,new ee(Ve-Fi-ht-.4,.028,.03),$((Ve-Fi+ht)/2,3.07,x*(_e+.006)))}let h=(x,_)=>{let w=_>3.05?xn.find(M=>M[0]>=_)?.[1]??0:0,y=Math.asin(Math.sign(x)*Math.min(1,Math.pow(Math.abs(x)/Math.max(.001,_e-w),Hi/2)));return Qn({k:"f",p:y},w)[0]},d=ce.lamp(new ie(1,.85,.62),60);d.name="headlight";let u=ce.lamp(new ie(1,.06,.03),0);u.name="taillight";let f=new ge({map:iu(),emissiveMap:null,emissive:16777215,emissiveIntensity:0,roughness:.4});f.emissiveMap=f.map,f.emissiveIntensity=1.6,f.name="destBoard";{let x=h(0,3.1),_=new En([[0,-.06],[.15,-.06],[.16,0],[.155,.05],[.13,.07]].map(U=>new V(U[0],U[1])),20);i.add(s.body===null?s.alu:s.chrome,_,$(x-.02,3.13,0,0,0,-Math.PI/2));let w=new Kt(.125,20);i.add(d,w,$(x+.052,3.13,0,0,Math.PI/2,0));for(let U of[-.8,.8]){let F=h(U,1.4),H=Math.atan2(U,1)*0,k=new Pe(.085,.085,.05,16);i.add(s.chrome,k,$(F+.01,1.38,U,0,H,Math.PI/2)),i.add(u,new Kt(.07,16),$(F+.037,1.38,U,0,Math.PI/2,0)),i.add(d,new Kt(.05,12),$(F+.02,1.58,U*.88,0,Math.PI/2,0))}let y=h(0,2.88),M=new xe(.78,.2);i.add(f,M,$(y+.006,2.86,0,0,Math.PI/2,0)),i.add(s.gasket,new ee(.02,.24,.84),$(y-.003,2.86,0));for(let[U,F]of Do){let H=[];for(let X=0;X<=10;X++){let se=U+(F-U)*X/10;H.push([h(se,2)+.006,se])}for(let X of Js)for(let se=0;se<10;se++){let[G,O]=H[se],[he,ae]=H[se+1];i.add(s.gasket,et([G,X,O],[he,X,ae],.014,5))}for(let[X,se]of[H[0],H[10]])i.add(s.gasket,et([X,Js[0],se],[X,Js[1],se],.014,5));let k=(U+F)/2;i.add(s.gasket,et([h(k,1.9)+.02,1.86,k+.25],[h(k,2.4)+.02,2.45,k-.05],.009,5))}let b=nu(e),v=new ge({map:b,transparent:!0,roughness:.4,alphaTest:.3});v.name="numberFront",i.add(v,new xe(.42,.16),$(h(0,1.2)+.008,1.2,0,0,Math.PI/2,0));let Q=new ge({map:b,transparent:!0,roughness:.4,alphaTest:.3,polygonOffset:!0,polygonOffsetFactor:-2});Q.name="numberSide",i.add(Q,new xe(.5,.19),$(9.2,1.42,_e+.003,0,0,0)),i.add(Q,new xe(.5,.19),$(9.2,1.42,-_e-.003,0,Math.PI,0));let T=[],I=[];for(let U=0;U<=16;U++)I.push(-1.05+2.1*U/16);for(let U=0;U<16;U++){let F=I[U],H=I[U+1],k=h(F,1)-.06,X=h(H,1)-.06;T.push(k,.32,F,X,.32,H,X+.06,.92,H,k,.32,F,X+.06,.92,H,k+.06,.92,F)}let L=new Ce;L.setAttribute("position",new ne(T,3)),Xs(L,null,new P(1,0,0)),L.computeVertexNormals(),i.add(s.under,L),i.add(s.bogie,new ee(.12,.12,1.9),$(h(0,1)-.02,.9,0)),i.add(s.bogie,new ee(.7,.12,.14),$(Ve-.2,.6,0)),i.add(s.bogie,new ee(.16,.22,.26),$(Ve+.12,.6,0));for(let U of[-.3,.3])i.add(s.rubber,js([[Ve-.2,.75,U],[Ve+.02,.6,U*1.1],[Ve-.05,.42,U*1.2]],.02,10,5))}i.add(s.under,new ee(Ve-ht-1.4,.12,2.2),$((Ve+ht)/2-.3,.86,0));let g=[[2.2,1.3,.42,1.6],[4.4,1.6,.38,1.9],[6,1.1,.46,1.5],[7.2,.7,.3,1.7]];for(let[x,_,w,y]of g)i.add(s.under,new qt(_,w,y,2,.03),$(x,.8-w/2,0));i.add(s.spring,new Pe(.17,.17,1.2,14),$(5.2,.58,.75,0,0,Math.PI/2));for(let[x,_]of t){let w=Eo(0)+0,y=new qt(_,.34,1.52,3,.07);i.add(s.roofEq,y,$(x,3.53+.17,0));for(let M of[1,-1])i.add(s.darkRoof,new ee(_-.5,.16,.01),$(x,3.71,M*.765));for(let M of[-_/4,_/4])i.add(s.darkRoof,new Pe(.3,.3,.02,20),$(x+M,3.875,0))}i.add(s.darkRoof,new ee(Ve-ht-3,.03,.12),$((Ve+ht)/2,3.565,.45)),i.add(s.chrome,new Pe(.06,.03,.3,10),$(11.3,3.47,-.35,0,0,Math.PI/2));let B=.48,p=[[3.8,10.1],[.55,2.6],[11.25,11.55]];for(let x of[1,-1]){for(let[_,w]of p.slice(0,2)){let y=x*(_e-o-B/2);i.add(s.seat,new qt(w-_,.14,B,2,.05),$((_+w)/2,1.44,y)),i.add(s.under,new ee(w-_,.36,.08),$((_+w)/2,1.23,x*(_e-o-B+.06))),i.add(s.seat,new qt(w-_,.42,.1,2,.04),$((_+w)/2,1.73,x*(_e-o-.07),x*.12,0,0));for(let M of[_,w])i.add(s.chrome,et([M,1.05,x*(_e-o-B)],[M,2.62,x*(_e-.55)],.016,6))}i.add(s.chrome,et([.6,2.62,x*.62],[10.6,2.62,x*.62],.016,6));for(let _=.9;_<10.4;_+=.36)i.add(s.strap,new ee(.025,.2,.006),$(_,2.5,x*.62)),i.add(s.strap,new rn(.055,.011,5,12),$(_,2.34,x*.62));i.add(s.alu,new ee(9.8,.02,.26),$(5.6,2.8,x*(_e-o-.14)))}for(let x of[1,-1])for(let _=1;_<11.4;_+=1.3){let w=x*.42,y=_e-.42-o,M=Eo(y)-.1-.02;i.add(s.ceilLight,new ee(1.15,.03,.13),$(_,M,w,x*.18,0,0))}i.add(s.under,new qt(.5,.9,1.4,2,.05),$(Ve-.75,1.5,0)),i.add(s.lining,new ee(.04,.9,.9),$(Ve-1.3,1.5,-.6));let C=e.charCodeAt(2)*97+13,D=()=>(C=C*16807%2147483647,C/2147483647),m=[2303532,3882826,6971480,1911358,9077880,5126708,13222838,3095343],E=new ie(10121816),S=new ie(1380879),R=(x,_,w,y)=>{let M=new ie(m[Math.floor(D()*m.length)]),b=y?.95+D()*.15:.42,v=.19+D()*.04;i.add(s.people,new Wn(v,b,4,10),$(x,_+b/2+v,w),M);let Q=_+b+v*2+.1;i.add(s.people,new at(.105,10,8),$(x,Q,w),E),i.add(s.people,new at(.11,10,6,0,Math.PI*2,0,Math.PI*.55),$(x-.01,Q+.012,w),S),y||i.add(s.people,new Wn(.075,.38,3,6),$(x,_+.04,w-Math.sign(w)*.28,Math.PI/2,0,0),M)};for(let x of[1,-1])for(let _=4.1;_<9.9;_+=.62)D()<.45&&R(_,1.47,x*(_e-o-.3),!1);for(let x of[1,-1])for(let _=.8;_<2.5;_+=.62)D()<.4&&R(_,1.47,x*(_e-o-.3),!1);for(let x=0;x<4;x++)R(1.5+D()*8.5,1.05,(D()-.5)*.8,!0);return R(Ve-1,1.05,.45,!0),i.build(n),{car:n,head:d,tail:u,dest:f}}function Xs(s,e,t=null){let n=s.attributes.position,i=s.index,r=i?i.count:n.count,a=u=>i?i.getX(u):u,o=new P,c=new P,A=new P,l=new P,h=new P,d=[];for(let u=0;u<r;u+=3){if(o.fromBufferAttribute(n,a(u)),c.fromBufferAttribute(n,a(u+1)),A.fromBufferAttribute(n,a(u+2)),l.subVectors(c,o).cross(h.subVectors(A,o)),l.lengthSq()<1e-14)continue;let f;if(t)f=t;else{let g=(o.x+c.x+A.x)/3,B=(o.y+c.y+A.y)/3,p=(o.z+c.z+A.z)/3,C=Math.min(Math.max(g,ht+1.3),Ve-1.3);f=h.set(g-C,B-2.2,p),e||f.negate()}l.dot(f)<0&&d.push(u),t===null&&f===h&&h.set(0,0,0)}if(d.length)if(i)for(let u of d){let f=i.getX(u+1);i.setX(u+1,i.getX(u+2)),i.setX(u+2,f)}else for(let u of d)for(let f=0;f<3;f++){let g=n.getComponent(u+1,f);n.setComponent(u+1,f,n.getComponent(u+2,f)),n.setComponent(u+2,f,g)}}function su(){let s=[[.07,-.07],[.13,-.07],[.15,-.035],[.33,-.02],[.37,-.05],[Ot-.005,-.06],[Ot,-.06],[Ot-.008,.06],[Ot+.028,.065],[Ot+.028,.08],[.37,.08],[.33,.035],[.15,.04],[.13,.07],[.07,.07]].map(n=>new V(n[0],n[1])),e=[];for(let n of[1,-1]){let i=new En(s,28);i.applyMatrix4(new me().makeRotationX(n>0?-Math.PI/2:Math.PI/2)),i.translate(0,0,n*(fn/2+.035)),e.push(i);for(let r=0;r<5;r++){let a=r*Math.PI*2/5,o=new Pe(.022,.022,.03,6);o.applyMatrix4(new me().makeRotationX(Math.PI/2)),o.translate(Math.cos(a)*.24,Math.sin(a)*.24,n*(fn/2+.035+.04)),e.push(o)}}let t=new Pe(.07,.07,1.62,12);return t.applyMatrix4(new me().makeRotationX(Math.PI/2)),e.push(t),Qt(e.map(n=>{let i=n.toNonIndexed();return i.deleteAttribute("uv"),i}),!1)}function ru(s,e){let t=(()=>{let r=new Ke,a=Et/2+.55;r.moveTo(-a,.62),r.lineTo(-a+.15,.74),r.lineTo(-Et/2-.2,.74),r.lineTo(-Et/2-.12,.66),r.lineTo(-Et/2+.12,.66),r.lineTo(-Et/2+.25,.74),r.lineTo(-.35,.74),r.lineTo(-.25,.8),r.lineTo(.25,.8),r.lineTo(.35,.74),r.lineTo(Et/2-.25,.74),r.lineTo(Et/2-.12,.66),r.lineTo(Et/2+.12,.66),r.lineTo(Et/2+.2,.74),r.lineTo(a-.15,.74),r.lineTo(a,.62),r.lineTo(a-.1,.56),r.lineTo(.5,.5),r.quadraticCurveTo(0,.38,-.5,.5),r.lineTo(-a+.1,.56),r.closePath();let o=new mt(r,{depth:.11,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1});return o.translate(0,0,-.055),o})(),n=[];for(let r=0;r<=60;r++){let a=r/60*Math.PI*2*5;n.push([Math.cos(a)*.075,.55+r/60*.12,Math.sin(a)*.075])}let i=js(n,.014,80,5);for(let r of[-Ks,0,Ks]){for(let a of[1,-1]){let o=a*.86;s.add(e.bogie,t,$(r,0,o));for(let c of[-Et/2,Et/2])s.add(e.bogie,new qt(.3,.26,.2,2,.03),$(r+c,Ot+.02,o)),s.add(e.spring,i,$(r+c-.08,0,o)),s.add(e.spring,i,$(r+c+.08,0,o)),s.add(e.under,new ee(.1,.2,.08),$(r+c+(c>0?-1:1)*(Ot+.06),.36,a*(fn/2+.04))),s.add(e.chrome,new Pe(.06,.06,.03,10),$(r+c,Ot,o+a*.11,Math.PI/2,0,0));s.add(e.rubber,new Pe(.16,.16,.14,16),$(r,.86,a*.72))}s.add(e.bogie,new ee(.5,.2,1.84),$(r,.7,0)),s.add(e.bogie,new ee(.12,.12,1.7),$(r-.6,.62,0)),s.add(e.bogie,new ee(.12,.12,1.7),$(r+.6,.62,0)),s.add(e.spring,new Pe(.11,.11,.26,12),$(r+.3,.55,.3,0,0,Math.PI/2)),r===0&&s.add(e.bogie,new Pe(.55,.6,.12,24),$(0,.86,0))}}function ou(s,e,t){let r=uo+Ti-.07,a=(3.64+r)/2,o=.72;for(let c of[-.75,.75])for(let A of[-.55,.55]){let l=new En([[0,0],[.07,0],[.07,.02],[.1,.03],[.06,.045],[.1,.06],[.06,.075],[.1,.09],[.05,.11],[.05,.12],[0,.12]].map(h=>new V(h[0],h[1])),12);s.add(e.insulator,l,$(t+c,3.48,A))}for(let c of[-.55,.55])s.add(e.pantoBlack,new ee(1.7,.07,.08),$(t,3.64,c));for(let c of[-.75,.75])s.add(e.pantoBlack,new ee(.08,.07,1.18),$(t+c,3.64,0));for(let c of[-.42,.42]){let A=[t,3.68,c],l=[t,r-.03,c*.9],h=[t-o,a,c],d=[t+o,a,c];s.add(e.panto,et(A,h,.04)),s.add(e.panto,et(A,d,.04)),s.add(e.panto,et(h,l,.03)),s.add(e.panto,et(d,l,.03));for(let u of[h,d])s.add(e.pantoBlack,new at(.055,10,8),$(u[0],u[1],u[2]));s.add(e.panto,et([t-.3,3.64+.03,c],[t-.12,3.64+.18,c],.02)),s.add(e.panto,et([t+.3,3.64+.03,c],[t+.12,3.64+.18,c],.02))}s.add(e.panto,et([t-o,a,-.42],[t-o,a,.42],.03)),s.add(e.panto,et([t+o,a,-.42],[t+o,a,.42],.03)),s.add(e.panto,et([t,3.64+.04,-.42],[t,3.64+.04,.42],.03)),s.add(e.panto,et([t,r-.03,-.38],[t,r-.03,.38],.03)),s.add(e.pantoBlack,et([t+.55,3.64+.04,0],[t+.25,3.64+.28,0],.035));for(let c of[-.11,.11]){s.add(e.panto,new ee(.07,.07,1.1),$(t+c,r,0)),s.add(e.pantoBlack,new ee(.035,.035,1),$(t+c,r+.0425-.006+0,0));for(let A of[1,-1])s.add(e.panto,js([[t+c,r,A*.5],[t+c,r+.01,A*.66],[t+c,r-.08,A*.8],[t+c,r-.2,A*.84]],.024,10,6))}for(let c of[1,-1])s.add(e.panto,et([t-.11,r-.03,c*.3],[t+.11,r-.03,c*.3],.015));s.add(e.pantoBlack,js([[t-.75,3.64,.55],[t-1,3.66,.6],[t-1.6,3.6,.55]],.018,10,5))}function au(s,e){for(let t=0;t<9;t++){let n=-ht+t*(2*ht)/8,i=t%2===0,r=AA(i?1.32:1.24,i?2.36:2.3,.18);r.holes.push(AA(1,2,.12));let a=new mt(r,{depth:.045,bevelEnabled:!1});a.applyMatrix4(new me().makeRotationY(Math.PI/2)),s.add(e.rubber,a,$(n-.022,2.12,0))}s.add(e.under,new ee(2*ht+.1,.05,1.2),$(0,.97,0))}function lA(s){let e=tu(),t=new He;t.name="enoden",t.position.set(0,uo,Oa);let n=cA(e,"305",[[2.2,3],[9.55,2.6]]),i=cA(e,"355",[[3,3.3],[8.7,3.1]]);n.car.rotation.y=Math.PI;let r=new He,a=new He;r.add(n.car),a.add(i.car),t.add(r,a);let o=new qs;ru(o,e),ou(o,e,-qf),au(o,e),o.build(t);let c=su(),A=new It(c,e.wheel,6);A.castShadow=A.receiveShadow=!0,A.userData.dynamic=!0,A.name="train:wheels";let l=[];for(let B of[-Ks,0,Ks])for(let p of[-Et/2,Et/2])l.push(B+p);t.add(A),t.traverse(B=>{B.isMesh&&(B.castShadow=B.receiveShadow=!0,B.userData.dynamic=!0,B.frustumCulled=!0)}),s.add(t);let h=new me,d=new Ne,u=new P(0,0,1),f=new P;function g(B){let p=oA(B),C=p.x;t.position.x=C,t.visible=Math.abs(C)<330;let D=-C/Ot;d.setFromAxisAngle(u,D);for(let S=0;S<l.length;S++)f.set(l[S],Ot,0),h.compose(f,d,vo),A.setMatrixAt(S,h);A.instanceMatrix.needsUpdate=!0;let m=p.speed/6.5;for(let[S,R]of[[r,0],[a,1.7]]){let x=Math.sin(C*.61+R)*.6+Math.sin(C*1.37+R*2.1)*.4,_=Math.sin(C*.23+R*.7)*.7+Math.sin(B*2.3+R)*.3;S.position.y=.004*m*x+.002*Math.sin(B*11+R),S.rotation.x=.0035*m*_,S.rotation.z=8e-4*m*x}let E=p.dir>0;return i.head.emissiveIntensity=E?60:0,n.head.emissiveIntensity=E?0:60,i.tail.emissiveIntensity=E?0:25,n.tail.emissiveIntensity=E?25:0,{alarm:p.alarm,gate:p.gate,fromLeft:p.fromLeft,fromRight:p.fromRight,x:p.x,dir:p.dir,speed:p.speed}}return g(0),{update:g,group:t}}var dn=12,$s=typeof process<"u"&&+process.env?.KC_POSE||dn;function Au(s){let e=s>>>0;Math.random=()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function cu(){let t=[],n=[];for(let o=0;o<=70;o++){let c=o===0?0:20*Math.pow(1.14,o)-18;for(let A=0;A<=96;A++){let l=A/96*Math.PI*2;t.push(Math.cos(l)*c,0,Math.sin(l)*c)}}for(let o=0;o<70;o++)for(let c=0;c<96;c++){let A=o*97+c,l=A+1,h=A+96+1,d=h+1;n.push(A,l,h,l,d,h)}let i=new Ce;i.setAttribute("position",new ne(t,3)),i.setAttribute("normal",new ne(t.map((o,c)=>c%3===1?1:0),3)),i.setIndex(n);let r=new zn({color:663600});r.name="sea",r.userData.sea=!0;let a=new re(i,r);return a.position.set(0,qn,-46),a.name="sea",a.userData.noGI=!0,a}async function lu(s){let e=()=>{let n=0;return s.traverse(i=>{let r=i.material;if(!(!r||Array.isArray(r)))for(let a of["map","emissiveMap","alphaMap"])r[a]&&!(r[a].image?.width>0)&&n++}),n},t=Date.now();for(;e()>0;){if(Date.now()-t>3e4)throw Error("textures did not load: "+e());await new Promise(n=>setTimeout(n,30))}}async function hA(s=()=>{}){Au(20261217);let e=new pi,t=new He;t.name="world",t.add(ja()),e.add(t),await s("terrain");let n=$a(t);await s("props");let i=nA(t,dn);await s("cars");let r=lA(e);await s("train"),e.add(cu()),await lu(e),await s("textures");let a=o=>{let c=r.update(o);return n.update(o,c),i.update(o),e.updateMatrixWorld(!0),c};for(let o=0;o<8;o++)a($s);return{scene:e,animate:a}}var hu={transparent:1,double:2,back:4,vcolor:8,basic:16,nodepth:32,additive:64,sea:128,anim:256,marking:512,foliage:1024,wire:2048},fA={uv:1,col:2,gain:4,noGI:8,distant:16},fu=Number(globalThis.process?.env?.MAX_TEX??1024);function uu(s,e){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function du(s){let e=s.image;if(!e)return null;let t=e.width,n=e.height;if(!t||!n)return null;if(e.data&&typeof e.data!="function"&&e.data.length){let l=e.data,h=t*n,d=l.length/h,u=l instanceof Uint8Array||l instanceof Uint8ClampedArray?1:255,f=new Uint8Array(h*4);for(let g=0;g<n;g++)for(let B=0;B<t;B++){let p=((n-1-g)*t+B)*d,C=(g*t+B)*4;for(let D=0;D<4;D++){let m=D<d?l[p+D]*u:D===3?255:d===1?l[p]*u:0;f[C+D]=Math.max(0,Math.min(255,Math.round(m)))}}return{w:t,h:n,data:f,dataTex:!0}}let i=1;for(;Math.max(t*i,n*i)>fu;)i/=2;let r=Math.max(1,Math.round(t*i)),a=Math.max(1,Math.round(n*i)),c=uu(r,a).getContext("2d",{willReadFrequently:!0});c.imageSmoothingQuality="high",c.drawImage(e,0,0,r,a);let A=c.getImageData(0,0,r,a).data;return{w:r,h:a,data:new Uint8Array(A.buffer,A.byteOffset,A.byteLength),dataTex:!1}}function gu(s){for(let e=s;e;e=e.parent)if(!e.visible)return!0;return!1}function uA(s,e){for(let t=s;t;t=t.parent)if(t.userData[e])return!0;return!1}function pu(s,e){let t=[];s.traverse(l=>{l.isMesh&&t.push(l)});let n=()=>{let l=new Map,h=new Map,d=new me;for(let u of t){let f=[u.matrixWorld.clone()];if(u.isInstancedMesh)for(let B=0;B<u.count;B++)u.getMatrixAt(B,d),f.push(d.clone());l.set(u,f);let g=u.material;g&&!Array.isArray(g)&&g.emissiveIntensity!==void 0&&h.set(g,g.emissiveIntensity)}return{m:l,e:h}},r=[dn,dn+1.3,dn+31,dn+50,dn+75.6].map(l=>(e(l),n()));e($s);let a=n(),o=new Set,c=new Map,A=new Set;for(let l of r){for(let h of t){let d=a.m.get(h),u=l.m.get(h);d[0].equals(u[0])||o.add(h);for(let f=1;f<d.length;f++)d[f].equals(u[f])||(c.has(h)||c.set(h,new Set),c.get(h).add(f-1))}for(let[h,d]of l.e)a.e.get(h)!==d&&A.add(h)}return{movingMesh:o,movingInst:c,animMats:A}}async function dA(s,e,t,n){let i=new Map,r=new Map,{movingMesh:a,movingInst:o,animMats:c}=pu(s,e);e($s);let A=0,l=0;function h(w){if(!w)return-1;if(i.has(w))return i.get(w);let y=w.source.uuid+":"+w.wrapS+":"+w.wrapT+":"+w.colorSpace+":"+w.flipY;if(i.has(y))return i.set(w,i.get(y)),i.get(y);let M=du(w);if(!M)return console.warn("unreadable texture",w.name,w.image&&w.image.constructor.name,w.image&&w.image.width),i.set(w,-1),-1;let b=(w.wrapS===Je?1:0)|(w.wrapT===Je?2:0)|(w.colorSpace===tt?4:0)|(M.dataTex||w.flipY?8:0);return t.texture(M.w,M.h,b,w.name||"",M.data),i.set(w,A),i.set(y,A),A++}let d=[];function u(w){if(r.has(w))return r.get(w);let y=w.color??new ie(1,1,1),M=c.has(w),b=w.emissiveIntensity??1,v=w.emissive?w.emissive.clone().multiplyScalar(M?1:b):new ie(0,0,0),Q=new Int32Array([h(w.map),h(w.emissiveMap),h(w.alphaMap)]),T=new Float32Array([y.r,y.g,y.b,v.r,v.g,v.b,w.roughness??1,w.metalness??0,w.opacity??1,w.alphaTest??0]),I=hu,L=(w.transparent?I.transparent:0)|(w.side===it?I.double:0)|(w.side===Gs?I.back:0)|(w.vertexColors?I.vcolor:0)|(w.isMeshBasicMaterial?I.basic:0)|(w.depthWrite===!1?I.nodepth:0)|(w.blending===Vr?I.additive:0)|(w.userData.sea?I.sea:0)|(M?I.anim:0)|(w.userData.marking?I.marking:0)|(w.userData.foliage?I.foliage:0)|(w.userData.wire?I.wire:0),U={type:w.type,name:w.name,weather:w.userData.weather??null};return t.material(T,Q,L,JSON.stringify(U)),r.set(w,l),M&&d.push({material:w,id:l,intensity:b}),l++}let f=[],g=new Map,B=new Set,p=[];s.updateMatrixWorld(!0),s.traverse(w=>{if(!w.isMesh||w.isSkinnedMesh||gu(w))return;if(Array.isArray(w.material)){B.add("multi-material "+w.name);return}if(!w.material.isMeshStandardMaterial&&!w.material.isMeshBasicMaterial){B.add(w.material.type+" "+(w.material.name||w.name));return}let y=w.isInstancedMesh?w.count:1;for(let M=0;M<y;M++){let b=w.isInstancedMesh?M:-1,v=-1;if(a.has(w)||b>=0&&o.get(w)?.has(b)){let T=b>=0?w.uuid+":"+b:w.uuid;if(!g.has(T)){let I=w.matrixWorld.clone();if(b>=0){let L=new me;w.getMatrixAt(b,L),I.multiply(L)}g.set(T,f.length),f.push({mesh:w,instance:b,restInv:I.clone().invert()})}v=g.get(T)}p.push({mesh:w,instance:b,mover:v})}});for(let w of B)console.warn("skipped:",w);t.begin(f.length);let C=new me,D=new me,m=new Ae,E=new P,S=new Ae,R=new V,x=new ie,_=0;for(let{mesh:w,instance:y,mover:M}of p){let b=w.geometry,v=b.attributes.position;if(!v)continue;b.attributes.normal||b.computeVertexNormals();let Q=b.attributes.normal,T=b.attributes.uv,I=b.attributes.color,L=b.attributes.emissiveGain;C.copy(w.matrixWorld);let U=null;y>=0&&(w.getMatrixAt(y,D),C.multiply(D),w.instanceColor&&(w.getColorAt(y,x),U=x)),m.getNormalMatrix(C);let F=v.count,H=b.index,k=H?H.count:F,X=w.material,se=u(X),G=new Float32Array(F*3),O=new Float32Array(F*3);for(let K=0;K<F;K++)E.fromBufferAttribute(v,K).applyMatrix4(C).toArray(G,K*3),E.fromBufferAttribute(Q,K).applyNormalMatrix(m).toArray(O,K*3);let he=null,ae=null,Qe=null;if(T){let K=X.map??X.emissiveMap??X.alphaMap,ve=!1;K&&(K.updateMatrix(),S.copy(K.matrix),ve=!S.equals(new Ae)),he=new Float32Array(F*2);for(let Y=0;Y<F;Y++)R.set(T.getX(Y),T.getY(Y)),ve&&R.applyMatrix3(S),he[Y*2]=R.x,he[Y*2+1]=R.y}if(I&&X.vertexColors||U){ae=new Float32Array(F*3);for(let K=0;K<F;K++){let ve=I&&X.vertexColors;ae[K*3]=ve?I.getX(K):1,ae[K*3+1]=ve?I.getY(K):1,ae[K*3+2]=ve?I.getZ(K):1,U&&(ae[K*3]*=U.r,ae[K*3+1]*=U.g,ae[K*3+2]*=U.b)}}if(L){Qe=new Float32Array(F);for(let K=0;K<F;K++)Qe[K]=L.getX(K)}let we=new Uint32Array(k);for(let K=0;K<k;K++)we[K]=H?H.getX(K):K;if(C.determinant()<0)for(let K=0;K<k;K+=3){let ve=we[K+1];we[K+1]=we[K+2],we[K+2]=ve}let ye=(uA(w,"noGI")?fA.noGI:0)|(uA(w,"distant")?fA.distant:0);await t.mesh({material:se,mover:M,flags:ye,pos:G,nrm:O,uv:he,col:ae,gain:Qe,idx:we}),n&&await n(++_,p.length)}return{movers:f,anim:d}}var xo=null;function BA(){return xo.wasmMemory?.buffer??xo.HEAPU8.buffer}var er=null,tr=null;function So(){let s=BA();return(!er||er.buffer!==s)&&(er=new Uint8Array(s)),er}function gA(){let s=BA();return(!tr||tr.buffer!==s)&&(tr=new Float32Array(s)),tr}var St=s=>document.getElementById(s),Qo=St("stage"),We=new URLSearchParams(location.search),wA=St("status"),mu=St("bar");function yn(s,e){mu.style.width=Math.round(s)+"%",e&&(wA.textContent=e)}var Gi=()=>new Promise(s=>setTimeout(s,0));function pA(){let s=document,e=Qo;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}async function mA(s){let e=await fetch(s);if(!e.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await e.arrayBuffer())}var yo=class{constructor(e){this.M=e}put(e){if(!e)return 0;let t=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),n=this.M._malloc(Math.max(4,t.length));return So().set(t,n),n}begin(e){this.M._kc_begin(e)}texture(e,t,n,i,r){let a=this.put(r);this.M.ccall("kc_texture","number",["number","number","number","string","number"],[e,t,n,i,a]),this.M._free(a)}material(e,t,n,i){let r=this.put(e),a=this.put(t);this.M.ccall("kc_material","number",["number","number","number","string"],[r,a,n,i]),this.M._free(r),this.M._free(a)}mesh(e){let t=[e.pos,e.nrm,e.uv,e.col,e.gain,e.idx].map(n=>this.put(n));this.M._kc_mesh(e.material,e.mover,e.flags,e.pos.length/3,e.idx.length,...t);for(let n of t)n&&this.M._free(n)}};async function Bu(){yn(1,"WASM \u3068\u5149\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let s=We.get("tod")==="day",[e,t,n]=await Promise.all([createKC(),mA(s?"sky_day.bin":"sky.bin"),mA(s?"gi_day.bin":"gi.bin")]);xo=e,e._kc_threads(KC_THREADS);for(let[d,u,f]of[["sky",t,"_kc_sky"],["gi",n,"_kc_probes"]]){let g=e._malloc(u.length);So().set(u,g),e[f](g,u.length)||console.warn("bad",d),e._free(g)}We.has("gis")&&e._kc_gi_strength(parseFloat(We.get("gis"))),We.has("sharpen")&&e._kc_sharpen(parseFloat(We.get("sharpen"))),(We.has("ao")||We.has("aor"))&&e._kc_ao(parseFloat(We.get("ao")??"1"),parseFloat(We.get("aor")??"0")),yn(5,"\u8E0F\u5207\u3092\u7D44\u307F\u7ACB\u3066\u4E2D\uFF08three.js \u306E\u30B7\u30FC\u30F3\u306E\u30B3\u30FC\u30C9\u3092\u305D\u306E\u307E\u307E\u5B9F\u884C\uFF09"),await Gi();let i=["terrain","props","cars","train","textures"],{scene:r,animate:a}=await hA(async d=>{yn(5+(i.indexOf(d)+1)*8,"\u8E0F\u5207\u3092\u7D44\u307F\u7ACB\u3066\u4E2D: "+d),await Gi()});yn(40,"\u9802\u70B9\u3054\u3068\u306B\u5149\u3092\u5F53\u3066\u3066 WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Gi();let o=new yo(e),c=performance.now(),{movers:A,anim:l}=await dA(r,a,o,async(d,u)=>{performance.now()-c>60&&(yn(40+50*d/u),c=performance.now(),await Gi())});yn(92,"\u5F71\u3092\u8A08\u7B97\u4E2D"),await Gi(),e._kc_finish();let h=go[We.get("view")??"slope"]??go.slope;e._kc_view(h.x,h.z,h.yaw,h.pitch,h.hfov??70),yn(100,""),wu(e,a,A,l)}var Oi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,ArrowLeft:5,ArrowRight:6,ArrowUp:7,ArrowDown:8};function wu(s,e,t,n){let i=St("view"),r=i.getContext("2d"),a=document.createElement("canvas"),o=!!(a.getContext("webgl2")||a.getContext("webgl")),c=!1;navigator.gpu?.requestAdapter().then(G=>{c=!!G},()=>{});let A=St("engine"),l=0;document.body.classList.add("ready");let h=St("info"),d=[.25,.33,.4,.5,.6,.75,1],u=Number(We.get("scale")??0)||.5,f=0,g=!We.get("scale"),B=(()=>{try{return localStorage.getItem("kc_quality")}catch{return null}})(),p=We.has("quality")?We.get("quality")!=="0":B!=="0",C=()=>Math.min(2,window.devicePixelRatio||1),D=-1e9,m=.5;p&&(u=C());function E(G){p=G,u=G?C():m,f=performance.now();try{localStorage.setItem("kc_quality",G?"1":"0")}catch{}St("quality").textContent=G?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)",document.body.classList.toggle("quality",G)}E(p),St("quality").addEventListener("click",G=>{G.stopPropagation(),E(!p)});let S=new Set,R=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]);addEventListener("keydown",G=>{R.has(G.code)&&!G.metaKey&&!G.ctrlKey&&!G.altKey&&S.add(G.code)}),addEventListener("keyup",G=>S.delete(G.code)),addEventListener("blur",()=>S.clear()),addEventListener("mousemove",()=>{document.pointerLockElement===i&&(D=performance.now())}),addEventListener("pointermove",G=>{G.pointerType!=="mouse"&&(D=performance.now())});let x=We.get("perf")==="1";h.hidden=!x;let _=()=>{document.body.classList.remove("help"),i.requestPointerLock?.()};i.addEventListener("click",_),St("help").addEventListener("click",_),addEventListener("mousemove",G=>{document.pointerLockElement===i&&s._kc_look(G.movementX,G.movementY)}),addEventListener("keydown",G=>{if(!(G.metaKey||G.ctrlKey||G.altKey)){if(G.code in Oi){G.preventDefault(),s._kc_key(Oi[G.code],1);return}G.repeat||(G.code==="KeyR"?s._kc_restart():G.code==="KeyH"?document.body.classList.toggle("help"):G.code==="KeyF"?pA():G.code==="KeyP"?(x=!x,h.hidden=!x):G.code==="KeyT"?y():G.code==="KeyG"?E(!p):G.code==="Escape"&&document.body.classList.add("help"))}}),addEventListener("keyup",G=>{G.code in Oi&&s._kc_key(Oi[G.code],0)}),addEventListener("blur",()=>{for(let G of Object.values(Oi))s._kc_key(G,0)}),St("full").addEventListener("click",G=>{G.stopPropagation(),pA()});let w=We.get("tod")==="day";St("tod").textContent=w?"\u5915\u65B9\u306B\u3059\u308B (T)":"\u663C\u306B\u3059\u308B (T)";function y(){let G=new URLSearchParams(location.search);w?G.delete("tod"):G.set("tod","day");let O=G.toString();location.search=O?"?"+O:""}St("tod").addEventListener("click",G=>{G.stopPropagation(),y()});let M=new Map;i.addEventListener("pointerdown",G=>{G.pointerType!=="mouse"&&(M.set(G.pointerId,{x:G.clientX,y:G.clientY}),document.body.classList.remove("help"),M.size>=2&&s._kc_key(0,1))}),i.addEventListener("pointermove",G=>{let O=M.get(G.pointerId);O&&(s._kc_look((G.clientX-O.x)*1.6,(G.clientY-O.y)*1.6),O.x=G.clientX,O.y=G.clientY)});let b=G=>{M.delete(G.pointerId),M.size<2&&s._kc_key(0,0)};i.addEventListener("pointerup",b),i.addEventListener("pointercancel",b);let v=s._malloc(Math.max(1,t.length)*13*4),Q=new me,T=new me,I=G=>{for(let O=G;O;O=O.parent)if(!O.visible)return!0;return!1};function L(G){e(G);let O=gA(),he=v>>2;t.forEach((ae,Qe)=>{Q.copy(ae.mesh.matrixWorld),ae.instance>=0&&(ae.mesh.getMatrixAt(ae.instance,T),Q.multiply(T)),Q.multiply(ae.restInv);let we=Q.elements,ye=he+Qe*13;O[ye]=we[0],O[ye+1]=we[4],O[ye+2]=we[8],O[ye+3]=we[12],O[ye+4]=we[1],O[ye+5]=we[5],O[ye+6]=we[9],O[ye+7]=we[13],O[ye+8]=we[2],O[ye+9]=we[6],O[ye+10]=we[10],O[ye+11]=we[14],O[ye+12]=I(ae.mesh)?0:1}),s._kc_movers(v,t.length);for(let ae of n)s._kc_emissive(ae.id,ae.material.emissiveIntensity)}let U=We.has("time")?parseFloat(We.get("time")):0,F=performance.now(),H=40,k=null;function X(G){let O=Math.min(.1,(G-F)/1e3);F=G,U+=O,S.size&&(D=G),p&&(u=G-D<400?m:C());let he=Math.max(1,Math.round(Qo.clientWidth*u)),ae=Math.max(1,Math.round(Qo.clientHeight*u));(i.width!==he||i.height!==ae)&&(i.width=he,i.height=ae);let Qe=performance.now();L(U);let we=s._kc_frame(O,U,he,ae);(!k||k.width!==he||k.height!==ae)&&(k=new ImageData(he,ae)),k.data.set(So().subarray(we,we+he*ae*4)),r.putImageData(k,0,0);let ye=performance.now()-Qe;if(H=H*.9+ye*.1,g&&!p&&G-f>1500){let K=d.indexOf(u);H>45&&K>0?(u=d[K-1],f=G):H<22&&K<d.length-1&&(u=d[K+1],f=G),m=u}if(x){let K=s._kc_info()>>2,ve=gA();h.textContent=`${he}x${ae}  ${H.toFixed(1)} ms  ${KC_THREADS} threads  ${ve[K+1]} clusters  ${ve[K+2]} tris  x ${ve[K+4].toFixed(2)} z ${ve[K+5].toFixed(2)}  t ${U.toFixed(1)}  scene ${ve[K+9].toFixed(2)}M tris`}G-l>500&&(l=G,A.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KC_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${p?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${he}\xD7${ae} ${H.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${o?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${c?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),window.__frames=(window.__frames??0)+1,se?setTimeout(()=>X(performance.now()),1e3/se):requestAnimationFrame(X)}let se=parseFloat(We.get("fps")??"0");requestAnimationFrame(X)}Bu().catch(s=>{console.error(s),wA.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
