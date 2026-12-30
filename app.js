(()=>{var hh="188";var uh=0,Po=1,dh=2;var wi=1,fh=2,os=3,ls=0,We=1,hn=2,Ai=0,Qs=1,Lo=2,No=3,Do=4,ph=5;var cs=100,mh=101,gh=102,_h=103,xh=104,vh=200,yh=201,Mh=202,Sh=203,bh=204,Th=205,wh=206,Ah=207,Eh=208,Rh=209,Ch=210,Ih=211,Ph=212,Lh=213,Nh=214,Dh=0,la=1,Uh=2,Uo=3,Fh=4,Oh=5,Bh=6,zh=7,Gh=0,kh=1,Hh=2,Dn=0,Fo=1,Oo=2,Bo=3,zo=4,Go=5,ko=6,js=7;var Ei=301,hi=302,tr=303,er=304,Wh=1000,ca=1001,Vh=1002,tn=1003,ha=1004;var Ho=1005;var un=1006,Xh=1007;var hs=1008;var bn=1009,qh=1010,Yh=1011,nr=1012,Wo=1013,ui=1014,dn=1015,Un=1016,Vo=1017,Xo=1018,Ri=1020,Zh=35902,Jh=35899,$h=1021,Kh=1022,Jn=1023,Ci=1026,$n=1027,Qh=1028,qo=1029,Ii=1030,Yo=1031;var Zo=1033,ua=33776,da=33777,fa=33778,pa=33779,Jo=35840,$o=35841,Ko=35842,Qo=35843,jo=36196,tl=37492,el=37496,nl=37488,il=37489,ma=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,_l=37820,xl=37821,vl=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,ga=36285,Tl=36286;var wl=0,jh=1,Pi="",_a="srgb",Al="srgb-linear",El="linear",Me="srgb";var tu=512,eu=513,nu=514,Rl=515,iu=516,su=517,Cl=518,Il=519;var xa=35048;var Pl="300 es",Ll=2000;function Pd(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ld.Float16Array=Float16Array;function Nd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Zs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ru(){let t=Zs("canvas");return t.style.display="block",t}var Rc={},rs=null;function Nl(...t){let e="THREE."+t.shift();if(rs)rs("log",e,...t);else console.log(e,...t)}function au(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Zt(...t){t=au(t);let e="THREE."+t.shift();if(rs)rs("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function qt(...t){t=au(t);let e="THREE."+t.shift();if(rs)rs("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function cn(...t){let e=t.join(" ");if(e in Rc)return;Rc[e]=!0,Zt(...t)}function ou(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var lu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Kn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,aa=180/Math.PI;function us(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[t&255]+ke[t>>8&255]+ke[t>>16&255]+ke[t>>24&255]+"-"+ke[e&255]+ke[e>>8&255]+"-"+ke[e>>16&15|64]+ke[e>>24&255]+"-"+ke[n&63|128]+ke[n>>8&255]+"-"+ke[n>>16&255]+ke[n>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function ae(t,e,n){return Math.max(e,Math.min(n,t))}function Dd(t,e){return(t%e+e)%e}function to(t,e,n){return(1-n)*t+n*e}function va(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Dl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Dl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Fd(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Dl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class ot{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Qn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],_=s[r+2],g=s[r+3];if(h!==g||o!==d||l!==u||c!==_){let y=o*d+l*u+c*_+h*g;if(y<0)d=-d,u=-u,_=-_,g=-g,y=-y;let f=1-a;if(y<0.9995){let p=Math.acos(y),w=Math.sin(p);f=Math.sin(f*p)/w,a=Math.sin(a*p)/w,o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+g*a}else{o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+g*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],_=s[r+3];return t[e]=a*_+c*h+o*u-l*d,t[e+1]=o*_+c*d+l*h-a*u,t[e+2]=l*_+c*u+a*d-o*h,t[e+3]=c*_-a*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"YXZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"ZXY":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"ZYX":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"YZX":this._x=d*c*h+l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h-d*u*_;break;case"XZY":this._x=d*c*h-l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h+d*u*_;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eo.copy(this).projectOnVector(t),this.sub(eo)}reflect(t){return this.sub(eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var eo=new D,Cc=new Qn;class Kt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],_=n[8],g=i[0],y=i[3],f=i[6],p=i[1],w=i[4],b=i[7],S=i[2],E=i[5],A=i[8];return s[0]=r*g+a*p+o*S,s[3]=r*y+a*w+o*E,s[6]=r*f+a*b+o*A,s[1]=l*g+c*p+h*S,s[4]=l*y+c*w+h*E,s[7]=l*f+c*b+h*A,s[2]=d*g+u*p+_*S,s[5]=d*y+u*w+_*E,s[8]=d*f+u*b+_*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,_=e*h+n*d+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=h*g,t[1]=(i*l-c*n)*g,t[2]=(a*n-i*r)*g,t[3]=d*g,t[4]=(c*e-i*o)*g,t[5]=(i*s-a*e)*g,t[6]=u*g,t[7]=(n*o-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(no.makeScale(t,e)),this}rotate(t){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(no.makeRotation(-t)),this}translate(t,e){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(no.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var no=new Kt,Ic=new Kt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Pc=new Kt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Od(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Ic,fromXYZ:Pc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var fe=Od();function Yn(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function ss(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Vi;class Ul{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Vi===void 0)Vi=Zs("canvas");Vi.width=t.width,Vi.height=t.height;let i=Vi.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Yn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Yn(e[n]/255)*255);else e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Bd=0;class ir{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(io(i[r].image));else s.push(io(i[r]))}else s=io(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function io(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ul.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Zt("Texture: Unable to serialize Texture."),{}}var zd=0,so=new D;class Fe extends Kn{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Fe.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=us(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(so).x}get height(){return this.source.getSize(so).y}get depth(){return this.source.getSize(so).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=300;Fe.DEFAULT_ANISOTROPY=1;class ve{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],_=o[9],g=o[2],y=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-g)<0.01&&Math.abs(_-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+g)<0.1&&Math.abs(_+y)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(u+1)/2,S=(f+1)/2,E=(c+d)/4,A=(h+g)/4,m=(_+y)/4;if(w>b&&w>S)if(w<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(w),i=E/n,s=A/n;else if(b>S)if(b<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(b),n=E/i,s=m/i;else if(S<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(S),n=A/s,i=m/s;return this.set(n,i,s,e),this}let p=Math.sqrt((y-_)*(y-_)+(h-g)*(h-g)+(d-c)*(d-c));if(Math.abs(p)<0.001)p=1;return this.x=(y-_)/p,this.y=(h-g)/p,this.z=(d-c)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fl extends Kn{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Fe({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fn extends Fl{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ya extends Fe{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ol extends Fe{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class xe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,d,u,_,g,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,d,u,_,g,y)}set(t,e,n,i,s,r,a,o,l,c,h,d,u,_,g,y){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=_,f[11]=g,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Xi.setFromMatrixColumn(t,0).length(),s=1/Xi.setFromMatrixColumn(t,1).length(),r=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*c,u=r*h,_=a*c,g=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=u+_*l,e[5]=d-g*l,e[9]=-a*o,e[2]=g-d*l,e[6]=_+u*l,e[10]=r*o}else if(t.order==="YXZ"){let d=o*c,u=o*h,_=l*c,g=l*h;e[0]=d+g*a,e[4]=_*a-u,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=u*a-_,e[6]=g+d*a,e[10]=r*o}else if(t.order==="ZXY"){let d=o*c,u=o*h,_=l*c,g=l*h;e[0]=d-g*a,e[4]=-r*h,e[8]=_+u*a,e[1]=u+_*a,e[5]=r*c,e[9]=g-d*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let d=r*c,u=r*h,_=a*c,g=a*h;e[0]=o*c,e[4]=_*l-u,e[8]=d*l+g,e[1]=o*h,e[5]=g*l+d,e[9]=u*l-_,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let d=r*o,u=r*l,_=a*o,g=a*l;e[0]=o*c,e[4]=g-d*h,e[8]=_*h+u,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=u*h+_,e[10]=d-g*h}else if(t.order==="XZY"){let d=r*o,u=r*l,_=a*o,g=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=d*h+g,e[5]=r*c,e[9]=u*h-_,e[2]=_*h-u,e[6]=a*c,e[10]=g*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,kd)}lookAt(t,e,n){let i=this.elements;if(Qe.subVectors(t,e),Qe.lengthSq()===0)Qe.z=1;if(Qe.normalize(),ai.crossVectors(n,Qe),ai.lengthSq()===0){if(Math.abs(n.z)===1)Qe.x+=0.0001;else Qe.z+=0.0001;Qe.normalize(),ai.crossVectors(n,Qe)}return ai.normalize(),Lr.crossVectors(Qe,ai),i[0]=ai.x,i[4]=Lr.x,i[8]=Qe.x,i[1]=ai.y,i[5]=Lr.y,i[9]=Qe.y,i[2]=ai.z,i[6]=Lr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],_=n[2],g=n[6],y=n[10],f=n[14],p=n[3],w=n[7],b=n[11],S=n[15],E=i[0],A=i[4],m=i[8],M=i[12],R=i[1],N=i[5],I=i[9],z=i[13],O=i[2],F=i[6],X=i[10],Q=i[14],H=i[3],nt=i[7],Y=i[11],j=i[15];return s[0]=r*E+a*R+o*O+l*H,s[4]=r*A+a*N+o*F+l*nt,s[8]=r*m+a*I+o*X+l*Y,s[12]=r*M+a*z+o*Q+l*j,s[1]=c*E+h*R+d*O+u*H,s[5]=c*A+h*N+d*F+u*nt,s[9]=c*m+h*I+d*X+u*Y,s[13]=c*M+h*z+d*Q+u*j,s[2]=_*E+g*R+y*O+f*H,s[6]=_*A+g*N+y*F+f*nt,s[10]=_*m+g*I+y*X+f*Y,s[14]=_*M+g*z+y*Q+f*j,s[3]=p*E+w*R+b*O+S*H,s[7]=p*A+w*N+b*F+S*nt,s[11]=p*m+w*I+b*X+S*Y,s[15]=p*M+w*z+b*Q+S*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],d=t[10],u=t[14],_=t[3],g=t[7],y=t[11],f=t[15],p=o*u-l*d,w=a*u-l*h,b=a*d-o*h,S=r*u-l*c,E=r*d-o*c,A=r*h-a*c;return e*(g*p-y*w+f*b)-n*(_*p-y*S+f*E)+i*(_*w-g*S+f*A)-s*(_*b-g*E+y*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],d=t[10],u=t[11],_=t[12],g=t[13],y=t[14],f=t[15],p=e*a-n*r,w=e*o-i*r,b=e*l-s*r,S=n*o-i*a,E=n*l-s*a,A=i*l-s*o,m=c*g-h*_,M=c*y-d*_,R=c*f-u*_,N=h*y-d*g,I=h*f-u*g,z=d*f-u*y,O=p*z-w*I+b*N+S*R-E*M+A*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return t[0]=(a*z-o*I+l*N)*F,t[1]=(i*I-n*z-s*N)*F,t[2]=(g*A-y*E+f*S)*F,t[3]=(d*E-h*A-u*S)*F,t[4]=(o*R-r*z-l*M)*F,t[5]=(e*z-i*R+s*M)*F,t[6]=(y*b-_*A-f*w)*F,t[7]=(c*A-d*b+u*w)*F,t[8]=(r*I-a*R+l*m)*F,t[9]=(n*R-e*I-s*m)*F,t[10]=(_*E-g*b+f*p)*F,t[11]=(h*b-c*E-u*p)*F,t[12]=(a*M-r*N-o*m)*F,t[13]=(e*N-n*M+i*m)*F,t[14]=(g*w-_*S-y*p)*F,t[15]=(c*S-h*w+d*p)*F,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,_=s*h,g=r*c,y=r*h,f=a*h,p=o*l,w=o*c,b=o*h,{x:S,y:E,z:A}=n;return i[0]=(1-(g+f))*S,i[1]=(u+b)*S,i[2]=(_-w)*S,i[3]=0,i[4]=(u-b)*E,i[5]=(1-(d+f))*E,i[6]=(y+p)*E,i[7]=0,i[8]=(_+w)*A,i[9]=(y-p)*A,i[10]=(1-(d+g))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Xi.set(i[0],i[1],i[2]).length(),a=Xi.set(i[4],i[5],i[6]).length(),o=Xi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;vn.copy(this);let l=1/r,c=1/a,h=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=c,vn.elements[5]*=c,vn.elements[6]*=c,vn.elements[8]*=h,vn.elements[9]*=h,vn.elements[10]*=h,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),_,g;if(o)_=s/(r-s),g=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),_,g;if(o)_=1/(r-s),g=r/(r-s);else if(a===2000)_=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Xi=new D,vn=new xe,Gd=new D(0,0,0),kd=new D(1,1,1),ai=new D,Lr=new D,Qe=new D,Lc=new xe,Nc=new Qn;class Nn{constructor(t=0,e=0,n=0,i=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ae(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ae(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class sr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Hd=0,Dc=new D,qi=new Qn,kn=new xe,Nr=new D,zs=new D,Wd=new D,Vd=new Qn,Uc=new D(1,0,0),Fc=new D(0,1,0),Oc=new D(0,0,1),Bc={type:"added"},Xd={type:"removed"},Yi={type:"childadded",child:null},ro={type:"childremoved",child:null},ao=!0,oo=!0;class Ze extends Kn{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();let t=new D,e=new Nn,n=new Qn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Kt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=ao,this.matrixWorldAutoUpdate=oo,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(Oc,t)}translateOnAxis(t,e){return Dc.copy(t).applyQuaternion(this.quaternion),this.position.add(Dc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(Oc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Nr.copy(t);else Nr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)kn.lookAt(zs,Nr,this.up);else kn.lookAt(Nr,zs,this.up);if(this.quaternion.setFromRotationMatrix(kn),i)kn.extractRotation(i.matrixWorld),qi.setFromRotationMatrix(kn),this.quaternion.premultiply(qi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return qt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null;else qt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),ro.child=t,this.dispatchEvent(ro),ro.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld);return t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bc),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),_=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ao=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),oo=t}}Ze.DEFAULT_UP=new D(0,1,0);class Pn extends Ze{constructor(){super();this.isGroup=!0,this.type="Group"}}var qd={type:"move"};class rr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let y=e.getJointPose(g,n),f=this._getHandJoint(l,g);if(y!==null)f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius;f.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,_=0.005;if(l.inputState.pinching&&d>u+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&d<=u-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(qd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},xi={h:0,s:0,l:0};function lo(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=Dd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=lo(r,s,t+0.3333333333333333),this.g=lo(r,s,t),this.b=lo(r,s,t-0.3333333333333333)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=cu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return fe.workingToColorSpace(He.copy(this),t),Math.round(ae(He.r*255,0,255))*65536+Math.round(ae(He.g*255,0,255))*256+Math.round(ae(He.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(He.copy(this),e);let{r:n,g:i,b:s}=He,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t="srgb"){fe.workingToColorSpace(He.copy(this),t);let{r:e,g:n,b:i}=He;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(yn),t.getHSL(xi),yn.s===0)yn.h=xi.h;if(xi.s===0)xi.h=yn.h;let n=to(yn.h,xi.h,e),i=to(yn.s,xi.s,e),s=to(yn.l,xi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var He=new Jt;Jt.NAMES=cu;class Li extends Ze{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Mn=new D,Hn=new D,co=new D,Wn=new D,Zi=new D,Ji=new D,zc=new D,ho=new D,uo=new D,fo=new D,po=new ve,mo=new ve,go=new ve;class qn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Mn.subVectors(i,e),Hn.subVectors(n,e),co.subVectors(t,e);let r=Mn.dot(Mn),a=Mn.dot(Hn),o=Mn.dot(co),l=Hn.dot(Hn),c=Hn.dot(co),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-u-_,_,u)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Wn)===null)return!1;return Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Wn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Wn.x),o.addScaledVector(r,Wn.y),o.addScaledVector(a,Wn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(po,s.x),r.addScaledVector(mo,s.y),r.addScaledVector(go,s.z),r}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),Hn.subVectors(t,e),Mn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return qn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return qn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return qn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Zi.subVectors(i,n),Ji.subVectors(s,n),ho.subVectors(t,n);let o=Zi.dot(ho),l=Ji.dot(ho);if(o<=0&&l<=0)return e.copy(n);uo.subVectors(t,i);let c=Zi.dot(uo),h=Ji.dot(uo);if(c>=0&&h<=c)return e.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(Zi,r);fo.subVectors(t,s);let u=Zi.dot(fo),_=Ji.dot(fo);if(_>=0&&u<=_)return e.copy(s);let g=u*l-o*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Ji,a);let y=c*_-u*h;if(y<=0&&h-c>=0&&u-_>=0)return zc.subVectors(s,i),a=(h-c)/(h-c+(u-_)),e.copy(i).addScaledVector(zc,a);let f=1/(y+g+d);return r=g*f,a=d*f,e.copy(n).addScaledVector(Zi,r).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class jn{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,Sn);else Sn.fromBufferAttribute(s,r);Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Dr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Dr.copy(n.boundingBox)}Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Gs),Ur.subVectors(this.max,Gs),$i.subVectors(t.a,Gs),Ki.subVectors(t.b,Gs),Qi.subVectors(t.c,Gs),!_o(Yd,$i,Ki,Qi,Ur))return!1;oi.subVectors(Ki,$i),li.subVectors(Qi,Ki),vi.subVectors($i,Qi);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-vi.z,vi.y,oi.z,0,-oi.x,li.z,0,-li.x,vi.z,0,-vi.x,-oi.y,oi.x,0,-li.y,li.x,0,-vi.y,vi.x,0];if(!_o(e,$i,Ki,Qi,Ur))return!1;return Fr.crossVectors(oi,li),e=[Fr.x,Fr.y,Fr.z],_o(e,$i,Ki,Qi,Ur)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Sn).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Vn=[new D,new D,new D,new D,new D,new D,new D,new D],Sn=new D,Dr=new jn,$i=new D,Ki=new D,Qi=new D,oi=new D,li=new D,vi=new D,Gs=new D,Ur=new D,Fr=new D,yi=new D,Yd=[1,0,0,0,1,0,0,0,1];function _o(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){yi.fromArray(t,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=n.dot(yi),h=i.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var De=new D,Or=new ot,Zd=0;class Ye extends Kn{constructor(t,e,n=!1){super();if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Dl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Or.fromBufferAttribute(this,e),Or.applyMatrix3(t),this.setXY(e,Or.x,Or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ud(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fd(t,this.array)}}class ds extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fs extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Jd=new jn,ks=new D,xo=new D;class ti{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Jd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(xo)),this.expandByPoint(ks.copy(t.center).sub(xo));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var $d=0,on=new xe,vo=new Ze,ji=new D,je=new jn,Hs=new jn,Cn=new D,Br=new D,zr=new D;class Pe extends Kn{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((Pd(t))?fs:ds)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new jn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(je.setFromBufferAttribute(s),this.morphTargetsRelative)Br.addVectors(this.boundingBox.min,je.min),zr.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr);else this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ti;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(Hs.setFromBufferAttribute(a),this.morphTargetsRelative)Br.addVectors(je.min,Hs.min),zr.addVectors(je.max,Hs.max),je.expandByPoint(Br),je.expandByPoint(zr);else je.expandByPoint(Hs.min),je.expandByPoint(Hs.max)}je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Cn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Cn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Cn.fromBufferAttribute(a,l),o)ji.fromBufferAttribute(t,l),Cn.add(ji);i=Math.max(i,n.distanceToSquared(Cn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new D,o[M]=new D;let c=new D,h=new D,d=new D,u=new ot,_=new ot,g=new ot,y=new D,f=new D;function p(M,R,N){l[M]=l[R]=l[N]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,M),_.fromBufferAttribute(s,R),g.fromBufferAttribute(s,N),h.sub(c),d.sub(c),_.sub(u),g.sub(u);let I=1/(_.x*g.y-g.x*_.y);if(!isFinite(I))return;y.copy(h).multiplyScalar(g.y).addScaledVector(d,-_.y).multiplyScalar(I),f.copy(d).multiplyScalar(_.x).addScaledVector(h,-g.x).multiplyScalar(I),a[M].add(y),a[R].add(y),a[N].add(y),o[M].add(f),o[R].add(f),o[N].add(f)}let w=this.groups;if(w.length===0)w=[{start:0,count:t.count}];for(let M=0,R=w.length;M<R;++M){let N=w[M],{start:I,count:z}=N;for(let O=I,F=Math.min(t.count,I+z);O<F;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new D,S=new D,E=new D,A=new D;function m(M){E.fromBufferAttribute(i,M),A.copy(E);let R=a[M];if(b.copy(R),b.sub(E.multiplyScalar(E.dot(R))).normalize(),b.lengthSq()===0){if(Math.abs(A.x)<0.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(A,b).normalize()}S.crossVectors(A,R);let I=S.dot(o[M])<0?-1:1;r.setXYZW(M,b.x,b.y,b.z,I)}for(let M=0,R=n.count;M<R;++M)if(l[M])m(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let _=t.getX(d+0),g=t.getX(d+1),y=t.getX(d+2);i.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,_=0;for(let g=0,y=o.length;g<y;g++){if(a.isInterleavedBufferAttribute)u=o[g]*a.data.stride+a.offset;else u=o[g]*c;for(let f=0;f<c;f++)d[_++]=l[u++]}return new Ye(d,c,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Pe,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=t(d,n);o.push(u)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var yo=new D,Kd=new D,Qd=new Kt;class ln{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=yo.subVectors(n,e).cross(Kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(yo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qd.getNormalMatrix(t),i=this.coplanarPoint(yo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var jd=0;class ei extends Kn{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Jt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new ln().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ot().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Xn=new D,Mo=new D,Gr=new D,kr=new D;class Ma{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Mo.copy(t).add(e).multiplyScalar(0.5),Gr.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(Mo);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Gr),a=kr.dot(this.direction),o=-kr.dot(Gr),l=kr.lengthSq(),c=Math.abs(1-r*r),h,d,u,_;if(c>0)if(h=r*o-a,d=r*a-o,_=s*c,h>=0)if(d>=-_)if(d<=_){let g=1/c;h*=g,d*=g,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-_)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=_)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Mo).addScaledVector(Gr,d);return u}intersectSphere(t,e){if(t.radius<0)return null;Xn.subVectors(t.center,this.origin);let n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l;else n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l;if(c>=0)s=(t.min.y-d.y)*c,r=(t.max.y-d.y)*c;else s=(t.max.y-d.y)*c,r=(t.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h;else a=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,d=t.y-r.y,u=t.z-r.z,_=e.x-r.x,g=e.y-r.y,y=e.z-r.z,f=n.x-r.x,p=n.y-r.y,w=n.z-r.z,b=Math.abs(o),S=Math.abs(l),E=Math.abs(c),A,m,M,R,N,I,z,O,F,X,Q,H;if(b>=S&&b>=E)if(M=o,I=h,F=_,H=f,o>=0)A=l,m=c,R=d,N=u,z=g,O=y,X=p,Q=w;else A=c,m=l,R=u,N=d,z=y,O=g,X=w,Q=p;else if(S>=E)if(M=l,I=d,F=g,H=p,l>=0)A=c,m=o,R=u,N=h,z=y,O=_,X=w,Q=f;else A=o,m=c,R=h,N=u,z=_,O=y,X=f,Q=w;else if(M=c,I=u,F=y,H=w,c>=0)A=o,m=l,R=h,N=d,z=_,O=g,X=f,Q=p;else A=l,m=o,R=d,N=h,z=g,O=_,X=p,Q=f;if(M===0)return null;let nt=A/M,Y=m/M,j=1/M,Rt=R-nt*I,Mt=N-Y*I,tt=z-nt*F,at=O-Y*F,Lt=X-nt*H,Ot=Q-Y*H,Ft=Lt*at-Ot*tt,wt=Rt*Ot-Mt*Lt,de=tt*Mt-at*Rt;if(i){if(Ft<0||wt<0||de<0)return null}else if((Ft<0||wt<0||de<0)&&(Ft>0||wt>0||de>0))return null;let ee=Ft+wt+de;if(ee===0)return null;let Ht=j*(Ft*I+wt*F+de*H);if(ee>0?Ht<0:Ht>0)return null;return this.at(Ht/ee,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fn extends ei{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Gc=new xe,Mi=new Ma,Hr=new ti,kc=new D,Wr=new D,Vr=new D,Xr=new D,Hc=new D,Wc=new D,Vc=new D,qr=new ot,Yr=new ot,Zr=new ot,So=new ve,Jr=new ve,Xc=new D,$r=new D;class Re extends Ze{constructor(t=new Pe,e=new Fn){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Jr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(So.fromBufferAttribute(r[l],e),a)Jr.addScaledVector(So,h);else Jr.addScaledVector(So.sub(n),h)}n.add(Jr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Hr.copy(n.boundingSphere),Hr.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),Hr.containsPoint(Mi.origin)===!1){if(Mi.intersectSphere(Hr,kc)===null)return;if(Mi.origin.distanceToSquared(kc)>(t.far-t.near)**2)return}if(Gc.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(Gc),n.boundingBox!==null){if(Mi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Mi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let _=0,g=d.length;_<g;_++){let y=d[_],f=r[y.materialIndex],p=Math.max(y.start,u.start),w=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let b=p,S=w;b<S;b+=3){let E=a.getX(b),A=a.getX(b+1),m=a.getX(b+2);if(i=Kr(this,f,t,n,l,c,h,E,A,m),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let _=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let y=_,f=g;y<f;y+=3){let p=a.getX(y),w=a.getX(y+1),b=a.getX(y+2);if(i=Kr(this,r,t,n,l,c,h,p,w,b),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,g=d.length;_<g;_++){let y=d[_],f=r[y.materialIndex],p=Math.max(y.start,u.start),w=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let b=p,S=w;b<S;b+=3){let E=b,A=b+1,m=b+2;if(i=Kr(this,f,t,n,l,c,h,E,A,m),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let _=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let y=_,f=g;y<f;y+=3){let p=y,w=y+1,b=y+2;if(i=Kr(this,r,t,n,l,c,h,p,w,b),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function tf(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;$r.copy(o),$r.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo($r);if(c<n.near||c>n.far)return null;return{distance:c,point:$r.clone(),object:t}}function Kr(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,Wr),t.getVertexAttribute("position",l,Vr),t.getVertexAttribute("position",c,Xr);let h=tf(t,e,n,i,Wr,Vr,Xr,Xc);if(h){let d=new D;if(qn.getBarycoord(Xc,Wr,Vr,Xr,d),s)t.getVertexAttribute("uv",o,qr),t.getVertexAttribute("uv",l,Yr),t.getVertexAttribute("uv",c,Zr),h.uv=new ot().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z);if(r)t.getVertexAttribute("uv1",o,qr),t.getVertexAttribute("uv1",l,Yr),t.getVertexAttribute("uv1",c,Zr),h.uv1=new ot().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z);if(a){if(t.getVertexAttribute("normal",o,Hc),t.getVertexAttribute("normal",l,Wc),t.getVertexAttribute("normal",c,Vc),h.normal=new D().addScaledVector(Hc,d.x).addScaledVector(Wc,d.y).addScaledVector(Vc,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new D,materialIndex:0};qn.getNormal(Wr,Vr,Xr,u.normal),h.face=u,h.barycoord=d}return h}class Sa extends Fe{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn extends Ye{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ts=new xe,qc=new xe,Qr=[],Yc=new jn,ef=new xe,Ws=new Re,Vs=new ti;class ps extends Re{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ef)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new jn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Yc.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Yc)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new ti;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Vs.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Vs.copy(this.boundingSphere),Vs.applyMatrix4(n),t.ray.intersectsSphere(Vs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ts),qc.multiplyMatrices(n,ts),Ws.matrixWorld=qc,Ws.raycast(t,Qr);for(let r=0,a=Qr.length;r<a;r++){let o=Qr[r];o.instanceId=s,o.object=this,e.push(o)}Qr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Sa(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Si=new ti,nf=new ot(0.5,0.5),jr=new D;class bi{constructor(t=new ln,e=new ln,n=new ln,i=new ln,s=new ln,r=new ln){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],_=s[8],g=s[9],y=s[10],f=s[11],p=s[12],w=s[13],b=s[14],S=s[15];if(i[0].setComponents(l-r,u-c,f-_,S-p).normalize(),i[1].setComponents(l+r,u+c,f+_,S+p).normalize(),i[2].setComponents(l+a,u+h,f+g,S+w).normalize(),i[3].setComponents(l-a,u-h,f-g,S-w).normalize(),n)i[4].setComponents(o,d,y,b).normalize(),i[5].setComponents(l-o,u-d,f-y,S-b).normalize();else if(i[4].setComponents(l-o,u-d,f-y,S-b).normalize(),e===2000)i[5].setComponents(l+o,u+d,f+y,S+b).normalize();else if(e===2001)i[5].setComponents(o,d,y,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);let e=nf.distanceTo(t.center);return Si.radius=0.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(jr.x=i.normal.x>0?t.max.x:t.min.x,jr.y=i.normal.y>0?t.max.y:t.min.y,jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Zc=new xe;class ba{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Zc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new bi;n[i].setFromProjectionMatrix(Zc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new bi;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new ba().copy(this)}}class Ta extends Fe{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class di extends Fe{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class wa extends di{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Aa extends Fe{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Je extends Pe{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;_("z","y","x",-1,-1,n,e,t,r,s,0),_("z","y","x",1,-1,n,e,-t,r,s,1),_("x","z","y",1,1,t,n,e,i,r,2),_("x","z","y",1,-1,t,n,-e,i,r,3),_("x","y","z",1,-1,t,e,n,i,s,4),_("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2));function _(g,y,f,p,w,b,S,E,A,m,M){let R=b/A,N=S/m,I=b/2,z=S/2,O=E/2,F=A+1,X=m+1,Q=0,H=0,nt=new D;for(let Y=0;Y<X;Y++){let j=Y*N-z;for(let Rt=0;Rt<F;Rt++){let Mt=Rt*R-I;nt[g]=Mt*p,nt[y]=j*w,nt[f]=O,l.push(nt.x,nt.y,nt.z),nt[g]=0,nt[y]=0,nt[f]=E>0?1:-1,c.push(nt.x,nt.y,nt.z),h.push(Rt/A),h.push(1-Y/m),Q+=1}}for(let Y=0;Y<m;Y++)for(let j=0;j<A;j++){let Rt=d+j+F*Y,Mt=d+j+F*(Y+1),tt=d+(j+1)+F*(Y+1),at=d+(j+1)+F*Y;o.push(Rt,Mt,at),o.push(Mt,tt,at),H+=6}a.addGroup(u,H,M),u+=H,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ar extends Pe{constructor(t=1,e=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=e/2,h=Math.PI/2*t,d=e,u=2*h+d,_=n*2+s,g=i+1,y=new D,f=new D;for(let p=0;p<=_;p++){let w=0,b=0,S=0,E=0;if(p<=n){let M=p/n,R=M*Math.PI/2;b=-c-t*Math.cos(R),S=t*Math.sin(R),E=-t*Math.cos(R),w=M*h}else if(p<=n+s){let M=(p-n)/s;b=-c+M*e,S=t,E=0,w=h+M*d}else{let M=(p-n-s)/n,R=M*Math.PI/2;b=c+t*Math.sin(R),S=t*Math.cos(R),E=t*Math.sin(R),w=h+d+M*h}let A=Math.max(0,Math.min(1,w/u)),m=0;if(p===0)m=-0.5/i;else if(p===_)m=0.5/i;for(let M=0;M<=i;M++){let R=M/i,N=R*Math.PI*2,I=Math.sin(N),z=Math.cos(N);f.x=-S*z,f.y=b,f.z=S*I,a.push(f.x,f.y,f.z),y.set(-S*z,E,S*I),y.normalize(),o.push(y.x,y.y,y.z),l.push(R+m,A)}if(p>0){let M=(p-1)*g;for(let R=0;R<i;R++){let N=M+R,I=M+R+1,z=p*g+R,O=p*g+R+1;r.push(N,I,z),r.push(I,O,z)}}}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class fi extends Pe{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],_=0,g=[],y=n/2,f=0;if(p(),r===!1){if(t>0)w(!0);if(e>0)w(!1)}this.setIndex(c),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function p(){let b=new D,S=new D,E=0,A=(e-t)/n;for(let m=0;m<=s;m++){let M=[],R=m/s,N=R*(e-t)+t;for(let I=0;I<=i;I++){let z=I/i,O=z*o+a,F=Math.sin(O),X=Math.cos(O);S.x=N*F,S.y=-R*n+y,S.z=N*X,h.push(S.x,S.y,S.z),b.set(F,A,X).normalize(),d.push(b.x,b.y,b.z),u.push(z,1-R),M.push(_++)}g.push(M)}for(let m=0;m<i;m++)for(let M=0;M<s;M++){let R=g[M][m],N=g[M+1][m],I=g[M+1][m+1],z=g[M][m+1];if(t>0||M!==0)c.push(R,N,z),E+=3;if(e>0||M!==s-1)c.push(N,I,z),E+=3}l.addGroup(f,E,0),f+=E}function w(b){let S=_,E=new ot,A=new D,m=0,M=b===!0?t:e,R=b===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,y*R,0),d.push(0,R,0),u.push(0.5,0.5),_++;let N=_;for(let I=0;I<=i;I++){let O=I/i*o+a,F=Math.cos(O),X=Math.sin(O);A.x=M*X,A.y=y*R,A.z=M*F,h.push(A.x,A.y,A.z),d.push(0,R,0),E.x=F*0.5+0.5,E.y=X*0.5*R+0.5,u.push(E.x,E.y),_++}for(let I=0;I<i;I++){let z=S+I,O=N+I;if(b===!0)c.push(O,O+1,z);else c.push(O+1,O,z);m+=3}l.addGroup(f,m,b===!0?1:2),f+=m}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ot:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new xe;for(let u=0;u<=t;u++){let _=u/t;i[u]=this.getTangentAt(_,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ae(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,_))}r[u].crossVectors(i[u],s[u])}if(e===!0){let u=Math.acos(ae(s[0].dot(s[t]),-1,1));if(u/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)u=-u;for(let _=1;_<=t;_++)s[_].applyMatrix4(o.makeRotationAxis(i[_],u*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class or extends pn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bl extends or{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function zl(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,_=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,_*=h,s(a,o,u,_)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var Jc=new D,$c=new D,bo=new zl,To=new zl,wo=new zl;class Gl extends pn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else $c.subVectors(i[0],i[1]).add(i[0]),l=$c;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Jc.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Jc;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,_=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(c),u);if(g<0.0001)g=1;if(_<0.0001)_=g;if(y<0.0001)y=g;bo.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,_,g,y),To.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,_,g,y),wo.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,_,g,y)}else if(this.curveType==="catmullrom")bo.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),To.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),wo.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(bo.calc(o),To.calc(o),wo.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kc(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function sf(t,e){let n=1-t;return n*n*e}function rf(t,e){return 2*(1-t)*t*e}function af(t,e){return t*t*e}function qs(t,e,n,i){return sf(t,e)+rf(t,n)+af(t,i)}function of(t,e){let n=1-t;return n*n*n*e}function lf(t,e){let n=1-t;return 3*n*n*t*e}function cf(t,e){return 3*(1-t)*t*t*e}function hf(t,e){return t*t*t*e}function Ys(t,e,n,i,s){return of(t,e)+lf(t,n)+cf(t,i)+hf(t,s)}class Ea extends pn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,r.x,a.x),Ys(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kl extends pn{constructor(t=new D,e=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ys(t,i.x,s.x,r.x,a.x),Ys(t,i.y,s.y,r.y,a.y),Ys(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ra extends pn{constructor(t=new ot,e=new ot){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hl extends pn{constructor(t=new D,e=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ca extends pn{constructor(t=new ot,e=new ot,n=new ot){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(qs(t,i.x,s.x,r.x),qs(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wl extends pn{constructor(t=new D,e=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(qs(t,i.x,s.x,r.x),qs(t,i.y,s.y,r.y),qs(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ia extends pn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Kc(a,o.x,l.x,c.x,h.x),Kc(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}}var Eo=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Gl,CubicBezierCurve:Ea,CubicBezierCurve3:kl,EllipseCurve:or,LineCurve:Ra,LineCurve3:Hl,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Wl,SplineCurve:Ia});class Vl extends pn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Eo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Eo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class oa extends Vl{constructor(t){super();if(this.type="Path",this.currentPoint=new ot,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ra(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Ca(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Ea(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new or(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ms extends oa{constructor(t){super(t);this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new oa().fromJSON(i))}return this}}function uf(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=hu(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=gf(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,d=l;for(let u=n;u<s;u+=n){let _=t[u],g=t[u+1];if(_<o)o=_;if(g<l)l=g;if(_>h)h=_;if(g>d)d=g}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Js(r,a,n,o,l,c,0),a}function hu(t,e,n,i,s){let r;if(s===Ef(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=Qc(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=Qc(a/i|0,t[a],t[a+1],r);if(r&&as(r,r.next))Ks(r),r=r.next;return r}function Ti(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(as(n,n.next)||Ee(n.prev,n,n.next)===0)){if(Ks(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Js(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)Mf(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?ff(t,i,s,r):df(t)){e.push(l.i,t.i,c.i),Ks(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)Js(Ti(t),e,n,i,s,r,1);else if(a===1)t=pf(Ti(t),e),Js(t,e,n,i,s,r,2);else if(a===2)mf(t,e,n,i,s,r);break}}}function df(t){let e=t.prev,n=t,i=t.next;if(Ee(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),_=Math.max(o,l,c),g=i.next;while(g!==e){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=_&&Xs(s,o,r,l,a,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function ff(t,e,n,i){let s=t.prev,r=t,a=t.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,_=Math.min(o,l,c),g=Math.min(h,d,u),y=Math.max(o,l,c),f=Math.max(h,d,u),p=Ro(_,g,e,n,i),w=Ro(y,f,e,n,i),{prevZ:b,nextZ:S}=t;while(b&&b.z>=p&&S&&S.z<=w){if(b.x>=_&&b.x<=y&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&Xs(o,h,l,d,c,u,b.x,b.y)&&Ee(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,S.x>=_&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&Xs(o,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.nextZ}while(b&&b.z>=p){if(b.x>=_&&b.x<=y&&b.y>=g&&b.y<=f&&b!==s&&b!==a&&Xs(o,h,l,d,c,u,b.x,b.y)&&Ee(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(S&&S.z<=w){if(S.x>=_&&S.x<=y&&S.y>=g&&S.y<=f&&S!==s&&S!==a&&Xs(o,h,l,d,c,u,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function pf(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!as(i,s)&&du(i,n,n.next,s)&&$s(i,s)&&$s(s,i))e.push(i.i,n.i,s.i),Ks(n),Ks(n.next),n=t=s;n=n.next}while(n!==t);return Ti(n)}function mf(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Tf(a,o)){let l=fu(a,o);a=Ti(a,a.next),l=Ti(l,l.next),Js(a,e,n,i,s,r,0),Js(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function gf(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=hu(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(bf(c))}s.sort(_f);for(let r=0;r<s.length;r++)n=xf(s[r],n);return n}function _f(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function xf(t,e){let n=vf(t,e);if(!n)return e;let i=fu(n,t);return Ti(i,i.next),Ti(n,n.next)}function vf(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(as(t,n))return n;do{if(as(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&uu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if($s(n,t)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&yf(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function yf(t,e){return Ee(t.prev,t,e.prev)<0&&Ee(e.next,t,t.next)<0}function Mf(t,e,n,i){let s=t;do{if(s.z===0)s.z=Ro(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Sf(s)}function Sf(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function Ro(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function bf(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function uu(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Xs(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&uu(t,e,n,i,s,r,a,o)}function Tf(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!wf(t,e)&&($s(t,e)&&$s(e,t)&&Af(t,e)&&(Ee(t.prev,t,e.prev)||Ee(t,e.prev,e))||as(t,e)&&Ee(t.prev,t,t.next)>0&&Ee(e.prev,e,e.next)>0)}function Ee(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function as(t,e){return t.x===e.x&&t.y===e.y}function du(t,e,n,i){let s=ea(Ee(t,e,n)),r=ea(Ee(t,e,i)),a=ea(Ee(n,i,t)),o=ea(Ee(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&ta(t,n,e))return!0;if(r===0&&ta(t,i,e))return!0;if(a===0&&ta(n,t,i))return!0;if(o===0&&ta(n,e,i))return!0;return!1}function ta(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function ea(t){return t>0?1:t<0?-1:0}function wf(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&du(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function $s(t,e){return Ee(t.prev,t,t.next)<0?Ee(t,e,t.next)>=0&&Ee(t,t.prev,e)>=0:Ee(t,e,t.prev)<0||Ee(t,t.next,e)<0}function Af(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function fu(t,e){let n=Co(t.i,t.x,t.y),i=Co(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Qc(t,e,n,i){let s=Co(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ks(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Co(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ef(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class pu{static triangulate(t,e,n=2){return uf(t,e,n)}}class Ln{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return Ln.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];jc(t),th(n,t);let r=t.length;e.forEach(jc);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,th(n,e[o]);let a=pu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function jc(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function th(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Ni extends Pe{constructor(t=new ms([new ot(0.5,0.5),new ot(-0.5,0.5),new ot(-0.5,-0.5),new ot(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new oe(i,3)),this.setAttribute("uv",new oe(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:0.2,_=e.bevelSize!==void 0?e.bevelSize:u-0.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,p=e.UVGenerator!==void 0?e.UVGenerator:Rf,w,b=!1,S,E,A,m;if(f){w=f.getSpacedPoints(c),b=!0,d=!1;let rt=f.isCatmullRomCurve3?f.closed:!1;S=f.computeFrenetFrames(c,rt),E=new D,A=new D,m=new D}if(!d)y=0,u=0,_=0,g=0;let M=a.extractPoints(l),{shape:R,holes:N}=M;if(!Ln.isClockWise(R))R=R.reverse();for(let rt=0,ct=N.length;rt<ct;rt++){let pt=N[rt];if(Ln.isClockWise(pt))N[rt]=pt.reverse()}function z(rt){let Et=rt[0];for(let Ct=1;Ct<=rt.length;Ct++){let zt=Ct%rt.length,Ut=rt[zt],se=Ut.x-Et.x,Qt=Ut.y-Et.y,ne=se*se+Qt*Qt,P=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Et.x),Math.abs(Et.y)),Se=0.000000000000000000010000000000000001*P*P;if(ne<=Se){rt.splice(zt,1),Ct--;continue}Et=Ut}}z(R),N.forEach(z);let O=N.length,F=R;for(let rt=0;rt<O;rt++){let ct=N[rt];R=R.concat(ct)}function X(rt,ct,pt){if(!ct)qt("ExtrudeGeometry: vec does not exist");return rt.clone().addScaledVector(ct,pt)}let Q=R.length;function H(rt,ct,pt){let Et,Ct,zt,Ut=rt.x-ct.x,se=rt.y-ct.y,Qt=pt.x-rt.x,ne=pt.y-rt.y,P=Ut*Ut+se*se,Se=Ut*ne-se*Qt;if(Math.abs(Se)>Number.EPSILON){let $t=Math.sqrt(P),be=Math.sqrt(Qt*Qt+ne*ne),_t=ct.x-se/$t,pe=ct.y+Ut/$t,Wt=pt.x-ne/be,Yt=pt.y+Qt/be,we=((Wt-_t)*ne-(Yt-pe)*Qt)/(Ut*ne-se*Qt);Et=_t+Ut*we-rt.x,Ct=pe+se*we-rt.y;let T=Et*Et+Ct*Ct;if(T<=2)return new ot(Et,Ct);else zt=Math.sqrt(T/2)}else{let $t=!1;if(Ut>Number.EPSILON){if(Qt>Number.EPSILON)$t=!0}else if(Ut<-Number.EPSILON){if(Qt<-Number.EPSILON)$t=!0}else if(Math.sign(se)===Math.sign(ne))$t=!0;if($t)Et=-se,Ct=Ut,zt=Math.sqrt(P);else Et=Ut,Ct=se,zt=Math.sqrt(P/2)}return new ot(Et/zt,Ct/zt)}let nt=[];for(let rt=0,ct=F.length,pt=ct-1,Et=rt+1;rt<ct;rt++,pt++,Et++){if(pt===ct)pt=0;if(Et===ct)Et=0;nt[rt]=H(F[rt],F[pt],F[Et])}let Y=[],j,Rt=nt.concat();for(let rt=0,ct=O;rt<ct;rt++){let pt=N[rt];j=[];for(let Et=0,Ct=pt.length,zt=Ct-1,Ut=Et+1;Et<Ct;Et++,zt++,Ut++){if(zt===Ct)zt=0;if(Ut===Ct)Ut=0;j[Et]=H(pt[Et],pt[zt],pt[Ut])}Y.push(j),Rt=Rt.concat(j)}let Mt;if(y===0)Mt=Ln.triangulateShape(F,N);else{let rt=[],ct=[];for(let pt=0;pt<y;pt++){let Et=pt/y,Ct=u*Math.cos(Et*Math.PI/2),zt=_*Math.sin(Et*Math.PI/2)+g;for(let Ut=0,se=F.length;Ut<se;Ut++){let Qt=X(F[Ut],nt[Ut],zt);if(wt(Qt.x,Qt.y,-Ct),Et===0)rt.push(Qt)}for(let Ut=0,se=O;Ut<se;Ut++){let Qt=N[Ut];j=Y[Ut];let ne=[];for(let P=0,Se=Qt.length;P<Se;P++){let $t=X(Qt[P],j[P],zt);if(wt($t.x,$t.y,-Ct),Et===0)ne.push($t)}if(Et===0)ct.push(ne)}}Mt=Ln.triangulateShape(rt,ct)}let tt=Mt.length,at=_+g;for(let rt=0;rt<Q;rt++){let ct=d?X(R[rt],Rt[rt],at):R[rt];if(!b)wt(ct.x,ct.y,0);else A.copy(S.normals[0]).multiplyScalar(ct.x),E.copy(S.binormals[0]).multiplyScalar(ct.y),m.copy(w[0]).add(A).add(E),wt(m.x,m.y,m.z)}for(let rt=1;rt<=c;rt++)for(let ct=0;ct<Q;ct++){let pt=d?X(R[ct],Rt[ct],at):R[ct];if(!b)wt(pt.x,pt.y,h/c*rt);else A.copy(S.normals[rt]).multiplyScalar(pt.x),E.copy(S.binormals[rt]).multiplyScalar(pt.y),m.copy(w[rt]).add(A).add(E),wt(m.x,m.y,m.z)}for(let rt=y-1;rt>=0;rt--){let ct=rt/y,pt=u*Math.cos(ct*Math.PI/2),Et=_*Math.sin(ct*Math.PI/2)+g;for(let Ct=0,zt=F.length;Ct<zt;Ct++){let Ut=X(F[Ct],nt[Ct],Et);wt(Ut.x,Ut.y,h+pt)}for(let Ct=0,zt=N.length;Ct<zt;Ct++){let Ut=N[Ct];j=Y[Ct];for(let se=0,Qt=Ut.length;se<Qt;se++){let ne=X(Ut[se],j[se],Et);if(!b)wt(ne.x,ne.y,h+pt);else wt(ne.x,ne.y+w[c-1].y,w[c-1].x+pt)}}}Lt(),Ot();function Lt(){let rt=i.length/3;if(d){let ct=0,pt=Q*ct;for(let Et=0;Et<tt;Et++){let Ct=Mt[Et];de(Ct[2]+pt,Ct[1]+pt,Ct[0]+pt)}ct=c+y*2,pt=Q*ct;for(let Et=0;Et<tt;Et++){let Ct=Mt[Et];de(Ct[0]+pt,Ct[1]+pt,Ct[2]+pt)}}else{for(let ct=0;ct<tt;ct++){let pt=Mt[ct];de(pt[2],pt[1],pt[0])}for(let ct=0;ct<tt;ct++){let pt=Mt[ct];de(pt[0]+Q*c,pt[1]+Q*c,pt[2]+Q*c)}}n.addGroup(rt,i.length/3-rt,0)}function Ot(){let rt=i.length/3,ct=0;Ft(F,ct),ct+=F.length;for(let pt=0,Et=N.length;pt<Et;pt++){let Ct=N[pt];Ft(Ct,ct),ct+=Ct.length}n.addGroup(rt,i.length/3-rt,1)}function Ft(rt,ct){let pt=rt.length;while(--pt>=0){let Et=pt,Ct=pt-1;if(Ct<0)Ct=rt.length-1;for(let zt=0,Ut=c+y*2;zt<Ut;zt++){let se=Q*zt,Qt=Q*(zt+1),ne=ct+Et+se,P=ct+Ct+se,Se=ct+Ct+Qt,$t=ct+Et+Qt;ee(ne,P,Se,$t)}}}function wt(rt,ct,pt){o.push(rt),o.push(ct),o.push(pt)}function de(rt,ct,pt){Ht(rt),Ht(ct),Ht(pt);let Et=i.length/3,Ct=p.generateTopUV(n,i,Et-3,Et-2,Et-1);re(Ct[0]),re(Ct[1]),re(Ct[2])}function ee(rt,ct,pt,Et){Ht(rt),Ht(ct),Ht(Et),Ht(ct),Ht(pt),Ht(Et);let Ct=i.length/3,zt=p.generateSideWallUV(n,i,Ct-6,Ct-3,Ct-2,Ct-1);re(zt[0]),re(zt[1]),re(zt[3]),re(zt[1]),re(zt[2]),re(zt[3])}function Ht(rt){i.push(o[rt*3+0]),i.push(o[rt*3+1]),i.push(o[rt*3+2])}function re(rt){s.push(rt.x),s.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cf(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Eo[i.type]().fromJSON(i);return new Ni(n,t.options)}}var Rf={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],_=e[s*3+1],g=e[s*3+2],y=e[r*3],f=e[r*3+1],p=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ot(a,1-l),new ot(c,1-d),new ot(u,1-g),new ot(y,1-p)];else return[new ot(o,1-l),new ot(h,1-d),new ot(_,1-g),new ot(f,1-p)]}};function Cf(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class lr extends Pe{constructor(t=[new ot(0,-0.5),new ot(0.5,0),new ot(0,0.5)],e=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/e,h=new D,d=new ot,u=new D,_=new D,g=new D,y=0,f=0;for(let p=0;p<=t.length-1;p++)switch(p){case 0:y=t[p+1].x-t[p].x,f=t[p+1].y-t[p].y,u.x=f*1,u.y=-y,u.z=f*0,g.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case t.length-1:g.normalize(),o.push(g.x,g.y,g.z);break;default:y=t[p+1].x-t[p].x,f=t[p+1].y-t[p].y,u.x=f*1,u.y=-y,u.z=f*0,_.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),o.push(u.x,u.y,u.z),g.copy(_)}for(let p=0;p<=e;p++){let w=n+p*c*i,b=Math.sin(w),S=Math.cos(w);for(let E=0;E<=t.length-1;E++){h.x=t[E].x*b,h.y=t[E].y,h.z=t[E].x*S,r.push(h.x,h.y,h.z),d.x=p/e,d.y=E/(t.length-1),a.push(d.x,d.y);let A=o[3*E+0]*b,m=o[3*E+1],M=o[3*E+0]*S;l.push(A,m,M)}}for(let p=0;p<e;p++)for(let w=0;w<t.length-1;w++){let b=w+p*t.length,S=b,E=b+t.length,A=b+t.length+1,m=b+1;s.push(S,E,m),s.push(A,m,E)}this.setIndex(s),this.setAttribute("position",new oe(r,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.points,t.segments,t.phiStart,t.phiLength)}}class ni extends Pe{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,d=e/o,u=[],_=[],g=[],y=[];for(let f=0;f<c;f++){let p=f*d-r;for(let w=0;w<l;w++){let b=w*h-s;_.push(b,-p,0),g.push(0,0,1),y.push(w/a),y.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let w=p+l*f,b=p+l*(f+1),S=p+1+l*(f+1),E=p+1+l*f;u.push(w,b,E),u.push(b,S,E)}this.setIndex(u),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.widthSegments,t.heightSegments)}}class cr extends Pe{constructor(t=0.5,e=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=t,d=(e-t)/i,u=new D,_=new ot;for(let g=0;g<=i;g++){for(let y=0;y<=n;y++){let f=s+y/n*r;u.x=h*Math.cos(f),u.y=h*Math.sin(f),o.push(u.x,u.y,u.z),l.push(0,0,1),_.x=(u.x/e+1)/2,_.y=(u.y/e+1)/2,c.push(_.x,_.y)}h+=d}for(let g=0;g<i;g++){let y=g*(n+1);for(let f=0;f<n;f++){let p=f+y,w=p,b=p+n+1,S=p+n+2,E=p+1;a.push(w,b,E),a.push(b,S,E)}}this.setIndex(a),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class gs extends Pe{constructor(t=new ms([new ot(0,0.5),new ot(-0.5,-0.5),new ot(0.5,-0.5)]),e=12){super();this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(t)===!1)l(t);else for(let c=0;c<t.length;c++)l(t[c]),this.addGroup(a,o,c),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new oe(i,3)),this.setAttribute("normal",new oe(s,3)),this.setAttribute("uv",new oe(r,2));function l(c){let h=i.length/3,d=c.extractPoints(e),{shape:u,holes:_}=d;if(Ln.isClockWise(u)===!1)u=u.reverse();for(let y=0,f=_.length;y<f;y++){let p=_[y];if(Ln.isClockWise(p)===!0)_[y]=p.reverse()}let g=Ln.triangulateShape(u,_);for(let y=0,f=_.length;y<f;y++){let p=_[y];u=u.concat(p)}for(let y=0,f=u.length;y<f;y++){let p=u[y];i.push(p.x,p.y,0),s.push(0,0,1),r.push(p.x,p.y)}for(let y=0,f=g.length;y<f;y++){let p=g[y],w=p[0]+h,b=p[1]+h,S=p[2]+h;n.push(w,b,S),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return If(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];n.push(r)}return new gs(n,t.curveSegments)}}function If(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}class _s extends Pe{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new D,d=new D,u=[],_=[],g=[],y=[];for(let f=0;f<=n;f++){let p=[],w=f/n,b=r+w*a,S=t*Math.cos(b),E=Math.sqrt(t*t-S*S),A=0;if(f===0&&r===0)A=0.5/e;else if(f===n&&o===Math.PI)A=-0.5/e;for(let m=0;m<=e;m++){let M=m/e,R=i+M*s;h.x=-E*Math.cos(R),h.y=S,h.z=E*Math.sin(R),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),y.push(M+A,1-w),p.push(l++)}c.push(p)}for(let f=0;f<n;f++)for(let p=0;p<e;p++){let w=c[f][p+1],b=c[f][p],S=c[f+1][p],E=c[f+1][p+1];if(f!==0||r>0)u.push(w,b,E);if(f!==n-1||o<Math.PI)u.push(b,S,E)}this.setIndex(u),this.setAttribute("position",new oe(_,3)),this.setAttribute("normal",new oe(g,3)),this.setAttribute("uv",new oe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hr extends Pe{constructor(t=1,e=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new D,u=new D,_=new D;for(let g=0;g<=n;g++){let y=r+g/n*a;for(let f=0;f<=i;f++){let p=f/i*s;u.x=(t+e*Math.cos(y))*Math.cos(p),u.y=(t+e*Math.cos(y))*Math.sin(p),u.z=e*Math.sin(y),l.push(u.x,u.y,u.z),d.x=t*Math.cos(p),d.y=t*Math.sin(p),_.subVectors(u,d).normalize(),c.push(_.x,_.y,_.z),h.push(f/i),h.push(g/n)}}for(let g=1;g<=n;g++)for(let y=1;y<=i;y++){let f=(i+1)*g+y-1,p=(i+1)*(g-1)+y-1,w=(i+1)*(g-1)+y,b=(i+1)*g+y;o.push(f,p,b),o.push(p,w,b)}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class Pa extends ei{constructor(t){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}function Di(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(eh(s))if(s.isRenderTargetTexture)Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(eh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Ve(t){let e={};for(let n=0;n<t.length;n++){let i=Di(t[n]);for(let s in i)e[s]=i[s]}return e}function eh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Pf(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Xl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return fe.workingColorSpace}var mu={clone:Di,merge:Ve},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mn extends ei{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class ql extends mn{constructor(t){super(t);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pi extends ei{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ur extends pi{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){if(this._diffuseRoughness>0!==t>0)this.version++;this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+0.4*t)/(1-0.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){if(this._retroreflectivity>0!==t>0)this.version++;this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}get iridescenceThicknessRange(){return cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class La extends ei{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xs extends ei{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yl extends ei{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function es(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function na(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ui{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Zl extends Ui{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*0.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-e)/(i-e),g=_*_,y=g*_,f=-d*y+2*d*g-d*_,p=(1+d)*y+(-1.5-2*d)*g+(-0.5+d)*_+1,w=(-1-u)*y+(1.5+u)*g+0.5*_,b=u*y-u*g;for(let S=0;S!==a;++S)s[S]=f*r[c+S]+p*r[l+S]+w*r[o+S]+b*r[h+S];return s}}class Jl extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class $l extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Kl extends Ui{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let _=(n-e)/(i-e),g=1-_;for(let y=0;y!==a;++y)s[y]=r[l+y]*g+r[o+y]*_;return s}let d=a*2,u=t-1;for(let _=0;_!==a;++_){let g=r[l+_],y=r[o+_],f=u*d+_*2,p=h[f],w=h[f+1],b=t*d+_*2,S=c[b],E=c[b+1],A=Uf(n,e,p,S,i);s[_]=gu(A,g,w,E,y)}return s}}function gu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Df(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Uf(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=gu(r,e,n,i,s)-t;if(Math.abs(o)<0.0000000001)break;let l=Df(r,e,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class gn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=es(e,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:es(t.times,Array),values:es(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(na(t.settings))n.settings={inTangents:es(t.settings.inTangents,Array),outTangents:es(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(na(this.settings))nh(this.settings.inTangents,t),nh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(na(this.settings))ih(this.settings.inTangents,t),ih(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)qt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)qt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){qt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){qt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Nd(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let _=0;_!==n;++_){let g=e[h+_];if(g!==e[d+_]||g!==e[u+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,na(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function nh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function ih(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=2301;class Fi extends gn{constructor(t,e,n){super(t,e,n)}}Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=2300;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ql extends gn{constructor(t,e,n,i){super(t,e,n,i)}}Ql.prototype.ValueTypeName="color";class jl extends gn{constructor(t,e,n,i){super(t,e,n,i)}}jl.prototype.ValueTypeName="number";class tc extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)Qn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class Na extends gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}}Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;class Oi extends gn{constructor(t,e,n){super(t,e,n)}}Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=2300;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;class ec extends gn{constructor(t,e,n,i){super(t,e,n,i)}}ec.prototype.ValueTypeName="vector";class nc{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],_=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var _u=new nc;class ic{constructor(t){if(this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ic.DEFAULT_MATERIAL_NAME="__DEFAULT";class Da extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}var Ao=new xe,sh=new D,rh=new D;class Ua{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ao,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else e.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);e.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ia=new D,sa=new Qn,In=new D;class vs extends Ze{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(ia,sa,In),In.x===1&&In.y===1&&In.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ia,sa,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(ia,sa,In),In.x===1&&In.y===1&&In.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ia,sa,In.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ci=new D,ah=new ot,oh=new ot;class qe extends vs{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(ja*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ci.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(ci.x,ci.y).multiplyScalar(-t/ci.z),ci.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-t/ci.z)}getViewSize(t,e){return this.getViewBounds(t,ah,oh),e.subVectors(oh,ah)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class xu extends Ua{constructor(){super(new qe(90,1,0.5,500));this.isPointLightShadow=!0}}class Fa extends Da{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Oa extends vs{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class vu extends Ua{constructor(){super(new Oa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ba extends Da{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var ns=-90,is=1;class dr extends Ze{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(ns,is,t,e);i.layers=this.layers,this.add(i);let s=new qe(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new qe(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new qe(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new qe(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new qe(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class sc extends qe{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var rc="\\[\\]\\.:\\/",Ff=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",Of="[^"+rc.replace("\\.","")+"]",Bf=/((?:WC+[\/:])*)/.source.replace("WC",ac),zf=/(WCOD+)?/.source.replace("WCOD",Of),Gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),kf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Hf=new RegExp("^"+Bf+zf+Gf+kf+"$"),Wf=["material","materials","bones","map"],ra=["__proto__","constructor","prototype"];class yu{constructor(t,e,n){let i=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class _e{constructor(t,e,n){this.path=e,this.parsedPath=n||_e.parseTrackName(e),this.node=_e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new _e(t,e,n);else return new _e.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ff,"")}static parseTrackName(t){let e=Hf.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Wf.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=_e.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ra.includes(n)||ra.includes(e.objectIndex)||ra.includes(i)||ra.includes(s)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}_e.Composite=yu;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var lh=new xe;class za{constructor(t,e,n=0,i=1/0){this.ray=new Ma(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){if(e.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,0.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e;else if(e.isOrthographicCamera)this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e;else qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lh),this}intersectObject(t,e=!0,n=[]){return Io(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Io(t[i],this,n,e);return n.sort(ch),n}}function ch(t,e){return t.distance-e.distance}function Io(t,e,n,i){let s=!0;if(t.layers.test(e.layers)){if(t.raycast(e,n)===!1)s=!1}if(s===!0&&i===!0){let r=t.children;for(let a=0,o=r.length;a<o;a++)Io(r[a],e,n,!0)}}class Mu{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function oc(t,e,n,i){let s=Vf(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Vf(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Wu(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Kf(t){let e=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,_=t.createBuffer();t.bindBuffer(c,_),t.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=t.HALF_FLOAT;else if(h instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=t.SHORT;else if(h instanceof Uint32Array)g=t.UNSIGNED_INT;else if(h instanceof Int32Array)g=t.INT;else if(h instanceof Int8Array)g=t.BYTE;else if(h instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let _=0;for(let g=1;g<u.length;g++){let y=u[_],f=u[g];if(f.start<=y.start+y.count+1)y.count=Math.max(y.count,f.start+f.count-y.start);else++_,u[_]=f}u.length=_+1;for(let g=0,y=u.length;g<y;g++){let f=u[g];t.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=e.get(l);if(!d||d.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mp=`#define PI 3.141592653589793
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
} // validated`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bp=`#ifdef USE_GRADIENTMAP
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
}`,zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`uniform sampler2D dfgLUT;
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
}`,$p=`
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform float backgroundBlurriness;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Qf,alphahash_pars_fragment:jf,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:xp,color_pars_vertex:vp,color_vertex:yp,common:Mp,defaultnormal_vertex:Sp,displacementmap_pars_vertex:bp,displacementmap_vertex:Tp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ap,colorspace_fragment:Ep,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Pp,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:Bp,lightmap_pars_fragment:zp,lights_lambert_fragment:Gp,lights_lambert_pars_fragment:kp,lights_pars_begin:Hp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:$p,lights_fragment_maps:Kp,lights_fragment_end:Qp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Tm,opaque_fragment:wm,packing:Am,premultiplied_alpha_fragment:Em,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Im,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:Bm,skinning_vertex:zm,skinnormal_vertex:Gm,specularmap_fragment:km,specularmap_pars_fragment:Hm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Vm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:$m,background_vert:Km,background_frag:Qm,backgroundCube_vert:jm,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distance_vert:rg,distance_frag:ag,equirect_vert:og,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:dg,meshlambert_vert:fg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:_g,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:yg,meshphysical_vert:Mg,meshphysical_frag:Sg,meshtoon_vert:bg,meshtoon_frag:Tg,points_vert:wg,points_frag:Ag,shadow_vert:Eg,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Ig};class Wa extends fn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ta(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Je(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Ai});s.uniforms.tEquirect.value=e;let r=new Re(i,s),a=e.minFilter;if(e.minFilter===hs)e.minFilter=un;return new dr(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class uc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Re(new Je(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ei||t.mapping===hi){if(this._cubemapMaterial===null)this._cubemapMaterial=bu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=bu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ha(t,e,n){return new Wa(t,{minFilter:hs,generateMipmaps:e,type:Un,colorSpace:Al,depthBuffer:n})}function Ms(t,e,n){return new mn({name:t,uniforms:e,vertexShader:le.cube_vert,fragmentShader:n,side:We,blending:Ai,depthTest:!1,depthWrite:!1})}function Su(t){return Ms(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bu(t){return Ms(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pg=256,Tu=256,Lg=512;class Vu{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(va(6/s),16),Pg),a=Math.min(2*r,Tu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ha(r,!1,!1),n.texture.minFilter=un;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=Ng();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ei||t.mapping===hi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(va(i),Tu),Lg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ha(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Ng(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ot(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ve([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ve([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ve([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ve([At.points,At.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ve([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ve([At.common,At.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ve([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ve([At.sprite,At.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ve([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ve([At.lights,At.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Bn.physical={uniforms:Ve([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ga={r:0,b:0,g:0},Dg=new xe,Xu=new Kt;Xu.set(-1,0,0,0,1,0,0,0,1);function Ug(t,e,n,i,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,_=new WeakMap,g=null;function y(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let m=A.mapping;if((m===Ei||m===hi||m===tr||m===er)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=f(E);else A=e.get(A)}return A}function f(E){let A=E.background,m=_.get(E);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(E,m);let M=E.backgroundBlurriness;if(m.texture!==A||m.version!==A.pmremVersion||m.blurriness!==M){let R=A.image;if(!(R&&(A.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(g===null)g=new Vu(t);if(m.renderTarget=g.fromTexture(A,M,m.renderTarget),m.texture!==A){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);A.addEventListener("dispose",m.onTextureDispose),m.texture=A}m.version=A.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function p(E){let A=!1,m=y(E);if(m===null)b(a,o);else if(m&&m.isColor)b(m,1),A=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function w(E,A){let m=y(A);if(m&&m.isCubeTexture){if(c===void 0)c=new Re(new Je(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Di(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(A.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Xu);if(c.material.toneMapped=fe.getTransfer(m.colorSpace)!==Me,h!==m||d!==m.version||u!==t.toneMapping)c.material.needsUpdate=!0,h=m,d=m.version,u=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new Re(new ni(2,2),new mn({name:"BackgroundMaterial",uniforms:Di(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=fe.getTransfer(m.colorSpace)!==Me,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||d!==m.version||u!==t.toneMapping)l.material.needsUpdate=!0,h=m,d=m.version,u=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function b(E,A){E.getRGB(Ga,Xl(t)),n.buffers.color.setClear(Ga.r,Ga.g,Ga.b,A,r)}function S(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:p,addToRenderList:w,dispose:S}}function Fg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,z,O,F,X){let Q=!1,H=d(I,F,O,z);if(r!==H)r=H,c(r.object);if(Q=_(I,F,O,X),Q)g(I,F,O,X);if(X!==null)e.update(X,t.ELEMENT_ARRAY_BUFFER);if(Q||a){if(a=!1,S(I,z,O,F),X!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(X).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function d(I,z,O,F){let X=F.wireframe===!0,Q=i[z.id];if(Q===void 0)Q={},i[z.id]=Q;let H=I.isInstancedMesh===!0?I.id:0,nt=Q[H];if(nt===void 0)nt={},Q[H]=nt;let Y=nt[O.id];if(Y===void 0)Y={},nt[O.id]=Y;let j=Y[X];if(j===void 0)j=u(l()),Y[X]=j;return j}function u(I){let z=[],O=[],F=[];for(let X=0;X<n;X++)z[X]=0,O[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:O,attributeDivisors:F,object:I,attributes:{},index:null}}function _(I,z,O,F){let X=r.attributes,Q=z.attributes,H=0,nt=O.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Rt=X[Y],Mt=Q[Y];if(Mt===void 0){if(Y==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(Y==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(Rt===void 0)return!0;if(Rt.attribute!==Mt)return!0;if(Mt&&Rt.data!==Mt.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==F)return!0;return!1}function g(I,z,O,F){let X={},Q=z.attributes,H=0,nt=O.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let Rt=Q[Y];if(Rt===void 0){if(Y==="instanceMatrix"&&I.instanceMatrix)Rt=I.instanceMatrix;if(Y==="instanceColor"&&I.instanceColor)Rt=I.instanceColor}let Mt={};if(Mt.attribute=Rt,Rt&&Rt.data)Mt.data=Rt.data;X[Y]=Mt,H++}r.attributes=X,r.attributesNum=H,r.index=F}function y(){let I=r.newAttributes;for(let z=0,O=I.length;z<O;z++)I[z]=0}function f(I){p(I,0)}function p(I,z){let O=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;if(O[I]=1,F[I]===0)t.enableVertexAttribArray(I),F[I]=1;if(X[I]!==z)t.vertexAttribDivisor(I,z),X[I]=z}function w(){let I=r.newAttributes,z=r.enabledAttributes;for(let O=0,F=z.length;O<F;O++)if(z[O]!==I[O])t.disableVertexAttribArray(O),z[O]=0}function b(I,z,O,F,X,Q,H){if(H===!0)t.vertexAttribIPointer(I,z,O,X,Q);else t.vertexAttribPointer(I,z,O,F,X,Q)}function S(I,z,O,F){y();let X=F.attributes,Q=O.getAttributes(),H=z.defaultAttributeValues;for(let nt in Q){let Y=Q[nt];if(Y.location>=0){let j=X[nt];if(j===void 0){if(nt==="instanceMatrix"&&I.instanceMatrix)j=I.instanceMatrix;if(nt==="instanceColor"&&I.instanceColor)j=I.instanceColor}if(j!==void 0){let Rt=j.normalized,Mt=j.itemSize,tt=e.get(j);if(tt===void 0)continue;let{buffer:at,type:Lt,bytesPerElement:Ot}=tt,Ft=Lt===t.INT||Lt===t.UNSIGNED_INT||j.gpuType===Wo;if(j.isInterleavedBufferAttribute){let wt=j.data,de=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,ee=j.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Ht=0;Ht<Y.locationSize;Ht++)p(Y.location+Ht,wt.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=wt.meshPerAttribute*wt.count}else for(let Ht=0;Ht<Y.locationSize;Ht++)f(Y.location+Ht);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Ht=0;Ht<Y.locationSize;Ht++)b(Y.location+Ht,Mt/Y.locationSize,Lt,Rt,de*Ot,(ee+Mt/Y.locationSize*Ht)*Ot,Ft)}else{if(j.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)p(Y.location+wt,j.meshPerAttribute);if(I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=j.meshPerAttribute*j.count}else for(let wt=0;wt<Y.locationSize;wt++)f(Y.location+wt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let wt=0;wt<Y.locationSize;wt++)b(Y.location+wt,Mt/Y.locationSize,Lt,Rt,Mt*Ot,Mt/Y.locationSize*wt*Ot,Ft)}}else if(H!==void 0){let Rt=H[nt];if(Rt!==void 0)switch(Rt.length){case 2:t.vertexAttrib2fv(Y.location,Rt);break;case 3:t.vertexAttrib3fv(Y.location,Rt);break;case 4:t.vertexAttrib4fv(Y.location,Rt);break;default:t.vertexAttrib1fv(Y.location,Rt)}}}}w()}function E(){R();for(let I in i){let z=i[I];for(let O in z){let F=z[O];for(let X in F){let Q=F[X];for(let H in Q)h(Q[H].object),delete Q[H];delete F[X]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;let z=i[I.id];for(let O in z){let F=z[O];for(let X in F){let Q=F[X];for(let H in Q)h(Q[H].object),delete Q[H];delete F[X]}}delete i[I.id]}function m(I){for(let z in i){let O=i[z];for(let F in O){let X=O[F];if(X[I.id]===void 0)continue;let Q=X[I.id];for(let H in Q)h(Q[H].object),delete Q[H];delete X[I.id]}}}function M(I){for(let z in i){let O=i[z],F=I.isInstancedMesh===!0?I.id:0,X=O[F];if(X===void 0)continue;for(let Q in X){let H=X[Q];for(let nt in H)h(H[nt].object),delete H[nt];delete X[Q]}if(delete O[F],Object.keys(O).length===0)delete i[z]}}function R(){if(N(),a=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:f,disableUnusedAttributes:w}}function Og(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==Jn&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let M=m===Un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(m!==bn&&m!==dn&&!M&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:A}}function zg(t){let e=this,n=null,i=0,s=!1,r=!1,a=new ln,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let _=d.length!==0||u||i!==0||s;return s=u,i=d.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,_){let{clippingPlanes:g,clipIntersection:y,clipShadows:f}=d,p=t.get(d);if(!s||g===null||g.length===0||r&&!f)if(r)h(null);else c();else{let w=r?0:i,b=w*4,S=p.clippingState||null;l.value=S,S=h(g,u,b,_);for(let E=0;E!==b;++E)S[E]=n[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(d,u,_,g){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let p=_+y*4,w=u.matrixWorldInverse;if(o.getNormalMatrix(w),f===null||f.length<p)f=new Float32Array(p);for(let b=0,S=_;b!==y;++b,S+=4)a.copy(d[b]).applyMatrix4(w,o),a.normal.toArray(f,S),f[S+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var wu=256,Gg=3,kg=20,qu=256,Yu=16,Hg=3,Wg=new D,Vg=new Jt;class ys{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Wg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:_}=o,g=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,g===null)t.background=o.getClearColor(Vg);let y=new dr(n,i,c);if(y.position.copy(a),y.update(o,t),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=_,t.background=g,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wu,va(t))}_fromTexture(t,e){if(t.mapping===Ei||t.mapping===hi)this._setSize(t.image.length===0?wu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ha(t,!1,!1),n=Math.log2(t)-Gg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ha(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Xg(),this._integrationMaterial=qg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Yu);for(let r=0;r<=n;r++){let a=ys.lodToRoughness(r,n);if(r>n-Hg)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+0.5*Math.log2(6/(qu*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Yg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Xg(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qu}u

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
	`)}function qg(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function Yg(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function Zg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,_=!1){if(u===null||u===void 0)return null;if(_)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===tr||_===er)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Wa(g.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,g=_===tr||_===er,y=_===Ei||_===hi;if(g||y){let f=n.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new ys(t);return f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),f.texture}else if(f!==void 0)return f.texture;else{let w=u.image;if(g&&w&&w.height>0||y&&w&&l(w)){if(i===null)i=new ys(t);return f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),u.addEventListener("dispose",h),f.texture}else return null}}}return u}function o(u,_){if(_===tr)u.mapping=Ei;else if(_===er)u.mapping=hi;return u}function l(u){let _=0,g=6;for(let y=0;y<g;y++)if(u[y]!==void 0)_++;return _===g}function c(u){let _=u.target;_.removeEventListener("dispose",c);let g=e.get(_);if(g!==void 0)e.delete(_),g.dispose()}function h(u){let _=u.target;_.removeEventListener("dispose",h);let g=n.get(_);if(g!==void 0)n.delete(_),g.dispose()}function d(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Jg(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)cn("WebGLRenderer: "+i+" extension not supported.");return s}}}function $g(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((g)=>delete s[g]);function o(g){l(g.target)}function l(g){if(g.index!==null)e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);if(y)e.remove(y),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(g){let y=g.attributes;for(let f in y)e.update(y[f],t.ARRAY_BUFFER)}function d(g){let y=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let w=y!==null?y.count:f.count-1,S=new(f.count>=65535?fs:ds)(Math.ceil(w/3)*6,1),E=S.array;if(y!==null){let m=y.array;p=y.version;for(let M=0,R=0;M<w;M+=3){let N=m[M+0],I=m[M+1],z=m[M+2];E[R++]=N,E[R++]=I,E[R++]=I,E[R++]=z,E[R++]=z,E[R++]=N}}else{p=f.version;for(let m=0,M=0;m<w;m+=3){let R=m+0,N=m+1,I=m+2;E[M++]=R,E[M++]=N,E[M++]=N,E[M++]=I,E[M++]=I,E[M++]=R}}S.version=p;let A=r.get(g);if(A)e.remove(A);r.set(g,S)}function u(g){let y=r.get(g);if(y){let f=g.index;if(f!==null){if(y.version<f.version)d(g)}}else d(g);return r.get(g)}function _(){for(let g in s){let y=s[g].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function Kg(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,_){if(_===0)return;t.drawElementsInstanced(i,u,r,d*a,_),n.update(u,i,_)}function h(d,u,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,_);let y=0;for(let f=0;f<_;f++)y+=u[f];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qg(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function jg(t,e,n){let i=new WeakMap,s=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let _=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;if(_===!0)b=1;if(g===!0)b=2;if(y===!0)b=3;let S=o.attributes.position.count*b,E=1;if(S>e.maxTextureSize)E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize;let A=new Float32Array(S*E*4*d),m=new ya(A,S,E,d);m.type=dn,m.needsUpdate=!0;let M=b*4;for(let N=0;N<d;N++){let I=f[N],z=p[N],O=w[N],F=S*E*4*N;for(let X=0;X<I.count;X++){let Q=X*M;if(_===!0)s.fromBufferAttribute(I,X),A[F+Q+0]=s.x,A[F+Q+1]=s.y,A[F+Q+2]=s.z,A[F+Q+3]=0;if(g===!0)s.fromBufferAttribute(z,X),A[F+Q+4]=s.x,A[F+Q+5]=s.y,A[F+Q+6]=s.z,A[F+Q+7]=0;if(y===!0)s.fromBufferAttribute(O,X),A[F+Q+8]=s.x,A[F+Q+9]=s.y,A[F+Q+10]=s.z,A[F+Q+11]=O.itemSize===4?s.w:1}}u={count:d,texture:m,size:new ot(S,E)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let y=0;y<c.length;y++)_+=c[y];let g=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function t0(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h)e.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==h)_.update(),r.set(_,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var e0={[Fo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[zo]:"ACES_FILMIC_TONE_MAPPING",[ko]:"AGX_TONE_MAPPING",[js]:"NEUTRAL_TONE_MAPPING",[Go]:"CUSTOM_TONE_MAPPING"};function n0(t,e,n,i,s,r){let a=new fn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Pe;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Re(h,d),_=new Oa(-1,1,1,-1,0,1),g=null,y=null,f=!1,p,w=null,b=[],S=!1,E=performance.now();this.setSize=function(A,m){if(a.setSize(A,m),o!==null)o.setSize(A,m);if(l!==null)l.setSize(A,m);for(let M=0;M<b.length;M++){let R=b[M];if(R.setSize)R.setSize(A,m)}},this.setEffects=function(A){b=A,S=b.length>0&&b[0].isRenderPass===!0;let{width:m,height:M}=a;if(b.length>0&&o===null)o=new fn(m,M,{type:Un,depthBuffer:!1,stencilBuffer:!1}),l=new fn(m,M,{type:Un,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&b.some((N)=>N.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new di(m,M),r===!0)c.format=$n,c.type=Ri}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let N=0;N<b.length;N++){let I=b[N];if(I.setSize)I.setSize(m,M);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(A,m){if(f)return!1;if(A.toneMapping===Dn&&b.length===0)return!1;if(w=m,m!==null){let{width:M,height:R}=m;if(a.width!==M||a.height!==R)this.setSize(M,R)}if(S===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=Dn,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=p,f=!0;let m=performance.now(),M=(m-E)/1000;E=m;let R=a,N=o;for(let I=0;I<b.length;I++){let z=b[I];if(z.enabled===!1)continue;if(z.render(A,N,R,M),z.needsSwap!==!1)R=N,N=N===o?l:o}if(g!==A.outputColorSpace||y!==A.toneMapping){if(g=A.outputColorSpace,y=A.toneMapping,d.defines={},fe.getTransfer(g)===Me)d.defines.SRGB_TRANSFER="";let I=e0[y];if(I)d.defines[I]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(w),A.render(u,_),w=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Zu=new Fe,Ju=new di(1,1),$u=new wa(1),Ku=new ya,Qu=new Ol,ju=new Ta,Au=[],Eu=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Iu=new Float32Array(4);function Ss(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Au[s];if(r===void 0)r=new Float32Array(s),Au[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Oe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Be(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Va(t,e){let n=Eu[e];if(n===void 0)n=new Int32Array(e),Eu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function i0(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function s0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Oe(n,e))return;t.uniform2fv(this.addr,e),Be(n,e)}}function r0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Oe(n,e))return;t.uniform3fv(this.addr,e),Be(n,e)}}function a0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Oe(n,e))return;t.uniform4fv(this.addr,e),Be(n,e)}}function o0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Oe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Be(n,e)}else{if(Oe(n,i))return;Iu.set(i),t.uniformMatrix2fv(this.addr,!1,Iu),Be(n,i)}}function l0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Oe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Be(n,e)}else{if(Oe(n,i))return;Cu.set(i),t.uniformMatrix3fv(this.addr,!1,Cu),Be(n,i)}}function c0(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Oe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Be(n,e)}else{if(Oe(n,i))return;Ru.set(i),t.uniformMatrix4fv(this.addr,!1,Ru),Be(n,i)}}function h0(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function u0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Oe(n,e))return;t.uniform2iv(this.addr,e),Be(n,e)}}function d0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Oe(n,e))return;t.uniform3iv(this.addr,e),Be(n,e)}}function f0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Oe(n,e))return;t.uniform4iv(this.addr,e),Be(n,e)}}function p0(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function m0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Oe(n,e))return;t.uniform2uiv(this.addr,e),Be(n,e)}}function g0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Oe(n,e))return;t.uniform3uiv(this.addr,e),Be(n,e)}}function _0(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Oe(n,e))return;t.uniform4uiv(this.addr,e),Be(n,e)}}function Xa(t){if(t.version===0)t.compareFunction=Il,t.needsUpdate=!0;return t}function x0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Xa(Ju);else r=Zu;n.setTexture2D(e||r,s)}function v0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Qu,s)}function y0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Xa($u);else r=ju;n.setTextureCube(e||r,s)}function M0(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Ku,s)}function S0(t){switch(t){case 5126:return i0;case 35664:return s0;case 35665:return r0;case 35666:return a0;case 35674:return o0;case 35675:return l0;case 35676:return c0;case 5124:case 35670:return h0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return f0;case 5125:return p0;case 36294:return m0;case 36295:return g0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return x0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return M0}}function b0(t,e){t.uniform1fv(this.addr,e)}function T0(t,e){let n=Ss(e,this.size,2);t.uniform2fv(this.addr,n)}function w0(t,e){let n=Ss(e,this.size,3);t.uniform3fv(this.addr,n)}function A0(t,e){let n=Ss(e,this.size,4);t.uniform4fv(this.addr,n)}function E0(t,e){let n=Ss(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function R0(t,e){let n=Ss(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function C0(t,e){let n=Ss(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function I0(t,e){t.uniform1iv(this.addr,e)}function P0(t,e){t.uniform2iv(this.addr,e)}function L0(t,e){t.uniform3iv(this.addr,e)}function N0(t,e){t.uniform4iv(this.addr,e)}function D0(t,e){t.uniform1uiv(this.addr,e)}function U0(t,e){t.uniform2uiv(this.addr,e)}function F0(t,e){t.uniform3uiv(this.addr,e)}function O0(t,e){t.uniform4uiv(this.addr,e)}function B0(t,e,n){let i=this.cache,s=e.length,r=Va(n,s);if(!Oe(i,r))t.uniform1iv(this.addr,r),Be(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=Xa(Ju);else a=Zu;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function z0(t,e,n){let i=this.cache,s=e.length,r=Va(n,s);if(!Oe(i,r))t.uniform1iv(this.addr,r),Be(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Qu,r[a])}function G0(t,e,n){let i=this.cache,s=e.length,r=Va(n,s);if(!Oe(i,r))t.uniform1iv(this.addr,r),Be(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=Xa($u);else a=ju;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function k0(t,e,n){let i=this.cache,s=e.length,r=Va(n,s);if(!Oe(i,r))t.uniform1iv(this.addr,r),Be(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Ku,r[a])}function H0(t){switch(t){case 5126:return b0;case 35664:return T0;case 35665:return w0;case 35666:return A0;case 35674:return E0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return N0;case 5125:return D0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return k0}}class td{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}}class ed{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H0(e.type)}}class nd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var lc=/(\w+)(\])?(\[|\.)?/g;function Pu(t,e){t.seq.push(e),t.map[e.id]=e}function W0(t,e,n){let i=t.name,s=i.length;lc.lastIndex=0;while(!0){let r=lc.exec(i),a=lc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Pu(n,c===void 0?new td(o,t,e):new ed(o,t,e));break}else{let d=n.map[o];if(d===void 0)d=new nd(o),Pu(n,d);n=d}}}class mr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);W0(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Lu(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var V0=37297,X0=0;function q0(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Nu=new Kt;function Y0(t){fe._getMatrix(Nu,fe.workingColorSpace,t);let e=`mat3( ${Nu.elements.map((n)=>n.toFixed(4))} )`;switch(fe.getTransfer(t)){case El:return[e,"LinearTransferOETF"];case Me:return[e,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Du(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+q0(t.getShaderSource(e),o)}else return r}function Z0(t,e){let n=Y0(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J0={[Fo]:"Linear",[Oo]:"Reinhard",[Bo]:"Cineon",[zo]:"ACESFilmic",[ko]:"AgX",[js]:"Neutral",[Go]:"Custom"};function $0(t,e){let n=J0[e];if(n===void 0)return Zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ka=new D;function K0(){fe.getLuminanceCoefficients(ka);let t=ka.x.toFixed(4),e=ka.y.toFixed(4),n=ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Q0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function j0(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function t_(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function pr(t){return t!==""}function Uu(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(t){return t.replace(e_,n_)}function n_(t,e){let n=le[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(n)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(t){return t.replace(i_,s_)}function s_(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bu(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var r_={[wi]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function a_(t){return r_[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o_={[hi]:"ENVMAP_MODE_REFRACTION"};function l_(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return o_[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[kh]:"ENVMAP_BLENDING_MIX",[Hh]:"ENVMAP_BLENDING_ADD"};function h_(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return c_[t.combine]||"ENVMAP_BLENDING_NONE"}function u_(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=a_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l_(n),d=h_(n),u=Q0(n),_=j0(r),g=s.createProgram(),y,f,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(pr).join(`
`),y.length>0)y+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(pr).join(`
`),f.length>0)f+=`
`}else y=[Bu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),f=[Bu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Dn?"#define TONE_MAPPING":"",n.toneMapping!==Dn?le.tonemapping_pars_fragment:"",n.toneMapping!==Dn?$0("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Z0("linearToOutputTexel",n.outputColorSpace),K0(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pr).join(`
`);if(a=hc(a),a=Uu(a,n),a=Fu(a,n),o=hc(o),o=Uu(o,n),o=Fu(o,n),a=Ou(a),o=Ou(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",n.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let w=p+y+a,b=p+f+o,S=Lu(s,s.VERTEX_SHADER,w),E=Lu(s,s.FRAGMENT_SHADER,b);if(s.attachShader(g,S),s.attachShader(g,E),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function A(N){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(E)||"",F=I.trim(),X=z.trim(),Q=O.trim(),H=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,g,S,E);else{let Y=Du(s,S,"vertex"),j=Du(s,E,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+F+`
`+Y+`
`+j)}else if(F!=="")Zt("WebGLProgram: Program Info Log:",F);else if(X===""||Q==="")nt=!1;if(nt)N.diagnostics={runnable:H,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:Q,prefix:f}}}s.deleteShader(S),s.deleteShader(E),m=new mr(s,g),M=t_(s,g)}let m;this.getUniforms=function(){if(m===void 0)A(this);return m};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(g,V0);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=X0++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=E,this}var d_=0;class id{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new sd(t),e.set(t,n);return n}}class sd{constructor(t){this.id=d_++,this.code=t,this.usedTimes=0}}function f_(t){return t===Ii||t===ma||t===ga}function p_(t,e,n,i,s,r){let a=new sr,o=new id,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function g(m,M,R,N,I,z){let O=N.fog,F=I.geometry,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||X,Q),nt=u[m.type],Y=i.precision;if(m.precision!==null){if(Y=i.getMaxPrecision(m.precision),Y!==m.precision)Zt("WebGLProgram.getParameters:",m.precision,"not supported, using",Y,"instead.")}let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Rt=j!==void 0?j.length:0,Mt=0;if(F.morphAttributes.position!==void 0)Mt=1;if(F.morphAttributes.normal!==void 0)Mt=2;if(F.morphAttributes.color!==void 0)Mt=3;let tt,at,Lt,Ot;if(nt){let St=Bn[nt];tt=St.vertexShader,at=St.fragmentShader}else{tt=m.vertexShader,at=m.fragmentShader;let St=o.getVertexShaderStage(m),ie=o.getFragmentShaderStage(m);o.update(m,St,ie),Lt=St.id,Ot=ie.id}let Ft=t.getRenderTarget(),wt=t.state.buffers.depth.getReversed(),de=I.isInstancedMesh===!0,ee=I.isBatchedMesh===!0,Ht=!!m.map,re=!!m.matcap,rt=!!H,ct=rt&&H.isPMREMTexture===!0,pt=!!m.aoMap,Et=!!m.lightMap,Ct=!!m.bumpMap&&m.wireframe===!1,zt=!!m.normalMap,Ut=!!m.displacementMap,se=!!m.emissiveMap,Qt=!!m.metalnessMap,ne=!!m.roughnessMap,P=m.anisotropy>0,Se=m.clearcoat>0,$t=m.diffuseRoughness>0,be=m.dispersion>0,_t=m.retroreflectivity>0,pe=m.iridescence>0,Wt=m.sheen>0,Yt=m.transmission>0,we=P&&!!m.anisotropyMap,T=Se&&!!m.clearcoatMap,v=Se&&!!m.clearcoatNormalMap,G=Se&&!!m.clearcoatRoughnessMap,it=$t&&!!m.diffuseRoughnessMap,et=pe&&!!m.iridescenceMap,ut=pe&&!!m.iridescenceThicknessMap,xt=Wt&&!!m.sheenColorMap,q=Wt&&!!m.sheenRoughnessMap,K=!!m.specularMap,mt=!!m.specularColorMap,Bt=!!m.specularIntensityMap,C=Yt&&!!m.transmissionMap,J=Yt&&!!m.thicknessMap,st=!!m.gradientMap,lt=!!m.alphaMap,yt=m.alphaTest>0,Tt=!!m.alphaHash,It=!!m.extensions,gt=Dn;if(m.toneMapped){if(Ft===null||Ft.isXRRenderTarget===!0)gt=t.toneMapping}let jt=ct?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Dt={shaderID:nt,shaderType:m.type,shaderName:m.name,vertexShader:tt,fragmentShader:at,defines:m.defines,customVertexShaderID:Lt,customFragmentShaderID:Ot,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Y,batching:ee,batchingColor:ee&&I._colorsTexture!==null,instancing:de,instancingColor:de&&I.instanceColor!==null,instancingMorph:de&&I.morphTexture!==null,outputColorSpace:Ft===null?t.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ht,matcap:re,envMap:rt,envMapMode:rt&&H.mapping,envMapPMREM:ct,envMapMaxLod:ct?jt.length-1:null,envMapSize:ct?jt[0].width:null,aoMap:pt,lightMap:Et,bumpMap:Ct,normalMap:zt,displacementMap:Ut,emissiveMap:se,normalMapObjectSpace:zt&&m.normalMapType===jh,normalMapTangentSpace:zt&&m.normalMapType===wl,packedNormalMap:zt&&m.normalMapType===wl&&f_(m.normalMap.format),metalnessMap:Qt,roughnessMap:ne,anisotropy:P,anisotropyMap:we,clearcoat:Se,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:G,diffuseRoughness:$t,diffuseRoughnessMap:it,dispersion:be,retroreflection:_t,iridescence:pe,iridescenceMap:et,iridescenceThicknessMap:ut,sheen:Wt,sheenColorMap:xt,sheenRoughnessMap:q,specularMap:K,specularColorMap:mt,specularIntensityMap:Bt,transmission:Yt,transmissionMap:C,thicknessMap:J,gradientMap:st,opaque:m.transparent===!1&&m.blending===Qs&&m.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:Tt,combine:m.combine,mapUv:Ht&&_(m.map.channel),aoMapUv:pt&&_(m.aoMap.channel),lightMapUv:Et&&_(m.lightMap.channel),bumpMapUv:Ct&&_(m.bumpMap.channel),normalMapUv:zt&&_(m.normalMap.channel),displacementMapUv:Ut&&_(m.displacementMap.channel),emissiveMapUv:se&&_(m.emissiveMap.channel),metalnessMapUv:Qt&&_(m.metalnessMap.channel),roughnessMapUv:ne&&_(m.roughnessMap.channel),anisotropyMapUv:we&&_(m.anisotropyMap.channel),clearcoatMapUv:T&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:et&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:q&&_(m.sheenRoughnessMap.channel),specularMapUv:K&&_(m.specularMap.channel),specularColorMapUv:mt&&_(m.specularColorMap.channel),specularIntensityMapUv:Bt&&_(m.specularIntensityMap.channel),transmissionMapUv:C&&_(m.transmissionMap.channel),thicknessMapUv:J&&_(m.thicknessMap.channel),alphaMapUv:lt&&_(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(zt||P),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Ht||lt),fog:!!O,useFog:m.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&zt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter((St)=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:gt,decodeVideoTexture:Ht&&m.map.isVideoTexture===!0&&fe.getTransfer(m.map.colorSpace)===Me,decodeVideoTextureEmissive:se&&m.emissiveMap.isVideoTexture===!0&&fe.getTransfer(m.emissiveMap.colorSpace)===Me,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===hn,flipSided:m.side===We,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:It&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&m.extensions.multiDraw===!0||ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function y(m){let M=[];if(m.shaderID)M.push(m.shaderID);else M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let R in m.defines)M.push(R),M.push(m.defines[R]);if(m.isRawShaderMaterial===!1)f(M,m),p(M,m);return M.push(m.customProgramCacheKey),M.join()}function f(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function p(m,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);m.push(a.mask)}function w(m){let M=u[m.type],R;if(M){let N=Bn[M];R=mu.clone(N.uniforms)}else R=m.uniforms;return R}function b(m,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new u_(t,M,m,s),c.push(R),h.set(M,R);return R}function S(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:w,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:A}}function m_(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function g_(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function zu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Gu(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let _=0;if(u.isInstancedMesh)_+=2;if(u.isSkinnedMesh)_+=1;return _}function o(u,_,g,y,f,p){let w=t[e];if(w===void 0)w={id:u.id,object:u,geometry:_,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:f,group:p},t[e]=w;else w.id=u.id,w.object=u,w.geometry=_,w.material=g,w.materialVariant=a(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=f,w.group=p;return e++,w}function l(u,_,g,y,f,p,w){if(w.reversedDepth===!0)f=-f;let b=o(u,_,g,y,f,p);if(g.transmission>0)i.push(b);else if(g.transparent===!0)s.push(b);else n.push(b)}function c(u,_,g,y,f,p){let w=o(u,_,g,y,f,p);if(g.transmission>0)i.unshift(w);else if(g.transparent===!0)s.unshift(w);else n.unshift(w)}function h(u,_){if(n.length>1)n.sort(u||g_);if(i.length>1)i.sort(_||zu);if(s.length>1)s.sort(_||zu)}function d(){for(let u=e,_=t.length;u<_;u++){let g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function __(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Gu,t.set(i,[a]);else if(s>=r.length)a=new Gu,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function x_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new Jt};break;case"SpotLight":n={position:new D,direction:new D,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":n={color:new Jt,position:new D,halfWidth:new D,halfHeight:new D};break}return t[e.id]=n,n}}}function v_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var y_=0;function M_(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function S_(t){let e=new x_,n=v_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new xe,a=new xe;function o(c){let h=0,d=0,u=0,_=0,g=0,y=0,f=0,p=0,w=0,b=0,S=0,E=0,A=0,m=0,M=0,R=0;c.sort(M_);for(let I=0,z=c.length;I<z;I++){let O=c[I],{color:F,intensity:X,distance:Q}=O,H=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===Ii)H=O.shadow.map.texture;else H=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=F.r*X,d+=F.g*X,u+=F.b*X;else if(O.isSunLight){let nt=e.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,j=n.get(O);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=H;let Rt=Y.getViewportCount();for(let Mt=0;Mt<Rt;Mt++)i.sunShadowMatrix[y+Mt]=Y.getMatrix(Mt),i.sunShadowCascade[y+Mt]=Y._cascadeData[Mt];y+=Rt,g++}i.sun[_]=nt,_++}else if(O.isDirectionalLight){let nt=e.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,j=n.get(O);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.directionalShadow[f]=j,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=O.shadow.matrix,E++}i.directional[f]=nt,f++}else if(O.isSpotLight){let nt=e.get(O);nt.position.setFromMatrixPosition(O.matrixWorld),nt.color.copy(F).multiplyScalar(X),nt.distance=Q,nt.coneCos=Math.cos(O.angle),nt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),nt.decay=O.decay,i.spot[w]=nt;let Y=O.shadow;if(O.map){if(i.spotLightMap[M]=O.map,M++,Y.updateMatrices(O),O.castShadow)R++}if(i.spotLightMatrix[w]=Y.matrix,O.castShadow){let j=n.get(O);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.spotShadow[w]=j,i.spotShadowMap[w]=H,m++}w++}else if(O.isRectAreaLight){let nt=e.get(O);nt.color.copy(F).multiplyScalar(X),nt.halfWidth.set(O.width*0.5,0,0),nt.halfHeight.set(0,O.height*0.5,0),i.rectArea[b]=nt,b++}else if(O.isPointLight){let nt=e.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),nt.distance=O.distance,nt.decay=O.decay,O.castShadow){let Y=O.shadow,j=n.get(O);j.shadowIntensity=Y.intensity,j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=O.shadow.matrix,A++}i.point[p]=nt,p++}else if(O.isHemisphereLight){let nt=e.get(O);nt.skyColor.copy(O.color).multiplyScalar(X),nt.groundColor.copy(O.groundColor).multiplyScalar(X),i.hemi[S]=nt,S++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2;else i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==_||N.directionalLength!==f||N.pointLength!==p||N.spotLength!==w||N.rectAreaLength!==b||N.hemiLength!==S||N.numSunShadows!==g||N.numDirectionalShadows!==E||N.numPointShadows!==A||N.numSpotShadows!==m||N.numSpotMaps!==M)i.sun.length=_,i.directional.length=f,i.spot.length=w,i.rectArea.length=b,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,N.sunLength=_,N.directionalLength=f,N.pointLength=p,N.spotLength=w,N.rectAreaLength=b,N.hemiLength=S,N.numSunShadows=g,N.numDirectionalShadows=E,N.numPointShadows=A,N.numSpotShadows=m,N.numSpotMaps=M,i.version=y_++}function l(c,h){let d=0,u=0,_=0,g=0,y=0,f=0,p=h.matrixWorldInverse;for(let w=0,b=c.length;w<b;w++){let S=c[w];if(S.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(S.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(S.width*0.5,0,0),E.halfHeight.set(0,S.height*0.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let E=i.point[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(p),_++}else if(S.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function ku(t){let e=new S_(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function b_(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new ku(t),e.set(s,[o]);else if(r>=a.length)o=new ku(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`,A_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],E_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Hu=new xe,fr=new D,cc=new D;function R_(t,e,n){let i=new bi,s=new ot,r=new ot,a=new ve,o=new xs,l=new Yl,c={},h=n.maxTextureSize,d={[ls]:We,[We]:ls,[hn]:hn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:T_,fragmentShader:w_}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ye(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Re(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wi;let p=this.type;this.render=function(A,m,M){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(A.length===0)return;if(this.type===fh)Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wi;let R=t.getRenderTarget(),N=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),z=t.state;if(z.setBlending(Ai),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=p!==this.type;if(O)m.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((X)=>X.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,X=A.length;F<X;F++){let Q=A[F],H=Q.shadow;if(H===void 0){Zt("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y}let Y=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||O===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===os){if(Q.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:Ii,type:Un,minFilter:un,magFilter:un,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new di(s.x,s.y,dn),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Ci,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}else{if(Q.isPointLight)H.map=new Wa(s.x),H.map.depthTexture=new wa(s.x,ui);else H.map=new fn(s.x,s.y),H.map.depthTexture=new di(s.x,s.y,ui);if(H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Ci,this.type===wi)H.map.depthTexture.compareFunction=Y?Cl:Rl,H.map.depthTexture.minFilter=un,H.map.depthTexture.magFilter=un;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=tn,H.map.depthTexture.magFilter=tn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(Q.isPointLight!==!0)H.updateMatrices(Q,M);let Rt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Mt=0;Mt<j;Mt++){let tt=H.getCamera(Mt);if(Q.isPointLight){let{camera:at,matrix:Lt}=H,Ot=Q.distance||at.far;if(Ot!==at.far)at.far=Ot,at.updateProjectionMatrix();fr.setFromMatrixPosition(Q.matrixWorld),at.position.copy(fr),cc.copy(at.position),cc.add(A_[Mt]),at.up.copy(E_[Mt]),at.lookAt(cc),at.updateMatrixWorld(),Lt.makeTranslation(-fr.x,-fr.y,-fr.z),Hu.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hu,at.coordinateSystem,at.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(H.map),t.clear();let at=H.getViewport(Mt);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),z.viewport(a)}i=H.getFrustum(Mt),S(m,M,tt,Q,Rt,this.type)}if(H.isPointLightShadow!==!0&&this.type===os)w(H,M);H.needsUpdate=!1}p=this.type,f.needsUpdate=!1,t.setRenderTarget(R,N,I)};function w(A,m){let M=e.update(y);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new fn(s.x,s.y,{format:Ii,type:Un});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(m,null,M,u,y,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(m,null,M,_,y,null)}function b(A,m,M,R){let N=null,I=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)N=I;else if(N=M.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=N.uuid,O=m.uuid,F=c[z];if(F===void 0)F={},c[z]=F;let X=F[O];if(X===void 0)X=N.clone(),F[O]=X,m.addEventListener("dispose",E);N=X}if(N.visible=m.visible,N.wireframe=m.wireframe,R===os)N.side=m.shadowSide!==null?m.shadowSide:m.side;else N.side=m.shadowSide!==null?m.shadowSide:d[m.side];if(N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let z=t.properties.get(N);z.light=M}return N}function S(A,m,M,R,N,I){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&I===os)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let F=e.update(A),X=A.material;if(Array.isArray(X)){let Q=F.groups;for(let H=0,nt=Q.length;H<nt;H++){let Y=Q[H],j=X[Y.materialIndex];if(j&&j.visible){let Rt=b(A,j,R,I);A.onBeforeShadow(t,A,m,M,F,Rt,Y),t.renderBufferDirect(M,null,F,Rt,A,Y),A.onAfterShadow(t,A,m,M,F,Rt,Y)}}}else if(X.visible){let Q=b(A,X,R,I);A.onBeforeShadow(t,A,m,M,F,Q,null),t.renderBufferDirect(M,null,F,Q,A,null),A.onAfterShadow(t,A,m,M,F,Q,null)}}}let O=A.children;for(let F=0,X=O.length;F<X;F++)S(O[F],m,M,R,N,I)}function E(A){A.target.removeEventListener("dispose",E);for(let M in c){let R=c[M],N=A.target.uuid;if(N in R)R[N].dispose(),delete R[N]}}}function C_(t,e){function n(){let C=!1,J=new ve,st=null,lt=new ve(0,0,0,0);return{setMask:function(yt){if(st!==yt&&!C)t.colorMask(yt,yt,yt,yt),st=yt},setLocked:function(yt){C=yt},setClear:function(yt,Tt,It,gt,jt){if(jt===!0)yt*=gt,Tt*=gt,It*=gt;if(J.set(yt,Tt,It,gt),lt.equals(J)===!1)t.clearColor(yt,Tt,It,gt),lt.copy(J)},reset:function(){C=!1,st=null,lt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,st=null,lt=null,yt=null;return{setReversed:function(Tt){if(J!==Tt){let It=e.get("EXT_clip_control");if(Tt)It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT);else It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);J=Tt;let gt=yt;yt=null,this.setClear(gt)}},getReversed:function(){return J},setTest:function(Tt){if(Tt)wt(t.DEPTH_TEST);else de(t.DEPTH_TEST)},setMask:function(Tt){if(st!==Tt&&!C)t.depthMask(Tt),st=Tt},setFunc:function(Tt){if(J)Tt=lu[Tt];if(lt!==Tt){switch(Tt){case Dh:t.depthFunc(t.NEVER);break;case la:t.depthFunc(t.ALWAYS);break;case Uh:t.depthFunc(t.LESS);break;case Uo:t.depthFunc(t.LEQUAL);break;case Fh:t.depthFunc(t.EQUAL);break;case Oh:t.depthFunc(t.GEQUAL);break;case Bh:t.depthFunc(t.GREATER);break;case zh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}lt=Tt}},setLocked:function(Tt){C=Tt},setClear:function(Tt){if(yt!==Tt){if(yt=Tt,J)Tt=1-Tt;t.clearDepth(Tt)}},reset:function(){C=!1,st=null,lt=null,yt=null,J=!1}}}function s(){let C=!1,J=null,st=null,lt=null,yt=null,Tt=null,It=null,gt=null,jt=null;return{setTest:function(Dt){if(!C)if(Dt)wt(t.STENCIL_TEST);else de(t.STENCIL_TEST)},setMask:function(Dt){if(J!==Dt&&!C)t.stencilMask(Dt),J=Dt},setFunc:function(Dt,St,ie){if(st!==Dt||lt!==St||yt!==ie)t.stencilFunc(Dt,St,ie),st=Dt,lt=St,yt=ie},setOp:function(Dt,St,ie){if(Tt!==Dt||It!==St||gt!==ie)t.stencilOp(Dt,St,ie),Tt=Dt,It=St,gt=ie},setLocked:function(Dt){C=Dt},setClear:function(Dt){if(jt!==Dt)t.clearStencil(Dt),jt=Dt},reset:function(){C=!1,J=null,st=null,lt=null,yt=null,Tt=null,It=null,gt=null,jt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},_=new WeakMap,g=[],y=null,f=!1,p=null,w=null,b=null,S=null,E=null,A=null,m=null,M=new Jt(0,0,0),R=0,N=!1,I=null,z=null,O=null,F=null,X=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,Y=t.getParameter(t.VERSION);if(Y.indexOf("WebGL")!==-1)nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=nt>=1;else if(Y.indexOf("OpenGL ES")!==-1)nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=nt>=2;let j=null,Rt={},Mt=t.getParameter(t.SCISSOR_BOX),tt=t.getParameter(t.VIEWPORT),at=new ve().fromArray(Mt),Lt=new ve().fromArray(tt);function Ot(C,J,st,lt){let yt=new Uint8Array(4),Tt=t.createTexture();t.bindTexture(C,Tt),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let It=0;It<st;It++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,lt,0,t.RGBA,t.UNSIGNED_BYTE,yt);else t.texImage2D(J+It,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,yt);return Tt}let Ft={};Ft[t.TEXTURE_2D]=Ot(t.TEXTURE_2D,t.TEXTURE_2D,1),Ft[t.TEXTURE_CUBE_MAP]=Ot(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[t.TEXTURE_2D_ARRAY]=Ot(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ft[t.TEXTURE_3D]=Ot(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(t.DEPTH_TEST),a.setFunc(Uo),zt(!1),Ut(Po),wt(t.CULL_FACE),Et(Ai);function wt(C){if(h[C]!==!0)t.enable(C),h[C]=!0}function de(C){if(h[C]!==!1)t.disable(C),h[C]=!1}function ee(C,J){if(C===t.FRAMEBUFFER){if(u[t.DRAW_FRAMEBUFFER]===J&&u[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),u[t.DRAW_FRAMEBUFFER]=J,u[t.READ_FRAMEBUFFER]=J,!0}if(u[C]===J)return!1;return t.bindFramebuffer(C,J),u[C]=J,!0}function Ht(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return u[C]||null}function re(C,J){let st=g,lt=!1;if(C){if(st=_.get(J),st===void 0)st=[],_.set(J,st);let yt=C.textures;if(st.length!==yt.length||st[0]!==t.COLOR_ATTACHMENT0){for(let Tt=0,It=yt.length;Tt<It;Tt++)st[Tt]=t.COLOR_ATTACHMENT0+Tt;st.length=yt.length,lt=!0}}else if(st[0]!==t.BACK)st[0]=t.BACK,lt=!0;if(lt)t.drawBuffers(st)}function rt(C){if(y!==C)return t.useProgram(C),y=C,!0;return!1}let ct={[cs]:t.FUNC_ADD,[mh]:t.FUNC_SUBTRACT,[gh]:t.FUNC_REVERSE_SUBTRACT};ct[_h]=t.MIN,ct[xh]=t.MAX;let pt={[vh]:t.ZERO,[yh]:t.ONE,[Mh]:t.SRC_COLOR,[bh]:t.SRC_ALPHA,[Ch]:t.SRC_ALPHA_SATURATE,[Eh]:t.DST_COLOR,[wh]:t.DST_ALPHA,[Sh]:t.ONE_MINUS_SRC_COLOR,[Th]:t.ONE_MINUS_SRC_ALPHA,[Rh]:t.ONE_MINUS_DST_COLOR,[Ah]:t.ONE_MINUS_DST_ALPHA,[Ih]:t.CONSTANT_COLOR,[Ph]:t.ONE_MINUS_CONSTANT_COLOR,[Lh]:t.CONSTANT_ALPHA,[Nh]:t.ONE_MINUS_CONSTANT_ALPHA};function Et(C,J,st,lt,yt,Tt,It,gt,jt,Dt){if(C===Ai){if(f===!0)de(t.BLEND),f=!1;return}if(f===!1)wt(t.BLEND),f=!0;if(C!==ph){if(C!==p||Dt!==N){if(w!==cs||E!==cs)t.blendEquation(t.FUNC_ADD),w=cs,E=cs;if(Dt)switch(C){case Qs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lo:t.blendFunc(t.ONE,t.ONE);break;case No:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Do:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:qt("WebGLState: Invalid blending: ",C);break}else switch(C){case Qs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case No:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Do:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",C);break}b=null,S=null,A=null,m=null,M.set(0,0,0),R=0,p=C,N=Dt}return}if(yt=yt||J,Tt=Tt||st,It=It||lt,J!==w||yt!==E)t.blendEquationSeparate(ct[J],ct[yt]),w=J,E=yt;if(st!==b||lt!==S||Tt!==A||It!==m)t.blendFuncSeparate(pt[st],pt[lt],pt[Tt],pt[It]),b=st,S=lt,A=Tt,m=It;if(gt.equals(M)===!1||jt!==R)t.blendColor(gt.r,gt.g,gt.b,jt),M.copy(gt),R=jt;p=C,N=!1}function Ct(C,J){C.side===hn?de(t.CULL_FACE):wt(t.CULL_FACE);let st=C.side===We;if(J)st=!st;zt(st),C.blending===Qs&&C.transparent===!1?Et(Ai):Et(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;if(o.setTest(lt),lt)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);Qt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?wt(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function zt(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Ut(C){if(C!==uh){if(wt(t.CULL_FACE),C!==z)if(C===Po)t.cullFace(t.BACK);else if(C===dh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else de(t.CULL_FACE);z=C}function se(C){if(C!==O){if(H)t.lineWidth(C);O=C}}function Qt(C,J,st){if(C){if(wt(t.POLYGON_OFFSET_FILL),F!==J||X!==st){if(F=J,X=st,a.getReversed())J=-J,st=-st;t.polygonOffset(J,st)}}else de(t.POLYGON_OFFSET_FILL)}function ne(C){if(C)wt(t.SCISSOR_TEST);else de(t.SCISSOR_TEST)}function P(C){if(C===void 0)C=t.TEXTURE0+Q-1;if(j!==C)t.activeTexture(C),j=C}function Se(C,J,st){if(st===void 0)if(j===null)st=t.TEXTURE0+Q-1;else st=j;let lt=Rt[st];if(lt===void 0)lt={type:void 0,texture:void 0},Rt[st]=lt;if(lt.type!==C||lt.texture!==J){if(j!==st)t.activeTexture(st),j=st;t.bindTexture(C,J||Ft[C]),lt.type=C,lt.texture=J}}function $t(){let C=Rt[j];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function be(){try{t.compressedTexImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function pe(){try{t.texSubImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function Wt(){try{t.texSubImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function Yt(){try{t.compressedTexSubImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function we(){try{t.compressedTexSubImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function T(){try{t.texStorage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function v(){try{t.texStorage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function G(){try{t.texImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function it(){try{t.texImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function et(C){if(d[C]!==void 0)return d[C];else return t.getParameter(C)}function ut(C,J){if(d[C]!==J)t.pixelStorei(C,J),d[C]=J}function xt(C){if(at.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),at.copy(C)}function q(C){if(Lt.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),Lt.copy(C)}function K(C,J){let st=c.get(J);if(st===void 0)st=new WeakMap,c.set(J,st);let lt=st.get(C);if(lt===void 0)lt=t.getUniformBlockIndex(J,C.name),t.uniformBlockBinding(J,lt,lt),st.set(C,lt)}function mt(C,J,st){let yt=c.get(J).get(C);if(l[yt]!==st)t.bindBufferBase(t.UNIFORM_BUFFER,yt,st),l[yt]=st}function Bt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},j=null,Rt={},u={},l={},_=new WeakMap,g=[],y=null,f=!1,p=null,w=null,b=null,S=null,E=null,A=null,m=null,M=new Jt(0,0,0),R=0,N=!1,I=null,z=null,O=null,F=null,X=null,at.set(0,0,t.canvas.width,t.canvas.height),Lt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:de,bindFramebuffer:ee,getBoundFramebuffer:Ht,drawBuffers:re,useProgram:rt,setBlending:Et,setMaterial:Ct,setFlipSided:zt,setCullFace:Ut,setLineWidth:se,setPolygonOffset:Qt,setScissorTest:ne,activeTexture:P,bindTexture:Se,unbindTexture:$t,compressedTexImage2D:be,compressedTexImage3D:_t,texImage2D:G,texImage3D:it,pixelStorei:ut,getParameter:et,updateUBOMapping:K,uniformBlockBinding:mt,texStorage2D:T,texStorage3D:v,texSubImage2D:pe,texSubImage3D:Wt,compressedTexSubImage2D:Yt,compressedTexSubImage3D:we,scissor:xt,viewport:q,reset:Bt}}function I_(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d=new Set,u,_=new WeakMap,g=new Set,y=new FinalizationRegistry((T)=>g.delete(T)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function p(T,v){return f?new OffscreenCanvas(T,v):Zs("canvas")}function w(T,v,G){let it=1,et=we(T);if(et.width>G||et.height>G)it=G/Math.max(et.width,et.height);if(it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ut=Math.floor(it*et.width),xt=Math.floor(it*et.height);if(u===void 0)u=p(ut,xt);let q=v?p(ut,xt):u;return q.width=ut,q.height=xt,q.getContext("2d").drawImage(T,0,0,ut,xt),Zt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ut+"x"+xt+")."),q}else{if("data"in T)Zt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+").");return T}return T}function b(T){if(T.type===dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function S(T){t.generateMipmap(T)}function E(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(T,v,G,it,et,ut=!1){if(T!==null){if(t[T]!==void 0)return t[T];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xt;if(it){if(xt=e.get("EXT_texture_norm16"),!xt)Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=v;if(v===t.RED){if(G===t.FLOAT)q=t.R32F;if(G===t.HALF_FLOAT)q=t.R16F;if(G===t.UNSIGNED_BYTE)q=t.R8;if(G===t.UNSIGNED_SHORT&&xt)q=xt.R16_EXT;if(G===t.SHORT&&xt)q=xt.R16_SNORM_EXT}if(v===t.RED_INTEGER){if(G===t.UNSIGNED_BYTE)q=t.R8UI;if(G===t.UNSIGNED_SHORT)q=t.R16UI;if(G===t.UNSIGNED_INT)q=t.R32UI;if(G===t.BYTE)q=t.R8I;if(G===t.SHORT)q=t.R16I;if(G===t.INT)q=t.R32I}if(v===t.RG){if(G===t.FLOAT)q=t.RG32F;if(G===t.HALF_FLOAT)q=t.RG16F;if(G===t.UNSIGNED_BYTE)q=t.RG8;if(G===t.UNSIGNED_SHORT&&xt)q=xt.RG16_EXT;if(G===t.SHORT&&xt)q=xt.RG16_SNORM_EXT}if(v===t.RG_INTEGER){if(G===t.UNSIGNED_BYTE)q=t.RG8UI;if(G===t.UNSIGNED_SHORT)q=t.RG16UI;if(G===t.UNSIGNED_INT)q=t.RG32UI;if(G===t.BYTE)q=t.RG8I;if(G===t.SHORT)q=t.RG16I;if(G===t.INT)q=t.RG32I}if(v===t.RGB_INTEGER){if(G===t.UNSIGNED_BYTE)q=t.RGB8UI;if(G===t.UNSIGNED_SHORT)q=t.RGB16UI;if(G===t.UNSIGNED_INT)q=t.RGB32UI;if(G===t.BYTE)q=t.RGB8I;if(G===t.SHORT)q=t.RGB16I;if(G===t.INT)q=t.RGB32I}if(v===t.RGBA_INTEGER){if(G===t.UNSIGNED_BYTE)q=t.RGBA8UI;if(G===t.UNSIGNED_SHORT)q=t.RGBA16UI;if(G===t.UNSIGNED_INT)q=t.RGBA32UI;if(G===t.BYTE)q=t.RGBA8I;if(G===t.SHORT)q=t.RGBA16I;if(G===t.INT)q=t.RGBA32I}if(v===t.RGB){if(G===t.UNSIGNED_SHORT&&xt)q=xt.RGB16_EXT;if(G===t.SHORT&&xt)q=xt.RGB16_SNORM_EXT;if(G===t.UNSIGNED_INT_5_9_9_9_REV)q=t.RGB9_E5;if(G===t.UNSIGNED_INT_10F_11F_11F_REV)q=t.R11F_G11F_B10F}if(v===t.RGBA){let K=ut?El:fe.getTransfer(et);if(G===t.FLOAT)q=t.RGBA32F;if(G===t.HALF_FLOAT)q=t.RGBA16F;if(G===t.UNSIGNED_BYTE)q=K===Me?t.SRGB8_ALPHA8:t.RGBA8;if(G===t.UNSIGNED_SHORT&&xt)q=xt.RGBA16_EXT;if(G===t.SHORT&&xt)q=xt.RGBA16_SNORM_EXT;if(G===t.UNSIGNED_SHORT_4_4_4_4)q=t.RGBA4;if(G===t.UNSIGNED_SHORT_5_5_5_1)q=t.RGB5_A1}if(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)e.get("EXT_color_buffer_float");return q}function m(T,v){let G;if(T){if(v===null||v===ui||v===Ri)G=t.DEPTH24_STENCIL8;else if(v===dn)G=t.DEPTH32F_STENCIL8;else if(v===nr)G=t.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===ui||v===Ri)G=t.DEPTH_COMPONENT24;else if(v===dn)G=t.DEPTH_COMPONENT32F;else if(v===nr)G=t.DEPTH_COMPONENT16;return G}function M(T,v){if(b(T)===!0||T.isFramebufferTexture&&T.minFilter!==tn&&T.minFilter!==un)return Math.log2(Math.max(v.width,v.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return v.mipmaps.length;else return 1}function R(T){let v=new WeakRef(T);i.get(T).__ref=v,g.add(v),y.register(T,v,v)}function N(T){let v=i.get(T).__ref;if(v===void 0)return;g.delete(v),y.unregister(v)}function I(T){O(T.target)}function z(T){F(T.target)}function O(T){if(T.removeEventListener("dispose",I),N(T),Q(T),T.isVideoTexture)h.delete(T);if(T.isHTMLTexture)d.delete(T)}function F(T){T.removeEventListener("dispose",z),N(T),nt(T)}function X(){for(let T of g){let v=T.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)F(v);else O(v)}g.clear(),d.clear()}function Q(T){let v=i.get(T);if(v.__webglInit===void 0)return;let G=T.source,it=_.get(G);if(it){let et=it[v.__cacheKey];if(et.usedTimes--,et.usedTimes===0)H(T);if(Object.keys(it).length===0)_.delete(G)}i.remove(T)}function H(T){let v=i.get(T);t.deleteTexture(v.__webglTexture);let G=T.source,it=_.get(G);delete it[v.__cacheKey],a.memory.textures--}function nt(T){let v=i.get(T);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let G=T.depthTexture;if(G&&G.renderTarget===T)O(G);if(T.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let ut=0;ut<v.__webglFramebuffer[et].length;ut++)t.deleteFramebuffer(v.__webglFramebuffer[et][ut]);else t.deleteFramebuffer(v.__webglFramebuffer[et]);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)t.deleteFramebuffer(v.__webglFramebuffer[et]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)t.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)t.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let et=0;et<v.__webglColorRenderbuffer.length;et++)if(v.__webglColorRenderbuffer[et])t.deleteRenderbuffer(v.__webglColorRenderbuffer[et])}if(v.__webglDepthRenderbuffer)t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let it=T.textures;for(let et=0,ut=it.length;et<ut;et++){let xt=i.get(it[et]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),a.memory.textures--;i.remove(it[et])}i.remove(T)}let Y=0;function j(){Y=0}function Rt(){return Y}function Mt(T){Y=T}function tt(){let T=Y;if(T>=s.maxTextures)Zt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,T}function at(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Lt(T,v){let G=i.get(T);if(T.isVideoTexture)Wt(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&G.__version!==T.version){let it=T.image;if(it===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(G,T,v);return}}else if(T.isExternalTexture)G.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+v)}function Ot(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Et(G,T,v);return}else if(T.isExternalTexture)G.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+v)}function Ft(T,v){let G=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){Et(G,T,v);return}n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+v)}function wt(T,v){let G=i.get(T);if(T.version>0&&G.__version!==T.version){Ct(G,T,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+v)}let de={[Wh]:t.REPEAT,[ca]:t.CLAMP_TO_EDGE,[Vh]:t.MIRRORED_REPEAT},ee={[tn]:t.NEAREST,[ha]:t.NEAREST_MIPMAP_NEAREST,[Ho]:t.NEAREST_MIPMAP_LINEAR,[un]:t.LINEAR,[Xh]:t.LINEAR_MIPMAP_NEAREST,[hs]:t.LINEAR_MIPMAP_LINEAR},Ht={[tu]:t.NEVER,[Il]:t.ALWAYS,[eu]:t.LESS,[Rl]:t.LEQUAL,[nu]:t.EQUAL,[Cl]:t.GEQUAL,[iu]:t.GREATER,[su]:t.NOTEQUAL};function re(T,v){let{magFilter:G,minFilter:it}=v;if(v.type===dn&&v.format!==Ci&&v.format!==$n&&e.has("OES_texture_float_linear")===!1){if(G!==tn||it!==tn&&it!==ha)cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");G=tn,it=it!==tn&&it!==un&&v.mipmaps.length>0?ha:tn}if(t.texParameteri(T,t.TEXTURE_WRAP_S,de[v.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,de[v.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,de[v.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,ee[G]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,ee[it]),v.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===tn)return;if(v.minFilter!==Ho&&v.minFilter!==hs)return;if(v.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let et=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function rt(T,v){let G=!1;if(T.__webglInit===void 0)T.__webglInit=!0,v.addEventListener("dispose",I),R(v);let it=v.source,et=_.get(it);if(et===void 0)et={},_.set(it,et);let ut=at(v);if(ut!==T.__cacheKey){if(et[ut]===void 0)et[ut]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0;et[ut].usedTimes++;let xt=et[T.__cacheKey];if(xt!==void 0){if(et[T.__cacheKey].usedTimes--,xt.usedTimes===0)H(v)}T.__cacheKey=ut,T.__webglTexture=et[ut].texture}return G}function ct(T,v,G){return Math.floor(Math.floor(T/G)/v)}function pt(T,v,G,it){let ut=T.updateRanges;if(ut.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,G,it,v.data);else{ut.sort((Bt,C)=>Bt.start-C.start);let xt=0;for(let Bt=1;Bt<ut.length;Bt++){let C=ut[xt],J=ut[Bt],st=C.start+C.count,lt=ct(J.start,v.width,4),yt=ct(C.start,v.width,4);if(J.start<=st+1&&lt===yt&&ct(J.start+J.count-1,v.width,4)===lt)C.count=Math.max(C.count,J.start+J.count-C.start);else++xt,ut[xt]=J}ut.length=xt+1;let q=n.getParameter(t.UNPACK_ROW_LENGTH),K=n.getParameter(t.UNPACK_SKIP_PIXELS),mt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let Bt=0,C=ut.length;Bt<C;Bt++){let J=ut[Bt],st=Math.floor(J.start/4),lt=Math.ceil(J.count/4),yt=st%v.width,Tt=Math.floor(st/v.width),It=lt,gt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Tt),n.texSubImage2D(t.TEXTURE_2D,0,yt,Tt,It,1,G,it,v.data)}T.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,K),n.pixelStorei(t.UNPACK_SKIP_ROWS,mt)}}function Et(T,v,G){let it=t.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)it=t.TEXTURE_2D_ARRAY;if(v.isData3DTexture)it=t.TEXTURE_3D;let et=rt(T,v),ut=v.source;n.bindTexture(it,T.__webglTexture,t.TEXTURE0+G);let xt=i.get(ut);if(ut.version!==xt.__version||et===!0){if(n.activeTexture(t.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let gt=fe.getPrimaries(fe.workingColorSpace),jt=v.colorSpace===Pi?null:fe.getPrimaries(v.colorSpace),Dt=v.colorSpace===Pi||gt===jt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let K=w(v.image,!1,s.maxTextureSize);K=Yt(v,K);let mt=r.convert(v.format,v.colorSpace),Bt=r.convert(v.type),C=A(v.internalFormat,mt,Bt,v.normalized,v.colorSpace,v.isVideoTexture);re(it,v);let J,st=v.mipmaps,lt=v.isVideoTexture!==!0,yt=xt.__version===void 0||et===!0,Tt=ut.dataReady,It=M(v,K);if(v.isDepthTexture){if(C=m(v.format===$n,v.type),yt)if(lt)n.texStorage2D(t.TEXTURE_2D,1,C,K.width,K.height);else n.texImage2D(t.TEXTURE_2D,0,C,K.width,K.height,0,mt,Bt,null)}else if(v.isDataTexture)if(st.length>0){if(lt&&yt)n.texStorage2D(t.TEXTURE_2D,It,C,st[0].width,st[0].height);for(let gt=0,jt=st.length;gt<jt;gt++)if(J=st[gt],lt){if(Tt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,mt,Bt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,mt,Bt,J.data);v.generateMipmaps=!1}else if(lt){if(yt)n.texStorage2D(t.TEXTURE_2D,It,C,K.width,K.height);if(Tt)pt(v,K,mt,Bt)}else n.texImage2D(t.TEXTURE_2D,0,C,K.width,K.height,0,mt,Bt,K.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(lt&&yt)n.texStorage3D(t.TEXTURE_2D_ARRAY,It,C,st[0].width,st[0].height,K.depth);for(let gt=0,jt=st.length;gt<jt;gt++)if(J=st[gt],v.format!==Jn)if(mt!==null)if(lt){if(Tt)if(v.layerUpdates.size>0){let Dt=oc(J.width,J.height,v.format,v.type);for(let St of v.layerUpdates){let ie=J.data.subarray(St*Dt/J.data.BYTES_PER_ELEMENT,(St+1)*Dt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,St,J.width,J.height,1,mt,ie)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,K.depth,mt,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,gt,C,J.width,J.height,K.depth,0,J.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Tt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,gt,0,0,0,J.width,J.height,K.depth,mt,Bt,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,gt,C,J.width,J.height,K.depth,0,mt,Bt,J.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(lt&&yt)n.texStorage2D(t.TEXTURE_2D,It,C,st[0].width,st[0].height);for(let gt=0,jt=st.length;gt<jt;gt++)if(J=st[gt],v.format!==Jn)if(mt!==null)if(lt){if(Tt)n.compressedTexSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,mt,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,J.data);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(Tt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,J.width,J.height,mt,Bt,J.data)}else n.texImage2D(t.TEXTURE_2D,gt,C,J.width,J.height,0,mt,Bt,J.data)}else if(v.isDataArrayTexture)if(lt){if(yt)n.texStorage3D(t.TEXTURE_2D_ARRAY,It,C,K.width,K.height,K.depth);if(Tt)if(v.layerUpdates.size>0){let gt=oc(K.width,K.height,v.format,v.type);for(let jt of v.layerUpdates){let Dt=K.data.subarray(jt*gt/K.data.BYTES_PER_ELEMENT,(jt+1)*gt/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,jt,K.width,K.height,1,mt,Bt,Dt)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,mt,Bt,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,mt,Bt,K.data);else if(v.isData3DTexture)if(lt){if(yt)n.texStorage3D(t.TEXTURE_3D,It,C,K.width,K.height,K.depth);if(Tt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,mt,Bt,K.data)}else n.texImage3D(t.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,mt,Bt,K.data);else if(v.isFramebufferTexture){if(yt)if(lt)n.texStorage2D(t.TEXTURE_2D,It,C,K.width,K.height);else{let gt=K.width,jt=K.height;for(let Dt=0;Dt<It;Dt++)n.texImage2D(t.TEXTURE_2D,Dt,C,gt,jt,0,mt,Bt,null),gt>>=1,jt>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let gt=t.canvas;if(gt.getAttribute("content")!=="drawable")gt.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==gt){gt.appendChild(K),d.add(v),gt.onpaint=(ie)=>{let Ae=ie.changedElements;for(let Ge of d)if(Ae.includes(Ge.image))Ge.needsUpdate=!0},gt.requestPaint();return}let jt;try{jt=gt.getElementImageDefaultSize(K)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;gt.requestPaint();return}let Dt=Math.ceil(jt.width),St=Math.ceil(jt.height);if(Dt===0||St===0)return;if(yt||T.__width!==Dt||T.__height!==St)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Dt,St,0,t.RGBA,t.UNSIGNED_BYTE,null),T.__width=Dt,T.__height=St;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,K,{width:Dt,height:St}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(st.length>0){if(lt&&yt){let gt=we(st[0]);n.texStorage2D(t.TEXTURE_2D,It,C,gt.width,gt.height)}for(let gt=0,jt=st.length;gt<jt;gt++)if(J=st[gt],lt){if(Tt)n.texSubImage2D(t.TEXTURE_2D,gt,0,0,mt,Bt,J)}else n.texImage2D(t.TEXTURE_2D,gt,C,mt,Bt,J);v.generateMipmaps=!1}else if(lt){if(yt){let gt=we(K);n.texStorage2D(t.TEXTURE_2D,It,C,gt.width,gt.height)}if(Tt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,mt,Bt,K)}else n.texImage2D(t.TEXTURE_2D,0,C,mt,Bt,K);if(b(v)&&v.mipmapsAutoUpdate===!0)S(it);if(xt.__version=ut.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function Ct(T,v,G){if(v.image.length!==6)return;let it=rt(T,v),et=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+G);let ut=i.get(et);if(et.version!==ut.__version||it===!0){n.activeTexture(t.TEXTURE0+G);let xt=fe.getPrimaries(fe.workingColorSpace),q=v.colorSpace===Pi?null:fe.getPrimaries(v.colorSpace),K=v.colorSpace===Pi||xt===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let mt=v.isCompressedTexture||v.image[0].isCompressedTexture,Bt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let St=0;St<6;St++){if(!mt&&!Bt)C[St]=w(v.image[St],!0,s.maxCubemapSize);else C[St]=Bt?v.image[St].image:v.image[St];C[St]=Yt(v,C[St])}let J=C[0],st=r.convert(v.format,v.colorSpace),lt=r.convert(v.type),yt=A(v.internalFormat,st,lt,v.normalized,v.colorSpace),Tt=v.isVideoTexture!==!0,It=ut.__version===void 0||it===!0,gt=et.dataReady,jt=M(v,J);re(t.TEXTURE_CUBE_MAP,v);let Dt;if(v.isDepthTexture){if(yt=m(v.format===$n,v.type),It)if(Tt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,yt,J.width,J.height);else for(let St=0;St<6;St++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,J.width,J.height,0,st,lt,null)}else if(mt){if(Tt&&It)n.texStorage2D(t.TEXTURE_CUBE_MAP,jt,yt,J.width,J.height);for(let St=0;St<6;St++){Dt=C[St].mipmaps;for(let ie=0;ie<Dt.length;ie++){let Ae=Dt[ie];if(v.format!==Jn)if(st!==null)if(Tt){if(gt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,Ae.width,Ae.height,st,Ae.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,yt,Ae.width,Ae.height,0,Ae.data);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Tt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,0,0,Ae.width,Ae.height,st,lt,Ae.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie,yt,Ae.width,Ae.height,0,st,lt,Ae.data)}}}else{if(Dt=v.mipmaps,Tt&&It){if(Dt.length>0)jt++;let St=we(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,jt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Bt){if(Tt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,C[St].width,C[St].height,st,lt,C[St].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,C[St].width,C[St].height,0,st,lt,C[St].data);for(let ie=0;ie<Dt.length;ie++){let Ge=Dt[ie].image[St].image;if(Tt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,Ge.width,Ge.height,st,lt,Ge.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,yt,Ge.width,Ge.height,0,st,lt,Ge.data)}}else{if(Tt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,st,lt,C[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,st,lt,C[St]);for(let ie=0;ie<Dt.length;ie++){let Ae=Dt[ie];if(Tt){if(gt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,0,0,st,lt,Ae.image[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ie+1,yt,st,lt,Ae.image[St])}}}if(b(v)&&v.mipmapsAutoUpdate===!0)S(t.TEXTURE_CUBE_MAP);if(ut.__version=et.version,v.onUpdate)v.onUpdate(v)}T.__version=v.version}function zt(T,v,G,it,et,ut){let xt=r.convert(G.format,G.colorSpace),q=r.convert(G.type),K=A(G.internalFormat,xt,q,G.normalized,G.colorSpace),mt=i.get(v),Bt=i.get(G);if(Bt.__renderTarget=v,!mt.__hasExternalTextures){let C=Math.max(1,v.width>>ut),J=Math.max(1,v.height>>ut);if(et===t.TEXTURE_3D||et===t.TEXTURE_2D_ARRAY)n.texImage3D(et,ut,K,C,J,v.depth,0,xt,q,null);else n.texImage2D(et,ut,K,C,J,0,xt,q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),pe(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,it,et,Bt.__webglTexture,0,_t(v));else if(et===t.TEXTURE_2D||et>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,it,et,Bt.__webglTexture,ut);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ut(T,v,G){if(t.bindRenderbuffer(t.RENDERBUFFER,T),v.depthBuffer){let it=v.depthTexture,et=it&&it.isDepthTexture?it.type:null,ut=m(v.stencilBuffer,et),xt=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(pe(v))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(v),ut,v.width,v.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(v),ut,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,ut,v.width,v.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,T)}else{let it=v.textures;for(let et=0;et<it.length;et++){let ut=it[et],xt=r.convert(ut.format,ut.colorSpace),q=r.convert(ut.type),K=A(ut.internalFormat,xt,q,ut.normalized,ut.colorSpace);if(pe(v))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(v),K,v.width,v.height);else if(G)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(v),K,v.width,v.height);else t.renderbufferStorage(t.RENDERBUFFER,K,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function se(T,v,G){let it=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(v.depthTexture);et.__renderTarget=v;let ut=it?v.depthTexture.image[0]:v.depthTexture.image;if(!et.__webglTexture||ut.width!==v.width||ut.height!==v.height)ut.width=v.width,ut.height=v.height,v.depthTexture.needsUpdate=!0;if(it)wt(v.depthTexture,0);else Lt(v.depthTexture,0);let xt=et.__webglTexture,q=_t(v),K=it?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,mt=v.depthTexture.format===$n?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ci)if(pe(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,K,xt,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,K,xt,0);else if(v.depthTexture.format===$n)if(pe(v))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,mt,K,xt,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,mt,K,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(T){let v=i.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(it){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",et)};it.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=it}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let it=0;it<6;it++)se(v.__webglFramebuffer[it],T,it);else if(T.texture.mipmaps.length>0)se(v.__webglFramebuffer[0],T,0);else se(v.__webglFramebuffer,T,0);else if(G){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=t.createRenderbuffer(),Ut(v.__webglDepthbuffer[it],T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer[it];t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ut)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),Ut(v.__webglDepthbuffer,T,!1);else{let et=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ut),t.framebufferRenderbuffer(t.FRAMEBUFFER,et,t.RENDERBUFFER,ut)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ne(T,v,G){let it=i.get(T);if(v!==void 0)zt(it.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(G!==void 0)Qt(T)}function P(T){let v=T.texture,G=i.get(T),it=i.get(v);T.addEventListener("dispose",z),R(T);let et=T.textures,ut=T.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(!xt){if(it.__webglTexture===void 0)it.__webglTexture=t.createTexture();it.__version=v.version,a.memory.textures++}if(ut){G.__webglFramebuffer=[];for(let q=0;q<6;q++)if(v.mipmaps.length>0){G.__webglFramebuffer[q]=[];for(let K=0;K<v.mipmaps.length;K++)G.__webglFramebuffer[q][K]=t.createFramebuffer()}else G.__webglFramebuffer[q]=t.createFramebuffer()}else{if(v.mipmaps.length>0){G.__webglFramebuffer=[];for(let q=0;q<v.mipmaps.length;q++)G.__webglFramebuffer[q]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(xt)for(let q=0,K=et.length;q<K;q++){let mt=i.get(et[q]);if(mt.__webglTexture===void 0)mt.__webglTexture=t.createTexture(),a.memory.textures++}if(T.samples>0&&pe(T)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){let K=et[q];G.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[q]);let mt=r.convert(K.format,K.colorSpace),Bt=r.convert(K.type),C=A(K.internalFormat,mt,Bt,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),J=_t(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,C,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,G.__webglColorRenderbuffer[q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)G.__webglDepthRenderbuffer=t.createRenderbuffer(),Ut(G.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ut){n.bindTexture(t.TEXTURE_CUBE_MAP,it.__webglTexture),re(t.TEXTURE_CUBE_MAP,v);for(let q=0;q<6;q++)if(v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)zt(G.__webglFramebuffer[q][K],T,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else zt(G.__webglFramebuffer[q],T,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(b(v))S(t.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let q=0,K=et.length;q<K;q++){let mt=et[q],Bt=i.get(mt),C=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)C=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Bt.__webglTexture),re(C,mt),zt(G.__webglFramebuffer,T,mt,t.COLOR_ATTACHMENT0+q,C,0),b(mt))S(C)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)q=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(q,it.__webglTexture),re(q,v),v.mipmaps.length>0)for(let K=0;K<v.mipmaps.length;K++)zt(G.__webglFramebuffer[K],T,v,t.COLOR_ATTACHMENT0,q,K);else zt(G.__webglFramebuffer,T,v,t.COLOR_ATTACHMENT0,q,0);if(b(v))S(q);else if(v.mipmaps.length>0)t.texParameteri(q,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)Qt(T)}function Se(T){let v=T.textures;for(let G=0,it=v.length;G<it;G++){let et=v[G];if(b(et)&&et.mipmapsAutoUpdate===!0){let ut=E(T),xt=i.get(et).__webglTexture;n.bindTexture(ut,xt),S(ut),n.unbindTexture()}}}let $t=[];function be(T){if(T.samples>0){if(pe(T)===!1){let{textures:v,width:G,height:it}=T,et=t.COLOR_BUFFER_BIT,ut=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(T),q=v.length>1;if(q)for(let mt=0;mt<v.length;mt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<v.length;mt++){if(T.resolveDepthBuffer){if(T.depthBuffer)et|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)et|=t.STENCIL_BUFFER_BIT}if(q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Bt=i.get(v[mt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Bt,0)}if(t.blitFramebuffer(0,0,G,it,0,0,G,it,et,t.NEAREST),l===!0){if($t.length=0,$t.push(t.COLOR_ATTACHMENT0+mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)$t.push(ut);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$t)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let mt=0;mt<v.length;mt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Bt=i.get(v[mt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+mt,t.TEXTURE_2D,Bt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function _t(T){return Math.min(s.maxSamples,T.samples)}function pe(T){let v=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Wt(T){let v=a.render.frame;if(h.get(T)!==v)h.set(T,v),T.update()}function Yt(T,v){let{colorSpace:G,format:it,type:et}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return v;if(G!==Al&&G!==Pi)if(fe.getTransfer(G)===Me){if(it!==Jn||et!==bn)Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else qt("WebGLTextures: Unsupported texture color space:",G);return v}function we(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=tt,this.resetTextureUnits=j,this.getTextureUnits=Rt,this.setTextureUnits=Mt,this.setTexture2D=Lt,this.setTexture2DArray=Ot,this.setTexture3D=Ft,this.setTextureCube=wt,this.rebindTextures=ne,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=pe,this.dispose=X}function P_(t,e){function n(i,s=Pi){let r,a=fe.getTransfer(s);if(i===bn)return t.UNSIGNED_BYTE;if(i===Vo)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return t.BYTE;if(i===Yh)return t.SHORT;if(i===nr)return t.UNSIGNED_SHORT;if(i===Wo)return t.INT;if(i===ui)return t.UNSIGNED_INT;if(i===dn)return t.FLOAT;if(i===Un)return t.HALF_FLOAT;if(i===$h)return t.ALPHA;if(i===Kh)return t.RGB;if(i===Jn)return t.RGBA;if(i===Ci)return t.DEPTH_COMPONENT;if(i===$n)return t.DEPTH_STENCIL;if(i===Qh)return t.RED;if(i===qo)return t.RED_INTEGER;if(i===Ii)return t.RG;if(i===Yo)return t.RG_INTEGER;if(i===Zo)return t.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===pa)if(a===Me)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===$o||i===Ko||i===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jo||i===tl||i===el||i===nl||i===il||i===ma||i===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jo||i===tl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ma)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===_l||i===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vl||i===yl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sl||i===bl||i===ga||i===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ri)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var L_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`;class rd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Aa(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:L_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new ni(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ad extends Kn{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,_=null,g=typeof XRWebGLBinding<"u",y=new rd,f={},p=e.getContextAttributes(),w=null,b=null,S=[],E=[],A=new ot,m=null,M=null,R=new qe;R.viewport=new ve;let N=new qe;N.viewport=new ve;let I=[R,N],z=new sc,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let at=S[tt];if(at===void 0)at=new rr,S[tt]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(tt){let at=S[tt];if(at===void 0)at=new rr,S[tt]=at;return at.getGripSpace()},this.getHand=function(tt){let at=S[tt];if(at===void 0)at=new rr,S[tt]=at;return at.getHandSpace()};function X(tt){let at=E.indexOf(tt.inputSource);if(at===-1)return;let Lt=S[at];if(Lt!==void 0)Lt.update(tt.inputSource,tt.frame,l||r),Lt.dispatchEvent({type:tt.type,data:tt.inputSource})}function Q(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",H);for(let tt=0;tt<S.length;tt++){let at=E[tt];if(at===null)continue;E[tt]=null,S[tt].disconnect(at)}O=null,F=null,y.reset();for(let tt in f)delete f[tt];if(t.setRenderTarget(w),u=null,d=null,h=null,i=null,b=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(A.width,A.height,!1),M!==null){let tt=M.camera;tt.fov=M.fov,tt.zoom=M.zoom,tt.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){if(s=tt,n.isPresenting===!0)Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){if(a=tt,n.isPresenting===!0)Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0)await e.makeXRCompatible();if(m=t.getPixelRatio(),t.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Lt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new fn(u.framebufferWidth,u.framebufferHeight,{format:Jn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt=null,Ot=null,Ft=null;if(p.depth)Ft=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=p.stencil?$n:Ci,Ot=p.stencil?Ri:ui;let wt={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(wt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new fn(d.textureWidth,d.textureHeight,{format:Jn,type:bn,depthTexture:new di(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(tt){for(let at=0;at<tt.removed.length;at++){let Lt=tt.removed[at],Ot=E.indexOf(Lt);if(Ot>=0)E[Ot]=null,S[Ot].disconnect(Lt)}for(let at=0;at<tt.added.length;at++){let Lt=tt.added[at],Ot=E.indexOf(Lt);if(Ot===-1){for(let wt=0;wt<S.length;wt++)if(wt>=E.length){E.push(Lt),Ot=wt;break}else if(E[wt]===null){E[wt]=Lt,Ot=wt;break}if(Ot===-1)break}let Ft=S[Ot];if(Ft)Ft.connect(Lt)}}function nt(tt,at){if(at===null)tt.matrixWorld.copy(tt.matrix);else tt.matrixWorld.multiplyMatrices(at.matrixWorld,tt.matrix);tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let{near:at,far:Lt}=tt;if(y.texture!==null){if(y.depthNear>0)at=y.depthNear;if(y.depthFar>0)Lt=y.depthFar}if(z.near=N.near=R.near=at,z.far=N.far=R.far=Lt,O!==z.near||F!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),O=z.near,F=z.far;z.layers.mask=tt.layers.mask|6,R.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Ot=tt.parent,Ft=z.cameras;nt(z,Ot);for(let wt=0;wt<Ft.length;wt++)nt(Ft[wt],Ot);if(z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&tt.isPerspectiveCamera)M={camera:tt,fov:tt.fov,zoom:tt.zoom};Y(tt,z,Ot)};function Y(tt,at,Lt){if(Lt===null)tt.matrix.copy(at.matrixWorld);else tt.matrix.copy(Lt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(at.matrixWorld);if(tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(at.projectionMatrix),tt.projectionMatrixInverse.copy(at.projectionMatrixInverse),tt.isPerspectiveCamera)tt.fov=aa*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(tt){if(o=tt,d!==null)d.fixedFoveation=tt;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=tt},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(z)},this.getCameraTexture=function(tt){return f[tt]};let j=null;function Rt(tt,at){if(c=at.getViewerPose(l||r),_=at,c!==null){let Lt=c.views;if(u!==null)t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b);let Ot=!1;if(Lt.length!==z.cameras.length)z.cameras.length=0,Ot=!0;for(let ee=0;ee<Lt.length;ee++){let Ht=Lt[ee],re=null;if(u!==null)re=u.getViewport(Ht);else{let ct=h.getViewSubImage(d,Ht);if(re=ct.viewport,ee===0)t.setRenderTargetTextures(b,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(b)}let rt=I[ee];if(rt===void 0)rt=new qe,rt.layers.enable(ee),rt.viewport=new ve,I[ee]=rt;if(rt.matrix.fromArray(Ht.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ht.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(re.x,re.y,re.width,re.height),ee===0)z.matrix.copy(rt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(Ot===!0)z.cameras.push(rt)}let Ft=i.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let ee=h.getDepthInformation(Lt[0]);if(ee&&ee.isValid&&ee.texture)y.init(ee,i.renderState)}if(Ft&&Ft.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let ee=0;ee<Lt.length;ee++){let Ht=Lt[ee].camera;if(Ht){let re=f[Ht];if(!re)re=new Aa,f[Ht]=re;let rt=h.getCameraImage(Ht);re.sourceTexture=rt}}}}for(let Lt=0;Lt<S.length;Lt++){let Ot=E[Lt],Ft=S[Lt];if(Ot!==null&&Ft!==void 0)Ft.update(Ot,at,l||r)}if(j)j(tt,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});_=null}let Mt=new Wu;Mt.setAnimationLoop(Rt),this.setAnimationLoop=function(tt){j=tt},this.dispose=function(){}}}var D_=new xe,od=new Kt;od.set(-1,0,0,0,1,0,0,0,1);function U_(t,e){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,Xl(t)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,w,b,S){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial){if(r(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial){if(r(f,p),h(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)_(f,p,S)}else if(p.isMeshMatcapMaterial)r(f,p),g(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),y(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,w,b);else if(p.isSpriteMaterial)c(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===We)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===We)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let w=e.get(p),{envMap:b,envMapRotation:S}=w;if(b){if(f.envMap.value=b,f.envMapRotation.value.setFromMatrix4(D_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(od);f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,w,b){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*w,f.scale.value=b*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function _(f,p,w){if(f.ior.value=p.ior,p.diffuseRoughness>0){if(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.retroreflectivity>0)f.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function g(f,p){if(p.matcap)f.matcap.value=p.matcap}function y(f,p){let w=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function F_(t,e,n,i){let s={},r={};function a(w,b){let S=b.program;i.uniformBlockBinding(w,S,s[w.id])}function o(w,b){let S=s[w.id];if(S===void 0)g(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",f);let E=b.program;i.updateUBOMapping(w,E);let A=e.render.frame;if(r[w.id]!==A)c(w),r[w.id]=A}function l(w){let b=t.createBuffer(),{__size:S,usage:E}=w;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,S,E),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(w){let b=s[w.id],{uniforms:S,__cache:E}=w;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let A=0,m=S.length;A<m;A++){let M=S[A];if(Array.isArray(M))for(let R=0,N=M.length;R<N;R++)h(M[R],A,R,E);else h(M,A,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(w,b,S,E){if(u(w,b,S,E)===!0){let{__offset:A,value:m}=w;if(Array.isArray(m)){let M=0;for(let R=0;R<m.length;R++){let N=m[R],I=y(N,!0);d(N,w.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,w.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,w.__data)}}function d(w,b,S){if(typeof w==="number"||typeof w==="boolean")b[S]=w;else if(w.isMatrix3)b[S]=w.elements[0],b[S+1]=w.elements[1],b[S+2]=w.elements[2],b[S+3]=0,b[S+4]=w.elements[3],b[S+5]=w.elements[4],b[S+6]=w.elements[5],b[S+7]=0,b[S+8]=w.elements[6],b[S+9]=w.elements[7],b[S+10]=w.elements[8],b[S+11]=0;else if(ArrayBuffer.isView(w))b.set(w.subarray(0,b.length-S),S);else w.toArray(b,S)}function u(w,b,S,E){let A=w.value,m=b+"_"+S;if(Array.isArray(A)){if(E[m]===void 0)E[m]=[];let M=E[m],R=!1;for(let N=0;N<A.length;N++)if(_(A[N],M,N)===!0)R=!0;return R}return _(A,E,m)}function _(w,b,S){if(b[S]===void 0){if(typeof w==="number"||typeof w==="boolean")b[S]=w;else if(ArrayBuffer.isView(w))b[S]=w.slice();else b[S]=w.clone();return!0}else{let E=b[S];if(typeof w==="number"||typeof w==="boolean"){if(E!==w)return b[S]=w,!0}else if(ArrayBuffer.isView(w))return!0;else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(w){let b=w.uniforms,S=0,E=16;for(let m=0,M=b.length;m<M;m++){let R=Array.isArray(b[m])?b[m]:[b[m]];for(let N=0,I=R.length;N<I;N++){let z=R[N],O=Array.isArray(z.value)?z.value:[z.value],F=Array.isArray(b[m])||Array.isArray(z.value),X=S;for(let H=0,nt=O.length;H<nt;H++){let Y=O[H],j=y(Y,F),Rt=S%E,Mt=Rt%j.boundary,tt=Rt+Mt;if(S+=Mt,tt!==0&&E-tt<j.storage)S+=E-tt;if(H===0)X=S;S+=j.storage}let Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((S-X)/Float32Array.BYTES_PER_ELEMENT),z.__offset=X}}let A=S%E;if(A>0)S+=E-A;return w.__size=S,w.__cache={},this}function y(w,b){let S={boundary:0,storage:0};if(typeof w==="number"||typeof w==="boolean")S.boundary=4,S.storage=4;else if(w.isVector2)S.boundary=8,S.storage=8;else if(w.isVector3||w.isColor)S.boundary=16,S.storage=12;else if(w.isVector4)S.boundary=16,S.storage=16;else if(w.isMatrix3)S.boundary=16,S.storage=48;else if(w.isMatrix4)S.boundary=16,S.storage=64;else if(w.isTexture)Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(w))S.boundary=16,S.storage=w.byteLength;else Zt("WebGLRenderer: Unsupported uniform value type.",w);if(b===!0)S.boundary=16,S.storage=Math.ceil(S.storage/16)*16;return S}function f(w){let b=w.target;b.removeEventListener("dispose",f),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let w in s)t.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:p}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),On=null;function B_(){if(On===null)On=new Sa(O_,16,16,Ii,Un),On.name="DFG_LUT",On.minFilter=un,On.magFilter=un,On.wrapS=ca,On.wrapT=ca,On.generateMipmaps=!1,On.needsUpdate=!0;return On}class dc{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=bn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let g=u,y=new Set([Zo,Yo,qo]),f=new Set([bn,ui,nr,Ri,Vo,Xo]),p=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,A=[],m=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,I=null,z=null,O=null,F=null;this._outputColorSpace=_a;let X=0,Q=0,H=null,nt=-1,Y=null,j=new ve,Rt=new ve,Mt=null,tt=new Jt(0),at=0,{width:Lt,height:Ot}=e,Ft=1,wt=null,de=null,ee=new ve(0,0,Lt,Ot),Ht=new ve(0,0,Lt,Ot),re=!1,rt=new bi,ct=new ba,pt=!1,Et=!1,Ct=new xe,zt=new D,Ut=new ve,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function ne(){return H===null?Ft:1}let P=n;function Se(x,L){return e.getContext(x,L)}let $t,be,_t,pe,Wt,Yt,we,T,v,G,it,et,ut,xt,q,K,mt,Bt,C,J,st,lt,yt;try{let x={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${hh}`);if(e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),P===null){if(P=Se("webgl2",x),P===null)if(Se("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(x){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),qt("WebGLRenderer: "+x.message),x}function Tt(){if($t=new Jg(P),$t.init(),st=new P_(P,$t),be=new Bg(P,$t,t,st),_t=new C_(P,$t),be.reversedDepthBuffer&&d)_t.buffers.depth.setReversed(!0);z=P.createFramebuffer(),O=P.createFramebuffer(),F=P.createFramebuffer(),pe=new Qg(P),Wt=new m_,Yt=new I_(P,$t,_t,Wt,be,st,pe),we=new Zg(R),T=new Kf(P),lt=new Fg(P,T),v=new $g(P,T,pe,lt),G=new t0(P,v,T,lt,pe),Bt=new jg(P,be,Yt),q=new zg(Wt),it=new p_(R,we,$t,be,lt,q),et=new U_(R,Wt),ut=new __,xt=new b_($t),mt=new Ug(R,we,_t,G,_,o),K=new R_(R,G,be),yt=new F_(P,pe,be,_t),C=new Og(P,$t,pe),J=new Kg(P,$t,pe),pe.programs=it.programs,R.capabilities=be,R.extensions=$t,R.properties=Wt,R.renderLists=ut,R.shadowMap=K,R.state=_t,R.info=pe}if(g!==bn)M=new n0(g,e.width,e.height,a,i,s);let It=new ad(R,P);this.xr=It,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=$t.get("WEBGL_lose_context");if(x)x.loseContext()},this.forceContextRestore=function(){let x=$t.get("WEBGL_lose_context");if(x)x.restoreContext()},this.getPixelRatio=function(){return Ft},this.setPixelRatio=function(x){if(x===void 0||x===Ft)return;Ft=x,this.setSize(Lt,Ot,!1)},this.getSize=function(x){return x.set(Lt,Ot)},this.setSize=function(x,L,V=!0){if(It.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Lt=x,Ot=L,e.width=Math.floor(x*Ft),e.height=Math.floor(L*Ft),V===!0)e.style.width=x+"px",e.style.height=L+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(Lt*Ft,Ot*Ft).floor()},this.setDrawingBufferSize=function(x,L,V){if(Lt=x,Ot=L,Ft=V,e.width=Math.floor(x*V),e.height=Math.floor(L*V),M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,x,L)},this.setEffects=function(x){if(g===bn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(j)},this.getViewport=function(x){return x.copy(ee)},this.setViewport=function(x,L,V,k){if(x.isVector4)ee.set(x.x,x.y,x.z,x.w);else ee.set(x,L,V,k);_t.viewport(j.copy(ee).multiplyScalar(ne()).round())},this.getScissor=function(x){return x.copy(Ht)},this.setScissor=function(x,L,V,k){if(x.isVector4)Ht.set(x.x,x.y,x.z,x.w);else Ht.set(x,L,V,k);_t.scissor(Rt.copy(Ht).multiplyScalar(ne()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(x){_t.setScissorTest(re=x)},this.setOpaqueSort=function(x){wt=x},this.setTransparentSort=function(x){de=x},this.getClearColor=function(x){return x.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,V=!0){let k=0;if(x){let W=!1;if(H!==null){let dt=H.texture.format;W=y.has(dt)}if(W){let dt=H.texture.type,Pt=f.has(dt),vt=mt.getClearColor(),bt=mt.getClearAlpha(),{r:Gt,g:U,b:B}=vt;if(Pt)p[0]=Gt,p[1]=U,p[2]=B,p[3]=bt,P.clearBufferuiv(P.COLOR,0,p);else w[0]=Gt,w[1]=U,w[2]=B,w[3]=bt,P.clearBufferiv(P.COLOR,0,w)}else k|=P.COLOR_BUFFER_BIT}if(L)k|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)k|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(k!==0)P.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),I=x},this.dispose=function(){if(e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),M!==null)M.dispose();mt.dispose(),ut.dispose(),xt.dispose(),Yt.dispose(),Wt.dispose(),we.dispose(),G.dispose(),v.dispose(),lt.dispose(),yt.dispose(),it.dispose(),It.dispose(),It.removeEventListener("sessionstart",Ls),It.removeEventListener("sessionend",wn),xn.stop()};function gt(x){x.preventDefault(),Nl("WebGLRenderer: Context Lost."),N=!0}function jt(){Nl("WebGLRenderer: Context Restored."),N=!1;let x=pe.autoReset,L=K.enabled,V=K.autoUpdate,k=K.needsUpdate,W=K.type;Tt(),pe.autoReset=x,K.enabled=L,K.autoUpdate=V,K.needsUpdate=k,K.type=W}function Dt(x){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function St(x){let L=x.target;L.removeEventListener("dispose",St),ie(L)}function ie(x){Ae(x),Wt.remove(x)}function Ae(x){let L=Wt.get(x).programs;if(L!==void 0){if(L.forEach(function(V){it.releaseProgram(V)}),x.isShaderMaterial||x.isNodeMaterial)it.releaseShaderCache(x)}}this.renderBufferDirect=function(x,L,V,k,W,dt){if(L===null)L=se;let Pt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=Pr(x,L,V,k,W);_t.setMaterial(k,Pt);let bt=V.index,Gt=1;if(k.wireframe===!0){if(bt=v.getWireframeAttribute(V),bt===void 0)return;Gt=2}let U=V.drawRange,B=V.attributes.position,Z=U.start*Gt,ft=(U.start+U.count)*Gt;if(dt!==null)Z=Math.max(Z,dt.start*Gt),ft=Math.min(ft,(dt.start+dt.count)*Gt);if(bt!==null)Z=Math.max(Z,0),ft=Math.min(ft,bt.count);else if(B!==void 0&&B!==null)Z=Math.max(Z,0),ft=Math.min(ft,B.count);let kt=ft-Z;if(kt<0||kt===1/0)return;lt.setup(W,k,vt,V,bt);let Xt,Vt=C;if(bt!==null)Xt=T.get(bt),Vt=J,Vt.setIndex(Xt);if(W.isMesh)if(k.wireframe===!0)_t.setLineWidth(k.wireframeLinewidth*ne()),Vt.setMode(P.LINES);else Vt.setMode(P.TRIANGLES);else if(W.isLine){let he=k.linewidth;if(he===void 0)he=1;if(_t.setLineWidth(he*ne()),W.isLineSegments)Vt.setMode(P.LINES);else if(W.isLineLoop)Vt.setMode(P.LINE_LOOP);else Vt.setMode(P.LINE_STRIP)}else if(W.isPoints)Vt.setMode(P.POINTS);else if(W.isSprite)Vt.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(!$t.get("WEBGL_multi_draw")){let{_multiDrawStarts:he,_multiDrawCounts:ht,_multiDrawCount:me}=W,te=bt?T.get(bt).bytesPerElement:1,rn=Wt.get(k).currentProgram.getUniforms();for(let Te=0;Te<me;Te++)rn.setValue(P,"_gl_DrawID",Te),Vt.render(he[Te]/te,ht[Te])}else Vt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Vt.renderInstances(Z,kt,W.count);else if(V.isInstancedBufferGeometry){let he=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ht=Math.min(V.instanceCount,he);Vt.renderInstances(Z,kt,ht)}else Vt.render(Z,kt)};function Ge(x,L,V,k){if(I!==null&&x.isNodeMaterial)I.setObject(k,x);if(pt===!0)q.setState(x,V,!1);if(x.transparent===!0&&x.side===hn&&x.forceSinglePass===!1)x.side=We,x.needsUpdate=!0,ri(x,L,k),x.side=ls,x.needsUpdate=!0,ri(x,L,k),x.side=hn;else ri(x,L,k)}this.compile=function(x,L,V=null){if(V===null)V=x;if(I!==null)I.renderStart(x,L,V);if(E=xt.get(V),E.init(L),m.push(E),V.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}}),x!==V)x.traverseVisible(function(W){if(W.isLight&&W.layers.test(L.layers)){if(E.pushLight(W),W.castShadow)E.pushShadow(W)}});if(E.setupLights(),I!==null)I.updateLights(E.state.lightsArray);if(Et=this.localClippingEnabled,pt=q.init(this.clippingPlanes,Et),pt===!0)q.setGlobalState(this.clippingPlanes,L);if(I!==null)K.render(E.state.shadowsArray,V,L);let k=new Set;if(x.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Pt=0;Pt<dt.length;Pt++){let vt=dt[Pt];Ge(vt,V,L,W),k.add(vt)}else Ge(dt,V,L,W),k.add(dt)}),E=m.pop(),I!==null)I.renderEnd();return k},this.compileAsync=function(x,L,V=null){let k=this.compile(x,L,V);return new Promise((W)=>{function dt(){if(k.forEach(function(Pt){let bt=Wt.get(Pt).currentProgram;if(bt===void 0||bt.isReady())k.delete(Pt)}),k.size===0){W(x);return}setTimeout(dt,10)}if($t.get("KHR_parallel_shader_compile")!==null)dt();else setTimeout(dt,10)})};let si=null;function Ps(x){if(si)si(x)}function Ls(){xn.stop()}function wn(){xn.start()}let xn=new Wu;if(xn.setAnimationLoop(Ps),typeof self<"u")xn.setContext(self);this.setAnimationLoop=function(x){si=x,It.setAnimationLoop(x),x===null?xn.stop():xn.start()},It.addEventListener("sessionstart",Ls),It.addEventListener("sessionend",wn),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I!==null)I.renderStart(x,L);let V=It.enabled===!0&&It.isPresenting===!0,k=M!==null&&(H===null||V)&&M.begin(R,H);if(x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(It.enabled===!0&&It.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(It.cameraAutoUpdate===!0)It.updateCamera(L);L=It.getCamera()}if(x.isScene===!0)x.onBeforeRender(R,x,L,H);if(E=xt.get(x,m.length),E.init(L),E.state.textureUnits=Yt.getTextureUnits(),m.push(E),Ct.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)ct.setFromArrayCamera(L);else rt.setFromProjectionMatrix(Ct,Ll,L.reversedDepth);if(Et=this.localClippingEnabled,pt=q.init(this.clippingPlanes,Et),S=ut.get(x,A.length),S.init(),A.push(S),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let Pt=R.xr.getDepthSensingMesh();if(Pt!==null)Ns(Pt,L,-1/0,R.sortObjects)}if(Ns(x,L,0,R.sortObjects),S.finish(),I!==null)I.updateLights(E.state.lightsArray);if(R.sortObjects===!0)S.sort(wt,de);if(Qt=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,Qt)mt.addToRenderList(S,x);if(this.info.autoReset===!0)this.info.reset();if(pt===!0)q.beginShadows();let W=E.state.shadowsArray;if(K.render(W,x,L),pt===!0)q.endShadows();if((k&&M.hasRenderPass())===!1){let Pt=S.opaque,vt=S.transmissive;if(E.setupLights(),L.isArrayCamera){let bt=L.cameras;if(vt.length>0)for(let Gt=0,U=bt.length;Gt<U;Gt++){let B=bt[Gt];Ds(Pt,vt,x,B)}if(Qt)mt.render(x);for(let Gt=0,U=bt.length;Gt<U;Gt++){let B=bt[Gt];An(S,x,B,B.viewport)}}else{if(vt.length>0)Ds(Pt,vt,x,L);if(Qt)mt.render(x);An(S,x,L)}}if(H!==null&&Q===0)Yt.updateMultisampleRenderTarget(H),Yt.updateRenderTargetMipmap(H);if(k)M.end(R);if(x.isScene===!0)x.onAfterRender(R,x,L);if(lt.resetDefaultState(),nt=-1,Y=null,m.pop(),m.length>0){if(E=m[m.length-1],Yt.setTextureUnits(E.state.textureUnits),pt===!0)q.setGlobalState(R.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)S=A[A.length-1];else S=null;if(I!==null)I.renderEnd()};function Ns(x,L,V,k){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD){if(x.autoUpdate===!0)x.update(L)}else if(x.isLight){if(E.pushLight(x),x.castShadow)E.pushShadow(x)}else if(x.isSprite){let Pt=L.isArrayCamera?ct:rt;if(!x.frustumCulled||x.intersectsFrustum(Pt)){if(k)Ut.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ct);let vt=G.update(x),bt=x.material;if(bt.visible)S.push(x,vt,bt,V,Ut.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let Pt=L.isArrayCamera?ct:rt;if(!x.frustumCulled||x.intersectsFrustum(Pt)){let vt=G.update(x),bt=x.material;if(k){if(x.boundingSphere!==void 0){if(x.boundingSphere===null)x.computeBoundingSphere();Ut.copy(x.boundingSphere.center)}else{if(vt.boundingSphere===null)vt.computeBoundingSphere();Ut.copy(vt.boundingSphere.center)}Ut.applyMatrix4(x.matrixWorld).applyMatrix4(Ct)}if(Array.isArray(bt)){let Gt=vt.groups;for(let U=0,B=Gt.length;U<B;U++){let Z=Gt[U],ft=bt[Z.materialIndex];if(ft&&ft.visible)S.push(x,vt,ft,V,Ut.z,Z,L)}}else if(bt.visible)S.push(x,vt,bt,V,Ut.z,null,L)}}}let dt=x.children;for(let Pt=0,vt=dt.length;Pt<vt;Pt++)Ns(dt[Pt],L,V,k)}function An(x,L,V,k){let{opaque:W,transmissive:dt,transparent:Pt}=x;if(E.setupLightsView(V),pt===!0)q.setGlobalState(R.clippingPlanes,V);if(k)_t.viewport(j.copy(k));if(W.length>0)_i(W,L,V);if(dt.length>0)_i(dt,L,V);if(Pt.length>0)_i(Pt,L,V);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ds(x,L,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[k.id]===void 0){let Z=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[k.id]=new fn(1,1,{generateMipmaps:!0,type:Z?Un:bn,minFilter:hs,samples:Math.max(4,be.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let dt=E.state.transmissionRenderTarget[k.id],Pt=k.viewport||j;dt.setSize(Pt.z*R.transmissionResolutionScale,Pt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),bt=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();if(R.setRenderTarget(dt),R.getClearColor(tt),at=R.getClearAlpha(),at<1)R.setClearColor(16777215,0.5);if(R.clear(),Qt)mt.render(V);let U=R.toneMapping;R.toneMapping=Dn;let B=k.viewport;if(k.viewport!==void 0)k.viewport=void 0;if(E.setupLightsView(k),pt===!0)q.setGlobalState(R.clippingPlanes,k);if(_i(x,V,k),Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Z=!1;for(let ft=0,kt=L.length;ft<kt;ft++){let Xt=L[ft],{object:Vt,geometry:he,material:ht,group:me}=Xt;if(ht.side===hn&&Vt.layers.test(k.layers)){let te=ht.side;ht.side=We,ht.needsUpdate=!0,Hi(Vt,V,k,he,ht,me),ht.side=te,ht.needsUpdate=!0,Z=!0}}if(Z===!0)Yt.updateMultisampleRenderTarget(dt),Yt.updateRenderTargetMipmap(dt)}if(R.setRenderTarget(vt,bt,Gt),R.setClearColor(tt,at),B!==void 0)k.viewport=B;R.toneMapping=U}function _i(x,L,V){let k=L.isScene===!0?L.overrideMaterial:null;for(let W=0,dt=x.length;W<dt;W++){let Pt=x[W],{object:vt,geometry:bt,group:Gt}=Pt,U=Pt.material;if(U.allowOverride===!0&&k!==null)U=k;if(vt.layers.test(V.layers))Hi(vt,L,V,bt,U,Gt)}}function Hi(x,L,V,k,W,dt){if(I!==null&&W.isNodeMaterial)I.setObject(x,W);if(x.onBeforeRender(R,L,V,k,W,dt),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),W.onBeforeRender(R,L,V,k,x,dt),W.transparent===!0&&W.side===hn&&W.forceSinglePass===!1)W.side=We,W.needsUpdate=!0,R.renderBufferDirect(V,L,k,W,x,dt),W.side=ls,W.needsUpdate=!0,R.renderBufferDirect(V,L,k,W,x,dt),W.side=hn;else R.renderBufferDirect(V,L,k,W,x,dt);x.onAfterRender(R,L,V,k,W,dt)}function Wi(x){let L=0;for(let V of x)if(V.texture!==null)L++;return L}function ri(x,L,V){if(L.isScene!==!0)L=se;let k=Wt.get(x),W=E.state.lights,dt=E.state.shadowsArray,Pt=W.state.version,vt=it.getParameters(x,W.state,dt,L,V,E.state.lightProbeGridArray),bt=it.getProgramCacheKey(vt),Gt=k.programs;k.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,k.fog=L.fog;let U=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;if(k.envMap=we.get(x.envMap||k.environment,U),k.envMapRotation=k.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,Gt===void 0)x.addEventListener("dispose",St),Gt=new Map,k.programs=Gt,k.programVariants=new Map;let B=Gt.get(bt);if(B!==void 0){if(k.currentProgram===B&&k.lightsStateVersion===Pt)return Us(x,vt),B}else{if(vt.uniforms=it.getUniforms(x),I!==null&&x.isNodeMaterial)I.build(x,V,vt);x.onBeforeCompile(vt,R),B=it.acquireProgram(vt,bt),Gt.set(bt,B),k.uniforms=vt.uniforms}let Z=k.uniforms;if(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)Z.clippingPlanes=q.uniform;if(Us(x,vt),k.needsLights=Fs(x),k.lightsStateVersion=Pt,k.needsLights)Z.ambientLightColor.value=W.state.ambient,Z.sunLights.value=W.state.sun,Z.sunLightShadows.value=W.state.sunShadow,Z.directionalLights.value=W.state.directional,Z.directionalLightShadows.value=W.state.directionalShadow,Z.spotLights.value=W.state.spot,Z.spotLightShadows.value=W.state.spotShadow,Z.rectAreaLights.value=W.state.rectArea,Z.ltc_1.value=W.state.rectAreaLTC1,Z.ltc_2.value=W.state.rectAreaLTC2,Z.pointLights.value=W.state.point,Z.pointLightShadows.value=W.state.pointShadow,Z.hemisphereLights.value=W.state.hemi,Z.sunShadowMatrix.value=W.state.sunShadowMatrix,Z.sunShadowCascade.value=W.state.sunShadowCascade,Z.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Z.spotLightMatrix.value=W.state.spotLightMatrix,Z.spotLightMap.value=W.state.spotLightMap,Z.pointShadowMatrix.value=W.state.pointShadowMatrix;return k.numLightProbeGrids=Wi(E.state.lightProbeGridArray),k.currentProgram=B,k.uniformsList=null,B}function Cr(x,L,V,k,W){let dt=Wt.get(x),Pt=dt.currentProgram.id+","+k+","+W,vt=dt.programVariants.get(Pt);if(vt===void 0)vt=ri(x,L,V),dt.programVariants.set(Pt,vt);else dt.currentProgram=vt,dt.uniformsList=null,dt.outputColorSpace=k,dt.toneMapping=W;return vt}function Ir(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=mr.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function Us(x,L){let V=Wt.get(x);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Pr(x,L,V,k,W){if(L.isScene!==!0)L=se;Yt.resetTextureUnits();let dt=L.fog,Pt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?L.environment:null,vt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fe.workingColorSpace,bt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Gt=we.get(k.envMap||Pt,bt),U=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,B=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Z=!!V.morphAttributes.position,ft=!!V.morphAttributes.normal,kt=!!V.morphAttributes.color,Xt=Dn;if(k.toneMapped){if(H===null||H.isXRRenderTarget===!0)Xt=R.toneMapping}let Vt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,he=Vt!==void 0?Vt.length:0,ht=Wt.get(k),me=E.state.lights;if(pt===!0){if(Et===!0||x!==Y){let ye=x===Y&&k.id===nt;q.setState(k,x,ye)}}let te=!1,rn=!1;if(k.version===ht.__version){if(ht.needsLights&&ht.lightsStateVersion!==me.state.version)te=!0;else if(W.isBatchedMesh&&ht.batching===!1)te=!0;else if(!W.isBatchedMesh&&ht.batching===!0)te=!0;else if(W.isBatchedMesh&&ht.batchingColor===!0&&W._colorsTexture===null)te=!0;else if(W.isBatchedMesh&&ht.batchingColor===!1&&W._colorsTexture!==null)te=!0;else if(W.isInstancedMesh&&ht.instancing===!1)te=!0;else if(!W.isInstancedMesh&&ht.instancing===!0)te=!0;else if(W.isSkinnedMesh&&ht.skinning===!1)te=!0;else if(!W.isSkinnedMesh&&ht.skinning===!0)te=!0;else if(W.isInstancedMesh&&ht.instancingColor===!0&&W.instanceColor===null)te=!0;else if(W.isInstancedMesh&&ht.instancingColor===!1&&W.instanceColor!==null)te=!0;else if(W.isInstancedMesh&&ht.instancingMorph===!0&&W.morphTexture===null)te=!0;else if(W.isInstancedMesh&&ht.instancingMorph===!1&&W.morphTexture!==null)te=!0;else if(ht.envMap!==Gt)te=!0;else if(k.fog===!0&&ht.fog!==dt)te=!0;else if(ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==q.numPlanes||ht.numIntersection!==q.numIntersection))te=!0;else if(ht.vertexAlphas!==U)te=!0;else if(ht.vertexTangents!==B)te=!0;else if(ht.morphTargets!==Z)te=!0;else if(ht.morphNormals!==ft)te=!0;else if(ht.morphColors!==kt)te=!0;else if(ht.morphTargetsCount!==he)te=!0;else if(ht.numLightProbeGrids!==Wi(E.state.lightProbeGridArray))te=!0;else if(ht.outputColorSpace!==vt||ht.toneMapping!==Xt)rn=!0}else te=!0,ht.__version=k.version;let Te=ht.currentProgram;if(te===!0||rn===!0){if(Te=rn===!0?Cr(k,L,W,vt,Xt):ri(k,L,W),I&&k.isNodeMaterial)I.onUpdateProgram(k,Te,ht)}let Rn=!1,Xe=!1,ze=!1,ce=Te.getUniforms(),ge=ht.uniforms;if(_t.useProgram(Te.program))Rn=!0,Xe=!0,ze=!0;if(k.id!==nt)nt=k.id,Xe=!0;if(Rn||Y!==x){if(_t.buffers.depth.getReversed()&&x.reversedDepth!==!0)x._reversedDepth=!0,x.updateProjectionMatrix();ce.setValue(P,"projectionMatrix",x.projectionMatrix),ce.setValue(P,"viewMatrix",x.matrixWorldInverse);let Ce=ce.map.cameraPosition;if(Ce!==void 0)Ce.setValue(P,zt.setFromMatrixPosition(x.matrixWorld));if(be.logarithmicDepthBuffer)ce.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2));if(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)ce.setValue(P,"isOrthographic",x.isOrthographicCamera===!0);if(Y!==x)Y=x,Xe=!0,ze=!0}if(ht.needsLights){if(me.state.sunShadowMap.length>0)ce.setValue(P,"sunShadowMap",me.state.sunShadowMap,Yt);if(me.state.directionalShadowMap.length>0)ce.setValue(P,"directionalShadowMap",me.state.directionalShadowMap,Yt);if(me.state.spotShadowMap.length>0)ce.setValue(P,"spotShadowMap",me.state.spotShadowMap,Yt);if(me.state.pointShadowMap.length>0)ce.setValue(P,"pointShadowMap",me.state.pointShadowMap,Yt)}if(W.isSkinnedMesh){ce.setOptional(P,W,"bindMatrix"),ce.setOptional(P,W,"bindMatrixInverse");let ye=W.skeleton;if(ye){if(ye.boneTexture===null)ye.computeBoneTexture();ce.setValue(P,"boneTexture",ye.boneTexture,Yt)}}if(W.isBatchedMesh){if(ce.setOptional(P,W,"batchingTexture"),ce.setValue(P,"batchingTexture",W._matricesTexture,Yt),ce.setOptional(P,W,"batchingIdTexture"),ce.setValue(P,"batchingIdTexture",W._indirectTexture,Yt),ce.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null)ce.setValue(P,"batchingColorTexture",W._colorsTexture,Yt)}let $e=V.morphAttributes;if($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)Bt.update(W,V,Te);if(Xe||ht.receiveShadow!==W.receiveShadow)ht.receiveShadow=W.receiveShadow,ce.setValue(P,"receiveShadow",W.receiveShadow);if((k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&L.environment!==null)ge.envMapIntensity.value=L.environmentIntensity;if(ge.dfgLUT!==void 0)ge.dfgLUT.value=B_();if(Xe){if(ce.setValue(P,"toneMappingExposure",R.toneMappingExposure),ht.needsLights)sn(ge,ze);if(dt&&k.fog===!0)et.refreshFogUniforms(ge,dt);if(et.refreshMaterialUniforms(ge,k,Ft,Ot,E.state.transmissionRenderTarget[x.id]),ht.needsLights&&ht.numLightProbeGrids>0){let ye=b,Ce=0;for(let an of E.state.lightProbeGridArray){if(an.texture===null)continue;ye.textures[Ce]=an.texture,ye.min[Ce]=an.boundingBox.min,ye.max[Ce]=an.boundingBox.max,ye.resolution[Ce]=an.resolution,ye.intensity[Ce]=an.intensity,Ce++}for(let an in ye)ye[an].length=Ce;ge.probesSH.value=ye.textures,ge.probesMin.value=ye.min,ge.probesMax.value=ye.max,ge.probesResolution.value=ye.resolution,ge.probesIntensity.value=ye.intensity}mr.upload(P,Ir(ht),ge,Yt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0)mr.upload(P,Ir(ht),ge,Yt),k.uniformsNeedUpdate=!1;if(k.isSpriteMaterial)ce.setValue(P,"center",W.center);if(ce.setValue(P,"modelViewMatrix",W.modelViewMatrix),ce.setValue(P,"normalMatrix",W.normalMatrix),ce.setValue(P,"modelMatrix",W.matrixWorld),k.uniformsGroups!==void 0){let ye=k.uniformsGroups;for(let Ce=0,an=ye.length;Ce<an;Ce++){let Nt=ye[Ce];yt.update(Nt,Te),yt.bind(Nt,Te)}}return Te}function sn(x,L){x.ambientLightColor.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Fs(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(x,L,V){let k=Wt.get(x);if(k.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1)k.__useRenderToTexture=!1;Wt.get(x.texture).__webglTexture=L,Wt.get(x.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let V=Wt.get(x);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,V=0){H=x,X=L,Q=V;let k=null,W=!1,dt=!1;if(x){let vt=Wt.get(x);if(vt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(P.FRAMEBUFFER,vt.__webglFramebuffer),j.copy(x.viewport),Rt.copy(x.scissor),Mt=x.scissorTest,_t.viewport(j),_t.scissor(Rt),_t.setScissorTest(Mt),nt=-1;return}else if(vt.__webglFramebuffer===void 0)Yt.setupRenderTarget(x);else if(vt.__hasExternalTextures)Yt.rebindTextures(x,Wt.get(x.texture).__webglTexture,Wt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let U=x.depthTexture;if(vt.__boundDepthTexture!==U){if(U!==null&&Wt.has(U)&&(x.width!==U.image.width||x.height!==U.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(x)}}let bt=x.texture;if(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)dt=!0;let Gt=Wt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget){if(Array.isArray(Gt[L]))k=Gt[L][V];else k=Gt[L];W=!0}else if(x.samples>0&&Yt.useMultisampledRTT(x)===!1)k=Wt.get(x).__webglMultisampledFramebuffer;else if(Array.isArray(Gt))k=Gt[V];else k=Gt;j.copy(x.viewport),Rt.copy(x.scissor),Mt=x.scissorTest}else j.copy(ee).multiplyScalar(Ft).round(),Rt.copy(Ht).multiplyScalar(Ft).round(),Mt=re;if(V!==0)k=z;if(_t.bindFramebuffer(P.FRAMEBUFFER,k))_t.drawBuffers(x,k);if(_t.viewport(j),_t.scissor(Rt),_t.setScissorTest(Mt),W){let vt=Wt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+L,vt.__webglTexture,V)}else if(dt){let vt=L;for(let bt=0;bt<x.textures.length;bt++){let Gt=Wt.get(x.textures[bt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+bt,Gt.__webglTexture,V,vt)}}else if(x!==null&&V!==0){let vt=Wt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vt.__webglTexture,V)}nt=-1};function En(x){let L=Wt.get(x);if(L.__readFormat!==x.format||L.__readType!==x.type)L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=be.textureFormatReadable(x.format),L.__typeReadable=be.textureTypeReadable(x.type);return L}if(this.readRenderTargetPixels=function(x,L,V,k,W,dt,Pt,vt=0){if(!(x&&x.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Wt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Pt!==void 0)bt=bt[Pt];if(Array.isArray(bt))bt=bt[0];if(bt){let Gt=_t.getBoundFramebuffer(P.READ_FRAMEBUFFER);_t.bindFramebuffer(P.READ_FRAMEBUFFER,bt);try{let U=x.textures[vt],{format:B,type:Z}=U;if(x.textures.length>1)P.readBuffer(P.COLOR_ATTACHMENT0+vt);let ft=En(U);if(ft.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=x.width-k&&(V>=0&&V<=x.height-W))P.readPixels(L,V,k,W,st.convert(B),st.convert(Z),dt)}finally{_t.bindFramebuffer(P.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(x,L,V,k,W,dt,Pt,vt=0){if(!(x&&x.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Wt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Pt!==void 0)bt=bt[Pt];if(Array.isArray(bt))bt=bt[0];if(bt)if(L>=0&&L<=x.width-k&&(V>=0&&V<=x.height-W)){let Gt=_t.getBoundFramebuffer(P.READ_FRAMEBUFFER);_t.bindFramebuffer(P.READ_FRAMEBUFFER,bt);let U=x.textures[vt],{format:B,type:Z}=U;if(x.textures.length>1)P.readBuffer(P.COLOR_ATTACHMENT0+vt);let ft=En(U);if(ft.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.bufferData(P.PIXEL_PACK_BUFFER,dt.byteLength,P.STREAM_READ),P.readPixels(L,V,k,W,st.convert(B),st.convert(Z),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(P.READ_FRAMEBUFFER,Gt);let Xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ou(P,Xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,kt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,dt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(kt),P.deleteSync(Xt),dt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,V=0){let k=Math.pow(2,-V),W=Math.floor(x.image.width*k),dt=Math.floor(x.image.height*k),Pt=L!==null?L.x:0,vt=L!==null?L.y:0;Yt.setTexture2D(x,0),_t.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,Pt,vt,W,dt),_t.unbindTexture()},this.copyTextureToTexture=function(x,L,V=null,k=null,W=0,dt=0){let Pt,vt,bt,Gt,U,B,Z,ft,kt,Xt=x.isCompressedTexture?x.mipmaps[dt]:x.image;if(V!==null)Pt=V.max.x-V.min.x,vt=V.max.y-V.min.y,bt=V.isBox3?V.max.z-V.min.z:1,Gt=V.min.x,U=V.min.y,B=V.isBox3?V.min.z:0;else{let ce=Math.pow(2,-W);if(Pt=Math.floor(x.width*ce),vt=Math.floor(x.height*ce),x.isDataArrayTexture)bt=Xt.depth;else if(x.isData3DTexture)bt=Math.floor(Xt.depth*ce);else bt=1;Gt=0,U=0,B=0}if(k!==null)Z=k.x,ft=k.y,kt=k.z;else Z=0,ft=0,kt=0;let Vt=st.convert(L.format),he=st.convert(L.type),ht;if(L.isData3DTexture)Yt.setTexture3D(L,0),ht=P.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Yt.setTexture2DArray(L,0),ht=P.TEXTURE_2D_ARRAY;else Yt.setTexture2D(L,0),ht=P.TEXTURE_2D;_t.activeTexture(P.TEXTURE0),_t.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,L.flipY),_t.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),_t.pixelStorei(P.UNPACK_ALIGNMENT,L.unpackAlignment);let me=_t.getParameter(P.UNPACK_ROW_LENGTH),te=_t.getParameter(P.UNPACK_IMAGE_HEIGHT),rn=_t.getParameter(P.UNPACK_SKIP_PIXELS),Te=_t.getParameter(P.UNPACK_SKIP_ROWS),Rn=_t.getParameter(P.UNPACK_SKIP_IMAGES);_t.pixelStorei(P.UNPACK_ROW_LENGTH,Xt.width),_t.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Xt.height),_t.pixelStorei(P.UNPACK_SKIP_PIXELS,Gt),_t.pixelStorei(P.UNPACK_SKIP_ROWS,U),_t.pixelStorei(P.UNPACK_SKIP_IMAGES,B);let Xe=x.isDataArrayTexture||x.isData3DTexture,ze=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let ce=Wt.get(x),ge=Wt.get(L),$e=Wt.get(ce.__renderTarget),ye=Wt.get(ge.__renderTarget);_t.bindFramebuffer(P.READ_FRAMEBUFFER,$e.__webglFramebuffer),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ce=0;Ce<bt;Ce++){if(Xe)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(x).__webglTexture,W,B+Ce),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(L).__webglTexture,dt,kt+Ce);P.blitFramebuffer(Gt,U,Gt+Pt,U+vt,Z,ft,Z+Pt,ft+vt,P.DEPTH_BUFFER_BIT,P.NEAREST)}_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||x.isRenderTargetTexture||Wt.has(x)){let ce=Wt.get(x),ge=Wt.get(L);_t.bindFramebuffer(P.READ_FRAMEBUFFER,O),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,F);for(let $e=0;$e<bt;$e++){if(Xe)P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.__webglTexture,W,B+$e);else P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,W);if(ze)P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,dt,kt+$e);else P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,dt);if(W!==0)P.blitFramebuffer(Gt,U,Gt+Pt,U+vt,Z,ft,Z+Pt,ft+vt,P.COLOR_BUFFER_BIT,P.NEAREST);else if(ze)P.copyTexSubImage3D(ht,dt,Z,ft,kt+$e,Gt,U,Pt,vt);else P.copyTexSubImage2D(ht,dt,Z,ft,Gt,U,Pt,vt)}_t.bindFramebuffer(P.READ_FRAMEBUFFER,null),_t.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ze)if(x.isDataTexture||x.isData3DTexture)P.texSubImage3D(ht,dt,Z,ft,kt,Pt,vt,bt,Vt,he,Xt.data);else if(L.isCompressedArrayTexture)P.compressedTexSubImage3D(ht,dt,Z,ft,kt,Xt.width,Xt.height,bt,Vt,Xt.data);else P.texSubImage3D(ht,dt,Z,ft,kt,Pt,vt,bt,Vt,he,Xt);else if(x.isDataTexture)P.texSubImage2D(P.TEXTURE_2D,dt,Z,ft,Pt,vt,Vt,he,Xt.data);else if(x.isCompressedTexture)P.compressedTexSubImage2D(P.TEXTURE_2D,dt,Z,ft,Xt.width,Xt.height,Vt,Xt.data);else P.texSubImage2D(P.TEXTURE_2D,dt,Z,ft,Pt,vt,Vt,he,Xt);if(_t.pixelStorei(P.UNPACK_ROW_LENGTH,me),_t.pixelStorei(P.UNPACK_IMAGE_HEIGHT,te),_t.pixelStorei(P.UNPACK_SKIP_PIXELS,rn),_t.pixelStorei(P.UNPACK_SKIP_ROWS,Te),_t.pixelStorei(P.UNPACK_SKIP_IMAGES,Rn),dt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)P.generateMipmap(ht);_t.unbindTexture()},this.initRenderTarget=function(x){if(Wt.get(x).__webglFramebuffer===void 0)Yt.setupRenderTarget(x)},this.initTexture=function(x){if(x.isCubeTexture)Yt.setTextureCube(x,0);else if(x.isData3DTexture)Yt.setTexture3D(x,0);else if(x.isDataArrayTexture||x.isCompressedArrayTexture)Yt.setTexture2DArray(x,0);else Yt.setTexture2D(x,0);_t.unbindTexture()},this.resetState=function(){X=0,Q=0,H=null,_t.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ll}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class fc extends Li{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let t=new Je;t.deleteAttribute("uv");let e=new pi({side:We}),n=new pi,i=new Fa(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Re(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new ps(t,n,6),a=new Ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-0.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-0.754,-0.758),a.rotation.set(0,0.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,0.857,7.803),a.rotation.set(0,0.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,0.018,6.124),a.rotation.set(0,0.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-0.756,-2.621),a.rotation.set(0,-0.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-0.369,-5.547),a.rotation.set(0,0.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let o=new Re(t,bs(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let l=new Re(t,bs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new Re(t,bs(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let h=new Re(t,bs(43));h.position.set(-0.462,8.89,14.52),h.scale.set(4.38,5.441,0.088),this.add(h);let d=new Re(t,bs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,0.1),this.add(d);let u=new Re(t,bs(100));u.position.set(0,20,0),u.scale.set(1,0.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function bs(t){return new La({color:0,emissive:16777215,emissiveIntensity:t})}var gr=new D;function _n(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;gr.copy(e),gr[i]=0,gr.normalize();let c=0.5*a/(a+o),h=1-gr.angleTo(t)/l;if(Math.sign(gr[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class _r extends Je{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,_=h.length/6,g=new D,y=0.5/r;for(let f=0,p=0;f<h.length;f+=3,p+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:g.set(1,0,0),u[p+0]=_n(g,l,"z","y",s,n),u[p+1]=1-_n(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),u[p+0]=1-_n(g,l,"z","y",s,n),u[p+1]=1-_n(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),u[p+0]=1-_n(g,l,"x","z",s,t),u[p+1]=_n(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),u[p+0]=1-_n(g,l,"x","z",s,t),u[p+1]=1-_n(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),u[p+0]=1-_n(g,l,"x","y",s,t),u[p+1]=1-_n(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),u[p+0]=_n(g,l,"x","y",s,t),u[p+1]=1-_n(g,l,"y","x",s,e);break}}static fromJSON(t){return new _r(t.width,t.height,t.depth,t.segments,t.radius)}}function Ts(t,e=!1){let n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),s=new Set(Object.keys(t[0].morphAttributes)),r={},a={},o=t[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<t.length;++h){let d=t[h],u=0,_=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;if(r[g]===void 0)r[g]=[];r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==t[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;if(a[g]===void 0)a[g]=[];a[g].push(d.morphAttributes[g]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(n){let h=0,d=[];for(let u=0;u<t.length;++u){let _=t[u].index;for(let g=0;g<_.count;++g)d.push(_.getX(g)+h);h+=t[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=ld(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let _=[];for(let y=0;y<a[h].length;++y)_.push(a[h][y][u]);let g=ld(_);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ld(t){let e,n,i,s=-1,r=0;for(let c=0;c<t.length;++c){let h=t[c];if(e===void 0)e=h.array.constructor;if(e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?dn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new e(r),o=new Ye(a,n,i),l=0;for(let c=0;c<t.length;++c){let h=t[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,_=h.count;u<_;u++)for(let g=0;g<n;g++){let y=h.getComponent(u,g);o.setComponent(u+d,g,y)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var ud=new Float64Array(1),cd=new Int32Array(ud.buffer);function dd(t,e=0.0001){e=Math.max(e,Number.EPSILON);let n=t.getIndex(),i=Object.values(t.attributes),s=0;for(let A of i)s+=A.itemSize;let r=i.length>0?i[0].count:0,a=n?n.count:r,o=e*0.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,h=new Float64Array(r*s),d=0;for(let A of i){let m=A.itemSize;for(let M=0;M<r;M++)for(let R=0;R<m;R++){let N=Math.trunc(A.getComponent(M,R)*l+c)+0;h[M*s+d+R]=N===N?N:0.5}d+=m}let u=1;while(u<r*2)u<<=1;let _=u-1,g=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),f=new Uint32Array(r),p=new Uint32Array(a),w=0;for(let A=0;A<a;A++){let m=n?n.getX(A):A,M=y[m];if(M===4294967295){let R=m*s,N=-2128831035;for(let z=0;z<s;z++)ud[0]=h[R+z],N^=cd[0]^cd[1],N=Math.imul(N,2654435761),N^=N>>>16;N=Math.imul(N,2246822507),N^=N>>>13,N=Math.imul(N,3266489909),N^=N>>>16;let I=N&_;while(!0){let z=g[I];if(z===4294967295){f[w]=m,M=w++,g[I]=m;break}let O=z*s,F=!0;for(let X=0;X<s;X++)if(h[O+X]!==h[R+X]){F=!1;break}if(F){M=y[z];break}I=I+1&_}y[m]=M}p[A]=M}let b=f.subarray(0,w),S=new Map,E=t.clone();for(let A in t.attributes)E.setAttribute(A,hd(t.attributes[A],b,S));for(let A in t.morphAttributes)E.morphAttributes[A]=t.morphAttributes[A].map((m)=>hd(m,b,S));return E.setIndex(w>65535?new fs(p.buffer,1):new ds(p,1)),E}function hd(t,e,n=new Map){let i=t.isInterleavedBufferAttribute,s=i?t.data:t,r=i?s.stride:t.itemSize,a=i?n.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];if(a=i?new s.constructor(l,r,s.meshPerAttribute):new t.constructor(l,t.itemSize,t.normalized,t.meshPerAttribute),a.setUsage(s.usage),i)n.set(s,a)}let o=i?new t.constructor(a,t.itemSize,t.offset,t.normalized):a;if(o.name=t.name,!i)o.gpuType=t.gpuType;return o}var Ke=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),Ue=(t,e,n)=>t+(e-t)*n,ii=(t)=>t*t*(3-2*t),Bi=(t)=>{let e=Math.sin(t*127.1+311.7)*43758.5453;return e-Math.floor(e)},ws=(t)=>t-Math.floor(t),xr=(t,e)=>Math.exp(-(t*t)/(e*e)),br=(t)=>new Jt(t),As=4.6,Es=2.92,xd=0.3,Le=xd/2,en=Math.PI,vd={light:{slabs:["#ffffff","#2450f5","#ffffff","#c3d2f3","#20242d"],base:"#dcdfe5",card:"#f6f7f9",drums:"#ffffff",chip:"#3c424f",key:"#ff5a26",back:"#2450f5",wire:"#8d9ab2",trace:"#4d5870",shade:0.13,env:0.62,sun:2.6},dark:{slabs:["#2b303b","#2450f5","#2b303b","#4a5f9c","#3a404d"],base:"#08080a",card:"#151517",drums:"#d8e1f7",chip:"#565e6e",key:"#5b8aff",back:"#ffffff",wire:"#5d6a85",trace:"#66738f",shade:0.42,env:0.42,sun:2.3}};for(let t of Object.values(vd))for(let e in t)if(typeof t[e]==="string")t[e]=br(t[e]);else if(Array.isArray(t[e]))t[e]=t[e].map(br);var fd={low:br("#5c80ff"),high:br("#ffffff")},G_=["#ee4f1e","#ff6a3d","#ffcdb2","#ffffff"].map(br),qa=[1420,900],Sr=[As-0.2,Es-0.2],vr=[{box:[8,8,256,884],r:14,up:0.2,i:0},{box:[286,34,1126,96],r:14,up:0.22,i:1,bare:!0},...[299,671,1043].map((t,e)=>({box:[t,146,357,379],r:18,up:0.27,i:1.5+e})),{box:[299,541,1100,106],r:16,up:0.22,i:3},{box:[286,680,1126,62],r:14,up:0.19,i:4,bare:!0},{box:[299,751,1100,142],r:14,up:0.22,i:5},...[318,690,1062].map((t,e)=>({box:[t,462,318,44],r:11,up:0.13,i:2+e,on:2+e})),...Array.from({length:10},(t,e)=>({box:[320+102*e,806,86,88],r:8,up:0.12,i:e*0.55+1,on:7,wave:!0}))],zi=[[-2.02,-1.2],[2.02,-1.2],[-2.02,1.2],[2.02,1.2],[-0.71,-1.05],[0.71,-1.05]],pd=[...[-0.75,-0.62,-0.48,-0.35].map((t)=>[[-0.9,t],[-0.64,t]]),...[-0.9,-0.72,-0.54,-0.36,-0.18].map((t)=>[[0.25,t],[1.9,t]]),...[0,1,2].map((t)=>[[-0.1+t*0.1,-0.1],[-0.1+t*0.1,0.5-t*0.1],[1.1+t*0.2,0.5-t*0.1],[1.1+t*0.2,1]]),...[0,1,2].map((t)=>[[-1.6+t*0.1,-0.1],[-1.6+t*0.1,0.36]])];function yr(t,e,n){let i=new ms,s=-t/2,r=-e/2,a=en/2;return i.moveTo(s+n,r),i.absarc(s+t-n,r+n,n,-a,0),i.absarc(s+t-n,r+e-n,n,0,a),i.absarc(s+n,r+e-n,n,a,2*a),i.absarc(s+n,r+n,n,2*a,3*a),i}function k_(t,e,n){let i=t.attributes.position,s=t.attributes.uv;for(let r=0;r<i.count;r++)s.setXY(r,(i.getX(r)+e)/Sr[0]+0.5,0.5-(i.getY(r)+n)/Sr[1]);return t}function H_(t){let e=t.slice(1).map((n,i)=>Math.abs(n[0]-t[i][0])+Math.abs(n[1]-t[i][1]));return{route:t,len:e,sum:e.reduce((n,i)=>n+i,0)}}var pc=()=>new Promise((t)=>setTimeout(t)),mc=[0,0];function W_({route:t,len:e,sum:n},i){let s=i*n,r=0;while(r<e.length-1&&s>e[r])s-=e[r++];let a=Ke(s/e[r]),o=t[r],l=t[r+1];return mc[0]=Ue(o[0],l[0],a),mc[1]=Ue(o[1],l[1],a),mc}function V_(){let t=new _r(0.118,1,0.122,1,0.016),e=t.index?t.toNonIndexed():t,n=e.attributes.position,i=e.attributes.normal,s=[],r=[];for(let o=0;o<n.count;o+=3)if(Math.min(i.getY(o),i.getY(o+1),i.getY(o+2))>-0.3)for(let l=o;l<o+3;l++)s.push(n.getX(l),n.getY(l)+0.5,n.getZ(l)),r.push(i.getX(l),i.getY(l),i.getZ(l));let a=new Pe;return a.setAttribute("position",new oe(s,3)),a.setAttribute("normal",new oe(r,3)),dd(a)}function Mr(t,e,n,i,s,r,a=[]){return t.onBeforeCompile=(o)=>{Object.assign(o.uniforms,n),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
`+i).replace("#include <begin_vertex>",`#include <begin_vertex>
`+s);for(let[l,c]of a)for(let h of["vertexShader","fragmentShader"])o[h]=o[h].replace(l,l+`
`+c);if(r)o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
`+r[0]).replace("#include <map_fragment>",`#include <map_fragment>
`+r[1])},t.customProgramCacheKey=()=>e,t}var md=`attribute float aRnd; uniform vec4 uBar; uniform vec3 uHov; uniform vec3 uTint[4]; varying vec3 vTint;
float hump(float d, float w) { return exp(-d * d / (w * w)); }`,gd=`
vec4 barAt(vec2 p) { float t = uBar.x, since = fract(t * .15 - (p.x / 4.6 + .5) * .42), rough = smoothstep(.3, .9, since), h = uHov.z * hump(distance(p, uHov.xy), .42);
float flash = max(hump(since, .035) * uBar.z, uBar.w), hill = .85 * hump(length(p - vec2(1.25 * sin(t * .23), .55 * cos(t * .31))), .95) + .55 * hump(length(p + vec2(1.4 * cos(t * .19), .5 * sin(t * .27))), .7) + .1;
float v = clamp(mix(hill, hill * .45 + aRnd * .5 + .06 * sin(t * 5. + aRnd * 400.), rough * .85), 0., 1.); return vec4(v, .045 + uBar.y * v + h * .3, flash + h * .5, 0.); }`,_d=`{ vec4 b = barAt(instanceMatrix[3].xz); transformed.y = position.y * b.y;
vTint = mix(mix(mix(uTint[0], uTint[1], clamp(b.x * 2.4, 0., 1.)), uTint[2], clamp((b.x - .42) * 1.5, 0., 1.)), uTint[3], clamp(b.z, 0., 1.)); }`;function yd(t,e,n){let i=new dc({canvas:t,alpha:!0,antialias:!0}),s=new Li,r=new qe(20,1,6,60),a=new Pn;i.toneMapping=js,i.shadowMap.enabled=!0,i.shadowMap.type=wi,i.shadowMap.autoUpdate=!1,i.autoClear=!1,s.add(a),i.debug.checkShaderErrors=location.protocol==="file:";let o=new Ba("#fff4e6",2.6),l=n?1024:2048;o.position.set(-5,11,5),o.castShadow=!0,o.shadow.mapSize.set(l,l),o.shadow.radius=n?2.6:5,o.shadow.bias=n?-0.0008:-0.0004,o.shadow.normalBias=n?0.035:0.02,Object.assign(o.shadow.camera,{left:-5,right:5,top:9,bottom:-9,near:1,far:30}),s.add(o),t.addEventListener("webglcontextrestored",()=>location.reload());let c=(U,B=0.5,Z={})=>new ur({color:U,roughness:B,clearcoat:0.35,clearcoatRoughness:0.45,...Z}),h=(U,B=0.42,Z={})=>new pi({color:U,roughness:B,...Z}),d=(U,B,Z,ft=0.04,kt=2)=>new _r(U,B,Z,kt,ft),u=(U,B,Z,ft=!0)=>{let kt=new Re(B,Z);return kt.castShadow=kt.receiveShadow=ft,kt.matrixAutoUpdate=!1,U.add(kt),kt},_=new Jt,g=new ti(new D,3),y=(U,B,Z,ft,{cast:kt=!0,tint:Xt=!1}={})=>{let Vt=new ps(B,Z,ft),he=Vt.instanceMatrix.array;if(Vt.castShadow=Vt.receiveShadow=kt,Vt.matrixAutoUpdate=!1,Vt.instanceMatrix.setUsage(xa),U.add(Vt),U===a)Vt.frustumCulled=!1;else Vt.boundingSphere=g;if(Xt)Vt.instanceColor=new Zn(new Float32Array(ft*3).fill(1),3),Vt.instanceColor.setUsage(xa);return{b:Vt,at(ht,me,te,rn,Te=1,Rn=Te,Xe=Te,ze=1,ce=0){let ge=ht*16;he[ge]=ze*Te,he[ge+2]=-ce*Te,he[ge+5]=Rn,he[ge+8]=ce*Xe,he[ge+10]=ze*Xe,he[ge+12]=me,he[ge+13]=te,he[ge+14]=rn,he[ge+15]=1},done(){if(Vt.instanceMatrix.needsUpdate=!0,Xt)Vt.instanceColor.needsUpdate=!0}}},f=[0.5,0.5,0.5,0.5,0.38].map((U)=>c("#fff",U)),p=f.map(()=>h("#fff",0.4)),w=d(As,xd,Es,0.12,4),b=new Ni(yr(As+0.016,Es+0.016,0.128),{depth:0.026,bevelEnabled:!1,curveSegments:10});b.rotateX(-en/2),b.translate(0,-0.013,0);let S=f.map((U,B)=>{let Z=new Pn;return u(Z,w,U),u(Z,b,p[B],!1),a.add(Z),Z}),E=Sr[0]/qa[0],A=Sr[1]/qa[1],m=[],M=[],R={value:new Float32Array(vr.length)},N={value:new Jt},I={value:new Jt},z=(U,B,Z,ft,kt,Xt)=>{let Vt=U.index?U.toNonIndexed():U,he=Vt.attributes.position.count,ht=new Float32Array(he*2);for(let me=0;me<he;me++)ht[me*2]=kt,ht[me*2+1]=Xt;if(Xt===0){let me=U.groups[1];for(let te=me.start;te<me.start+me.count;te++)ht[te*2+1]=vr[kt].bare?2:vr[kt].on?0:1}k_(Vt,B,Z),Vt.clearGroups(),Vt.translate(B,Z,ft),Vt.setAttribute("aInfo",new Ye(ht,2)),M.push(Vt)};z(new gs(yr(...Sr,0.06),8),0,0,0,-1,2),vr.forEach((U,B)=>{let[Z,ft,kt,Xt]=U.box,Vt=(Z+kt/2-qa[0]/2)*E,he=(qa[1]/2-ft-Xt/2)*A,ht=yr(kt*E,Xt*A,U.r*E);if(U.on)z(new gs(ht,6),Vt,he,0.024,U.on,1);z(new Ni(ht,{depth:0.022,bevelEnabled:!1,curveSegments:6}),Vt,he,0,B,0),m.push({...U,cx:Vt,cz:-he})});let O=Ts(M);O.rotateX(-en/2),O.translate(0,Le+0.004,0);let F=`attribute vec2 aInfo; uniform float uLift[${vr.length}]; varying float vKind;`,X="vKind = aInfo.y; if (aInfo.x > -.5) transformed.y += uLift[int(aInfo.x + .5)];",Q=Mr(new ur({map:new Fe,roughness:0.4,envMapIntensity:0.5,clearcoat:0.5,clearcoatRoughness:0.12}),"page",{uLift:R,uBase:N,uCard:I},F,X,["uniform vec3 uBase, uCard; varying float vKind;","if (vKind > .5) diffuseColor.rgb = vKind > 1.5 ? uBase : uCard;"],[["#include <roughnessmap_fragment>","if (vKind > .5) roughnessFactor = .6;"],["#include <lights_physical_fragment>","if (vKind > .5) material.clearcoat = 0.;"]]),H=u(S[0],O,Q);H.customDepthMaterial=Mr(new xs,"pageDepth",{uLift:R},F,X);let nt=[];for(let U=0;U<11;U++)for(let B=0;B<6;B++)if(Bi(U*7+B*13)>0.16)nt.push([(U-5)*0.385,(B-2.5)*0.42,Bi(nt.length+3)>0.86?1:0]);let Y=y(S[1],d(0.31,0.12,0.34,0.035),c("#fff",0.35,{clearcoat:0.7,clearcoatRoughness:0.2}),nt.length,{tint:!0}),j=Y.b.instanceColor.array,Rt=27,Mt=16,tt=V_(),at={value:new ve},Lt={value:new D},Ot={uBar:at,uHov:Lt,uTint:{value:G_}};tt.setAttribute("aRnd",new Zn(Float32Array.from({length:Rt*Mt},(U,B)=>Bi(B)),1));let Ft=y(S[2],tt,Mr(c("#fff",0.42),"bars",Ot,md+gd,_d,["varying vec3 vTint;","diffuseColor.rgb *= vTint;"],[["#include <beginnormal_vertex>","objectNormal.y /= barAt(instanceMatrix[3].xz).y;"]]),Rt*Mt);Ft.b.customDepthMaterial=Mr(new xs,"barsDepth",Ot,md+gd,_d);for(let U=0;U<Rt;U++)for(let B=0;B<Mt;B++)Ft.at(U*Mt+B,(U-(Rt-1)/2)*0.16,Le,(B-(Mt-1)/2)*0.166);Ft.done();let wt=(U,B)=>{let Z=U.attributes.position.count,ft=new Float32Array(Z*3);_.set(B);for(let kt=0;kt<Z;kt++)_.toArray(ft,kt*3);return U.setAttribute("color",new Ye(ft,3)),U},de=new lr([[0,-0.036],[0.53,-0.036],[0.552,-0.03],[0.56,-0.018],[0.56,0.018],[0.552,0.03],[0.53,0.036],[0,0.036]].map((U)=>new ot(...U)),56),ee=Ts([wt(de,"#ffffff"),...[0.42,0.3,0.1].map((U)=>{let B=new cr(U-0.004,U+0.004,56);return B.rotateX(-en/2),B.translate(0,0.0372,0),wt(B,"#8fa3d6")})]),Ht=Mr(c("#fff",0.28,{clearcoat:0.8,clearcoatRoughness:0.15,vertexColors:!0}),"discs",{},"","if (color.r < .9) vColor.rgb = color.rgb;"),re=y(S[3],ee,Ht,12,{tint:!0}),rt=[-1.42,0,1.42].map((U,B)=>({x:U,turn:B})),ct={value:new Jt},pt={value:new D};_.set("#2450f5").toArray(re.b.instanceColor.array,21);let Et=new fi(0.5615,0.5615,0.026,56,1,!0),Ct=new Float32Array(36);for(let U=0;U<12;U++)Ct.set([U%4*0.27+(U>>2)*0.4,U>>2,U%2?-1:1],U*3);Et.setAttribute("aPhase",new Zn(Ct,3));let zt=y(S[3],Et,new mn({uniforms:{uKey:ct,uTurn:pt},vertexShader:"attribute vec3 aPhase; uniform vec3 uTurn; varying vec2 vAt; varying float vDash; void main() { vDash = uv.x * 40.; vAt = vec2(aPhase.z * uv.x - uTurn[int(aPhase.y + .5)] + aPhase.x, uv.y); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uKey; varying vec2 vAt; varying float vDash; void main() { float k = pow(fract(vAt.x), 5.); if (abs(fract(vDash) - .5) > .42 * k || abs(vAt.y - .5) > .5 * k) discard; gl_FragColor = vec4(uKey, 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),12,{cast:!1});zt.b.instanceMatrix=re.b.instanceMatrix;let Ut=S[4],se=c("#fff"),Qt=new Map,ne=(U,B,Z,ft,kt)=>{let Xt=B.index?B.toNonIndexed():B.clone();Xt.deleteAttribute("uv"),Xt.clearGroups(),Xt.translate(Z,ft,kt),Qt.has(U)?Qt.get(U).push(Xt):Qt.set(U,[Xt])},P=c("#d5dae3",0.2,{metalness:0.9}),Se=c("#0d0f14",0.7),$t=c("#2450f5",0.35,{clearcoat:0.8,clearcoatRoughness:0.15});for(let U of[-1.35,-0.2])ne(se,d(0.92,0.08,0.92,0.03),U,Le+0.04,-0.55),ne(P,d(0.62,0.06,0.62,0.03),U,Le+0.1,-0.55);for(let U=0;U<9;U++)ne(P,new Je(0.03,0.15,0.62),-1.35+(U-4)*0.07,Le+0.2,-0.55);for(let U=0;U<4;U++){let B=0.82+U*0.34;ne(Se,d(0.14,0.05,1.6,0.02),B,Le+0.025,-0.4),ne($t,d(0.09,0.32,1.5,0.02),B,Le+0.17,-0.4);for(let Z=0;Z<5;Z++)ne(Se,new Je(0.012,0.1,0.2),B+0.046,Le+0.19,-0.98+Z*0.29)}for(let U=0;U<5;U++)ne(Se,new Je(0.06,0.02,0.5),-0.32+U*0.14,Le+0.004,0.92);let be=new hr(0.36,0.028,8,40),_t=[-1.72,-0.9];be.rotateX(en/2);for(let U of _t)ne(Se,new fi(0.36,0.36,0.012,32),U,Le+0.004,0.8),ne(P,be,U,Le+0.06,0.8),ne($t,new fi(0.085,0.085,0.07,24),U,Le+0.06,0.8);for(let[U,B]of Qt)u(Ut,Ts(B),U);let pe=y(Ut,Ts(Array.from({length:7},(U,B)=>{let Z=new Je(0.25,0.012,0.13);return Z.rotateX(0.55),Z.translate(0.19,0,0),Z.rotateY(B/7*en*2),Z})),c("#8f9bb3",0.4),2),Wt=[0,0],Yt=h("#fff",0.4),we=new Fn,T=pd.map(H_);u(Ut,Ts(pd.flatMap((U)=>U.slice(1).map((B,Z)=>{let ft=new ni(Math.abs(B[0]-U[Z][0])+0.018,Math.abs(B[1]-U[Z][1])+0.018);return ft.rotateX(-en/2),ft.translate((B[0]+U[Z][0])/2,Le+0.007,(B[1]+U[Z][1])/2),ft}))),Yt,!1);let v=y(Ut,new _s(0.026,8,6),we,T.length*2,{cast:!1}),G=y(Ut,new _s(0.035,12,8),new Fn({color:"#7dffb0"}),3,{cast:!1}),it=4*zi.length,et=new Fn({transparent:!0,opacity:0.55}),ut=new Fn,xt=new ar(0.03,0.16,3,8),q=y(a,new fi(0.007,0.007,1,5,1,!0),et,it,{cast:!1}),K=y(a,xt,we,it,{cast:!1}),mt=y(a,xt,ut,it,{cast:!1}),Bt=Float32Array.from({length:it*2},(U,B)=>B<it?Bi(B+9)-(B/zi.length|0)*0.2:Bi(B-it+51)),C=new Re(new ni(40,40),new Pa({depthWrite:!1}));C.rotation.x=-en/2,C.receiveShadow=!0,a.add(C);let J=new Fn({transparent:!0,depthWrite:!1}),st=new Fn({transparent:!0,depthWrite:!1,side:hn,forceSinglePass:!0,vertexColors:!0}),lt=yr(As+0.36,Es+0.36,0.3),yt=new Pn,Tt=0.62;a.add(yt);let It=lt.clone();It.holes.push(yr(As+0.3,Es+0.3,0.27));let gt=new Ni(It,{depth:0.022,bevelEnabled:!1,curveSegments:12});gt.rotateX(-en/2),u(yt,gt,J,!1);let jt=lt.getPoints(12),Dt=new Pe,St=[],ie=[],Ae=[];jt.forEach((U,B)=>{St.push(U.x,0,-U.y,U.x,-Tt,-U.y),ie.push(1,1,1,0.34,1,1,1,0);let Z=B*2,ft=(B+1)%jt.length*2;Ae.push(Z,Z+1,ft,ft,Z+1,ft+1)}),Dt.setAttribute("position",new oe(St,3)),Dt.setAttribute("color",new oe(ie,4)),Dt.setIndex(Ae),u(yt,Dt,st,!1);let Ge={value:new ve},si=new Li,Ps=new vs,Ls=new Re(new ni(2,2),new mn({uniforms:{uRing:Ge},colorWrite:!1,depthFunc:la,vertexShader:"void main() { gl_Position = vec4(position.xy, -.9999, 1.); }",fragmentShader:"uniform vec4 uRing; void main() { if ((distance(gl_FragCoord.xy, uRing.xy) > uRing.z) == (uRing.w > .5)) discard; gl_FragColor = vec4(0.); }"}));Ls.frustumCulled=!1,si.add(Ls);let wn={},xn={},Ns=(U)=>xn[U]||=(async()=>{let B;try{B=await createImageBitmap(await(await fetch(e[U])).blob())}catch{B=new Image,B.src=e[U],await B.decode()}let Z=new Fe(B);Z.flipY=!1,Z.colorSpace=_a,Z.anisotropy=i.capabilities.getMaxAnisotropy(),Z.needsUpdate=!0,i.initTexture(Z),B.close?.(),wn[U]=Z})().catch((B)=>{throw delete xn[U],B}),An=!1,Ds=1,_i=1,Hi=[1,1,1],Wi=null,ri=0,Cr="",Ir=0,Us=-1,Pr=9,sn=[0,0,0,0,0],Fs=[0,0,0,0,0],En=[0,0,0,0,0],x=new D,L=new ln,V=new D(0,1,0),k=new za,W=new ot,dt=new D(0,0,9);function Pt(U){let B=vd[U];for(let Z=0;Z<5;Z++){let ft=p[Z];ft.color.copy(B.slabs[Z]).lerp(B.key,Fs[Z]),ft.emissive.copy(B.key),ft.emissiveIntensity=Fs[Z]*0.7}if(wn[U])Q.map=wn[U];if(U===Cr)return;Cr=U,f.forEach((Z,ft)=>Z.color.copy(B.slabs[ft])),N.value.copy(B.base),I.value.copy(B.card),ct.value.copy(B.key);for(let[Z,ft]of[[Ht,B.drums],[se,B.chip],[Yt,B.trace],[et,B.wire],[ut,B.back],[we,B.key],[J,B.key],[st,B.key]])Z.color.copy(ft);C.material.opacity=B.shade,s.environmentIntensity=B.env,o.intensity=B.sun}function vt(U,B,Z){let ft=!1;if(U){if(a.updateMatrixWorld(),r.updateMatrixWorld(),k.setFromCamera(W.set(U[0],-U[1]),r),S[B].getWorldPosition(x),L.setFromNormalAndCoplanarPoint(V,x.setY(x.y+Le)),k.ray.intersectPlane(L,x)){if(S[B].worldToLocal(x),ft=Math.abs(x.x)<As/2+0.3&&Math.abs(x.z)<Es/2+0.3,ft)if(En[B]<0.05)dt.copy(x);else dt.lerp(x,1-Math.exp(-12*Z))}}let kt=1-Math.exp(-6*Z);for(let Xt=0;Xt<5;Xt++)En[Xt]=Ue(En[Xt],ft&&Xt===B?1:0,kt)}let bt=(U,B,Z,ft)=>En[U]<0.01?0:En[U]*xr(Math.hypot(B-dt.x,Z-dt.z),ft);function Gt({at:U,t:B,mx:Z,my:ft,turn:kt,still:Xt,mouse:Vt}){let he=Ke(B-ri,0,0.05),ht=ii(Ke(U))*ii(Ke(6-U)),me=Ke(U-1,0,4),te=Ue(0.66,2.6,ht),rn=ii(Ke(1.5-Math.abs(U-6)*1.7));if(ri=B,Wi===null)Wi=Xt||U>0.4?B-9:B;let Te=B-Wi,Rn=Xt?0.5:ws(B/3.8),Xe=Ue(-2*te-0.4,2*te+0.75,ii(Rn)),ze=rn*Ke(Rn/0.1)*Ke((1-Rn)/0.16);for(let Nt=0;Nt<5;Nt++){let ue=Xt?9:Te-0.15-(4-Nt)*0.13,Ie=ue<=0?1:ue>2.4?0:Math.exp(-5.2*ue)*Math.cos(6.5*ue),Ne=Xe-(2-Nt)*te;sn[Nt]=ht*ii(Ke(1-Math.abs(me-Nt)*1.25)),Fs[Nt]=Math.max(sn[Nt],ze*(Ne>0?Math.exp(-Ne*0.8):xr(Ne,0.16))),S[Nt].position.y=(2-Nt)*te+ze*0.13*xr(Ne-0.12,0.5)+(Ie>0?Ie*7.5:Ie*0.5),S[Nt].rotation.y=Ie*0.9}C.position.y=-2*te-0.16,a.position.y=Ue(-0.05,-(2-me)*te,ht),a.rotation.y=Ue(-0.62,-0.5+(me-2)*0.09,ht)+Z*0.18+kt+Math.max(0,U-6)*0.22;let ce=Ue(An?29:19.5,An?27:20.5,ht)*Ue(1,1.13,rn)*Ue(Ds,1,ht)*_i,ge=Ue(0.5,0.62,ht)+ft*0.06;r.position.set(0,Math.sin(ge)*ce,Math.cos(ge)*ce),r.lookAt(0,0,0),vt(Vt,ht>0.5?Math.round(me):0,he),i.shadowMap.needsUpdate=Te<3.4||Math.abs(U-Us)>0.0001||Math.abs(a.rotation.y-Pr)>0.0001||++Ir%2===0,Us=U,Pr=a.rotation.y;let $e=Math.max(sn[0],0.34*(1-ht)),ye=R.value;for(let Nt=0;Nt<m.length;Nt++){let ue=m[Nt];ye[Nt]=(ue.on?ye[ue.on]+0.026:0)+ue.up*$e*(1+0.12*Math.sin(B*1.5-ue.i*0.8))+(ue.wave?0.09*$e*Math.max(0,Math.sin(B*1.9-ue.i*1.1))**4:0)+bt(0,ue.cx,ue.cz,0.45)*(ue.on?0.1:0.05)}let Ce=Ue(0.25,1,sn[1]),an=Ue(0.05,0.2,sn[1]);for(let Nt=0;Nt<nt.length;Nt++){let ue=nt[Nt],Ie=0;for(let Gn=0;Gn<3;Gn++){let Os=B*0.42+Gn/3,Bs=ws(Os),Ec=zi[Math.floor(Bi(Math.floor(Os)*3+Gn)*zi.length)];Ie+=xr(Math.hypot(ue[0]-Ec[0],ue[1]-Ec[1])-Bs*3.6,0.3)*(1-Bs)}let Ne=bt(1,ue[0],ue[1],0.5);Y.at(Nt,ue[0],Le+0.03+ue[2]*0.04+Ie*an+Ne*0.16,ue[1]),_.copy(fd.low).lerp(fd.high,Math.max(ue[2],Ke(Ie*Ce+Ne)*0.9)).toArray(j,Nt*3)}Y.done(),at.value.set(B,Ue(0.24,0.72,sn[2]),sn[2],ze*0.8*xr(Xe-0.1,0.3)),Lt.value.set(dt.x,dt.z,En[2]<0.01?0:En[2]);for(let Nt=0;Nt<3;Nt++){let ue=rt[Nt],Ie=bt(3,ue.x,0,0.6);ue.turn+=he*(0.25+sn[3]*0.5+Ie*2.5),pt.value.setComponent(Nt,ws(ue.turn/en/2));for(let Ne=0;Ne<4;Ne++)re.at(Nt*4+Ne,ue.x,Le+0.042+Ne*(0.08+sn[3]*(0.13+0.02*Math.sin(B*1.3+ue.x))+Ie*0.05),0)}re.b.instanceMatrix.needsUpdate=!0;for(let Nt=0;Nt<2;Nt++)Wt[Nt]-=he*(4+sn[4]*7+bt(4,_t[Nt],0.8,0.6)*14)*(Nt?1:1.13),pe.at(Nt,_t[Nt],Le+0.06,0.8,1,1,1,Math.cos(Wt[Nt]),Math.sin(Wt[Nt]));pe.done();for(let Nt=0;Nt<T.length;Nt++)for(let ue=0;ue<2;ue++){let Ie=ws(B*(Nt>8&&Nt<12?0.3:0.55)+ue*0.5+Bi(Nt)*0.9),Ne=W_(T[Nt],Ie);v.at(Nt*2+ue,Ne[0],Le+0.02,Ne[1],0.4+0.7*Math.sin(Ie*en))}v.done();for(let Nt=0;Nt<3;Nt++)G.at(Nt,1.1+Nt*0.2,Le+0.02,1.05,Math.sin(B*(3+Nt*1.7)+Nt)>-0.5?1:0);if(G.done(),q.b.visible=K.b.visible=mt.b.visible=ht>0.02,ht>0.02){for(let Nt=0;Nt<it;Nt++){let ue=Nt/zi.length|0,Ie=zi[Nt%zi.length],Ne=S[ue].position.y-Le,Gn=S[ue+1].position.y+Le,Os=ii(ws(B*0.34+Bt[Nt])),Bs=1-ii(ws(B*0.29+Bt[it+Nt]));q.at(Nt,Ie[0],(Ne+Gn)/2,Ie[1],ht,Ne-Gn,ht),K.at(Nt,Ie[0],Ue(Ne-0.12,Gn+0.12,Os),Ie[1],ht*Math.min(1,Math.sin(Os*en)*4)+0.001),mt.at(Nt,Ie[0],Ue(Ne-0.12,Gn+0.12,Bs),Ie[1],ht*Math.min(1,Math.sin(Bs*en)*4)+0.001)}q.done(),K.done(),mt.done()}yt.visible=ze>0.01,yt.position.y=Xe,J.opacity=ze,st.opacity=ze}return{load:Ns,ready:(U)=>!!wn[U],keep(U){for(let B in wn)if(B!==U)wn[B].dispose(),delete wn[B],delete xn[B]},size(U,B,Z,ft){Hi=[U,B,Z],i.setDrawingBufferSize(U,B,Z),An=ft,r.aspect=U/B,r.setViewOffset(U,B,An?0:-U*0.225,An?B*(B<660?0.235:0.19):0,U,B),Ds=An?Math.max(B<660?1.22:1,Math.min(1.25,0.56*B/U)):1,_i=An?1:Math.max(1,1.7*B/U)},async warm(U){await pc();let B=new ys(i),Z=new fc;s.environment=B.fromScene(Z,0.04).texture,B.dispose(),Z.dispose(),await pc(),Pt(U);for(let[ft,kt]of[[s,r],[si,Ps]])i.extensions.has("KHR_parallel_shader_compile")?await i.compileAsync(ft,kt):i.compile(ft,kt);await pc()},draw(U){Gt(U),i.clear();let{now:B,was:Z,ring:ft}=U;if(!ft){Pt(B),i.render(s,r);return}let kt=Hi[2];Ge.value.set(ft.x*kt,(Hi[1]-ft.y)*kt,ft.r*kt,1),i.render(si,Ps),Pt(Z),i.render(s,r),Ge.value.w=0,i.clearDepth(),i.render(si,Ps),Pt(B),i.render(s,r)}}}var Cs=(t)=>document.querySelector(t),Rr=(t)=>[...document.querySelectorAll(t)],Ar=document.documentElement,mi=matchMedia("(prefers-reduced-motion: reduce)"),Td=matchMedia("(max-aspect-ratio:1/1),(max-width:820px) and (min-height:500px)"),wd=Cs(".film"),zn=Cs("canvas"),Mc=Rr(".step"),ki=Cs("dialog"),Ad=Mc.length-1,Tn=()=>Ar.dataset.theme,Is=null,nn=null,gc=!1,Sc=1,bc=1,Gi=1.75,Rs=0,_c=0,xc=0,vc=0,Tc=0,wc=0,Ja=0,$a=0,gi=null,Ac=!1,yc=0,Ka=1,Qa=0,Ed=0,Tr=0,Ya=0,Za=0,Md=0,Sd=!1,Rd=()=>Ke(scrollY/Ka)*Ad,wr=(t)=>{let e=Math.floor(t);return e+ii(Ke((t-e-0.25)/0.5))},X_=(t)=>{if(t===_c)return;Mc[_c].classList.remove("on"),Mc[t].classList.add("on"),_c=t},Er=()=>{Sc=zn.clientWidth,bc=zn.clientHeight,Ka=wd.offsetHeight-innerHeight,Is?.size(Sc,bc,Math.min(devicePixelRatio||1,Gi),Td.matches)},Cd=()=>{let t=Tn()==="dark";Cs("meta[name=theme-color]").content=t?"#14161c":"#e4e8ee",Cs(".mode").setAttribute("aria-label",t?"Switch to light mode":"Switch to dark mode")},bd=()=>{Ar.dataset.theme=Tn()==="dark"?"light":"dark";try{localStorage.setItem("theme",Tn())}catch{}Cd()};Cs(".mode").addEventListener("click",async(t)=>{if(gc)return;gc=!0,Ar.classList.add("switching");let e=t.currentTarget.getBoundingClientRect(),n=e.left+e.width/2,i=e.top+e.height/2,s=Math.hypot(Math.max(n,innerWidth-n),Math.max(i,innerHeight-i)),r="px at "+n+"px "+i+"px)";try{if(await Is?.load(Tn()==="dark"?"light":"dark").catch(()=>{}),mi.matches||!document.startViewTransition)bd();else{zn.style.viewTransitionName="stack";let a=Tn(),o=document.startViewTransition(()=>{bd(),nn={x:n,y:i,r:s,was:a,run:null}});o.ready.then(()=>{let l=Ar.animate({clipPath:["circle(0"+r,"circle("+s+r]},{duration:650,easing:"cubic-bezier(.5,0,.2,1)",fill:"both",pseudoElement:"::view-transition-new(root)"});if(nn)nn.run=l}).catch(()=>{}),await o.finished}}finally{nn=null,Is?.keep(Tn()),gc=!1,zn.style.viewTransitionName="",requestAnimationFrame(()=>Ar.classList.remove("switching"))}});function q_(t,e){if(t>0.5||nn||e<Ed+1500){Tr=Ya=0;return}if(Tr+=t,Ya++,Tr<0.7)return;let n=Tr/Ya;if(Tr=Ya=0,Sd)return;if(Za&&n>Za*0.93){Gi=Md,Sd=!0,Er();return}if(Za=0,n>0.021&&Math.min(devicePixelRatio,Gi)>0.83)Za=n,Md=Gi,Gi=Math.max(0.82,Math.min(devicePixelRatio,Gi)*0.8),Er()}function Id(t){requestAnimationFrame(Id);let e=Rd();if(X_(Math.round(e)),!Is||ki.open||!nn&&t-Qa>1500&&t-yc*1000<13)return;let n=t/1000,i=n-yc,s=Math.min(0.05,i);if(yc=n,q_(i,t),Rs=mi.matches?wr(e):Ue(Rs,wr(e),1-Math.exp(-7*s)),Math.abs(Rs-wr(e))<0.0002)Rs=wr(e);if(xc=Ue(xc,Tc,1-Math.exp(-5*s)),vc=Ue(vc,wc,1-Math.exp(-5*s)),!gi)Ja+=$a*s,$a*=Math.exp(-2.5*s),Ja*=Math.exp(-0.9*s);Is.draw({at:Rs,t:mi.matches?0:n,mx:mi.matches?0:xc,my:mi.matches?0:vc,turn:Ja,still:mi.matches,mouse:Ac&&!gi&&!mi.matches?[Tc,wc]:null,now:Tn(),was:nn?.was,ring:nn&&{x:nn.x,y:nn.y,r:nn.r*(nn.run?nn.run.effect.getComputedTiming().progress??1:0)}})}addEventListener("scroll",()=>{Qa=performance.now()},{passive:!0});addEventListener("resize",()=>{Ka=wd.offsetHeight-innerHeight});document.documentElement.addEventListener("pointerleave",()=>{Ac=!1});addEventListener("pointermove",(t)=>{if(t.pointerType==="mouse")Ac=!0,Tc=t.clientX/innerWidth*2-1,wc=t.clientY/innerHeight*2-1;if(Qa=t.timeStamp,!gi)return;let e=t.clientX-gi.x,n=Math.max(8,t.timeStamp-gi.t)/1000;Ja+=e*0.006,$a=Ke(e*0.006/n,-5,5),gi={x:t.clientX,t:t.timeStamp}},{passive:!0});zn.addEventListener("pointerdown",(t)=>{gi={x:t.clientX,t:t.timeStamp},$a=0,zn.setPointerCapture(t.pointerId),zn.classList.add("held")});for(let t of["pointerup","pointercancel"])addEventListener(t,()=>{gi=null,zn.classList.remove("held")});Rr("[data-to]").forEach((t)=>t.addEventListener("click",(e)=>{e.preventDefault(),scrollTo({top:Ka*t.dataset.to/Ad,behavior:mi.matches?"auto":"smooth"})}));Rr("[data-open]").forEach((t)=>t.addEventListener("click",()=>{ki.showModal(),ki.scrollTop=0}));Rr("[data-close]").forEach((t)=>t.addEventListener("click",()=>ki.close()));ki.addEventListener("click",(t)=>{if(t.target===ki)ki.close()});var Y_=new IntersectionObserver((t)=>t.forEach((e)=>e.isIntersecting&&e.target.classList.add("in")),{threshold:0.4});Rr(".bars").forEach((t)=>Y_.observe(t));Cd();Er();requestAnimationFrame(Id);(async()=>{try{await new Promise((i)=>setTimeout(i));let t=yd(zn,window.SHOTS,Math.min(screen.width,screen.height)<700),e=Tn();if(t.size(Sc,bc,Math.min(devicePixelRatio||1,Gi),Td.matches),await Promise.all([t.load(e),t.warm(e)]),Tn()!==e)await t.load(Tn());Is=t,Er(),Rs=wr(Rd()),Ed=Qa=performance.now(),new ResizeObserver(Er).observe(zn);let n=window.SHOTS[Tn()==="dark"?"light":"dark"];if(!n.startsWith("data:")&&!navigator.connection?.saveData)setTimeout(()=>fetch(n,{priority:"low"}).catch(()=>{}),2500)}catch(t){console.warn("3D is off:",t.message)}})();})();
