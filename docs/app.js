(()=>{var ao=1;var oo=3,Sn=0,Bs=1,se=2;var lo=1,Gr=2;var co=100;var ho=204,uo=205;var Mr=0,Sr=1,br=2,hs=3,Er=4,Tr=5,wr=6,Ar=7,Vr=0,fo=1,po=2;var Wr=1,Xr=2,qr=3,Yr=4,Zr=5,$r=6,Jr=7;var Kr=300;var mo=302;var ne=1e3,li=1001,Rr=1002,Cr=1003;var go=1006;var xo=1008;var _o=1009;var Qr=1015;var yo=1023;var vo=1028;var pi=2300,us=2301,as=2302,Ir=2303,Pr=2400,Lr=2401,Dr=2402;var Mo=0;var Jn="",Kt="srgb",Nr="srgb-linear",Ur="linear",os="srgb";var ls=7680;var So=519;var bo=35044;var ci=2e3,Fr=2001;function xl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _l(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ds(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}var La={},fs=null;function Eo(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ut(...s){s=Eo(s);let t="THREE."+s.shift();if(fs)fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ct(...s){s=Eo(s);let t="THREE."+s.shift();if(fs)fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function kn(...s){let t=s.join(" ");t in La||(La[t]=!0,Ut(...s))}var yl={[Mr]:Mr,[br]:wr,[Er]:Er,[hs]:Tr,[Sr]:Sr,[wr]:br,[Ar]:Ar,[Tr]:hs},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},te=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Da=1234567,To=Math.PI/180,jr=180/Math.PI;function bn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(te[s&255]+te[s>>8&255]+te[s>>16&255]+te[s>>24&255]+"-"+te[t&255]+te[t>>8&255]+"-"+te[t>>16&15|64]+te[t>>24&255]+"-"+te[e&63|128]+te[e>>8&255]+"-"+te[e>>16&255]+te[e>>24&255]+te[n&255]+te[n>>8&255]+te[n>>16&255]+te[n>>24&255]).toLowerCase()}function dt(s,t,e){return Math.max(t,Math.min(e,s))}function ta(s,t){return(s%t+t)%t}function vl(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Ml(s,t,e){return s!==t?(e-s)/(t-s):0}function ui(s,t,e){return(1-e)*s+e*t}function Sl(s,t,e,n){return ui(s,t,1-Math.exp(-e*n))}function bl(s,t=1){return t-Math.abs(ta(s,t*2)-t)}function El(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Tl(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function wl(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Al(s,t){return s+Math.random()*(t-s)}function Rl(s){return s*(.5-Math.random())}function Cl(s){s!==void 0&&(Da=s);let t=Da+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Il(s){return s*To}function Pl(s){return s*jr}function Ll(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Dl(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nl(s,t,e,n,i){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*h,a*l);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ea(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ao(s,t){if(t.constructor===Float32Array)return s;let e=ea(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ro(s,t){if(t.constructor===Float32Array)return s;let e=ea(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ln={DEG2RAD:To,RAD2DEG:jr,generateUUID:bn,clamp:dt,euclideanModulo:ta,mapLinear:vl,inverseLerp:Ml,lerp:ui,damp:Sl,pingpong:bl,smoothstep:El,smootherstep:Tl,randInt:wl,randFloat:Al,randFloatSpread:Rl,seededRandom:Cl,degToRad:Il,radToDeg:Pl,isPowerOfTwo:Ll,ceilPowerOfTwo:Dl,floorPowerOfTwo:wo,setQuaternionFromProperEuler:Nl,normalize:Ro,denormalize:Ao},ra=class ra{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ra.prototype.isVector2=!0;var G=ra,Ot=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(u!==m||c!==f||l!==d||h!==p){let x=c*f+l*d+h*p+u*m;x<0&&(f=-f,d=-d,p=-p,m=-m,x=-x);let g=1-a;if(x<.9995){let v=Math.acos(x),S=Math.sin(v);g=Math.sin(g*v)/S,a=Math.sin(a*v)/S,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+m*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+m*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},aa=class aa{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Na.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Na.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this.z=dt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this.z=dt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return js.copy(this).projectOnVector(t),this.sub(js)}reflect(t){return this.sub(js.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};aa.prototype.isVector3=!0;var L=aa,js=new L,Na=new Ot,oa=class oa{constructor(t,e,n,i,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],m=i[0],x=i[3],g=i[6],v=i[1],S=i[4],M=i[7],T=i[2],P=i[5],N=i[8];return r[0]=o*m+a*v+c*T,r[3]=o*x+a*S+c*P,r[6]=o*g+a*M+c*N,r[1]=l*m+h*v+u*T,r[4]=l*x+h*S+u*P,r[7]=l*g+h*M+u*N,r[2]=f*m+d*v+p*T,r[5]=f*x+d*S+p*P,r[8]=f*g+d*M+p*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tr.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tr.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oa.prototype.isMatrix3=!0;var st=oa,tr=new st,Ua=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fa=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ul(){let s={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===os&&(i.r=Ge(i.r),i.g=Ge(i.g),i.b=Ge(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===os&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?Ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Nr]:{primaries:t,whitePoint:n,transfer:Ur,toXYZ:Ua,fromXYZ:Fa,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:t,whitePoint:n,transfer:os,toXYZ:Ua,fromXYZ:Fa,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),s}var Me=Ul();function Ge(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Rn,ps=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rn===void 0&&(Rn=ds("canvas")),Rn.width=t.width,Rn.height=t.height;let i=Rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Rn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ge(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ge(e[n]/255)*255):e[n]=Ge(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fl=0,ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=bn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(er(i[o].image)):r.push(er(i[o]))}else r=er(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function er(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ps.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Ol=0,nr=new L,Ve=class s extends tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=li,i=li,r=go,o=xo,a=yo,c=_o,l=s.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ol++}),this.uuid=bn(),this.name="",this.source=new ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nr).x}get height(){return this.source.getSize(nr).y}get depth(){return this.source.getSize(nr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kr)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ne:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ne:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Kr;Ve.DEFAULT_ANISOTROPY=1;var la=class la{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],m=c[2],x=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,M=(d+1)/2,T=(g+1)/2,P=(h+f)/4,N=(u+m)/4,I=(p+x)/4;return S>M&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=P/n,r=N/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=P/i,r=I/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=N/r,i=I/r),this.set(n,i,r,e),this}let v=Math.sqrt((x-p)*(x-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=dt(this.x,t.x,e.x),this.y=dt(this.y,t.y,e.y),this.z=dt(this.z,t.z,e.z),this.w=dt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=dt(this.x,t,e),this.y=dt(this.y,t,e),this.z=dt(this.z,t,e),this.w=dt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};la.prototype.isVector4=!0;var Vn=la;var Os=class Os{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,p,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,m,x)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,p,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Os().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Cn.setFromMatrixColumn(t,0).length(),r=1/Cn.setFromMatrixColumn(t,1).length(),o=1/Cn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,m=l*u;e[0]=f-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,m=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bl,t,zl)}lookAt(t,e,n){let i=this.elements;return de.subVectors(t,e),de.lengthSq()===0&&(de.z=1),de.normalize(),$e.crossVectors(n,de),$e.lengthSq()===0&&(Math.abs(n.z)===1?de.x+=1e-4:de.z+=1e-4,de.normalize(),$e.crossVectors(n,de)),$e.normalize(),Hi.crossVectors(de,$e),i[0]=$e.x,i[4]=Hi.x,i[8]=de.x,i[1]=$e.y,i[5]=Hi.y,i[9]=de.y,i[2]=$e.z,i[6]=Hi.z,i[10]=de.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],m=n[6],x=n[10],g=n[14],v=n[3],S=n[7],M=n[11],T=n[15],P=i[0],N=i[4],I=i[8],C=i[12],y=i[1],_=i[5],w=i[9],A=i[13],b=i[2],E=i[6],R=i[10],D=i[14],F=i[3],U=i[7],B=i[11],z=i[15];return r[0]=o*P+a*y+c*b+l*F,r[4]=o*N+a*_+c*E+l*U,r[8]=o*I+a*w+c*R+l*B,r[12]=o*C+a*A+c*D+l*z,r[1]=h*P+u*y+f*b+d*F,r[5]=h*N+u*_+f*E+d*U,r[9]=h*I+u*w+f*R+d*B,r[13]=h*C+u*A+f*D+d*z,r[2]=p*P+m*y+x*b+g*F,r[6]=p*N+m*_+x*E+g*U,r[10]=p*I+m*w+x*R+g*B,r[14]=p*C+m*A+x*D+g*z,r[3]=v*P+S*y+M*b+T*F,r[7]=v*N+S*_+M*E+T*U,r[11]=v*I+S*w+M*R+T*B,r[15]=v*C+S*A+M*D+T*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],x=t[11],g=t[15],v=c*d-l*f,S=a*d-l*u,M=a*f-c*u,T=o*d-l*h,P=o*f-c*h,N=o*u-a*h;return e*(m*v-x*S+g*M)-n*(p*v-x*T+g*P)+i*(p*S-m*T+g*N)-r*(p*M-m*P+x*N)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+i*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],x=t[14],g=t[15],v=e*a-n*o,S=e*c-i*o,M=e*l-r*o,T=n*c-i*a,P=n*l-r*a,N=i*l-r*c,I=h*m-u*p,C=h*x-f*p,y=h*g-d*p,_=u*x-f*m,w=u*g-d*m,A=f*g-d*x,b=v*A-S*w+M*_+T*y-P*C+N*I;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=(a*A-c*w+l*_)*E,t[1]=(i*w-n*A-r*_)*E,t[2]=(m*N-x*P+g*T)*E,t[3]=(f*P-u*N-d*T)*E,t[4]=(c*y-o*A-l*C)*E,t[5]=(e*A-i*y+r*C)*E,t[6]=(x*M-p*N-g*S)*E,t[7]=(h*N-f*M+d*S)*E,t[8]=(o*w-a*y+l*I)*E,t[9]=(n*y-e*w-r*I)*E,t[10]=(p*P-m*M+g*v)*E,t[11]=(u*M-h*P-d*v)*E,t[12]=(a*C-o*_-c*I)*E,t[13]=(e*_-n*C+i*I)*E,t[14]=(m*S-p*T-x*v)*E,t[15]=(h*T-u*S+f*v)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,m=o*h,x=o*u,g=a*u,v=c*l,S=c*h,M=c*u,T=n.x,P=n.y,N=n.z;return i[0]=(1-(m+g))*T,i[1]=(d+M)*T,i[2]=(p-S)*T,i[3]=0,i[4]=(d-M)*P,i[5]=(1-(f+g))*P,i[6]=(x+v)*P,i[7]=0,i[8]=(p+S)*N,i[9]=(x-v)*N,i[10]=(1-(f+m))*N,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Cn.set(i[0],i[1],i[2]).length(),a=Cn.set(i[4],i[5],i[6]).length(),c=Cn.set(i[8],i[9],i[10]).length();r<0&&(o=-o),we.copy(this);let l=1/o,h=1/a,u=1/c;return we.elements[0]*=l,we.elements[1]*=l,we.elements[2]*=l,we.elements[4]*=h,we.elements[5]*=h,we.elements[6]*=h,we.elements[8]*=u,we.elements[9]*=u,we.elements[10]*=u,e.setFromRotationMatrix(we),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,i,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(c)p=r/(o-r),m=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Fr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),p,m;if(c)p=1/(o-r),m=o/(o-r);else if(a===ci)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Fr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Os.prototype.isMatrix4=!0;var ot=Os,Cn=new L,we=new ot,Bl=new L(0,0,0),zl=new L(1,1,1),$e=new L,Hi=new L,de=new L,Oa=new ot,Ba=new Ot,Qt=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ba.setFromEuler(this),this.setFromQuaternion(Ba,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hl=0,za=new L,In=new Ot,Oe=new ot,ki=new L,ni=new L,kl=new L,Gl=new Ot,Ha=new L(1,0,0),ka=new L(0,1,0),Ga=new L(0,0,1),Va={type:"added"},Vl={type:"removed"},Pn={type:"childadded",child:null},ir={type:"childremoved",child:null},Ne=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Qt,n=new Ot,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new st}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return In.setFromAxisAngle(t,e),this.quaternion.multiply(In),this}rotateOnWorldAxis(t,e){return In.setFromAxisAngle(t,e),this.quaternion.premultiply(In),this}rotateX(t){return this.rotateOnAxis(Ha,t)}rotateY(t){return this.rotateOnAxis(ka,t)}rotateZ(t){return this.rotateOnAxis(Ga,t)}translateOnAxis(t,e){return za.copy(t).applyQuaternion(this.quaternion),this.position.add(za.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ha,t)}translateY(t){return this.translateOnAxis(ka,t)}translateZ(t){return this.translateOnAxis(Ga,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ki.copy(t):ki.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oe.lookAt(ni,ki,this.up):Oe.lookAt(ki,ni,this.up),this.quaternion.setFromRotationMatrix(Oe),i&&(Oe.extractRotation(i.matrixWorld),In.setFromRotationMatrix(Oe),this.quaternion.premultiply(In.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Va),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vl),ir.child=t,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oe.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Va),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,t,kl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,Gl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Co={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Je={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function sr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var j=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=ta(t,1),e=dt(e,0,1),n=dt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=sr(o,r,t+1/3),this.g=sr(o,r,t),this.b=sr(o,r,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kt){let n=Co[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ge(t.r),this.g=Ge(t.g),this.b=Ge(t.b),this}copyLinearToSRGB(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kt){return Me.workingToColorSpace(ee.copy(this),t),Math.round(dt(ee.r*255,0,255))*65536+Math.round(dt(ee.g*255,0,255))*256+Math.round(dt(ee.b*255,0,255))}getHexString(t=Kt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(ee.copy(this),e);let n=ee.r,i=ee.g,r=ee.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(ee.copy(this),e),t.r=ee.r,t.g=ee.g,t.b=ee.b,t}getStyle(t=Kt){Me.workingToColorSpace(ee.copy(this),t);let e=ee.r,n=ee.g,i=ee.b;return t!==Kt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Je),this.setHSL(Je.h+t,Je.s+e,Je.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Je),t.getHSL(Gi);let n=ui(Je.h,Gi.h,e),i=ui(Je.s,Gi.s,e),r=ui(Je.l,Gi.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ee=new j;j.NAMES=Co;var mi=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ae=new L,Be=new L,rr=new L,ze=new L,Ln=new L,Dn=new L,Wa=new L,ar=new L,or=new L,lr=new L,cr=new Vn,hr=new Vn,ur=new Vn,je=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ae.subVectors(t,e),i.cross(Ae);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ae.subVectors(i,e),Be.subVectors(n,e),rr.subVectors(t,e);let o=Ae.dot(Ae),a=Ae.dot(Be),c=Ae.dot(rr),l=Be.dot(Be),h=Be.dot(rr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ze)===null?!1:ze.x>=0&&ze.y>=0&&ze.x+ze.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,ze)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ze.x),c.addScaledVector(o,ze.y),c.addScaledVector(a,ze.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return cr.setScalar(0),hr.setScalar(0),ur.setScalar(0),cr.fromBufferAttribute(t,e),hr.fromBufferAttribute(t,n),ur.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(cr,r.x),o.addScaledVector(hr,r.y),o.addScaledVector(ur,r.z),o}static isFrontFacing(t,e,n,i){return Ae.subVectors(n,e),Be.subVectors(t,e),Ae.cross(Be).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ae.subVectors(this.c,this.b),Be.subVectors(this.a,this.b),Ae.cross(Be).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ln.subVectors(i,n),Dn.subVectors(r,n),ar.subVectors(t,n);let c=Ln.dot(ar),l=Dn.dot(ar);if(c<=0&&l<=0)return e.copy(n);or.subVectors(t,i);let h=Ln.dot(or),u=Dn.dot(or);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Ln,o);lr.subVectors(t,r);let d=Ln.dot(lr),p=Dn.dot(lr);if(p>=0&&d<=p)return e.copy(r);let m=d*l-c*p;if(m<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Dn,a);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Wa.subVectors(r,i),a=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(Wa,a);let g=1/(x+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(Ln,o).addScaledVector(Dn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ue=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Re.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Re.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Re.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Re):Re.fromBufferAttribute(r,o),Re.applyMatrix4(t.matrixWorld),this.expandByPoint(Re);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vi.copy(n.boundingBox)),Vi.applyMatrix4(t.matrixWorld),this.union(Vi)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Re),Re.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ii),Wi.subVectors(this.max,ii),Nn.subVectors(t.a,ii),Un.subVectors(t.b,ii),Fn.subVectors(t.c,ii),Ke.subVectors(Un,Nn),Qe.subVectors(Fn,Un),mn.subVectors(Nn,Fn);let e=[0,-Ke.z,Ke.y,0,-Qe.z,Qe.y,0,-mn.z,mn.y,Ke.z,0,-Ke.x,Qe.z,0,-Qe.x,mn.z,0,-mn.x,-Ke.y,Ke.x,0,-Qe.y,Qe.x,0,-mn.y,mn.x,0];return!dr(e,Nn,Un,Fn,Wi)||(e=[1,0,0,0,1,0,0,0,1],!dr(e,Nn,Un,Fn,Wi))?!1:(Xi.crossVectors(Ke,Qe),e=[Xi.x,Xi.y,Xi.z],dr(e,Nn,Un,Fn,Wi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Re).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Re).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(He[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),He[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),He[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),He[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),He[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),He[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),He[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),He[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(He),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},He=[new L,new L,new L,new L,new L,new L,new L,new L],Re=new L,Vi=new Ue,Nn=new L,Un=new L,Fn=new L,Ke=new L,Qe=new L,mn=new L,ii=new L,Wi=new L,Xi=new L,gn=new L;function dr(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gn.fromArray(s,r);let a=i.x*Math.abs(gn.x)+i.y*Math.abs(gn.y)+i.z*Math.abs(gn.z),c=t.dot(gn),l=e.dot(gn),h=n.dot(gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var zt=new L,qi=new G,Wl=0,Lt=class extends tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wl++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bo,this.updateRanges=[],this.gpuType=Qr,this.version=0,this._normalizationScale=t!==void 0?ea(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qi.fromBufferAttribute(this,e),qi.applyMatrix3(t),this.setXY(e,qi.x,qi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix3(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix4(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyNormalMatrix(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.transformDirection(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ao(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ro(t,this.array)}};var xs=class extends Lt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _s=class extends Lt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tt=class extends Lt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xl=new Ue,si=new L,fr=new L,_n=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xl.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;si.subVectors(t,this.center);let e=si.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(si,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(si.copy(t.center).add(fr)),this.expandByPoint(si.copy(t.center).sub(fr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ql=0,ve=new ot,pr=new Ne,On=new L,fe=new Ue,ri=new Ue,qt=new L,gt=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xl(t)?_s:xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ve.makeRotationFromQuaternion(t),this.applyMatrix4(ve),this}rotateX(t){return ve.makeRotationX(t),this.applyMatrix4(ve),this}rotateY(t){return ve.makeRotationY(t),this.applyMatrix4(ve),this}rotateZ(t){return ve.makeRotationZ(t),this.applyMatrix4(ve),this}translate(t,e,n){return ve.makeTranslation(t,e,n),this.applyMatrix4(ve),this}scale(t,e,n){return ve.makeScale(t,e,n),this.applyMatrix4(ve),this}lookAt(t){return pr.lookAt(t),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fe.setFromBufferAttribute(r),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,fe.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,fe.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(fe.min),this.boundingBox.expandByPoint(fe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(fe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ri.setFromBufferAttribute(a),this.morphTargetsRelative?(qt.addVectors(fe.min,ri.min),fe.expandByPoint(qt),qt.addVectors(fe.max,ri.max),fe.expandByPoint(qt)):(fe.expandByPoint(ri.min),fe.expandByPoint(ri.max))}fe.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)qt.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(qt));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)qt.fromBufferAttribute(a,l),c&&(On.fromBufferAttribute(t,l),qt.add(On)),i=Math.max(i,n.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let h=new L,u=new L,f=new L,d=new G,p=new G,m=new G,x=new L,g=new L;function v(C,y,_){l[C]=l[y]=l[_]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,y),f.fromBufferAttribute(n,_),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,y),m.fromBufferAttribute(r,_),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(w),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(w),a[C].add(x),a[y].add(x),a[_].add(x),c[C].add(g),c[y].add(g),c[_].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,y=S.length;C<y;++C){let _=S[C],w=_.start,A=_.count;for(let b=w,E=w+A;b<E;b+=3)v(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let M=new L,T=new L,P=new L,N=new L;function I(C){P.fromBufferAttribute(i,C),N.copy(P);let y=a[C];M.copy(y),M.sub(P.multiplyScalar(P.dot(y))).normalize(),T.crossVectors(N,y);let w=T.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,w)}for(let C=0,y=n.count;C<y;++C)l[C]&&I(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Lt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qt.fromBufferAttribute(t,e),qt.normalize(),t.setXYZ(e,qt.x,qt.y,qt.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let m=0,x=c.length;m<x;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Lt(f,h,u)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mr=new L,Yl=new L,Zl=new st,ys=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=mr.subVectors(n,e).cross(Yl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(mr),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Zl.getNormalMatrix(t),i=this.coplanarPoint(mr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$l=0,gi=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$l++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=lo,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ho,this.blendDst=uo,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new j(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=So,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new j().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ys().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new G().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ke=new L,gr=new L,Yi=new L,Zi=new L,vs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ke)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ke.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ke.copy(this.origin).addScaledVector(this.direction,e),ke.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){gr.copy(t).add(e).multiplyScalar(.5),Yi.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(gr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Yi),a=Zi.dot(this.direction),c=-Zi.dot(Yi),l=Zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(gr).addScaledVector(Yi,f),d}intersectSphere(t,e){if(t.radius<0)return null;ke.subVectors(t.center,this.origin);let n=ke.dot(this.direction),i=ke.dot(ke)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ke)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,x=e.z-o.z,g=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(c),T=Math.abs(l),P=Math.abs(h),N,I,C,y,_,w,A,b,E,R,D,F;if(M>=T&&M>=P?(C=c,w=u,E=p,F=g,c>=0?(N=l,I=h,y=f,_=d,A=m,b=x,R=v,D=S):(N=h,I=l,y=d,_=f,A=x,b=m,R=S,D=v)):T>=P?(C=l,w=f,E=m,F=v,l>=0?(N=h,I=c,y=d,_=u,A=x,b=p,R=S,D=g):(N=c,I=h,y=u,_=d,A=p,b=x,R=g,D=S)):(C=h,w=d,E=x,F=S,h>=0?(N=c,I=l,y=u,_=f,A=p,b=m,R=g,D=v):(N=l,I=c,y=f,_=u,A=m,b=p,R=v,D=g)),C===0)return null;let U=N/C,B=I/C,z=1/C,V=y-U*w,J=_-B*w,ct=A-U*E,Q=b-B*E,yt=R-U*F,At=D-B*F,Et=yt*Q-At*ct,Nt=V*At-J*yt,Ft=ct*J-Q*V;if(i){if(Et<0||Nt<0||Ft<0)return null}else if((Et<0||Nt<0||Ft<0)&&(Et>0||Nt>0||Ft>0))return null;let ye=Et+Nt+Ft;if(ye===0)return null;let et=z*(Et*w+Nt*E+Ft*F);return(ye>0?et<0:et>0)?null:this.at(et/ye,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new j(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xa=new ot,xn=new vs,$i=new _n,qa=new L,Ji=new L,Ki=new L,Qi=new L,xr=new L,ji=new L,Ya=new L,ts=new L,it=class extends Ne{constructor(t=new gt,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){ji.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(xr.fromBufferAttribute(u,t),o?ji.addScaledVector(xr,h):ji.addScaledVector(xr.sub(e),h))}e.add(ji)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$i.copy(n.boundingSphere),$i.applyMatrix4(r),xn.copy(t.ray).recast(t.near),!($i.containsPoint(xn.origin)===!1&&(xn.intersectSphere($i,qa)===null||xn.origin.distanceToSquared(qa)>(t.far-t.near)**2))&&(Xa.copy(r).invert(),xn.copy(t.ray).applyMatrix4(Xa),!(n.boundingBox!==null&&xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xn)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let M=v,T=S;M<T;M+=3){let P=a.getX(M),N=a.getX(M+1),I=a.getX(M+2);i=es(this,g,t,n,l,h,u,P,N,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let v=a.getX(x),S=a.getX(x+1),M=a.getX(x+2);i=es(this,o,t,n,l,h,u,v,S,M),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let x=f[p],g=o[x.materialIndex],v=Math.max(x.start,d.start),S=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=v,T=S;M<T;M+=3){let P=M,N=M+1,I=M+2;i=es(this,g,t,n,l,h,u,P,N,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let p=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=p,g=m;x<g;x+=3){let v=x,S=x+1,M=x+2;i=es(this,o,t,n,l,h,u,v,S,M),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Jl(s,t,e,n,i,r,o,a){let c;if(t.side===Bs?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Sn,a),c===null)return null;ts.copy(a),ts.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ts);return l<e.near||l>e.far?null:{distance:l,point:ts.clone(),object:s}}function es(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Ji),s.getVertexPosition(c,Ki),s.getVertexPosition(l,Qi);let h=Jl(s,t,e,n,Ji,Ki,Qi,Ya);if(h){let u=new L;je.getBarycoord(Ya,Ji,Ki,Qi,u),i&&(h.uv=je.getInterpolatedAttribute(i,a,c,l,u,new G)),r&&(h.uv1=je.getInterpolatedAttribute(r,a,c,l,u,new G)),o&&(h.normal=je.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};je.getNormal(Ji,Ki,Qi,f.normal),h.face=f,h.barycoord=u}return h}var Ms=class extends Ve{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Cr,h=Cr,u,f){super(null,o,a,c,l,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Lt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Bn=new ot,Za=new ot,ns=[],$a=new Ue,Kl=new ot,ai=new it,oi=new _n,Ce=class extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Kl)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ue),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bn),$a.copy(t.boundingBox).applyMatrix4(Bn),this.boundingBox.union($a)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bn),oi.copy(t.boundingSphere).applyMatrix4(Bn),this.boundingSphere.union(oi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ai.geometry=this.geometry,ai.material=this.material,ai.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oi.copy(this.boundingSphere),oi.applyMatrix4(n),t.ray.intersectsSphere(oi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bn),Za.multiplyMatrices(n,Bn),ai.matrixWorld=Za,ai.raycast(t,ns);for(let o=0,a=ns.length;o<a;o++){let c=ns[o];c.instanceId=r,c.object=this,e.push(c)}ns.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(i*this.count),i,this.count,vo,Qr));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var xi=class extends Ve{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nt=class s extends gt{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function p(m,x,g,v,S,M,T,P,N,I,C){let y=M/N,_=T/I,w=M/2,A=T/2,b=P/2,E=N+1,R=I+1,D=0,F=0,U=new L;for(let B=0;B<R;B++){let z=B*_-A;for(let V=0;V<E;V++){let J=V*y-w;U[m]=J*v,U[x]=z*S,U[g]=b,l.push(U.x,U.y,U.z),U[m]=0,U[x]=0,U[g]=P>0?1:-1,h.push(U.x,U.y,U.z),u.push(V/N),u.push(1-B/I),D+=1}}for(let B=0;B<I;B++)for(let z=0;z<N;z++){let V=f+z+E*B,J=f+z+E*(B+1),ct=f+(z+1)+E*(B+1),Q=f+(z+1)+E*B;c.push(V,J,Q),c.push(J,ct,Q),F+=6}a.addGroup(d,F,C),d+=F,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qn=class s extends gt{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,m=i+1,x=new L,g=new L;for(let v=0;v<=p;v++){let S=0,M=0,T=0,P=0;if(v<=n){let C=v/n,y=C*Math.PI/2;M=-h-t*Math.cos(y),T=t*Math.sin(y),P=-t*Math.cos(y),S=C*u}else if(v<=n+r){let C=(v-n)/r;M=-h+C*e,T=t,P=0,S=u+C*f}else{let C=(v-n-r)/n,y=C*Math.PI/2;M=h+t*Math.sin(y),T=t*Math.cos(y),P=t*Math.sin(y),S=u+f+C*u}let N=Math.max(0,Math.min(1,S/d)),I=0;v===0?I=.5/i:v===p&&(I=-.5/i);for(let C=0;C<=i;C++){let y=C/i,_=y*Math.PI*2,w=Math.sin(_),A=Math.cos(_);g.x=-T*A,g.y=M,g.z=T*w,a.push(g.x,g.y,g.z),x.set(-T*A,P,T*w),x.normalize(),c.push(x.x,x.y,x.z),l.push(y+I,N)}if(v>0){let C=(v-1)*m;for(let y=0;y<i;y++){let _=C+y,w=C+y+1,A=v*m+y,b=v*m+y+1;o.push(_,w,A),o.push(w,b,A)}}}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},We=class s extends gt{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new G;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},St=class s extends gt{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],x=n/2,g=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function v(){let M=new L,T=new L,P=0,N=(e-t)/n;for(let I=0;I<=r;I++){let C=[],y=I/r,_=y*(e-t)+t;for(let w=0;w<=i;w++){let A=w/i,b=A*c+a,E=Math.sin(b),R=Math.cos(b);T.x=_*E,T.y=-y*n+x,T.z=_*R,u.push(T.x,T.y,T.z),M.set(E,N,R).normalize(),f.push(M.x,M.y,M.z),d.push(A,1-y),C.push(p++)}m.push(C)}for(let I=0;I<i;I++)for(let C=0;C<r;C++){let y=m[C][I],_=m[C+1][I],w=m[C+1][I+1],A=m[C][I+1];(t>0||C!==0)&&(h.push(y,_,A),P+=3),(e>0||C!==r-1)&&(h.push(_,w,A),P+=3)}l.addGroup(g,P,0),g+=P}function S(M){let T=p,P=new G,N=new L,I=0,C=M===!0?t:e,y=M===!0?1:-1;for(let w=1;w<=i;w++)u.push(0,x*y,0),f.push(0,y,0),d.push(.5,.5),p++;let _=p;for(let w=0;w<=i;w++){let b=w/i*c+a,E=Math.cos(b),R=Math.sin(b);N.x=C*R,N.y=x*y,N.z=C*E,u.push(N.x,N.y,N.z),f.push(0,y,0),P.x=E*.5+.5,P.y=R*.5*y+.5,d.push(P.x,P.y),p++}for(let w=0;w<i;w++){let A=T+w,b=_+w;M===!0?h.push(b,b+1,A):h.push(b+1,b,A),I+=3}l.addGroup(g,I,M===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var pe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ut("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new G:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new ot;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(dt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(dt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yn=class extends pe{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new G){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ss=class extends Yn{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function na(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ja=new L,Ka=new L,_r=new na,yr=new na,vr=new na,en=class extends pe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Ka.subVectors(i[0],i[1]).add(i[0]),l=Ka);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ja.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),_r.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,m,x),yr.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,m,x),vr.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,m,x)}else this.curveType==="catmullrom"&&(_r.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yr.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),vr.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(_r.calc(c),yr.calc(c),vr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qa(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Ql(s,t){let e=1-s;return e*e*t}function jl(s,t){return 2*(1-s)*s*t}function tc(s,t){return s*s*t}function di(s,t,e,n){return Ql(s,t)+jl(s,e)+tc(s,n)}function ec(s,t){let e=1-s;return e*e*e*t}function nc(s,t){let e=1-s;return 3*e*e*s*t}function ic(s,t){return 3*(1-s)*s*s*t}function sc(s,t){return s*s*s*t}function fi(s,t,e,n,i){return ec(s,t)+nc(s,e)+ic(s,n)+sc(s,i)}var _i=class extends pe{constructor(t=new G,e=new G,n=new G,i=new G){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fi(t,i.x,r.x,o.x,a.x),fi(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bs=class extends pe{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(fi(t,i.x,r.x,o.x,a.x),fi(t,i.y,r.y,o.y,a.y),fi(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yi=class extends pe{constructor(t=new G,e=new G){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Es=class extends pe{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vi=class extends pe{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(di(t,i.x,r.x,o.x),di(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mi=class extends pe{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(di(t,i.x,r.x,o.x),di(t,i.y,r.y,o.y),di(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Si=class extends pe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new G){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Qa(a,c.x,l.x,h.x,u.x),Qa(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new G().fromArray(i))}return this}},Ts=Object.freeze({__proto__:null,ArcCurve:Ss,CatmullRomCurve3:en,CubicBezierCurve:_i,CubicBezierCurve3:bs,EllipseCurve:Yn,LineCurve:yi,LineCurve3:Es,QuadraticBezierCurve:vi,QuadraticBezierCurve3:Mi,SplineCurve:Si}),ws=class extends pe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ts[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ts[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},bi=class extends ws{constructor(t){super(),this.type="Path",this.currentPoint=new G,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yi(this.currentPoint.clone(),new G(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new vi(this.currentPoint.clone(),new G(t,e),new G(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new _i(this.currentPoint.clone(),new G(t,e),new G(n,i),new G(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Si(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Yn(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kt=class extends bi{constructor(t){super(t),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new bi().fromJSON(i))}return this}};function rc(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Io(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=hc(s,t,r,e)),s.length>80*e){a=s[0],c=s[1];let h=a,u=c;for(let f=e;f<i;f+=e){let d=s[f],p=s[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Ei(r,o,e,a,c,l,0),o}function Io(s,t,e,n,i){let r;if(i===Mc(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ja(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ja(o/n|0,s[o],s[o+1],r);return r&&Zn(r,r.next)&&(wi(r),r=r.next),r}function yn(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zn(e,e.next)||Pt(e.prev,e,e.next)===0)){if(wi(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ei(s,t,e,n,i,r,o){if(!s)return;!o&&r&&mc(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?oc(s,n,i,r):ac(s)){t.push(c.i,s.i,l.i),wi(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=lc(yn(s),t),Ei(s,t,e,n,i,r,2)):o===2&&cc(s,t,e,n,i,r):Ei(yn(s),t,e,n,i,r,1);break}}}function ac(s){let t=s.prev,e=s,n=s.next;if(Pt(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&hi(i,a,r,c,o,l,p.x,p.y)&&Pt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function oc(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Pt(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),m=Math.max(a,c,l),x=Math.max(h,u,f),g=Or(d,p,t,e,n),v=Or(m,x,t,e,n),S=s.prevZ,M=s.nextZ;for(;S&&S.z>=g&&M&&M.z<=v;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&hi(a,h,c,u,l,f,S.x,S.y)&&Pt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==i&&M!==o&&hi(a,h,c,u,l,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=m&&S.y>=p&&S.y<=x&&S!==i&&S!==o&&hi(a,h,c,u,l,f,S.x,S.y)&&Pt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=m&&M.y>=p&&M.y<=x&&M!==i&&M!==o&&hi(a,h,c,u,l,f,M.x,M.y)&&Pt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function lc(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Zn(n,i)&&Lo(n,e,e.next,i)&&Ti(n,i)&&Ti(i,n)&&(t.push(n.i,e.i,i.i),wi(e),wi(e.next),e=s=i),e=e.next}while(e!==s);return yn(e)}function cc(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_c(o,a)){let c=Do(o,a);o=yn(o,o.next),c=yn(c,c.next),Ei(o,t,e,n,i,r,0),Ei(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function hc(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Io(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(xc(l))}i.sort(uc);for(let r=0;r<i.length;r++)e=dc(i[r],e);return e}function uc(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function dc(s,t){let e=fc(s,t);if(!e)return t;let n=Do(e,s);return yn(n,n.next),yn(e,e.next)}function fc(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Zn(s,e))return e;do{if(Zn(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Po(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Ti(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&pc(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function pc(s,t){return Pt(s.prev,s,t.prev)<0&&Pt(t.next,s,s.next)<0}function mc(s,t,e,n){let i=s;do i.z===0&&(i.z=Or(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,gc(i)}function gc(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Or(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function xc(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Po(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function hi(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Po(s,t,e,n,i,r,o,a)}function _c(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!yc(s,t)&&(Ti(s,t)&&Ti(t,s)&&vc(s,t)&&(Pt(s.prev,s,t.prev)||Pt(s,t.prev,t))||Zn(s,t)&&Pt(s.prev,s,s.next)>0&&Pt(t.prev,t,t.next)>0)}function Pt(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zn(s,t){return s.x===t.x&&s.y===t.y}function Lo(s,t,e,n){let i=ss(Pt(s,t,e)),r=ss(Pt(s,t,n)),o=ss(Pt(e,n,s)),a=ss(Pt(e,n,t));return!!(i!==r&&o!==a||i===0&&is(s,e,t)||r===0&&is(s,n,t)||o===0&&is(e,s,n)||a===0&&is(e,t,n))}function is(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ss(s){return s>0?1:s<0?-1:0}function yc(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Lo(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ti(s,t){return Pt(s.prev,s,s.next)<0?Pt(s,t,s.next)>=0&&Pt(s,s.prev,t)>=0:Pt(s,t,s.prev)<0||Pt(s,s.next,t)<0}function vc(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Do(s,t){let e=Br(s.i,s.x,s.y),n=Br(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ja(s,t,e,n){let i=Br(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wi(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Br(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Mc(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var zr=class{static triangulate(t,e,n=2){return rc(t,e,n)}},De=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];to(t),eo(n,t);let o=t.length;e.forEach(to);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,eo(n,e[c]);let a=zr.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function to(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function eo(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ie=class s extends gt{constructor(t=new kt([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new tt(i,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Sc,S,M=!1,T,P,N,I;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let H=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,H),P=new L,N=new L,I=new L}f||(x=0,d=0,p=0,m=0);let C=a.extractPoints(l),y=C.shape,_=C.holes;if(!De.isClockWise(y)){y=y.reverse();for(let H=0,q=_.length;H<q;H++){let k=_[H];De.isClockWise(k)&&(_[H]=k.reverse())}}function A(H){let k=10000000000000001e-36,Z=H[0];for(let $=1;$<=H.length;$++){let pt=$%H.length,ht=H[pt],bt=ht.x-Z.x,It=ht.y-Z.y,Gt=bt*bt+It*It,he=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs(Z.x),Math.abs(Z.y)),pn=k*he*he;if(Gt<=pn){H.splice(pt,1),$--;continue}Z=ht}}A(y),_.forEach(A);let b=_.length,E=y;for(let H=0;H<b;H++){let q=_[H];y=y.concat(q)}function R(H,q,k){return q||Ct("ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(q,k)}let D=y.length;function F(H,q,k){let Z,$,pt,ht=H.x-q.x,bt=H.y-q.y,It=k.x-H.x,Gt=k.y-H.y,he=ht*ht+bt*bt,pn=ht*Gt-bt*It;if(Math.abs(pn)>Number.EPSILON){let ue=Math.sqrt(he),Aa=Math.sqrt(It*It+Gt*Gt),Ra=q.x-bt/ue,Ca=q.y+ht/ue,ml=k.x-Gt/Aa,gl=k.y+It/Aa,Ia=((ml-Ra)*Gt-(gl-Ca)*It)/(ht*Gt-bt*It);Z=Ra+ht*Ia-H.x,$=Ca+bt*Ia-H.y;let Pa=Z*Z+$*$;if(Pa<=2)return new G(Z,$);pt=Math.sqrt(Pa/2)}else{let ue=!1;ht>Number.EPSILON?It>Number.EPSILON&&(ue=!0):ht<-Number.EPSILON?It<-Number.EPSILON&&(ue=!0):Math.sign(bt)===Math.sign(Gt)&&(ue=!0),ue?(Z=-bt,$=ht,pt=Math.sqrt(he)):(Z=ht,$=bt,pt=Math.sqrt(he/2))}return new G(Z/pt,$/pt)}let U=[];for(let H=0,q=E.length,k=q-1,Z=H+1;H<q;H++,k++,Z++)k===q&&(k=0),Z===q&&(Z=0),U[H]=F(E[H],E[k],E[Z]);let B=[],z,V=U.concat();for(let H=0,q=b;H<q;H++){let k=_[H];z=[];for(let Z=0,$=k.length,pt=$-1,ht=Z+1;Z<$;Z++,pt++,ht++)pt===$&&(pt=0),ht===$&&(ht=0),z[Z]=F(k[Z],k[pt],k[ht]);B.push(z),V=V.concat(z)}let J;if(x===0)J=De.triangulateShape(E,_);else{let H=[],q=[];for(let k=0;k<x;k++){let Z=k/x,$=d*Math.cos(Z*Math.PI/2),pt=p*Math.sin(Z*Math.PI/2)+m;for(let ht=0,bt=E.length;ht<bt;ht++){let It=R(E[ht],U[ht],pt);Nt(It.x,It.y,-$),Z===0&&H.push(It)}for(let ht=0,bt=b;ht<bt;ht++){let It=_[ht];z=B[ht];let Gt=[];for(let he=0,pn=It.length;he<pn;he++){let ue=R(It[he],z[he],pt);Nt(ue.x,ue.y,-$),Z===0&&Gt.push(ue)}Z===0&&q.push(Gt)}}J=De.triangulateShape(H,q)}let ct=J.length,Q=p+m;for(let H=0;H<D;H++){let q=f?R(y[H],V[H],Q):y[H];M?(N.copy(T.normals[0]).multiplyScalar(q.x),P.copy(T.binormals[0]).multiplyScalar(q.y),I.copy(S[0]).add(N).add(P),Nt(I.x,I.y,I.z)):Nt(q.x,q.y,0)}for(let H=1;H<=h;H++)for(let q=0;q<D;q++){let k=f?R(y[q],V[q],Q):y[q];M?(N.copy(T.normals[H]).multiplyScalar(k.x),P.copy(T.binormals[H]).multiplyScalar(k.y),I.copy(S[H]).add(N).add(P),Nt(I.x,I.y,I.z)):Nt(k.x,k.y,u/h*H)}for(let H=x-1;H>=0;H--){let q=H/x,k=d*Math.cos(q*Math.PI/2),Z=p*Math.sin(q*Math.PI/2)+m;for(let $=0,pt=E.length;$<pt;$++){let ht=R(E[$],U[$],Z);Nt(ht.x,ht.y,u+k)}for(let $=0,pt=_.length;$<pt;$++){let ht=_[$];z=B[$];for(let bt=0,It=ht.length;bt<It;bt++){let Gt=R(ht[bt],z[bt],Z);M?Nt(Gt.x,Gt.y+S[h-1].y,S[h-1].x+k):Nt(Gt.x,Gt.y,u+k)}}}yt(),At();function yt(){let H=i.length/3;if(f){let q=0,k=D*q;for(let Z=0;Z<ct;Z++){let $=J[Z];Ft($[2]+k,$[1]+k,$[0]+k)}q=h+x*2,k=D*q;for(let Z=0;Z<ct;Z++){let $=J[Z];Ft($[0]+k,$[1]+k,$[2]+k)}}else{for(let q=0;q<ct;q++){let k=J[q];Ft(k[2],k[1],k[0])}for(let q=0;q<ct;q++){let k=J[q];Ft(k[0]+D*h,k[1]+D*h,k[2]+D*h)}}n.addGroup(H,i.length/3-H,0)}function At(){let H=i.length/3,q=0;Et(E,q),q+=E.length;for(let k=0,Z=_.length;k<Z;k++){let $=_[k];Et($,q),q+=$.length}n.addGroup(H,i.length/3-H,1)}function Et(H,q){let k=H.length;for(;--k>=0;){let Z=k,$=k-1;$<0&&($=H.length-1);for(let pt=0,ht=h+x*2;pt<ht;pt++){let bt=D*pt,It=D*(pt+1),Gt=q+Z+bt,he=q+$+bt,pn=q+$+It,ue=q+Z+It;ye(Gt,he,pn,ue)}}}function Nt(H,q,k){c.push(H),c.push(q),c.push(k)}function Ft(H,q,k){et(H),et(q),et(k);let Z=i.length/3,$=v.generateTopUV(n,i,Z-3,Z-2,Z-1);Rt($[0]),Rt($[1]),Rt($[2])}function ye(H,q,k,Z){et(H),et(q),et(Z),et(q),et(k),et(Z);let $=i.length/3,pt=v.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);Rt(pt[0]),Rt(pt[1]),Rt(pt[3]),Rt(pt[1]),Rt(pt[2]),Rt(pt[3])}function et(H){i.push(c[H*3+0]),i.push(c[H*3+1]),i.push(c[H*3+2])}function Rt(H){r.push(H.x),r.push(H.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bc(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ts[i.type]().fromJSON(i)),new s(n,t.options)}},Sc={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new G(r,o),new G(a,c),new G(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-u),new G(f,1-p),new G(m,1-g)]:[new G(a,1-c),new G(h,1-u),new G(d,1-p),new G(x,1-g)]}};function bc(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vn=class s extends gt{constructor(t=[new G(0,-.5),new G(.5,0),new G(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=dt(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,f=new G,d=new L,p=new L,m=new L,x=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:x=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,d.x=g*1,d.y=-x,d.z=g*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(p)}for(let v=0;v<=e;v++){let S=n+v*h*i,M=Math.sin(S),T=Math.cos(S);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*M,u.y=t[P].y,u.z=t[P].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=P/(t.length-1),a.push(f.x,f.y);let N=c[3*P+0]*M,I=c[3*P+1],C=c[3*P+0]*T;l.push(N,I,C)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let M=S+v*t.length,T=M,P=M+t.length,N=M+t.length+1,I=M+1;r.push(T,P,I),r.push(N,I,P)}this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("uv",new tt(a,2)),this.setAttribute("normal",new tt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var vt=class s extends gt{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],m=[],x=[];for(let g=0;g<h;g++){let v=g*f-o;for(let S=0;S<l;S++){let M=S*u-r;p.push(M,-v,0),m.push(0,0,1),x.push(S/a),x.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){let S=v+l*g,M=v+l*(g+1),T=v+1+l*(g+1),P=v+1+l*g;d.push(S,M,P),d.push(M,T,P)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ai=class s extends gt{constructor(t=new kt([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(i,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function l(h){let u=i.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;De.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,g=p.length;x<g;x++){let v=p[x];De.isClockWise(v)===!0&&(p[x]=v.reverse())}let m=De.triangulateShape(d,p);for(let x=0,g=p.length;x<g;x++){let v=p[x];d=d.concat(v)}for(let x=0,g=d.length;x<g;x++){let v=d[x];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,g=m.length;x<g;x++){let v=m[x],S=v[0]+u,M=v[1]+u,T=v[2]+u;n.push(S,M,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ec(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function Ec(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var oe=class s extends gt{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],p=[],m=[],x=[];for(let g=0;g<=n;g++){let v=[],S=g/n,M=o+S*a,T=t*Math.cos(M),P=Math.sqrt(t*t-T*T),N=0;g===0&&o===0?N=.5/e:g===n&&c===Math.PI&&(N=-.5/e);for(let I=0;I<=e;I++){let C=I/e,y=i+C*r;u.x=-P*Math.cos(y),u.y=T,u.z=P*Math.sin(y),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(C+N,1-S),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let S=h[g][v+1],M=h[g][v],T=h[g+1][v],P=h[g+1][v+1];(g!==0||o>0)&&d.push(S,M,P),(g!==n-1||c<Math.PI)&&d.push(M,T,P)}this.setIndex(d),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var nn=class s extends gt{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let c=[],l=[],h=[],u=[],f=new L,d=new L,p=new L;for(let m=0;m<=n;m++){let x=o+m/n*a;for(let g=0;g<=i;g++){let v=g/i*r;d.x=(t+e*Math.cos(x))*Math.cos(v),d.y=(t+e*Math.cos(x))*Math.sin(v),d.z=e*Math.sin(x),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){let g=(i+1)*m+x-1,v=(i+1)*(m-1)+x-1,S=(i+1)*(m-1)+x,M=(i+1)*m+x;c.push(g,v,M),c.push(v,S,M)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Mn=class s extends gt{constructor(t=new Mi(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new G,h=new L,u=[],f=[],d=[],p=[];m(),this.setIndex(p),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function m(){for(let S=0;S<e;S++)x(S);x(r===!1?e:0),v(),g()}function x(S){h=t.getPointAt(S/e,h);let M=o.normals[S],T=o.binormals[S];for(let P=0;P<=i;P++){let N=P/i*Math.PI*2,I=Math.sin(N),C=-Math.cos(N);c.x=C*M.x+I*T.x,c.y=C*M.y+I*T.y,c.z=C*M.z+I*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=e;S++)for(let M=1;M<=i;M++){let T=(i+1)*(S-1)+(M-1),P=(i+1)*S+(M-1),N=(i+1)*S+M,I=(i+1)*(S-1)+M;p.push(T,P,I),p.push(P,N,I)}}function v(){for(let S=0;S<=e;S++)for(let M=0;M<=i;M++)l.x=S/e,l.y=M/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ts[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function No(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(no(i))i.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(no(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function re(s){let t={};for(let e=0;e<s.length;e++){let n=No(s[e]);for(let i in n)t[i]=n[i]}return t}function no(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}var xt=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new j(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new j(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mo,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sn=class extends xt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new G(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new j(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new j(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new j(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function zn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function rs(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},As=class extends rn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pr,endingEnd:Pr}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lr:r=t,a=2*e-n;break;case Dr:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lr:o=t,c=2*n-e;break;case Dr:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),m=p*p,x=m*p,g=-f*x+2*f*m-f*p,v=(1+f)*x+(-1.5-2*f)*m+(-.5+f)*p+1,S=(-1-d)*x+(1.5+d)*m+.5*p,M=d*x-d*m;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+v*o[l+T]+S*o[c+T]+M*o[u+T];return r}},Rs=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Cs=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Is=class extends rn{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),m=1-p;for(let x=0;x!==a;++x)r[x]=o[l+x]*m+o[c+x]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[l+p],x=o[c+p],g=d*f+p*2,v=u[g],S=u[g+1],M=t*f+p*2,T=h[M],P=h[M+1],N=wc(n,e,v,T,i);r[p]=Uo(N,m,S,P,x)}return r}};function Uo(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Tc(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function wc(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Uo(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let c=Tc(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var me=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zn(e,this.TimeBufferType),this.values=zn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:zn(t.times,Array),values:zn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),rs(t.settings)&&(n.settings={inTangents:zn(t.settings.inTangents,Array),outTangents:zn(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Cs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new As(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Is(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pi:e=this.InterpolantFactoryMethodDiscrete;break;case us:e=this.InterpolantFactoryMethodLinear;break;case as:e=this.InterpolantFactoryMethodSmooth;break;case Ir:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pi;case this.InterpolantFactoryMethodLinear:return us;case this.InterpolantFactoryMethodSmooth:return as;case this.InterpolantFactoryMethodBezier:return Ir}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;rs(this.settings)&&(io(this.settings.inTangents,t),io(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;rs(this.settings)&&(so(this.settings.inTangents,t),so(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Ct("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Ct("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&_l(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){Ct("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===as,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,rs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function io(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function so(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}me.prototype.ValueTypeName="";me.prototype.TimeBufferType=Float32Array;me.prototype.ValueBufferType=Float32Array;me.prototype.DefaultInterpolation=us;var an=class extends me{constructor(t,e,n){super(t,e,n)}};an.prototype.ValueTypeName="bool";an.prototype.ValueBufferType=Array;an.prototype.DefaultInterpolation=pi;an.prototype.InterpolantFactoryMethodLinear=void 0;an.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends me{constructor(t,e,n,i){super(t,e,n,i)}};Ps.prototype.ValueTypeName="color";var Ls=class extends me{constructor(t,e,n,i){super(t,e,n,i)}};Ls.prototype.ValueTypeName="number";var Ds=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ot.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ri=class extends me{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ds(this.times,this.values,this.getValueSize(),t)}};Ri.prototype.ValueTypeName="quaternion";Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var on=class extends me{constructor(t,e,n){super(t,e,n)}};on.prototype.ValueTypeName="string";on.prototype.ValueBufferType=Array;on.prototype.DefaultInterpolation=pi;on.prototype.InterpolantFactoryMethodLinear=void 0;on.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends me{constructor(t,e,n,i){super(t,e,n,i)}};Ns.prototype.ValueTypeName="vector";var cs={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(ro(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!ro(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function ro(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Us=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fo=new Us,$n=class{constructor(t){this.manager=t!==void 0?t:Fo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$n.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hn=new WeakMap,Fs=class extends $n{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=cs.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Hn.get(o);u===void 0&&(u=[],Hn.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=ds("img");function c(){h(),e&&e(this);let u=Hn.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Hn.delete(this),r.manager.itemEnd(t)}function l(u){h(),i&&i(u),cs.remove(`image:${t}`);let f=Hn.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Hn.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),cs.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Ci=class extends $n{constructor(t){super(t)}load(t,e,n,i){let r=new Ve,o=new Fs(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}};var ia="\\[\\]\\.:\\/",Ac=new RegExp("["+ia+"]","g"),sa="[^"+ia+"]",Rc="[^"+ia.replace("\\.","")+"]",Cc=/((?:WC+[\/:])*)/.source.replace("WC",sa),Ic=/(WCOD+)?/.source.replace("WCOD",Rc),Pc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sa),Lc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sa),Dc=new RegExp("^"+Cc+Ic+Pc+Lc+"$"),Nc=["material","materials","bones","map"],Hr=class{constructor(t,e,n){let i=n||wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wt=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ac,"")}static parseTrackName(t){let e=Dc.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nc.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Hr;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hf=new Float32Array(1);var ca=class ca{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};ca.prototype.isMatrix2=!0;var kr=ca;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Hc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kc=`#ifdef USE_ALPHAHASH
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
#endif`,Gc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xc=`#ifdef USE_ALPHATEST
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
#endif`,Yc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zc=`#ifdef USE_BATCHING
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
#endif`,$c=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jc=`#ifdef USE_IRIDESCENCE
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
#endif`,th=`#ifdef USE_BUMPMAP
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
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ah=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ch=`#define PI 3.141592653589793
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
} // validated`,hh=`vec3 transformedNormal = objectNormal;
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
#endif`,uh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ph=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mh="gl_FragColor = linearToOutputTexel( gl_FragColor );",gh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xh=`#ifdef USE_ENVMAP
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
#endif`,_h=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yh=`#ifdef USE_ENVMAP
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
#endif`,vh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Th=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wh=`#ifdef USE_GRADIENTMAP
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
}`,Ah=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ih=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Lh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fh=`PhysicalMaterial material;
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
#endif`,Oh=`uniform sampler2D dfgLUT;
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
}`,Bh=`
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
#endif`,zh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$h=`#if defined( USE_POINTS_UV )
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
#endif`,Jh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jh=`#if defined( USE_MORPHCOLORS )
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
#endif`,tu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eu=`#ifdef USE_MORPHTARGETS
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
#endif`,nu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,su=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ru=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,au=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ou=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lu=`#ifdef USE_NORMALMAP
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
#endif`,cu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,du=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_u=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Su=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eu=`float getShadowMask() {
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
}`,Tu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wu=`#ifdef USE_SKINNING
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
#endif`,Au=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ru=`#ifdef USE_SKINNING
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
#endif`,Cu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lu=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Du=`#ifdef USE_TRANSMISSION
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
#endif`,Nu=`#ifdef USE_TRANSMISSION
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
#endif`,Uu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ou=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hu=`uniform sampler2D t2D;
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
}`,ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gu=`uniform float backgroundBlurriness;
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
}`,Vu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xu=`#include <common>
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
}`,qu=`#if DEPTH_PACKING == 3200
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
}`,Yu=`#define DISTANCE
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
}`,Zu=`#define DISTANCE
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
}`,$u=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ju=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ku=`uniform float scale;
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
}`,Qu=`uniform vec3 diffuse;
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
}`,ju=`#include <common>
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
}`,td=`uniform vec3 diffuse;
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
}`,ed=`#define LAMBERT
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
}`,nd=`#define LAMBERT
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
}`,id=`#define MATCAP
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
}`,sd=`#define MATCAP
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
}`,rd=`#define NORMAL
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
}`,ad=`#define NORMAL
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
}`,od=`#define PHONG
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
}`,ld=`#define PHONG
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
}`,cd=`#define STANDARD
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
}`,hd=`#define STANDARD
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
}`,ud=`#define TOON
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
}`,dd=`#define TOON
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
}`,fd=`uniform float size;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 color;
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
}`,xd=`uniform float rotation;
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
}`,_d=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Hc,alphahash_pars_fragment:kc,alphamap_fragment:Gc,alphamap_pars_fragment:Vc,alphatest_fragment:Wc,alphatest_pars_fragment:Xc,aomap_fragment:qc,aomap_pars_fragment:Yc,batching_pars_vertex:Zc,batching_vertex:$c,begin_vertex:Jc,beginnormal_vertex:Kc,bsdfs:Qc,iridescence_fragment:jc,bumpmap_pars_fragment:th,clipping_planes_fragment:eh,clipping_planes_pars_fragment:nh,clipping_planes_pars_vertex:ih,clipping_planes_vertex:sh,color_fragment:rh,color_pars_fragment:ah,color_pars_vertex:oh,color_vertex:lh,common:ch,defaultnormal_vertex:hh,displacementmap_pars_vertex:uh,displacementmap_vertex:dh,emissivemap_fragment:fh,emissivemap_pars_fragment:ph,colorspace_fragment:mh,colorspace_pars_fragment:gh,envmap_fragment:xh,envmap_common_pars_fragment:_h,envmap_pars_fragment:yh,envmap_pars_vertex:vh,envmap_physical_pars_fragment:Ph,envmap_vertex:Mh,fog_vertex:Sh,fog_pars_vertex:bh,fog_fragment:Eh,fog_pars_fragment:Th,gradientmap_pars_fragment:wh,lightmap_pars_fragment:Ah,lights_lambert_fragment:Rh,lights_lambert_pars_fragment:Ch,lights_pars_begin:Ih,lights_toon_fragment:Lh,lights_toon_pars_fragment:Dh,lights_phong_fragment:Nh,lights_phong_pars_fragment:Uh,lights_physical_fragment:Fh,lights_physical_pars_fragment:Oh,lights_fragment_begin:Bh,lights_fragment_maps:zh,lights_fragment_end:Hh,lightprobes_pars_fragment:kh,logdepthbuf_fragment:Gh,logdepthbuf_pars_fragment:Vh,logdepthbuf_pars_vertex:Wh,logdepthbuf_vertex:Xh,map_fragment:qh,map_pars_fragment:Yh,map_particle_fragment:Zh,map_particle_pars_fragment:$h,metalnessmap_fragment:Jh,metalnessmap_pars_fragment:Kh,morphinstance_vertex:Qh,morphcolor_vertex:jh,morphnormal_vertex:tu,morphtarget_pars_vertex:eu,morphtarget_vertex:nu,normal_fragment_begin:iu,normal_fragment_maps:su,normal_pars_fragment:ru,normal_pars_vertex:au,normal_vertex:ou,normalmap_pars_fragment:lu,clearcoat_normal_fragment_begin:cu,clearcoat_normal_fragment_maps:hu,clearcoat_pars_fragment:uu,iridescence_pars_fragment:du,opaque_fragment:fu,packing:pu,premultiplied_alpha_fragment:mu,project_vertex:gu,dithering_fragment:xu,dithering_pars_fragment:_u,roughnessmap_fragment:yu,roughnessmap_pars_fragment:vu,shadowmap_pars_fragment:Mu,shadowmap_pars_vertex:Su,shadowmap_vertex:bu,shadowmask_pars_fragment:Eu,skinbase_vertex:Tu,skinning_pars_vertex:wu,skinning_vertex:Au,skinnormal_vertex:Ru,specularmap_fragment:Cu,specularmap_pars_fragment:Iu,tonemapping_fragment:Pu,tonemapping_pars_fragment:Lu,transmission_fragment:Du,transmission_pars_fragment:Nu,uv_pars_fragment:Uu,uv_pars_vertex:Fu,uv_vertex:Ou,worldpos_vertex:Bu,background_vert:zu,background_frag:Hu,backgroundCube_vert:ku,backgroundCube_frag:Gu,cube_vert:Vu,cube_frag:Wu,depth_vert:Xu,depth_frag:qu,distance_vert:Yu,distance_frag:Zu,equirect_vert:$u,equirect_frag:Ju,linedashed_vert:Ku,linedashed_frag:Qu,meshbasic_vert:ju,meshbasic_frag:td,meshlambert_vert:ed,meshlambert_frag:nd,meshmatcap_vert:id,meshmatcap_frag:sd,meshnormal_vert:rd,meshnormal_frag:ad,meshphong_vert:od,meshphong_frag:ld,meshphysical_vert:cd,meshphysical_frag:hd,meshtoon_vert:ud,meshtoon_frag:dd,points_vert:fd,points_frag:pd,shadow_vert:md,shadow_frag:gd,sprite_vert:xd,sprite_frag:_d},X={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Oo={basic:{uniforms:re([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:re([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:re([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:re([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:re([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new j(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:re([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:re([X.points,X.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:re([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:re([X.common,X.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:re([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:re([X.sprite,X.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:re([X.common,X.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:re([X.lights,X.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Oo.physical={uniforms:re([Oo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var yd=new st;yd.set(-1,0,0,0,1,0,0,0,1);var Lx={[Wr]:"LINEAR_TONE_MAPPING",[Xr]:"REINHARD_TONE_MAPPING",[qr]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[$r]:"AGX_TONE_MAPPING",[Jr]:"NEUTRAL_TONE_MAPPING",[Zr]:"CUSTOM_TONE_MAPPING"};var Dx=new Float32Array(16),Nx=new Float32Array(9),Ux=new Float32Array(4);var Fx={[Wr]:"Linear",[Xr]:"Reinhard",[qr]:"Cineon",[Yr]:"ACESFilmic",[$r]:"AgX",[Jr]:"Neutral",[Zr]:"Custom"};var Ox={[ao]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};var Bx={[mo]:"ENVMAP_MODE_REFRACTION"};var zx={[Vr]:"ENVMAP_BLENDING_MULTIPLY",[fo]:"ENVMAP_BLENDING_MIX",[po]:"ENVMAP_BLENDING_ADD"};var vd=new st;vd.set(-1,0,0,0,1,0,0,0,1);var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function le(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new gt;c.morphTargetsRelative=a;let l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Bo(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);let p=Bo(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function Bo(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Lt(o,e,n),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Kn=-4,ha=0,hn=1.067,zo=0,_t=3.5,Bt=1.3,Yt={x0:-4.8,x1:4.8,z0:-2.4,z1:2.4},Zt={z0:-17,z1:-5,centre:-11},cn=-19.6,zs={z0:-42,z1:-21,y:-3.6},Ii=5,Dt={foot:4,top:90,grade:.14},Pi=.15,Ho=s=>Vt(s)+2.6+1.6*(s-4)/116,Wx=new L(.24,.105,-.95).normalize(),Xx=new j(1,.74,.5);var ko=new L(1600,Kn,-3100);function Vt(s){let t=s-Dt.foot;if(t<=0)return 0;let e=8;return t<e?Dt.grade*t*t/(2*e):Dt.grade*(t-e/2)}function Hs(s,t){if(t<cn-1.2)return zs.y;let e=Vt(t),n=Math.abs(s);return t>Yt.z1+.4&&n>_t&&n<_t+Bt&&(e+=.15),t<Zt.z0&&t>cn&&(e+=.15),e}var ua={slope:{x:.1,z:18,yaw:0,pitch:-.094,hfov:70},crossing:{x:2.2,z:4.2,yaw:.35,pitch:.02},sea:{x:-1.5,z:-18.6,yaw:Math.PI-.15,pitch:.05},r134:{x:8,z:-16,yaw:.9,pitch:0},top:{x:.5,z:60,yaw:0,pitch:-.08}};var Md=new Ci,da=new Map;function Sd(s,t){let e=s+(t?":s":":l");if(da.has(e))return da.get(e);let n=Md.load(s);return n.wrapS=n.wrapT=ne,n.anisotropy=8,n.colorSpace=t?Kt:Jn,da.set(e,n),n}function jt(s,t={}){let e=t.tile??2,n=["diff"].map(r=>{let o=Sd(`assets/tex/${s}_${r}.jpg`,r==="diff").clone();return o.needsUpdate=!0,o.repeat.set(1/e,1/e),o}),i=new xt({map:n[0],color:t.color??16777215,roughness:t.roughness??1,metalness:t.metalness??0,normalScale:new G(t.normal??1,t.normal??1),aoMapIntensity:.8});return i.userData.weather=t.weather??{},i.name=t.name??s,i}function rt(s,t={}){let e=new xt({color:s,roughness:t.rough??.55,metalness:t.metal??0,emissive:t.emissive??0,emissiveIntensity:t.emissiveIntensity??1,side:t.side??Sn});return e.userData.weather=t.weather,e.name=t.name??"paint",e}var at={galvanised:()=>rt(11120047,{rough:.42,metal:.85,weather:{salt:.6,rust:.25,grime:.3},name:"galvanised"}),rail:()=>rt(9209216,{rough:.25,metal:1,weather:{rust:.35,grime:.2},name:"rail"}),railSide:()=>jt("rusty_metal_04",{tile:1.5,color:10123878,weather:{grime:.4},name:"railSide"}),rustySteel:()=>jt("rusty_metal_04",{tile:1.2,weather:{grime:.3},name:"rustySteel"}),concrete:()=>jt("concrete_wall_008",{tile:2.5,weather:{streaks:.7,moss:.4,grime:.4,salt:.2},name:"concrete"}),concreteMoss:()=>jt("concrete_moss",{tile:2,weather:{streaks:.4,grime:.3},name:"concreteMoss"}),kerb:()=>jt("concrete_floor_worn_001",{tile:1.5,color:14210252,weather:{grime:.5,moss:.2},name:"kerb"}),stoneWall:()=>jt("stone_wall",{tile:2.2,weather:{moss:.7,streaks:.5,grime:.4},name:"stoneWall"}),rock:()=>jt("rock_wall_02",{tile:3,weather:{moss:.3},name:"rock"}),asphalt:()=>jt("asphalt_02",{tile:3,color:12104880,weather:{wear:.6,grime:.3},name:"asphalt"}),ballast:()=>jt("gravel_stones",{tile:1.6,color:11577502,normal:1.4,weather:{grime:.3,rust:.15},name:"ballast"}),paintedMetal:(s,t=.45)=>rt(s,{rough:t,metal:0,weather:{salt:.45,rust:.18,grime:.25},name:"paintedMetal"}),plastic:(s,t=.5)=>rt(s,{rough:t,weather:{salt:.2,grime:.2},name:"plastic"}),rubber:()=>rt(1710618,{rough:.9,name:"rubber"}),wood:()=>rt(7166019,{rough:.85,weather:{grime:.4,moss:.2},name:"wood"}),glass:()=>new sn({color:2240568,roughness:.04,metalness:0,transmission:0,transparent:!0,opacity:.55,envMapIntensity:1.2}),mirror:()=>rt(15265007,{rough:.03,metal:1,name:"mirror"}),lamp:(s,t=30)=>{let e=new xt({color:1118481,emissive:s,emissiveIntensity:t,roughness:.2});return e.name="lamp",e},cable:()=>rt(1447446,{rough:.6,name:"cable"}),copper:()=>rt(7297594,{rough:.35,metal:1,weather:{salt:.3},name:"copper"}),foliage:(s=4151850)=>{let t=rt(s,{rough:.8,side:se,name:"foliage"});return t.userData.foliage=!0,t}};function ge(s,t="box"){let e=s.attributes.position;s.computeVertexNormals();let n=s.attributes.normal,i=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){let o=e.getX(r),a=e.getY(r),c=e.getZ(r),l=t;if(l==="box"){let h=Math.abs(n.getX(r)),u=Math.abs(n.getY(r)),f=Math.abs(n.getZ(r));l=u>=h&&u>=f?"xz":h>=f?"zy":"xy"}l==="xz"?(i[r*2]=o,i[r*2+1]=c):l==="xy"?(i[r*2]=o,i[r*2+1]=a):(i[r*2]=c,i[r*2+1]=a)}return s.setAttribute("uv",new Lt(i,2)),s}function Mt(s,t,e,n=!0){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new xi(i);return r.colorSpace=n?Kt:Jn,r.anisotropy=8,r}function bd(){return Mt(512,512,(s,t,e)=>{s.fillStyle="#f2f0ea",s.fillRect(0,0,t,e);let n=e/(2/.455);for(let i=0,r=0;i<e;i+=n,r++){s.fillStyle="rgba(0,0,0,0.16)",s.fillRect(0,i,t,2),s.fillStyle="rgba(255,255,255,0.25)",s.fillRect(0,i+2,t,1);let o=r%2*t*.37;for(let a=o;a<t+o;a+=t*.91)s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(a%t,i,2,n)}for(let i=0;i<2200;i++)s.fillStyle=`rgba(${Math.random()<.5?"0,0,0":"255,255,255"},${Math.random()*.05})`,s.fillRect(Math.random()*t,Math.random()*e,1+Math.random()*3,1+Math.random()*3)})}function Ed(){return Mt(512,512,(s,t,e)=>{s.fillStyle="#d8d8d8",s.fillRect(0,0,t,e);let n=e/10;for(let i=0,r=0;i<e;i+=n,r++){s.fillStyle="rgba(0,0,0,0.45)",s.fillRect(0,i,t,3);let o=r%2*t/12;for(let a=o;a<t;a+=t/6)s.fillStyle="rgba(0,0,0,0.3)",s.fillRect(a,i,2,n);for(let a=0;a<t;a+=t/6){let c=.85+Math.random()*.3;s.fillStyle=`rgba(${c>1?255:0},${c>1?255:0},${c>1?255:0},${Math.abs(c-1)*.35})`,s.fillRect(a+o+2,i+3,t/6-4,n-3)}}})}var Go=[15130834,14208178,13224129,9204316,10200233,15524294,6974572,12168085,13881544],Vo=[3027252,4864817,3884883,6643029,3815992],Wo=[14274493,12568521,14735044,10129280,13154464];function Xo(s){let t=(()=>{let g=11;return()=>(g=g*16807%2147483647)/2147483647})(),e={wall:[],roof:[],frame:[],glass:[],curtain:[],dark:[],slab:[],unit:[]},n=new j,i=new ot,r=new Ot,o=new Qt,a=new L,c=new L(1,1,1);function l(g,v,S,M,T,P=0,N=0,I=null,C=!0){C&&ge(v,"box"),o.set(N,P,0,"YXZ"),r.setFromEuler(o),a.set(S,M,T),i.compose(a,r,c),v.applyMatrix4(i),v.index&&(v=v.toNonIndexed());let y=v.attributes.position.count,_=new Float32Array(y*3);n.set(I??16777215);for(let w=0;w<y;w++)_[w*3]=n.r,_[w*3+1]=n.g,_[w*3+2]=n.b;v.setAttribute("color",new Lt(_,3)),g.push(v)}let h=(g,v,S)=>new nt(g,v,S);function u(g,v,S,M,T,P,N){let I=Math.sin(M),C=Math.cos(M),y=_=>[g+I*_,v,S+C*_];if(l(e.frame,h(T+.1,P+.1,.07),...y(.02),M),l(e.glass,new vt(T-.04,P-.04),...y(.062),M,0,null,!1),N!=="single"&&l(e.frame,h(.05,P,.03),...y(.075),M),t()<.55){let _=Wo[t()*Wo.length|0],w=.25+t()*.5;l(e.curtain,new vt(T*w,P-.1),g+I*-.12+Math.cos(M)*(T*(1-w)/2),v,S+C*-.12-Math.sin(M)*(T*(1-w)/2),M,0,_,!1)}(N==="shutter"||t()<.3)&&l(e.dark,h(.5,P+.15,.14),g+Math.cos(M)*(T/2+.3)+I*.07,v,S-Math.sin(M)*(T/2+.3)+C*.07,M,0,9277326),l(e.frame,h(T+.3,.05,.22),...y(.11).map((_,w)=>w===1?v+P/2+.12:_),M)}function f(g,v,S,M,T,P,N={}){let I=Go[t()*Go.length|0],C=T>6.4?3:2,y=T/C;l(e.wall,h(S,T+.6,M),g,P+T/2-.3,v,0,0,I),l(e.slab,h(S+.04,.45,M+.04),g,P-.05,v,0,0,10131086);let _=t()<.65,w=Vo[t()*Vo.length|0];if(_){let b=S>M?t()<.8:t()<.2,E=b?M:S,R=b?S:M,D=.36+t()*.12,F=E/2+.45,U=Math.tan(D)*F,B=Math.hypot(F,U);for(let J of[-1,1]){let ct=h(b?R+.9:B,.14,b?B:R+.9),Q=J*F/2,yt=Math.tan(D),At=P+T+yt*E/2-yt*F/2+.07;b?l(e.roof,ct,g,At,v+Q,0,J*D,w):(ct.rotateZ(-J*D),l(e.roof,ct,g+Q,At,v,0,0,w))}let z=new kt;z.moveTo(-E/2,0),z.lineTo(E/2,0),z.lineTo(0,Math.tan(D)*E/2),z.closePath();let V=new ie(z,{depth:R-.02,bevelEnabled:!1});V.translate(0,0,-(R-.02)/2),b&&V.rotateY(Math.PI/2),l(e.wall,V,g,P+T,v,0,0,I),l(e.dark,h(b?R+.9:.25,.12,b?.25:R+.9),g,P+T+Math.tan(D)*E/2+.1,v,0,0,3815994)}else l(e.slab,h(S+.12,.5,M+.12),g,P+T+.2,v,0,0,11052187),t()<.5&&l(e.unit,h(1.6,1.2,1),g+(t()-.5)*S*.5,P+T+1,v+(t()-.5)*M*.5,0,0,12567234);let A=[{ry:Math.PI,cx:g,cz:v-M/2,len:S,along:[1,0]},{ry:0,cx:g,cz:v+M/2,len:S,along:[1,0]},{ry:Math.PI/2,cx:g+S/2,cz:v,len:M,along:[0,1]},{ry:-Math.PI/2,cx:g-S/2,cz:v,len:M,along:[0,1]}];for(let b of A){let E=Math.max(1,Math.floor(b.len/2.6));for(let R=0;R<C;R++)for(let D=0;D<E;D++){if(t()<(b.ry===Math.PI?.15:.4))continue;let F=(D+.5)/E-.5,U=b.ry===Math.PI&&t()<.5,B=U?1.7:t()<.4?.8:1.5,z=U?R===0?1.9:1.3:1.1,V=P+R*y+(U&&R===0?1.15:1.45);u(b.cx+b.along[0]*F*b.len,V,b.cz+b.along[1]*F*b.len,b.ry,B,z,B<1?"single":U?"shutter":"slide")}if(b.ry===Math.PI&&C>=2&&t()<.75){let R=Math.min(S-.6,3+t()*3),D=P+y;if(l(e.slab,h(R,.16,1),g,D,v-M/2-.5,0,0,12104358),t()<.5)l(e.wall,h(R,1.05,.08),g,D+.6,v-M/2-.97,0,0,I);else{l(e.dark,h(R,.05,.06),g,D+1.1,v-M/2-.97,0,0,5921884);for(let F=-R/2+.06;F<R/2;F+=.12)l(e.dark,h(.025,1,.025),g+F,D+.6,v-M/2-.97,0,0,5921884)}l(e.unit,h(.8,.6,.3),g+R/2-.6,D+.38,v-M/2-.25,0,0,13817042)}}l(e.unit,h(.8,.6,.3),g+(t()-.5)*(S-1),P+.3,v+M/2+.2,0,0,13619663),l(e.dark,h(.08,T,.08),g+S/2+.06,P+T/2,v-M/2+.2,0,0,7301730)}let d=g=>Vt(g)+2.6+1.6*(g-4)/(Dt.top+26);for(let g=12;g<Dt.top+20;g+=9.5+t()*5){let v=7+t()*3,S=7.5+t()*2.5,M=5.4+t()*2.8;f(-_t-Bt-4.5-v/2-t()*2.5,g,v,S,M,d(g)+.1)}for(let g=10;g<Dt.top+20;g+=9.5+t()*6){let v=7+t()*3,S=7.5+t()*2.5,M=5.4+t()*3;f(_t+Bt+3.2+v/2+t()*2,g,v,S,M,Vt(g)+.1)}for(let g=-130;g<130;g+=9+t()*5){if(Math.abs(g)<15)continue;let v=7+t()*2.5,S=8+t()*2,M=5.6+t()*3.5,T=9.5+S/2+t()*3;f(g,T,v,S,M,(g<0?d(T)*.5:0)+.1)}let p=bd();p.wrapS=p.wrapT=ne,p.repeat.set(.5,.5);let m=Ed();m.wrapS=m.wrapT=ne,m.repeat.set(.5,.5);let x={wall:Object.assign(new xt({map:p,vertexColors:!0,roughness:.82}),{name:"houseWall"}),roof:Object.assign(new xt({map:m,vertexColors:!0,roughness:.6,metalness:.1}),{name:"houseRoof"}),frame:Object.assign(new xt({color:10987686,roughness:.35,metalness:.8}),{name:"sash"}),glass:Object.assign(new xt({color:1778472,roughness:.05,metalness:.65}),{name:"houseGlass"}),curtain:Object.assign(new xt({vertexColors:!0,roughness:.9}),{name:"curtain"}),dark:Object.assign(new xt({vertexColors:!0,roughness:.6,metalness:.3}),{name:"houseDark"}),slab:Object.assign(new xt({vertexColors:!0,roughness:.9}),{name:"houseSlab"}),unit:Object.assign(new xt({vertexColors:!0,roughness:.55}),{name:"acUnit"})};x.wall.userData.weather={streaks:.8,grime:.45,salt:.35,moss:.25},x.roof.userData.weather={salt:.5,grime:.4,moss:.3},x.frame.userData.weather={salt:.4,grime:.2},x.dark.userData.weather={rust:.3,grime:.3},x.slab.userData.weather={streaks:.8,grime:.5,moss:.4},x.unit.userData.weather={salt:.5,grime:.4,rust:.2};for(let[g,v]of Object.entries(e)){if(!v.length)continue;for(let T of v)T.attributes.uv||T.setAttribute("uv",new Lt(new Float32Array(T.attributes.position.count*2),2)),T.attributes.normal||T.computeVertexNormals();let S=le(v),M=new it(S,x[g]);M.castShadow=g!=="glass"&&g!=="curtain",M.receiveShadow=!0,M.name="houses_"+g,s.add(M)}}function qo(s){return Mt(512,512,(t,e,n)=>{t.clearRect(0,0,e,n);let i=s==="grass"?520:950;for(let r=0;r<i;r++){let o=Math.sqrt(Math.random())*.48,a=Math.random()*Math.PI*2,c=e/2+Math.cos(a)*o*e,l=n/2+Math.sin(a)*o*n,h=78+Math.random()*38,u=28+Math.random()*30,f=18+Math.random()*26;if(t.save(),t.translate(c,l),s==="grass")t.rotate(-Math.PI/2+(Math.random()-.5)*.9),t.fillStyle=`hsl(${h},${u}%,${f+6}%)`,t.beginPath(),t.ellipse(0,0,26+Math.random()*30,2.2,0,0,Math.PI*2),t.fill();else{t.rotate(Math.random()*Math.PI*2);let d=9+Math.random()*9,p=d*(.38+Math.random()*.2);t.fillStyle=`hsl(${h},${u}%,${f}%)`,t.beginPath(),t.ellipse(0,0,d,p,0,0,Math.PI*2),t.fill(),t.strokeStyle=`hsla(${h},${u}%,${f+14}%,0.5)`,t.lineWidth=1,t.beginPath(),t.moveTo(-d,0),t.lineTo(d,0),t.stroke()}t.restore()}t.strokeStyle="rgba(60,45,30,0.9)",t.lineWidth=2;for(let r=0;r<10;r++)t.beginPath(),t.moveTo(e/2,n/2),t.lineTo(e/2+(Math.random()-.5)*e*.7,n/2+(Math.random()-.5)*n*.7),t.stroke()})}function Yo(s=14,t=1){let e=t*7919,n=()=>(e=e*16807%2147483647)/2147483647,i=[];for(let l=0;l<s;l++){let h=new vt(1.15,1.15);h.rotateX(n()*Math.PI),h.rotateY(n()*Math.PI*2),h.rotateZ(n()*Math.PI);let u=Math.cbrt(n())*.42,f=n()*Math.PI*2,d=Math.acos(n()*2-1);h.translate(u*Math.sin(d)*Math.cos(f),u*Math.cos(d)*.8,u*Math.sin(d)*Math.sin(f)),i.push(h)}let r=le(i),o=r.attributes.position,a=r.attributes.normal,c=new L;for(let l=0;l<o.count;l++)c.fromBufferAttribute(o,l),c.y+=.25,c.normalize(),a.setXYZ(l,c.x,c.y,c.z);return r}function Zo(s){let t=(()=>{let T=99;return()=>(T=T*16807%2147483647)/2147483647})(),e=qo("leaf"),n=qo("grass"),i=(T,P)=>{let N=new xt({map:T,color:P,alphaTest:.45,side:se,roughness:.75});return N.userData.foliage=!0,N.name="leaves",N},r=[i(e,14213320),i(e,12372136),i(e,15261872),i(n,14211256)],o=Yo(14,3),a=Yo(6,5),c=[[],[],[],[]],l=(T,P,N,I,C,y=1)=>c[T].push([P,N,I,C,y]),h=()=>t()*3|0,u=[];function f(T,P,N,I,C){let y=new St(.12*C,.22*C,I*.7,7);y.translate(T,N+I*.35,P),u.push(y);let _=5+(t()*4|0);for(let w=0;w<_;w++){let A=t()*Math.PI*2,b=.5+t()*.6,E=C*(1.4+t()),R=new St(.04*C,.1*C,E,5);R.translate(0,E/2,0),R.rotateZ(b),R.rotateY(A);let D=N+I*(.45+t()*.25);R.translate(T,D,P),u.push(R);for(let F=0;F<4;F++){let U=.45+F*.2,B=T+Math.cos(A)*Math.sin(b)*E*U*-1,z=P+Math.sin(A)*Math.sin(b)*E*U;l(h(),B+(t()-.5),D+Math.cos(b)*E*U+t()*.6,z+(t()-.5),C*(.9+t()*.7))}}for(let w=0;w<10;w++)l(h(),T+(t()-.5)*C*2.6,N+I*(.75+t()*.35),P+(t()-.5)*C*2.6,C*(1+t()*.8))}let d=T=>Vt(T)+2.6+1.6*(T-4)/(Dt.top+26);f(-7.8,5.6,d(5.6),8.5,1.5);for(let T=8;T<85;T+=6+t()*7)f(-_t-Bt-2.5-t()*1.8,T,d(T),4.5+t()*3,.9+t()*.4);for(let T=12;T<85;T+=9+t()*9)f(_t+Bt+1.6+t()*1.2,T,Vt(T),3.8+t()*2.5,.8+t()*.3);for(let T=-110;T<110;T+=14+t()*12)Math.abs(T)>16&&f(T,6.2+t()*2,0,5+t()*4,1+t()*.5);for(let T=4.4;T<70;T+=.55)for(let P=0;P<2;P++)l(h(),_t+Bt+.45+t()*.45,Vt(T)+1.15+t()*.45,T+(t()-.5)*.4,.7+t()*.35,.8);for(let T=4.2;T<85;T+=.6)if(l(h(),-_t-Bt-.75-t()*.6,d(T)+.35+t()*.5,T,.65+t()*.5),t()<.3){let P=d(T)-.4-t()*1.1;l(h(),-_t-Bt-.05-Pi*(P-Vt(T)),P,T,.35+t()*.3,1.8)}for(let T=-120;T<120;T+=.45+t()*.9)if(!(Math.abs(T)<Yt.x1+.4))for(let P of[2.3+t()*1.1,-2.3-t()*1.1])l(3,T,-.3,P,.35+t()*.4,.8);for(let T=4.5;T<60;T+=.7)for(let P of[-1,1])t()<.6&&l(3,P*(_t+Bt-.12),Vt(T)+.2,T,.25+t()*.25,.7);let p=new ot,m=new Ot,x=new L,g=new L,v=new Qt;c.forEach((T,P)=>{if(!T.length)return;let N=new Ce(P===3?a:o,r[P],T.length);T.forEach(([I,C,y,_,w],A)=>{v.set((t()-.5)*.4,t()*Math.PI*2,(t()-.5)*.4),m.setFromEuler(v),x.set(_,_*w*(.8+t()*.3),_),g.set(I,C,y),p.compose(g,m,x),N.setMatrixAt(A,p)}),N.castShadow=N.receiveShadow=!0,N.userData.noGI=!0,N.name="foliage"+P,s.add(N)});let S=at.wood();S.color.set(4864556);let M=new it(le(u),S);M.castShadow=M.receiveShadow=!0,M.name="trunks",s.add(M)}function be(s,t,e,n,i=0,r=1,o=24,a=null){let c=new vt(1,1,r,o);c.rotateX(-Math.PI/2);let l=c.attributes.position;for(let h=0;h<l.count;h++){let u=s+(l.getX(h)+.5)*(t-s),f=n-(l.getZ(h)+.5)*(n-e)*-1-(n-e);l.setXYZ(h,u,(a?a(u,f):Vt(f))+i,f)}return c.computeVertexNormals(),ge(c,"xz")}function fa(s,t,e,n,i,r,o=24,a=-.6){let c=[],l=[],h=(m,x)=>{let g=Vt(m),v=g+i+(r-i)*x;return[[s,g+a,m],[s,v,m],[t,v,m],[t,g+a,m]]};for(let m=0;m<=o;m++){let x=m/o;for(let g of h(e+(n-e)*x,x))c.push(...g)}for(let m=0;m<o;m++)for(let x=0;x<3;x++){let g=m*4+x,v=g+1,S=g+4,M=g+5;l.push(g,S,v,v,S,M)}let u=new gt;u.setAttribute("position",new tt(c,3)),u.setIndex(l),u.computeVertexNormals();let f=(m,x)=>{let g=h(m,x),v=new gt;return v.setAttribute("position",new tt(g.flat(),3)),v.setIndex(m===e?[0,1,2,0,2,3]:[0,2,1,0,3,2]),v},d=[u.toNonIndexed(),f(e,0).toNonIndexed(),f(n,1).toNonIndexed()];for(let m of d)m.deleteAttribute("normal");let p=le(d);return p.computeVertexNormals(),ge(p,"box")}function Td(s,t,e,n,i,r=7){let o=r,a=()=>((o=o*16807%2147483647)-1)/2147483646,c=.46,l=.011,h=.16,u=new L(1,i,0).normalize(),f=A=>Vt(A)-.08,d=(A,b,E)=>{let R=Math.max(0,b-f(A));return[s-i*R+u.x*E,b+u.y*E,A]},p=[],m=[],x=(A,b,E,R)=>{p.push(...A,...b,...E);for(let D=0;D<3;D++)m.push(...R)},g=f(t),v=n(e)+.3;for(let A=Math.floor(g/(c/2))-1;A*c/2<v;A++){let b=A*c/2;for(let E=Math.floor(t/c)-1;E*c<e+c;E++){let R=E*c+(A&1?c/2:0);if(R<t-c/2||R>e+c/2)continue;let D=f(R),F=n(R);if(b<D-c/2||b>F+c/2)continue;let U=1-2*l/c,B=(a()-.5)*.03,z=(a()-.5)*.03,V=[[R-c/2*U,b],[R,b-c/2*U],[R+c/2*U,b],[R,b+c/2*U]].map(([k,Z])=>{let $=Math.min(e,Math.max(t,k));return[$,Math.min(n($)-h-.01,Math.max(f($)+.06,Z))]});if(Math.abs((V[2][0]-V[0][0])*(V[3][1]-V[1][1]))<.004)continue;let ct=(V[0][0]+V[2][0])/2+B,Q=(V[1][1]+V[3][1])/2+z,yt=.04+a()*.05,At=.015+a()*.012,Et=.62+a()*.32,Nt=(a()-.5)*.08,Ft=Math.exp(-(Q-f(ct))/.7)*(.4+a()*.6),ye=[Et*(1+Nt)*(1-.45*Ft),Et*(1-.3*Ft),Et*(1-Nt)*(1-.55*Ft)],et=V.map(([k,Z])=>d(k,Z,0)),Rt=V.map(([k,Z])=>d(k,Z,At)),H=d(ct,Q,yt),q=[0,1,2,3].map(k=>{let[Z,$]=V[k],[pt,ht]=V[(k+1)%4],bt=.35+a()*.3;return d(Z+(pt-Z)*bt,$+(ht-$)*bt,At+yt*(.25+a()*.45))});for(let k=0;k<4;k++){let Z=k,$=(k+1)%4;x(Rt[Z],H,q[k],ye),x(q[k],H,Rt[$],ye),x(et[Z],Rt[Z],Rt[$],ye.map(pt=>pt*.8)),x(et[Z],Rt[$],et[$],ye.map(pt=>pt*.8))}}}let S=new gt;S.setAttribute("position",new tt(p,3)),S.setAttribute("color",new tt(m,3)),S.computeVertexNormals(),ge(S,"zy");let M=[],T=[],P=Math.ceil((e-t)/.5);for(let A=0;A<=P;A++){let b=t+(e-t)*A/P;M.push(...d(b,f(b),-.005),...d(b,n(b),-.005))}for(let A=0;A<P;A++){let b=A*2;T.push(b,b+1,b+2,b+1,b+3,b+2)}let N=new gt;N.setAttribute("position",new tt(M,3)),N.setIndex(T),N.computeVertexNormals(),ge(N,"zy");let I=[],C=[],y=s-1.3;for(let A=0;A<=P;A++){let b=t+(e-t)*A/P,E=n(b),R=E-h,D=d(b,R,.07)[0];I.push(D,R,b,D,E,b,y,E,b)}for(let A=0;A<P;A++){let b=A*3,E=b+3;C.push(b,b+1,E,b+1,E+1,E),C.push(b+1,b+2,E+1,b+2,E+2,E+1)}let _=new gt;_.setAttribute("position",new tt(I,3)),_.setIndex(C);let w=_.toNonIndexed();return w.computeVertexNormals(),ge(w,"box"),{stones:S,bed:N,cap:w}}function ks(s,t,e,n,i,r,o,a=0){let c=ge(new nt(s,t,e),"box"),l=new it(c,o);return l.position.set(n,i,r),l.rotation.y=a,l.castShadow=l.receiveShadow=!0,l}function Xe(s,t,e){let n=Mt(t,e,s,!0),i=new xt({map:n,transparent:!0,roughness:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4});return i.userData.weather={wear:1,grime:.3},i.userData.marking=!0,i.name="marking",i}function qe(s,t,e,n=1){let i=n*9301+49297,r=()=>(i=(i*9301+49297)%233280)/233280;s.globalCompositeOperation="destination-out";for(let o=0;o<t*e/260;o++){let a=r()*r()*3.5+.5;s.globalAlpha=.35+r()*.65,s.beginPath(),s.arc(r()*t,r()*e,a,0,Math.PI*2),s.fill()}for(let o=0;o<18;o++)s.globalAlpha=.25+r()*.4,s.fillRect(r()*t,0,3+r()*20,e);s.globalAlpha=1,s.globalCompositeOperation="source-over"}function un(s,t,e,n,i,r=.012,o=8){let a=be(s-e/2,s+e/2,t-n/2,t+n/2,r,1,o),c=a.attributes.uv,l=a.attributes.position;for(let u=0;u<c.count;u++)c.setXY(u,(l.getX(u)-(s-e/2))/e,1-(l.getZ(u)-(t-n/2))/n);let h=new it(a,i);return h.receiveShadow=!0,h.renderOrder=1,h}function wd(s){let t=-_t,e=_t,n=3.6,i=34,r=512,o=2048,a=r/(e-t),c=o/(i-n),l=(p,m)=>[(p-t)*a,(m-n)*c],h=29,u=()=>((h=h*16807%2147483647)-1)/2147483646,f=Mt(r,o,p=>{p.clearRect(0,0,r,o);for(let[m,x,g,v]of[[1.2,10.5,1.9,2.6],[-2.1,17,1.4,1.7],[.3,24,3.2,1.2],[-.6,29.5,1.6,2.2]]){let[S,M]=l(m-g/2,x-v/2);p.fillStyle="rgba(24,23,22,0.42)",p.fillRect(S,M,g*a,v*c),p.strokeStyle="rgba(10,10,10,0.8)",p.lineWidth=3,p.strokeRect(S,M,g*a,v*c)}for(let m=0;m<26;m++){let x=u()<.5?-1.75:1.75,[g,v]=l(x+(u()-.5)*.8,n+1.5+u()*(i-n-2)),S=(.15+u()*.4)*a,M=p.createRadialGradient(g,v,0,g,v,S);M.addColorStop(0,`rgba(12,12,12,${.15+u()*.25})`),M.addColorStop(1,"rgba(12,12,12,0)"),p.fillStyle=M,p.save(),p.translate(g,v),p.scale(1,1.8+u()*2),p.translate(-g,-v),p.beginPath(),p.arc(g,v,S,0,Math.PI*2),p.fill(),p.restore()}p.lineCap="round",p.lineJoin="round";for(let m=0;m<22;m++){let x=u()<.7,g=t+.3+u()*(e-t-.6),v=n+.5+u()*(i-n-1),S=x?u()<.5?0:Math.PI:Math.PI/2*(u()<.5?1:-1),M=1.5+u()*(x?7:3);p.strokeStyle=`rgba(8,8,8,${.7+u()*.25})`,p.lineWidth=2.5+u()*4,p.beginPath(),p.moveTo(...l(g,v));for(let T=0;T<M&&(S+=(u()-.5)*.5,g+=Math.sin(S)*.12,v+=Math.cos(S)*.12,!(g<t+.1||g>e-.1));T+=.12)p.lineTo(...l(g,v));p.stroke()}{let[m,x]=l(.9,10.2),g=.32*a,v=.32*c;p.save(),p.translate(m,x),p.scale(1,v/g),p.fillStyle="rgba(70,52,38,0.95)",p.beginPath(),p.arc(0,0,g*1.12,0,Math.PI*2),p.fill(),p.fillStyle="rgba(40,38,36,1)",p.beginPath(),p.arc(0,0,g,0,Math.PI*2),p.fill(),p.strokeStyle="rgba(95,90,82,0.9)",p.lineWidth=2;for(let S=1;S<=4;S++)p.beginPath(),p.arc(0,0,g*S/4.6,0,Math.PI*2),p.stroke();for(let S=0;S<16;S++){let M=S/16*Math.PI*2;p.beginPath(),p.moveTo(Math.cos(M)*g*.22,Math.sin(M)*g*.22),p.lineTo(Math.cos(M)*g*.9,Math.sin(M)*g*.9),p.stroke()}p.restore()}},!0),d=new xt({map:f,transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});d.name="roadWear",s.add(un(0,(n+i)/2,e-t,i-n,d,.006,60))}function Ad(s){let t="#f3f1ea",e=Xe((m,x,g)=>{m.fillStyle=t,m.fillRect(0,0,x,g),qe(m,x,g,3)},512,32);s.add(un(-_t/2-.1,9.2,_t-.3,.45,e));let n=Xe((m,x,g)=>{m.fillStyle=t,m.font='bold 420px "Yu Gothic","Hiragino Sans","Noto Sans JP",sans-serif',m.textAlign="center",m.textBaseline="middle",m.save(),m.scale(1,.92),m.fillText("\u6B62",x/2,g*.17/.92),m.fillText("\u307E",x/2,g*.5/.92),m.fillText("\u308C",x/2,g*.83/.92),m.restore(),qe(m,x,g,7)},512,1536);s.add(un(-_t/2-.1,12.6,2.2,5,n));let i=Xe((m,x,g)=>{m.fillStyle=t;let v=9;for(let S=0;S<v;S++)m.fillRect(S/v*x+x/v*.25,0,x/v*.5,g);qe(m,x,g,11)},1024,128);s.add(un(0,7.2,_t*2-.3,2.6,i));let r=Xe((m,x,g)=>{m.fillStyle=t,m.translate(x/2,0),m.beginPath(),m.moveTo(0,0),m.lineTo(-x*.3,g*.22),m.lineTo(-x*.08,g*.22),m.lineTo(-x*.08,g),m.lineTo(x*.08,g),m.lineTo(x*.08,g*.22),m.lineTo(x*.3,g*.22),m.closePath(),m.fill(),m.setTransform(1,0,0,1,0,0),qe(m,x,g,19)},256,1024),o=un(_t/2+.1,15.5,1.1,4.5,r),a=o.geometry.attributes.uv;for(let m=0;m<a.count;m++)a.setY(m,1-a.getY(m));s.add(o);let c=Xe((m,x,g)=>{m.fillStyle=t,m.fillRect(0,0,x,g),qe(m,x,g,23)},16,1024);for(let m of[-1,1])s.add(un(m*(_t-.22),(8.5+Dt.top)/2,.15,Dt.top-8.5,c,.012,48));let l=Xe((m,x,g)=>{m.fillStyle=t;for(let v=0;v<10;v++)m.fillRect(0,v/10*g,x,g/10*.5);qe(m,x,g,29)},16,1024);s.add(un(0,(17+Dt.top)/2,.15,Dt.top-17,l,.012,48));let h=Xe((m,x,g)=>{m.fillStyle="#e3b12c",m.fillRect(0,0,x,g),qe(m,x,g,31)},2048,16),u=Xe((m,x,g)=>{m.fillStyle=t,m.fillRect(0,0,x,g),qe(m,x,g,37)},2048,16),f=()=>0,d=(m,x,g)=>{let v=be(-260,260,m-x/2,m+x/2,.012,1,1,f),S=v.attributes.uv;for(let T=0;T<S.count;T++)S.setXY(T,S.getX(T)/520*6,S.getY(T));g.map.wrapS=ne;let M=new it(v,g);return M.receiveShadow=!0,M.renderOrder=1,M};s.add(d(Zt.centre-.12,.15,h)),s.add(d(Zt.centre+.12,.15,h)),s.add(d(Zt.z1-.4,.15,u)),s.add(d(Zt.z0+.4,.15,u));let p=Xe((m,x,g)=>{m.fillStyle=t;let v=12;for(let S=0;S<v;S++)m.fillRect(0,S/v*g+g/v*.25,x,g/v*.5);qe(m,x,g,41)},128,1024);s.add(un(7.5,Zt.centre,3,11.2,p,.012,1))}function Rd(s){let e=()=>0,r=new kt;r.moveTo(-3.2/2-.7,-.35-.1),r.lineTo(-3.2/2,-.2),r.lineTo(3.2/2,-.2),r.lineTo(3.2/2+.7,-.35-.1);let o=new ie(r,{depth:520,bevelEnabled:!1,steps:1});o.rotateY(Math.PI/2),o.translate(-520/2,0,0);let a=at.ballast(),c=o.clone(),l=c.attributes.position;for(let y=0;y<l.count;y++){let _=l.getX(y);l.setX(y,_<0?_:Yt.x0)}let h=o.clone(),u=h.attributes.position;for(let y=0;y<u.count;y++){let _=u.getX(y);u.setX(y,_>0?_:Yt.x1)}for(let y of[c,h]){ge(y,"box");let _=new it(y,a);_.receiveShadow=!0,_.castShadow=!1,s.add(_)}let f=ge(new nt(.2,.16,2),"box"),d=at.kerb();d.color.set(11051928);let p=[];for(let y=-520/2;y<520/2;y+=.62)(y<Yt.x0-.2||y>Yt.x1+.2)&&p.push(y);let m=new Ce(f,d,p.length),x=new ot;p.forEach((y,_)=>{let w=Math.sin(y*12.9898)*.012;x.makeRotationY(w),x.setPosition(y,-.245,0),m.setMatrixAt(_,x)}),m.receiveShadow=m.castShadow=!0,s.add(m);let g=new kt,v=[[-.065,0],[.065,0],[.065,.012],[.012,.03],[.009,.11],[.033,.122],[.033,.153],[-.033,.153],[-.033,.122],[-.009,.11],[-.012,.03],[-.065,.012]];g.moveTo(v[0][0],v[0][1]);for(let[y,_]of v.slice(1))g.lineTo(y,_);let S=new ie(g,{depth:520,bevelEnabled:!1});S.rotateY(Math.PI/2),S.translate(-520/2,-.153,0);let M=at.rail();for(let y of[-1,1]){let _=new it(S,M);_.position.z=y*hn/2+y*.035,_.castShadow=_.receiveShadow=!0,_.name="rail",s.add(_)}let T=Mt(1024,256,(y,_,w)=>{y.fillStyle="#c9952e",y.fillRect(0,0,_,w);let A=14;for(let b=0;b<A;b++){let E=.88+Math.random()*.2;y.fillStyle=`rgba(${210*E|0},${158*E|0},${60*E|0},1)`,y.fillRect(b/A*_+2,2,_/A-4,w-4)}y.strokeStyle="rgba(40,30,20,.75)",y.lineWidth=3;for(let b=0;b<=A;b++)y.beginPath(),y.moveTo(b/A*_,0),y.lineTo(b/A*_,w),y.stroke();y.globalCompositeOperation="multiply";for(let b=0;b<2500;b++)y.fillStyle=`rgba(90,80,70,${Math.random()*.12})`,y.fillRect(Math.random()*_,Math.random()*w,2+Math.random()*6,1+Math.random()*3);y.globalCompositeOperation="source-over"}),P=new xt({map:T,roughness:.82});P.userData.weather={grime:.5,wear:.7},P.name="deck";let N=new it(new nt(Yt.x1-Yt.x0,.05,hn-.16),P);N.position.set(0,-.025,0),N.receiveShadow=!0,s.add(N);for(let y of[-1,1]){let _=new it(new nt(Yt.x1-Yt.x0,.05,.95),P);_.position.set(0,-.025,y*(hn/2+.07+.475)),_.receiveShadow=!0,s.add(_)}let I=at.asphalt();for(let[y,_]of[[1.75,3.4],[-3.4,-1.75]]){let w=new it(be(Yt.x0,Yt.x1,y,_,-.002,1,1,e),I);w.receiveShadow=!0,s.add(w)}let C=jt("gravel_stones",{tile:2.4,color:9273968,weather:{moss:.3,grime:.4}});for(let[y,_]of[[1.9,3.6],[-3.6,-1.9]])for(let[w,A]of[[-520/2,Yt.x0],[Yt.x1,520/2]]){let b=new it(be(w,A,y,_,-.36,1,1,e),C);b.receiveShadow=!0,s.add(b)}}function Cd(s){let t=at.asphalt(),e=new it(be(-_t,_t,3.4,Dt.top+40,0,6,80),t);e.receiveShadow=!0,s.add(e);let n=at.kerb(),i=jt("concrete_floor_worn_001",{tile:1.2,color:12235688,weather:{grime:.5,moss:.2,wear:.4}});for(let T of[-1,1]){let P=T*_t,N=T*(_t+Bt),I=new it(fa(Math.min(P,P+T*.18),Math.max(P,P+T*.18),4.2,Dt.top+40,.15,.15,60,-.1),n);I.receiveShadow=I.castShadow=!0,s.add(I);let C=new it(be(Math.min(P,N),Math.max(P,N),4.2,Dt.top+40,.15,1,60),i);C.receiveShadow=!0,s.add(C)}let r=()=>0;for(let[T,P]of[[-30,-_t-Bt],[_t+Bt,30]]){let N=new it(be(T,P,3.6,7,0,1,1,r),t);N.receiveShadow=!0,s.add(N)}let o=-_t-Bt-1.2,a=-_t-Bt,c=Td(a,4,Dt.top+30,Ho,Pi),l=jt("rock_wall_02",{tile:1.1,color:11775136,name:"kenchiStone"});l.vertexColors=!0;let h=new it(c.stones,l);h.castShadow=h.receiveShadow=!0,h.name="retainingWall",s.add(h);let u=new it(c.bed,jt("concrete_wall_008",{tile:2,color:6446163,name:"kenchiMortar"}));u.castShadow=u.receiveShadow=!0,s.add(u);let f=new it(fa(o,a-Pi*4.4,4,Dt.top+30,2.6,4.2,60),at.stoneWall());f.castShadow=f.receiveShadow=!0,s.add(f);let d=new it(c.cap,at.concrete());d.castShadow=d.receiveShadow=!0,s.add(d);let p=at.foliage(4872748);p.side=Sn;let m=new it(be(-40,o,4,Dt.top+30,0,1,30,(T,P)=>Vt(P)+2.6+1.6*(P-4)/(Dt.top+26)),jt("rock_wall_02",{tile:3,color:7105106,weather:{moss:.6}}));m.receiveShadow=!0,s.add(m);let x=at.concrete(),g=_t+Bt,v=_t+Bt+.2,S=new it(fa(g,v,4,Dt.top+30,.95,.95,60),x);S.castShadow=S.receiveShadow=!0,s.add(S);let M=new it(be(v,40,4,Dt.top+30,.1,1,30),jt("concrete_floor_worn_001",{tile:2,color:10327690,weather:{grime:.5,moss:.4}}));M.receiveShadow=!0,s.add(M)}function Id(s){let t=()=>0,e=at.asphalt(),n=new it(be(-260,260,Zt.z0,-3.4,0,40,2,t),e);n.receiveShadow=!0,s.add(n);let i=at.kerb();for(let[h,u]of[[-260,Yt.x0],[Yt.x1,260]]){let f=ks(u-h,.2,.25,(h+u)/2,.05,Zt.z1+.1,i);s.add(f)}let r=jt("concrete_floor_worn_001",{tile:1.5,color:12762289,weather:{grime:.4,salt:.5,wear:.4}}),o=new it(be(-260,260,cn,Zt.z0,.15,40,1,t),r);o.receiveShadow=!0,s.add(o),s.add(ks(520,.2,.22,0,.05,Zt.z0-.05,i));let a=at.concrete();a.userData.weather={streaks:.9,salt:.8,grime:.5,moss:.5};let c=ks(520,4.3,.9,0,-1.95,cn-.45,a);s.add(c);let l=at.concrete();l.userData.weather={salt:1,moss:.8,grime:.6},s.add(ks(520,1.2,2.4,0,zs.y+.2,cn-2,l))}function Pd(s){let t=41,e=()=>((t=t*16807%2147483647)-1)/2147483646,n=Mt(1024,1024,(x,g,v)=>{let S=x.createImageData(g,v),M=64,T=new Float32Array(M*M).map(()=>e()),P=(N,I)=>{let C=Math.floor(N),y=Math.floor(I),_=N-C,w=I-y,A=(R,D)=>T[(D%M+M)%M*M+(R%M+M)%M],b=_*_*(3-2*_),E=w*w*(3-2*w);return(A(C,y)*(1-b)+A(C+1,y)*b)*(1-E)+(A(C,y+1)*(1-b)+A(C+1,y+1)*b)*E};for(let N=0;N<v;N++)for(let I=0;I<g;I++){let C=I/g*M,y=N/v*M,_=P(C*.25,y*.25)*.6+P(C,y)*.4,w=Math.sin(N/v*2*Math.PI*22+P(C*.35,y*.35)*9+I/g*2*Math.PI*2),A=Math.pow(Math.max(0,w),3)*.16-Math.pow(Math.max(0,-w),2)*.08,b=(e()-.5)*.22,E=.78+(_-.5)*.3+A+b,R=(N*g+I)*4;S.data[R]=205*E,S.data[R+1]=184*E,S.data[R+2]=150*E,S.data[R+3]=255}x.putImageData(S,0,0);for(let N=0;N<900;N++){let I=e()*g,C=e()*v,y=.8+e()*e()*4,_=e();x.fillStyle=_<.55?`rgba(${70+e()*40},${62+e()*30},${55+e()*25},0.9)`:_<.85?"rgba(235,228,214,0.85)":"rgba(120,95,70,0.8)",x.beginPath(),x.ellipse(I,C,y,y*(.5+e()*.5),e()*3,0,Math.PI*2),x.fill()}});n.wrapS=n.wrapT=ne,n.repeat.set(1/4,1/4);let i=new xt({map:n,roughness:.95,color:11049604,vertexColors:!0});i.name="sand";let o=be(-600,600,-70,-20.5,0,240,70,(x,g)=>zs.y+Math.max(-1.4,(g+21)*.02)-.12*Math.sin(x*.05)+.07*Math.sin(x*.31+g*.17)*Math.sin(g*.43-x*.11)),a=o.attributes.position,c=new Float32Array(a.count*3);for(let x=0;x<a.count;x++){let g=a.getZ(x),v=a.getX(x),S=-42+Math.sin(v*.05)*1.5,M=Math.min(1,Math.max(0,(S+6-g)/6)),T=1-.5*M*M;c[x*3]=T*(1-.06*M),c[x*3+1]=T*(1-.03*M),c[x*3+2]=T}o.setAttribute("color",new Lt(c,3));let l=new it(o,i);l.receiveShadow=!0,s.add(l),s.add(Ld());let h=new Ht,u=new gt;u.setAttribute("position",new tt([0,.8,0,0,9,0,3.2,.8,0],3)),u.computeVertexNormals();let f=rt(16052714,{rough:.7,side:se});h.add(new it(u,f));let d=new it(new nt(5,.8,1.6),rt(15263456,{rough:.5}));d.position.set(1.4,.4,0),h.add(d),h.position.set(150,Kn,-1500),h.rotation.y=.9,h.traverse(x=>{x.userData.distant=!0}),s.add(h);let p=(x,g,v,S,M,T)=>{let P=new oe(1,48,16,0,Math.PI*2,0,Math.PI/2),N=new it(P,rt(T,{rough:1}));return N.scale.set(v,S,M),N.position.set(x,Kn-1,g),N.userData.distant=!0,N};s.add(p(-3800,-2600,1500,170,700,3424302)),s.add(p(-9e3,-16e3,6e3,600,2500,5595514)),s.add(p(9e3,-26e3,9e3,1400,3e3,6976144)),s.add(p(3500,-3e4,6e3,900,2e3,8028312)),s.add(p(26e3,6e3,12e3,1800,6e3,6976144));let m=rt(5986892,{rough:1});for(let x of[-1,1]){let g=new it(new nt(2400,30,400),m);g.position.set(x*1500,-12,240),g.userData.distant=!0,s.add(g)}}function Ld(){let r=new vt(1,1,96,48);r.rotateX(-Math.PI/2);let o=r.attributes.position,a=new Float32Array(o.count*3),c=new j(2503455),l=new j(3359530),h=new j(8022613),u=new j(12169892),f=new j,d=(M,T)=>{let P=Math.sin(M*12.9898+T*78.233)*43758.5453;return P-Math.floor(P)};for(let M=0;M<o.count;M++){let T=o.getX(M)*2,P=o.getZ(M)*2,N=Math.hypot(T,P*1.1),I=Math.max(0,1-Math.pow(N,6)),C=ln.smoothstep(T,-1,-.82),y=1-.18*(T+.2)*(T+.2),_=1-.55*ln.smoothstep(T,.25,.95),w=105*C*y*_*Math.pow(I,.35);w+=(d(T*40,P*40)-.5)*6*(w>5?1:0),o.setXYZ(M,T*860/2,Math.max(-2,w),P*460/2);let A=w>2&&(C<.98||I<.6);f.copy(d(T*9,P*9)>.5?c:l),A&&f.copy(h),T>.45&&w<55&&w>4&&f.lerp(u,.65),a[M*3]=f.r,a[M*3+1]=f.g,a[M*3+2]=f.b}r.setAttribute("color",new Lt(a,3)),r.computeVertexNormals();let p=new Ht;p.add(new it(r,new xt({vertexColors:!0,roughness:.95})));let m=rt(13223356,{rough:.6}),x=new it(new St(4,6,56,10),m);x.position.set(-60,127,20),p.add(x);let g=new it(new St(13,8,8,12),m);g.position.set(-60,157,20),p.add(g);let v=new it(new St(1.2,2.5,14,8),m);v.position.set(-60,168,20),p.add(v);let S=rt(14209734,{rough:.7});for(let M=0;M<40;M++){let T=.45+d(M,1)*.5,P=(d(M,2)-.5)*.9,N=10+d(M,3)*22,I=6+d(M,4)*16,C=new it(new nt(N,I,N*.7),S),y=T*860/2,_=P*460/2,w=1-.55*ln.smoothstep(T,.25,.95);C.position.set(y,Math.max(0,105*w*.9-30)*d(M,5)+I/2,_),p.add(C)}return p.position.copy(ko),p.traverse(M=>{M.userData.distant=!0}),p}function $o(){let s=new Ht;return s.name="terrain",Rd(s),Cd(s),Id(s),wd(s),Ad(s),Pd(s),Xo(s),Zo(s),s.traverse(t=>{t.isMesh&&t.receiveShadow===!1&&!t.userData.distant&&(t.receiveShadow=!0)}),s}var xe='"Yu Gothic","Hiragino Sans","Noto Sans JP","Meiryo",sans-serif';function ma(s){let t=s;return()=>(t=t*16807%2147483647)/2147483647}function Ee(s,t,e,n=3,i=1){let r=ma(n);for(let o=0;o<t*e/60*i;o++)s.fillStyle=r()<.7?`rgba(40,35,30,${r()*.12})`:`rgba(255,250,240,${r()*.1})`,s.fillRect(r()*t,r()*e,1+r()*3,1+r()*2)}var Dd=[232,176,12],Nd=[24,22,20];function pa(s,t,e=Dd,n=Nd,i=5){let r=Mt(256,256,(o,a,c)=>{let l=o.createImageData(a,c),h=ma(i);for(let u=0;u<c;u++)for(let f=0;f<a;f++){let d=s==="diag"?(f+u)/a:u/c,m=Math.floor(d*t*2)%2===0?e:n,x=.93+h()*.12,g=(u*a+f)*4;l.data[g]=Math.min(255,m[0]*x),l.data[g+1]=Math.min(255,m[1]*x),l.data[g+2]=Math.min(255,m[2]*x),l.data[g+3]=255}o.putImageData(l,0,0),Ee(o,a,c,i,.6)});return r.wrapS=r.wrapT=ne,r}function Ud(s,t){let e=document.createElement("canvas");e.width=s,e.height=t;let n=e.getContext("2d"),i=t*.47,r=s*.52,o=n.createLinearGradient(0,0,0,i);o.addColorStop(0,"#6f93c4"),o.addColorStop(.6,"#b9c4cf"),o.addColorStop(1,"#efd6a6"),n.fillStyle=o,n.fillRect(0,0,s,i);let a=ma(11);for(let f=-10;f<s+10;f+=14+a()*18){let d=16+a()*26,p=14+a()*26;n.fillStyle=a()<.5?"#cbbfa8":a()<.5?"#9c9a94":"#e3ddcf",n.fillRect(f,i-p,d,p),n.fillStyle="#4b4b4f",n.beginPath(),n.moveTo(f-3,i-p),n.lineTo(f+d/2,i-p-8-a()*6),n.lineTo(f+d+3,i-p),n.fill(),n.fillStyle="rgba(60,70,80,0.55)";for(let m=0;m<2;m++)n.fillRect(f+3+m*d/2,i-p+5,d/4,p/4)}for(let f=0;f<9;f++)n.fillStyle=`rgb(${40+a()*30},${70+a()*30},${35+a()*20})`,n.beginPath(),n.arc(a()*s,i-8-a()*20,10+a()*16,0,Math.PI*2),n.fill();n.fillStyle="#5d564c",n.beginPath(),n.moveTo(0,i-60),n.lineTo(r-18,i-4),n.lineTo(r-18,i+2),n.lineTo(0,t),n.fill(),n.strokeStyle="rgba(30,26,22,0.6)",n.lineWidth=1;for(let f=-12;f<30;f++)n.beginPath(),n.moveTo(0,i-60+f*14),n.lineTo(r-18,i-1),n.stroke();n.fillStyle="#3c5a2c",n.beginPath(),n.moveTo(s,i-30),n.lineTo(r+20,i-3),n.lineTo(r+20,i+2),n.lineTo(s,t*.8),n.fill(),n.fillStyle="#8f8a82",n.beginPath(),n.moveTo(0,t),n.lineTo(r-18,i+2),n.lineTo(r+20,i+2),n.lineTo(s,t*.8),n.lineTo(s,t),n.fill(),n.fillStyle="#4e4d4c",n.beginPath(),n.moveTo(s*.08,t),n.lineTo(r-10,i+2),n.lineTo(r+12,i+2),n.lineTo(s*.98,t),n.fill(),n.strokeStyle="#d9d6cf",n.lineWidth=2;for(let[f,d]of[[s*.12,r-9],[s*.94,r+11]])n.beginPath(),n.moveTo(f,t),n.lineTo(d,i+2),n.stroke();n.fillStyle="#56524c";for(let[f,d]of[[s*.2,.9],[s*.83,.75],[s*.64,.5]])n.fillRect(f,i-90*d,3*d+1,100*d);let c=n.getImageData(0,0,s,t).data,l=document.createElement("canvas");l.width=s,l.height=t;let h=l.getContext("2d"),u=h.createImageData(s,t);for(let f=0;f<t;f++)for(let d=0;d<s;d++){let p=(d+.5)/s*2-1,m=(f+.5)/t*2-1,x=Math.hypot(p,m),g=.55+.45*x*x,v=Math.min(s-1,Math.max(0,Math.round((p*g+1)/2*s-.5))),S=Math.min(t-1,Math.max(0,Math.round((m*g+1)/2*t-.5))),M=(f*s+d)*4,T=(S*s+v)*4,P=1-.35*Math.pow(Math.min(1,x),3);u.data[M]=c[T]*P*.95,u.data[M+1]=c[T+1]*P*.98,u.data[M+2]=Math.min(255,c[T+2]*P*1.04),u.data[M+3]=255}return h.putImageData(u,0,0),l}var $t={mirrorView:()=>Mt(256,256,(s,t,e)=>s.drawImage(Ud(t,e),0,0)),diag:()=>pa("diag",2),band:()=>pa("band",1),redWhite:()=>pa("band",2,[200,30,28],[236,234,228],9),noParking:()=>Mt(256,256,(s,t,e)=>{let n=t/2,i=e/2,r=t/2;s.fillStyle="#eeeeea",s.beginPath(),s.arc(n,i,r,0,Math.PI*2),s.fill(),s.fillStyle="#c42020",s.beginPath(),s.arc(n,i,r*.965,0,Math.PI*2),s.fill(),s.fillStyle="#1d4c9c",s.beginPath(),s.arc(n,i,r*.79,0,Math.PI*2),s.fill(),s.save(),s.beginPath(),s.arc(n,i,r*.8,0,Math.PI*2),s.clip(),s.strokeStyle="#c42020",s.lineWidth=t*.1,s.beginPath(),s.moveTo(n-r,i-r),s.lineTo(n+r,i+r),s.stroke(),s.restore(),Ee(s,t,e,11)}),pedestrian:()=>Mt(256,256,(s,t,e)=>{s.fillStyle="#f0f0ec",s.fillRect(0,0,t,e),s.fillStyle="#1f55a8",s.fillRect(6,6,t-12,e-12),s.fillStyle="#f4f4f0",s.beginPath(),s.moveTo(t/2,e*.1),s.lineTo(t*.9,e*.86),s.lineTo(t*.1,e*.86),s.closePath(),s.fill(),s.fillStyle="#151515";for(let n=0;n<4;n++)s.fillRect(t*(.3+n*.11),e*.76,t*.06,e*.06);s.beginPath(),s.arc(t*.5,e*.36,t*.045,0,Math.PI*2),s.fill(),s.lineCap="round",s.strokeStyle="#151515",s.lineWidth=t*.045,s.beginPath(),s.moveTo(t*.5,e*.43),s.lineTo(t*.47,e*.6),s.moveTo(t*.47,e*.6),s.lineTo(t*.4,e*.73),s.moveTo(t*.47,e*.6),s.lineTo(t*.57,e*.72),s.moveTo(t*.42,e*.52),s.lineTo(t*.5,e*.45),s.lineTo(t*.59,e*.53),s.stroke(),Ee(s,t,e,13)}),stop:()=>Mt(256,222,(s,t,e)=>{let n=(i,r)=>{s.fillStyle=r,s.beginPath(),s.moveTo(i*1.7,i),s.lineTo(t-i*1.7,i),s.lineTo(t/2,e-i*2),s.closePath(),s.fill()};n(0,"#f0f0ea"),n(9,"#c8231e"),s.fillStyle="#f6f6f2",s.textAlign="center",s.textBaseline="middle",s.font=`bold 50px ${xe}`,s.fillText("\u6B62\u307E\u308C",t/2,e*.3),Ee(s,t,e,17)}),crossingAhead:()=>Mt(256,256,(s,t,e)=>{let n=(i,r)=>{s.fillStyle=r,s.beginPath(),s.moveTo(t/2,i),s.lineTo(t-i,e/2),s.lineTo(t/2,e-i),s.lineTo(i,e/2),s.closePath(),s.fill()};n(0,"#1a1a1a"),n(8,"#f2c21b"),n(16,"#1a1a1a"),n(20,"#f2c21b"),s.fillStyle="#1a1a1a",s.fillRect(t*.3,e*.45,t*.36,e*.1),s.fillRect(t*.55,e*.37,t*.13,e*.18),s.fillRect(t*.34,e*.39,t*.05,e*.07);for(let i of[.36,.47,.6])s.beginPath(),s.arc(t*i,e*.58,t*.045,0,Math.PI*2),s.fill();s.fillRect(t*.27,e*.63,t*.46,e*.015),Ee(s,t,e,19)}),intersectionName:()=>Mt(512,128,(s,t,e)=>{s.fillStyle="#e6e8ea",s.fillRect(0,0,t,e),s.fillStyle="#1d4a96",s.fillRect(4,4,t-8,e-8),s.fillStyle="#f5f5f2",s.textAlign="center",s.textBaseline="middle",s.font=`bold 60px ${xe}`,s.fillText("\u938C\u5009\u9AD8\u6821\u524D",t/2,e*.4),s.font="26px sans-serif",s.fillText("Kamakurakokomae",t/2,e*.8),Ee(s,t,e,23)}),routeSign:()=>Mt(512,296,(s,t,e)=>{s.fillStyle="#e6e8ea",s.fillRect(0,0,t,e),s.fillStyle="#1d4a96",s.fillRect(5,5,t-10,e-10),s.strokeStyle="#f2f2ee",s.fillStyle="#f2f2ee",s.lineWidth=10,s.beginPath(),s.moveTo(40,e*.62),s.lineTo(t-40,e*.62),s.moveTo(t/2,e*.62),s.lineTo(t/2,e*.9),s.stroke();let n=(o,a)=>{s.beginPath(),s.moveTo(o,e*.62-20),s.lineTo(o+a*26,e*.62),s.lineTo(o,e*.62+20),s.fill()};n(36,-1),n(t-36,1),s.textBaseline="middle",s.font=`bold 44px ${xe}`,s.textAlign="left",s.fillText("\u938C\u5009",34,e*.3),s.textAlign="right",s.fillText("\u6C5F\u306E\u5CF6",t-34,e*.3),s.font="18px sans-serif",s.textAlign="left",s.fillText("Kamakura",36,e*.46),s.textAlign="right",s.fillText("Enoshima",t-36,e*.46);let i=t/2,r=e*.28;s.fillStyle="#f2f2ee",s.beginPath(),s.moveTo(i-46,r-40),s.lineTo(i+46,r-40),s.lineTo(i+46,r+14),s.lineTo(i,r+46),s.lineTo(i-46,r+14),s.closePath(),s.fill(),s.fillStyle="#1d4a96",s.beginPath(),s.moveTo(i-40,r-34),s.lineTo(i+40,r-34),s.lineTo(i+40,r+11),s.lineTo(i,r+39),s.lineTo(i-40,r+11),s.closePath(),s.fill(),s.fillStyle="#f2f2ee",s.textAlign="center",s.font="bold 36px sans-serif",s.fillText("134",i,r+2),s.font=`bold 13px ${xe}`,s.fillText("\u56FD\u9053",i,r-24),Ee(s,t,e,29)}),cabinetSticker:()=>Mt(256,340,(s,t,e)=>{s.fillStyle="#f3f1ea",s.fillRect(0,0,t,e),s.strokeStyle="#d02420",s.lineWidth=6,s.strokeRect(6,6,t-12,e-12);let n=t/2,i=e*.33,r=t*.27;s.fillStyle="#1a1a1a",s.beginPath(),s.arc(n,i-r*.45,r*.14,0,Math.PI*2),s.fill(),s.lineCap="round",s.strokeStyle="#1a1a1a",s.lineWidth=11,s.beginPath(),s.moveTo(n,i-r*.28),s.lineTo(n-3,i+r*.2),s.lineTo(n-r*.3,i+r*.62),s.moveTo(n-3,i+r*.2),s.lineTo(n+r*.3,i+r*.6),s.moveTo(n-r*.35,i),s.lineTo(n,i-r*.2),s.lineTo(n+r*.35,i+r*.05),s.stroke(),s.strokeStyle="#d02420",s.lineWidth=14,s.beginPath(),s.arc(n,i,r,0,Math.PI*2),s.stroke(),s.beginPath(),s.moveTo(n-r*.7,i-r*.7),s.lineTo(n+r*.7,i+r*.7),s.stroke(),s.fillStyle="#c81f1b",s.textAlign="center",s.textBaseline="middle",s.font=`bold 40px ${xe}`,s.fillText("\u7ACB\u5165\u7981\u6B62",t/2,e*.7),s.fillStyle="#222",s.font=`bold 19px ${xe}`,s.fillText("\u95A2\u4FC2\u8005\u4EE5\u5916",t/2,e*.82),s.font=`15px ${xe}`,s.fillText("\u6C5F\u30CE\u5CF6\u96FB\u9244",t/2,e*.9),Ee(s,t,e,31,1.5)}),cabinetLabel:()=>Mt(256,160,(s,t,e)=>{s.fillStyle="#f2f2ec",s.fillRect(0,0,t,e),s.fillStyle="#2f8a4a",s.fillRect(0,0,t,e*.3),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font=`bold 26px ${xe}`,s.fillText("\u8E0F\u5207\u5236\u5FA1\u7BB1",t/2,e*.15),s.fillStyle="#222",s.font=`18px ${xe}`,s.fillText("\u938C\u5009\u9AD8\u6821\u524D1\u53F7\u8E0F\u5207",t/2,e*.5),s.fillText("\u7570\u5E38\u6642\u9023\u7D61\u5148",t/2,e*.68),s.font="bold 18px sans-serif",s.fillText("0466-xx-xxxx",t/2,e*.85),Ee(s,t,e,37,1.5)}),sosButton:()=>Mt(128,180,(s,t,e)=>{s.fillStyle="#eceae2",s.fillRect(0,0,t,e),s.fillStyle="#e8b414",s.fillRect(0,0,t,e*.3),s.fillStyle="#1a1a1a",s.textAlign="center",s.textBaseline="middle",s.font=`bold 20px ${xe}`,s.fillText("\u975E\u5E38\u30DC\u30BF\u30F3",t/2,e*.15),s.fillStyle="#b81c18",s.beginPath(),s.arc(t/2,e*.6,t*.26,0,Math.PI*2),s.fill(),s.fillStyle="#e03a30",s.beginPath(),s.arc(t/2-4,e*.6-4,t*.18,0,Math.PI*2),s.fill(),s.fillStyle="#222",s.font=`13px ${xe}`,s.fillText("\u62BC\u3057\u3066\u304F\u3060\u3055\u3044",t/2,e*.9),Ee(s,t,e,41,1.5)}),polePlate:s=>Mt(64,192,(t,e,n)=>{t.fillStyle="#f0f0ea",t.fillRect(0,0,e,n),t.fillStyle="#1d4a96",t.fillRect(0,0,e,n*.22),t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",t.font=`bold 16px ${xe}`,t.fillText("\u6771\u96FB",e/2,n*.11),t.fillStyle="#111",t.font=`bold 17px ${xe}`,"\uFF2B\uFF2B\u9AD8\u6821".split("").forEach((i,r)=>t.fillText(i,e/2,n*(.32+r*.12))),t.font="bold 16px sans-serif",t.fillText(String(s),e/2,n*.92),Ee(t,e,n,43+s,2)}),arrowLED:()=>Mt(128,96,(s,t,e)=>{let n=document.createElement("canvas");n.width=t,n.height=e;let i=n.getContext("2d");i.fillStyle="#fff",i.beginPath(),i.moveTo(t*.1,e/2),i.lineTo(t*.48,e*.1),i.lineTo(t*.48,e*.34),i.lineTo(t*.9,e*.34),i.lineTo(t*.9,e*.66),i.lineTo(t*.48,e*.66),i.lineTo(t*.48,e*.9),i.closePath(),i.fill();let r=i.getImageData(0,0,t,e).data;s.fillStyle="#000",s.fillRect(0,0,t,e);for(let o=3;o<e;o+=7)for(let a=3;a<t;a+=7){let c=r[(o*t+a)*4]>128;s.fillStyle=c?"#fff":"#0d0d0d",s.beginPath(),s.arc(a,o,2.6,0,Math.PI*2),s.fill()}}),speakerGrill:()=>Mt(64,64,(s,t,e)=>{s.fillStyle="#3a3c3e",s.fillRect(0,0,t,e),s.fillStyle="#0c0c0c";for(let n=6;n<e;n+=8)for(let i=6;i<t;i+=8)s.beginPath(),s.arc(i,n,2.2,0,Math.PI*2),s.fill()}),cabinetVent:()=>Mt(128,128,(s,t,e)=>{s.fillStyle="#b6b9b8",s.fillRect(0,0,t,e);for(let n=8;n<e-4;n+=10)s.fillStyle="#4d5050",s.fillRect(8,n,t-16,4),s.fillStyle="#dfe1df",s.fillRect(8,n+4,t-16,2);Ee(s,t,e,47,2)})};var ut=Math.PI,Y=(s=0,t=0,e=0)=>new L(s,t,e);function O(s=0,t=0,e=0,n=0,i=0,r=0,o=1){return new ot().compose(Y(s,t,e),new Ot().setFromEuler(new Qt(n,i,r)),Y(o,o,o))}var W=(...s)=>s.reduce((t,e)=>t.clone().multiply(e)),ft=(s,t,e)=>ge(new nt(s,t,e),"box");function lt(s,t,e,n=12,i=!1,r=0,o=ut*2){let a=new St(s,t,e,n,1,i,r,o),c=a.attributes.uv,l=2*ut*Math.max(s,t);for(let h=0;h<c.count;h++)c.setXY(h,c.getX(h)*l,c.getY(h)*e);return a}var dn=(s,t,e=16,n=s)=>lt(n,s,t,e).rotateX(ut/2);function Wt(s,t,e,n=8){let i=t.clone().sub(s),r=i.length(),o=lt(e,e,r,n);o.applyQuaternion(new Ot().setFromUnitVectors(Y(0,1,0),i.normalize()));let a=s.clone().add(t).multiplyScalar(.5);return o.translate(a.x,a.y,a.z)}function Ie(s,t,e=4){let n=new en(s);return new Mn(n,Math.max(4,s.length*2),t,e,!1)}function Li(s,t,e,n=14){let i=[];for(let r=0;r<=n;r++){let o=r/n;i.push(s.clone().lerp(t,o).add(Y(0,-4*e*o*(1-o),0)))}return i}function Fd(s){let t=new Ai(s,24);t.computeBoundingBox();let e=t.boundingBox,n=t.attributes.position,i=t.attributes.uv;for(let r=0;r<i.count;r++)i.setXY(r,(n.getX(r)-e.min.x)/(e.max.x-e.min.x),(n.getY(r)-e.min.y)/(e.max.y-e.min.y));return t}function Od(s){return new ie(s,{depth:.012,bevelEnabled:!1,curveSegments:24}).translate(0,0,-.013)}var Qn={circle:s=>new kt().absarc(0,0,s,0,ut*2,!1),rect:(s,t)=>{let e=new kt;return e.moveTo(-s/2,-t/2),e.lineTo(s/2,-t/2),e.lineTo(s/2,t/2),e.lineTo(-s/2,t/2),e.closePath(),e},invTri:s=>{let t=s*Math.sqrt(3)/2,e=new kt;return e.moveTo(-s/2,t/3),e.lineTo(0,-2*t/3),e.lineTo(s/2,t/3),e.closePath(),e},diamond:s=>{let t=new kt;return t.moveTo(0,s),t.lineTo(-s,0),t.lineTo(0,-s),t.lineTo(s,0),t.closePath(),t}},jn=class{constructor(){this.map=new Map}add(t,e,n){let i=e.index?e.toNonIndexed():e.clone();for(let r of Object.keys(i.attributes))r!=="position"&&r!=="normal"&&r!=="uv"&&i.deleteAttribute(r);i.attributes.normal||i.computeVertexNormals(),i.attributes.uv||i.setAttribute("uv",new tt(new Float32Array(i.attributes.position.count*2),2)),i.clearGroups(),i.morphAttributes={},n&&i.applyMatrix4(n),this.map.has(t)||this.map.set(t,[]),this.map.get(t).push(i)}build(t,{cast:e=!0,receive:n=!0,dynamic:i=!1,name:r="props"}={}){let o=[];for(let[a,c]of this.map){let l=le(c,!1);if(!l){console.error("props: merge failed for",a.name);continue}l.computeBoundingSphere();let h=new it(l,a);h.castShadow=e,h.receiveShadow=n,h.name=`${r}:${a.name}`,i&&(h.userData.dynamic=!0),t.add(h),o.push(h)}return this.map.clear(),o}};function Di(s,t,e,n,i){let r=new Ce(t,e,n.length);return n.forEach((o,a)=>r.setMatrixAt(a,o)),r.castShadow=r.receiveShadow=!0,r.name=i,r.computeBoundingSphere(),s.add(r),r}function Jo(s){let t=new Ht;t.name="props",s.add(t);let e=(_,w,A)=>{_.repeat.set(1/w,1/w);let b=at.paintedMetal(16777215,.5);return b.map=_,b.name=A,b},n=(_,w,A=.42)=>{let b=rt(16777215,{rough:A,weather:{salt:.25,grime:.25},name:w});return b.map=_,b},i=_=>{let w=at.lamp(_,.05);return w.color.set(2754309),w.roughness=.12,w},r=()=>{let _=at.lamp(16742936,.04);return _.emissiveMap=o,_.color.set(657930),_.name="ledArrow",_},o=$t.arrowLED(),a={diag:e($t.diag(),.7,"hazardDiag"),band:e($t.band(),.9,"hazardBand"),redWhite:e($t.redWhite(),.25,"redWhite"),yellow:at.paintedMetal(14854672,.5),black:at.paintedMetal(1447446,.5),hood:(()=>{let _=at.paintedMetal(1184274,.55);return _.side=se,_.name="hood",_})(),dark:at.paintedMetal(2895665,.45),signal:at.paintedMetal(4540747,.5),galv:at.galvanised(),steel:at.paintedMetal(8225668,.5),cabinet:at.paintedMetal(12567489,.48),white:at.paintedMetal(15131868,.5),orange:at.paintedMetal(14242844,.45),porcelain:rt(14276300,{rough:.25,weather:{grime:.3,salt:.2},name:"porcelain"}),insBrown:rt(5910044,{rough:.22,weather:{grime:.3},name:"insulatorBrown"}),pole:rt(11249308,{rough:.88,weather:{streaks:.6,grime:.45,moss:.15,salt:.25},name:"concretePole"}),concrete:at.concrete(),cable:at.cable(),copper:at.copper(),mirror:at.mirror(),lensOff:rt(1316888,{rough:.15,name:"lensOff"}),lampA:i(16718860),lampB:i(16718860),arrL:r(),arrR:r(),sigGreen:at.lamp(1630384,22),sigRed:at.lamp(16719888,22),streetLamp:at.lamp(16763274,.6)};a.lampA.name="lampA",a.lampB.name="lampB",a.mirror.userData.weather=void 0;let c={noParking:n($t.noParking(),"sign:noParking"),pedestrian:n($t.pedestrian(),"sign:pedestrian"),stop:n($t.stop(),"sign:stop"),crossing:n($t.crossingAhead(),"sign:crossingAhead"),isect:n($t.intersectionName(),"sign:intersection"),route:n($t.routeSign(),"sign:route134"),sticker:n($t.cabinetSticker(),"sticker",.6),label:n($t.cabinetLabel(),"label",.6),sos:n($t.sosButton(),"sos",.5),grill:n($t.speakerGrill(),"grill",.7),vent:n($t.cabinetVent(),"vent",.5),plate:n($t.polePlate(17),"polePlate",.6)},l=new jn,h=new jn,u=new jn,f=[];function d(_,w){l.add(a.concrete,ft(.56,.25,.56),W(_,O(0,.025,0))),l.add(a.diag,ft(.3,.5,.3),W(_,O(0,.4,0))),l.add(a.black,ft(.34,.03,.34),W(_,O(0,.665,0))),l.add(a.diag,lt(.06,.06,2.7,14),W(_,O(0,.65+1.35,0))),l.add(a.black,lt(.068,.068,.06,14),W(_,O(0,3.33,0)));for(let b of[-1,1])l.add(a.diag,ft(1.12,.16,.025),W(_,O(0,3.08,.085,0,0,b*.64)));l.add(a.black,dn(.035,.06),W(_,O(0,3.08,.1))),l.add(a.black,ft(.1,.12,.08),W(_,O(0,3.08,.04))),l.add(a.black,ft(.76,.07,.07),W(_,O(0,2.45,0)));for(let b of[1,-1]){let E=W(_,O(0,2.45,0,0,b>0?0:ut,0));for(let B of[-1,1]){let z=W(E,O(B*.265,0,0));l.add(a.black,dn(.205,.02,28),W(z,O(0,0,.05))),l.add(a.dark,dn(.125,.13,20),W(z,O(0,0,.125))),l.add(a.hood,lt(.142,.142,.24,18,!0,ut/2,ut).rotateX(ut/2),W(z,O(0,0,.22)));let V=new oe(.17,20,6,0,ut*2,0,.75).rotateX(ut/2).translate(0,0,-.17*Math.cos(.75));h.add(B<0?a.lampA:a.lampB,V,W(z,O(0,0,.19)))}let R=W(_,O(0,2.08,0,0,b>0?0:ut,0)),D=new vt(.17,.12),F=D.clone(),U=F.attributes.uv;for(let B=0;B<U.count;B++)U.setX(B,1-U.getX(B));h.add(b>0?a.arrL:a.arrR,D,W(R,O(-.1,0,.0665))),h.add(b>0?a.arrR:a.arrL,F,W(R,O(.1,0,.0665))),l.add(a.dark,ft(.16,.16,.1),W(_,O(0,2.82,b*.11))),l.add(c.grill,new vt(.13,.13),W(_,O(0,2.82,b*.161,0,b>0?0:ut,0)))}l.add(a.black,ft(.44,.17,.13),W(_,O(0,2.08,0))),l.add(a.black,ft(.46,.025,.17),W(_,O(0,2.175,0)));let A=W(_,O(w*.07,1.4,0,0,w*ut/2,0));l.add(a.white,ft(.18,.26,.1),W(A,O(0,0,.05))),l.add(c.sos,new vt(.16,.225),W(A,O(0,0,.101))),l.add(a.steel,Wt(Y(.075,.65,-.03),Y(.075,2.4,-.03),.014),_)}function p(_,w){l.add(a.concrete,ft(.7,.25,.56),W(_,O(0,.025,0))),l.add(a.diag,ft(.42,.6,.36),W(_,O(0,.45,0))),l.add(a.yellow,ft(.46,.06,.4),W(_,O(0,.78,0))),l.add(a.black,ft(.12,.14,.1),W(_,O(0,.86,.2))),l.add(a.black,dn(.03,.12),W(_,O(0,.92,.24)));let A=new Ht,b=new L,E=new Ot,R=new L;W(_,O(0,.92,.3)).decompose(b,E,R),A.position.copy(b),A.quaternion.copy(E),t.add(A);let D=new Ht;D.rotation.z=1.5,A.add(D),f.push(D);let F=new jn,U=w-.18;F.add(a.band,lt(.032,.044,U,12).rotateZ(-ut/2),O(.18+U/2,0,0)),F.add(a.black,dn(.075,.1,18),O(0,0,0)),F.add(a.black,ft(.3,.1,.07),O(.12,0,0)),F.add(a.black,ft(.55,.05,.05),O(-.27,0,0)),F.add(a.dark,ft(.13,.26,.11),O(-.5,-.03,0)),F.add(a.dark,ft(.13,.26,.11),O(-.36,-.03,0)),F.add(a.sigRed,lt(.035,.035,.02,10).rotateZ(-ut/2),O(w+.005,0,0)),F.build(D,{dynamic:!0,name:"gateArm"})}d(O(-4.35,0,3.12),1),d(O(4.35,0,-3.12),-1),p(O(-4.2,0,2.45),3.95),p(O(4.2,0,2.45,0,ut,0),3.95),p(O(-4.2,0,-2.45),3.95),p(O(4.2,0,-2.45,0,ut,0),3.95);{l.add(a.concrete,ft(1.7,.5,.75),O(5.62,-.2,3.4));let w=(A,b,E,R)=>(l.add(a.cabinet,ft(b,E,R),O(A,.05+.08+E/2,3.4)),l.add(a.dark,ft(b-.04,.08,R-.04),O(A,.09,3.4)),l.add(a.cabinet,ft(b+.07,.04,R+.1),O(A,.13+E+.02,3.4+.02)),l.add(a.dark,ft(.006,E-.12,.006),O(A,.13+E/2,3.4+R/2+.003)),l.add(a.dark,ft(.025,.12,.03),O(A+b*.38,.13+E*.55,3.4+R/2+.015)),l.add(c.vent,new vt(b*.6,.22),O(A,.13+.25,3.4+R/2+.002)),.13+E);w(5.22,.72,1.42,.5),w(5.97,.62,1.1,.46),l.add(c.sticker,new vt(.27,.36),O(5.13,1.12,3.4+.252)),l.add(c.label,new vt(.3,.19),O(5.97,.95,3.4+.232)),l.add(a.steel,Wt(Y(5.4,.1,3.4-.2),Y(5.4,-.25,2.6),.04),null),l.add(a.steel,Wt(Y(5.4,-.25,2.6),Y(4,-.25,2),.04),null)}{let _=[],w=lt(.03,.03,1.15,8);for(let[A,b]of[[3,-.36],[-3.18,-.36]])for(let E of[-1,1]){let R=E*4.95,D=E*150;for(let F=R;Math.abs(F)<=150;F+=E*2)_.push(O(F,b+.575,A));for(let F of[.32,.68,1.04])l.add(a.galv,Wt(Y(R,b+F,A),Y(D,b+F,A),.022,8))}Di(t,w,a.galv,_,"fencePosts")}{let _=E=>Vt(E)+2.6+1.6*(E-4)/116,w=-_t-Bt-.55,A=[],b=[];for(let E=4.3;E<72;E+=.13)A.push(O(w,_(E)+.5,E));for(let E=4.3;E<72;E+=2)b.push(O(w,_(E)+.55,E));Di(t,lt(.011,.011,1,5),a.galv,A,"wallRailBars"),Di(t,lt(.028,.028,1.1,8),a.galv,b,"wallRailPosts");for(let E of[.08,1.02]){let R=[];for(let D=4.3;D<=72;D+=2)R.push(Y(w,_(D)+E,D));l.add(a.galv,Ie(R,E>.5?.024:.016,8))}}{let _=[],w=[],A=cn-.22,b=.2;for(let E=-150;E<=150;E+=3)_.push(O(E,b+.52,A)),w.push(O(E,b+1.06,A));Di(t,lt(.048,.05,1.04,10),a.galv,_,"seaRailPosts"),Di(t,new oe(.055,10,6,0,ut*2,0,ut/2),a.galv,w,"seaRailCaps");for(let E of[.55,.98])l.add(a.galv,Wt(Y(-150,b+E,A+.05),Y(150,b+E,A+.05),.025,8));for(let E of[-2.4,-.8,.8,2.4])l.add(a.white,lt(.09,.1,.8,12),O(E,.15+.4,-17.25))}{let A=[-140,-95,-50,-6.4,6.6,50,95,140],b=Ii,E=Ii+.95,R=[];A.forEach((D,F)=>{let U=Math.abs(D)<10;l.add(a.concrete,lt(.2,.22,.4,12),O(D,-.36-.1,2.45)),l.add(U?a.diag:a.galv,lt(.085,.11,7.2,12),O(D,-.36+3.6,2.45)),l.add(a.galv,lt(.095,.095,.05,12),O(D,-.36+7.2,2.45));let B=F%2?.2:-.2;l.add(a.galv,Wt(Y(D,6.3,2.45),Y(D,6.3,B-.25),.032)),l.add(a.galv,Wt(Y(D,5.3,2.45),Y(D,5.3,B+.05),.028)),l.add(a.galv,Wt(Y(D,5.32,2.45-.05),Y(D,6.28,.6),.022));for(let z of[6.3,5.3])l.add(a.insBrown,dn(.055,.28,12),O(D,z,2.45-.3));for(let z of[6.3,5.3])for(let V=0;V<4;V++)l.add(a.insBrown,dn(.075,.02,12),O(D,z,2.45-.2-V*.065));l.add(a.insBrown,lt(.04,.04,.22,10),O(D,6.15,B)),l.add(a.galv,Wt(Y(D,5.3,B+.05),Y(D+.7,b+.02,B),.012)),l.add(a.galv,Wt(Y(D,6.65,2.45),Y(D,6.65,2.45+.45),.02)),l.add(a.porcelain,lt(.05,.06,.16,10),O(D,6.75,2.45+.4)),R.push({x:D,st:B})});for(let D=0;D+1<R.length;D++){let F=R[D],U=R[D+1],B=U.x-F.x,z=.6*(B/45)**2+.03;u.add(a.copper,Ie([Y(F.x+.7,b,F.st),Y(U.x+.7,b,U.st)],.0075)),u.add(a.cable,Ie(Li(Y(F.x,E,F.st),Y(U.x,E,U.st),z,16),.008)),u.add(a.cable,Ie(Li(Y(F.x,6.83,2.45+.4),Y(U.x,6.83,2.45+.4),z*1.3+.1,16),.012));let V=Math.max(1,Math.round(B/5));for(let J=1;J<V;J++){let ct=J/V,Q=F.x+B*ct,yt=F.st+(U.st-F.st)*ct,At=E-4*z*ct*(1-ct);u.add(a.cable,Wt(Y(Q,At,yt),Y(Q,b,yt),.003,4))}}}let m=0;function x(_,w,A={}){let b=Hs(_,w),E=A.ang??0,R=O(_,b,w,0,E,0),D=Q=>.175-.075*(Q+.5)/12.5;l.add(a.pole,lt(.1,.175,12.5,16),W(R,O(0,5.75,0))),l.add(a.pole,lt(.06,.1,.12,16),W(R,O(0,12.06,0)));let F=0;for(let Q=2.5;Q<10.4;Q+=.45,F++){let yt=F%2?.4:.4+ut,At=D(Q),Et=Y(Math.cos(yt),0,Math.sin(yt));l.add(a.galv,Wt(Et.clone().multiplyScalar(At-.02).setY(Q),Et.clone().multiplyScalar(At+.2).setY(Q),.011,5),R)}l.add(a.galv,ft(.08,.08,1.8),W(R,O(0,11.35,0)));for(let Q of[-1,1])l.add(a.galv,Wt(Y(0,10.85,0),Y(0,11.32,Q*.62),.014,5),R);let U=[];for(let Q of[-.78,.78])l.add(a.porcelain,lt(.045,.07,.16,10),W(R,O(0,11.47,Q))),l.add(a.porcelain,lt(.05,.05,.03,10),W(R,O(0,11.57,Q))),U.push(Y(0,11.6,Q).applyMatrix4(R));l.add(a.porcelain,lt(.045,.07,.16,10),W(R,O(0,12.2,0))),U.splice(1,0,Y(0,12.3,0).applyMatrix4(R)),l.add(a.galv,ft(.07,.07,1),W(R,O(0,9.65,0)));let B=[];for(let Q of[-.42,.42])l.add(a.porcelain,lt(.04,.055,.12,10),W(R,O(0,9.75,Q))),B.push(Y(0,9.83,Q).applyMatrix4(R));let z=Y(0,7.35,.28).applyMatrix4(R),V=Y(0,6.85,-.26).applyMatrix4(R);l.add(a.galv,ft(.06,.08,.3),W(R,O(0,7.4,.15))),l.add(a.galv,ft(.06,.08,.28),W(R,O(0,6.9,-.14)));for(let Q of[7.4,6.9,9.65,11.35])l.add(a.galv,lt(D(Q)+.012,D(Q)+.012,.06,16),W(R,O(0,Q,0)));if(A.transformer){l.add(a.signal,lt(.27,.27,.85,18),W(R,O(0,8.45,.55))),l.add(a.signal,lt(.29,.29,.05,18),W(R,O(0,8.9,.55))),l.add(a.galv,ft(.08,.5,.35),W(R,O(0,8.45,.25)));for(let Q of[-.12,0,.12])l.add(a.porcelain,lt(.025,.035,.16,8),W(R,O(Q,9,.55)));for(let Q of[-.2,.2])l.add(a.porcelain,lt(.03,.03,.3,8),W(R,O(Q,10.4,.22)));for(let Q of[-.2,.2])u.add(a.cable,Ie([Y(Q,10.25,.22),Y(Q*.7,9.6,.5),Y(Q*.5,9.05,.55)].map(yt=>yt.applyMatrix4(R)),.008))}if(A.coil){for(let[Q,yt]of[[7,.32],[6.75,.26]]){let At=new nn(yt,.014,5,28);l.add(a.cable,At,W(R,O(0,Q-yt*.4,.45,.25,0,.2)))}l.add(a.cable,Ie([Y(.16,9.6,.05),Y(.17,6,.05),Y(.17,2.6,.05)].map(Q=>Q.applyMatrix4(R)),.022),null),l.add(a.galv,lt(.04,.04,2.2,8),W(R,O(.18,1.5,.05)))}if(A.streetLight){let Q=A.streetLight;l.add(a.galv,Ie([Y(0,7.6,0),Y(Q*.7,8,0),Y(Q*1.6,8.05,0)].map(yt=>yt.applyMatrix4(R)),.035,8)),l.add(a.steel,ft(.55,.1,.24),W(R,O(Q*1.75,8.02,0))),l.add(a.streetLamp,new vt(.42,.16).rotateX(ut/2),W(R,O(Q*1.75,7.965,0)))}let J=A.plateAng??0,ct=D(2.2)+.006;return l.add(c.plate,new vt(.11,.33),W(R,O(Math.sin(J)*ct,2.2,Math.cos(J)*ct,0,J,0))),m++,{hv:U,lv:B,c1:z,c2:V}}let g=(_,w,A,b=1)=>{let E=_.distanceTo(w);u.add(a.cable,Ie(Li(_,w,(.016*E+.08)*b,Math.max(8,Math.round(E/2.5))),A))},v=(_,w,A=1)=>{for(let b=0;b<3;b++)g(_.hv[b],w.hv[b],.011,A);for(let b=0;b<2;b++)g(_.lv[b],w.lv[b],.013,A*1.15);g(_.c1,w.c1,.03,A*1.35),g(_.c2,w.c2,.02,A*1.25)};{let _=[-130,-97,-63,-30,4.4,38,72,106,140].map(U=>({x:U,p:x(U,4.6,{transformer:U===-30||U===72,coil:U===4.4,plateAng:U===4.4?-ut/2:0})})),w=[-120,-82,-44,-4.6,34,72,110].map(U=>({x:U,p:x(U,-4.4,{transformer:U===34,streetLight:U===-4.6?1:0,plateAng:0})}));for(let U of[_,w])for(let B=0;B+1<U.length;B++)v(U[B].p,U[B+1].p);let A=_.find(U=>U.x===4.4).p,b=w.find(U=>U.x===-4.6).p;for(let U=0;U<3;U++)g(A.hv[U],b.hv[2-U],.011,.8);g(A.c1,b.c1,.032,1.2),g(A.lv[0],b.lv[1],.013,1);let E=6.3,R=9.5,D=Vt(R)+.1;l.add(a.galv,lt(.05,.065,6.2,10),O(E,D+3.1,R)),l.add(a.galv,ft(.05,.05,.5),O(E,D+5.9,R));for(let[U,B,z,V]of[[A.lv[0],-.2,.01,3.5],[A.lv[1],.2,.01,3.2],[A.c2,0,.012,2.6]]){let J=Y(E,D+5.95,R+B),ct=U.distanceTo(J);u.add(a.cable,Ie(Li(U,J,.06*ct*V/3,12),z))}let F=_.find(U=>U.x===-30).p;for(let[U,B]of[[-22,8.2],[-36,8.6]]){let z=Y(U,5.2,B);u.add(a.cable,Ie(Li(F.lv[0],z,.5,12),.009))}}{let A=O(4.32,Hs(4.32,6.3),6.3,0,-.38,0);l.add(a.concrete,lt(.09,.1,.12,12),W(A,O(0,.02,0))),l.add(a.orange,lt(.038,.038,2.78,12),W(A,O(0,1.39,0))),l.add(a.redWhite,lt(.041,.041,.5,12),W(A,O(0,1.15,0))),l.add(a.orange,lt(.042,.042,.04,12),W(A,O(0,2.8,0))),l.add(a.orange,ft(.08,.16,.12),W(A,O(0,2.56,.05)));let b=W(A,O(0,2.56,.12)),E=Math.asin(.3),R=new oe(1,36,6,0,ut*2,0,E).rotateX(ut/2).translate(0,0,-Math.cos(E)),D=R.attributes.position,F=R.attributes.uv;for(let B=0;B<D.count;B++)F.setXY(B,D.getX(B)/.6+.5,D.getY(B)/.6+.5);let U=new xt({color:723981,emissive:16777215,emissiveMap:$t.mirrorView(),emissiveIntensity:1.5,roughness:.06,metalness:0});U.name="mirrorView",l.add(U,R,b),l.add(a.orange,new nn(.308,.024,8,40),W(b,O(0,0,.01))),l.add(a.orange,dn(.31,.06,32,.27),W(b,O(0,0,-.03))),l.add(a.orange,lt(.335,.335,.1,24,!0,ut/2+.5,ut-1).rotateX(ut/2),W(b,O(0,0,.04)))}function S(_,w,A,b,E){let R=Hs(_,w),D=O(_,R,w,0,A,0);l.add(a.concrete,lt(.08,.09,.12,10),W(D,O(0,.02,0))),l.add(a.galv,lt(.03,.03,b,10),W(D,O(0,b/2,0))),l.add(a.galv,new oe(.032,10,5,0,ut*2,0,ut/2),W(D,O(0,b,0)));for(let F of E){let U=W(D,O(0,F.y,.045));l.add(a.galv,Od(F.shape),U),l.add(F.mat,Fd(F.shape),W(U,O(0,0,.002)));for(let B of[-F.clamp,F.clamp])l.add(a.galv,ft(.08,.035,.05),W(D,O(0,F.y+B,.015)))}}S(-4.25,9.6,0,2.75,[{shape:Qn.circle(.3),mat:c.noParking,y:2.4,clamp:.15}]),S(-4.15,6.8,0,2.9,[{shape:Qn.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]),S(-4.4,34,0,2.6,[{shape:Qn.diamond(.43),mat:c.crossing,y:2.15,clamp:.18}]),S(4.4,40,0,2.6,[{shape:Qn.diamond(.43),mat:c.crossing,y:2.15,clamp:.18}]),S(9.4,-17.55,0,2.9,[{shape:Qn.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]),S(5.6,-5,ut,2.9,[{shape:Qn.rect(.6,.6),mat:c.pedestrian,y:2.5,clamp:.18}]);function M(_,w){l.add(a.signal,ft(1.2,.38,.14),_),l.add(a.signal,ft(1.26,.44,.02),W(_,O(0,0,-.08))),[-.4,0,.4].forEach((A,b)=>{let E=b===w?b===0?a.sigGreen:a.sigRed:a.lensOff;l.add(E,new We(.13,24),W(_,O(A,0,.072))),l.add(a.hood,lt(.155,.155,.12,16,!0,ut/2,ut).rotateX(ut/2),W(_,O(A,0,.13)))}),l.add(a.galv,ft(.06,.3,.06),W(_,O(0,.33,-.02)))}function T(_,w=!0){l.add(a.signal,ft(.32,.64,.18),_),l.add(w?a.sigRed:a.lensOff,new vt(.24,.24),W(_,O(0,.16,.091))),l.add(w?a.lensOff:a.sigGreen,new vt(.24,.24),W(_,O(0,-.16,.091)));for(let A of[.16,-.16])l.add(a.hood,lt(.15,.15,.1,12,!0,ut/2,ut).rotateX(ut/2),W(_,O(0,A+.02,.13)))}function P(_,w,A){l.add(a.concrete,lt(.2,.22,.2,12),O(_,.05,w)),l.add(a.galv,lt(.09,.12,A,14),O(_,A/2,w)),l.add(a.galv,lt(.1,.1,.04,14),O(_,A,w))}{P(-6.7,-4.75,6.2),l.add(a.galv,Wt(Y(-6.7,5.7,-4.75),Y(-6.7+3,5.7,-4.75),.065,10)),l.add(a.galv,Wt(Y(-6.7,6.15,-4.75),Y(-6.7+1.8,5.72,-4.75),.02,6)),M(O(-6.7+2.4,5.35,-4.75+.05),0),M(O(-6.7-.2,4.7,-4.75,0,-ut/2,0),2);let A=5.7,b=-4.75;P(A,b,6),l.add(a.galv,Wt(Y(A-1.4,5.5,b),Y(A+2.1,5.5,b),.06,10)),M(O(A-.85,5.15,b+.05),0),l.add(a.galv,ft(1.44,.39,.03),O(A+1.3,5.25,b-.01)),l.add(c.isect,new vt(1.4,.35),O(A+1.3,5.25,b+.007)),T(O(A,2.75,b+.2),!0),M(O(A+.2,4.6,b,0,ut/2,0),2);let E=9,R=-17.75;P(E,R,6),l.add(a.galv,Wt(Y(E,5.6,R),Y(E,5.6,R+4.2),.065,10)),M(O(E,5.25,R+3.6,0,ut/2,0),2),T(O(E,2.75,R+.2),!0);let D=26,F=-17.8;P(D,F,6.9),l.add(a.galv,Wt(Y(D,6.6,F),Y(D,6.6,F+6),.1,12)),l.add(a.galv,Wt(Y(D,6.15,F),Y(D,6.15,F+5.6),.05,10));let U=O(D+.08,5.65,F+4,0,ut/2,0);l.add(a.galv,ft(2.66,1.56,.05),W(U,O(0,0,-.03))),l.add(c.route,new vt(2.6,1.5),W(U,O(0,0,.001)))}for(let _=-116;_<=140;_+=32)l.add(a.concrete,lt(.18,.2,.15,12),O(_,.15+.02,-17.6)),l.add(a.galv,lt(.065,.09,7.8,12),O(_,.15+3.9,-17.6)),l.add(a.galv,Ie([Y(_,.15+7.6,-17.6),Y(_,.15+8.15,-17.6+.6),Y(_,.15+8.25,-17.6+1.6),Y(_,.15+8.2,-17.6+2)],.045,8)),l.add(a.steel,ft(.3,.12,.62),O(_,.15+8.16,-17.6+2.2)),l.add(a.streetLamp,new vt(.24,.5).rotateX(ut/2),O(_,.15+8.095,-17.6+2.2));l.build(t,{name:"props"}),h.build(t,{dynamic:!0,name:"propsLamp",cast:!1}),u.build(t,{cast:!0,receive:!1,name:"wires"});let N=(_,w,A)=>_+(w-_)*A,I=[0,0],C=[0,0],y=1.5;return{update(_,w){let A=!!w?.alarm,b=Math.floor(_/.6)%2,E=A&&b===0?1:0,R=A&&b===1?1:0;I=[N(I[0],E,.6),N(I[1],R,.6)],a.lampA.emissiveIntensity=.05+50*I[0],a.lampB.emissiveIntensity=.05+50*I[1];let D=A&&w?.fromLeft?1:0,F=A&&w?.fromRight?1:0;C=[D,F],a.arrL.emissiveIntensity=.04+16*C[0],a.arrR.emissiveIntensity=.04+16*C[1],y=(1-ln.clamp(w?.gate??0,0,1))*1.5;for(let B of f)B.rotation.z=y}}}var Bd={hatch:{L:4,W:.85,belt:.95,roof:1.47,cab:[1.55,2.2,3.4,3.9],lower:[[.02,.32],[0,.5],[.02,.64],[.1,.76],[.3,.83],[.9,.9],[1.6,.95],[3.9,.98],[3.98,.86],[4,.62],[3.98,.32]]},sedan:{L:4.6,W:.89,belt:.93,roof:1.43,cab:[1.75,2.45,3.45,4.05],lower:[[.02,.32],[0,.5],[.03,.62],[.12,.73],[.4,.8],[1.2,.86],[1.8,.93],[4,.95],[4.5,.93],[4.58,.84],[4.6,.6],[4.57,.32]]},kei:{L:3.4,W:.74,belt:1.05,roof:1.7,cab:[.95,1.4,3.3,3.38],lower:[[.02,.32],[0,.55],[.04,.78],[.2,.9],[.55,.96],[.95,1.05],[3.38,1.07],[3.4,.9],[3.4,.5],[3.38,.32]]}};function ga(s,t,e){let n=new kt;n.moveTo(s[0][0],s[0][1]);for(let r of s.slice(1))n.lineTo(r[0],r[1]);return n.closePath(),new ie(n,{depth:t*2-e*2,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelSegments:2,curveSegments:4}).translate(0,0,-(t-e))}function Ko(s){let t=rt(856340,{rough:.06,name:"carGlass"}),e=rt(1381653,{rough:.85,name:"tyre"}),n=rt(11843771,{rough:.3,metal:.9,name:"wheelHub"}),i=at.lamp(new j(1,.95,.85),.6);i.name="carHeadlamp";let r=at.lamp(new j(1,.08,.04),1.2);r.name="carTail";let o=rt(15262934,{rough:.5,name:"plate"}),a=rt(1842462,{rough:.6,name:"carTrim"}),c=new Map,l=(p,m,x)=>{m=m.index?m.toNonIndexed():m.clone();for(let g of Object.keys(m.attributes))g!=="position"&&g!=="normal"&&g!=="uv"&&m.deleteAttribute(g);m.attributes.uv||m.setAttribute("uv",new tt(new Float32Array(m.attributes.position.count*2),2)),m.applyMatrix4(x),m.computeVertexNormals(),c.has(p)||c.set(p,[]),c.get(p).push(m)},h={},u=p=>h[p]??(h[p]=rt(p,{rough:.28,metal:.25,weather:{grime:.15,salt:.1},name:"carPaint"})),f=[[12.5,Zt.z0+3,1,"hatch",15329507],[19,Zt.z0+3,1,"kei",13222568],[-13.5,Zt.z1-3,-1,"sedan",2764081],[-21.5,Zt.z1-3,-1,"hatch",10462376],[27,Zt.z1-3,-1,"kei",8003362],[-34,Zt.z0+3,1,"sedan",2043727]];for(let[p,m,x,g,v]of f){let S=Bd[g],M=new ot().makeTranslation(p,0,m).multiply(new ot().makeRotationY(x>0?Math.PI:0)).multiply(new ot().makeTranslation(-S.L/2,0,0)),T=(E,R,D)=>M.clone().multiply(new ot().makeTranslation(E,R,D));l(u(v),ga(S.lower,S.W,.07),M);let[P,N,I,C]=S.cab,y=S.belt-.02,_=S.roof;l(u(v),ga([[P,y],[N,_],[I,_],[C,y]],S.W-.1,.05),M);let w=_-.07,A=P+(N-P)*(w-y)/(_-y),b=C+(I-C)*(w-y)/(_-y);l(t,ga([[P-.012,y+.03],[A-.012,w],[b+.012,w],[C+.012,y+.03]],S.W-.085,0),M);for(let E of[-1,1])l(a,new nt(.07,w-y-.04,.01),T((P+C)/2+.1,(w+y)/2+.01,E*(S.W-.08)));for(let E of[.78,S.L-.78])for(let R of[-1,1])l(a,new St(.36,.36,.06,18).rotateX(Math.PI/2),T(E,.31,R*(S.W+.01))),l(e,new St(.3,.3,.2,18).rotateX(Math.PI/2),T(E,.3,R*(S.W-.08))),l(n,new St(.19,.19,.02,14).rotateX(Math.PI/2),T(E,.3,R*(S.W+.025)));for(let E of[-1,1])l(i,new nt(.06,.09,.32),T(.03,.7,E*(S.W-.22))),l(r,new nt(.06,.1,.26),T(S.L-.03,.8,E*(S.W-.18))),l(a,new nt(.16,.09,.14),T(S.cab[0]+.12,S.belt+.06,E*(S.W+.05)));for(let E of[.02,S.L-.02])l(a,new nt(.08,.16,S.W*2-.06),T(E,.42,0)),l(o,new nt(.03,.12,.33),T(E+(E<1?-.035:.035),.48,0))}let d=new Ht;d.name="cars";for(let[p,m]of c){let x=new it(le(m,!1),p);x.castShadow=x.receiveShadow=!0,x.name="cars:"+p.name,d.add(x)}return s.add(d),d}var Ni=new L;function Te(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ni.copy(t),Ni[n]=0,Ni.normalize();let l=.5*o/(o+a),h=1-Ni.angleTo(s)/c;return Math.sign(Ni[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ye=class s extends nt{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,m=new L,x=.5/o;for(let g=0,v=0;g<u.length;g+=3,v+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:m.set(1,0,0),d[v+0]=Te(m,l,"z","y",r,n),d[v+1]=1-Te(m,l,"y","z",r,e);break;case 1:m.set(-1,0,0),d[v+0]=1-Te(m,l,"z","y",r,n),d[v+1]=1-Te(m,l,"y","z",r,e);break;case 2:m.set(0,1,0),d[v+0]=1-Te(m,l,"x","z",r,t),d[v+1]=Te(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),d[v+0]=1-Te(m,l,"x","z",r,t),d[v+1]=1-Te(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),d[v+0]=1-Te(m,l,"x","y",r,t),d[v+1]=1-Te(m,l,"y","x",r,e);break;case 5:m.set(0,0,-1),d[v+0]=Te(m,l,"x","y",r,t),d[v+1]=1-Te(m,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function jo(s){let t=Math.abs(s),e=15,n=0;if(t>25)n=e*.5+(t-25);else if(t>10){let i=(t-10)/e;n=e*(i*i*i-.5*i*i*i*i)}return Math.sign(s)*(6.5*t+(12-6.5)*n)}function zd(s){let t=Math.abs(s),e=Math.min(1,Math.max(0,(t-10)/15));return 6.5+(12-6.5)*e*e*(3-2*e)}function tl(s){let t=-60,e=60;for(let n=0;n<50;n++){let i=(t+e)/2;jo(i)<s?t=i:e=i}return(t+e)/2}var xa=tl(-(25.2/2+4.8)),Gs=tl(25.2/2+4.8),Qo=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function el(s){let t=Math.round((s-12)/75),e=12+t*75,n=s-e,i=(t&1)===0?1:-1,r=i*jo(n),o=xa-30;o=Math.max(o,-e+.5);let a=xa-1.5-o,c=Math.min(5,Math.max(.5,a-7)),l=o+c,h=Math.min(7,xa-1.5-l),u=Gs+4,f=n>=o&&n<u,d=0;return n>=l&&n<Gs?d=Qo((n-l)/h):n>=Gs&&(d=1-Qo((n-Gs)/6)),{alarm:f,gate:d,fromLeft:f&&i>0,fromRight:f&&i<0,x:r,dir:i,speed:zd(n),pass:t,tau:n}}var Tt=1.225,Xt=12.6,ce=.24,Ui=.78,Oi=3,_a=.1,nl=6,Fe=.43,Ys=9,_e=1.9,Hd=6,Tn=[[3.05,0],[3.13,.012],[3.2,.04],[3.26,.085],[3.31,.15],[3.36,.25],[3.42,.4],[3.47,.58],[3.51,.78],[3.54,.98],[3.555,1.12],[3.56,Tt]],ya=s=>{for(let t=1;t<Tn.length;t++){let[e,n]=Tn[t-1],[i,r]=Tn[t];if(s<=r)return e+(i-e)*(s-n)/Math.max(1e-6,r-n)}return Tn[Tn.length-1][0]},Le={green:new j(2055229),cream:new j(15260856),roof:new j(5003858),inLow:new j(9275256),inHigh:new j(13617336),ceil:new j(15921126)},kd=(s,t)=>t>.11?Le.roof:s>=2.92?Le.green:s>=1.72?Le.cream:Le.green,En=[1.85,2.72],ei=[1.58,2.72],qs=[1.8,2.74],Fi=[[10.25,11.15],[2.72,3.62]],Zs=[[11.32,11.78],[8.85,9.9],[7.63,8.68],[6.41,7.46],[5.19,6.24],[3.97,5.02],[.95,2.37]],va=Fi.map(([s,t])=>[s+.2,t-.2]),Ma=[[-1,-.07],[.07,1]],Pe=(()=>{let s=[],t=(e,n)=>s.push({y:e,d:n,c:kd(e,n)});t(.9,.07),t(.96,.025),t(1.04,.004),t(1.12,0),t(1.58,0),t(1.72,0),s.push({y:1.72,d:0,c:Le.cream}),t(1.8,0),t(1.85,0),t(2.72,0),t(2.74,0),t(2.84,0),s.push({y:2.92,d:0,c:Le.cream}),t(2.92,0),t(3,0);for(let[e,n]of Tn){if(n>.11&&s[s.length-1].d<=.11){let i=ya(.11);s.push({y:i,d:.11,c:Le.green}),s.push({y:i,d:.11,c:Le.roof})}t(e,n)}return s})(),Vs=(s,t)=>Math.sign(s)*Math.pow(Math.abs(s),2/t);function Gd(){let s=[],t=new Set;for(let r=0;r<=28;r++)t.add(-Math.PI/2+Math.PI*r/28);for(let[r,o]of Ma)for(let a of[r,o])t.add(Math.asin(Math.sign(a)*Math.pow(Math.abs(a)/Tt,Oi/2)));for(let r of[-.8,.8,-.45,.45])t.add(Math.asin(Math.sign(r)*Math.pow(Math.abs(r)/Tt,Oi/2)));let e=[...t].sort((r,o)=>r-o),n=new Set([Xt-Ui,ce+_a]);for(let r of[...Zs,...Fi,...va])n.add(r[0]),n.add(r[1]);for(let r=1;r<12;r+=1.5)n.add(r);let i=[...n].sort((r,o)=>o-r);for(let r of e)r>-Math.PI/2+1e-6&&r<Math.PI/2-1e-6&&s.push({k:"f",p:r});for(let r of i)s.push({k:"s",x:r,s:1});for(let r=1;r<12;r++)s.push({k:"i",p:Math.PI/2-Math.PI*r/12});for(let r of[...i].reverse())s.push({k:"s",x:r,s:-1});return s}function wn(s,t){let e=Math.max(0,Tt-t),n=Xt-.9*t,i=Math.max(Ui-.45*t,.22),r=n-i;return s.k==="f"?[r+i*Vs(Math.cos(s.p),Oi),e*Vs(Math.sin(s.p),Oi)]:s.k==="i"?[ce+.04*Math.max(0,t-.3)+_a-_a*Vs(Math.cos(s.p),nl),e*Vs(Math.sin(s.p),nl)]:[Math.min(s.x,r-1e-4),s.s*e]}var ti=(s,t)=>s>t[0]&&s<t[1];function Ws(s,t,e,n){let i=(e+n)/2,[r,o]=wn(s,0),[a,c]=wn(t,0),l=(r+a)/2,h=(o+c)/2;return s.k==="s"&&t.k==="s"&&(Zs.some(u=>ti(l,u))&&ti(i,En)||va.some(u=>ti(l,u))&&ti(i,ei))?"win":s.k==="f"&&t.k==="f"&&Ma.some(u=>ti(h,u))&&ti(i,qs)?"screen":null}var $s=class{constructor(){this.m=new Map}add(t,e,n=null,i=null){this.m.has(t)||this.m.set(t,[]);let r=e.index?e.toNonIndexed():e.clone();r.attributes.normal||r.computeVertexNormals(),n&&r.applyMatrix4(n);let o=r.attributes.position.count,a=new gt;if(a.setAttribute("position",r.attributes.position),a.setAttribute("normal",r.attributes.normal),a.setAttribute("uv",r.attributes.uv??new Lt(new Float32Array(o*2),2)),t.vertexColors)if(r.attributes.color&&!i)a.setAttribute("color",r.attributes.color);else{let c=i??new j(1,1,1),l=new Float32Array(o*3);for(let h=0;h<o;h++)l[h*3]=c.r,l[h*3+1]=c.g,l[h*3+2]=c.b;a.setAttribute("color",new Lt(l,3))}this.m.get(t).push(a)}build(t){for(let[e,n]of this.m){let i=new it(le(n,!1),e);i.castShadow=i.receiveShadow=!0,i.userData.dynamic=!0,i.name="train:"+(e.name||"part"),t.add(i)}}},R_=new ot,Vd=new Ot,Sa=new L(1,1,1),K=(s,t,e,n=0,i=0,r=0)=>new ot().compose(new L(s,t,e),Vd.setFromEuler(new Qt(n,i,r)),Sa);function Jt(s,t,e,n=8){let i=new L(...s),r=new L(...t),o=i.distanceTo(r),a=new St(e,e,o,n,1),c=new Ot().setFromUnitVectors(new L(0,1,0),r.clone().sub(i).normalize());return a.applyMatrix4(new ot().compose(i.clone().add(r).multiplyScalar(.5),c,Sa)),a}function Js(s,t,e=24,n=6){return new Mn(new en(s.map(i=>new L(...i))),e,t,n,!1)}function il(s,t,e){let n=new kt,i=-s/2,r=-t/2;return n.moveTo(i+e,r),n.lineTo(i+s-e,r),n.quadraticCurveTo(i+s,r,i+s,r+e),n.lineTo(i+s,r+t-e),n.quadraticCurveTo(i+s,r+t,i+s-e,r+t),n.lineTo(i+e,r+t),n.quadraticCurveTo(i,r+t,i,r+t-e),n.lineTo(i,r+e),n.quadraticCurveTo(i,r,i+e,r),n}function Wd(){let s=new sn({vertexColors:!0,roughness:.38,metalness:0,clearcoat:.55,clearcoatRoughness:.18});s.userData.weather={grime:.12,salt:.06},s.name="enodenBody";let t=new xt({vertexColors:!0,roughness:.75,side:se,emissive:new j(1,.86,.68),emissiveIntensity:.1});t.name="lining";let e=new sn({color:1317920,roughness:.03,metalness:0,transparent:!0,opacity:.55,envMapIntensity:1.8,side:se,depthWrite:!1});e.name="trainGlass";let n=e.clone();n.opacity=.5,n.name="screenGlass";let i={body:s,lining:t,glass:e,screen:n,alu:rt(12172476,{rough:.32,metal:.85,weather:{grime:.2},name:"trainAlu",side:se}),gasket:rt(1447446,{rough:.7,name:"gasket"}),under:rt(2566182,{rough:.7,metal:.2,weather:{grime:.75,rust:.25},name:"underfloor"}),bogie:rt(1974046,{rough:.6,metal:.3,weather:{grime:.8,rust:.35},name:"bogie"}),spring:rt(3814963,{rough:.5,metal:.6,weather:{rust:.5,grime:.5},name:"spring"}),roofEq:rt(9409679,{rough:.55,metal:.3,weather:{grime:.55,salt:.3},name:"roofEquipment"}),darkRoof:rt(3882812,{rough:.7,weather:{grime:.5},name:"roofDark"}),panto:rt(10331043,{rough:.35,metal:.85,weather:{grime:.35},name:"pantograph"}),pantoBlack:rt(2237218,{rough:.45,metal:.4,weather:{grime:.4},name:"pantoBlack"}),insulator:rt(9063212,{rough:.25,name:"insulator"}),rubber:at.rubber(),seat:rt(8141360,{rough:.95,name:"seatMoquette"}),floor:rt(7235420,{rough:.8,name:"trainFloor",emissive:new j(1,.86,.68),emissiveIntensity:.08}),people:new xt({vertexColors:!0,roughness:.85,emissive:new j(1,.86,.68),emissiveIntensity:.05}),strap:rt(15263454,{rough:.5,name:"strap",emissive:new j(1,.9,.75),emissiveIntensity:.15}),ceilLight:at.lamp(new j(1,.86,.68),5.5),wheel:rt(4867392,{rough:.42,metal:.9,weather:{rust:.35,grime:.55},name:"wheel"}),chrome:rt(13685716,{rough:.18,metal:1,name:"chrome"})};return i.people.name="passengers",i.ceilLight.name="ceilLight",i}function Xd(s){return Mt(256,96,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle="#e7d9a8",t.font='bold 78px "Arial Narrow", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s,e/2,n/2+4)})}function qd(){return Mt(256,64,(s,t,e)=>{s.fillStyle="#f4f1e8",s.fillRect(0,0,t,e),s.fillStyle="#121212",s.font='bold 40px "Yu Gothic", "Meiryo", sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText("\u85E4 \u6CA2",t*.38,e/2+2),s.fillStyle="#1f5c3d",s.fillRect(t*.72,8,t*.22,e-16),s.fillStyle="#f4f1e8",s.font="bold 30px sans-serif",s.fillText("\u5404",t*.83,e/2+2)})}function sl(s,t,e){let n=new Ht,i=new $s,r=Gd(),o=r.length;{let I=[],C=[],y=[];for(let w of Pe)for(let A of r){let[b,E]=wn(A,w.d);I.push(b,w.y,E),C.push(w.c.r,w.c.g,w.c.b)}for(let w=0;w<Pe.length-1;w++)for(let A=0;A<o;A++){let b=(A+1)%o;if(Ws(r[A],r[b],Pe[w].y,Pe[w+1].y))continue;let E=w*o+A,R=w*o+b,D=(w+1)*o+b,F=(w+1)*o+A;y.push(E,D,R,E,F,D)}let _=new gt;_.setAttribute("position",new tt(I,3)),_.setAttribute("color",new tt(C,3)),_.setIndex(y),Xs(_,!0),_.computeVertexNormals(),i.add(s.body,_)}let a=.07,c=[{y:1.05,d:0},...Pe.filter(I=>I.y>=1.12).map(I=>({y:I.y,d:I.d}))],l=I=>I.y-(I.d>0?.1*Math.min(1,I.d/.3):0),h=I=>I.d>.05?Le.ceil:I.y<1.84?Le.inLow:Le.inHigh;{let I=[],C=[],y=[];for(let R of c)for(let D of r){let[F,U]=wn(D,R.d+a),B=h(R);I.push(F,l(R),U),C.push(B.r,B.g,B.b)}for(let R=0;R<c.length-1;R++)for(let D=0;D<o;D++){let F=(D+1)%o;if(Ws(r[D],r[F],c[R].y,c[R+1].y))continue;let U=R*o+D,B=R*o+F,z=(R+1)*o+F,V=(R+1)*o+D;y.push(U,z,B,U,V,z)}let _=new gt;_.setAttribute("position",new tt(I,3)),_.setAttribute("color",new tt(C,3)),_.setIndex(y),Xs(_,!1),_.computeVertexNormals(),i.add(s.lining,_);let w=[],A=[],b=(Xt+ce)/2;w.push(b,1.05,0);for(let R of r){let[D,F]=wn(R,a);w.push(D,1.05,F)}for(let R=0;R<o;R++)A.push(0,1+(R+1)%o,1+R);let E=new gt;E.setAttribute("position",new tt(w,3)),E.setIndex(A),Xs(E,null,new L(0,1,0)),E.computeVertexNormals(),i.add(s.floor,E)}{let I=[],C=[],y=[],_=(A,b,E)=>{let[R,D]=wn(A,E);return[R,b,D]};for(let A=0;A<Pe.length-1;A++)for(let b=0;b<o;b++){let E=(b+1)%o,R=Pe[A].y,D=Pe[A+1].y,F=Ws(r[b],r[E],R,D);if(!F)continue;let U=(V,J,ct,Q,yt)=>V.push(...J,...ct,...Q,...J,...Q,...yt),B=F==="screen"?.025:.04;U(F==="screen"?y:C,_(r[b],R,B),_(r[E],R,B),_(r[E],D,B),_(r[b],D,B));let z=(V,J)=>J<0||J>=Pe.length-1||!Ws(r[(V+o)%o],r[(V+1+o)%o],Pe[J].y,Pe[J+1].y);z(b,A-1)&&U(I,_(r[b],R,0),_(r[E],R,0),_(r[E],R,a),_(r[b],R,a)),z(b,A+1)&&U(I,_(r[b],D,0),_(r[E],D,0),_(r[E],D,a),_(r[b],D,a)),z(b-1,A)&&U(I,_(r[b],R,0),_(r[b],D,0),_(r[b],D,a),_(r[b],R,a)),z(b+1,A)&&U(I,_(r[E],R,0),_(r[E],D,0),_(r[E],D,a),_(r[E],R,a))}let w=A=>{let b=new gt;return b.setAttribute("position",new tt(A,3)),b.computeVertexNormals(),b};i.add(s.alu,w(I)),i.add(s.glass,w(C)),i.add(s.screen,w(y))}for(let I of[1,-1]){let C=I*(Tt+.004);for(let[y,_]of Zs){_-y>.8&&i.add(s.alu,new nt(_-y,.035,.03),K((y+_)/2,2.44,I*(Tt-.03)));for(let w of En)i.add(s.gasket,new nt(_-y+.03,.022,.012),K((y+_)/2,w+(w===En[0]?-.008:.008),C));for(let w of[y,_])i.add(s.gasket,new nt(.022,En[1]-En[0]+.03,.012),K(w+(w===y?-.008:.008),(En[0]+En[1])/2,C))}for(let[y,_]of Fi){for(let w of[y,_])i.add(s.gasket,new nt(.014,1.86,.01),K(w,.98+.93,C));i.add(s.gasket,new nt(_-y,.014,.01),K((y+_)/2,2.84,C)),i.add(s.alu,new nt(_-y-.02,.05,.22),K((y+_)/2,.93,I*(Tt-.09)));for(let[w,A]of va.filter(b=>b[0]>y&&b[1]<_)){for(let b of ei)i.add(s.gasket,new nt(A-w+.03,.022,.012),K((w+A)/2,b,C));for(let b of[w,A])i.add(s.gasket,new nt(.022,ei[1]-ei[0]+.03,.012),K(b,(ei[0]+ei[1])/2,C))}i.add(s.chrome,Jt([y-.08,1.25,I*(Tt+.04)],[y-.08,1.85,I*(Tt+.04)],.012)),i.add(s.alu,new nt(_-y+.2,.02,.03),K((y+_)/2,3,I*(Tt+.012)))}{let y=[...Zs,...Fi].sort((b,E)=>b[0]-E[0]);for(let b=0;b+1<y.length;b++){let E=(y[b][1]+y[b+1][0])/2;y[b+1][0]-y[b][1]<.25||i.add(s.gasket,new nt(.006,1.86,.004),K(E,2.02,I*(Tt+.001)))}let _=ce+.3,w=Xt-Ui-.1;i.add(s.alu,new nt(w-_,.016,.01),K((_+w)/2,1.72,I*(Tt+.004)));let A=new oe(.008,5,3);for(let b of[1.17,2.97])for(let E=_;E<=w;E+=.11)b<2&&Fi.some(([R,D])=>E>R-.03&&E<D+.03)||i.add(s.alu,A,K(E,b,I*(Tt+.002)))}i.add(s.alu,new nt(Xt-Ui-ce-.4,.028,.03),K((Xt-Ui+ce)/2,3.07,I*(Tt+.006)))}let u=(I,C)=>{let y=C>3.05?Tn.find(w=>w[0]>=C)?.[1]??0:0,_=Math.asin(Math.sign(I)*Math.min(1,Math.pow(Math.abs(I)/Math.max(.001,Tt-y),Oi/2)));return wn({k:"f",p:_},y)[0]},f=at.lamp(new j(1,.85,.62),60);f.name="headlight";let d=at.lamp(new j(1,.06,.03),0);d.name="taillight";let p=new xt({map:qd(),emissiveMap:null,emissive:16777215,emissiveIntensity:0,roughness:.4});p.emissiveMap=p.map,p.emissiveIntensity=1.6,p.name="destBoard";{let I=u(0,3.1),C=new vn([[0,-.06],[.15,-.06],[.16,0],[.155,.05],[.13,.07]].map(U=>new G(U[0],U[1])),20);i.add(s.body===null?s.alu:s.chrome,C,K(I-.02,3.13,0,0,0,-Math.PI/2));let y=new We(.125,20);i.add(f,y,K(I+.052,3.13,0,0,Math.PI/2,0));for(let U of[-.8,.8]){let B=u(U,1.4),z=Math.atan2(U,1)*0,V=new St(.085,.085,.05,16);i.add(s.chrome,V,K(B+.01,1.38,U,0,z,Math.PI/2)),i.add(d,new We(.07,16),K(B+.037,1.38,U,0,Math.PI/2,0)),i.add(f,new We(.05,12),K(B+.02,1.58,U*.88,0,Math.PI/2,0))}let _=u(0,2.88),w=new vt(.78,.2);i.add(p,w,K(_+.006,2.86,0,0,Math.PI/2,0)),i.add(s.gasket,new nt(.02,.24,.84),K(_-.003,2.86,0));for(let[U,B]of Ma){let z=[];for(let J=0;J<=10;J++){let ct=U+(B-U)*J/10;z.push([u(ct,2)+.006,ct])}for(let J of qs)for(let ct=0;ct<10;ct++){let[Q,yt]=z[ct],[At,Et]=z[ct+1];i.add(s.gasket,Jt([Q,J,yt],[At,J,Et],.014,5))}for(let[J,ct]of[z[0],z[10]])i.add(s.gasket,Jt([J,qs[0],ct],[J,qs[1],ct],.014,5));let V=(U+B)/2;i.add(s.gasket,Jt([u(V,1.9)+.02,1.86,V+.25],[u(V,2.4)+.02,2.45,V-.05],.009,5))}let A=Xd(t),b=new xt({map:A,transparent:!0,roughness:.4,alphaTest:.3});b.name="numberFront",i.add(b,new vt(.42,.16),K(u(0,1.2)+.008,1.2,0,0,Math.PI/2,0));let E=new xt({map:A,transparent:!0,roughness:.4,alphaTest:.3,polygonOffset:!0,polygonOffsetFactor:-2});E.name="numberSide",i.add(E,new vt(.5,.19),K(9.2,1.42,Tt+.003,0,0,0)),i.add(E,new vt(.5,.19),K(9.2,1.42,-Tt-.003,0,Math.PI,0));let R=[],D=[];for(let U=0;U<=16;U++)D.push(-1.05+2.1*U/16);for(let U=0;U<16;U++){let B=D[U],z=D[U+1],V=u(B,1)-.06,J=u(z,1)-.06;R.push(V,.32,B,J,.32,z,J+.06,.92,z,V,.32,B,J+.06,.92,z,V+.06,.92,B)}let F=new gt;F.setAttribute("position",new tt(R,3)),Xs(F,null,new L(1,0,0)),F.computeVertexNormals(),i.add(s.under,F),i.add(s.bogie,new nt(.12,.12,1.9),K(u(0,1)-.02,.9,0)),i.add(s.bogie,new nt(.7,.12,.14),K(Xt-.2,.6,0)),i.add(s.bogie,new nt(.16,.22,.26),K(Xt+.12,.6,0));for(let U of[-.3,.3])i.add(s.rubber,Js([[Xt-.2,.75,U],[Xt+.02,.6,U*1.1],[Xt-.05,.42,U*1.2]],.02,10,5))}i.add(s.under,new nt(Xt-ce-1.4,.12,2.2),K((Xt+ce)/2-.3,.86,0));let m=[[2.2,1.3,.42,1.6],[4.4,1.6,.38,1.9],[6,1.1,.46,1.5],[7.2,.7,.3,1.7]];for(let[I,C,y,_]of m)i.add(s.under,new Ye(C,y,_,2,.03),K(I,.8-y/2,0));i.add(s.spring,new St(.17,.17,1.2,14),K(5.2,.58,.75,0,0,Math.PI/2));for(let[I,C]of e){let y=ya(0)+0,_=new Ye(C,.34,1.52,3,.07);i.add(s.roofEq,_,K(I,3.53+.17,0));for(let w of[1,-1])i.add(s.darkRoof,new nt(C-.5,.16,.01),K(I,3.71,w*.765));for(let w of[-C/4,C/4])i.add(s.darkRoof,new St(.3,.3,.02,20),K(I+w,3.875,0))}i.add(s.darkRoof,new nt(Xt-ce-3,.03,.12),K((Xt+ce)/2,3.565,.45)),i.add(s.chrome,new St(.06,.03,.3,10),K(11.3,3.47,-.35,0,0,Math.PI/2));let x=.48,g=[[3.8,10.1],[.55,2.6],[11.25,11.55]];for(let I of[1,-1]){for(let[C,y]of g.slice(0,2)){let _=I*(Tt-a-x/2);i.add(s.seat,new Ye(y-C,.14,x,2,.05),K((C+y)/2,1.44,_)),i.add(s.under,new nt(y-C,.36,.08),K((C+y)/2,1.23,I*(Tt-a-x+.06))),i.add(s.seat,new Ye(y-C,.42,.1,2,.04),K((C+y)/2,1.73,I*(Tt-a-.07),I*.12,0,0));for(let w of[C,y])i.add(s.chrome,Jt([w,1.05,I*(Tt-a-x)],[w,2.62,I*(Tt-.55)],.016,6))}i.add(s.chrome,Jt([.6,2.62,I*.62],[10.6,2.62,I*.62],.016,6));for(let C=.9;C<10.4;C+=.36)i.add(s.strap,new nt(.025,.2,.006),K(C,2.5,I*.62)),i.add(s.strap,new nn(.055,.011,5,12),K(C,2.34,I*.62));i.add(s.alu,new nt(9.8,.02,.26),K(5.6,2.8,I*(Tt-a-.14)))}for(let I of[1,-1])for(let C=1;C<11.4;C+=1.3){let y=I*.42,_=Tt-.42-a,w=ya(_)-.1-.02;i.add(s.ceilLight,new nt(1.15,.03,.13),K(C,w,y,I*.18,0,0))}i.add(s.under,new Ye(.5,.9,1.4,2,.05),K(Xt-.75,1.5,0)),i.add(s.lining,new nt(.04,.9,.9),K(Xt-1.3,1.5,-.6));let v=t.charCodeAt(2)*97+13,S=()=>(v=v*16807%2147483647,v/2147483647),M=[2303532,3882826,6971480,1911358,9077880,5126708,13222838,3095343],T=new j(10121816),P=new j(1380879),N=(I,C,y,_)=>{let w=new j(M[Math.floor(S()*M.length)]),A=_?.95+S()*.15:.42,b=.19+S()*.04;i.add(s.people,new qn(b,A,4,10),K(I,C+A/2+b,y),w);let E=C+A+b*2+.1;i.add(s.people,new oe(.105,10,8),K(I,E,y),T),i.add(s.people,new oe(.11,10,6,0,Math.PI*2,0,Math.PI*.55),K(I-.01,E+.012,y),P),_||i.add(s.people,new qn(.075,.38,3,6),K(I,C+.04,y-Math.sign(y)*.28,Math.PI/2,0,0),w)};for(let I of[1,-1])for(let C=4.1;C<9.9;C+=.62)S()<.45&&N(C,1.47,I*(Tt-a-.3),!1);for(let I of[1,-1])for(let C=.8;C<2.5;C+=.62)S()<.4&&N(C,1.47,I*(Tt-a-.3),!1);for(let I=0;I<4;I++)N(1.5+S()*8.5,1.05,(S()-.5)*.8,!0);return N(Xt-1,1.05,.45,!0),i.build(n),{car:n,head:f,tail:d,dest:p}}function Xs(s,t,e=null){let n=s.attributes.position,i=s.index,r=i?i.count:n.count,o=d=>i?i.getX(d):d,a=new L,c=new L,l=new L,h=new L,u=new L,f=[];for(let d=0;d<r;d+=3){if(a.fromBufferAttribute(n,o(d)),c.fromBufferAttribute(n,o(d+1)),l.fromBufferAttribute(n,o(d+2)),h.subVectors(c,a).cross(u.subVectors(l,a)),h.lengthSq()<1e-14)continue;let p;if(e)p=e;else{let m=(a.x+c.x+l.x)/3,x=(a.y+c.y+l.y)/3,g=(a.z+c.z+l.z)/3,v=Math.min(Math.max(m,ce+1.3),Xt-1.3);p=u.set(m-v,x-2.2,g),t||p.negate()}h.dot(p)<0&&f.push(d),e===null&&p===u&&u.set(0,0,0)}if(f.length)if(i)for(let d of f){let p=i.getX(d+1);i.setX(d+1,i.getX(d+2)),i.setX(d+2,p)}else for(let d of f)for(let p=0;p<3;p++){let m=n.getComponent(d+1,p);n.setComponent(d+1,p,n.getComponent(d+2,p)),n.setComponent(d+2,p,m)}}function Yd(){let s=[[.07,-.07],[.13,-.07],[.15,-.035],[.33,-.02],[.37,-.05],[Fe-.005,-.06],[Fe,-.06],[Fe-.008,.06],[Fe+.028,.065],[Fe+.028,.08],[.37,.08],[.33,.035],[.15,.04],[.13,.07],[.07,.07]].map(n=>new G(n[0],n[1])),t=[];for(let n of[1,-1]){let i=new vn(s,28);i.applyMatrix4(new ot().makeRotationX(n>0?-Math.PI/2:Math.PI/2)),i.translate(0,0,n*(hn/2+.035)),t.push(i);for(let r=0;r<5;r++){let o=r*Math.PI*2/5,a=new St(.022,.022,.03,6);a.applyMatrix4(new ot().makeRotationX(Math.PI/2)),a.translate(Math.cos(o)*.24,Math.sin(o)*.24,n*(hn/2+.035+.04)),t.push(a)}}let e=new St(.07,.07,1.62,12);return e.applyMatrix4(new ot().makeRotationX(Math.PI/2)),t.push(e),le(t.map(n=>{let i=n.toNonIndexed();return i.deleteAttribute("uv"),i}),!1)}function Zd(s,t){let e=(()=>{let r=new kt,o=_e/2+.55;r.moveTo(-o,.62),r.lineTo(-o+.15,.74),r.lineTo(-_e/2-.2,.74),r.lineTo(-_e/2-.12,.66),r.lineTo(-_e/2+.12,.66),r.lineTo(-_e/2+.25,.74),r.lineTo(-.35,.74),r.lineTo(-.25,.8),r.lineTo(.25,.8),r.lineTo(.35,.74),r.lineTo(_e/2-.25,.74),r.lineTo(_e/2-.12,.66),r.lineTo(_e/2+.12,.66),r.lineTo(_e/2+.2,.74),r.lineTo(o-.15,.74),r.lineTo(o,.62),r.lineTo(o-.1,.56),r.lineTo(.5,.5),r.quadraticCurveTo(0,.38,-.5,.5),r.lineTo(-o+.1,.56),r.closePath();let a=new ie(r,{depth:.11,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:1});return a.translate(0,0,-.055),a})(),n=[];for(let r=0;r<=60;r++){let o=r/60*Math.PI*2*5;n.push([Math.cos(o)*.075,.55+r/60*.12,Math.sin(o)*.075])}let i=Js(n,.014,80,5);for(let r of[-Ys,0,Ys]){for(let o of[1,-1]){let a=o*.86;s.add(t.bogie,e,K(r,0,a));for(let c of[-_e/2,_e/2])s.add(t.bogie,new Ye(.3,.26,.2,2,.03),K(r+c,Fe+.02,a)),s.add(t.spring,i,K(r+c-.08,0,a)),s.add(t.spring,i,K(r+c+.08,0,a)),s.add(t.under,new nt(.1,.2,.08),K(r+c+(c>0?-1:1)*(Fe+.06),.36,o*(hn/2+.04))),s.add(t.chrome,new St(.06,.06,.03,10),K(r+c,Fe,a+o*.11,Math.PI/2,0,0));s.add(t.rubber,new St(.16,.16,.14,16),K(r,.86,o*.72))}s.add(t.bogie,new nt(.5,.2,1.84),K(r,.7,0)),s.add(t.bogie,new nt(.12,.12,1.7),K(r-.6,.62,0)),s.add(t.bogie,new nt(.12,.12,1.7),K(r+.6,.62,0)),s.add(t.spring,new St(.11,.11,.26,12),K(r+.3,.55,.3,0,0,Math.PI/2)),r===0&&s.add(t.bogie,new St(.55,.6,.12,24),K(0,.86,0))}}function $d(s,t,e){let r=ha+Ii-.07,o=(3.64+r)/2,a=.72;for(let c of[-.75,.75])for(let l of[-.55,.55]){let h=new vn([[0,0],[.07,0],[.07,.02],[.1,.03],[.06,.045],[.1,.06],[.06,.075],[.1,.09],[.05,.11],[.05,.12],[0,.12]].map(u=>new G(u[0],u[1])),12);s.add(t.insulator,h,K(e+c,3.48,l))}for(let c of[-.55,.55])s.add(t.pantoBlack,new nt(1.7,.07,.08),K(e,3.64,c));for(let c of[-.75,.75])s.add(t.pantoBlack,new nt(.08,.07,1.18),K(e+c,3.64,0));for(let c of[-.42,.42]){let l=[e,3.68,c],h=[e,r-.03,c*.9],u=[e-a,o,c],f=[e+a,o,c];s.add(t.panto,Jt(l,u,.025)),s.add(t.panto,Jt(l,f,.025)),s.add(t.panto,Jt(u,h,.018)),s.add(t.panto,Jt(f,h,.018)),s.add(t.panto,Jt([e-.3,3.64+.03,c],[e-.12,3.64+.18,c],.02)),s.add(t.panto,Jt([e+.3,3.64+.03,c],[e+.12,3.64+.18,c],.02))}s.add(t.panto,Jt([e-a,o,-.42],[e-a,o,.42],.02)),s.add(t.panto,Jt([e+a,o,-.42],[e+a,o,.42],.02)),s.add(t.panto,Jt([e,3.64+.04,-.42],[e,3.64+.04,.42],.03)),s.add(t.panto,Jt([e,r-.03,-.38],[e,r-.03,.38],.02)),s.add(t.pantoBlack,Jt([e+.55,3.64+.04,0],[e+.25,3.64+.28,0],.035));for(let c of[-.11,.11]){s.add(t.panto,new nt(.05,.05,1),K(e+c,r,0)),s.add(t.pantoBlack,new nt(.035,.035,1),K(e+c,r+.0425-.006+0,0));for(let l of[1,-1])s.add(t.panto,Js([[e+c,r,l*.5],[e+c,r+.01,l*.66],[e+c,r-.08,l*.8],[e+c,r-.2,l*.84]],.016,10,6))}for(let c of[1,-1])s.add(t.panto,Jt([e-.11,r-.03,c*.3],[e+.11,r-.03,c*.3],.015));s.add(t.pantoBlack,Js([[e-.75,3.64,.55],[e-1,3.66,.6],[e-1.6,3.6,.55]],.018,10,5))}function Jd(s,t){for(let e=0;e<9;e++){let n=-ce+e*(2*ce)/8,i=e%2===0,r=il(i?1.32:1.24,i?2.36:2.3,.18);r.holes.push(il(1,2,.12));let o=new ie(r,{depth:.045,bevelEnabled:!1});o.applyMatrix4(new ot().makeRotationY(Math.PI/2)),s.add(t.rubber,o,K(n-.022,2.12,0))}s.add(t.under,new nt(2*ce+.1,.05,1.2),K(0,.97,0))}function rl(s){let t=Wd(),e=new Ht;e.name="enoden",e.position.set(0,ha,zo);let n=sl(t,"305",[[2.2,3],[9.55,2.6]]),i=sl(t,"355",[[3,3.3],[8.7,3.1]]);n.car.rotation.y=Math.PI;let r=new Ht,o=new Ht;r.add(n.car),o.add(i.car),e.add(r,o);let a=new $s;Zd(a,t),$d(a,t,-Hd),Jd(a,t),a.build(e);let c=Yd(),l=new Ce(c,t.wheel,6);l.castShadow=l.receiveShadow=!0,l.userData.dynamic=!0,l.name="train:wheels";let h=[];for(let x of[-Ys,0,Ys])for(let g of[-_e/2,_e/2])h.push(x+g);e.add(l),e.traverse(x=>{x.isMesh&&(x.castShadow=x.receiveShadow=!0,x.userData.dynamic=!0,x.frustumCulled=!0)}),s.add(e);let u=new ot,f=new Ot,d=new L(0,0,1),p=new L;function m(x){let g=el(x),v=g.x;e.position.x=v,e.visible=Math.abs(v)<330;let S=-v/Fe;f.setFromAxisAngle(d,S);for(let P=0;P<h.length;P++)p.set(h[P],Fe,0),u.compose(p,f,Sa),l.setMatrixAt(P,u);l.instanceMatrix.needsUpdate=!0;let M=g.speed/6.5;for(let[P,N]of[[r,0],[o,1.7]]){let I=Math.sin(v*.61+N)*.6+Math.sin(v*1.37+N*2.1)*.4,C=Math.sin(v*.23+N*.7)*.7+Math.sin(x*2.3+N)*.3;P.position.y=.004*M*I+.002*Math.sin(x*11+N),P.rotation.x=.0035*M*C,P.rotation.z=8e-4*M*I}let T=g.dir>0;return i.head.emissiveIntensity=T?60:0,n.head.emissiveIntensity=T?0:60,i.tail.emissiveIntensity=T?0:25,n.tail.emissiveIntensity=T?25:0,{alarm:g.alarm,gate:g.gate,fromLeft:g.fromLeft,fromRight:g.fromRight,x:g.x,dir:g.dir,speed:g.speed}}return m(0),{update:m,group:e}}var Ze=12;function Kd(s){let t=s>>>0;Math.random=()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Qd(){let e=[],n=[];for(let a=0;a<=70;a++){let c=a===0?0:20*Math.pow(1.14,a)-18;for(let l=0;l<=96;l++){let h=l/96*Math.PI*2;e.push(Math.cos(h)*c,0,Math.sin(h)*c)}}for(let a=0;a<70;a++)for(let c=0;c<96;c++){let l=a*97+c,h=l+1,u=l+96+1,f=u+1;n.push(l,h,u,h,f,u)}let i=new gt;i.setAttribute("position",new tt(e,3)),i.setAttribute("normal",new tt(e.map((a,c)=>c%3===1?1:0),3)),i.setIndex(n);let r=new Wn({color:663600});r.name="sea",r.userData.sea=!0;let o=new it(i,r);return o.position.set(0,Kn,-46),o.name="sea",o.userData.noGI=!0,o}async function jd(s){let t=()=>{let n=0;return s.traverse(i=>{let r=i.material;if(!(!r||Array.isArray(r)))for(let o of["map","emissiveMap","alphaMap"])r[o]&&!(r[o].image?.width>0)&&n++}),n},e=Date.now();for(;t()>0;){if(Date.now()-e>3e4)throw Error("textures did not load: "+t());await new Promise(n=>setTimeout(n,30))}}async function al(s=()=>{}){Kd(20261217);let t=new mi,e=new Ht;e.name="world",e.add($o()),t.add(e),await s("terrain");let n=Jo(e);await s("props"),Ko(e),await s("cars");let i=rl(t);await s("train"),t.add(Qd()),await jd(t),await s("textures");let r=o=>{let a=i.update(o);return n.update(o,a),t.updateMatrixWorld(!0),a};for(let o=0;o<8;o++)r(Ze);return{scene:t,animate:r}}var tf={transparent:1,double:2,back:4,vcolor:8,basic:16,nodepth:32,additive:64,sea:128,anim:256,marking:512,foliage:1024},ol={uv:1,col:2,gain:4,noGI:8,distant:16},ef=Number(globalThis.process?.env?.MAX_TEX??1024);function nf(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function sf(s){let t=s.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(t.data&&typeof t.data!="function"&&t.data.length){let h=t.data,u=e*n,f=h.length/u,d=h instanceof Uint8Array||h instanceof Uint8ClampedArray?1:255,p=new Uint8Array(u*4);for(let m=0;m<n;m++)for(let x=0;x<e;x++){let g=((n-1-m)*e+x)*f,v=(m*e+x)*4;for(let S=0;S<4;S++){let M=S<f?h[g+S]*d:S===3?255:f===1?h[g]*d:0;p[v+S]=Math.max(0,Math.min(255,Math.round(M)))}}return{w:e,h:n,data:p,dataTex:!0}}let i=1;for(;Math.max(e*i,n*i)>ef;)i/=2;let r=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),c=nf(r,o).getContext("2d",{willReadFrequently:!0});c.imageSmoothingQuality="high",c.drawImage(t,0,0,r,o);let l=c.getImageData(0,0,r,o).data;return{w:r,h:o,data:new Uint8Array(l.buffer,l.byteOffset,l.byteLength),dataTex:!1}}function rf(s){for(let t=s;t;t=t.parent)if(!t.visible)return!0;return!1}function ll(s,t){for(let e=s;e;e=e.parent)if(e.userData[t])return!0;return!1}function af(s,t){let e=[];s.traverse(h=>{h.isMesh&&e.push(h)});let n=()=>{let h=new Map,u=new Map,f=new ot;for(let d of e){let p=[d.matrixWorld.clone()];if(d.isInstancedMesh)for(let x=0;x<d.count;x++)d.getMatrixAt(x,f),p.push(f.clone());h.set(d,p);let m=d.material;m&&!Array.isArray(m)&&m.emissiveIntensity!==void 0&&u.set(m,m.emissiveIntensity)}return{m:h,e:u}},r=[Ze,Ze+1.3,Ze+31,Ze+50,Ze+75.6].map(h=>(t(h),n()));t(Ze);let o=n(),a=new Set,c=new Map,l=new Set;for(let h of r){for(let u of e){let f=o.m.get(u),d=h.m.get(u);f[0].equals(d[0])||a.add(u);for(let p=1;p<f.length;p++)f[p].equals(d[p])||(c.has(u)||c.set(u,new Set),c.get(u).add(p-1))}for(let[u,f]of h.e)o.e.get(u)!==f&&l.add(u)}return{movingMesh:a,movingInst:c,animMats:l}}async function cl(s,t,e,n){let i=new Map,r=new Map,{movingMesh:o,movingInst:a,animMats:c}=af(s,t);t(Ze);let l=0,h=0;function u(y){if(!y)return-1;if(i.has(y))return i.get(y);let _=y.source.uuid+":"+y.wrapS+":"+y.wrapT+":"+y.colorSpace+":"+y.flipY;if(i.has(_))return i.set(y,i.get(_)),i.get(_);let w=sf(y);if(!w)return console.warn("unreadable texture",y.name,y.image&&y.image.constructor.name,y.image&&y.image.width),i.set(y,-1),-1;let A=(y.wrapS===ne?1:0)|(y.wrapT===ne?2:0)|(y.colorSpace===Kt?4:0)|(w.dataTex||y.flipY?8:0);return e.texture(w.w,w.h,A,y.name||"",w.data),i.set(y,l),i.set(_,l),l++}let f=[];function d(y){if(r.has(y))return r.get(y);let _=y.color??new j(1,1,1),w=c.has(y),A=y.emissiveIntensity??1,b=y.emissive?y.emissive.clone().multiplyScalar(w?1:A):new j(0,0,0),E=new Int32Array([u(y.map),u(y.emissiveMap),u(y.alphaMap)]),R=new Float32Array([_.r,_.g,_.b,b.r,b.g,b.b,y.roughness??1,y.metalness??0,y.opacity??1,y.alphaTest??0]),D=tf,F=(y.transparent?D.transparent:0)|(y.side===se?D.double:0)|(y.side===Bs?D.back:0)|(y.vertexColors?D.vcolor:0)|(y.isMeshBasicMaterial?D.basic:0)|(y.depthWrite===!1?D.nodepth:0)|(y.blending===Gr?D.additive:0)|(y.userData.sea?D.sea:0)|(w?D.anim:0)|(y.userData.marking?D.marking:0)|(y.userData.foliage?D.foliage:0),U={type:y.type,name:y.name,weather:y.userData.weather??null};return e.material(R,E,F,JSON.stringify(U)),r.set(y,h),w&&f.push({material:y,id:h,intensity:A}),h++}let p=[],m=new Map,x=new Set,g=[];s.updateMatrixWorld(!0),s.traverse(y=>{if(!y.isMesh||y.isSkinnedMesh||rf(y))return;if(Array.isArray(y.material)){x.add("multi-material "+y.name);return}if(!y.material.isMeshStandardMaterial&&!y.material.isMeshBasicMaterial){x.add(y.material.type+" "+(y.material.name||y.name));return}let _=y.isInstancedMesh?y.count:1;for(let w=0;w<_;w++){let A=y.isInstancedMesh?w:-1,b=-1;if(o.has(y)||A>=0&&a.get(y)?.has(A)){let R=A>=0?y.uuid+":"+A:y.uuid;if(!m.has(R)){let D=y.matrixWorld.clone();if(A>=0){let F=new ot;y.getMatrixAt(A,F),D.multiply(F)}m.set(R,p.length),p.push({mesh:y,instance:A,restInv:D.clone().invert()})}b=m.get(R)}g.push({mesh:y,instance:A,mover:b})}});for(let y of x)console.warn("skipped:",y);e.begin(p.length);let v=new ot,S=new ot,M=new st,T=new L,P=new st,N=new G,I=new j,C=0;for(let{mesh:y,instance:_,mover:w}of g){let A=y.geometry,b=A.attributes.position;if(!b)continue;A.attributes.normal||A.computeVertexNormals();let E=A.attributes.normal,R=A.attributes.uv,D=A.attributes.color,F=A.attributes.emissiveGain;v.copy(y.matrixWorld);let U=null;_>=0&&(y.getMatrixAt(_,S),v.multiply(S),y.instanceColor&&(y.getColorAt(_,I),U=I)),M.getNormalMatrix(v);let B=b.count,z=A.index,V=z?z.count:B,J=y.material,ct=d(J),Q=new Float32Array(B*3),yt=new Float32Array(B*3);for(let et=0;et<B;et++)T.fromBufferAttribute(b,et).applyMatrix4(v).toArray(Q,et*3),T.fromBufferAttribute(E,et).applyNormalMatrix(M).toArray(yt,et*3);let At=null,Et=null,Nt=null;if(R){let et=J.map??J.emissiveMap??J.alphaMap,Rt=!1;et&&(et.updateMatrix(),P.copy(et.matrix),Rt=!P.equals(new st)),At=new Float32Array(B*2);for(let H=0;H<B;H++)N.set(R.getX(H),R.getY(H)),Rt&&N.applyMatrix3(P),At[H*2]=N.x,At[H*2+1]=N.y}if(D&&J.vertexColors||U){Et=new Float32Array(B*3);for(let et=0;et<B;et++){let Rt=D&&J.vertexColors;Et[et*3]=Rt?D.getX(et):1,Et[et*3+1]=Rt?D.getY(et):1,Et[et*3+2]=Rt?D.getZ(et):1,U&&(Et[et*3]*=U.r,Et[et*3+1]*=U.g,Et[et*3+2]*=U.b)}}if(F){Nt=new Float32Array(B);for(let et=0;et<B;et++)Nt[et]=F.getX(et)}let Ft=new Uint32Array(V);for(let et=0;et<V;et++)Ft[et]=z?z.getX(et):et;if(v.determinant()<0)for(let et=0;et<V;et+=3){let Rt=Ft[et+1];Ft[et+1]=Ft[et+2],Ft[et+2]=Rt}let ye=(ll(y,"noGI")?ol.noGI:0)|(ll(y,"distant")?ol.distant:0);await e.mesh({material:ct,mover:w,flags:ye,pos:Q,nrm:yt,uv:At,col:Et,gain:Nt,idx:Ft}),n&&await n(++C,g.length)}return{movers:p,anim:f}}var ba=null;function fl(){return ba.wasmMemory?.buffer??ba.HEAPU8.buffer}var Ks=null,Qs=null;function wa(){let s=fl();return(!Ks||Ks.buffer!==s)&&(Ks=new Uint8Array(s)),Ks}function hl(){let s=fl();return(!Qs||Qs.buffer!==s)&&(Qs=new Float32Array(s)),Qs}var fn=s=>document.getElementById(s),Ea=fn("stage"),ae=new URLSearchParams(location.search),pl=fn("status"),of=fn("bar");function An(s,t){of.style.width=Math.round(s)+"%",t&&(pl.textContent=t)}var Bi=()=>new Promise(s=>setTimeout(s,0));function ul(){let s=document,t=Ea;s.fullscreenElement||s.webkitFullscreenElement?(s.exitFullscreen||s.webkitExitFullscreen).call(s):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}async function dl(s){let t=await fetch(s);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+s);return new Uint8Array(await t.arrayBuffer())}var Ta=class{constructor(t){this.M=t}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return wa().set(e,n),n}begin(t){this.M._kc_begin(t)}texture(t,e,n,i,r){let o=this.put(r);this.M.ccall("kc_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let r=this.put(t),o=this.put(e);this.M.ccall("kc_material","number",["number","number","number","string"],[r,o,n,i]),this.M._free(r),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._kc_mesh(t.material,t.mover,t.flags,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}};async function lf(){An(1,"WASM \u3068\u5149\u306E\u30C7\u30FC\u30BF\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[s,t,e]=await Promise.all([createKC(),dl("sky.bin"),dl("gi.bin")]);ba=s,s._kc_threads(KC_THREADS);for(let[u,f,d]of[["sky",t,"_kc_sky"],["gi",e,"_kc_probes"]]){let p=s._malloc(f.length);wa().set(f,p),s[d](p,f.length)||console.warn("bad",u),s._free(p)}ae.has("gis")&&s._kc_gi_strength(parseFloat(ae.get("gis"))),ae.has("sharpen")&&s._kc_sharpen(parseFloat(ae.get("sharpen"))),(ae.has("ao")||ae.has("aor"))&&s._kc_ao(parseFloat(ae.get("ao")??"1"),parseFloat(ae.get("aor")??"0")),An(5,"\u8E0F\u5207\u3092\u7D44\u307F\u7ACB\u3066\u4E2D\uFF08three.js \u306E\u30B7\u30FC\u30F3\u306E\u30B3\u30FC\u30C9\u3092\u305D\u306E\u307E\u307E\u5B9F\u884C\uFF09"),await Bi();let n=["terrain","props","train","textures"],{scene:i,animate:r}=await al(async u=>{An(5+(n.indexOf(u)+1)*8,"\u8E0F\u5207\u3092\u7D44\u307F\u7ACB\u3066\u4E2D: "+u),await Bi()});An(40,"\u9802\u70B9\u3054\u3068\u306B\u5149\u3092\u5F53\u3066\u3066 WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Bi();let o=new Ta(s),a=performance.now(),{movers:c,anim:l}=await cl(i,r,o,async(u,f)=>{performance.now()-a>60&&(An(40+50*u/f),a=performance.now(),await Bi())});An(92,"\u5F71\u3092\u8A08\u7B97\u4E2D"),await Bi(),s._kc_finish();let h=ua[ae.get("view")??"slope"]??ua.slope;s._kc_view(h.x,h.z,h.yaw,h.pitch,h.hfov??70),An(100,""),cf(s,r,c,l)}var zi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,ArrowLeft:5,ArrowRight:6,ArrowUp:7,ArrowDown:8};function cf(s,t,e,n){let i=fn("view"),r=i.getContext("2d"),o=document.createElement("canvas"),a=!!(o.getContext("webgl2")||o.getContext("webgl")),c=!1;navigator.gpu?.requestAdapter().then(E=>{c=!!E},()=>{});let l=fn("engine"),h=0;document.body.classList.add("ready");let u=fn("info"),f=[.25,.33,.4,.5,.6,.75,1],d=Number(ae.get("scale")??0)||.5,p=0,m=!ae.get("scale"),x=ae.get("perf")==="1";u.hidden=!x;let g=()=>{document.body.classList.remove("help"),i.requestPointerLock?.()};i.addEventListener("click",g),fn("help").addEventListener("click",g),addEventListener("mousemove",E=>{document.pointerLockElement===i&&s._kc_look(E.movementX,E.movementY)}),addEventListener("keydown",E=>{if(!(E.metaKey||E.ctrlKey||E.altKey)){if(E.code in zi){E.preventDefault(),s._kc_key(zi[E.code],1);return}E.repeat||(E.code==="KeyR"?s._kc_restart():E.code==="KeyH"?document.body.classList.toggle("help"):E.code==="KeyF"?ul():E.code==="KeyP"?(x=!x,u.hidden=!x):E.code==="Escape"&&document.body.classList.add("help"))}}),addEventListener("keyup",E=>{E.code in zi&&s._kc_key(zi[E.code],0)}),addEventListener("blur",()=>{for(let E of Object.values(zi))s._kc_key(E,0)}),fn("full").addEventListener("click",E=>{E.stopPropagation(),ul()});let v=new Map;i.addEventListener("pointerdown",E=>{E.pointerType!=="mouse"&&(v.set(E.pointerId,{x:E.clientX,y:E.clientY}),document.body.classList.remove("help"),v.size>=2&&s._kc_key(0,1))}),i.addEventListener("pointermove",E=>{let R=v.get(E.pointerId);R&&(s._kc_look((E.clientX-R.x)*1.6,(E.clientY-R.y)*1.6),R.x=E.clientX,R.y=E.clientY)});let S=E=>{v.delete(E.pointerId),v.size<2&&s._kc_key(0,0)};i.addEventListener("pointerup",S),i.addEventListener("pointercancel",S);let M=s._malloc(Math.max(1,e.length)*13*4),T=new ot,P=new ot,N=E=>{for(let R=E;R;R=R.parent)if(!R.visible)return!0;return!1};function I(E){t(E);let R=hl(),D=M>>2;e.forEach((F,U)=>{T.copy(F.mesh.matrixWorld),F.instance>=0&&(F.mesh.getMatrixAt(F.instance,P),T.multiply(P)),T.multiply(F.restInv);let B=T.elements,z=D+U*13;R[z]=B[0],R[z+1]=B[4],R[z+2]=B[8],R[z+3]=B[12],R[z+4]=B[1],R[z+5]=B[5],R[z+6]=B[9],R[z+7]=B[13],R[z+8]=B[2],R[z+9]=B[6],R[z+10]=B[10],R[z+11]=B[14],R[z+12]=N(F.mesh)?0:1}),s._kc_movers(M,e.length);for(let F of n)s._kc_emissive(F.id,F.material.emissiveIntensity)}let C=ae.has("time")?parseFloat(ae.get("time")):0,y=performance.now(),_=40,w=null;function A(E){let R=Math.min(.1,(E-y)/1e3);y=E,C+=R;let D=Math.max(1,Math.round(Ea.clientWidth*d)),F=Math.max(1,Math.round(Ea.clientHeight*d));(i.width!==D||i.height!==F)&&(i.width=D,i.height=F);let U=performance.now();I(C);let B=s._kc_frame(R,C,D,F);(!w||w.width!==D||w.height!==F)&&(w=new ImageData(D,F)),w.data.set(wa().subarray(B,B+D*F*4)),r.putImageData(w,0,0);let z=performance.now()-U;if(_=_*.9+z*.1,m&&E-p>1500){let V=f.indexOf(d);_>45&&V>0?(d=f[V-1],p=E):_<22&&V<f.length-1&&(d=f[V+1],p=E)}if(x){let V=s._kc_info()>>2,J=hl();u.textContent=`${D}x${F}  ${_.toFixed(1)} ms  ${KC_THREADS} threads  ${J[V+1]} clusters  ${J[V+2]} tris  x ${J[V+4].toFixed(2)} z ${J[V+5].toFixed(2)}  t ${C.toFixed(1)}  scene ${J[V+9].toFixed(2)}M tris`}E-h>500&&(h=E,l.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${KC_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${D}\xD7${F} ${_.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${a?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${c?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),window.__frames=(window.__frames??0)+1,b?setTimeout(()=>A(performance.now()),1e3/b):requestAnimationFrame(A)}let b=parseFloat(ae.get("fps")??"0");requestAnimationFrame(A)}lf().catch(s=>{console.error(s),pl.textContent="\u30A8\u30E9\u30FC: "+(s?.message??s),document.body.classList.add("failed")});})();
