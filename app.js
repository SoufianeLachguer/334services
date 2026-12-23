(()=>{var Zh=0,fc=1,$h=2;var Fr=1,Jh=2,Ls=3,Ci=0,Yt=1,$n=2,Zi=0,Ds=1,pc=2,mc=3,gc=4,Kh=5;var $i=100,jh=101,Qh=102,eu=103,tu=104,nu=200,iu=201,su=202,ru=203,vc=204,_c=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,du=212,fu=213,pu=214,Ba=0,za=1,ka=2,ws=3,Ha=4,Va=5,Ga=6,Wa=7,Mo=0,mu=1,gu=2,Jn=0,xc=1,yc=2,Mc=3,Or=4,Sc=5,bc=6,Br=7;var wc=300,di=301,Pi=302,zr=303,kr=304,Xa=1e3,zn=1001,qa=1002,Lt=1003,So=1004;var Ec=1005;var an=1006,vu=1007;var Ji=1008;var cn=1009,Tc=1010,Ac=1011,Ns=1012,bo=1013,In=1014,gn=1015,Ln=1016,wo=1017,Eo=1018,Ki=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,Dn=1023,Hn=1026,Kn=1027,To=1028,Ao=1029,Ii=1030,Ro=1031;var Co=1033,Hr=33776,Vr=33777,Gr=33778,Wr=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Oo=37488,Bo=37489,Xr=37490,zo=37491,ko=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,$o=37817,Jo=37818,Ko=37819,jo=37820,Qo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,qr=36285,rl=36286;var rr=2300,Ya=2301,Fa=2302,ec=2303,tc=2400,nc=2401,ic=2402;var _u=3200;var Yr=0,xu=1,fi="",jt="srgb",ar="srgb-linear",or="linear",_t="srgb";var Oa=7680;var yu=519,Mu=512,Su=513,bu=514,Lc=515,wu=516,Eu=517,Dc=518,Nc=519,Tu=35044;var Uc="300 es",xn=2e3,Es=2001;function Xd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qd.Float16Array=Float16Array);function Yd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Au(){let n=lr("canvas");return n.style.display="block",n}var dh={},Ts=null;function Fc(...n){let e="THREE."+n.shift();Ts?Ts("log",e,...n):console.log(e,...n)}function Ru(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Ru(n);let e="THREE."+n.shift();if(Ts)Ts("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ye(...n){n=Ru(n);let e="THREE."+n.shift();if(Ts)Ts("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yn(...n){let e=n.join(" ");e in dh||(dh[e]=!0,Ze(...n))}function Cu(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Pu={[Ba]:Ba,[ka]:Ga,[Ha]:Ha,[ws]:Va,[za]:za,[Ga]:ka,[Wa]:Wa,[Va]:ws},Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,Za=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function ot(n,e,t){return Math.max(e,Math.min(t,n))}function Zd(n,e){return(n%e+e)%e}function Rl(n,e,t){return(1-t)*n+t*e}function al(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Oc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],m=i[s+3],p=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(m!==_||l!==p||c!==d||h!==g){let u=l*p+c*d+h*g+m*_;u<0&&(p=-p,d=-d,g=-g,_=-_,u=-u);let f=1-o;if(u<.9995){let M=Math.acos(u),T=Math.sin(M);f=Math.sin(f*M)/T,o=Math.sin(o*M)/T,l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,m=m*f+_*o}else{l=l*f+p*o,c=c*f+d*o,h=h*f+g*o,m=m*f+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=M,c*=M,h*=M,m*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=m}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],m=r[a],p=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*m+l*d-c*p,e[t+1]=l*g+h*p+c*m-o*d,e[t+2]=c*g+h*d+o*p-l*m,e[t+3]=h*g-o*m-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),m=o(r/2),p=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=p*h*m+c*d*g,this._y=c*d*m-p*h*g,this._z=c*h*g+p*d*m,this._w=c*h*m-p*d*g;break;case"YXZ":this._x=p*h*m+c*d*g,this._y=c*d*m-p*h*g,this._z=c*h*g-p*d*m,this._w=c*h*m+p*d*g;break;case"ZXY":this._x=p*h*m-c*d*g,this._y=c*d*m+p*h*g,this._z=c*h*g+p*d*m,this._w=c*h*m-p*d*g;break;case"ZYX":this._x=p*h*m-c*d*g,this._y=c*d*m+p*h*g,this._z=c*h*g-p*d*m,this._w=c*h*m+p*d*g;break;case"YZX":this._x=p*h*m+c*d*g,this._y=c*d*m+p*h*g,this._z=c*h*g-p*d*m,this._w=c*h*m-p*d*g;break;case"XZY":this._x=p*h*m-c*d*g,this._y=c*d*m-p*h*g,this._z=c*h*g+p*d*m,this._w=c*h*m+p*d*g;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],m=t[10],p=i+o+m;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>m){let d=2*Math.sqrt(1+i-o-m);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>m){let d=2*Math.sqrt(1+o-i-m);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+m-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),m=2*(r*i-a*t);return this.x=t+l*c+a*m-o*h,this.y=i+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new F,fh=new Gn,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],m=i[7],p=i[2],d=i[5],g=i[8],_=s[0],u=s[3],f=s[6],M=s[1],T=s[4],E=s[7],R=s[2],b=s[5],v=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*u+o*T+l*b,r[6]=a*f+o*E+l*v,r[1]=c*_+h*M+m*R,r[4]=c*u+h*T+m*b,r[7]=c*f+h*E+m*v,r[2]=p*_+d*M+g*R,r[5]=p*u+d*T+g*b,r[8]=p*f+d*E+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=h*a-o*c,p=o*l-h*r,d=c*r-a*l,g=t*m+i*p+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=m*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=p*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(e,t)),this}rotate(e){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-e)),this}translate(e,t){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new tt,ph=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kd(){let n={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ar]:{primaries:e,whitePoint:i,transfer:or,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:ph,fromXYZ:mh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}var dt=Kd();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var cs,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{cs===void 0&&(cs=lr("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(oi(t[i]/255)*255):t[i]=oi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jd=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Il(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$a.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Qd=0,Ll=new F,on=class n extends Vn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zn,s=zn,r=an,a=Ji,o=Dn,l=cn,c=n.DEFAULT_ANISOTROPY,h=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Us(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=wc;on.DEFAULT_ANISOTROPY=1;var Tt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],m=l[8],p=l[1],d=l[5],g=l[9],_=l[2],u=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(m-_)<.01&&Math.abs(g-u)<.01){if(Math.abs(h+p)<.1&&Math.abs(m+_)<.1&&Math.abs(g+u)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(d+1)/2,R=(f+1)/2,b=(h+p)/4,v=(m+_)/4,S=(g+u)/4;return T>E&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=v/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=b/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((u-g)*(u-g)+(m-_)*(m-_)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(u-g)/M,this.y=(m-_)/M,this.z=(p-h)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ot(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Vn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},cr=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var St=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,m,p,d,g,_,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,m,p,d,g,_,u)}set(e,t,i,s,r,a,o,l,c,h,m,p,d,g,_,u){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=m,f[14]=p,f[3]=d,f[7]=g,f[11]=_,f[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*h,d=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=-l*m,t[8]=c,t[1]=d+g*c,t[5]=p-_*c,t[9]=-o*l,t[2]=_-p*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let p=l*h,d=l*m,g=c*h,_=c*m;t[0]=p+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*m,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*h,d=l*m,g=c*h,_=c*m;t[0]=p-_*o,t[4]=-a*m,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*h,d=a*m,g=o*h,_=o*m;t[0]=l*h,t[4]=g*c-d,t[8]=p*c+_,t[1]=l*m,t[5]=_*c+p,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-p*m,t[8]=g*m+d,t[1]=m,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*m+g,t[10]=p-_*m}else if(e.order==="XZY"){let p=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-m,t[8]=c*h,t[1]=p*m+_,t[5]=a*h,t[9]=d*m-g,t[2]=g*m-d,t[6]=o*h,t[10]=_*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),_i.crossVectors(i,un),_i.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),_i.crossVectors(i,un)),_i.normalize(),aa.crossVectors(un,_i),s[0]=_i.x,s[4]=aa.x,s[8]=un.x,s[1]=_i.y,s[5]=aa.y,s[9]=un.y,s[2]=_i.z,s[6]=aa.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],m=i[5],p=i[9],d=i[13],g=i[2],_=i[6],u=i[10],f=i[14],M=i[3],T=i[7],E=i[11],R=i[15],b=s[0],v=s[4],S=s[8],D=s[12],A=s[1],I=s[5],O=s[9],L=s[13],B=s[2],k=s[6],q=s[10],z=s[14],Y=s[3],V=s[7],J=s[11],he=s[15];return r[0]=a*b+o*A+l*B+c*Y,r[4]=a*v+o*I+l*k+c*V,r[8]=a*S+o*O+l*q+c*J,r[12]=a*D+o*L+l*z+c*he,r[1]=h*b+m*A+p*B+d*Y,r[5]=h*v+m*I+p*k+d*V,r[9]=h*S+m*O+p*q+d*J,r[13]=h*D+m*L+p*z+d*he,r[2]=g*b+_*A+u*B+f*Y,r[6]=g*v+_*I+u*k+f*V,r[10]=g*S+_*O+u*q+f*J,r[14]=g*D+_*L+u*z+f*he,r[3]=M*b+T*A+E*B+R*Y,r[7]=M*v+T*I+E*k+R*V,r[11]=M*S+T*O+E*q+R*J,r[15]=M*D+T*L+E*z+R*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],m=e[6],p=e[10],d=e[14],g=e[3],_=e[7],u=e[11],f=e[15],M=l*d-c*p,T=o*d-c*m,E=o*p-l*m,R=a*d-c*h,b=a*p-l*h,v=a*m-o*h;return t*(_*M-u*T+f*E)-i*(g*M-u*R+f*b)+s*(g*T-_*R+f*v)-r*(g*E-_*b+u*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],m=e[9],p=e[10],d=e[11],g=e[12],_=e[13],u=e[14],f=e[15],M=t*o-i*a,T=t*l-s*a,E=t*c-r*a,R=i*l-s*o,b=i*c-r*o,v=s*c-r*l,S=h*_-m*g,D=h*u-p*g,A=h*f-d*g,I=m*u-p*_,O=m*f-d*_,L=p*f-d*u,B=M*L-T*O+E*I+R*A-b*D+v*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/B;return e[0]=(o*L-l*O+c*I)*k,e[1]=(s*O-i*L-r*I)*k,e[2]=(_*v-u*b+f*R)*k,e[3]=(p*b-m*v-d*R)*k,e[4]=(l*A-a*L-c*D)*k,e[5]=(t*L-s*A+r*D)*k,e[6]=(u*E-g*v-f*T)*k,e[7]=(h*v-p*E+d*T)*k,e[8]=(a*O-o*A+c*S)*k,e[9]=(i*A-t*O-r*S)*k,e[10]=(g*b-_*E+f*M)*k,e[11]=(m*E-h*b-d*M)*k,e[12]=(o*D-a*I-l*S)*k,e[13]=(t*I-i*D+s*S)*k,e[14]=(_*T-g*R-u*M)*k,e[15]=(h*R-m*T+p*M)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,m=o+o,p=r*c,d=r*h,g=r*m,_=a*h,u=a*m,f=o*m,M=l*c,T=l*h,E=l*m,R=i.x,b=i.y,v=i.z;return s[0]=(1-(_+f))*R,s[1]=(d+E)*R,s[2]=(g-T)*R,s[3]=0,s[4]=(d-E)*b,s[5]=(1-(p+f))*b,s[6]=(u+M)*b,s[7]=0,s[8]=(g+T)*v,s[9]=(u-M)*v,s[10]=(1-(p+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,m=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=m,En.elements[9]*=m,En.elements[10]*=m,t.setFromRotationMatrix(En),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=xn,l=!1){let c=this.elements,h=2*r/(t-e),m=2*r/(i-s),p=(t+e)/(t-e),d=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===xn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Es)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=xn,l=!1){let c=this.elements,h=2/(t-e),m=2/(i-s),p=-(t+e)/(t-e),d=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===xn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Es)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},hs=new F,En=new St,ef=new F(0,0,0),tf=new F(1,1,1),_i=new F,aa=new F,un=new F,gh=new St,vh=new Gn,Wn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],p=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vh.setFromEuler(this),this.setFromQuaternion(vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nf=0,_h=new F,us=new Gn,ni=new St,oa=new F,Js=new F,sf=new F,rf=new Gn,xh=new F(1,0,0),yh=new F(0,1,0),Mh=new F(0,0,1),Sh={type:"added"},af={type:"removed"},ds={type:"childadded",child:null},Dl={type:"childremoved",child:null},Nl=!0,Ul=!0,Gt=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Wn,i=new Gn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new tt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Nl,this.matrixWorldAutoUpdate=Ul,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(xh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(Mh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(Mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(Js,oa,this.up):ni.lookAt(oa,Js,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ni),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sh),ds.child=e,this.dispatchEvent(ds),ds.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(af),Dl.child=e,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),m=a(e.shapes),p=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),m.length>0&&(i.shapes=m),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ul=e}};Gt.DEFAULT_UP=new F(0,1,0);var Qt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let u=t.getJointPose(_,i),f=this._getHandJoint(c,_);u!==null&&(f.matrix.fromArray(u.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=u.radius),f.visible=u!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=h.position.distanceTo(m.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(of)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function Fl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Zd(e,1),t=ot(t,0,1),i=ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Fl(a,r,e+1/3),this.g=Fl(a,r,e),this.b=Fl(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=Iu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return dt.workingToColorSpace(Kt.copy(this),e),Math.round(ot(Kt.r*255,0,255))*65536+Math.round(ot(Kt.g*255,0,255))*256+Math.round(ot(Kt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case i:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-i)/m+2;break;case r:l=(i-s)/m+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=jt){dt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(Bi),Tn.s===0&&(Tn.h=Bi.h),Bi.s===0&&(Bi.h=Tn.h);let i=Rl(Tn.h,Bi.h,t),s=Rl(Tn.s,Bi.s,t),r=Rl(Tn.l,Bi.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new it;it.NAMES=Iu;var li=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},An=new F,ii=new F,Ol=new F,si=new F,fs=new F,ps=new F,bh=new F,Bl=new F,zl=new F,kl=new F,Hl=new Tt,Vl=new Tt,Gl=new Tt,ur=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){An.subVectors(s,t),ii.subVectors(i,t),Ol.subVectors(e,t);let a=An.dot(An),o=An.dot(ii),l=An.dot(Ol),c=ii.dot(ii),h=ii.dot(Ol),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,d=(c*l-o*h)*p,g=(a*h-o*l)*p;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Hl.setScalar(0),Vl.setScalar(0),Gl.setScalar(0),Hl.fromBufferAttribute(e,t),Vl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Vl,r.y),a.addScaledVector(Gl,r.z),a}static isFrontFacing(e,t,i,s){return An.subVectors(i,t),ii.subVectors(e,t),An.cross(ii).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),An.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,i),ps.subVectors(r,i),Bl.subVectors(e,i);let l=fs.dot(Bl),c=ps.dot(Bl);if(l<=0&&c<=0)return t.copy(i);zl.subVectors(e,s);let h=fs.dot(zl),m=ps.dot(zl);if(h>=0&&m<=h)return t.copy(s);let p=l*m-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(fs,a);kl.subVectors(e,r);let d=fs.dot(kl),g=ps.dot(kl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ps,o);let u=h*g-d*m;if(u<=0&&m-h>=0&&d-g>=0)return bh.subVectors(r,s),o=(m-h)/(m-h+(d-g)),t.copy(s).addScaledVector(bh,o);let f=1/(u+_+p);return a=_*f,o=p*f,t.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),la.copy(i.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),ca.subVectors(this.max,Ks),ms.subVectors(e.a,Ks),gs.subVectors(e.b,Ks),vs.subVectors(e.c,Ks),!Wl(lf,ms,gs,vs,ca)))return!1;xi.subVectors(gs,ms),yi.subVectors(vs,gs),zi.subVectors(ms,vs);let t=[0,-xi.z,xi.y,0,-yi.z,yi.y,0,-zi.z,zi.y,xi.z,0,-xi.x,yi.z,0,-yi.x,zi.z,0,-zi.x,-xi.y,xi.x,0,-yi.y,yi.x,0,-zi.y,zi.x,0];return Wl(t,ms,gs,vs,ca)?(ha.crossVectors(xi,yi),t=[ha.x,ha.y,ha.z],Wl(t,ms,gs,vs,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new F,new F,new F,new F,new F,new F,new F,new F],Rn=new F,la=new Xn,ms=new F,gs=new F,vs=new F,xi=new F,yi=new F,zi=new F,Ks=new F,ca=new F,ha=new F,ki=new F,lf=[1,0,0,0,1,0,0,0,1];function Wl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ki.fromArray(n,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ft=new F,ua=new me,cf=0,en=class extends Vn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}};var dr=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fr=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},hf=new Xn,js=new F,Xl=new F,ci=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Xl)),this.expandByPoint(js.copy(e.center).sub(Xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uf=0,_n=new St,ql=new Gt,_s=new F,dn=new Xn,Qs=new Xn,On=new F,da=new F,fa=new F,Wt=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?fr:dr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return ql.lookAt(e),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,dn.min),fa.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(dn.min,Qs.min),fa.addVectors(dn.max,Qs.max),dn.expandByPoint(da),dn.expandByPoint(fa)):(dn.expandByPoint(Qs.min),dn.expandByPoint(Qs.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)On.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(On));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)On.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),On.add(_s)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new F,l[D]=new F;let h=new F,m=new F,p=new F,d=new me,g=new me,_=new me,u=new F,f=new F;function M(D,A,I){c[D]=c[A]=c[I]=1,h.fromBufferAttribute(i,D),m.fromBufferAttribute(i,A),p.fromBufferAttribute(i,I),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,I),m.sub(h),p.sub(h),g.sub(d),_.sub(d);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(u.copy(m).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(O),f.copy(p).multiplyScalar(g.x).addScaledVector(m,-_.x).multiplyScalar(O),o[D].add(u),o[A].add(u),o[I].add(u),l[D].add(f),l[A].add(f),l[I].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,A=T.length;D<A;++D){let I=T[D],O=I.start,L=I.count;for(let B=O,k=Math.min(e.count,O+L);B<k;B+=3)M(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new F,R=new F,b=new F,v=new F;function S(D){b.fromBufferAttribute(s,D),v.copy(b);let A=o[D];E.copy(A),E.sub(b.multiplyScalar(b.dot(A))).normalize(),E.lengthSq()===0&&(Math.abs(v.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(v,E).normalize()),R.crossVectors(v,A);let O=R.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,O)}for(let D=0,A=i.count;D<A;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,m=new F;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),_=e.getX(p+1),u=e.getX(p+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,u),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,u),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(u,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,m=o.normalized,p=new c.constructor(l.length*h),d=0,g=0;for(let _=0,u=l.length;_<u;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let f=0;f<h;f++)p[g++]=c[d++]}return new en(p,h,m)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let p=c[h],d=e(p,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,p=c.length;m<p;m++){let d=c[m];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],m=r[c];for(let p=0,d=m.length;p<d;p++)h.push(m[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yl=new F,df=new F,ff=new tt,Cn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yl.subVectors(i,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ff.getNormalMatrix(e),s=this.coplanarPoint(Yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pf=0,qn=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ds,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=_c,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Cn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ai=new F,Zl=new F,pa=new F,ma=new F,pr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Zl.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),ma.copy(this.origin).sub(Zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-a*a),m,p,d,g;if(h>0)if(m=a*l-o,p=a*o-l,g=r*h,m>=0)if(p>=-g)if(p<=g){let _=1/h;m*=_,p*=_,d=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*l)+c;else p<=-g?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+c):p<=g?(m=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),d=-m*m+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Zl).addScaledVector(pa,p),d}intersectSphere(e,t){if(e.radius<0)return null;ai.subVectors(e.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=e.x-a.x,p=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,u=t.z-a.z,f=i.x-a.x,M=i.y-a.y,T=i.z-a.z,E=Math.abs(l),R=Math.abs(c),b=Math.abs(h),v,S,D,A,I,O,L,B,k,q,z,Y;if(E>=R&&E>=b?(D=l,O=m,k=g,Y=f,l>=0?(v=c,S=h,A=p,I=d,L=_,B=u,q=M,z=T):(v=h,S=c,A=d,I=p,L=u,B=_,q=T,z=M)):R>=b?(D=c,O=p,k=_,Y=M,c>=0?(v=h,S=l,A=d,I=m,L=u,B=g,q=T,z=f):(v=l,S=h,A=m,I=d,L=g,B=u,q=f,z=T)):(D=h,O=d,k=u,Y=T,h>=0?(v=l,S=c,A=m,I=p,L=g,B=_,q=f,z=M):(v=c,S=l,A=p,I=m,L=_,B=g,q=M,z=f)),D===0)return null;let V=v/D,J=S/D,he=1/D,Se=A-V*O,Ne=I-J*O,Z=L-V*k,ve=B-J*k,Re=q-V*Y,ne=z-J*Y,te=Re*ve-ne*Z,de=Se*ne-Ne*Re,Je=Z*Ne-ve*Se;if(s){if(te<0||de<0||Je<0)return null}else if((te<0||de<0||Je<0)&&(te>0||de>0||Je>0))return null;let Ce=te+de+Je;if(Ce===0)return null;let ke=he*(te*O+de*k+Je*Y);return(Ce>0?ke<0:ke>0)?null:this.at(ke/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Mo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wh=new St,Hi=new pr,ga=new ci,Eh=new F,va=new F,_a=new F,xa=new F,Th=new F,Ah=new F,Rh=new F,ya=new me,Ma=new me,Sa=new me,$l=new Tt,ba=new Tt,Ch=new F,wa=new F,st=class extends Gt{constructor(e=new Wt,t=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ba.setScalar(0);for(let c=0,h=a.length;c<h;c++){let m=l[c];m!==0&&($l.fromBufferAttribute(a[c],t),o?ba.addScaledVector($l,m):ba.addScaledVector($l.sub(i),m))}i.add(ba)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Hi.copy(e.ray).recast(e.near),!(ga.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ga,Eh)===null||Hi.origin.distanceToSquared(Eh)>(e.far-e.near)**2))&&(wh.copy(r).invert(),Hi.copy(e.ray).applyMatrix4(wh),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,p=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let u=p[g],f=a[u.materialIndex],M=Math.max(u.start,d.start),T=Math.min(o.count,Math.min(u.start+u.count,d.start+d.count));for(let E=M,R=T;E<R;E+=3){let b=o.getX(E),v=o.getX(E+1),S=o.getX(E+2);s=Ea(this,f,e,i,c,h,m,b,v,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let u=g,f=_;u<f;u+=3){let M=o.getX(u),T=o.getX(u+1),E=o.getX(u+2);s=Ea(this,a,e,i,c,h,m,M,T,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){let u=p[g],f=a[u.materialIndex],M=Math.max(u.start,d.start),T=Math.min(l.count,Math.min(u.start+u.count,d.start+d.count));for(let E=M,R=T;E<R;E+=3){let b=E,v=E+1,S=E+2;s=Ea(this,f,e,i,c,h,m,b,v,S),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let u=g,f=_;u<f;u+=3){let M=u,T=u+1,E=u+2;s=Ea(this,a,e,i,c,h,m,M,T,E),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}};function mf(n,e,t,i,s,r,a,o){let l;if(e.side===Yt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ci,o),l===null)return null;wa.copy(o),wa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:n}}function Ea(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,va),n.getVertexAttribute("position",l,_a),n.getVertexAttribute("position",c,xa);let h=mf(n,e,t,i,va,_a,xa,Ch);if(h){let m=new F;ur.getBarycoord(Ch,va,_a,xa,m),s&&(n.getVertexAttribute("uv",o,ya),n.getVertexAttribute("uv",l,Ma),n.getVertexAttribute("uv",c,Sa),h.uv=new me().addScaledVector(ya,m.x).addScaledVector(Ma,m.y).addScaledVector(Sa,m.z)),r&&(n.getVertexAttribute("uv1",o,ya),n.getVertexAttribute("uv1",l,Ma),n.getVertexAttribute("uv1",c,Sa),h.uv1=new me().addScaledVector(ya,m.x).addScaledVector(Ma,m.y).addScaledVector(Sa,m.z)),a&&(n.getVertexAttribute("normal",o,Th),n.getVertexAttribute("normal",l,Ah),n.getVertexAttribute("normal",c,Rh),h.normal=new F().addScaledVector(Th,m.x).addScaledVector(Ah,m.y).addScaledVector(Rh,m.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new F,materialIndex:0};ur.getNormal(va,_a,xa,p.normal),h.face=p,h.barycoord=m}return h}var mr=class extends on{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Lt,h=Lt,m,p){super(null,a,o,l,c,h,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new St,Ph=new St,Ta=[],Ih=new Xn,gf=new St,er=new st,tr=new ci,Gi=class extends st{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),Ih.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(Ih)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),tr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(i),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Ph.multiplyMatrices(i,xs),er.matrixWorld=Ph,er.raycast(e,Ta);for(let a=0,o=Ta.length;a<o;a++){let l=Ta[a];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mr(new Float32Array(s*this.count),s,this.count,To,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new ci,vf=new me(.5,.5),Aa=new F,Si=class{constructor(e=new Cn,t=new Cn,i=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],p=r[6],d=r[7],g=r[8],_=r[9],u=r[10],f=r[11],M=r[12],T=r[13],E=r[14],R=r[15];if(s[0].setComponents(c-a,d-h,f-g,R-M).normalize(),s[1].setComponents(c+a,d+h,f+g,R+M).normalize(),s[2].setComponents(c+o,d+m,f+_,R+T).normalize(),s[3].setComponents(c-o,d-m,f-_,R-T).normalize(),i)s[4].setComponents(l,p,u,E).normalize(),s[5].setComponents(c-l,d-p,f-u,R-E).normalize();else if(s[4].setComponents(c-l,d-p,f-u,R-E).normalize(),t===xn)s[5].setComponents(c+l,d+p,f+u,R+E).normalize();else if(t===Es)s[5].setComponents(l,p,u,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=vf.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lh=new St,ja=class n{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Si),i[s].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Qa=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dh=new St,sc=new pr,Ra=new ci,Ca=new F,bi=class extends Gt{constructor(e=new Wt,t=new Qa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Dh.copy(s).invert(),sc.copy(e.ray).applyMatrix4(Dh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,m=i.attributes.position;if(c!==null){let p=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=p,_=d;g<_;g++){let u=c.getX(g);Ca.fromBufferAttribute(m,u),Nh(Ca,u,l,s,e,t,this)}}else{let p=Math.max(0,a.start),d=Math.min(m.count,a.start+a.count);for(let g=p,_=d;g<_;g++)Ca.fromBufferAttribute(m,g),Nh(Ca,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nh(n,e,t,i,s,r,a){let o=sc.distanceSqToPoint(n);if(o<t){let l=new F;sc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vr=class extends on{constructor(e=[],t=di,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends on{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends on{constructor(e,t,i=In,s,r,a,o=Lt,l=Lt,c,h=Hn,m=1){if(h!==Hn&&h!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_r=class extends hi{constructor(e,t=In,i=di,s,r,a=Lt,o=Lt,l,c=Hn){let h={width:e,height:e,depth:1},m=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class n extends Wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],p=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(m,2));function g(_,u,f,M,T,E,R,b,v,S,D){let A=E/v,I=R/S,O=E/2,L=R/2,B=b/2,k=v+1,q=S+1,z=0,Y=0,V=new F;for(let J=0;J<q;J++){let he=J*I-L;for(let Se=0;Se<k;Se++){let Ne=Se*A-O;V[_]=Ne*M,V[u]=he*T,V[f]=B,c.push(V.x,V.y,V.z),V[_]=0,V[u]=0,V[f]=b>0?1:-1,h.push(V.x,V.y,V.z),m.push(Se/v),m.push(1-J/S),z+=1}}for(let J=0;J<S;J++)for(let he=0;he<v;he++){let Se=p+he+k*J,Ne=p+he+k*(J+1),Z=p+(he+1)+k*(J+1),ve=p+(he+1)+k*J;l.push(Se,Ne,ve),l.push(Ne,Z,ve),Y+=6}o.addGroup(d,Y,D),d+=Y,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yr=class n extends Wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],p=[],d=[],g=0,_=[],u=i/2,f=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(d,2));function M(){let E=new F,R=new F,b=0,v=(t-e)/i;for(let S=0;S<=r;S++){let D=[],A=S/r,I=A*(t-e)+e;for(let O=0;O<=s;O++){let L=O/s,B=L*l+o,k=Math.sin(B),q=Math.cos(B);R.x=I*k,R.y=-A*i+u,R.z=I*q,m.push(R.x,R.y,R.z),E.set(k,v,q).normalize(),p.push(E.x,E.y,E.z),d.push(L,1-A),D.push(g++)}_.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let A=_[D][S],I=_[D+1][S],O=_[D+1][S+1],L=_[D][S+1];(e>0||D!==0)&&(h.push(A,I,L),b+=3),(t>0||D!==r-1)&&(h.push(I,O,L),b+=3)}c.addGroup(f,b,0),f+=b}function T(E){let R=g,b=new me,v=new F,S=0,D=E===!0?e:t,A=E===!0?1:-1;for(let O=1;O<=s;O++)m.push(0,u*A,0),p.push(0,A,0),d.push(.5,.5),g++;let I=g;for(let O=0;O<=s;O++){let B=O/s*l+o,k=Math.cos(B),q=Math.sin(B);v.x=D*q,v.y=u*A,v.z=D*k,m.push(v.x,v.y,v.z),p.push(0,A,0),b.x=k*.5+.5,b.y=q*.5*A+.5,d.push(b.x,b.y),g++}for(let O=0;O<s;O++){let L=R+O,B=I+O;E===!0?h.push(B,B+1,L):h.push(B+1,B,L),S+=3}c.addGroup(f,S,E===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],p=i[s+1]-h,d=(a-h)/p;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],a=[],o=new F,l=new St;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),m<=c&&(c=m,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cs=class extends pn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*m+this.aX,c=p*m+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},eo=class extends Cs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+m)+(l-o)/m;p*=h,d*=h,s(a,o,p,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Uh=new F,Fh=new F,Jl=new Bc,Kl=new Bc,jl=new Bc,to=class extends pn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),c=Fh);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(p),d),u=Math.pow(p.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),u<1e-4&&(u=_),Jl.initNonuniformCatmullRom(c.x,m.x,p.x,h.x,g,_,u),Kl.initNonuniformCatmullRom(c.y,m.y,p.y,h.y,g,_,u),jl.initNonuniformCatmullRom(c.z,m.z,p.z,h.z,g,_,u)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,m.x,p.x,h.x,this.tension),Kl.initCatmullRom(c.y,m.y,p.y,h.y,this.tension),jl.initCatmullRom(c.z,m.z,p.z,h.z,this.tension));return i.set(Jl.calc(l),Kl.calc(l),jl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Oh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function _f(n,e){let t=1-n;return t*t*e}function xf(n,e){return 2*(1-n)*n*e}function yf(n,e){return n*n*e}function ir(n,e,t,i){return _f(n,e)+xf(n,t)+yf(n,i)}function Mf(n,e){let t=1-n;return t*t*t*e}function Sf(n,e){let t=1-n;return 3*t*t*n*e}function bf(n,e){return 3*(1-n)*n*n*e}function wf(n,e){return n*n*n*e}function sr(n,e,t,i,s){return Mf(n,e)+Sf(n,t)+bf(n,i)+wf(n,s)}var Mr=class extends pn{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},no=class extends pn{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(sr(e,s.x,r.x,a.x,o.x),sr(e,s.y,r.y,a.y,o.y),sr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends pn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends pn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},br=class extends pn{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends pn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ir(e,s.x,r.x,a.x),ir(e,s.y,r.y,a.y),ir(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wr=class extends pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return i.set(Oh(o,l.x,c.x,h.x,m.x),Oh(o,l.y,c.y,h.y,m.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:eo,CatmullRomCurve3:to,CubicBezierCurve:Mr,CubicBezierCurve3:no,EllipseCurve:Cs,LineCurve:Sr,LineCurve3:io,QuadraticBezierCurve:br,QuadraticBezierCurve3:so,SplineCurve:wr}),ro=class extends pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Er=class extends ro{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Sr(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new br(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Mr(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Cs(e,t,i,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pn=class extends Er{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Er().fromJSON(s))}return this}};function Ef(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Lu(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Pf(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let h=o,m=l;for(let p=t;p<s;p+=t){let d=n[p],g=n[p+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>m&&(m=g)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return Tr(r,a,t,o,l,c,0),a}function Lu(n,e,t,i,s){let r;if(s===Hf(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Bh(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Bh(a/i|0,n[a],n[a+1],r);return r&&Ps(r,r.next)&&(Rr(r),r=r.next),r}function Xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ps(t,t.next)||It(t.prev,t,t.next)===0)){if(Rr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Tr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Uf(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Af(n,i,s,r):Tf(n)){e.push(l.i,n.i,c.i),Rr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Rf(Xi(n),e),Tr(n,e,t,i,s,r,2)):a===2&&Cf(n,e,t,i,s,r):Tr(Xi(n),e,t,i,s,r,1);break}}}function Tf(n){let e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),m=Math.min(o,l,c),p=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=m&&g.y<=d&&nr(s,o,r,l,a,c,g.x,g.y)&&It(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Af(n,e,t,i){let s=n.prev,r=n,a=n.next;if(It(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,p=a.y,d=Math.min(o,l,c),g=Math.min(h,m,p),_=Math.max(o,l,c),u=Math.max(h,m,p),f=ac(d,g,e,t,i),M=ac(_,u,e,t,i),T=n.prevZ,E=n.nextZ;for(;T&&T.z>=f&&E&&E.z<=M;){if(T.x>=d&&T.x<=_&&T.y>=g&&T.y<=u&&T!==s&&T!==a&&nr(o,h,l,m,c,p,T.x,T.y)&&It(T.prev,T,T.next)>=0||(T=T.prevZ,E.x>=d&&E.x<=_&&E.y>=g&&E.y<=u&&E!==s&&E!==a&&nr(o,h,l,m,c,p,E.x,E.y)&&It(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;T&&T.z>=f;){if(T.x>=d&&T.x<=_&&T.y>=g&&T.y<=u&&T!==s&&T!==a&&nr(o,h,l,m,c,p,T.x,T.y)&&It(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;E&&E.z<=M;){if(E.x>=d&&E.x<=_&&E.y>=g&&E.y<=u&&E!==s&&E!==a&&nr(o,h,l,m,c,p,E.x,E.y)&&It(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Rf(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Ps(i,s)&&Nu(i,t,t.next,s)&&Ar(i,s)&&Ar(s,i)&&(e.push(i.i,t.i,s.i),Rr(t),Rr(t.next),t=n=s),t=t.next}while(t!==n);return Xi(t)}function Cf(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bf(a,o)){let l=Uu(a,o);a=Xi(a,a.next),l=Xi(l,l.next),Tr(a,e,t,i,s,r,0),Tr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pf(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Lu(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Of(c))}s.sort(If);for(let r=0;r<s.length;r++)t=Lf(s[r],t);return t}function If(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lf(n,e){let t=Df(n,e);if(!t)return e;let i=Uu(t,n);return Xi(i,i.next),Xi(t,t.next)}function Df(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Ps(n,t))return t;do{if(Ps(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let m=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(m<=i&&m>r&&(r=m,a=t.x<t.next.x?t:t.next,m===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Du(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let m=Math.abs(s-t.y)/(i-t.x);Ar(t,n)&&(m<h||m===h&&(t.x>a.x||t.x===a.x&&Nf(a,t)))&&(a=t,h=m)}t=t.next}while(t!==o);return a}function Nf(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function Uf(n,e,t,i){let s=n;do s.z===0&&(s.z=ac(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ff(s)}function Ff(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ac(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Of(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Du(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function nr(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Du(n,e,t,i,s,r,a,o)}function Bf(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!zf(n,e)&&(Ar(n,e)&&Ar(e,n)&&kf(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||Ps(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ps(n,e){return n.x===e.x&&n.y===e.y}function Nu(n,e,t,i){let s=Ia(It(n,e,t)),r=Ia(It(n,e,i)),a=Ia(It(t,i,n)),o=Ia(It(t,i,e));return!!(s!==r&&a!==o||s===0&&Pa(n,t,e)||r===0&&Pa(n,i,e)||a===0&&Pa(t,n,i)||o===0&&Pa(t,e,i))}function Pa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ia(n){return n>0?1:n<0?-1:0}function zf(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ar(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function kf(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uu(n,e){let t=oc(n.i,n.x,n.y),i=oc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Bh(n,e,t,i){let s=oc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function oc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hf(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var lc=class{static triangulate(e,t,i=2){return Ef(e,t,i)}},kn=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];zh(e),kh(i,e);let a=e.length;t.forEach(zh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,kh(i,t[l]);let o=lc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var wi=class n extends Wt{constructor(e=new Pn([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,u=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Vf,T,E=!1,R,b,v,S;if(f){T=f.getSpacedPoints(h),E=!0,p=!1;let $=f.isCatmullRomCurve3?f.closed:!1;R=f.computeFrenetFrames(h,$),b=new F,v=new F,S=new F}p||(u=0,d=0,g=0,_=0);let D=o.extractPoints(c),A=D.shape,I=D.holes;!kn.isClockWise(A)&&(A=A.reverse());for(let $=0,le=I.length;$<le;$++){let ae=I[$];kn.isClockWise(ae)&&(I[$]=ae.reverse())}function L($){let ae=10000000000000001e-36,Te=$[0];for(let fe=1;fe<=$.length;fe++){let Be=fe%$.length,Ae=$[Be],Ve=Ae.x-Te.x,We=Ae.y-Te.y,qe=Ve*Ve+We*We,P=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(Te.x),Math.abs(Te.y)),ft=ae*P*P;if(qe<=ft){$.splice(Be,1),fe--;continue}Te=Ae}}L(A),I.forEach(L);let B=I.length,k=A;for(let $=0;$<B;$++){let le=I[$];A=A.concat(le)}function q($,le,ae){return le||Ye("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(le,ae)}let z=A.length;function Y($,le,ae){let Te,fe,Be,Ae=$.x-le.x,Ve=$.y-le.y,We=ae.x-$.x,qe=ae.y-$.y,P=Ae*Ae+Ve*Ve,ft=Ae*qe-Ve*We;if(Math.abs(ft)>Number.EPSILON){let je=Math.sqrt(P),ct=Math.sqrt(We*We+qe*qe),pe=le.x-Ve/je,bt=le.y+Ae/je,se=ae.x-qe/ct,xe=ae.y+We/ct,w=((se-pe)*qe-(xe-bt)*We)/(Ae*qe-Ve*We);Te=pe+Ae*w-$.x,fe=bt+Ve*w-$.y;let x=Te*Te+fe*fe;if(x<=2)return new me(Te,fe);Be=Math.sqrt(x/2)}else{let je=!1;Ae>Number.EPSILON?We>Number.EPSILON&&(je=!0):Ae<-Number.EPSILON?We<-Number.EPSILON&&(je=!0):Math.sign(Ve)===Math.sign(qe)&&(je=!0),je?(Te=-Ve,fe=Ae,Be=Math.sqrt(P)):(Te=Ae,fe=Ve,Be=Math.sqrt(P/2))}return new me(Te/Be,fe/Be)}let V=[];for(let $=0,le=k.length,ae=le-1,Te=$+1;$<le;$++,ae++,Te++)ae===le&&(ae=0),Te===le&&(Te=0),V[$]=Y(k[$],k[ae],k[Te]);let J=[],he,Se=V.concat();for(let $=0,le=B;$<le;$++){let ae=I[$];he=[];for(let Te=0,fe=ae.length,Be=fe-1,Ae=Te+1;Te<fe;Te++,Be++,Ae++)Be===fe&&(Be=0),Ae===fe&&(Ae=0),he[Te]=Y(ae[Te],ae[Be],ae[Ae]);J.push(he),Se=Se.concat(he)}let Ne;if(u===0)Ne=kn.triangulateShape(k,I);else{let $=[],le=[];for(let ae=0;ae<u;ae++){let Te=ae/u,fe=d*Math.cos(Te*Math.PI/2),Be=g*Math.sin(Te*Math.PI/2)+_;for(let Ae=0,Ve=k.length;Ae<Ve;Ae++){let We=q(k[Ae],V[Ae],Be);de(We.x,We.y,-fe),Te===0&&$.push(We)}for(let Ae=0,Ve=B;Ae<Ve;Ae++){let We=I[Ae];he=J[Ae];let qe=[];for(let P=0,ft=We.length;P<ft;P++){let je=q(We[P],he[P],Be);de(je.x,je.y,-fe),Te===0&&qe.push(je)}Te===0&&le.push(qe)}}Ne=kn.triangulateShape($,le)}let Z=Ne.length,ve=g+_;for(let $=0;$<z;$++){let le=p?q(A[$],Se[$],ve):A[$];E?(v.copy(R.normals[0]).multiplyScalar(le.x),b.copy(R.binormals[0]).multiplyScalar(le.y),S.copy(T[0]).add(v).add(b),de(S.x,S.y,S.z)):de(le.x,le.y,0)}for(let $=1;$<=h;$++)for(let le=0;le<z;le++){let ae=p?q(A[le],Se[le],ve):A[le];E?(v.copy(R.normals[$]).multiplyScalar(ae.x),b.copy(R.binormals[$]).multiplyScalar(ae.y),S.copy(T[$]).add(v).add(b),de(S.x,S.y,S.z)):de(ae.x,ae.y,m/h*$)}for(let $=u-1;$>=0;$--){let le=$/u,ae=d*Math.cos(le*Math.PI/2),Te=g*Math.sin(le*Math.PI/2)+_;for(let fe=0,Be=k.length;fe<Be;fe++){let Ae=q(k[fe],V[fe],Te);de(Ae.x,Ae.y,m+ae)}for(let fe=0,Be=I.length;fe<Be;fe++){let Ae=I[fe];he=J[fe];for(let Ve=0,We=Ae.length;Ve<We;Ve++){let qe=q(Ae[Ve],he[Ve],Te);E?de(qe.x,qe.y+T[h-1].y,T[h-1].x+ae):de(qe.x,qe.y,m+ae)}}}Re(),ne();function Re(){let $=s.length/3;if(p){let le=0,ae=z*le;for(let Te=0;Te<Z;Te++){let fe=Ne[Te];Je(fe[2]+ae,fe[1]+ae,fe[0]+ae)}le=h+u*2,ae=z*le;for(let Te=0;Te<Z;Te++){let fe=Ne[Te];Je(fe[0]+ae,fe[1]+ae,fe[2]+ae)}}else{for(let le=0;le<Z;le++){let ae=Ne[le];Je(ae[2],ae[1],ae[0])}for(let le=0;le<Z;le++){let ae=Ne[le];Je(ae[0]+z*h,ae[1]+z*h,ae[2]+z*h)}}i.addGroup($,s.length/3-$,0)}function ne(){let $=s.length/3,le=0;te(k,le),le+=k.length;for(let ae=0,Te=I.length;ae<Te;ae++){let fe=I[ae];te(fe,le),le+=fe.length}i.addGroup($,s.length/3-$,1)}function te($,le){let ae=$.length;for(;--ae>=0;){let Te=ae,fe=ae-1;fe<0&&(fe=$.length-1);for(let Be=0,Ae=h+u*2;Be<Ae;Be++){let Ve=z*Be,We=z*(Be+1),qe=le+Te+Ve,P=le+fe+Ve,ft=le+fe+We,je=le+Te+We;Ce(qe,P,ft,je)}}}function de($,le,ae){l.push($),l.push(le),l.push(ae)}function Je($,le,ae){ke($),ke(le),ke(ae);let Te=s.length/3,fe=M.generateTopUV(i,s,Te-3,Te-2,Te-1);Ke(fe[0]),Ke(fe[1]),Ke(fe[2])}function Ce($,le,ae,Te){ke($),ke(le),ke(Te),ke(le),ke(ae),ke(Te);let fe=s.length/3,Be=M.generateSideWallUV(i,s,fe-6,fe-3,fe-2,fe-1);Ke(Be[0]),Ke(Be[1]),Ke(Be[3]),Ke(Be[1]),Ke(Be[2]),Ke(Be[3])}function ke($){s.push(l[$*3+0]),s.push(l[$*3+1]),s.push(l[$*3+2])}function Ke($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Gf(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rc[s.type]().fromJSON(s)),new n(i,e.options)}},Vf={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],m=e[i*3+2],p=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],u=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-m),new me(p,1-g),new me(_,1-f)]:[new me(o,1-l),new me(h,1-m),new me(d,1-g),new me(u,1-f)]}};function Gf(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qi=class n extends Wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,m=e/o,p=t/l,d=[],g=[],_=[],u=[];for(let f=0;f<h;f++){let M=f*p-a;for(let T=0;T<c;T++){let E=T*m-r;g.push(E,-M,0),_.push(0,0,1),u.push(T/o),u.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){let T=M+c*f,E=M+c*(f+1),R=M+1+c*(f+1),b=M+1+c*f;d.push(T,E,b),d.push(E,R,b)}this.setIndex(d),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class n extends Wt{constructor(e=new Pn([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(r,3)),this.setAttribute("uv",new xt(a,2));function c(h){let m=s.length/3,p=h.extractPoints(t),d=p.shape,g=p.holes;kn.isClockWise(d)===!1&&(d=d.reverse());for(let u=0,f=g.length;u<f;u++){let M=g[u];kn.isClockWise(M)===!0&&(g[u]=M.reverse())}let _=kn.triangulateShape(d,g);for(let u=0,f=g.length;u<f;u++){let M=g[u];d=d.concat(M)}for(let u=0,f=d.length;u<f;u++){let M=d[u];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let u=0,f=_.length;u<f;u++){let M=_[u],T=M[0]+m,E=M[1]+m,R=M[2]+m;i.push(T,E,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wf(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Wf(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function ji(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Hh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=ji(n[t]);for(let s in i)e[s]=i[s]}return e}function Hh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Fu={clone:ji,merge:nn},qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ao=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qt=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yi=class extends qt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pr=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Mo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},oo=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lo=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function La(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ei=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Ei{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tc,endingEnd:tc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=e,o=2*t-i;break;case ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=e,l=2*i-t;break;case ic:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),_=g*g,u=_*g,f=-p*u+2*p*_-p*g,M=(1+p)*u+(-1.5-2*p)*_+(-.5+p)*g+1,T=(-1-d)*u+(1.5+d)*_+.5*g,E=d*u-d*_;for(let R=0;R!==o;++R)r[R]=f*a[h+R]+M*a[c+R]+T*a[l+R]+E*a[m+R];return r}},ho=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),m=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*h;return r}},uo=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fo=class extends Ei{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let g=(i-t)/(s-t),_=1-g;for(let u=0;u!==o;++u)r[u]=a[c+u]*_+a[l+u]*g;return r}let p=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[c+g],u=a[l+g],f=d*p+g*2,M=m[f],T=m[f+1],E=e*p+g*2,R=h[E],b=h[E+1],v=$f(i,t,M,R,s);r[g]=Ou(v,_,T,b,u)}return r}};function Ou(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Zf(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function $f(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Ou(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Zf(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),La(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case ec:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return ec}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;La(this.settings)&&(Vh(this.settings.inTangents,e),Vh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;La(this.settings)&&(Gh(this.settings.inTangents,e),Gh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ye("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ye("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Yd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ye("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let m=o*i,p=m-i,d=m+i;for(let g=0;g!==i;++g){let _=t[m+g];if(_!==t[p+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*i,p=a*i;for(let d=0;d!==i;++d)t[p+d]=t[m+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Gh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=Ya;var Ti=class extends mn{constructor(e,t,i){super(e,t,i)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=rr;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};po.prototype.ValueTypeName="color";var mo=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};mo.prototype.ValueTypeName="number";var go=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ir=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends mn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=rr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends mn{constructor(e,t,i,s){super(e,t,i,s)}};vo.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,p=c.length;m<p;m+=2){let d=c[m],g=c[m+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new _o,xo=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ql=new St,Wh=new F,Xh=new F,Dr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Si,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wh),Xh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Es||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new F,Na=new Gn,Bn=new F,Nr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Da,Na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new F,qh=new me,Yh=new me,Vt=class extends Nr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Yh),t.subVectors(Yh,qh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Al*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var cc=class extends Dr{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0}},ui=class extends Lr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ur=class extends Nr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hc=class extends Dr{constructor(){super(new Ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new hc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=-90,Ss=1,Is=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let l=new Vt(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new Vt(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===xn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(m,p,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yo=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",Jf=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",Kf="[^"+kc.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Qf=/(WCOD+)?/.source.replace("WCOD",Kf),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),np=new RegExp("^"+jf+Qf+ep+tp+"$"),ip=["material","materials","bones","map"],Ua=["__proto__","constructor","prototype"],uc=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ip.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ua.includes(i)||Ua.includes(t.objectIndex)||Ua.includes(s)||Ua.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=uc;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var dc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Vc(n,e,t,i){let s=sp(i);switch(t){case Pc:return n*e;case To:return n*e/s.components*s.byteLength;case Ao:return n*e/s.components*s.byteLength;case Ii:return n*e*2/s.components*s.byteLength;case Ro:return n*e*2/s.components*s.byteLength;case Ic:return n*e*3/s.components*s.byteLength;case Dn:return n*e*4/s.components*s.byteLength;case Co:return n*e*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(n,16)*Math.max(e,8)/4;case Po:case Lo:return Math.max(n,8)*Math.max(e,8)/2;case No:case Uo:case Oo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Xr:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qr:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sp(n){switch(n){case cn:case Tc:return{byteLength:1,components:1};case Ns:case Ac:case Ln:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case In:case bo:case gn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ad(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ap(n){let e=new WeakMap;function t(l,c){let h=l.array,m=l.usage,p=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,m),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let m=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,m);else{p.sort(s);let d=0;for(let g=1;g<p.length;g++){let _=p[d],u=p[g];u.start<=_.start+_.count+1?_.count=Math.max(_.count,u.start+u.count-_.start):(++d,p[d]=u)}p.length=d+1;for(let g=0,_=p.length;g<_;g++){let u=p[g];n.bufferSubData(h,u.start*m.BYTES_PER_ELEMENT,m,u.start,u.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pp=`#define PI 3.141592653589793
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
} // validated`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`uniform sampler2D dfgLUT;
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,og=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:op,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:vp,beginnormal_vertex:_p,bsdfs:xp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Ep,color_fragment:Tp,color_pars_fragment:Ap,color_pars_vertex:Rp,color_vertex:Cp,common:Pp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:Bp,envmap_common_pars_fragment:zp,envmap_pars_fragment:kp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Gp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:qp,gradientmap_pars_fragment:Yp,lightmap_pars_fragment:Zp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:vm,metalnessmap_pars_fragment:_m,morphinstance_vertex:xm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:wm,normal_fragment_maps:Em,normal_pars_fragment:Tm,normal_pars_vertex:Am,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:zm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Gm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:ag,background_frag:og,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:vg,linedashed_vert:_g,linedashed_frag:xg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:wg,meshmatcap_frag:Eg,meshnormal_vert:Tg,meshnormal_frag:Ag,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:zg},Jr=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ji(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:Zi});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=an),new Is(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Is(1,10,null),this._boxMesh=new st(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===di||e.mapping===Pi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hl(n,e,t){return new Jr(n,{minFilter:Ji,generateMipmaps:e,type:Ln,colorSpace:ar,depthBuffer:t})}function Bs(n,e,t){return new tn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Yt,blending:Zi,depthTest:!1,depthWrite:!1})}function zu(n){return Bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ku(n){return Bs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kg=256,Hu=256,Hg=512,Xc=class{constructor(e){this._cubeMapGenerator=new cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(al(6/r),16),kg),o=Math.min(2*a,Hu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hl(a,!1,!1),i.texture.minFilter=an);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vg());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===di||e.mapping===Pi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(s),Hu),Hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Qn={basic:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:nn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:nn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:nn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:nn([Ie.points,Ie.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:nn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:nn([Ie.common,Ie.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:nn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:nn([Ie.sprite,Ie.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:nn([Ie.common,Ie.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:nn([Ie.lights,Ie.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Qn.physical={uniforms:nn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ol={r:0,b:0,g:0},Gg=new St,od=new tt;od.set(-1,0,0,0,1,0,0,0,1);function Wg(n,e,t,i,s,r){let a=new it(0),o=s===!0?0:1,l,c,h=null,m=0,p=null,d=new WeakMap,g=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let v=b.mapping;(v===di||v===Pi||v===zr||v===kr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=u(R):b=e.get(b)}return b}function u(R){let b=R.background,v=d.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(R,v));let S=R.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Xc(n)),v.renderTarget=g.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function f(R){let b=!1,v=_(R);v===null?T(a,o):v&&v.isColor&&(T(v,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(R,b){let v=_(b);v&&v.isCubeTexture?(c===void 0&&(c=new st(new Zn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ji(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=dt.getTransfer(v.colorSpace)!==_t,(h!==v||m!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,p=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new st(new qi(2,2),new tn({name:"BackgroundMaterial",uniforms:ji(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=dt.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,p=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,b){R.getRGB(ol,zc(n)),t.buffers.color.setClear(ol.r,ol.g,ol.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:f,addToRenderList:M,dispose:E}}function Xg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,a=!1;function o(I,O,L,B,k){let q=!1,z=m(I,B,L,O);r!==z&&(r=z,c(r.object)),q=d(I,B,L,k),q&&g(I,B,L,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(I,O,L,B),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function m(I,O,L,B){let k=B.wireframe===!0,q=i[O.id];q===void 0&&(q={},i[O.id]=q);let z=I.isInstancedMesh===!0?I.id:0,Y=q[z];Y===void 0&&(Y={},q[z]=Y);let V=Y[L.id];V===void 0&&(V={},Y[L.id]=V);let J=V[k];return J===void 0&&(J=p(l()),V[k]=J),J}function p(I){let O=[],L=[],B=[];for(let k=0;k<t;k++)O[k]=0,L[k]=0,B[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:I,attributes:{},index:null}}function d(I,O,L,B){let k=r.attributes,q=O.attributes,z=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let he=k[V],Se=q[V];if(Se===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(Se=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(Se=I.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(I,O,L,B){let k={},q=O.attributes,z=0,Y=L.getAttributes();for(let V in Y)if(Y[V].location>=0){let he=q[V];he===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(he=I.instanceColor));let Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),k[V]=Se,z++}r.attributes=k,r.attributesNum=z,r.index=B}function _(){let I=r.newAttributes;for(let O=0,L=I.length;O<L;O++)I[O]=0}function u(I){f(I,0)}function f(I,O){let L=r.newAttributes,B=r.enabledAttributes,k=r.attributeDivisors;L[I]=1,B[I]===0&&(n.enableVertexAttribArray(I),B[I]=1),k[I]!==O&&(n.vertexAttribDivisor(I,O),k[I]=O)}function M(){let I=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==I[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function T(I,O,L,B,k,q,z){z===!0?n.vertexAttribIPointer(I,O,L,k,q):n.vertexAttribPointer(I,O,L,B,k,q)}function E(I,O,L,B){_();let k=B.attributes,q=L.getAttributes(),z=O.defaultAttributeValues;for(let Y in q){let V=q[Y];if(V.location>=0){let J=k[Y];if(J===void 0&&(Y==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),Y==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let he=J.normalized,Se=J.itemSize,Ne=e.get(J);if(Ne===void 0)continue;let Z=Ne.buffer,ve=Ne.type,Re=Ne.bytesPerElement,ne=ve===n.INT||ve===n.UNSIGNED_INT||J.gpuType===bo;if(J.isInterleavedBufferAttribute){let te=J.data,de=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Je=J.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let Ce=0;Ce<V.locationSize;Ce++)f(V.location+Ce,te.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)u(V.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ce=0;Ce<V.locationSize;Ce++)T(V.location+Ce,Se/V.locationSize,ve,he,de*Re,(Je+Se/V.locationSize*Ce)*Re,ne)}else{if(J.isInstancedBufferAttribute){for(let te=0;te<V.locationSize;te++)f(V.location+te,J.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<V.locationSize;te++)u(V.location+te);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let te=0;te<V.locationSize;te++)T(V.location+te,Se/V.locationSize,ve,he,Se*Re,Se/V.locationSize*te*Re,ne)}}else if(z!==void 0){let he=z[Y];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(V.location,he);break;case 3:n.vertexAttrib3fv(V.location,he);break;case 4:n.vertexAttrib4fv(V.location,he);break;default:n.vertexAttrib1fv(V.location,he)}}}}M()}function R(){D();for(let I in i){let O=i[I];for(let L in O){let B=O[L];for(let k in B){let q=B[k];for(let z in q)h(q[z].object),delete q[z];delete B[k]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let L in O){let B=O[L];for(let k in B){let q=B[k];for(let z in q)h(q[z].object),delete q[z];delete B[k]}}delete i[I.id]}function v(I){for(let O in i){let L=i[O];for(let B in L){let k=L[B];if(k[I.id]===void 0)continue;let q=k[I.id];for(let z in q)h(q[z].object),delete q[z];delete k[I.id]}}}function S(I){for(let O in i){let L=i[O],B=I.isInstancedMesh===!0?I.id:0,k=L[B];if(k!==void 0){for(let q in k){let z=k[q];for(let Y in z)h(z[Y].object),delete z[Y];delete k[q]}delete L[B],Object.keys(L).length===0&&delete i[O]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:u,disableUnusedAttributes:M}}function qg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let d=0;d<h;d++)p+=c[d];t.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Dn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==cn&&v!==gn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),u=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:u,maxAttributes:f,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:R,samples:b}}function Zg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Cn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let d=m.length!==0||p||i!==0||s;return s=p,i=m.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=h(m,p,0)},this.setState=function(m,p,d){let g=m.clippingPlanes,_=m.clipIntersection,u=m.clipShadows,f=n.get(m);if(!s||g===null||g.length===0||r&&!u)r?h(null):c();else{let M=r?0:i,T=M*4,E=f.clippingState||null;l.value=E,E=h(g,p,T,d);for(let R=0;R!==T;++R)E[R]=t[R];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(m,p,d,g){let _=m!==null?m.length:0,u=null;if(_!==0){if(u=l.value,g!==!0||u===null){let f=d+_*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(u===null||u.length<f)&&(u=new Float32Array(f));for(let T=0,E=d;T!==_;++T,E+=4)a.copy(m[T]).applyMatrix4(M,o),a.normal.toArray(u,E),u[E+3]=a.constant}l.value=u,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,u}}var Vu=256,$g=3,Jg=20,ld=256,cd=16,Kg=3,jg=new F,Qg=new it,Li=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=jg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Qg));let u=new Is(i,s,h);return u.position.copy(o),u.update(l,e),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vu,al(e))}_fromTexture(e,t){e.mapping===di||e.mapping===Pi?this._setSize(e.image.length===0?Vu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hl(e,!1,!1),i=Math.log2(e)-$g;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e0(),this._integrationMaterial=t0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Kg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function e0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function t0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function n0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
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
	`)}function i0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(p,d=!1){return p==null?null:d?a(p):r(p)}function r(p){if(p&&p.isTexture){let d=p.mapping;if(d===zr||d===kr)if(e.has(p)){let g=e.get(p).texture;return o(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let _=new Jr(g.height);return _.fromEquirectangularTexture(n,p),e.set(p,_),p.addEventListener("dispose",c),o(_.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let d=p.mapping,g=d===zr||d===kr,_=d===di||d===Pi;if(g||_){let u=t.get(p),f=u!==void 0?u.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==f)return i===null&&(i=new Li(n)),u=g?i.fromEquirectangular(p,u):i.fromCubemap(p,u),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),u.texture;if(u!==void 0)return u.texture;{let M=p.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Li(n)),u=g?i.fromEquirectangular(p):i.fromCubemap(p),u.texture.pmremVersion=p.pmremVersion,t.set(p,u),p.addEventListener("dispose",h),u.texture):null}}}return p}function o(p,d){return d===zr?p.mapping=di:d===kr&&(p.mapping=Pi),p}function l(p){let d=0,g=6;for(let _=0;_<g;_++)p[_]!==void 0&&d++;return d===g}function c(p){let d=p.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(p){let d=p.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function m(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:m}}function s0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&yn("WebGLRenderer: "+i+" extension not supported."),s}}}function r0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let u in g.attributes)e.remove(g.attributes[u]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let u in _)e.update(_[u],n.ARRAY_BUFFER)}function m(g){let _=g.index,u=g.attributes.position,f=0;if(u===void 0)return;let M=_!==null?_.count:u.count-1,T=u.count>=65535?fr:dr,E=new T(Math.ceil(M/3)*6,1),R=E.array;if(_!==null){let v=_.array;f=_.version;for(let S=0,D=0;S<M;S+=3){let A=v[S+0],I=v[S+1],O=v[S+2];R[D++]=A,R[D++]=I,R[D++]=I,R[D++]=O,R[D++]=O,R[D++]=A}}else{f=u.version;for(let v=0,S=0;v<M;v+=3){let D=v+0,A=v+1,I=v+2;R[S++]=D,R[S++]=A,R[S++]=A,R[S++]=I,R[S++]=I,R[S++]=D}}E.version=f;let b=r.get(g);b&&e.remove(b),r.set(g,E)}function p(g){let _=r.get(g);if(_){let u=g.index;u!==null&&_.version<u.version&&m(g)}else m(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:d}}function a0(n,e,t){let i;function s(m){i=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){n.drawElements(i,p,r,m*a),t.update(p,i,1)}function c(m,p,d){d!==0&&(n.drawElementsInstanced(i,p,r,m*a,d),t.update(p,i,d))}function h(m,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,m,0,d);let _=0;for(let u=0;u<d;u++)_+=p[u];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function o0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l0(n,e,t){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==m){let D=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",D)};p!==void 0&&p.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let E=o.attributes.position.count*T,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let b=new Float32Array(E*R*4*m),v=new cr(b,E,R,m);v.type=gn,v.needsUpdate=!0;let S=T*4;for(let A=0;A<m;A++){let I=u[A],O=f[A],L=M[A],B=E*R*4*A;for(let k=0;k<I.count;k++){let q=k*S;d===!0&&(s.fromBufferAttribute(I,k),b[B+q+0]=s.x,b[B+q+1]=s.y,b[B+q+2]=s.z,b[B+q+3]=0),g===!0&&(s.fromBufferAttribute(O,k),b[B+q+4]=s.x,b[B+q+5]=s.y,b[B+q+6]=s.z,b[B+q+7]=0),_===!0&&(s.fromBufferAttribute(L,k),b[B+q+8]=s.x,b[B+q+9]=s.y,b[B+q+10]=s.z,b[B+q+11]=L.itemSize===4?s.w:1)}}p={count:m,texture:v,size:new me(E,R)},i.set(o,p),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function c0(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,p=e.get(c,m);if(r.get(p)!==h&&(e.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var h0={[xc]:"LINEAR_TONE_MAPPING",[yc]:"REINHARD_TONE_MAPPING",[Mc]:"CINEON_TONE_MAPPING",[Or]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function u0(n,e,t,i,s,r){let a=new fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let m=new ao({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new st(h,m),d=new Ur(-1,1,1,-1,0,1),g=null,_=null,u=!1,f,M=null,T=[],E=!1,R=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<T.length;S++){let D=T[S];D.setSize&&D.setSize(b,v)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let v=a.width,S=a.height;T.length>0&&o===null&&(o=new fn(v,S,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new fn(v,S,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new hi(v,S),r===!0&&(c.format=Kn,c.type=Ki)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<T.length;A++){let I=T[A];I.setSize&&I.setSize(v,S),D&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(u||b.toneMapping===Jn&&T.length===0)return!1;if(M=v,v!==null){let S=v.width,D=v.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return E===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=Jn,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=f,u=!0;let v=performance.now(),S=(v-R)/1e3;R=v;let D=a,A=o;for(let I=0;I<T.length;I++){let O=T[I];O.enabled!==!1&&(O.render(b,A,D,S),O.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,m.defines={},dt.getTransfer(g)===_t&&(m.defines.SRGB_TRANSFER="");let I=h0[_];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(p,d),M=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var hd=new on,ud=new hi(1,1),dd=new _r(1),fd=new cr,pd=new Ka,md=new vr,Gu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ul(n,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function p0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function m0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function g0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Yu.set(i),n.uniformMatrix2fv(this.addr,!1,Yu),zt(t,i)}}function v0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;qu.set(i),n.uniformMatrix3fv(this.addr,!1,qu),zt(t,i)}}function _0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;Xu.set(i),n.uniformMatrix4fv(this.addr,!1,Xu),zt(t,i)}}function x0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function M0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function b0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function w0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function E0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function T0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function dl(n){return n.version===0&&(n.compareFunction=Nc,n.needsUpdate=!0),n}function A0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=dl(ud):r=hd,t.setTexture2D(e||r,s)}function R0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pd,s)}function C0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=dl(dd):r=md,t.setTextureCube(e||r,s)}function P0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||fd,s)}function I0(n){switch(n){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return v0;case 35676:return _0;case 5124:case 35670:return x0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return b0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(n,e){n.uniform1fv(this.addr,e)}function D0(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function N0(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function U0(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function F0(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O0(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B0(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z0(n,e){n.uniform1iv(this.addr,e)}function k0(n,e){n.uniform2iv(this.addr,e)}function H0(n,e){n.uniform3iv(this.addr,e)}function V0(n,e){n.uniform4iv(this.addr,e)}function G0(n,e){n.uniform1uiv(this.addr,e)}function W0(n,e){n.uniform2uiv(this.addr,e)}function X0(n,e){n.uniform3uiv(this.addr,e)}function q0(n,e){n.uniform4uiv(this.addr,e)}function Y0(n,e,t){let i=this.cache,s=e.length,r=ul(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=dl(ud):a=hd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z0(n,e,t){let i=this.cache,s=e.length,r=ul(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function $0(n,e,t){let i=this.cache,s=e.length,r=ul(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=dl(dd):a=md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J0(n,e,t){let i=this.cache,s=e.length,r=ul(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function K0(n){switch(n){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return J0}}var qc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I0(t.type)}},Yc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K0(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Zu(n,e){n.seq.push(e),n.map[e.id]=e}function j0(n,e,t){let i=n.name,s=i.length;for(Gc.lastIndex=0;;){let r=Gc.exec(i),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(t,c===void 0?new qc(o,n,e):new Yc(o,n,e));break}else{let m=t.map[o];m===void 0&&(m=new Zc(o),Zu(t,m)),t=m}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);j0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function $u(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q0=37297,ev=0;function tv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Ju=new tt;function nv(n){dt._getMatrix(Ju,dt.workingColorSpace,n);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case or:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ku(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(e),o)}else return r}function iv(n,e){let t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[xc]:"Linear",[yc]:"Reinhard",[Mc]:"Cineon",[Or]:"ACESFilmic",[bc]:"AgX",[Br]:"Neutral",[Sc]:"Custom"};function rv(n,e){let t=sv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new F;function av(){dt.getLuminanceCoefficients(ll);let n=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $r(n){return n!==""}function ju(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(n){return n.replace(hv,uv)}function uv(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $c(t)}var dv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(n){return n.replace(dv,fv)}function fv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var pv={[Fr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function mv(n){return pv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[Pi]:"ENVMAP_MODE_REFRACTION"};function vv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Mo]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};function xv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vv(t),m=xv(t),p=ov(t),d=lv(r),g=s.createProgram(),_,u,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($r).join(`
`),_.length>0&&(_+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter($r).join(`
`),u.length>0&&(u+=`
`)):(_=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),u=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Jn?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=$c(a),a=ju(a,t),a=Qu(a,t),o=$c(o),o=ju(o,t),o=Qu(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,u=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=f+_+a,T=f+u+o,E=$u(s,s.VERTEX_SHADER,M),R=$u(s,s.FRAGMENT_SHADER,T);s.attachShader(g,E),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(E)||"",L=s.getShaderInfoLog(R)||"",B=I.trim(),k=O.trim(),q=L.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,R);else{let V=Ku(s,E,"vertex"),J=Ku(s,R,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+V+`
`+J)}else B!==""?Ze("WebGLProgram: Program Info Log:",B):(k===""||q==="")&&(Y=!1);Y&&(A.diagnostics={runnable:z,programLog:B,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:u}})}s.deleteShader(E),s.deleteShader(R),v=new Fs(s,g),S=cv(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Q0)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var Mv=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kc(e),t.set(e,i)),i}},Kc=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function Sv(n){return n===Ii||n===Xr||n===qr}function bv(n,e,t,i,s,r){let a=new hr,o=new Jc,l=new Set,c=[],h=new Map,m=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,D,A,I,O){let L=A.fog,B=I.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||k,q),Y=p[v.type],V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&Ze("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=J!==void 0?J.length:0,Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let Ne,Z,ve,Re;if(Y){let ye=Qn[Y];Ne=ye.vertexShader,Z=ye.fragmentShader}else{Ne=v.vertexShader,Z=v.fragmentShader;let ye=o.getVertexShaderStage(v),nt=o.getFragmentShaderStage(v);o.update(v,ye,nt),ve=ye.id,Re=nt.id}let ne=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),de=I.isInstancedMesh===!0,Je=I.isBatchedMesh===!0,Ce=!!v.map,ke=!!v.matcap,Ke=!!z,$=Ke&&z.isPMREMTexture===!0,le=!!v.aoMap,ae=!!v.lightMap,Te=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,Be=!!v.displacementMap,Ae=!!v.emissiveMap,Ve=!!v.metalnessMap,We=!!v.roughnessMap,qe=v.anisotropy>0,P=v.clearcoat>0,ft=v.diffuseRoughness>0,je=v.dispersion>0,ct=v.retroreflectivity>0,pe=v.iridescence>0,bt=v.sheen>0,se=v.transmission>0,xe=qe&&!!v.anisotropyMap,w=P&&!!v.clearcoatMap,x=P&&!!v.clearcoatNormalMap,U=P&&!!v.clearcoatRoughnessMap,W=ft&&!!v.diffuseRoughnessMap,j=pe&&!!v.iridescenceMap,oe=pe&&!!v.iridescenceThicknessMap,ge=bt&&!!v.sheenColorMap,Q=bt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,ce=!!v.specularColorMap,Pe=!!v.specularIntensityMap,C=se&&!!v.transmissionMap,K=se&&!!v.thicknessMap,ie=!!v.gradientMap,ue=!!v.alphaMap,_e=v.alphaTest>0,Ee=!!v.alphaHash,Xe=!!v.extensions,re=Jn;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(re=n.toneMapping);let Qe=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,De={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:Z,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Je,batchingColor:Je&&I._colorsTexture!==null,instancing:de,instancingColor:de&&I.instanceColor!==null,instancingMorph:de&&I.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:ke,envMap:Ke,envMapMode:Ke&&z.mapping,envMapPMREM:$,envMapMaxLod:$?Qe.length-1:null,envMapSize:$?Qe[0].width:null,aoMap:le,lightMap:ae,bumpMap:Te,normalMap:fe,displacementMap:Be,emissiveMap:Ae,normalMapObjectSpace:fe&&v.normalMapType===xu,normalMapTangentSpace:fe&&v.normalMapType===Yr,packedNormalMap:fe&&v.normalMapType===Yr&&Sv(v.normalMap.format),metalnessMap:Ve,roughnessMap:We,anisotropy:qe,anisotropyMap:xe,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:ft,diffuseRoughnessMap:W,dispersion:je,retroreflection:ct,iridescence:pe,iridescenceMap:j,iridescenceThicknessMap:oe,sheen:bt,sheenColorMap:ge,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ce,specularIntensityMap:Pe,transmission:se,transmissionMap:C,thicknessMap:K,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Ds&&v.alphaToCoverage===!1,alphaMap:ue,alphaTest:_e,alphaHash:Ee,combine:v.combine,mapUv:Ce&&d(v.map.channel),aoMapUv:le&&d(v.aoMap.channel),lightMapUv:ae&&d(v.lightMap.channel),bumpMapUv:Te&&d(v.bumpMap.channel),normalMapUv:fe&&d(v.normalMap.channel),displacementMapUv:Be&&d(v.displacementMap.channel),emissiveMapUv:Ae&&d(v.emissiveMap.channel),metalnessMapUv:Ve&&d(v.metalnessMap.channel),roughnessMapUv:We&&d(v.roughnessMap.channel),anisotropyMapUv:xe&&d(v.anisotropyMap.channel),clearcoatMapUv:w&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:ee&&d(v.specularMap.channel),specularColorMapUv:ce&&d(v.specularColorMap.channel),specularIntensityMapUv:Pe&&d(v.specularIntensityMap.channel),transmissionMapUv:C&&d(v.transmissionMap.channel),thicknessMapUv:K&&d(v.thicknessMap.channel),alphaMapUv:ue&&d(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(fe||qe),vertexNormals:!!B.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Ce||ue),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||B.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:te,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Se,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Ae&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===$n,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(u(S,v),f(S,v)),S.push(v.customProgramCacheKey),S.join()}function u(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function f(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let S=p[v.type],D;if(S){let A=Qn[S];D=Fu.clone(A.uniforms)}else D=v.uniforms;return D}function T(v,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new yv(n,S,v,s),c.push(D),h.set(S,D)),D}function E(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:c,dispose:b}}function wv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function id(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function o(p,d,g,_,u,f){let M=n[e];return M===void 0?(M={id:p.id,object:p,geometry:d,material:g,materialVariant:a(p),groupOrder:_,renderOrder:p.renderOrder,z:u,group:f},n[e]=M):(M.id=p.id,M.object=p,M.geometry=d,M.material=g,M.materialVariant=a(p),M.groupOrder=_,M.renderOrder=p.renderOrder,M.z=u,M.group=f),e++,M}function l(p,d,g,_,u,f,M){M.reversedDepth===!0&&(u=-u);let T=o(p,d,g,_,u,f);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(p,d,g,_,u,f){let M=o(p,d,g,_,u,f);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function h(p,d){t.length>1&&t.sort(p||Ev),i.length>1&&i.sort(d||nd),s.length>1&&s.sort(d||nd)}function m(){for(let p=e,d=n.length;p<d;p++){let g=n[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Tv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new id,n.set(i,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new it};break;case"SpotLight":t={position:new F,direction:new F,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function Rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cv=0;function Pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Iv(n){let e=new Av,t=Rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new St,a=new St;function o(c){let h=0,m=0,p=0,d=0,g=0,_=0,u=0,f=0,M=0,T=0,E=0,R=0,b=0,v=0,S=0,D=0;c.sort(Pv);for(let I=0,O=c.length;I<O;I++){let L=c[I],B=L.color,k=L.intensity,q=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ii?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*k,m+=B.g*k,p+=B.b*k;else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[g]=J,i.sunShadowMap[g]=z;let he=V.getViewportCount();for(let Se=0;Se<he;Se++)i.sunShadowMatrix[_+Se]=V.getMatrix(Se),i.sunShadowCascade[_+Se]=V._cascadeData[Se];_+=he,g++}i.sun[d]=Y,d++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[u]=J,i.directionalShadowMap[u]=z,i.directionalShadowMatrix[u]=L.shadow.matrix,R++}i.directional[u]=Y,u++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(B).multiplyScalar(k),Y.distance=q,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[M]=Y;let V=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,V.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[M]=V.matrix,L.castShadow){let J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=z,v++}M++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(B).multiplyScalar(k),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=Y,T++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let V=L.shadow,J=t.get(L);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[f]=J,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=L.shadow.matrix,b++}i.point[f]=Y,f++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(k),Y.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[E]=Y,E++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ie.LTC_FLOAT_1,i.rectAreaLTC2=Ie.LTC_FLOAT_2):(i.rectAreaLTC1=Ie.LTC_HALF_1,i.rectAreaLTC2=Ie.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=m,i.ambient[2]=p;let A=i.hash;(A.sunLength!==d||A.directionalLength!==u||A.pointLength!==f||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==E||A.numSunShadows!==g||A.numDirectionalShadows!==R||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=u,i.spot.length=M,i.rectArea.length=T,i.point.length=f,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,A.sunLength=d,A.directionalLength=u,A.pointLength=f,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=E,A.numSunShadows=g,A.numDirectionalShadows=R,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=S,i.version=Cv++)}function l(c,h){let m=0,p=0,d=0,g=0,_=0,u=0,f=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let E=c[M];if(E.isSunLight){let R=i.sun[m];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),m++}else if(E.isDirectionalLight){let R=i.directional[p];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),p++}else if(E.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){let R=i.hemi[u];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),u++}}}return{setup:o,setupView:l,state:i}}function sd(n){let e=new Iv(n),t=[],i=[],s=[];function r(m){h.camera=m,t.length=0,i.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){i.push(m)}function l(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){e.setupView(t,m)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sd(n),e.set(s,[o])):r>=a.length?(o=new sd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Uv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Fv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],rd=new St,Zr=new F,Wc=new F;function Ov(n,e,t){let i=new Si,s=new me,r=new me,a=new Tt,o=new oo,l=new lo,c={},h=t.maxTextureSize,m={[Ci]:Yt,[Yt]:Ci,[$n]:$n},p=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new Wt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fr;let f=this.type;this.render=function(b,v,S){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||b.length===0)return;this.type===Jh&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fr);let D=n.getRenderTarget(),A=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Zi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=f!==this.type;L&&v.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(k=>k.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,k=b.length;B<k;B++){let q=b[B],z=q.shadow;if(z===void 0){Ze("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ls){if(q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(s.x,s.y,{format:Ii,type:Ln,minFilter:an,magFilter:an,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new hi(s.x,s.y,gn),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=Hn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt}else q.isPointLight?(z.map=new Jr(s.x),z.map.depthTexture=new _r(s.x,In)):(z.map=new fn(s.x,s.y),z.map.depthTexture=new hi(s.x,s.y,In)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=Hn,this.type===Fr?(z.map.depthTexture.compareFunction=V?Dc:Lc,z.map.depthTexture.minFilter=an,z.map.depthTexture.magFilter=an):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Lt,z.map.depthTexture.magFilter=Lt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,S);let he=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Se=0;Se<J;Se++){let Ne=z.getCamera(Se);if(q.isPointLight){let Z=z.camera,ve=z.matrix,Re=q.distance||Z.far;Re!==Z.far&&(Z.far=Re,Z.updateProjectionMatrix()),Zr.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Zr),Wc.copy(Z.position),Wc.add(Uv[Se]),Z.up.copy(Fv[Se]),Z.lookAt(Wc),Z.updateMatrixWorld(),ve.makeTranslation(-Zr.x,-Zr.y,-Zr.z),rd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(rd,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Se),n.clear();else{Se===0&&(n.setRenderTarget(z.map),n.clear());let Z=z.getViewport(Se);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=z.getFrustum(Se),E(v,S,Ne,q,he,this.type)}z.isPointLightShadow!==!0&&this.type===Ls&&M(z,S),z.needsUpdate=!1}f=this.type,u.needsUpdate=!1,n.setRenderTarget(D,A,I)};function M(b,v){let S=e.update(_);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new fn(s.x,s.y,{format:Ii,type:Ln}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,S,p,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,S,d,_,null)}function T(b,v,S,D){let A=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)A=I;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=A.uuid,L=v.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let k=B[L];k===void 0&&(k=A.clone(),B[L]=k,v.addEventListener("dispose",R)),A=k}if(A.visible=v.visible,A.wireframe=v.wireframe,D===Ls?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:m[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=n.properties.get(A);O.light=S}return A}function E(b,v,S,D,A,I){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===Ls)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let B=e.update(b),k=b.material;if(Array.isArray(k)){let q=B.groups;for(let z=0,Y=q.length;z<Y;z++){let V=q[z],J=k[V.materialIndex];if(J&&J.visible){let he=T(b,J,D,I);b.onBeforeShadow(n,b,v,S,B,he,V),n.renderBufferDirect(S,null,B,he,b,V),b.onAfterShadow(n,b,v,S,B,he,V)}}}else if(k.visible){let q=T(b,k,D,I);b.onBeforeShadow(n,b,v,S,B,q,null),n.renderBufferDirect(S,null,B,q,b,null),b.onAfterShadow(n,b,v,S,B,q,null)}}let L=b.children;for(let B=0,k=L.length;B<k;B++)E(L[B],v,S,D,A,I)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let D=c[S],A=b.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function Bv(n,e){function t(){let C=!1,K=new Tt,ie=null,ue=new Tt(0,0,0,0);return{setMask:function(_e){ie!==_e&&!C&&(n.colorMask(_e,_e,_e,_e),ie=_e)},setLocked:function(_e){C=_e},setClear:function(_e,Ee,Xe,re,Qe){Qe===!0&&(_e*=re,Ee*=re,Xe*=re),K.set(_e,Ee,Xe,re),ue.equals(K)===!1&&(n.clearColor(_e,Ee,Xe,re),ue.copy(K))},reset:function(){C=!1,ie=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,K=!1,ie=null,ue=null,_e=null;return{setReversed:function(Ee){if(K!==Ee){let Xe=e.get("EXT_clip_control");Ee?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),K=Ee;let re=_e;_e=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(Ee){Ee?te(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(Ee){ie!==Ee&&!C&&(n.depthMask(Ee),ie=Ee)},setFunc:function(Ee){if(K&&(Ee=Pu[Ee]),ue!==Ee){switch(Ee){case Ba:n.depthFunc(n.NEVER);break;case za:n.depthFunc(n.ALWAYS);break;case ka:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ga:n.depthFunc(n.GREATER);break;case Wa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Ee}},setLocked:function(Ee){C=Ee},setClear:function(Ee){_e!==Ee&&(_e=Ee,K&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){C=!1,ie=null,ue=null,_e=null,K=!1}}}function s(){let C=!1,K=null,ie=null,ue=null,_e=null,Ee=null,Xe=null,re=null,Qe=null;return{setTest:function(De){C||(De?te(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(De){K!==De&&!C&&(n.stencilMask(De),K=De)},setFunc:function(De,ye,nt){(ie!==De||ue!==ye||_e!==nt)&&(n.stencilFunc(De,ye,nt),ie=De,ue=ye,_e=nt)},setOp:function(De,ye,nt){(Ee!==De||Xe!==ye||re!==nt)&&(n.stencilOp(De,ye,nt),Ee=De,Xe=ye,re=nt)},setLocked:function(De){C=De},setClear:function(De){Qe!==De&&(n.clearStencil(De),Qe=De)},reset:function(){C=!1,K=null,ie=null,ue=null,_e=null,Ee=null,Xe=null,re=null,Qe=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},m={},p={},d=new WeakMap,g=[],_=null,u=!1,f=null,M=null,T=null,E=null,R=null,b=null,v=null,S=new it(0,0,0),D=0,A=!1,I=null,O=null,L=null,B=null,k=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Y>=2);let J=null,he={},Se=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Z=new Tt().fromArray(Se),ve=new Tt().fromArray(Ne);function Re(C,K,ie,ue){let _e=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(C,Ee),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<ie;Xe++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(K+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Ee}let ne={};ne[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),ne[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ne[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),te(n.DEPTH_TEST),a.setFunc(ws),fe(!1),Be(fc),te(n.CULL_FACE),ae(Zi);function te(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function de(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Je(C,K){return C===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===K&&p[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),p[n.DRAW_FRAMEBUFFER]=K,p[n.READ_FRAMEBUFFER]=K,!0):p[C]===K?!1:(n.bindFramebuffer(C,K),p[C]=K,!0)}function Ce(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),p[C]||null}function ke(C,K){let ie=g,ue=!1;if(C){ie=d.get(K),ie===void 0&&(ie=[],d.set(K,ie));let _e=C.textures;if(ie.length!==_e.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Xe=_e.length;Ee<Xe;Ee++)ie[Ee]=n.COLOR_ATTACHMENT0+Ee;ie.length=_e.length,ue=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ie)}function Ke(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let $={[$i]:n.FUNC_ADD,[jh]:n.FUNC_SUBTRACT,[Qh]:n.FUNC_REVERSE_SUBTRACT};$[eu]=n.MIN,$[tu]=n.MAX;let le={[nu]:n.ZERO,[iu]:n.ONE,[su]:n.SRC_COLOR,[vc]:n.SRC_ALPHA,[hu]:n.SRC_ALPHA_SATURATE,[lu]:n.DST_COLOR,[au]:n.DST_ALPHA,[ru]:n.ONE_MINUS_SRC_COLOR,[_c]:n.ONE_MINUS_SRC_ALPHA,[cu]:n.ONE_MINUS_DST_COLOR,[ou]:n.ONE_MINUS_DST_ALPHA,[uu]:n.CONSTANT_COLOR,[du]:n.ONE_MINUS_CONSTANT_COLOR,[fu]:n.CONSTANT_ALPHA,[pu]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(C,K,ie,ue,_e,Ee,Xe,re,Qe,De){if(C===Zi){u===!0&&(de(n.BLEND),u=!1);return}if(u===!1&&(te(n.BLEND),u=!0),C!==Kh){if(C!==f||De!==A){if((M!==$i||R!==$i)&&(n.blendEquation(n.FUNC_ADD),M=$i,R=$i),De)switch(C){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFunc(n.ONE,n.ONE);break;case mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ye("WebGLState: Invalid blending: ",C);break}else switch(C){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mc:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gc:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",C);break}T=null,E=null,b=null,v=null,S.set(0,0,0),D=0,f=C,A=De}return}_e=_e||K,Ee=Ee||ie,Xe=Xe||ue,(K!==M||_e!==R)&&(n.blendEquationSeparate($[K],$[_e]),M=K,R=_e),(ie!==T||ue!==E||Ee!==b||Xe!==v)&&(n.blendFuncSeparate(le[ie],le[ue],le[Ee],le[Xe]),T=ie,E=ue,b=Ee,v=Xe),(re.equals(S)===!1||Qe!==D)&&(n.blendColor(re.r,re.g,re.b,Qe),S.copy(re),D=Qe),f=C,A=!1}function Te(C,K){C.side===$n?de(n.CULL_FACE):te(n.CULL_FACE);let ie=C.side===Yt;K&&(ie=!ie),fe(ie),C.blending===Ds&&C.transparent===!1?ae(Zi):ae(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;o.setTest(ue),ue&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ve(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(C){I!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),I=C)}function Be(C){C!==Zh?(te(n.CULL_FACE),C!==O&&(C===fc?n.cullFace(n.BACK):C===$h?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),O=C}function Ae(C){C!==L&&(z&&n.lineWidth(C),L=C)}function Ve(C,K,ie){C?(te(n.POLYGON_OFFSET_FILL),(B!==K||k!==ie)&&(B=K,k=ie,a.getReversed()&&(K=-K,ie=-ie),n.polygonOffset(K,ie))):de(n.POLYGON_OFFSET_FILL)}function We(C){C?te(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function qe(C){C===void 0&&(C=n.TEXTURE0+q-1),J!==C&&(n.activeTexture(C),J=C)}function P(C,K,ie){ie===void 0&&(J===null?ie=n.TEXTURE0+q-1:ie=J);let ue=he[ie];ue===void 0&&(ue={type:void 0,texture:void 0},he[ie]=ue),(ue.type!==C||ue.texture!==K)&&(J!==ie&&(n.activeTexture(ie),J=ie),n.bindTexture(C,K||ne[C]),ue.type=C,ue.texture=K)}function ft(){let C=he[J];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function je(){try{n.compressedTexImage2D(...arguments)}catch(C){Ye("WebGLState:",C)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(C){Ye("WebGLState:",C)}}function pe(){try{n.texSubImage2D(...arguments)}catch(C){Ye("WebGLState:",C)}}function bt(){try{n.texSubImage3D(...arguments)}catch(C){Ye("WebGLState:",C)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Ye("WebGLState:",C)}}function xe(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Ye("WebGLState:",C)}}function w(){try{n.texStorage2D(...arguments)}catch(C){Ye("WebGLState:",C)}}function x(){try{n.texStorage3D(...arguments)}catch(C){Ye("WebGLState:",C)}}function U(){try{n.texImage2D(...arguments)}catch(C){Ye("WebGLState:",C)}}function W(){try{n.texImage3D(...arguments)}catch(C){Ye("WebGLState:",C)}}function j(C){return m[C]!==void 0?m[C]:n.getParameter(C)}function oe(C,K){m[C]!==K&&(n.pixelStorei(C,K),m[C]=K)}function ge(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Q(C){ve.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ve.copy(C))}function ee(C,K){let ie=c.get(K);ie===void 0&&(ie=new WeakMap,c.set(K,ie));let ue=ie.get(C);ue===void 0&&(ue=n.getUniformBlockIndex(K,C.name),n.uniformBlockBinding(K,ue,ue),ie.set(C,ue))}function ce(C,K,ie){let _e=c.get(K).get(C);l[_e]!==ie&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ie),l[_e]=ie)}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},m={},J=null,he={},p={},l={},d=new WeakMap,g=[],_=null,u=!1,f=null,M=null,T=null,E=null,R=null,b=null,v=null,S=new it(0,0,0),D=0,A=!1,I=null,O=null,L=null,B=null,k=null,Z.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:te,disable:de,bindFramebuffer:Je,getBoundFramebuffer:Ce,drawBuffers:ke,useProgram:Ke,setBlending:ae,setMaterial:Te,setFlipSided:fe,setCullFace:Be,setLineWidth:Ae,setPolygonOffset:Ve,setScissorTest:We,activeTexture:qe,bindTexture:P,unbindTexture:ft,compressedTexImage2D:je,compressedTexImage3D:ct,texImage2D:U,texImage3D:W,pixelStorei:oe,getParameter:j,updateUBOMapping:ee,uniformBlockBinding:ce,texStorage2D:w,texStorage3D:x,texSubImage2D:pe,texSubImage3D:bt,compressedTexSubImage2D:se,compressedTexSubImage3D:xe,scissor:ge,viewport:Q,reset:Pe}}function zv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,m=new Set,p,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,x){return u?new OffscreenCanvas(w,x):lr("canvas")}function M(w,x,U){let W=1,j=xe(w);if((j.width>U||j.height>U)&&(W=U/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let oe=Math.floor(W*j.width),ge=Math.floor(W*j.height);p===void 0&&(p=f(oe,ge));let Q=x?f(oe,ge):p;return Q.width=oe,Q.height=ge,Q.getContext("2d").drawImage(w,0,0,oe,ge),Ze("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+oe+"x"+ge+")."),Q}else return"data"in w&&Ze("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function T(w){return w.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,x,U,W,j,oe=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;W&&(ge=e.get("EXT_texture_norm16"),ge||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===n.RED&&(U===n.FLOAT&&(Q=n.R32F),U===n.HALF_FLOAT&&(Q=n.R16F),U===n.UNSIGNED_BYTE&&(Q=n.R8),U===n.UNSIGNED_SHORT&&ge&&(Q=ge.R16_EXT),U===n.SHORT&&ge&&(Q=ge.R16_SNORM_EXT)),x===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.R8UI),U===n.UNSIGNED_SHORT&&(Q=n.R16UI),U===n.UNSIGNED_INT&&(Q=n.R32UI),U===n.BYTE&&(Q=n.R8I),U===n.SHORT&&(Q=n.R16I),U===n.INT&&(Q=n.R32I)),x===n.RG&&(U===n.FLOAT&&(Q=n.RG32F),U===n.HALF_FLOAT&&(Q=n.RG16F),U===n.UNSIGNED_BYTE&&(Q=n.RG8),U===n.UNSIGNED_SHORT&&ge&&(Q=ge.RG16_EXT),U===n.SHORT&&ge&&(Q=ge.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RG8UI),U===n.UNSIGNED_SHORT&&(Q=n.RG16UI),U===n.UNSIGNED_INT&&(Q=n.RG32UI),U===n.BYTE&&(Q=n.RG8I),U===n.SHORT&&(Q=n.RG16I),U===n.INT&&(Q=n.RG32I)),x===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),U===n.UNSIGNED_INT&&(Q=n.RGB32UI),U===n.BYTE&&(Q=n.RGB8I),U===n.SHORT&&(Q=n.RGB16I),U===n.INT&&(Q=n.RGB32I)),x===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),U===n.UNSIGNED_INT&&(Q=n.RGBA32UI),U===n.BYTE&&(Q=n.RGBA8I),U===n.SHORT&&(Q=n.RGBA16I),U===n.INT&&(Q=n.RGBA32I)),x===n.RGB&&(U===n.UNSIGNED_SHORT&&ge&&(Q=ge.RGB16_EXT),U===n.SHORT&&ge&&(Q=ge.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),x===n.RGBA){let ee=oe?or:dt.getTransfer(j);U===n.FLOAT&&(Q=n.RGBA32F),U===n.HALF_FLOAT&&(Q=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Q=ee===_t?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&ge&&(Q=ge.RGBA16_EXT),U===n.SHORT&&ge&&(Q=ge.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(w,x){let U;return w?x===null||x===In||x===Ki?U=n.DEPTH24_STENCIL8:x===gn?U=n.DEPTH32F_STENCIL8:x===Ns&&(U=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===In||x===Ki?U=n.DEPTH_COMPONENT24:x===gn?U=n.DEPTH_COMPONENT32F:x===Ns&&(U=n.DEPTH_COMPONENT16),U}function S(w,x){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==Lt&&w.minFilter!==an?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function D(w){let x=new WeakRef(w);i.get(w).__ref=x,g.add(x),_.register(w,x,x)}function A(w){let x=i.get(w).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function I(w){L(w.target)}function O(w){B(w.target)}function L(w){w.removeEventListener("dispose",I),A(w),q(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&m.delete(w)}function B(w){w.removeEventListener("dispose",O),A(w),Y(w)}function k(){for(let w of g){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):L(x))}g.clear(),m.clear()}function q(w){let x=i.get(w);if(x.__webglInit===void 0)return;let U=w.source,W=d.get(U);if(W){let j=W[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(w),Object.keys(W).length===0&&d.delete(U)}i.remove(w)}function z(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let U=w.source,W=d.get(U);delete W[x.__cacheKey],a.memory.textures--}function Y(w){let x=i.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=w.depthTexture;if(U&&U.renderTarget===w&&L(U),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let oe=0;oe<x.__webglFramebuffer[j].length;oe++)n.deleteFramebuffer(x.__webglFramebuffer[j][oe]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let W=w.textures;for(let j=0,oe=W.length;j<oe;j++){let ge=i.get(W[j]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(W[j])}i.remove(w)}let V=0;function J(){V=0}function he(){return V}function Se(w){V=w}function Ne(){let w=V;return w>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,w}function Z(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ve(w,x){let U=i.get(w);if(w.isVideoTexture&&bt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){let W=w.image;if(W===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(U,w,x);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+x)}function Re(w,x){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){ae(U,w,x);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+x)}function ne(w,x){let U=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){ae(U,w,x);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+x)}function te(w,x){let U=i.get(w);if(w.version>0&&U.__version!==w.version){Te(U,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+x)}let de={[Xa]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},Je={[Lt]:n.NEAREST,[So]:n.NEAREST_MIPMAP_NEAREST,[Ec]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[vu]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},Ce={[Mu]:n.NEVER,[Nc]:n.ALWAYS,[Su]:n.LESS,[Lc]:n.LEQUAL,[bu]:n.EQUAL,[Dc]:n.GEQUAL,[wu]:n.GREATER,[Eu]:n.NOTEQUAL};function ke(w,x){let U=x.magFilter,W=x.minFilter;if(x.type===gn&&x.format!==Hn&&x.format!==Kn&&e.has("OES_texture_float_linear")===!1&&((U!==Lt||W!==Lt&&W!==So)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Lt,W=W!==Lt&&W!==an&&x.mipmaps.length>0?So:Lt),n.texParameteri(w,n.TEXTURE_WRAP_S,de[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,de[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,de[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Je[U]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Je[W]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ce[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Lt||x.minFilter!==Ec&&x.minFilter!==Ji||x.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(w,x){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",I),D(x));let W=x.source,j=d.get(W);j===void 0&&(j={},d.set(W,j));let oe=Z(x);if(oe!==w.__cacheKey){j[oe]===void 0&&(j[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),j[oe].usedTimes++;let ge=j[w.__cacheKey];ge!==void 0&&(j[w.__cacheKey].usedTimes--,ge.usedTimes===0&&z(x)),w.__cacheKey=oe,w.__webglTexture=j[oe].texture}return U}function $(w,x,U){return Math.floor(Math.floor(w/U)/x)}function le(w,x,U,W){let oe=w.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,U,W,x.data);else{oe.sort((Pe,C)=>Pe.start-C.start);let ge=0;for(let Pe=1;Pe<oe.length;Pe++){let C=oe[ge],K=oe[Pe],ie=C.start+C.count,ue=$(K.start,x.width,4),_e=$(C.start,x.width,4);K.start<=ie+1&&ue===_e&&$(K.start+K.count-1,x.width,4)===ue?C.count=Math.max(C.count,K.start+K.count-C.start):(++ge,oe[ge]=K)}oe.length=ge+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Pe=0,C=oe.length;Pe<C;Pe++){let K=oe[Pe],ie=Math.floor(K.start/4),ue=Math.ceil(K.count/4),_e=ie%x.width,Ee=Math.floor(ie/x.width),Xe=ue,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,_e,Ee,Xe,re,U,W,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function ae(w,x,U){let W=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=n.TEXTURE_3D);let j=Ke(w,x),oe=x.source;t.bindTexture(W,w.__webglTexture,n.TEXTURE0+U);let ge=i.get(oe);if(oe.version!==ge.__version||j===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let re=dt.getPrimaries(dt.workingColorSpace),Qe=x.colorSpace===fi?null:dt.getPrimaries(x.colorSpace),De=x.colorSpace===fi||re===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=M(x.image,!1,s.maxTextureSize);ee=se(x,ee);let ce=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type),C=b(x.internalFormat,ce,Pe,x.normalized,x.colorSpace,x.isVideoTexture);ke(W,x);let K,ie=x.mipmaps,ue=x.isVideoTexture!==!0,_e=ge.__version===void 0||j===!0,Ee=oe.dataReady,Xe=S(x,ee);if(x.isDepthTexture)C=v(x.format===Kn,x.type),_e&&(ue?t.texStorage2D(n.TEXTURE_2D,1,C,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,C,ee.width,ee.height,0,ce,Pe,null));else if(x.isDataTexture)if(ie.length>0){ue&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,C,ie[0].width,ie[0].height);for(let re=0,Qe=ie.length;re<Qe;re++)K=ie[re],ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,Pe,K.data):t.texImage2D(n.TEXTURE_2D,re,C,K.width,K.height,0,ce,Pe,K.data);x.generateMipmaps=!1}else ue?(_e&&t.texStorage2D(n.TEXTURE_2D,Xe,C,ee.width,ee.height),Ee&&le(x,ee,ce,Pe)):t.texImage2D(n.TEXTURE_2D,0,C,ee.width,ee.height,0,ce,Pe,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ue&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,C,ie[0].width,ie[0].height,ee.depth);for(let re=0,Qe=ie.length;re<Qe;re++)if(K=ie[re],x.format!==Dn)if(ce!==null)if(ue){if(Ee)if(x.layerUpdates.size>0){let De=Vc(K.width,K.height,x.format,x.type);for(let ye of x.layerUpdates){let nt=K.data.subarray(ye*De/K.data.BYTES_PER_ELEMENT,(ye+1)*De/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,ye,K.width,K.height,1,ce,nt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,ee.depth,ce,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,C,K.width,K.height,ee.depth,0,K.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,ee.depth,ce,Pe,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,C,K.width,K.height,ee.depth,0,ce,Pe,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ue&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,C,ie[0].width,ie[0].height);for(let re=0,Qe=ie.length;re<Qe;re++)K=ie[re],x.format!==Dn?ce!==null?ue?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,K.data):t.compressedTexImage2D(n.TEXTURE_2D,re,C,K.width,K.height,0,K.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,K.width,K.height,ce,Pe,K.data):t.texImage2D(n.TEXTURE_2D,re,C,K.width,K.height,0,ce,Pe,K.data)}else if(x.isDataArrayTexture)if(ue){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,C,ee.width,ee.height,ee.depth),Ee)if(x.layerUpdates.size>0){let re=Vc(ee.width,ee.height,x.format,x.type);for(let Qe of x.layerUpdates){let De=ee.data.subarray(Qe*re/ee.data.BYTES_PER_ELEMENT,(Qe+1)*re/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ee.width,ee.height,1,ce,Pe,De)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ce,Pe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,ee.width,ee.height,ee.depth,0,ce,Pe,ee.data);else if(x.isData3DTexture)ue?(_e&&t.texStorage3D(n.TEXTURE_3D,Xe,C,ee.width,ee.height,ee.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ce,Pe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,C,ee.width,ee.height,ee.depth,0,ce,Pe,ee.data);else if(x.isFramebufferTexture){if(_e)if(ue)t.texStorage2D(n.TEXTURE_2D,Xe,C,ee.width,ee.height);else{let re=ee.width,Qe=ee.height;for(let De=0;De<Xe;De++)t.texImage2D(n.TEXTURE_2D,De,C,re,Qe,0,ce,Pe,null),re>>=1,Qe>>=1}}else if(x.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==re){re.appendChild(ee),m.add(x),re.onpaint=nt=>{let Dt=nt.changedElements;for(let Me of m)Dt.includes(Me.image)&&(Me.needsUpdate=!0)},re.requestPaint();return}let Qe;try{Qe=re.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;re.requestPaint();return}let De=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(De===0||ye===0)return;(_e||w.__width!==De||w.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,De,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=De,w.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:De,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ie.length>0){if(ue&&_e){let re=xe(ie[0]);t.texStorage2D(n.TEXTURE_2D,Xe,C,re.width,re.height)}for(let re=0,Qe=ie.length;re<Qe;re++)K=ie[re],ue?Ee&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ce,Pe,K):t.texImage2D(n.TEXTURE_2D,re,C,ce,Pe,K);x.generateMipmaps=!1}else if(ue){if(_e){let re=xe(ee);t.texStorage2D(n.TEXTURE_2D,Xe,C,re.width,re.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Pe,ee)}else t.texImage2D(n.TEXTURE_2D,0,C,ce,Pe,ee);T(x)&&x.mipmapsAutoUpdate===!0&&E(W),ge.__version=oe.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Te(w,x,U){if(x.image.length!==6)return;let W=Ke(w,x),j=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+U);let oe=i.get(j);if(j.version!==oe.__version||W===!0){t.activeTexture(n.TEXTURE0+U);let ge=dt.getPrimaries(dt.workingColorSpace),Q=x.colorSpace===fi?null:dt.getPrimaries(x.colorSpace),ee=x.colorSpace===fi||ge===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ce=x.isCompressedTexture||x.image[0].isCompressedTexture,Pe=x.image[0]&&x.image[0].isDataTexture,C=[];for(let ye=0;ye<6;ye++)!ce&&!Pe?C[ye]=M(x.image[ye],!0,s.maxCubemapSize):C[ye]=Pe?x.image[ye].image:x.image[ye],C[ye]=se(x,C[ye]);let K=C[0],ie=r.convert(x.format,x.colorSpace),ue=r.convert(x.type),_e=b(x.internalFormat,ie,ue,x.normalized,x.colorSpace),Ee=x.isVideoTexture!==!0,Xe=oe.__version===void 0||W===!0,re=j.dataReady,Qe=S(x,K);ke(n.TEXTURE_CUBE_MAP,x);let De;if(x.isDepthTexture){if(_e=v(x.format===Kn,x.type),Xe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,K.width,K.height,0,ie,ue,null)}else if(ce){Ee&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,_e,K.width,K.height);for(let ye=0;ye<6;ye++){De=C[ye].mipmaps;for(let nt=0;nt<De.length;nt++){let Dt=De[nt];x.format!==Dn?ie!==null?Ee?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Dt.width,Dt.height,ie,Dt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,_e,Dt.width,Dt.height,0,Dt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,0,0,Dt.width,Dt.height,ie,ue,Dt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt,_e,Dt.width,Dt.height,0,ie,ue,Dt.data)}}}else{if(De=x.mipmaps,Ee&&Xe){De.length>0&&Qe++;let ye=xe(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,_e,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Pe){Ee?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,C[ye].width,C[ye].height,ie,ue,C[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,C[ye].width,C[ye].height,0,ie,ue,C[ye].data);for(let nt=0;nt<De.length;nt++){let Me=De[nt].image[ye].image;Ee?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,Me.width,Me.height,ie,ue,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,_e,Me.width,Me.height,0,ie,ue,Me.data)}}else{Ee?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ie,ue,C[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,_e,ie,ue,C[ye]);for(let nt=0;nt<De.length;nt++){let Dt=De[nt];Ee?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,0,0,ie,ue,Dt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,nt+1,_e,ie,ue,Dt.image[ye])}}}T(x)&&x.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),oe.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function fe(w,x,U,W,j,oe){let ge=r.convert(U.format,U.colorSpace),Q=r.convert(U.type),ee=b(U.internalFormat,ge,Q,U.normalized,U.colorSpace),ce=i.get(x),Pe=i.get(U);if(Pe.__renderTarget=x,!ce.__hasExternalTextures){let C=Math.max(1,x.width>>oe),K=Math.max(1,x.height>>oe);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,oe,ee,C,K,x.depth,0,ge,Q,null):t.texImage2D(j,oe,ee,C,K,0,ge,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,j,Pe.__webglTexture,0,ct(x)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,j,Pe.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(w,x,U){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let W=x.depthTexture,j=W&&W.isDepthTexture?W.type:null,oe=v(x.stencilBuffer,j),ge=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(x),oe,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(x),oe,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,oe,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,w)}else{let W=x.textures;for(let j=0;j<W.length;j++){let oe=W[j],ge=r.convert(oe.format,oe.colorSpace),Q=r.convert(oe.type),ee=b(oe.internalFormat,ge,Q,oe.normalized,oe.colorSpace);pe(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(x),ee,x.width,x.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(x),ee,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ee,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(w,x,U){let W=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(x.depthTexture);j.__renderTarget=x;let oe=W?x.depthTexture.image[0]:x.depthTexture.image;(!j.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),W?te(x.depthTexture,0):ve(x.depthTexture,0);let ge=j.__webglTexture,Q=ct(x),ee=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,ce=x.depthTexture.format===Kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===Hn)pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ee,ge,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ce,ee,ge,0);else if(x.depthTexture.format===Kn)pe(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ee,ge,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ce,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(w){let x=i.get(w),U=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let W=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){let j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=W}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let W=0;W<6;W++)Ae(x.__webglFramebuffer[W],w,W);else w.texture.mipmaps.length>0?Ae(x.__webglFramebuffer[0],w,0):Ae(x.__webglFramebuffer,w,0);else if(U){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=n.createRenderbuffer(),Be(x.__webglDepthbuffer[W],w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Be(x.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(w,x,U){let W=i.get(w);x!==void 0&&fe(W.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Ve(w)}function qe(w){let x=w.texture,U=i.get(w),W=i.get(x);w.addEventListener("dispose",O),D(w);let j=w.textures,oe=w.isWebGLCubeRenderTarget===!0,ge=j.length>1;if(ge||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=x.version,a.memory.textures++),oe){U.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){U.__webglFramebuffer[Q]=[];for(let ee=0;ee<x.mipmaps.length;ee++)U.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else U.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)U.__webglFramebuffer[Q]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ge)for(let Q=0,ee=j.length;Q<ee;Q++){let ce=i.get(j[Q]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&pe(w)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Q=0;Q<j.length;Q++){let ee=j[Q];U.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);let ce=r.convert(ee.format,ee.colorSpace),Pe=r.convert(ee.type),C=b(ee.internalFormat,ce,Pe,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),K=ct(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,C,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,U.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(U.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),ke(n.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)fe(U.__webglFramebuffer[Q][ee],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else fe(U.__webglFramebuffer[Q],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(x)?E(n.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Q=0,ee=j.length;Q<ee;Q++){let ce=j[Q],Pe=i.get(ce),C=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Pe.__webglTexture),ke(C,ce),fe(U.__webglFramebuffer,w,ce,n.COLOR_ATTACHMENT0+Q,C,0),T(ce)&&E(C)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,W.__webglTexture),ke(Q,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)fe(U.__webglFramebuffer[ee],w,x,n.COLOR_ATTACHMENT0,Q,ee);else fe(U.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,Q,0);T(x)?E(Q):x.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ve(w)}function P(w){let x=w.textures;for(let U=0,W=x.length;U<W;U++){let j=x[U];if(T(j)&&j.mipmapsAutoUpdate===!0){let oe=R(w),ge=i.get(j).__webglTexture;t.bindTexture(oe,ge),E(oe),t.unbindTexture()}}}let ft=[];function je(w){if(w.samples>0){if(pe(w)===!1){let x=w.textures,U=w.width,W=w.height,j=n.COLOR_BUFFER_BIT,oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(w),Q=x.length>1;if(Q)for(let ce=0;ce<x.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ce=0;ce<x.length;ce++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ce]);let Pe=i.get(x[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,U,W,0,0,U,W,j,n.NEAREST),l===!0&&(ft.length=0,ft.push(n.COLOR_ATTACHMENT0+ce),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ft.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ce=0;ce<x.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ce]);let Pe=i.get(x[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ct(w){return Math.min(s.maxSamples,w.samples)}function pe(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function bt(w){let x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function se(w,x){let U=w.colorSpace,W=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==ar&&U!==fi&&(dt.getTransfer(U)===_t?(W!==Dn||j!==cn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",U)),x}function xe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=J,this.getTextureUnits=he,this.setTextureUnits=Se,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=ne,this.setTextureCube=te,this.rebindTextures=We,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=pe,this.dispose=k}function kv(n,e){function t(i,s=fi){let r,a=dt.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===wo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Tc)return n.BYTE;if(i===Ac)return n.SHORT;if(i===Ns)return n.UNSIGNED_SHORT;if(i===bo)return n.INT;if(i===In)return n.UNSIGNED_INT;if(i===gn)return n.FLOAT;if(i===Ln)return n.HALF_FLOAT;if(i===Pc)return n.ALPHA;if(i===Ic)return n.RGB;if(i===Dn)return n.RGBA;if(i===Hn)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===To)return n.RED;if(i===Ao)return n.RED_INTEGER;if(i===Ii)return n.RG;if(i===Ro)return n.RG_INTEGER;if(i===Co)return n.RGBA_INTEGER;if(i===Hr||i===Vr||i===Gr||i===Wr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Po||i===Io||i===Lo||i===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===Xr||i===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===No||i===Uo)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oo)return r.COMPRESSED_R11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xr)return r.COMPRESSED_RG11_EAC;if(i===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===Zo||i===$o||i===Jo||i===Ko||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===el||i===tl||i===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===el)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===sl||i===qr||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ki?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:Hv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qc=class extends Vn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,p=null,d=null,g=null,_=typeof XRWebGLBinding<"u",u=new jc,f={},M=t.getContextAttributes(),T=null,E=null,R=[],b=[],v=new me,S=null,D=null,A=new Vt;A.viewport=new Tt;let I=new Vt;I.viewport=new Tt;let O=[A,I],L=new yo,B=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Rs,R[Z]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Rs,R[Z]=ve),ve.getGripSpace()},this.getHand=function(Z){let ve=R[Z];return ve===void 0&&(ve=new Rs,R[Z]=ve),ve.getHandSpace()};function q(Z){let ve=b.indexOf(Z.inputSource);if(ve===-1)return;let Re=R[ve];Re!==void 0&&(Re.update(Z.inputSource,Z.frame,c||a),Re.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<R.length;Z++){let ve=b[Z];ve!==null&&(b[Z]=null,R[Z].disconnect(ve))}B=null,k=null,u.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(T),d=null,p=null,m=null,s=null,E=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return m===null&&_&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,ne=null,te=null;M.depth&&(te=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=M.stencil?Kn:Hn,ne=M.stencil?Ki:In);let de={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(de),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new fn(p.textureWidth,p.textureHeight,{format:Dn,type:cn,depthTexture:new hi(p.textureWidth,p.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new fn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:cn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function Y(Z){for(let ve=0;ve<Z.removed.length;ve++){let Re=Z.removed[ve],ne=b.indexOf(Re);ne>=0&&(b[ne]=null,R[ne].disconnect(Re))}for(let ve=0;ve<Z.added.length;ve++){let Re=Z.added[ve],ne=b.indexOf(Re);if(ne===-1){for(let de=0;de<R.length;de++)if(de>=b.length){b.push(Re),ne=de;break}else if(b[de]===null){b[de]=Re,ne=de;break}if(ne===-1)break}let te=R[ne];te&&te.connect(Re)}}function V(Z,ve){ve===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ve.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ve=Z.near,Re=Z.far;u.texture!==null&&(u.depthNear>0&&(ve=u.depthNear),u.depthFar>0&&(Re=u.depthFar)),L.near=I.near=A.near=ve,L.far=I.far=A.far=Re,(B!==L.near||k!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,k=L.far),L.layers.mask=Z.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ne=Z.parent,te=L.cameras;V(L,ne);for(let de=0;de<te.length;de++)V(te[de],ne);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,L,ne)};function J(Z,ve,Re){Re===null?Z.matrix.copy(ve.matrixWorld):(Z.matrix.copy(Re.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ve.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ve.projectionMatrix),Z.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Za*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(L)},this.getCameraTexture=function(Z){return f[Z]};let he=null;function Se(Z,ve){if(h=ve.getViewerPose(c||a),g=ve,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let ne=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,ne=!0);for(let Ce=0;Ce<Re.length;Ce++){let ke=Re[Ce],Ke=null;if(d!==null)Ke=d.getViewport(ke);else{let le=m.getViewSubImage(p,ke);Ke=le.viewport,Ce===0&&(e.setRenderTargetTextures(E,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(E))}let $=O[Ce];$===void 0&&($=new Vt,$.layers.enable(Ce),$.viewport=new Tt,O[Ce]=$),$.matrix.fromArray(ke.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(ke.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ce===0&&(L.matrix.copy($.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ne===!0&&L.cameras.push($)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){m=i.getBinding();let Ce=m.getDepthInformation(Re[0]);Ce&&Ce.isValid&&Ce.texture&&u.init(Ce,s.renderState)}if(te&&te.includes("camera-access")&&_){e.state.unbindTexture(),m=i.getBinding();for(let Ce=0;Ce<Re.length;Ce++){let ke=Re[Ce].camera;if(ke){let Ke=f[ke];Ke||(Ke=new xr,f[ke]=Ke);let $=m.getCameraImage(ke);Ke.sourceTexture=$}}}}for(let Re=0;Re<R.length;Re++){let ne=b[Re],te=R[Re];ne!==null&&te!==void 0&&te.update(ne,ve,c||a)}he&&he(Z,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ne=new ad;Ne.setAnimationLoop(Se),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},Gv=new St,gd=new tt;gd.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e){function t(u,f){u.matrixAutoUpdate===!0&&u.updateMatrix(),f.value.copy(u.matrix)}function i(u,f){f.color.getRGB(u.fogColor.value,zc(n)),f.isFog?(u.fogNear.value=f.near,u.fogFar.value=f.far):f.isFogExp2&&(u.fogDensity.value=f.density)}function s(u,f,M,T,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(u,f):f.isMeshLambertMaterial?(r(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(u,f),m(u,f)):f.isMeshPhongMaterial?(r(u,f),h(u,f),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(u,f),p(u,f),f.isMeshPhysicalMaterial&&d(u,f,E)):f.isMeshMatcapMaterial?(r(u,f),g(u,f)):f.isMeshDepthMaterial?r(u,f):f.isMeshDistanceMaterial?(r(u,f),_(u,f)):f.isMeshNormalMaterial?r(u,f):f.isLineBasicMaterial?(a(u,f),f.isLineDashedMaterial&&o(u,f)):f.isPointsMaterial?l(u,f,M,T):f.isSpriteMaterial?c(u,f):f.isShadowMaterial?(u.color.value.copy(f.color),u.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(u,f){u.opacity.value=f.opacity,f.color&&u.diffuse.value.copy(f.color),f.emissive&&u.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.bumpMap&&(u.bumpMap.value=f.bumpMap,t(f.bumpMap,u.bumpMapTransform),u.bumpScale.value=f.bumpScale,f.side===Yt&&(u.bumpScale.value*=-1)),f.normalMap&&(u.normalMap.value=f.normalMap,t(f.normalMap,u.normalMapTransform),u.normalScale.value.copy(f.normalScale),f.side===Yt&&u.normalScale.value.negate()),f.displacementMap&&(u.displacementMap.value=f.displacementMap,t(f.displacementMap,u.displacementMapTransform),u.displacementScale.value=f.displacementScale,u.displacementBias.value=f.displacementBias),f.emissiveMap&&(u.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,u.emissiveMapTransform)),f.specularMap&&(u.specularMap.value=f.specularMap,t(f.specularMap,u.specularMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest);let M=e.get(f),T=M.envMap,E=M.envMapRotation;T&&(u.envMap.value=T,u.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(gd),u.reflectivity.value=f.reflectivity,u.ior.value=f.ior,u.refractionRatio.value=f.refractionRatio),f.lightMap&&(u.lightMap.value=f.lightMap,u.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,u.lightMapTransform)),f.aoMap&&(u.aoMap.value=f.aoMap,u.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,u.aoMapTransform))}function a(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform))}function o(u,f){u.dashSize.value=f.dashSize,u.totalSize.value=f.dashSize+f.gapSize,u.scale.value=f.scale}function l(u,f,M,T){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.size.value=f.size*M,u.scale.value=T*.5,f.map&&(u.map.value=f.map,t(f.map,u.uvTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function c(u,f){u.diffuse.value.copy(f.color),u.opacity.value=f.opacity,u.rotation.value=f.rotation,f.map&&(u.map.value=f.map,t(f.map,u.mapTransform)),f.alphaMap&&(u.alphaMap.value=f.alphaMap,t(f.alphaMap,u.alphaMapTransform)),f.alphaTest>0&&(u.alphaTest.value=f.alphaTest)}function h(u,f){u.specular.value.copy(f.specular),u.shininess.value=Math.max(f.shininess,1e-4)}function m(u,f){f.gradientMap&&(u.gradientMap.value=f.gradientMap)}function p(u,f){u.metalness.value=f.metalness,f.metalnessMap&&(u.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,u.metalnessMapTransform)),u.roughness.value=f.roughness,f.roughnessMap&&(u.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,u.roughnessMapTransform)),f.envMap&&(u.envMapIntensity.value=f.envMapIntensity)}function d(u,f,M){u.ior.value=f.ior,f.diffuseRoughness>0&&(u.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),f.sheen>0&&(u.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),u.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(u.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,u.sheenColorMapTransform)),f.sheenRoughnessMap&&(u.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,u.sheenRoughnessMapTransform))),f.clearcoat>0&&(u.clearcoat.value=f.clearcoat,u.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(u.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,u.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(u.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Yt&&u.clearcoatNormalScale.value.negate())),f.dispersion>0&&(u.dispersion.value=f.dispersion),f.retroreflectivity>0&&(u.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(u.iridescence.value=f.iridescence,u.iridescenceIOR.value=f.iridescenceIOR,u.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(u.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,u.iridescenceMapTransform)),f.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),f.transmission>0&&(u.transmission.value=f.transmission,u.transmissionSamplerMap.value=M.texture,u.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(u.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,u.transmissionMapTransform)),u.thickness.value=f.thickness,f.thicknessMap&&(u.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=f.attenuationDistance,u.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(u.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(u.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=f.specularIntensity,u.specularColor.value.copy(f.specularColor),f.specularColorMap&&(u.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,u.specularColorMapTransform)),f.specularIntensityMap&&(u.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,u.specularIntensityMapTransform))}function g(u,f){f.matcap&&(u.matcap.value=f.matcap)}function _(u,f){let M=e.get(f).light;u.referencePosition.value.setFromMatrixPosition(M.matrixWorld),u.nearDistance.value=M.shadow.camera.near,u.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,e,t,i){let s={},r={};function a(M,T){let E=T.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,T){let E=s[M.id];E===void 0&&(g(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",u));let R=T.program;i.updateUBOMapping(M,R);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=n.createBuffer(),E=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],E=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let b=0,v=E.length;b<v;b++){let S=E[b];if(Array.isArray(S))for(let D=0,A=S.length;D<A;D++)h(S[D],b,D,R);else h(S,b,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,E,R){if(p(M,T,E,R)===!0){let b=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){let A=v[D],I=_(A,!0);m(A,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function m(M,T,E){typeof M=="number"||typeof M=="boolean"?T[E]=M:M.isMatrix3?(T[E]=M.elements[0],T[E+1]=M.elements[1],T[E+2]=M.elements[2],T[E+3]=0,T[E+4]=M.elements[3],T[E+5]=M.elements[4],T[E+6]=M.elements[5],T[E+7]=0,T[E+8]=M.elements[6],T[E+9]=M.elements[7],T[E+10]=M.elements[8],T[E+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-E),E):M.toArray(T,E)}function p(M,T,E,R){let b=M.value,v=T+"_"+E;if(Array.isArray(b)){R[v]===void 0&&(R[v]=[]);let S=R[v],D=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(D=!0);return D}return d(b,R,v)}function d(M,T,E){if(T[E]===void 0)return typeof M=="number"||typeof M=="boolean"?T[E]=M:ArrayBuffer.isView(M)?T[E]=M.slice():T[E]=M.clone(),!0;{let R=T[E];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let T=M.uniforms,E=0,R=16;for(let v=0,S=T.length;v<S;v++){let D=Array.isArray(T[v])?T[v]:[T[v]];for(let A=0,I=D.length;A<I;A++){let O=D[A],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[v])||Array.isArray(O.value),k=E;for(let z=0,Y=L.length;z<Y;z++){let V=L[z],J=_(V,B),he=E%R,Se=he%J.boundary,Ne=he+Se;E+=Se,Ne!==0&&R-Ne<J.storage&&(E+=R-Ne),z===0&&(k=E),E+=J.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((E-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let b=E%R;return b>0&&(E+=R-b),M.__size=E,M.__cache={},this}function _(M,T){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function u(M){let T=M.target;T.removeEventListener("dispose",u),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function Yv(){return jn===null&&(jn=new mr(qv,16,16,Ii,Ln),jn.name="DFG_LUT",jn.minFilter=an,jn.magFilter=an,jn.wrapS=zn,jn.wrapT=zn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var Os=class{constructor(e={}){let{canvas:t=Au(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:d=cn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,u=new Set([Co,Ro,Ao]),f=new Set([cn,In,Ns,Ki,wo,Eo]),M=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,v=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,O=null,L=null,B=null,k=null;this._outputColorSpace=jt;let q=0,z=0,Y=null,V=-1,J=null,he=new Tt,Se=new Tt,Ne=null,Z=new it(0),ve=0,Re=t.width,ne=t.height,te=1,de=null,Je=null,Ce=new Tt(0,0,Re,ne),ke=new Tt(0,0,Re,ne),Ke=!1,$=new Si,le=new ja,ae=!1,Te=!1,fe=new St,Be=new F,Ae=new Tt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function qe(){return Y===null?te:1}let P=i;function ft(y,N){return t.getContext(y,N)}let je,ct,pe,bt,se,xe,w,x,U,W,j,oe,ge,Q,ee,ce,Pe,C,K,ie,ue,_e,Ee;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let N="webgl2";if(P=ft(N,y),P===null)throw ft(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(y){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ye("WebGLRenderer: "+y.message),y}function Xe(){je=new s0(P),je.init(),ue=new kv(P,je),ct=new Yg(P,je,e,ue),pe=new Bv(P,je),ct.reversedDepthBuffer&&p&&pe.buffers.depth.setReversed(!0),L=P.createFramebuffer(),B=P.createFramebuffer(),k=P.createFramebuffer(),bt=new o0(P),se=new wv,xe=new zv(P,je,pe,se,ct,ue,bt),w=new i0(A),x=new ap(P),_e=new Xg(P,x),U=new r0(P,x,bt,_e),W=new c0(P,U,x,_e,bt),C=new l0(P,ct,xe),ee=new Zg(se),j=new bv(A,w,je,ct,_e,ee),oe=new Wv(A,se),ge=new Tv,Q=new Lv(je),Pe=new Wg(A,w,pe,W,g,l),ce=new Ov(A,W,ct),Ee=new Xv(P,bt,ct,pe),K=new qg(P,je,bt),ie=new a0(P,je,bt),bt.programs=j.programs,A.capabilities=ct,A.extensions=je,A.properties=se,A.renderLists=ge,A.shadowMap=ce,A.state=pe,A.info=bt}_!==cn&&(D=new u0(_,t.width,t.height,o,s,r));let re=new Qc(A,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let y=je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(y){y===void 0||y===te||(te=y,this.setSize(Re,ne,!1))},this.getSize=function(y){return y.set(Re,ne)},this.setSize=function(y,N,X=!0){if(re.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=y,ne=N,t.width=Math.floor(y*te),t.height=Math.floor(N*te),X===!0&&(t.style.width=y+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(Re*te,ne*te).floor()},this.setDrawingBufferSize=function(y,N,X){Re=y,ne=N,te=X,t.width=Math.floor(y*X),t.height=Math.floor(N*X),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,y,N)},this.setEffects=function(y){if(_===cn){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let N=0;N<y.length;N++)if(y[N].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(he)},this.getViewport=function(y){return y.copy(Ce)},this.setViewport=function(y,N,X,H){y.isVector4?Ce.set(y.x,y.y,y.z,y.w):Ce.set(y,N,X,H),pe.viewport(he.copy(Ce).multiplyScalar(qe()).round())},this.getScissor=function(y){return y.copy(ke)},this.setScissor=function(y,N,X,H){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,N,X,H),pe.scissor(Se.copy(ke).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(y){pe.setScissorTest(Ke=y)},this.setOpaqueSort=function(y){de=y},this.setTransparentSort=function(y){Je=y},this.getClearColor=function(y){return y.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(y=!0,N=!0,X=!0){let H=0;if(y){let G=!1;if(Y!==null){let be=Y.texture.format;G=u.has(be)}if(G){let be=Y.texture.type,Ue=f.has(be),we=Pe.getClearColor(),Le=Pe.getClearAlpha(),Ge=we.r,$e=we.g,ut=we.b;Ue?(M[0]=Ge,M[1]=$e,M[2]=ut,M[3]=Le,P.clearBufferuiv(P.COLOR,0,M)):(T[0]=Ge,T[1]=$e,T[2]=ut,T[3]=Le,P.clearBufferiv(P.COLOR,0,T))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),D!==null&&D.dispose(),Pe.dispose(),ge.dispose(),Q.dispose(),xe.dispose(),se.dispose(),w.dispose(),W.dispose(),U.dispose(),_e.dispose(),Ee.dispose(),j.dispose(),re.dispose(),re.removeEventListener("sessionstart",et),re.removeEventListener("sessionend",Mt),mt.stop()};function Qe(y){y.preventDefault(),Fc("WebGLRenderer: Context Lost."),I=!0}function De(){Fc("WebGLRenderer: Context Restored."),I=!1;let y=bt.autoReset,N=ce.enabled,X=ce.autoUpdate,H=ce.needsUpdate,G=ce.type;Xe(),bt.autoReset=y,ce.enabled=N,ce.autoUpdate=X,ce.needsUpdate=H,ce.type=G}function ye(y){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function nt(y){let N=y.target;N.removeEventListener("dispose",nt),Dt(N)}function Dt(y){Me(y),se.remove(y)}function Me(y){let N=se.get(y).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,X,H,G,be){N===null&&(N=Ve);let Ue=G.isMesh&&G.matrixWorld.determinantAffine()<0,we=El(y,N,X,H,G);pe.setMaterial(H,Ue);let Le=X.index,Ge=1;if(H.wireframe===!0){if(Le=U.getWireframeAttribute(X),Le===void 0)return;Ge=2}let $e=X.drawRange,ut=X.attributes.position,Oe=$e.start*Ge,lt=($e.start+$e.count)*Ge;be!==null&&(Oe=Math.max(Oe,be.start*Ge),lt=Math.min(lt,(be.start+be.count)*Ge)),Le!==null?(Oe=Math.max(Oe,0),lt=Math.min(lt,Le.count)):ut!=null&&(Oe=Math.max(Oe,0),lt=Math.min(lt,ut.count));let Nt=lt-Oe;if(Nt<0||Nt===1/0)return;_e.setup(G,H,we,X,Le);let Et,wt=K;if(Le!==null&&(Et=x.get(Le),wt=ie,wt.setIndex(Et)),G.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*qe()),wt.setMode(P.LINES)):wt.setMode(P.TRIANGLES);else if(G.isLine){let Zt=H.linewidth;Zt===void 0&&(Zt=1),pe.setLineWidth(Zt*qe()),G.isLineSegments?wt.setMode(P.LINES):G.isLineLoop?wt.setMode(P.LINE_LOOP):wt.setMode(P.LINE_STRIP)}else G.isPoints?wt.setMode(P.POINTS):G.isSprite&&wt.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(je.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Zt=G._multiDrawStarts,Fe=G._multiDrawCounts,rn=G._multiDrawCount,gt=Le?x.get(Le).bytesPerElement:1,Fi=se.get(H).currentProgram.getUniforms();for(let $t=0;$t<rn;$t++)Fi.setValue(P,"_gl_DrawID",$t),wt.render(Zt[$t]/gt,Fe[$t])}else if(G.isInstancedMesh)wt.renderInstances(Oe,Nt,G.count);else if(X.isInstancedBufferGeometry){let Zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Fe=Math.min(X.instanceCount,Zt);wt.renderInstances(Oe,Nt,Fe)}else wt.render(Oe,Nt)};function ht(y,N,X,H){O!==null&&y.isNodeMaterial&&O.setObject(H,y),ae===!0&&ee.setState(y,X,!1),y.transparent===!0&&y.side===$n&&y.forceSinglePass===!1?(y.side=Yt,y.needsUpdate=!0,os(y,N,H),y.side=Ci,y.needsUpdate=!0,os(y,N,H),y.side=$n):os(y,N,H)}this.compile=function(y,N,X=null){X===null&&(X=y),O!==null&&O.renderStart(y,N,X),b=Q.get(X),b.init(N),S.push(b),X.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==X&&y.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Te=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Te),ae===!0&&ee.setGlobalState(this.clippingPlanes,N),O!==null&&ce.render(b.state.shadowsArray,X,N);let H=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let be=G.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let we=be[Ue];ht(we,X,N,G),H.add(we)}else ht(be,X,N,G),H.add(be)}),b=S.pop(),O!==null&&O.renderEnd(),H},this.compileAsync=function(y,N,X=null){let H=this.compile(y,N,X);return new Promise(G=>{function be(){if(H.forEach(function(Ue){let Le=se.get(Ue).currentProgram;(Le===void 0||Le.isReady())&&H.delete(Ue)}),H.size===0){G(y);return}setTimeout(be,10)}je.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ze=null;function He(y){ze&&ze(y)}function et(){mt.stop()}function Mt(){mt.start()}let mt=new ad;mt.setAnimationLoop(He),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(y){ze=y,re.setAnimationLoop(y),y===null?mt.stop():mt.start()},re.addEventListener("sessionstart",et),re.addEventListener("sessionend",Mt),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(y,N);let X=re.enabled===!0&&re.isPresenting===!0,H=D!==null&&(Y===null||X)&&D.begin(A,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(N),N=re.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,N,Y),b=Q.get(y,S.length),b.init(N),b.state.textureUnits=xe.getTextureUnits(),S.push(b),fe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?le.setFromArrayCamera(N):$.setFromProjectionMatrix(fe,xn,N.reversedDepth),Te=this.localClippingEnabled,ae=ee.init(this.clippingPlanes,Te),R=ge.get(y,v.length),R.init(),v.push(R),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ue=A.xr.getDepthSensingMesh();Ue!==null&&ti(Ue,N,-1/0,A.sortObjects)}ti(y,N,0,A.sortObjects),R.finish(),O!==null&&O.updateLights(b.state.lightsArray),A.sortObjects===!0&&R.sort(de,Je),We=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,We&&Pe.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),ae===!0&&ee.beginShadows();let G=b.state.shadowsArray;if(ce.render(G,y,N),ae===!0&&ee.endShadows(),(H&&D.hasRenderPass())===!1){let Ue=R.opaque,we=R.transmissive;if(b.setupLights(),N.isArrayCamera){let Le=N.cameras;if(we.length>0)for(let Ge=0,$e=Le.length;Ge<$e;Ge++){let ut=Le[Ge];Ui(Ue,we,y,ut)}We&&Pe.render(y);for(let Ge=0,$e=Le.length;Ge<$e;Ge++){let ut=Le[Ge];rs(R,y,ut,ut.viewport)}}else we.length>0&&Ui(Ue,we,y,N),We&&Pe.render(y),rs(R,y,N)}Y!==null&&z===0&&(xe.updateMultisampleRenderTarget(Y),xe.updateRenderTargetMipmap(Y)),H&&D.end(A),y.isScene===!0&&y.onAfterRender(A,y,N),_e.resetDefaultState(),V=-1,J=null,S.pop(),S.length>0?(b=S[S.length-1],xe.setTextureUnits(b.state.textureUnits),ae===!0&&ee.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,O!==null&&O.renderEnd()};function ti(y,N,X,H){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let Ue=N.isArrayCamera?le:$;if(!y.frustumCulled||y.intersectsFrustum(Ue)){H&&Ae.setFromMatrixPosition(y.matrixWorld).applyMatrix4(fe);let we=W.update(y),Le=y.material;Le.visible&&R.push(y,we,Le,X,Ae.z,null,N)}}else if(y.isMesh||y.isLine||y.isPoints){let Ue=N.isArrayCamera?le:$;if(!y.frustumCulled||y.intersectsFrustum(Ue)){let we=W.update(y),Le=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ae.copy(y.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ae.copy(we.boundingSphere.center)),Ae.applyMatrix4(y.matrixWorld).applyMatrix4(fe)),Array.isArray(Le)){let Ge=we.groups;for(let $e=0,ut=Ge.length;$e<ut;$e++){let Oe=Ge[$e],lt=Le[Oe.materialIndex];lt&&lt.visible&&R.push(y,we,lt,X,Ae.z,Oe,N)}}else Le.visible&&R.push(y,we,Le,X,Ae.z,null,N)}}}let be=y.children;for(let Ue=0,we=be.length;Ue<we;Ue++)ti(be[Ue],N,X,H)}function rs(y,N,X,H){let{opaque:G,transmissive:be,transparent:Ue}=y;b.setupLightsView(X),ae===!0&&ee.setGlobalState(A.clippingPlanes,X),H&&pe.viewport(he.copy(H)),G.length>0&&as(G,N,X),be.length>0&&as(be,N,X),Ue.length>0&&as(Ue,N,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ui(y,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Oe=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new fn(1,1,{generateMipmaps:!0,type:Oe?Ln:cn,minFilter:Ji,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let be=b.state.transmissionRenderTarget[H.id],Ue=H.viewport||he;be.setSize(Ue.z*A.transmissionResolutionScale,Ue.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Le=A.getActiveCubeFace(),Ge=A.getActiveMipmapLevel();A.setRenderTarget(be),A.getClearColor(Z),ve=A.getClearAlpha(),ve<1&&A.setClearColor(16777215,.5),A.clear(),We&&Pe.render(X);let $e=A.toneMapping;A.toneMapping=Jn;let ut=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ae===!0&&ee.setGlobalState(A.clippingPlanes,H),as(y,X,H),xe.updateMultisampleRenderTarget(be),xe.updateRenderTargetMipmap(be),je.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let lt=0,Nt=N.length;lt<Nt;lt++){let Et=N[lt],{object:wt,geometry:Zt,material:Fe,group:rn}=Et;if(Fe.side===$n&&wt.layers.test(H.layers)){let gt=Fe.side;Fe.side=Yt,Fe.needsUpdate=!0,ia(wt,X,H,Zt,Fe,rn),Fe.side=gt,Fe.needsUpdate=!0,Oe=!0}}Oe===!0&&(xe.updateMultisampleRenderTarget(be),xe.updateRenderTargetMipmap(be))}A.setRenderTarget(we,Le,Ge),A.setClearColor(Z,ve),ut!==void 0&&(H.viewport=ut),A.toneMapping=$e}function as(y,N,X){let H=N.isScene===!0?N.overrideMaterial:null;for(let G=0,be=y.length;G<be;G++){let Ue=y[G],{object:we,geometry:Le,group:Ge}=Ue,$e=Ue.material;$e.allowOverride===!0&&H!==null&&($e=H),we.layers.test(X.layers)&&ia(we,N,X,Le,$e,Ge)}}function ia(y,N,X,H,G,be){O!==null&&G.isNodeMaterial&&O.setObject(y,G),y.onBeforeRender(A,N,X,H,G,be),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(A,N,X,H,y,be),G.transparent===!0&&G.side===$n&&G.forceSinglePass===!1?(G.side=Yt,G.needsUpdate=!0,A.renderBufferDirect(X,N,H,G,y,be),G.side=Ci,G.needsUpdate=!0,A.renderBufferDirect(X,N,H,G,y,be),G.side=$n):A.renderBufferDirect(X,N,H,G,y,be),y.onAfterRender(A,N,X,H,G,be)}function wl(y){let N=0;for(let X of y)X.texture!==null&&N++;return N}function os(y,N,X){N.isScene!==!0&&(N=Ve);let H=se.get(y),G=b.state.lights,be=b.state.shadowsArray,Ue=G.state.version,we=j.getParameters(y,G.state,be,N,X,b.state.lightProbeGridArray),Le=j.getProgramCacheKey(we),Ge=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let $e=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=w.get(y.envMap||H.environment,$e),H.envMapRotation=H.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Ge===void 0&&(y.addEventListener("dispose",nt),Ge=new Map,H.programs=Ge,H.programVariants=new Map);let ut=Ge.get(Le);if(ut!==void 0){if(H.currentProgram===ut&&H.lightsStateVersion===Ue)return $s(y,we),ut}else we.uniforms=j.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,X,we),y.onBeforeCompile(we,A),ut=j.acquireProgram(we,Le),Ge.set(Le,ut),H.uniforms=we.uniforms;let Oe=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Oe.clippingPlanes=ee.uniform),$s(y,we),H.needsLights=Tl(y),H.lightsStateVersion=Ue,H.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.sunLights.value=G.state.sun,Oe.sunLightShadows.value=G.state.sunShadow,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.sunShadowMatrix.value=G.state.sunShadowMatrix,Oe.sunShadowCascade.value=G.state.sunShadowCascade,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=wl(b.state.lightProbeGridArray),H.currentProgram=ut,H.uniformsList=null,ut}function hh(y,N,X,H,G){let be=se.get(y),Ue=be.currentProgram.id+","+H+","+G,we=be.programVariants.get(Ue);return we===void 0?(we=os(y,N,X),be.programVariants.set(Ue,we)):(be.currentProgram=we,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=G),we}function Zs(y){if(y.uniformsList===null){let N=y.currentProgram.getUniforms();y.uniformsList=Fs.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function $s(y,N){let X=se.get(y);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function El(y,N,X,H,G){N.isScene!==!0&&(N=Ve),xe.resetTextureUnits();let be=N.fog,Ue=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,we=Y===null?A.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:dt.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ge=w.get(H.envMap||Ue,Le),$e=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ut=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!X.morphAttributes.position,lt=!!X.morphAttributes.normal,Nt=!!X.morphAttributes.color,Et=Jn;H.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Et=A.toneMapping);let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Zt=wt!==void 0?wt.length:0,Fe=se.get(H),rn=b.state.lights;if(ae===!0&&(Te===!0||y!==J)){let At=y===J&&H.id===V;ee.setState(H,y,At)}let gt=!1,Fi=!1;H.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==rn.state.version||G.isBatchedMesh&&Fe.batching===!1||!G.isBatchedMesh&&Fe.batching===!0||G.isBatchedMesh&&Fe.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Fe.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Fe.instancing===!1||!G.isInstancedMesh&&Fe.instancing===!0||G.isSkinnedMesh&&Fe.skinning===!1||!G.isSkinnedMesh&&Fe.skinning===!0||G.isInstancedMesh&&Fe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Fe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Fe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Fe.instancingMorph===!1&&G.morphTexture!==null||Fe.envMap!==Ge||H.fog===!0&&Fe.fog!==be||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ee.numPlanes||Fe.numIntersection!==ee.numIntersection)||Fe.vertexAlphas!==$e||Fe.vertexTangents!==ut||Fe.morphTargets!==Oe||Fe.morphNormals!==lt||Fe.morphColors!==Nt||Fe.morphTargetsCount!==Zt||Fe.numLightProbeGrids!==wl(b.state.lightProbeGridArray)?gt=!0:(Fe.outputColorSpace!==we||Fe.toneMapping!==Et)&&(Fi=!0):(gt=!0,Fe.__version=H.version);let $t=Fe.currentProgram;(gt===!0||Fi===!0)&&($t=Fi===!0?hh(H,N,G,we,Et):os(H,N,G),O&&H.isNodeMaterial&&O.onUpdateProgram(H,$t,Fe));let ra=!1,vi=!1,Oi=!1,pt=$t.getUniforms(),Ht=Fe.uniforms;if(pe.useProgram($t.program)&&(ra=!0,vi=!0,Oi=!0),H.id!==V&&(V=H.id,vi=!0),ra||J!==y){pe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),pt.setValue(P,"projectionMatrix",y.projectionMatrix),pt.setValue(P,"viewMatrix",y.matrixWorldInverse);let Ot=pt.map.cameraPosition;Ot!==void 0&&Ot.setValue(P,Be.setFromMatrixPosition(y.matrixWorld)),ct.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&pt.setValue(P,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,vi=!0,Oi=!0)}if(Fe.needsLights&&(rn.state.sunShadowMap.length>0&&pt.setValue(P,"sunShadowMap",rn.state.sunShadowMap,xe),rn.state.directionalShadowMap.length>0&&pt.setValue(P,"directionalShadowMap",rn.state.directionalShadowMap,xe),rn.state.spotShadowMap.length>0&&pt.setValue(P,"spotShadowMap",rn.state.spotShadowMap,xe),rn.state.pointShadowMap.length>0&&pt.setValue(P,"pointShadowMap",rn.state.pointShadowMap,xe)),G.isSkinnedMesh){pt.setOptional(P,G,"bindMatrix"),pt.setOptional(P,G,"bindMatrixInverse");let At=G.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),pt.setValue(P,"boneTexture",At.boneTexture,xe))}G.isBatchedMesh&&(pt.setOptional(P,G,"batchingTexture"),pt.setValue(P,"batchingTexture",G._matricesTexture,xe),pt.setOptional(P,G,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",G._indirectTexture,xe),pt.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",G._colorsTexture,xe));let wn=X.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&C.update(G,X,$t),(vi||Fe.receiveShadow!==G.receiveShadow)&&(Fe.receiveShadow=G.receiveShadow,pt.setValue(P,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(Ht.envMapIntensity.value=N.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=Yv()),vi){if(pt.setValue(P,"toneMappingExposure",A.toneMappingExposure),Fe.needsLights&&sa(Ht,Oi),be&&H.fog===!0&&oe.refreshFogUniforms(Ht,be),oe.refreshMaterialUniforms(Ht,H,te,ne,b.state.transmissionRenderTarget[y.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let At=E,Ot=0;for(let Fn of b.state.lightProbeGridArray)Fn.texture!==null&&(At.textures[Ot]=Fn.texture,At.min[Ot]=Fn.boundingBox.min,At.max[Ot]=Fn.boundingBox.max,At.resolution[Ot]=Fn.resolution,At.intensity[Ot]=Fn.intensity,Ot++);for(let Fn in At)At[Fn].length=Ot;Ht.probesSH.value=At.textures,Ht.probesMin.value=At.min,Ht.probesMax.value=At.max,Ht.probesResolution.value=At.resolution,Ht.probesIntensity.value=At.intensity}Fs.upload(P,Zs(Fe),Ht,xe)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fs.upload(P,Zs(Fe),Ht,xe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&pt.setValue(P,"center",G.center),pt.setValue(P,"modelViewMatrix",G.modelViewMatrix),pt.setValue(P,"normalMatrix",G.normalMatrix),pt.setValue(P,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let At=H.uniformsGroups;for(let Ot=0,Fn=At.length;Ot<Fn;Ot++){let uh=At[Ot];Ee.update(uh,$t),Ee.bind(uh,$t)}}return $t}function sa(y,N){y.ambientLightColor.needsUpdate=N,y.sunLights.needsUpdate=N,y.sunLightShadows.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Tl(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,N,X){let H=se.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),se.get(y.texture).__webglTexture=N,se.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,N){let X=se.get(y);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,X=0){Y=y,q=N,z=X;let H=null,G=!1,be=!1;if(y){let we=se.get(y);if(we.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(P.FRAMEBUFFER,we.__webglFramebuffer),he.copy(y.viewport),Se.copy(y.scissor),Ne=y.scissorTest,pe.viewport(he),pe.scissor(Se),pe.setScissorTest(Ne),V=-1;return}else if(we.__webglFramebuffer===void 0)xe.setupRenderTarget(y);else if(we.__hasExternalTextures)xe.rebindTextures(y,se.get(y.texture).__webglTexture,se.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let $e=y.depthTexture;if(we.__boundDepthTexture!==$e){if($e!==null&&se.has($e)&&(y.width!==$e.image.width||y.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(y)}}let Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let Ge=se.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ge[N])?H=Ge[N][X]:H=Ge[N],G=!0):y.samples>0&&xe.useMultisampledRTT(y)===!1?H=se.get(y).__webglMultisampledFramebuffer:Array.isArray(Ge)?H=Ge[X]:H=Ge,he.copy(y.viewport),Se.copy(y.scissor),Ne=y.scissorTest}else he.copy(Ce).multiplyScalar(te).round(),Se.copy(ke).multiplyScalar(te).round(),Ne=Ke;if(X!==0&&(H=L),pe.bindFramebuffer(P.FRAMEBUFFER,H)&&pe.drawBuffers(y,H),pe.viewport(he),pe.scissor(Se),pe.setScissorTest(Ne),G){let we=se.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,we.__webglTexture,X)}else if(be){let we=N;for(let Le=0;Le<y.textures.length;Le++){let Ge=se.get(y.textures[Le]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,X,we)}}else if(y!==null&&X!==0){let we=se.get(y.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,we.__webglTexture,X)}V=-1};function ls(y){let N=se.get(y);return(N.__readFormat!==y.format||N.__readType!==y.type)&&(N.__readFormat=y.format,N.__readType=y.type,N.__formatReadable=ct.textureFormatReadable(y.format),N.__typeReadable=ct.textureTypeReadable(y.type)),N}this.readRenderTargetPixels=function(y,N,X,H,G,be,Ue,we=0){if(!(y&&y.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ge=pe.getBoundFramebuffer(P.READ_FRAMEBUFFER);pe.bindFramebuffer(P.READ_FRAMEBUFFER,Le);try{let $e=y.textures[we],ut=$e.format,Oe=$e.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we);let lt=ls($e);if(lt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-H&&X>=0&&X<=y.height-G&&P.readPixels(N,X,H,G,ue.convert(ut),ue.convert(Oe),be)}finally{pe.bindFramebuffer(P.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(y,N,X,H,G,be,Ue,we=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=se.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le)if(N>=0&&N<=y.width-H&&X>=0&&X<=y.height-G){let Ge=pe.getBoundFramebuffer(P.READ_FRAMEBUFFER);pe.bindFramebuffer(P.READ_FRAMEBUFFER,Le);let $e=y.textures[we],ut=$e.format,Oe=$e.type;y.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+we);let lt=ls($e);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.bufferData(P.PIXEL_PACK_BUFFER,be.byteLength,P.STREAM_READ),P.readPixels(N,X,H,G,ue.convert(ut),ue.convert(Oe),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(P.READ_FRAMEBUFFER,Ge);let Et=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Cu(P,Et,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,be),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Nt),P.deleteSync(Et),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,N=null,X=0){let H=Math.pow(2,-X),G=Math.floor(y.image.width*H),be=Math.floor(y.image.height*H),Ue=N!==null?N.x:0,we=N!==null?N.y:0;xe.setTexture2D(y,0),pe.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Ue,we,G,be),pe.unbindTexture()},this.copyTextureToTexture=function(y,N,X=null,H=null,G=0,be=0){let Ue,we,Le,Ge,$e,ut,Oe,lt,Nt,Et=y.isCompressedTexture?y.mipmaps[be]:y.image;if(X!==null)Ue=X.max.x-X.min.x,we=X.max.y-X.min.y,Le=X.isBox3?X.max.z-X.min.z:1,Ge=X.min.x,$e=X.min.y,ut=X.isBox3?X.min.z:0;else{let pt=Math.pow(2,-G);Ue=Math.floor(y.width*pt),we=Math.floor(y.height*pt),y.isDataArrayTexture?Le=Et.depth:y.isData3DTexture?Le=Math.floor(Et.depth*pt):Le=1,Ge=0,$e=0,ut=0}H!==null?(Oe=H.x,lt=H.y,Nt=H.z):(Oe=0,lt=0,Nt=0);let wt=ue.convert(N.format),Zt=ue.convert(N.type),Fe;N.isData3DTexture?(xe.setTexture3D(N,0),Fe=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(xe.setTexture2DArray(N,0),Fe=P.TEXTURE_2D_ARRAY):(xe.setTexture2D(N,0),Fe=P.TEXTURE_2D),pe.activeTexture(P.TEXTURE0),pe.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),pe.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pe.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let rn=pe.getParameter(P.UNPACK_ROW_LENGTH),gt=pe.getParameter(P.UNPACK_IMAGE_HEIGHT),Fi=pe.getParameter(P.UNPACK_SKIP_PIXELS),$t=pe.getParameter(P.UNPACK_SKIP_ROWS),ra=pe.getParameter(P.UNPACK_SKIP_IMAGES);pe.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),pe.pixelStorei(P.UNPACK_SKIP_ROWS,$e),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,ut);let vi=y.isDataArrayTexture||y.isData3DTexture,Oi=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){let pt=se.get(y),Ht=se.get(N),wn=se.get(pt.__renderTarget),At=se.get(Ht.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,wn.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<Le;Ot++)vi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(y).__webglTexture,G,ut+Ot),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.get(N).__webglTexture,be,Nt+Ot)),P.blitFramebuffer(Ge,$e,Ge+Ue,$e+we,Oe,lt,Oe+Ue,lt+we,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||se.has(y)){let pt=se.get(y),Ht=se.get(N);pe.bindFramebuffer(P.READ_FRAMEBUFFER,B),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,k);for(let wn=0;wn<Le;wn++)vi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.__webglTexture,G,ut+wn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pt.__webglTexture,G),Oi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.__webglTexture,be,Nt+wn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,be),G!==0?P.blitFramebuffer(Ge,$e,Ge+Ue,$e+we,Oe,lt,Oe+Ue,lt+we,P.COLOR_BUFFER_BIT,P.NEAREST):Oi?P.copyTexSubImage3D(Fe,be,Oe,lt,Nt+wn,Ge,$e,Ue,we):P.copyTexSubImage2D(Fe,be,Oe,lt,Ge,$e,Ue,we);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Oi?y.isDataTexture||y.isData3DTexture?P.texSubImage3D(Fe,be,Oe,lt,Nt,Ue,we,Le,wt,Zt,Et.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,be,Oe,lt,Nt,Et.width,Et.height,Le,wt,Et.data):P.texSubImage3D(Fe,be,Oe,lt,Nt,Ue,we,Le,wt,Zt,Et):y.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,be,Oe,lt,Ue,we,wt,Zt,Et.data):y.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,be,Oe,lt,Et.width,Et.height,wt,Et.data):P.texSubImage2D(P.TEXTURE_2D,be,Oe,lt,Ue,we,wt,Zt,Et);pe.pixelStorei(P.UNPACK_ROW_LENGTH,rn),pe.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(P.UNPACK_SKIP_PIXELS,Fi),pe.pixelStorei(P.UNPACK_SKIP_ROWS,$t),pe.pixelStorei(P.UNPACK_SKIP_IMAGES,ra),be===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(Fe),pe.unbindTexture()},this.initRenderTarget=function(y){se.get(y).__webglFramebuffer===void 0&&xe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?xe.setTextureCube(y,0):y.isData3DTexture?xe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?xe.setTexture2DArray(y,0):xe.setTexture2D(y,0),pe.unbindTexture()},this.resetState=function(){q=0,z=0,Y=null,pe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Hs=class extends li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Zn;e.deleteAttribute("uv");let t=new qt({side:Yt}),i=new qt,s=new ui(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new st(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gi(e,i,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new st(e,ks(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new st(e,ks(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new st(e,ks(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new st(e,ks(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new st(e,ks(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new st(e,ks(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ks(n){return new Pr({color:0,emissive:16777215,emissiveIntensity:n})}var Kr=new F;function Mn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Kr.copy(e),Kr[i]=0,Kr.normalize();let c=.5*a/(a+o),h=1-Kr.angleTo(n)/l;return Math.sign(Kr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var jr=class n extends Zn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,i).divideScalar(2).subScalar(r),m=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,g=m.length/6,_=new F,u=.5/a;for(let f=0,M=0;f<m.length;f+=3,M+=2)switch(l.fromArray(m,f),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),m[f+0]=h.x*Math.sign(l.x)+c.x*r,m[f+1]=h.y*Math.sign(l.y)+c.y*r,m[f+2]=h.z*Math.sign(l.z)+c.z*r,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),d[M+0]=Mn(_,c,"z","y",r,i),d[M+1]=1-Mn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[M+0]=1-Mn(_,c,"z","y",r,i),d[M+1]=1-Mn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[M+0]=1-Mn(_,c,"x","z",r,e),d[M+1]=Mn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[M+0]=1-Mn(_,c,"x","z",r,e),d[M+1]=1-Mn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[M+0]=1-Mn(_,c,"x","y",r,e),d[M+1]=1-Mn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[M+0]=Mn(_,c,"x","y",r,e),d[M+1]=1-Mn(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var _d="1.3.32";function bd(n,e,t){return Math.max(n,Math.min(e,t))}function Zv(n,e,t){return(1-t)*n+t*e}function $v(n,e,t,i){return Zv(n,e,1-Math.exp(-t*i))}function xd(n,e){return(n%e+e)%e}var Jv=.05,Kv=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=bd(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=$v(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<Jv&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:r,onUpdate:a}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function jv(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var Qv=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){this.wrapper=n,this.content=e,t&&(this.debouncedResize=jv(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},wd=class{events={};emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},yd=40,e_=.875,t_=new Set(["button","checkbox","image","reset","submit"]);function n_(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&t_.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function i_({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let r=t*e_;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:yd};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:yd,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-r};if(n==="PageDown")return{deltaX:0,deltaY:r};if(n===" ")return{deltaX:0,deltaY:e?-r:r};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var s_=100/6,Di={passive:!1};function Md(n,e){return n===1?s_:n===2?e:1}var r_=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new wd;constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Di),this.element.addEventListener("touchstart",this.onTouchStart,Di),this.element.addEventListener("touchmove",this.onTouchMove,Di),this.element.addEventListener("touchend",this.onTouchEnd,Di)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Di),this.element.removeEventListener("touchstart",this.onTouchStart,Di),this.element.removeEventListener("touchmove",this.onTouchMove,Di),this.element.removeEventListener("touchend",this.onTouchEnd,Di)}onTouchStart=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})};onTouchMove=n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})};onTouchEnd=n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})};onWheel=n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=Md(e,this.window.width),r=Md(e,this.window.height);t*=s,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Sd=n=>Math.min(1,1.001-2**(-10*n)),Qr=new WeakMap,Ed=class Td{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new Kv;emitter=new wd;dimensions;virtualScroll;static get(e){return Qr.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:m=!1,orientation:p="vertical",gestureOrientation:d=p==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:_=1,autoResize:u=!0,prevent:f,virtualScroll:M,overscroll:T=!0,autoRaf:E=!1,anchors:R=!1,autoToggle:b=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:S=!1,naiveDimensions:D=S,stopInertiaOnNavigate:A=!1,respectReducedMotion:I=!0,smoothKeyboard:O=!1}={}){window.lenisVersion=_d,window.lenis||(window.lenis={}),window.lenis.version=_d,p==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Sd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:m,gestureOrientation:d,orientation:p,touchMultiplier:g,wheelMultiplier:_,autoResize:u,prevent:f,virtualScroll:M,overscroll:T,autoRaf:E,anchors:R,autoToggle:b,allowNestedScroll:v,naiveDimensions:D,stopInertiaOnNavigate:A,respectReducedMotion:I,smoothKeyboard:O},this.dimensions=new Qv(e,t,{autoResize:u}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new r_(i,{touchMultiplier:g,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Qr.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Qr.get(this.rootElement)===this&&Qr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(n_(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=i_(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?xd(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,m=this.options.allowNestedScroll==="smooth";if(c||h&&!m)return;let p=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&p!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,_=b=>typeof g=="function"&&g?.(b)||b.hasAttribute?.("data-lenis-prevent")||p==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||p==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||a&&b.hasAttribute?.("data-lenis-prevent-touch")||o&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),u=d.find(b=>b instanceof HTMLElement&&(_(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:i,deltaY:s})));if(u){m&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!d.slice(d.indexOf(u)).some(b=>b instanceof HTMLElement&&_(b))&&this.isNestedAdoptable(u)&&this.adoptNestedScroller(u,e);return}if(h)return;let f=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,M=!f&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!M){r.cancelable&&r.preventDefault();return}if(!f){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let T=s;this.options.gestureOrientation==="both"?T=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(T=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?T:s)>0||this.animatedScroll===this.limit&&(this._adopter?T:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let E=a&&this.options.syncTouch,R=a&&r.type==="touchend";R&&(T=Math.sign(T)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+T,{programmatic:!1,...E?{lerp:R?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:m=!1,userData:p}={}){if(this.prefersReducedMotion&&(r?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!m)return;let d=e,g=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let _=null;if(typeof d=="string"?(_=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),_||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(_=d),_){if(this.options.wrapper!==window){let R=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?R.left:R.top}let u=_.getBoundingClientRect(),f=getComputedStyle(_),M=this.isHorizontal?Number.parseFloat(f.scrollMarginLeft):Number.parseFloat(f.scrollMarginTop),T=getComputedStyle(this.rootElement),E=this.isHorizontal?Number.parseFloat(T.scrollPaddingLeft):Number.parseFloat(T.scrollPaddingTop);d=(this.isHorizontal?u.left:u.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(E)?0:E)}}if(typeof d=="number"){if(d+=g,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=d-this.animatedScroll;_>this.limit/2?d-=this.limit:_<-this.limit/2&&(d+=this.limit)}}else d=bd(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=p??{},i){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof o=="number"&&typeof l!="function"?l=Sd:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,d,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,u)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),u||this.emit(),u&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Qr.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Td({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,h,m,p,d,g,_;if(s-(r.time??0)>2e3){r.time=Date.now();let v=window.getComputedStyle(e);if(r.computedStyle=v,a=["auto","overlay","scroll"].includes(v.overflowX),o=["auto","overlay","scroll"].includes(v.overflowY),h=["auto"].includes(v.overscrollBehaviorX),m=["auto"].includes(v.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;p=e.scrollWidth,d=e.scrollHeight,g=e.clientWidth,_=e.clientHeight,l=p>g,c=d>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=p,r.scrollHeight=d,r.clientWidth=g,r.clientHeight=_,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=m}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,p=r.scrollWidth,d=r.scrollHeight,g=r.clientWidth,_=r.clientHeight,h=r.hasOverscrollBehaviorX,m=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let u=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",f,M,T,E,R,b;if(u==="horizontal")f=Math.round(e.scrollLeft),M=p-g,T=t,E=a,R=l,b=h;else if(u==="vertical")f=Math.round(e.scrollTop),M=d-_,T=i,E=o,R=c,b=m;else return!1;return!b&&(f>=M||f<=0)?!0:(T>0?f<M:f>0)&&E&&R}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?xd(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var pi="#172a39",ea="#e9e4e0",Vs="#fc563c",a_="#2c4a63",o_="#ffffff",ta=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Qi=n=>(n=ta(n),n*n*(3-2*n)),Ad=n=>(n=ta(n)-1,1+2.4*n*n*n+1.4*n*n);function eh(n,e,t,i,s,r,a){let o=(r%12+12)%12,l=Math.min(3,Math.floor(o/3)),c=o-l*3,h=s>i,m=h?i/560:Math.min(i/1280,s/640);n.save(),n.beginPath(),n.rect(e,t,i,s),n.clip(),n.translate(e,t),n.fillStyle=pi,n.fillRect(0,0,i,s);let p=Qi((o-2.8)/.7);p>0&&(n.fillStyle=ea,n.beginPath(),n.moveTo(i*(1.25-1.5*p),0),n.lineTo(i,0),n.lineTo(i,s),n.lineTo(i*(1-1.5*p),s),n.fill());let d=Qi((o-9)/.7);d>0&&(n.fillStyle=pi,n.beginPath(),n.arc(i*(h?.5:.3),s*(h?.3:.5),d*Math.hypot(i,s),0,6.3),n.fill());let g=Ad((o-2.9)/1.5),_=Qi((o-6)/.8)*(1-Qi((o-8.3)/.7)),u=-.62+.34*Math.sin(o*.62-1.2)+d*.25,f=.34-.1*Math.sin(o*.5),M=1500,T=i*(h?.5:.7),E=s*(h?.63:.53),R=m*(h?.8:.95)*(1-.1*d),b=Math.cos(u),v=Math.sin(u),S=Math.cos(f),D=Math.sin(f),A=(ne,te,de)=>{let Je=ne*b+de*v,Ce=-ne*v+de*b,ke=te*S-Ce*D,Ke=te*D+Ce*S,$=M/(M-Ke);return[T+Je*$*R,E+ke*$*R]},I=(ne,te)=>{n.fillStyle=te,n.beginPath(),ne.forEach((de,Je)=>Je?n.lineTo(de[0],de[1]):n.moveTo(de[0],de[1])),n.closePath(),n.fill()},O=(ne,te,de,Je,Ce,ke,Ke,$,le)=>{let ae=1-g,Te=Math.sin(le*12.9),fe=Math.cos(le*7.3),Be=1-.62*ta(ae);ne=ne*(1-.5*ta(ae))+ae*(Te*230+40),te=te*(1-.6*ta(ae))+ae*(fe*(h?150:190)+(h?70:0))+ae*Math.sin(o*1.4+le)*16,de*=Be,Je*=Be,Ce+=ae*(Math.sin(le*4.1)*380)+_*le*26;let Ae=[A(ne,te,Ce),A(ne+de,te,Ce),A(ne+de,te+Je,Ce),A(ne,te+Je,Ce)],Ve=[A(ne,te,Ce-ke),A(ne+de,te,Ce-ke),A(ne+de,te+Je,Ce-ke),A(ne,te+Je,Ce-ke)];return I([Ae[3],Ae[2],Ve[2],Ve[3]],$),I([Ae[1],Ae[2],Ve[2],Ve[1]],$),I([Ae[0],Ae[3],Ve[3],Ve[0]],$),I(Ae,Ke),(We,qe,P,ft,je)=>{We*=Be,qe*=Be,P*=Be,ft*=Be,I([A(ne+We,te+qe,Ce+1),A(ne+We+P,te+qe,Ce+1),A(ne+We+P,te+qe+ft,Ce+1),A(ne+We,te+qe+ft,Ce+1)],je)}},L=Qi((o-4.2)/1.6);g>.6&&!d&&I([A(-300,240,-90),A(330,240,-90),A(330,270,160),A(-300,270,160)],"rgba(23,42,57,.12)");let B=O(-320,-210,640,420,0,26,o_,"#b9b2ad",0);B(-0,0,640,44,pi),[0,1,2].forEach(ne=>B(18+ne*22,16,12,12,ne?ea:Vs));let k=O(-300,-146,130,336,14,8,pi,"#0e1c27",1);for(let ne=0;ne<5;ne++)k(18,24+ne*44,ne===1?94:70,14,ne===1?Vs:a_);for(let ne=0;ne<3;ne++){let te=O(-150+ne*153,-146,138,92,16,8,ne===1?Vs:ea,ne===1?"#c23f29":"#b9b2ad",2+ne);te(16,18,60,10,ne===1?pi:"#8f979c"),te(16,44,34+66*L*(.55+.2*ne),26,pi)}let q=O(-150,-36,444,226,16,8,ea,"#b9b2ad",5);for(let ne=0;ne<9;ne++){let te=(46+ne*41%70+ne*9)*L;q(22+ne*46,204-te,30,te,ne===7?Vs:pi)}let z=l===0||l===3,Y=h?i*.08:i*.06,V=h?i*.84:i*.37,J=(h?58:66)*m,he=ne=>{n.font=`700 ${ne}px "Unbounded","Noto Kufi Arabic",system-ui,sans-serif`},Se=()=>{he(J);let ne=[],te="";for(let de of a.lines[l].split(" ")){let Je=te?te+" "+de:de;n.measureText(Je).width>V&&te?(ne.push(te),te=de):te=Je}return ne.push(te),ne},Ne=Se();for(;(Ne.length>4||Ne.some(ne=>n.measureText(ne).width>V))&&J>12;)J*=.92,Ne=Se();let Z=J*1.2,ve=h?s*.12:s*.5-Ne.length*Z/2+J*.3,Re=l===3?0:Qi((c-2.6)/.4);if(n.textAlign=a.rtl?"right":"left",n.direction=a.rtl?"rtl":"ltr",Ne.forEach((ne,te)=>{let de=Qi((c-.25-te*.12)/.5);n.save(),n.beginPath(),n.rect(0,ve+(te-1)*Z+J*.05,i,Z*1.2),n.clip(),n.globalAlpha=1-Re,n.fillStyle=z?ea:pi,n.fillText(ne,a.rtl?Y+V:Y,ve+te*Z+(1-de)*Z*1.2),n.restore()}),l===3){let ne=Ad((c-.8)/.6);if(ne>0){he(J*.44);let te=n.measureText(a.cta).width+J*1.1,de=J*1.15,Je=(a.rtl?Y+V-te:Y)+te/2,Ce=ve+(Ne.length-.35)*Z+de/2;n.save(),n.translate(Je,Ce),n.scale(ne,ne),n.fillStyle=Vs,n.beginPath(),n.roundRect(-te/2,-de/2,te,de,de/2),n.fill(),n.fillStyle=pi,n.textAlign="center",n.textBaseline="middle",n.fillText(a.cta,0,J*.03),n.restore()}}n.fillStyle="rgba(127,140,148,.35)",n.fillRect(0,s-6*m,i,6*m),n.fillStyle=Vs,n.fillRect(0,s-6*m,i*o/12,6*m),n.restore(),n.textAlign="left",n.direction="inherit",n.textBaseline="alphabetic"}var Ut="#e9e4e0",Pt="#fc563c",es="#bfc4c6",ei="#172a39",na="#1f3649",th=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),yt=n=>1-Math.pow(1-th(n),3),at=(n,e,t)=>th((n-e)/t);function Ct(n,e,t,i,s,r,a,o){n.beginPath(),n.roundRect(e,t,i,s,r),a&&(n.fillStyle=a,n.fill()),o&&(n.strokeStyle=o,n.lineWidth=2,n.stroke())}function vt(n,e,t=500,i="Mona Sans"){n.font=`${t} ${e}px "${i}", system-ui, sans-serif`}function ts(n,e,t,i,s,r,a=99){let o=e.split(" "),l="",c=0;for(let h of o){let m=l?l+" "+h:h;if(n.measureText(m).width>s&&l){if(n.fillText(l,t,i+c*r),l=h,c++,c>=a)return c}else l=m}return n.fillText(l,t,i+c*r),c+1}function ns(n,e,t,i=38){return n.slice(0,Math.max(0,Math.floor((e-t)*i)))}function Sn(n,e,t,i,s,r,a,o,l){if(a<=0)return 0;vt(n,o,500),n.globalAlpha=a,n.fillStyle=r?ei:Ut;let c=[],h="",m=s-o*1.6;for(let g of e.split(" ")){let _=h?h+" "+g:g;n.measureText(_).width>m&&h?(c.push(h),h=g):h=_}c.push(h);let p=c.length*o*1.35+o*1.1,d=r?t+(l-s):t;return Ct(n,d,i+(1-a)*14,s,p,o*.9,r?Pt:"#2c4a63"),n.fillStyle=r?ei:Ut,c.forEach((g,_)=>n.fillText(g,d+o*.8,i+(1-a)*14+o*1.45+_*o*1.35)),n.globalAlpha=1,p+o*.6}function mi(n,e,t,i,s,r,a){if(r<=0)return 0;vt(n,s,600);let o=n.measureText(e).width+s*1.6;return n.globalAlpha=r,Ct(n,t,i,o,s*2,s,a?Pt:"transparent",a?null:"rgba(233,228,224,.45)"),n.fillStyle=a?ei:Ut,n.fillText(e,t+s*.8,i+s*1.35),n.globalAlpha=1,o+s*.5}function ln(n,e,t,i,s,r){n.fillStyle=ei,n.fillRect(0,0,e,t);let a=r?96:64;n.fillStyle=na,n.fillRect(0,0,e,a),["#fc563c","#bfc4c6","#e9e4e0"].forEach((l,c)=>{n.fillStyle=l,n.beginPath(),n.arc(r?28+c*20:34+c*26,a/2+(r?16:0),r?5:7,0,6.3),n.fill()}),vt(n,r?22:24,700),n.fillStyle=Ut,n.fillText(i,r?100:130,a/2+(r?24:8)),vt(n,r?15:16,600),n.fillStyle=es;let o=s("sim");n.fillText(o,e-n.measureText(o).width-22,t-18)}var Cd=n=>({lines:[n("v_1"),n("v_2"),n("v_3"),n("v_4")],cta:n("v_c"),rtl:document.documentElement.dir==="rtl"}),l_=[(n,e,t,i,s)=>{ln(n,e,t,s("d_title"),s,!1);let r=28;for(vt(n,r,600);n.measureText(s("d_q")).width>640&&r>14;)vt(n,--r,600);let a=ns(s("d_q"),i,.4,42);a&&(Ct(n,e-760,110,700,76,38,Pt),n.fillStyle=ei,n.fillText(a,e-730,158));let o=at(i,2.6,.5),l=at(i,4.4,.4);o>0&&l<1&&(vt(n,22,600),n.fillStyle=es,n.fillText(s("d_search")+" "+".".repeat(1+Math.floor(i*3)%3),80,250));for(let c=0;c<3;c++){let h=at(i,3+c*.4,.5);Ct(n,80+c*150,275,130*h,12,6,"rgba(233,228,224,.25)")}i>4.4&&(Ct(n,60,320,900,190,34,"#2c4a63"),vt(n,28,500),n.fillStyle=Ut,ts(n,ns(s("d_a"),i,4.6,40),96,380,830,42,3)),mi(n,s("d_s1"),80,560,22,at(i,7.6,.4),!0),mi(n,s("d_s2"),480,560,22,at(i,8,.4),!1)},(n,e,t,i,s)=>{ln(n,e,t,s("a_title"),s,!1);for(let a=0;a<6;a++)Ct(n,40,100+a*78,220,56,14,a===1?"#2c4a63":na);vt(n,26,700),n.fillStyle=Ut,n.fillText(s("a_q"),310,130),[s("a_s1"),s("a_s2"),s("a_s3"),s("a_s4")].forEach((a,o)=>{let l=yt(at(i,.6+o*.9,.5)),c=o===2;n.globalAlpha=l,n.fillStyle=c?Pt:Ut,n.beginPath(),n.arc(335,200+o*62,12,0,6.3),n.fill(),vt(n,24,600),n.fillText(a,365,209+o*62),n.globalAlpha=1});let r=Math.round(7*yt(at(i,1,1.6)));vt(n,190,800,"Mona Sans"),n.fillStyle=Pt,n.fillText(String(r),790,330),vt(n,24,600),n.fillStyle=es,n.fillText(s("a_late"),790,372);for(let a=0;a<10;a++){let o=(40+a*37%120)*yt(at(i,2+a*.12,.8));Ct(n,790+a*42,640-o,30,o,8,a===6?Pt:"rgba(233,228,224,.5)")}Ct(n,310,470,400,110,26,"#2c4a63"),vt(n,22,600),n.fillStyle=Ut,ts(n,s("a_al"),340,515,340,30,2),n.globalAlpha=at(i,6,.5),Ct(n,310,470,400,110,26,null,Pt),n.globalAlpha=1},(n,e,t,i,s)=>{ln(n,e,t,"AI",s,!1);let r=110,a=70,o=640;r+=Sn(n,s("c_b1"),a,r,o,!0,yt(at(i,.4,.5)),28,1140),r+=Sn(n,s("c_b2"),a,r,o,!1,yt(at(i,2,.5)),28,1140),r+=Sn(n,s("c_b3"),a,r,520,!0,yt(at(i,3.8,.5)),28,1140),r+=Sn(n,s("c_b4"),a,r,o,!1,yt(at(i,5.6,.5)),28,1140),mi(n,s("c_chip"),a,r+10,26,yt(at(i,7.2,.5)),!0)},(n,e,t,i,s)=>{ln(n,e,t,s("f_title"),s,!1);let r=90,a=640,o=1100,l=440;n.strokeStyle="rgba(233,228,224,.2)",n.lineWidth=1.5;for(let f=0;f<5;f++)n.beginPath(),n.moveTo(r,a-f*l/4),n.lineTo(r+o,a-f*l/4),n.stroke();let c=f=>.45+.18*Math.sin(f*.5)+.08*Math.sin(f*1.9)+f*.004,h=60,m=28,p=h+m,d=f=>r+f/p*o,g=f=>a-f*l*1.2,_=at(i,.4,3)*h;n.strokeStyle=Ut,n.lineWidth=4,n.beginPath();for(let f=0;f<=_;f++){let M=d(f),T=g(c(f));f?n.lineTo(M,T):n.moveTo(M,T)}n.stroke();let u=at(i,3.6,2.4);if(u>0){n.fillStyle="rgba(252,86,60,.2)",n.beginPath();for(let f=0;f<=m*u;f++){let M=h+f;n.lineTo(d(M),g(c(M))-6-f*3.2)}for(let f=Math.floor(m*u);f>=0;f--){let M=h+f;n.lineTo(d(M),g(c(M))+6+f*3.2)}n.fill(),n.setLineDash([14,12]),n.strokeStyle=Pt,n.lineWidth=5,n.beginPath();for(let f=0;f<=m*u;f++){let M=h+f;f?n.lineTo(d(M),g(c(M))):n.moveTo(d(M),g(c(M)))}n.stroke(),n.setLineDash([])}vt(n,22,600),n.fillStyle=es,n.fillText(s("f_hist"),r,a+40),n.fillStyle=Pt,n.fillText(s("f_next"),d(h)+20,a+40),i>6.4&&mi(n,s("f_al"),90,110,24,yt(at(i,6.4,.5)),!0)},(n,e,t,i,s)=>{ln(n,e,t,"n8n",s,!1),[s("u1"),s("u2"),s("u3"),s("u4")].forEach((a,o)=>{let l=yt(at(i,.5+o*1.3,.8)),c=60+o*300,h=260+(1-l)*90;n.globalAlpha=l,Ct(n,c,h,250,170,32,"#2c4a63",o===3?Pt:"rgba(233,228,224,.25)"),n.fillStyle=o===3?Pt:Ut,n.beginPath(),n.arc(c+44,h+50,16,0,6.3),n.fill(),vt(n,24,700),n.fillStyle=Ut,ts(n,a,c+28,h+118,200,30,2),n.globalAlpha=1,o<3&&l>.9&&(n.strokeStyle=Pt,n.lineWidth=4,n.beginPath(),n.moveTo(c+258,345),n.lineTo(c+292,345),n.stroke(),n.beginPath(),n.moveTo(c+282,335),n.lineTo(c+294,345),n.lineTo(c+282,355),n.stroke())}),mi(n,s("u_ok"),60,560,26,yt(at(i,6,.5)),!1)},(n,e,t,i,s)=>{ln(n,e,t,s("w_title"),s,!1);let r=-(i*70%640);for(let a=0;a<3;a++){let o=r+a*640,l=[s("w_r1"),s("w_r2"),s("w_r3")],c=n.createLinearGradient(o,100,o+640,700);c.addColorStop(0,a%2?"#2c4a63":"#1f3649"),c.addColorStop(1,"#0e141c"),n.fillStyle=c,n.fillRect(Math.max(0,o),90,640,620),Ct(n,o+80,190,200,260,10,null,"rgba(233,228,224,.5)"),Ct(n,o+360,250,180,300,10,null,"rgba(252,86,60,.7)"),vt(n,26,700),n.fillStyle=Ut,n.fillText(l[a],o+70,120)}n.fillStyle=ei,n.fillRect(0,700,e,100),n.fillRect(0,0,0,0),Sn(n,s("w_q"),560,480,560,!0,yt(at(i,1.8,.5)),26,1180),Sn(n,s("w_a"),560,600,560,!1,yt(at(i,3.6,.5)),26,1180)},(n,e,t,i,s)=>{ln(n,e,t,"SEO",s,!1),Ct(n,50,110,570,600,30,na),Ct(n,660,110,570,600,30,na,Pt),vt(n,26,700),n.fillStyle=es,n.fillText(s("s_c"),80,165),n.fillStyle=Pt,n.fillText(s("s_ai"),690,165),vt(n,24,600),n.fillStyle=Ut,n.fillText(ns(s("s_q"),i,.3,40),80,230),[s("s_r1"),s("s_r2"),s("s_r3")].forEach((r,a)=>{let o=yt(at(i,1.6+a*.5,.5));n.globalAlpha=o,vt(n,24,700),n.fillStyle="#9fc0ff",n.fillStyle=Ut,n.fillText(r,80,310+a*100),Ct(n,80,328+a*100,360,10,5,"rgba(233,228,224,.25)"),n.globalAlpha=1}),vt(n,25,500),n.fillStyle=Ut,ts(n,ns(s("s_a"),i,3.2,38),690,235,510,38,7),mi(n,s("s_src"),690,600,20,yt(at(i,7.4,.5)),!0)},(n,e,t,i,s)=>{ln(n,e,t,s("v_t"),s,!1),eh(n,40,90,e-80,660,i,Cd(s))}],c_=[(n,e,t,i,s)=>{ln(n,e,t,s("d_title"),s,!0),vt(n,20,600);let r=150;Ct(n,30,r,e-60,90,28,Pt),n.fillStyle=ei,ts(n,ns(s("d_q"),i,.4,36),52,r+34,e-100,26,3);let a=yt(at(i,4,.5));r=270,a>0&&(n.globalAlpha=a,Ct(n,20,r,e-60,230,26,"#2c4a63"),n.fillStyle=Ut,vt(n,21,500),ts(n,ns(s("d_a"),i,4.2,36),42,r+40,e-104,29,6),n.globalAlpha=1),mi(n,s("d_s1"),24,540,17,at(i,7.4,.4),!0)},(n,e,t,i,s)=>{ln(n,e,t,s("a_title"),s,!0),vt(n,24,700),n.fillStyle=Ut,n.fillText(s("a_q"),28,160),[s("a_s1"),s("a_s2"),s("a_s3"),s("a_s4")].forEach((r,a)=>{let o=yt(at(i,.5+a*.9,.5));n.globalAlpha=o,n.fillStyle=a===2?Pt:Ut,n.beginPath(),n.arc(40,220+a*56,10,0,6.3),n.fill(),vt(n,21,600),n.fillText(r,66,227+a*56),n.globalAlpha=1}),vt(n,130,800,"Mona Sans"),n.fillStyle=Pt,n.fillText(String(Math.round(7*yt(at(i,1,1.6)))),28,560),vt(n,20,600),n.fillStyle=es,n.fillText(s("a_late"),28,596)},(n,e,t,i,s)=>{ln(n,e,t,"AI",s,!0);let r=130;r+=Sn(n,s("c_b1"),20,r,290,!0,yt(at(i,.4,.5)),20,370),r+=Sn(n,s("c_b2"),20,r,300,!1,yt(at(i,2,.5)),20,370),r+=Sn(n,s("c_b3"),20,r,250,!0,yt(at(i,3.8,.5)),20,370),r+=Sn(n,s("c_b4"),20,r,300,!1,yt(at(i,5.6,.5)),20,370),mi(n,s("c_chip"),24,r+8,18,yt(at(i,7.2,.5)),!0)},(n,e,t,i,s)=>{ln(n,e,t,s("f_title"),s,!0);let r=24,a=520,o=340,l=260,c=u=>.45+.18*Math.sin(u*.5)+.08*Math.sin(u*1.9)+u*.004,h=40,m=18,p=h+m,d=u=>r+u/p*o,g=u=>a-u*l*1.2;n.strokeStyle=Ut,n.lineWidth=3,n.beginPath();for(let u=0;u<=at(i,.4,3)*h;u++)u?n.lineTo(d(u),g(c(u))):n.moveTo(d(u),g(c(u)));n.stroke();let _=at(i,3.6,2.4);if(_>0){n.setLineDash([10,8]),n.strokeStyle=Pt,n.lineWidth=4,n.beginPath();for(let u=0;u<=m*_;u++){let f=h+u;u?n.lineTo(d(f),g(c(f))):n.moveTo(d(f),g(c(f)))}n.stroke(),n.setLineDash([])}vt(n,18,600),n.fillStyle=Pt,n.fillText(s("f_next"),r,a+36)},(n,e,t,i,s)=>{ln(n,e,t,"n8n",s,!0),[s("u1"),s("u2"),s("u3"),s("u4")].forEach((r,a)=>{let o=yt(at(i,.5+a*1.1,.7));n.globalAlpha=o,Ct(n,30,150+a*150+(1-o)*50,e-60,116,28,"#2c4a63",a===3?Pt:"rgba(233,228,224,.25)"),n.fillStyle=Ut,vt(n,24,700),n.fillText(r,56,218+a*150+(1-o)*50),n.globalAlpha=1})},(n,e,t,i,s)=>{ln(n,e,t,s("w_title"),s,!0);let r=-(i*50%390);for(let a=0;a<3;a++){let o=r+a*390,l=n.createLinearGradient(o,100,o+390,700);l.addColorStop(0,a%2?"#2c4a63":"#1f3649"),l.addColorStop(1,"#0e141c"),n.fillStyle=l,n.fillRect(Math.max(0,o),100,390,560),Ct(n,o+50,200,120,200,10,null,"rgba(233,228,224,.5)"),Ct(n,o+220,260,110,220,10,null,"rgba(252,86,60,.7)")}Sn(n,s("w_q"),70,560,290,!0,yt(at(i,1.8,.5)),19,370),Sn(n,s("w_a"),20,660,300,!1,yt(at(i,3.6,.5)),19,370),n.fillStyle=ei,n.fillRect(0,780,e,64),vt(n,15,600),n.fillStyle=es,n.fillText(s("sim"),e-n.measureText(s("sim")).width-22,t-18)},(n,e,t,i,s)=>{ln(n,e,t,"SEO",s,!0),vt(n,20,600),n.fillStyle=Pt,n.fillText(s("s_ai"),28,150),Ct(n,20,170,e-40,340,26,na,Pt),n.fillStyle=Ut,vt(n,21,500),ts(n,ns(s("s_a"),i,.5,34),42,218,e-84,30,9),mi(n,s("s_src"),24,540,15,yt(at(i,7.4,.5)),!0)},(n,e,t,i,s)=>{eh(n,0,0,e,t,i,Cd(s))}];function Rd(n,e,t,i,s){let r=th(i/.8);if(r>=1)return;let a=yt(r);n.fillStyle=ei,s?n.fillRect(0,t*a,e,t-t*a):n.fillRect(e*a,0,e-e*a,t);let o=n.createLinearGradient(s?0:e*a-90,s?t*a-90:0,s?0:e*a,s?t*a:0);o.addColorStop(0,"rgba(252,86,60,0)"),o.addColorStop(1,"rgba(252,86,60,.55)"),n.fillStyle=o,s?n.fillRect(0,t*a-90,e,90):n.fillRect(e*a-90,0,90,t),n.fillStyle=Pt,s?n.fillRect(0,t*a-2,e,4):n.fillRect(e*a-2,0,4,t)}function h_(n,e,t,i,s){if(i<1)return;let r=e*(.42+.3*Math.sin(i*.85+s)),a=t*(.5+.2*Math.sin(i*.66+s*2)),o=i*.4%1;if(o<.35){let l=8+o*140;n.strokeStyle=`rgba(252,86,60,${1-o/.35})`,n.lineWidth=3,n.beginPath(),n.arc(r,a,l,0,6.3),n.stroke()}n.save(),n.translate(r,a),n.fillStyle=Ut,n.strokeStyle=ei,n.lineWidth=2.5,n.beginPath(),n.moveTo(0,0),n.lineTo(0,30),n.lineTo(8,23),n.lineTo(14,36),n.lineTo(20,33),n.lineTo(14,21),n.lineTo(24,21),n.closePath(),n.stroke(),n.fill(),n.restore()}function u_(n,e,t){let i=yt(at(t,3.4,.5))*(1-yt(at(t,6.4,.5)));if(i<=0)return;let s=14+(1-i)*-90;n.globalAlpha=Math.min(1,i*1.4),Ct(n,18,s,e-36,74,22,"rgba(36,50,68,.96)","rgba(252,86,60,.7)"),n.fillStyle=Pt,n.beginPath(),n.arc(52,s+37,14,0,6.3),n.fill(),Ct(n,82,s+20,160,10,5,"rgba(233,228,224,.8)"),Ct(n,82,s+40,220,9,4.5,"rgba(233,228,224,.35)"),n.globalAlpha=1}function Pd(n){let e=document.createElement("canvas");e.width=1280,e.height=800;let t=e.getContext("2d"),i=document.createElement("canvas");i.width=390,i.height=844;let s=i.getContext("2d");return{dc:e,mc:i,draw(r,a){l_[r](t,1280,800,a,n),c_[r](s,390,844,a,n),r!==7&&(h_(t,1280,800,a,r),u_(s,390,a)),Rd(t,1280,800,a,!1),Rd(s,390,844,a,!0)}}}var hn=(n,e=document)=>e.querySelector(n),Ws=(n,e=document)=>[...e.querySelectorAll(n)],Xs=matchMedia("(prefers-reduced-motion: reduce)").matches,fl=matchMedia("(hover:hover) and (pointer:fine)").matches,Gs=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),Id=(n,e,t)=>{let i=Gs((t-n)/(e-n));return i*i*(3-2*i)};function d_(){let n=hn(".nv");if(!n)return;let e=Ws("a",n),t=document.createElement("i");t.className="nv-p",t.setAttribute("aria-hidden","true"),n.prepend(t),n.classList.add("js");let i=null,s=null,r=0,a=()=>{let o=i||e.find(h=>h.classList.contains("on"))||e.find(h=>h.hasAttribute("aria-current"))||null;if(e.forEach(h=>h.classList.toggle("pl",h===o)),!o){t.classList.remove("vis"),s=null;return}if(!o.offsetWidth)return;let l=o.offsetLeft,c=n.clientWidth-l-o.offsetWidth;s||(t.style.transition="none"),t.dataset.dir=l>=r?"r":"l",r=l,t.style.left=l+"px",t.style.right=c+"px",s||(t.offsetWidth,t.style.transition=""),t.classList.add("vis"),s=o};fl&&e.forEach(o=>o.addEventListener("pointerenter",()=>{i=o,a()})),n.addEventListener("pointerleave",()=>{i=null,a()}),new MutationObserver(o=>{o.some(l=>/\bon\b/.test(l.oldValue||"")!==l.target.classList.contains("on"))&&a()}).observe(n,{subtree:!0,attributes:!0,attributeFilter:["class"],attributeOldValue:!0}),addEventListener("resize",()=>{s=null,a()}),document.fonts&&document.fonts.ready.then(()=>{s=null,a()}),a()}function f_(){if(Xs||!fl)return;let n=Ws(".pill.solid, .nav2 button"),e=0,t=0,i=!1,s=()=>{i=!1;let r=n.map(a=>a.getBoundingClientRect());n.forEach((a,o)=>{let l=r[o];if(!l.width||l.bottom<0||l.top>innerHeight)return;let c=a._mx||0,h=a._my||0,m=l.left+l.width/2-c,p=l.top+l.height/2-h,d=e-m,g=t-p,_=Math.abs(d)<l.width/2+46&&Math.abs(g)<l.height/2+46,u=_?Gs(d*.18,-8,8):0,f=_?Gs(g*.3,-8,8):0;(u!==c||f!==h)&&(a._mx=u,a._my=f,a.style.translate=u.toFixed(1)+"px "+f.toFixed(1)+"px")})};addEventListener("pointermove",r=>{e=r.clientX,t=r.clientY,i||(i=!0,requestAnimationFrame(s))},{passive:!0})}function p_(){let n=hn(".mn");if(!n)return;let e=hn("summary",n);document.addEventListener("click",t=>{n.open&&(!n.contains(t.target)||t.target.closest(".mn a"))&&(n.open=!1)}),document.addEventListener("keydown",t=>{t.key==="Escape"&&n.open&&(n.open=!1,e.focus())})}function m_(){let n=hn(".cal-l"),e=hn(".sp-h .sv-n");if(!n||!e)return;let t=n.textContent.replace("{s}",e.textContent.trim()),i=s=>{let r=s.target.closest&&s.target.closest('a[href^="https://cal.com/"]');r&&!r.search&&(r.href+="?notes="+encodeURIComponent(t))};["pointerdown","focusin","click"].forEach(s=>document.addEventListener(s,i,!0)),Ws('a[href^="https://cal.com/"]').forEach(s=>i({target:s}))}function g_(){let n=hn(".lang");if(!n)return;let e=hn("summary",n),t=0,i=()=>{if(!(!n.open||n.classList.contains("out"))){if(Xs){n.open=!1;return}n.classList.add("out"),t=setTimeout(()=>{n.open=!1,n.classList.remove("out")},200)}};e.addEventListener("click",s=>{n.classList.contains("out")?(s.preventDefault(),clearTimeout(t),n.classList.remove("out")):n.open&&(s.preventDefault(),i())}),document.addEventListener("click",s=>{n.contains(s.target)||i()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&n.open&&(i(),e.focus())}),Ws("a",n).forEach(s=>s.addEventListener("click",()=>{try{localStorage.setItem("334lang",s.getAttribute("hreflang"))}catch{}}))}function v_(){let n=hn(".xr");if(!n||Xs)return;let e=!1,t=()=>{e=!1;let s=n.getBoundingClientRect(),r=(innerHeight-s.top)/(innerHeight+s.height);r<-.1||r>1.1||n.style.setProperty("--e",(.1+.9*Id(.2,.44,r)*(1-Id(.74,.96,r))).toFixed(3))},i=()=>{e||(e=!0,requestAnimationFrame(t))};addEventListener("scroll",i,{passive:!0}),addEventListener("resize",i),t()}function __(){let n=hn("[data-pp]"),e=n&&hn("img",n);if(!n||Xs)return;let t=["#1f3649","#2c4a63","#5c7080","#8d999f","#bfc4c6","#e9e4e0","#fc563c"],i=document.createElement("canvas");i.setAttribute("aria-hidden","true");let s=i.getContext("2d");if(!s)return;let r,a,o,l=[],c=0,h=!1,m=0,p=0,d=0,g=0,_=0,u="in",f=!1;function M(){r=n.clientWidth,a=n.clientHeight,o=Math.min(devicePixelRatio||1,2),i.width=r*o,i.height=a*o;let v=r<360?88:116,S=Math.round(v*a/r),D=document.createElement("canvas");D.width=v,D.height=S;let A=D.getContext("2d",{willReadFrequently:!0}),I=e.naturalWidth,O=e.naturalHeight,L=Math.max(v/I,S/O),B=I*L,k=O*L;A.drawImage(e,(v-B)*.5,(S-k)*.18,B,k);let q=A.getImageData(0,0,v,S).data,z=r/v;l=[];for(let Y=0;Y<S;Y++)for(let V=0;V<v;V++){let J=(Y*v+V)*4,he=(q[J]*.3+q[J+1]*.59+q[J+2]*.11)/255,Se=Math.random()*6.283,Ne=r*(.35+Math.random()*.8);l.push({x:(V+.5)*z,y:(Y+.5)*z,z:he-.5,s:z*(.34+.6*he),c:Math.random()<.035?6:Math.min(5,Math.floor(he*6)),ox:Math.cos(Se)*Ne,oy:Math.sin(Se)*Ne,w:Math.random()*.45,f:Math.random()*6.283})}l.sort((Y,V)=>Y.c-V.c)}function T(v){if(m=0,!h||document.hidden)return;let S=(v-c)/1e3;g+=(p-g)*.08,_+=(d-_)*.08,s.setTransform(o,0,0,o,0,0),s.fillStyle="#172a39",s.fillRect(0,0,r,a);let D=-1;for(let A of l){let I=u==="in"?1-Math.pow(1-Gs((S-A.w)/1.5),4):1,O=1-I,L=A.x+A.ox*O+g*A.z*34+Math.sin(v/900+A.f)*.7,B=A.y+A.oy*O+_*A.z*26+Math.cos(v/1e3+A.f)*.7;if(f){let q=L-(g+.5)*r,z=B-(_+.5)*a,Y=q*q+z*z;if(Y<4900){let V=(1-Math.sqrt(Y)/70)*16,J=Math.sqrt(Y)||1;L+=q/J*V,B+=z/J*V}}A.c!==D&&(D=A.c,s.fillStyle=t[D]);let k=A.s*(.5+.5*I);s.fillRect(L-k/2,B-k/2,k,k)}u==="in"&&S>2.7&&(u="live",f||(n.classList.remove("dots"),setTimeout(()=>{f||(h=!1)},700))),m=requestAnimationFrame(T)}let E=()=>{h=!0,n.classList.add("dots"),m||(m=requestAnimationFrame(T))},R=()=>{f=!1,p=d=0,u==="live"&&(n.classList.remove("dots"),setTimeout(()=>{!f&&u==="live"&&(h=!1)},700))},b=()=>{if(e.naturalWidth){try{M()}catch{return}n.append(i),c=performance.now(),E(),n.addEventListener("pointermove",v=>{if(v.pointerType!=="mouse")return;let S=n.getBoundingClientRect();p=(v.clientX-S.left)/S.width-.5,d=(v.clientY-S.top)/S.height-.5,f||(f=!0,E())}),n.addEventListener("pointerleave",R),n.addEventListener("click",()=>{u==="live"&&!f&&(u="in",c=performance.now(),E())}),document.addEventListener("visibilitychange",()=>{h&&!m&&!document.hidden&&(m=requestAnimationFrame(T))}),addEventListener("resize",()=>{Math.abs(n.clientWidth-r)>2&&M()})}};e.complete?b():e.addEventListener("load",b,{once:!0})}function x_(){let n=hn(".ba");if(!n)return;let e=hn("input",n),t=!1,i=()=>n.style.setProperty("--x",e.value+"%"),s=()=>n.style.setProperty("--k",n.clientWidth/(n.clientWidth<700?600:1200));s(),new ResizeObserver(s).observe(n),e.addEventListener("input",()=>{t=!0,i()}),i(),!Xs&&new IntersectionObserver((r,a)=>{if(!r[0].isIntersecting)return;a.disconnect();let o=performance.now();(function l(c){let h=(c-o)/1900;t||(e.value=h>=1?50:50+Math.sin(h*Math.PI*2)*32*(1-h*.4),i(),h<1&&requestAnimationFrame(l))})(o)},{threshold:.55}).observe(n)}function y_(){let n=Ws(".ac");if(!n.length)return;let e=t=>n.forEach((i,s)=>{i.classList.toggle("on",s===t),hn("button",i).setAttribute("aria-expanded",s===t)});n.forEach((t,i)=>{hn("button",t).addEventListener("click",()=>e(i)),fl&&t.addEventListener("pointerenter",()=>e(i))})}function M_(){Xs||!fl||Ws("[data-tilt]").forEach(n=>{let e=0,t=0,i=0,s=0,r=0,a=0,o=0,l=0,c=()=>{e*=.9,t*=.9,i+=(Gs(-t*9,-10,10)-i)*.14,s+=(Gs(e*9,-12,12)-s)*.14,n.style.transform="perspective(900px) rotateX("+i.toFixed(2)+"deg) rotateY("+s.toFixed(2)+"deg)",Math.abs(i)+Math.abs(s)+Math.abs(e)+Math.abs(t)>.02?r=requestAnimationFrame(c):(r=0,n.style.transform="")};n.addEventListener("pointerenter",h=>{a=h.clientX,o=h.clientY,l=h.timeStamp}),n.addEventListener("pointermove",h=>{let m=Math.max(8,h.timeStamp-l);e=e*.5+(h.clientX-a)/m*.5,t=t*.5+(h.clientY-o)/m*.5,a=h.clientX,o=h.clientY,l=h.timeStamp,r||(r=requestAnimationFrame(c))})})}function Ld(){d_(),f_(),g_(),p_(),m_(),v_(),__(),x_(),y_(),M_()}var Dd=["M34.01 0L146.01 0C164.94 0 179.73 11.12 183.79 28.4C187.84 45.68 180.4 65.89 164.78 80C174.4 94.11 173.26 114.32 161.86 131.6C150.45 148.88 130.93 160 112 160L0 160L6.8 128L118.8 128C127.64 128 136.32 120.84 138.2 112C140.08 103.16 134.44 96 125.6 96L111.6 96L118.41 64L132.41 64C141.24 64 149.93 56.84 151.81 48C153.68 39.16 148.04 32 139.21 32L27.21 32Z","M216.01 0L328.01 0C346.94 0 361.73 11.12 365.79 28.4C369.84 45.68 362.4 65.89 346.78 80C356.4 94.11 355.26 114.32 343.86 131.6C332.45 148.88 312.93 160 294 160L182 160L188.8 128L300.8 128C309.64 128 318.32 120.84 320.2 112C322.08 103.16 316.44 96 307.6 96L229.6 96L236.41 64L314.41 64C323.24 64 331.93 56.84 333.81 48C335.68 39.16 330.04 32 321.21 32L209.21 32Z","M398.01 0L430.01 0L416.41 64L384.41 64Z","M504.01 0L536.01 0L522.41 64L490.41 64Z","M483.6 96L515.6 96L502 160L470 160Z"],Nd="M384.41 64L592.41 64L585.6 96L377.6 96Z";var nh=(n,e=document)=>e.querySelector(n),Ud=matchMedia("(prefers-reduced-motion: reduce)").matches,Nn=(n=>()=>(n=n*16807%2147483647,n/2147483647))(3341),pl=3,ml=11.5,ih=`uniform float uT;float wave(float x,float g){float p=fract(uT*.105+g/${pl}.)*1.3-.15;return (x/${ml.toFixed(1)}*.5+.5)-p;}`;function Fd(){let n=nh("#hero.hy"),e=n&&nh(".hy-gl",n);if(!e)return;let t;try{t=new Os({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}t.toneMapping=Br,t.toneMappingExposure=1.15;let i=new li,s=new Vt(30,1,.1,80),r={uT:{value:0},uPx:{value:1}},a=new Li(t);i.environment=a.fromScene(new Hs,.03).texture,i.environmentIntensity=.62;let o=new Ri(16774122,2.1);o.position.set(-7,7,5);let l=new ui(16550514,30,30,1.8);l.position.set(7.5,-3.5,1.5);let c=new Ri(14210256,1.6);c.position.set(5,5,-6),i.add(o,l,c);let h=new Qt;i.add(h);let m=2.15/160,p=.2126,d=se=>{let xe=new Pn,w=U=>U*m,x=U=>(160-U)*m;return se.match(/[MLCZ][^MLCZ]*/g).forEach(U=>{let W=(U.slice(1).match(/-?[\d.]+/g)||[]).map(Number);U[0]==="M"?xe.moveTo(w(W[0]),x(W[1])):U[0]==="L"?xe.lineTo(w(W[0]),x(W[1])):U[0]==="C"?xe.bezierCurveTo(w(W[0]),x(W[1]),w(W[2]),x(W[3]),w(W[4]),x(W[5])):xe.closePath()}),xe},g={depth:.5,bevelEnabled:!0,bevelThickness:.05,bevelSize:.035,bevelOffset:-.035,bevelSegments:4,curveSegments:16},_=(se,xe,w)=>{let x=new Yi({color:se,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.12});return x.onBeforeCompile=U=>{U.uniforms.uT=r.uT,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vN0;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;vN0=normal;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vN0;${ih}
        float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
        /* circuit traces: on a fine grid each cell carries a line to one neighbour, and a pad where lines meet */
        float trace(vec2 p){p*=5.2;vec2 c=floor(p),f=fract(p)-.5;float l=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 o=vec2(float(i),float(j));float h=h1(c+o);vec2 d=h<.38?vec2(1.,0.):h<.62?vec2(0.,1.):h<.8?vec2(1.,1.):vec2(0.);vec2 q=f-o;float t=clamp(dot(q,d)/max(dot(d,d),.001),0.,1.);float e=length(q-d*t);l=max(l,smoothstep(.075,.03,e));l=max(l,smoothstep(.17,.12,length(q))*step(.55,h));}return l;}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        {float a=0.;for(int g=0;g<${pl};g++){float d=wave(vW.x,float(g));a+=exp(-pow(d*(d>0.?26.:9.),2.));}
         float fr=smoothstep(.6,.95,vN0.z);float k=trace(vW.xy)*fr,b=min(1.,a);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45,k*.26);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(${w}),k*b);totalEmissiveRadiance+=vec3(${w})*(k*b*${xe.toFixed(1)}+b*.07*fr);}`)},x},u=new Yi({color:2111821,roughness:.3,metalness:.35,clearcoat:.8}),f=new Yi({color:14040100,roughness:.35,metalness:.15,clearcoat:.6}),M=_(1518137,1.1,"1.,.2,.1"),T=_(16537148,.5,"1.,.86,.78"),E=[],R=(se,xe,w,x,U=0)=>{let W=new wi(se,g);W.translate(w,-80*m,-g.depth/2+U),W.computeBoundingBox();let j=(W.boundingBox.min.x+W.boundingBox.max.x)/2;W.translate(-j,0,0);let oe=new st(W,xe);oe.userData={x:j,i:x},E.push(oe),h.add(oe)},b=112,v=34,S=b+v,D=se=>{let w=[[b,160],[b-42,160],[0,80],[b-42,0],[b,0],[42,80]],x=new Pn;return w.forEach(([U,W],j)=>{let oe=((se?b-U:U)+W*p)*m,ge=W*m;j?x.lineTo(oe,ge):x.moveTo(oe,ge)}),x.closePath(),x};R(D(!1),[M,u],0,0),Dd.forEach((se,xe)=>R(d(se),[M,u],S*m,xe<2?xe+1:3)),R(d(Nd),[T,f],S*m,-1,.07),R(D(!0),[M,u],(S+592+v*.6)*m,4);let A=(S*2+592+160*p)*m;E.forEach(se=>{se.userData.x-=A/2});let I=new Qt;i.add(I);let O=13,L=[];for(let se=0;se<O;se++){let xe=se/(O-1)*2-1,w=Math.round(9-2.5*Math.cos(xe*Math.PI/2)),x=[];for(let U=0;U<w;U++){let W=(U+.5)/w*2-1;x.push(new F(xe*ml+(Nn()-.5)*.9,W*(3.5+.6*Math.abs(xe))+(Nn()-.5)*.7,-2.1-Nn()*2.6+Math.abs(xe)**3*2.4))}L.push(x)}let B=[],k=[],q=[],z=[],Y=[],V=0,J=[],he=[],Se=[];L.forEach((se,xe)=>se.forEach(w=>{J.push(w.x,w.y,w.z),he.push(.075+Nn()*Nn()*.13),Se.push(Math.floor(Nn()*pl))}));for(let se=0;se<O-1;se++)L[se].forEach(xe=>{[...L[se+1]].sort((w,x)=>w.distanceTo(xe)-x.distanceTo(xe)).slice(0,3).forEach(w=>{let x=Math.floor(Nn()*pl);for(let[U,W]of[[0,-1],[0,1],[1,-1],[1,1]])B.push(xe.x,xe.y,xe.z),k.push(w.x,w.y,w.z),q.push(U,W),z.push(x);Y.push(V,V+1,V+2,V+1,V+3,V+2),V+=4})});let Ne=new Wt;Ne.setAttribute("position",new xt(B,3)),Ne.setAttribute("b",new xt(k,3)),Ne.setAttribute("sd",new xt(q,2)),Ne.setAttribute("g",new xt(z,1)),Ne.setIndex(Y);let Z={transparent:!0,depthWrite:!1,uniforms:r},ve=new st(Ne,new tn({...Z,vertexShader:"attribute vec3 b;attribute vec2 sd;attribute float g;varying float vX,vG,vS;void main(){vec4 p=modelViewMatrix*vec4(position,1.),q=modelViewMatrix*vec4(b,1.);vec3 d=normalize(q.xyz-p.xyz),n=normalize(cross(d,vec3(0.,0.,1.)));vec4 c=mix(p,q,sd.x);c.xyz+=n*sd.y*.034;vX=mix(position.x,b.x,sd.x);vG=g;vS=sd.y;gl_Position=projectionMatrix*c;}",fragmentShader:`${ih}varying float vX,vG,vS;void main(){float d=wave(vX,vG);float a=exp(-pow(d*(d>0.?90.:17.),2.));float w=smoothstep(1.,0.,abs(vS)),t=smoothstep(.45,.1,abs(vS));float e=smoothstep(1.,.72,abs(vX)/${ml.toFixed(1)}),l=t*.2,h=a*(t*.95+w*.35);gl_FragColor=vec4(mix(vec3(.09,.165,.224),vec3(.988,.337,.235),h/(h+l+.001)),min(1.,l+h)*e);}`})),Re=new Wt;Re.setAttribute("position",new xt(J,3)),Re.setAttribute("s",new xt(he,1)),Re.setAttribute("g",new xt(Se,1));let ne=new bi(Re,new tn({...Z,vertexShader:`${ih}uniform float uPx;attribute float s,g;varying float a,e;void main(){float d=wave(position.x,g);a=exp(-pow(d*(d>0.?60.:12.),2.));e=smoothstep(1.,.75,abs(position.x)/${ml.toFixed(1)});vec4 p=modelViewMatrix*vec4(position,1.);gl_PointSize=uPx*s*(4.6+a*4.)/-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:"varying float a,e;void main(){float r=length(gl_PointCoord-.5)*2.;float k=smoothstep(.36,.26,r),h=pow(max(0.,1.-r),2.2);gl_FragColor=vec4(mix(vec3(.17,.29,.39),vec3(.988,.337,.235),smoothstep(.12,.3,a)),max(k*(.55+.45*a),h*a*.8)*e);}"}));I.add(ve,ne);let te=[],de=[];for(let se=0;se<300;se++)te.push((Nn()*2-1)*12,(Nn()*2-1)*5,Nn()*6-6),de.push(.02+Nn()**4*.1);let Je=new Wt;Je.setAttribute("position",new xt(te,3)),Je.setAttribute("s",new xt(de,1));let Ce=new bi(Je,new tn({...Z,vertexShader:"uniform float uT,uPx;attribute float s;varying float o;void main(){vec3 q=position;q.x=mod(q.x+uT*.22*(1.+s*6.)+12.,24.)-12.;q.y+=sin(uT*.4+position.x*3.)*.12;vec4 p=modelViewMatrix*vec4(q,1.);o=smoothstep(12.,9.,abs(q.x));gl_PointSize=uPx*s*2./-p.z;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float o;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(.09,.165,.224,smoothstep(1.,.2,r)*.28*o);}"}));i.add(Ce);let ke=0,Ke=0,$=0,le=0,ae=!0,Te=Ud,fe=0,Be=0,Ae=4.2,Ve=0,We=!1,qe=nh(".hy-pp",n),P=!matchMedia("(pointer:fine)").matches,ft=()=>{let se=n.clientWidth,xe=n.clientHeight,w=se/xe;We=w<.8,t.setPixelRatio(Math.min(devicePixelRatio||1,We?2:1.6)),t.setSize(se,xe,!1),s.aspect=w;let x=Math.tan(s.fov*Math.PI/360),U=A/(We?.9:Math.min(.74,1.12/w+.05));s.position.z=U/(2*x*w)+.4,s.updateProjectionMatrix();let W=2*x*s.position.z;h.position.y=I.position.y=W*(We?-.16:-.13),h.position.y+=0,r.uPx.value=t.domElement.height/x/2*1,I.scale.set(We?.62:1,We?1.25:1,1),ct(0)},je=se=>1-Math.pow(1-Math.min(1,Math.max(0,se)),4);function ct(se){Ae+=se,Ve+=se,r.uT.value=Ae,ke+=($-ke)*Math.min(1,se*4),Ke+=(le-Ke)*Math.min(1,se*4);let xe=P?1:.45;h.rotation.y=-.16+ke*.34+Math.sin(Ae*.5)*.13*xe,h.rotation.x=.07+Ke*.16+Math.sin(Ae*.37)*.04,I.rotation.y=ke*.09,I.rotation.x=Ke*.05,E.forEach(w=>{let{x,i:U}=w.userData,W=U<0,j=Ud?1:je((Ve-(W?.75:.1+U*.09))/(W?.9:1.2)),oe=W||U>2?3:U;w.position.x=x-(1-j)*(W?16:3.5),w.position.z=W?0:(1-j)*-5,w.visible=j>0,w.position.y=Math.sin(Ae*.9+(U===4?4:oe)*.8)*.03}),t.render(i,s)}let pe=se=>{if(fe=0,Te||!ae||document.hidden)return;let xe=Math.min(.05,(se-Be)/1e3);Ve+=Math.max(0,(se-Be)/1e3-xe),Be=se,ct(xe),fe=requestAnimationFrame(pe)},bt=()=>{n.classList.toggle("off",Te),!fe&&!Te&&ae&&!document.hidden&&(Be=performance.now(),fe=requestAnimationFrame(pe))};qe.addEventListener("click",()=>{Te=!Te,bt()}),addEventListener("pointermove",se=>{se.pointerType==="mouse"&&($=se.clientX/innerWidth*2-1,le=se.clientY/innerHeight*2-1)},{passive:!0}),new ResizeObserver(ft).observe(n),new IntersectionObserver(se=>{ae=se[0].isIntersecting,bt()}).observe(n),document.addEventListener("visibilitychange",bt),e.addEventListener("webglcontextlost",se=>{se.preventDefault(),Te=!0,n.classList.remove("live")}),ft(),bt(),n.classList.add("live"),/[?&]still/.test(location.search)&&(Te=!0,Ve=9,window.__still=(se,xe=0,w=0)=>{Ae=se,ke=$=xe,Ke=le=w,ct(0)})}var gl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();function vl(n,e=()=>{}){let t=n.querySelector("[role=combobox]"),i=n.querySelector("[role=listbox]"),s=n.querySelector(".qz-n"),r=[...i.querySelectorAll("[role=option]")],a=-1,o=()=>r.filter(g=>!g.hidden),l=g=>{let _=o();a=_.length?(g+_.length)%_.length:-1,r.forEach(u=>u.classList.remove("a")),a>=0?(_[a].classList.add("a"),i.scrollTop=_[a].offsetTop-i.clientHeight/2,t.setAttribute("aria-activedescendant",_[a].id)):t.removeAttribute("aria-activedescendant")},c=g=>{i.hidden=!g||!o().length,s.hidden=!g||!!o().length,t.setAttribute("aria-expanded",!i.hidden),g||(a=-1,t.removeAttribute("aria-activedescendant"),r.forEach(_=>_.classList.remove("a")))},h=g=>{let _=gl(g);r.forEach(u=>{u.hidden=!!_&&!(" "+gl(u.textContent).replace(/[\u2019'-]/g," ")).includes(" "+_)})},m=()=>{i.hidden&&(h(""),c(!0))},p=g=>{t.value=g.textContent,r.forEach(_=>_.setAttribute("aria-selected",_===g)),c(!1),e()};t.addEventListener("click",m),t.addEventListener("focus",()=>{t.matches(":focus-visible")&&!d&&m()});let d=!1;return addEventListener("pointerdown",()=>{d=!0},!0),addEventListener("keydown",()=>{d=!1},!0),t.addEventListener("input",()=>{h(t.value),c(!0),a=-1,r.forEach(g=>{g.classList.remove("a"),g.setAttribute("aria-selected","false")}),e()}),t.addEventListener("blur",()=>c(!1)),t.addEventListener("keydown",g=>{g.key==="ArrowDown"||g.key==="ArrowUp"?(g.preventDefault(),i.hidden&&c(!0),l(a<0&&g.key==="ArrowUp"?-1:a+(g.key==="ArrowDown"?1:-1))):g.key==="Enter"&&!i.hidden&&a>=0?(g.preventDefault(),p(o()[a])):g.key==="Escape"&&c(!1)}),i.addEventListener("wheel",g=>g.stopPropagation(),{passive:!0}),i.addEventListener("pointerdown",g=>{g.pointerType==="mouse"&&g.target!==i&&g.preventDefault()}),i.addEventListener("click",g=>{let _=g.target.closest("[role=option]");_&&p(_)}),{index:()=>r.findIndex(g=>gl(g.textContent)===gl(t.value))}}var sn=(n,e=document)=>e.querySelector(n),qs=(n,e=document)=>[...e.querySelectorAll(n)];function Od(){let n=sn("#contact .qz");if(!n)return;let e=qs(".qz-s",n),t=sn(".qz-b",n),i=sn(".qz-p",n),s=sn(".qz-x",n),r=n.elements.company,a=n.elements.sector,o=n.elements.email,l=0,c=(_,u)=>{let f=sn(`[data-e="${_}"]`,n);f.hidden=!u;let M=n.elements[_];return M&&M.setAttribute&&M.setAttribute("aria-invalid",u),u};vl(sn(".cb",n),()=>c("sector",!1));let h=_=>qs("input:checked",_),m=()=>{let _={};qs("input:checked",n).forEach(f=>f.dataset.w.split(" ").filter(Boolean).forEach(M=>{let[T,E]=M.split(":");_[T]=(_[T]||0)+ +E}));let u=Object.keys(_).sort((f,M)=>_[M]-_[f]);return(u.length?u:["automation"]).slice(0,2)},p=()=>{let _=m(),u=[],f=_.map(b=>sn(`.qz-r[data-r="${b}"] b`,n).textContent);u.push(sn(".qz-f span",n).textContent+" : "+r.value.trim(),sn("[name=email]",n).previousElementSibling.textContent+" : "+o.value.trim(),sn("label[for=qz-sec]",n).textContent+" : "+a.value.trim(),""),qs("[data-q]",n).forEach(b=>u.push(sn("legend",b).textContent,"- "+h(b).map(v=>v.nextElementSibling.textContent).join(", "),"")),u.push(sn(".qz-end legend",n).textContent,"- "+f.join(", "));let M=n.elements.note.value.trim();M&&u.push("",M);let T=n.dataset.to,E=encodeURIComponent(sn(".qz-sub",n).textContent+" : "+r.value.trim()),R=encodeURIComponent(u.join(`\r
`));sn(".qz-m",n).href=`mailto:${T}?subject=${E}&body=${R}`,sn(".qz-g",n).href=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(T)}&su=${E}&body=${R}`},d=(_,u=!0)=>{if(l=_,e.forEach((f,M)=>{f.hidden=M!==_,f.classList.toggle("on",M===_)}),c("pick",!1),t.setAttribute("aria-valuenow",_+1),t.style.setProperty("--p",(_+1)/e.length),i.hidden=!_,s.hidden=_===e.length-1,_===e.length-1){let f=m();qs(".qz-r",n).forEach(M=>{M.hidden=!f.includes(M.dataset.r),M.style.order=f.indexOf(M.dataset.r)}),p()}if(u){let f=sn("legend",e[_]);f.tabIndex=-1,f.focus({preventScroll:!0})}},g=()=>{if(!l){let _=c("company",!r.value.trim()),u=c("email",!/^[^@\s]+@[^@\s]+\.[^@\s.]{2,}$/.test(o.value.trim())),f=c("sector",!a.value.trim());return _?r.focus():u?o.focus():f&&a.focus(),!_&&!u&&!f}return!c("pick",!h(e[l]).length)};r.addEventListener("input",()=>c("company",!1)),o.addEventListener("input",()=>c("email",!1)),n.elements.note.addEventListener("input",p),n.addEventListener("submit",_=>{_.preventDefault(),l<e.length-1&&g()&&d(l+1)}),i.addEventListener("click",()=>d(l-1)),qs("[data-q]",n).forEach(_=>_.addEventListener("change",()=>c("pick",!1)));try{let _=sessionStorage.getItem("334q");_&&(n.elements.note.value=_)}catch{}d(0,!1)}var sh={en:{ui:{x:{on:"Online",files:"Files",rd:"Reading the documents",tabs:["Board","Schedule"],kpi:["To do","In progress","Done"],slot:"Click a free slot to add an appointment.",ev:"Appointment",att:"Attachment",nodes:["E-mail","AI","Table","Calendar","Reply"],tb:"Requests table",cal:"Calendar",ph:"Photo",crop:"resized, contrast adjusted",days:"Choose a day and a time",conf:"Appointment confirmed",search:"Search",team:"Team",site:"Preview of the website",wait:"Click to see each step happen.",ad2:"Requests this week"},"saas-3d":"Ad preview for {c}",ad:["Too many tools, too little time?","Meet {c}.","Everything in one place.","Try {c} today."],adc:"Start now",fmt:["Landscape","Vertical"],pause:"Pause",play:"Play",responder:"Assistant of {c}",fde:"Document assistant of {c}",software:"Follow-up board of {c}",automation:"Mailbox of {c}",hi:"Hello, I am the assistant of {c}. How can I help you?",hid:"Ask a question about the documents of {c}. I always show my source.",book:"Book an appointment",ask:"Here are three free times. Which one suits you?",slots:["Tuesday, 10:00","Wednesday, 14:00","Thursday, 16:00"],ok:"Your appointment is booked: {s}. See you soon at {c}.",ph:"Write a message",send:"Send",unk:"I only know a few examples in this simulation. The real assistant would search your documents, or pass the question to your team.",src:"Source",cols:["To do","In progress","Done"],add:"Add a task",addb:"Add",hint:"Click a card to move it forward.",next:"Move forward",urg:"Urgent",recv:"New e-mail",run:"Run the automation",work:"Reading the e-mail",ext:"Information found",lab:["Request","Client","Detail"],draft:"Reply prepared",reply:"Hello, thank you for your message. We have noted your request: {t}. We will get back to you today. The {c} team",appr:"Approve and send",sent:"Reply sent and request filed.",hum:"Nothing leaves without your approval.",again:"Start again",change:"Change company",want:"Want the same thing with your own data?",cta:"Request this service"},f:[{q:[["Do you work in my town?","Yes, we cover the whole area. Which town is your project in?"],["How soon can someone visit?","A first visit is possible this week. Would you like to choose a time?"]],d:[["Who approves a change on site?","The project manager approves it in writing before the work continues.","Site procedure, page 4","Any change is approved in writing by the project manager."],["What must a handover file contain?","The plans, the equipment manuals and the signed list of reservations.","Handover guide, page 2","The file includes plans, manuals and the signed list."]],t:["Confirm Thursday's site visit","Send the plans to the client","Order the missing materials"],m:["Claire Bennett","Visit for our renovation","Hello, we would like to renovate our kitchen this spring. Could someone visit on Thursday morning?","Site visit","Kitchen, Thursday morning"]},{q:[["Do you have room for six people on Saturday?","Yes, we still have room for six on Saturday evening. Shall I book it for you?"],["Can you cater for allergies?","Yes. Tell us the allergies when you book and the team will confirm what is possible."]],d:[["What do we do when a guest arrives late?","We keep the booking for 20 minutes, then call the guest before releasing it.","Front desk guide, page 3","The booking is kept for 20 minutes, then the guest is called."],["Who opens on Sunday?","The duty manager opens at 8:00 with one team member.","Opening schedule, page 1","Sunday: duty manager and one team member, 8:00."]],t:["Confirm the group of twelve","Reply to two guest reviews","Update Sunday's schedule"],m:["Daniel Moore","Table for a birthday","Good evening, I would like to book for twelve people on Saturday at 8 pm. One guest is allergic to nuts.","Group booking","12 people, Saturday 8 pm, nut allergy"]},{q:[["Where is my order?","Your order left our warehouse yesterday and should arrive tomorrow."],["How do I return an item?","You have 30 days to return it. I can send you the return label right now."]],d:[["When do we refund a return?","As soon as the parcel has been checked, within five working days.","Returns policy, page 2","Refund within five working days after inspection."],["What if a product is out of stock?","We offer an equivalent product or a restocking date.","Customer service guide, page 6","Offer an equivalent or give a restocking date."]],t:["Prepare the three urgent parcels","Restock the best-selling product","Answer a return request"],m:["Emma Clarke","Wrong size received","Hello, I received a size M instead of an L. Order 1048. Can you exchange it?","Exchange","Order 1048, size L instead of M"]},{q:[["Are you open on Saturday?","Yes, on Saturday morning from 9:00 to 12:30. Would you like an appointment?"],["What should I bring to a first visit?","Bring an ID and any useful documents. The team will take care of the rest."]],d:[["How do we handle a late cancellation?","We offer another date and note the reason in the file.","Reception guide, page 5","Offer another date and record the reason."],["Who may see a client's file?","Only the people in charge of that client.","Confidentiality rules, page 1","Access is limited to the people in charge of the client."]],t:["Call back two clients","Confirm tomorrow's appointments","Order supplies"],m:["Sophie Turner","Move my appointment","Hello, I cannot come on Tuesday at 10. Do you have a time on Friday afternoon?","Appointment change","From Tuesday 10:00 to Friday afternoon"]},{q:[["Can you deliver before Friday?","It depends on the volume. How many pallets do you need to send?"],["Do you send a tracking link?","Yes, you receive a link as soon as the goods leave, with each step up to delivery."]],d:[["What do we do if a machine stops?","Secure the area, tell the team leader, then open an incident report.","Safety procedure, page 7","Secure the area, inform the team leader, open a report."],["When do we check the vehicles?","Every Monday before the first departure.","Maintenance plan, page 3","Vehicle check: Monday, before the first departure."]],t:["Plan Friday's delivery","Check the machine on line 2","Close the open incident report"],m:["Mark Evans","Collection on Thursday","Hello, we have four pallets to collect on Thursday before noon, for delivery on Friday.","Collection","4 pallets, Thursday before noon"]},{q:[["How does a first meeting work?","It lasts about 30 minutes: we listen to your need, then suggest the next step."],["Which documents do you need?","A short description of your need is enough to start. We will ask for the rest later."]],d:[["How soon must we answer a client?","Within one working day, even if only to give a date.","Client charter, page 2","Every request receives an answer within one working day."],["Who signs an engagement letter?","The person in charge of the file, after a second reading.","Internal procedures, page 9","Signed by the person in charge after a second reading."]],t:["Prepare Monday's meeting","Send the missing documents","Call the new client"],m:["Laura Hughes","Question about our file","Hello, we need to update our file before the end of the month. Which documents should we send?","File update","Before the end of the month"]}]},fr:{ui:{x:{on:"En ligne",files:"Fichiers",rd:"Lecture des documents",tabs:["Tableau","Planning"],kpi:["\xC0 faire","En cours","Termin\xE9"],slot:"Cliquez sur un cr\xE9neau libre pour ajouter un rendez-vous.",ev:"Rendez-vous",att:"Pi\xE8ce jointe",nodes:["E-mail","IA","Tableau","Agenda","R\xE9ponse"],tb:"Tableau des demandes",cal:"Agenda",ph:"Photo",crop:"redimensionn\xE9e, contraste ajust\xE9",days:"Choisissez un jour et une heure",conf:"Rendez-vous confirm\xE9",search:"Rechercher",team:"\xC9quipe",site:"Aper\xE7u du site",wait:"Cliquez pour voir chaque \xE9tape se r\xE9aliser.",ad2:"Demandes de la semaine"},"saas-3d":"Aper\xE7u de publicit\xE9 pour {c}",ad:["Trop d\u2019outils, pas assez de temps\xA0?","D\xE9couvrez {c}.","Tout au m\xEAme endroit.","Essayez {c} d\xE8s aujourd\u2019hui."],adc:"Commencer",fmt:["Paysage","Vertical"],pause:"Pause",play:"Lire",responder:"Assistant de {c}",fde:"Assistant documentaire de {c}",software:"Tableau de suivi de {c}",automation:"Messagerie de {c}",hi:"Bonjour, je suis l\u2019assistant de {c}. Comment puis-je vous aider\xA0?",hid:"Posez une question sur les documents de {c}. J\u2019indique toujours ma source.",book:"Prendre rendez-vous",ask:"Voici trois cr\xE9neaux libres. Lequel vous convient\xA0?",slots:["Mardi \xE0 10\xA0h","Mercredi \xE0 14\xA0h","Jeudi \xE0 16\xA0h"],ok:"Votre rendez-vous est r\xE9serv\xE9 : {s}. \xC0 bient\xF4t chez {c}.",ph:"\xC9crivez un message",send:"Envoyer",unk:"Je ne connais que quelques exemples dans cette simulation. Le v\xE9ritable assistant chercherait dans vos documents ou transmettrait la question \xE0 votre \xE9quipe.",src:"Source",cols:["\xC0 faire","En cours","Termin\xE9"],add:"Ajouter une t\xE2che",addb:"Ajouter",hint:"Cliquez sur une carte pour la faire avancer.",next:"Faire avancer",urg:"Urgent",recv:"Nouvel e-mail",run:"Lancer l\u2019automatisation",work:"Lecture de l\u2019e-mail",ext:"Informations trouv\xE9es",lab:["Demande","Client","D\xE9tail"],draft:"R\xE9ponse pr\xE9par\xE9e",reply:"Bonjour, merci pour votre message. Nous avons bien not\xE9 votre demande : {t}. Nous revenons vers vous dans la journ\xE9e. L\u2019\xE9quipe {c}",appr:"Valider et envoyer",sent:"R\xE9ponse envoy\xE9e, demande class\xE9e.",hum:"Rien ne part sans votre accord.",again:"Recommencer",change:"Changer d\u2019entreprise",want:"Vous voulez la m\xEAme chose avec vos donn\xE9es\xA0?",cta:"Demander ce service"},f:[{q:[["Intervenez-vous dans ma ville\xA0?","Oui, nous couvrons toute la r\xE9gion. Dans quelle commune se trouve votre projet\xA0?"],["Quand pouvez-vous passer\xA0?","Une premi\xE8re visite est possible cette semaine. Voulez-vous choisir un cr\xE9neau\xA0?"]],d:[["Qui valide une modification sur le chantier\xA0?","Le chef de projet la valide par \xE9crit avant la reprise des travaux.","Proc\xE9dure chantier, page 4","Toute modification est valid\xE9e par \xE9crit par le chef de projet."],["Que contient le dossier de livraison\xA0?","Les plans, les notices des \xE9quipements et la liste des r\xE9serves sign\xE9e.","Guide de livraison, page 2","Le dossier comprend les plans, les notices et la liste sign\xE9e."]],t:["Confirmer la visite de jeudi","Envoyer les plans au client","Commander les mat\xE9riaux manquants"],m:["Claire Bernard","Visite pour notre r\xE9novation","Bonjour, nous aimerions r\xE9nover notre cuisine au printemps. Quelqu\u2019un pourrait-il passer jeudi matin\xA0?","Visite sur place","Cuisine, jeudi matin"]},{q:[["Avez-vous de la place pour six samedi\xA0?","Oui, il nous reste de la place pour six samedi soir. Je r\xE9serve \xE0 votre nom\xA0?"],["Prenez-vous en compte les allergies\xA0?","Oui. Signalez-les \xE0 la r\xE9servation et l\u2019\xE9quipe vous confirmera ce qui est possible."]],d:[["Que faire si un client arrive en retard\xA0?","Nous gardons la r\xE9servation 20 minutes, puis nous appelons le client avant de la lib\xE9rer.","Guide de l\u2019accueil, page 3","La r\xE9servation est gard\xE9e 20 minutes, puis le client est appel\xE9."],["Qui ouvre le dimanche\xA0?","Le responsable de service ouvre \xE0 8\xA0h avec un membre de l\u2019\xE9quipe.","Planning d\u2019ouverture, page 1","Dimanche\xA0: responsable de service et un \xE9quipier, 8\xA0h."]],t:["Confirmer le groupe de douze","R\xE9pondre \xE0 deux avis clients","Mettre \xE0 jour le planning de dimanche"],m:["Damien Moreau","Table pour un anniversaire","Bonsoir, je voudrais r\xE9server pour douze personnes samedi \xE0 20\xA0h. Un invit\xE9 est allergique aux noix.","R\xE9servation de groupe","12 personnes, samedi 20\xA0h, allergie aux noix"]},{q:[["O\xF9 en est ma commande\xA0?","Votre commande a quitt\xE9 notre entrep\xF4t hier et devrait arriver demain."],["Comment retourner un article\xA0?","Vous avez 30 jours pour le retourner. Je peux vous envoyer l\u2019\xE9tiquette tout de suite."]],d:[["Quand rembourse-t-on un retour\xA0?","D\xE8s que le colis est contr\xF4l\xE9, sous cinq jours ouvr\xE9s.","Politique de retour, page 2","Remboursement sous cinq jours ouvr\xE9s apr\xE8s contr\xF4le."],["Que faire en cas de rupture de stock\xA0?","Nous proposons un produit \xE9quivalent ou une date de r\xE9assort.","Guide du service client, page 6","Proposer un \xE9quivalent ou indiquer une date de r\xE9assort."]],t:["Pr\xE9parer les trois colis urgents","R\xE9assortir le produit le plus vendu","R\xE9pondre \xE0 une demande de retour"],m:["Emma Caron","Mauvaise taille re\xE7ue","Bonjour, j\u2019ai re\xE7u une taille M au lieu d\u2019un L. Commande 1048. Pouvez-vous l\u2019\xE9changer\xA0?","\xC9change","Commande 1048, taille L au lieu de M"]},{q:[["\xCAtes-vous ouverts le samedi\xA0?","Oui, le samedi matin de 9\xA0h \xE0 12\xA0h 30. Souhaitez-vous un rendez-vous\xA0?"],["Que faut-il apporter la premi\xE8re fois\xA0?","Une pi\xE8ce d\u2019identit\xE9 et vos documents utiles. L\u2019\xE9quipe s\u2019occupe du reste."]],d:[["Comment g\xE9rer une annulation tardive\xA0?","Nous proposons une autre date et notons le motif dans le dossier.","Guide de l\u2019accueil, page 5","Proposer une autre date et noter le motif."],["Qui peut consulter le dossier d\u2019un client\xA0?","Uniquement les personnes qui suivent ce client.","R\xE8gles de confidentialit\xE9, page 1","L\u2019acc\xE8s est r\xE9serv\xE9 aux personnes qui suivent le client."]],t:["Rappeler deux clients","Confirmer les rendez-vous de demain","Commander des fournitures"],m:["Sophie Tessier","D\xE9placer mon rendez-vous","Bonjour, je ne pourrai pas venir mardi \xE0 10\xA0h. Auriez-vous une place vendredi apr\xE8s-midi\xA0?","Changement de rendez-vous","De mardi 10\xA0h \xE0 vendredi apr\xE8s-midi"]},{q:[["Pouvez-vous livrer avant vendredi\xA0?","Tout d\xE9pend du volume. Combien de palettes devez-vous exp\xE9dier\xA0?"],["Envoyez-vous un lien de suivi\xA0?","Oui, vous le recevez d\xE8s le d\xE9part de la marchandise, avec chaque \xE9tape jusqu\u2019\xE0 la livraison."]],d:[["Que faire si une machine s\u2019arr\xEAte\xA0?","S\xE9curiser la zone, pr\xE9venir le chef d\u2019\xE9quipe, puis ouvrir un rapport d\u2019incident.","Consignes de s\xE9curit\xE9, page 7","S\xE9curiser la zone, pr\xE9venir le chef d\u2019\xE9quipe, ouvrir un rapport."],["Quand contr\xF4le-t-on les v\xE9hicules\xA0?","Chaque lundi, avant le premier d\xE9part.","Plan de maintenance, page 3","Contr\xF4le des v\xE9hicules\xA0: lundi, avant le premier d\xE9part."]],t:["Planifier la livraison de vendredi","Contr\xF4ler la machine de la ligne 2","Clore le rapport d\u2019incident ouvert"],m:["Marc \xC9vrard","Enl\xE8vement jeudi","Bonjour, nous avons quatre palettes \xE0 enlever jeudi avant midi, pour une livraison vendredi.","Enl\xE8vement","4 palettes, jeudi avant midi"]},{q:[["Comment se passe un premier rendez-vous\xA0?","Il dure environ 30 minutes\xA0: nous \xE9coutons votre besoin, puis nous proposons la suite."],["De quels documents avez-vous besoin\xA0?","Une courte description de votre besoin suffit pour commencer. Nous demanderons le reste ensuite."]],d:[["Sous quel d\xE9lai r\xE9pondre \xE0 un client\xA0?","Sous un jour ouvr\xE9, m\xEAme pour donner une simple date.","Charte client, page 2","Toute demande re\xE7oit une r\xE9ponse sous un jour ouvr\xE9."],["Qui signe une lettre de mission\xA0?","La personne en charge du dossier, apr\xE8s une seconde lecture.","Proc\xE9dures internes, page 9","Signature par la personne en charge, apr\xE8s seconde lecture."]],t:["Pr\xE9parer la r\xE9union de lundi","Envoyer les documents manquants","Appeler le nouveau client"],m:["Laure Humbert","Question sur notre dossier","Bonjour, nous devons mettre \xE0 jour notre dossier avant la fin du mois. Quels documents faut-il vous envoyer\xA0?","Mise \xE0 jour de dossier","Avant la fin du mois"]}]},es:{ui:{x:{on:"En l\xEDnea",files:"Archivos",rd:"Leyendo los documentos",tabs:["Tablero","Agenda"],kpi:["Pendiente","En curso","Terminado"],slot:"Haga clic en un hueco libre para a\xF1adir una cita.",ev:"Cita",att:"Adjunto",nodes:["Correo","IA","Tabla","Agenda","Respuesta"],tb:"Tabla de solicitudes",cal:"Agenda",ph:"Foto",crop:"redimensionada, contraste ajustado",days:"Elija un d\xEDa y una hora",conf:"Cita confirmada",search:"Buscar",team:"Equipo",site:"Vista previa de la web",wait:"Haga clic para ver cada paso.",ad2:"Solicitudes de la semana"},"saas-3d":"Vista previa del anuncio de {c}",ad:["\xBFDemasiadas herramientas y poco tiempo?","Descubra {c}.","Todo en un solo lugar.","Pruebe {c} hoy mismo."],adc:"Empezar",fmt:["Horizontal","Vertical"],pause:"Pausar",play:"Reproducir",responder:"Asistente de {c}",fde:"Asistente documental de {c}",software:"Panel de seguimiento de {c}",automation:"Correo de {c}",hi:"Hola, soy el asistente de {c}. \xBFEn qu\xE9 puedo ayudarle?",hid:"Haga una pregunta sobre los documentos de {c}. Siempre indico la fuente.",book:"Reservar una cita",ask:"Estos son tres horarios libres. \xBFCu\xE1l le viene mejor?",slots:["Martes a las 10:00","Mi\xE9rcoles a las 14:00","Jueves a las 16:00"],ok:"Su cita est\xE1 reservada: {s}. Hasta pronto en {c}.",ph:"Escriba un mensaje",send:"Enviar",unk:"En esta simulaci\xF3n solo conozco algunos ejemplos. El asistente real buscar\xEDa en sus documentos o pasar\xEDa la pregunta a su equipo.",src:"Fuente",cols:["Pendiente","En curso","Terminado"],add:"A\xF1adir una tarea",addb:"A\xF1adir",hint:"Haga clic en una tarjeta para hacerla avanzar.",next:"Hacer avanzar",urg:"Urgente",recv:"Correo nuevo",run:"Iniciar la automatizaci\xF3n",work:"Leyendo el correo",ext:"Informaci\xF3n encontrada",lab:["Solicitud","Cliente","Detalle"],draft:"Respuesta preparada",reply:"Hola, gracias por su mensaje. Hemos tomado nota de su solicitud: {t}. Le responderemos hoy mismo. El equipo de {c}",appr:"Aprobar y enviar",sent:"Respuesta enviada y solicitud archivada.",hum:"Nada se env\xEDa sin su aprobaci\xF3n.",again:"Empezar de nuevo",change:"Cambiar de empresa",want:"\xBFQuiere lo mismo con sus propios datos?",cta:"Solicitar este servicio"},f:[{q:[["\xBFTrabajan en mi ciudad?","S\xED, cubrimos toda la zona. \xBFEn qu\xE9 localidad est\xE1 su proyecto?"],["\xBFCu\xE1ndo pueden venir?","Es posible una primera visita esta semana. \xBFQuiere elegir un horario?"]],d:[["\xBFQui\xE9n aprueba un cambio en la obra?","El jefe de proyecto lo aprueba por escrito antes de continuar.","Procedimiento de obra, p\xE1gina 4","Todo cambio lo aprueba por escrito el jefe de proyecto."],["\xBFQu\xE9 incluye el expediente de entrega?","Los planos, los manuales de los equipos y la lista de reservas firmada.","Gu\xEDa de entrega, p\xE1gina 2","El expediente incluye planos, manuales y la lista firmada."]],t:["Confirmar la visita del jueves","Enviar los planos al cliente","Pedir los materiales que faltan"],m:["Clara Ben\xEDtez","Visita para nuestra reforma","Hola, queremos reformar la cocina en primavera. \xBFPodr\xEDa venir alguien el jueves por la ma\xF1ana?","Visita","Cocina, jueves por la ma\xF1ana"]},{q:[["\xBFTienen sitio para seis el s\xE1bado?","S\xED, a\xFAn queda sitio para seis el s\xE1bado por la noche. \xBFLo reservo a su nombre?"],["\xBFTienen en cuenta las alergias?","S\xED. Ind\xEDquelas al reservar y el equipo le confirmar\xE1 qu\xE9 es posible."]],d:[["\xBFQu\xE9 hacemos si un cliente llega tarde?","Guardamos la reserva 20 minutos y llamamos al cliente antes de liberarla.","Gu\xEDa de recepci\xF3n, p\xE1gina 3","La reserva se guarda 20 minutos; despu\xE9s se llama al cliente."],["\xBFQui\xE9n abre el domingo?","El responsable de turno abre a las 8:00 con una persona del equipo.","Horario de apertura, p\xE1gina 1","Domingo: responsable de turno y una persona, 8:00."]],t:["Confirmar el grupo de doce","Responder a dos rese\xF1as","Actualizar el horario del domingo"],m:["Daniel Morales","Mesa para un cumplea\xF1os","Buenas noches, quisiera reservar para doce personas el s\xE1bado a las 20:00. Un invitado es al\xE9rgico a las nueces.","Reserva de grupo","12 personas, s\xE1bado 20:00, alergia a las nueces"]},{q:[["\xBFD\xF3nde est\xE1 mi pedido?","Su pedido sali\xF3 ayer de nuestro almac\xE9n y deber\xEDa llegar ma\xF1ana."],["\xBFC\xF3mo devuelvo un art\xEDculo?","Tiene 30 d\xEDas para devolverlo. Puedo enviarle la etiqueta ahora mismo."]],d:[["\xBFCu\xE1ndo reembolsamos una devoluci\xF3n?","En cuanto se revisa el paquete, en cinco d\xEDas laborables.","Pol\xEDtica de devoluciones, p\xE1gina 2","Reembolso en cinco d\xEDas laborables tras la revisi\xF3n."],["\xBFQu\xE9 hacemos si un producto est\xE1 agotado?","Ofrecemos un producto equivalente o una fecha de reposici\xF3n.","Gu\xEDa de atenci\xF3n al cliente, p\xE1gina 6","Ofrecer un equivalente o dar una fecha de reposici\xF3n."]],t:["Preparar los tres paquetes urgentes","Reponer el producto m\xE1s vendido","Responder a una devoluci\xF3n"],m:["Emma Calvo","Talla equivocada","Hola, he recibido una talla M en lugar de una L. Pedido 1048. \xBFPueden cambiarla?","Cambio","Pedido 1048, talla L en lugar de M"]},{q:[["\xBFAbren los s\xE1bados?","S\xED, los s\xE1bados de 9:00 a 12:30. \xBFDesea una cita?"],["\xBFQu\xE9 debo llevar la primera vez?","Un documento de identidad y los papeles que considere \xFAtiles. El equipo se ocupa del resto."]],d:[["\xBFC\xF3mo gestionamos una cancelaci\xF3n tard\xEDa?","Proponemos otra fecha y anotamos el motivo en el expediente.","Gu\xEDa de recepci\xF3n, p\xE1gina 5","Proponer otra fecha y anotar el motivo."],["\xBFQui\xE9n puede ver el expediente de un cliente?","Solo las personas que atienden a ese cliente.","Normas de confidencialidad, p\xE1gina 1","Acceso limitado a quienes atienden al cliente."]],t:["Llamar a dos clientes","Confirmar las citas de ma\xF1ana","Pedir material"],m:["Sof\xEDa Torres","Cambiar mi cita","Hola, no puedo ir el martes a las 10:00. \xBFTienen hueco el viernes por la tarde?","Cambio de cita","Del martes 10:00 al viernes por la tarde"]},{q:[["\xBFPueden entregar antes del viernes?","Depende del volumen. \xBFCu\xE1ntos pal\xE9s necesita enviar?"],["\xBFEnv\xEDan un enlace de seguimiento?","S\xED, lo recibe en cuanto sale la mercanc\xEDa, con cada etapa hasta la entrega."]],d:[["\xBFQu\xE9 hacemos si se para una m\xE1quina?","Asegurar la zona, avisar al jefe de equipo y abrir un parte de incidencia.","Normas de seguridad, p\xE1gina 7","Asegurar la zona, avisar al jefe de equipo, abrir un parte."],["\xBFCu\xE1ndo revisamos los veh\xEDculos?","Todos los lunes, antes de la primera salida.","Plan de mantenimiento, p\xE1gina 3","Revisi\xF3n de veh\xEDculos: lunes, antes de la primera salida."]],t:["Planificar la entrega del viernes","Revisar la m\xE1quina de la l\xEDnea 2","Cerrar el parte de incidencia abierto"],m:["Marcos Esteban","Recogida el jueves","Hola, tenemos cuatro pal\xE9s para recoger el jueves antes del mediod\xEDa, con entrega el viernes.","Recogida","4 pal\xE9s, jueves antes del mediod\xEDa"]},{q:[["\xBFC\xF3mo es una primera reuni\xF3n?","Dura unos 30 minutos: escuchamos su necesidad y proponemos el siguiente paso."],["\xBFQu\xE9 documentos necesitan?","Para empezar basta una breve descripci\xF3n de su necesidad. Pediremos el resto m\xE1s adelante."]],d:[["\xBFEn qu\xE9 plazo respondemos a un cliente?","En un d\xEDa laborable, aunque solo sea para dar una fecha.","Carta de servicio, p\xE1gina 2","Toda solicitud recibe respuesta en un d\xEDa laborable."],["\xBFQui\xE9n firma una carta de encargo?","La persona a cargo del expediente, tras una segunda lectura.","Procedimientos internos, p\xE1gina 9","Firma la persona a cargo, tras una segunda lectura."]],t:["Preparar la reuni\xF3n del lunes","Enviar los documentos que faltan","Llamar al nuevo cliente"],m:["Laura Hurtado","Pregunta sobre nuestro expediente","Hola, debemos actualizar nuestro expediente antes de fin de mes. \xBFQu\xE9 documentos les enviamos?","Actualizaci\xF3n de expediente","Antes de fin de mes"]}]},ar:{ui:{x:{on:"\u0645\u062A\u0635\u0644",files:"\u0627\u0644\u0645\u0644\u0641\u0627\u062A",rd:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0648\u062B\u0627\u0626\u0642",tabs:["\u0627\u0644\u0644\u0648\u062D\u0629","\u0627\u0644\u062C\u062F\u0648\u0644"],kpi:["\u0644\u0644\u0625\u0646\u062C\u0627\u0632","\u0642\u064A\u062F \u0627\u0644\u062A\u0646\u0641\u064A\u0630","\u0645\u0643\u062A\u0645\u0644"],slot:"\u0627\u0646\u0642\u0631\u0648\u0627 \u0639\u0644\u0649 \u0648\u0642\u062A \u0645\u062A\u0627\u062D \u0644\u0625\u0636\u0627\u0641\u0629 \u0645\u0648\u0639\u062F.",ev:"\u0645\u0648\u0639\u062F",att:"\u0645\u0631\u0641\u0642",nodes:["\u0627\u0644\u0628\u0631\u064A\u062F","\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A","\u0627\u0644\u062C\u062F\u0648\u0644","\u0627\u0644\u062A\u0642\u0648\u064A\u0645","\u0627\u0644\u0631\u062F"],tb:"\u062C\u062F\u0648\u0644 \u0627\u0644\u0637\u0644\u0628\u0627\u062A",cal:"\u0627\u0644\u062A\u0642\u0648\u064A\u0645",ph:"\u0627\u0644\u0635\u0648\u0631\u0629",crop:"\u0628\u062D\u062C\u0645 \u0648\u062A\u0628\u0627\u064A\u0646 \u0645\u0639\u062F\u0651\u0644\u064A\u0646",days:"\u0627\u062E\u062A\u0627\u0631\u0648\u0627 \u064A\u0648\u0645\u064B\u0627 \u0648\u0648\u0642\u062A\u064B\u0627",conf:"\u062A\u0645 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0645\u0648\u0639\u062F",search:"\u0628\u062D\u062B",team:"\u0627\u0644\u0641\u0631\u064A\u0642",site:"\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0648\u0642\u0639",wait:"\u0627\u0646\u0642\u0631\u0648\u0627 \u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0643\u0644 \u062E\u0637\u0648\u0629.",ad2:"\u0637\u0644\u0628\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639"},"saas-3d":"\u0645\u0639\u0627\u064A\u0646\u0629 \u0625\u0639\u0644\u0627\u0646 {c}",ad:["\u0623\u062F\u0648\u0627\u062A \u0643\u062B\u064A\u0631\u0629 \u0648\u0648\u0642\u062A \u0642\u0644\u064A\u0644\u061F","\u0627\u0643\u062A\u0634\u0641\u0648\u0627 {c}.","\u0643\u0644 \u0634\u064A\u0621 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.","\u062C\u0631\u0651\u0628\u0648\u0627 {c} \u0627\u0644\u064A\u0648\u0645."],adc:"\u0627\u0628\u062F\u0624\u0648\u0627 \u0627\u0644\u0622\u0646",fmt:["\u0623\u0641\u0642\u064A","\u0639\u0645\u0648\u062F\u064A"],pause:"\u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A",play:"\u062A\u0634\u063A\u064A\u0644",responder:"\u0645\u0633\u0627\u0639\u062F {c}",fde:"\u0645\u0633\u0627\u0639\u062F \u0648\u062B\u0627\u0626\u0642 {c}",software:"\u0644\u0648\u062D\u0629 \u0645\u062A\u0627\u0628\u0639\u0629 {c}",automation:"\u0628\u0631\u064A\u062F {c}",hi:"\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0623\u0646\u0627 \u0645\u0633\u0627\u0639\u062F {c}. \u0643\u064A\u0641 \u064A\u0645\u0643\u0646\u0646\u064A \u0645\u0633\u0627\u0639\u062F\u062A\u0643\u0645\u061F",hid:"\u0627\u0637\u0631\u062D\u0648\u0627 \u0633\u0624\u0627\u0644\u064B\u0627 \u0639\u0646 \u0648\u062B\u0627\u0626\u0642 {c}\u060C \u0648\u0633\u0623\u0630\u0643\u0631 \u0627\u0644\u0645\u0635\u062F\u0631 \u062F\u0627\u0626\u0645\u064B\u0627.",book:"\u062D\u062C\u0632 \u0645\u0648\u0639\u062F",ask:"\u0647\u0630\u0647 \u062B\u0644\u0627\u062B\u0629 \u0645\u0648\u0627\u0639\u064A\u062F \u0645\u062A\u0627\u062D\u0629. \u0623\u064A\u0651\u0647\u0627 \u064A\u0646\u0627\u0633\u0628\u0643\u0645\u061F",slots:["\u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621 10:00","\u0627\u0644\u0623\u0631\u0628\u0639\u0627\u0621 14:00","\u0627\u0644\u062E\u0645\u064A\u0633 16:00"],ok:"\u062A\u0645 \u062D\u062C\u0632 \u0645\u0648\u0639\u062F\u0643\u0645: {s}. \u0646\u0631\u0627\u0643\u0645 \u0642\u0631\u064A\u0628\u064B\u0627 \u0641\u064A {c}.",ph:"\u0627\u0643\u062A\u0628\u0648\u0627 \u0631\u0633\u0627\u0644\u0629",send:"\u0625\u0631\u0633\u0627\u0644",unk:"\u0644\u0627 \u0623\u0639\u0631\u0641 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u062D\u0627\u0643\u0627\u0629 \u0633\u0648\u0649 \u0623\u0645\u062B\u0644\u0629 \u0642\u0644\u064A\u0644\u0629. \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u064A\u0628\u062D\u062B \u0641\u064A \u0648\u062B\u0627\u0626\u0642\u0643\u0645 \u0623\u0648 \u064A\u062D\u064A\u0644 \u0627\u0644\u0633\u0624\u0627\u0644 \u0625\u0644\u0649 \u0641\u0631\u064A\u0642\u0643\u0645.",src:"\u0627\u0644\u0645\u0635\u062F\u0631",cols:["\u0644\u0644\u0625\u0646\u062C\u0627\u0632","\u0642\u064A\u062F \u0627\u0644\u062A\u0646\u0641\u064A\u0630","\u0645\u0643\u062A\u0645\u0644"],add:"\u0625\u0636\u0627\u0641\u0629 \u0645\u0647\u0645\u0629",addb:"\u0625\u0636\u0627\u0641\u0629",hint:"\u0627\u0646\u0642\u0631\u0648\u0627 \u0639\u0644\u0649 \u0628\u0637\u0627\u0642\u0629 \u0644\u0646\u0642\u0644\u0647\u0627 \u0625\u0644\u0649 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629.",next:"\u0646\u0642\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629",urg:"\u0639\u0627\u062C\u0644",recv:"\u0631\u0633\u0627\u0644\u0629 \u062C\u062F\u064A\u062F\u0629",run:"\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0623\u062A\u0645\u062A\u0629",work:"\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0631\u0633\u0627\u0644\u0629",ext:"\u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u062E\u0631\u062C\u0629",lab:["\u0627\u0644\u0637\u0644\u0628","\u0627\u0644\u0639\u0645\u064A\u0644","\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644"],draft:"\u0627\u0644\u0631\u062F \u0627\u0644\u0645\u064F\u0639\u064E\u062F\u0651",reply:"\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0634\u0643\u0631\u064B\u0627 \u0639\u0644\u0649 \u0631\u0633\u0627\u0644\u062A\u0643\u0645. \u0633\u062C\u0651\u0644\u0646\u0627 \u0637\u0644\u0628\u0643\u0645: {t}. \u0633\u0646\u0639\u0627\u0648\u062F \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643\u0645 \u0627\u0644\u064A\u0648\u0645. \u0641\u0631\u064A\u0642 {c}",appr:"\u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0648\u0627\u0644\u0625\u0631\u0633\u0627\u0644",sent:"\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u062F \u0648\u062D\u0641\u0638 \u0627\u0644\u0637\u0644\u0628.",hum:"\u0644\u0627 \u064A\u064F\u0631\u0633\u0644 \u0623\u064A \u0634\u064A\u0621 \u062F\u0648\u0646 \u0645\u0648\u0627\u0641\u0642\u062A\u0643\u0645.",again:"\u0627\u0644\u0628\u062F\u0621 \u0645\u0646 \u062C\u062F\u064A\u062F",change:"\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0634\u0631\u0643\u0629",want:"\u0647\u0644 \u062A\u0631\u064A\u062F\u0648\u0646 \u0627\u0644\u0634\u064A\u0621 \u0646\u0641\u0633\u0647 \u0628\u0628\u064A\u0627\u0646\u0627\u062A\u0643\u0645\u061F",cta:"\u0637\u0644\u0628 \u0647\u0630\u0647 \u0627\u0644\u062E\u062F\u0645\u0629"},f:[{q:[["\u0647\u0644 \u062A\u0639\u0645\u0644\u0648\u0646 \u0641\u064A \u0645\u062F\u064A\u0646\u062A\u064A\u061F","\u0646\u0639\u0645\u060C \u0646\u063A\u0637\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0628\u0623\u0643\u0645\u0644\u0647\u0627. \u0641\u064A \u0623\u064A \u0645\u062F\u064A\u0646\u0629 \u064A\u0642\u0639 \u0645\u0634\u0631\u0648\u0639\u0643\u0645\u061F"],["\u0645\u062A\u0649 \u064A\u0645\u0643\u0646\u0643\u0645 \u0632\u064A\u0627\u0631\u062A\u0646\u0627\u061F","\u064A\u0645\u0643\u0646 \u062A\u0631\u062A\u064A\u0628 \u0632\u064A\u0627\u0631\u0629 \u0623\u0648\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639. \u0647\u0644 \u062A\u0648\u062F\u0648\u0646 \u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0648\u0639\u062F\u061F"]],d:[["\u0645\u0646 \u064A\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u062A\u0639\u062F\u064A\u0644 \u0641\u064A \u0627\u0644\u0648\u0631\u0634\u0629\u061F","\u064A\u0648\u0627\u0641\u0642 \u0639\u0644\u064A\u0647 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u062A\u0627\u0628\u064A\u064B\u0627 \u0642\u0628\u0644 \u0627\u0633\u062A\u0626\u0646\u0627\u0641 \u0627\u0644\u0639\u0645\u0644.","\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0648\u0631\u0634\u0629\u060C \u0635\u0641\u062D\u0629 4","\u0643\u0644 \u062A\u0639\u062F\u064A\u0644 \u064A\u0648\u0627\u0641\u0642 \u0639\u0644\u064A\u0647 \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u0634\u0631\u0648\u0639 \u0643\u062A\u0627\u0628\u064A\u064B\u0627."],["\u0645\u0627\u0630\u0627 \u064A\u062A\u0636\u0645\u0646 \u0645\u0644\u0641 \u0627\u0644\u062A\u0633\u0644\u064A\u0645\u061F","\u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0648\u0623\u062F\u0644\u0629 \u0627\u0644\u0645\u0639\u062F\u0627\u062A \u0648\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0651\u0639\u0629.","\u062F\u0644\u064A\u0644 \u0627\u0644\u062A\u0633\u0644\u064A\u0645\u060C \u0635\u0641\u062D\u0629 2","\u064A\u062A\u0636\u0645\u0646 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0648\u0627\u0644\u0623\u062F\u0644\u0629 \u0648\u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u0648\u0642\u0651\u0639\u0629."]],t:["\u062A\u0623\u0643\u064A\u062F \u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u062E\u0645\u064A\u0633","\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0645\u062E\u0637\u0637\u0627\u062A \u0625\u0644\u0649 \u0627\u0644\u0639\u0645\u064A\u0644","\u0637\u0644\u0628 \u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u0646\u0627\u0642\u0635\u0629"],m:["\u0633\u0644\u0645\u0649 \u0628\u0646\u0627\u0646\u064A","\u0632\u064A\u0627\u0631\u0629 \u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062A\u062C\u062F\u064A\u062F","\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0646\u0631\u063A\u0628 \u0641\u064A \u062A\u062C\u062F\u064A\u062F \u0627\u0644\u0645\u0637\u0628\u062E \u0647\u0630\u0627 \u0627\u0644\u0631\u0628\u064A\u0639. \u0647\u0644 \u064A\u0645\u0643\u0646 \u0644\u0623\u062D\u062F \u0632\u064A\u0627\u0631\u062A\u0646\u0627 \u0635\u0628\u0627\u062D \u0627\u0644\u062E\u0645\u064A\u0633\u061F","\u0632\u064A\u0627\u0631\u0629 \u0645\u064A\u062F\u0627\u0646\u064A\u0629","\u0627\u0644\u0645\u0637\u0628\u062E\u060C \u0635\u0628\u0627\u062D \u0627\u0644\u062E\u0645\u064A\u0633"]},{q:[["\u0647\u0644 \u0644\u062F\u064A\u0643\u0645 \u0645\u0643\u0627\u0646 \u0644\u0633\u062A\u0629 \u0623\u0634\u062E\u0627\u0635 \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u062A\u061F","\u0646\u0639\u0645\u060C \u0645\u0627 \u0632\u0627\u0644 \u0644\u062F\u064A\u0646\u0627 \u0645\u0643\u0627\u0646 \u0644\u0633\u062A\u0629 \u0623\u0634\u062E\u0627\u0635 \u0645\u0633\u0627\u0621 \u0627\u0644\u0633\u0628\u062A. \u0647\u0644 \u0623\u062D\u062C\u0632 \u0644\u0643\u0645\u061F"],["\u0647\u0644 \u062A\u0631\u0627\u0639\u0648\u0646 \u062D\u0627\u0644\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629\u061F","\u0646\u0639\u0645. \u0623\u062E\u0628\u0631\u0648\u0646\u0627 \u0628\u0647\u0627 \u0639\u0646\u062F \u0627\u0644\u062D\u062C\u0632 \u0648\u0633\u064A\u0624\u0643\u062F \u0644\u0643\u0645 \u0627\u0644\u0641\u0631\u064A\u0642 \u0645\u0627 \u0647\u0648 \u0645\u0645\u0643\u0646."]],d:[["\u0645\u0627\u0630\u0627 \u0646\u0641\u0639\u0644 \u0625\u0630\u0627 \u062A\u0623\u062E\u0631 \u0627\u0644\u0636\u064A\u0641\u061F","\u0646\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u062D\u062C\u0632 20 \u062F\u0642\u064A\u0642\u0629\u060C \u062B\u0645 \u0646\u062A\u0635\u0644 \u0628\u0627\u0644\u0636\u064A\u0641 \u0642\u0628\u0644 \u0625\u0644\u063A\u0627\u0626\u0647.","\u062F\u0644\u064A\u0644 \u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644\u060C \u0635\u0641\u062D\u0629 3","\u064A\u064F\u062D\u062A\u0641\u0638 \u0628\u0627\u0644\u062D\u062C\u0632 20 \u062F\u0642\u064A\u0642\u0629 \u062B\u0645 \u064A\u064F\u062A\u0635\u0644 \u0628\u0627\u0644\u0636\u064A\u0641."],["\u0645\u0646 \u064A\u0641\u062A\u062D \u064A\u0648\u0645 \u0627\u0644\u0623\u062D\u062F\u061F","\u064A\u0641\u062A\u062D \u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0645\u0646\u0627\u0648\u0628 \u0627\u0644\u0633\u0627\u0639\u0629 8:00 \u0645\u0639 \u0623\u062D\u062F \u0623\u0641\u0631\u0627\u062F \u0627\u0644\u0641\u0631\u064A\u0642.","\u062C\u062F\u0648\u0644 \u0627\u0644\u0627\u0641\u062A\u062A\u0627\u062D\u060C \u0635\u0641\u062D\u0629 1","\u0627\u0644\u0623\u062D\u062F: \u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0627\u0644\u0645\u0646\u0627\u0648\u0628 \u0648\u0641\u0631\u062F \u0645\u0646 \u0627\u0644\u0641\u0631\u064A\u0642\u060C 8:00."]],t:["\u062A\u0623\u0643\u064A\u062F \u0645\u062C\u0645\u0648\u0639\u0629 \u0645\u0646 12 \u0634\u062E\u0635\u064B\u0627","\u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u062A\u0642\u064A\u064A\u0645\u064A\u0646","\u062A\u062D\u062F\u064A\u062B \u062C\u062F\u0648\u0644 \u0627\u0644\u0623\u062D\u062F"],m:["\u0643\u0631\u064A\u0645 \u0645\u0646\u0635\u0648\u0631","\u0637\u0627\u0648\u0644\u0629 \u0644\u0639\u064A\u062F \u0645\u064A\u0644\u0627\u062F","\u0645\u0633\u0627\u0621 \u0627\u0644\u062E\u064A\u0631\u060C \u0623\u0648\u062F \u0627\u0644\u062D\u062C\u0632 \u0644\u064012 \u0634\u062E\u0635\u064B\u0627 \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u062A \u0627\u0644\u0633\u0627\u0639\u0629 20:00. \u0623\u062D\u062F \u0627\u0644\u0636\u064A\u0648\u0641 \u0644\u062F\u064A\u0647 \u062D\u0633\u0627\u0633\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062A.","\u062D\u062C\u0632 \u0645\u062C\u0645\u0648\u0639\u0629","12 \u0634\u062E\u0635\u064B\u0627\u060C \u0627\u0644\u0633\u0628\u062A 20:00\u060C \u062D\u0633\u0627\u0633\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0643\u0633\u0631\u0627\u062A"]},{q:[["\u0623\u064A\u0646 \u0637\u0644\u0628\u064A\u061F","\u063A\u0627\u062F\u0631 \u0637\u0644\u0628\u0643\u0645 \u0645\u0633\u062A\u0648\u062F\u0639\u0646\u0627 \u0623\u0645\u0633\u060C \u0648\u0645\u0646 \u0627\u0644\u0645\u062A\u0648\u0642\u0639 \u0623\u0646 \u064A\u0635\u0644 \u063A\u062F\u064B\u0627."],["\u0643\u064A\u0641 \u0623\u064F\u0631\u062C\u0639 \u0645\u0646\u062A\u062C\u064B\u0627\u061F","\u0644\u062F\u064A\u0643\u0645 30 \u064A\u0648\u0645\u064B\u0627 \u0644\u0625\u0631\u062C\u0627\u0639\u0647. \u064A\u0645\u0643\u0646\u0646\u064A \u0625\u0631\u0633\u0627\u0644 \u0645\u0644\u0635\u0642 \u0627\u0644\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0622\u0646."]],d:[["\u0645\u062A\u0649 \u0646\u0639\u064A\u062F \u0627\u0644\u0645\u0628\u0644\u063A \u0628\u0639\u062F \u0627\u0644\u0625\u0631\u062C\u0627\u0639\u061F","\u0628\u0639\u062F \u0641\u062D\u0635 \u0627\u0644\u0637\u0631\u062F\u060C \u062E\u0644\u0627\u0644 \u062E\u0645\u0633\u0629 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644.","\u0633\u064A\u0627\u0633\u0629 \u0627\u0644\u0625\u0631\u062C\u0627\u0639\u060C \u0635\u0641\u062D\u0629 2","\u0631\u062F \u0627\u0644\u0645\u0628\u0644\u063A \u062E\u0644\u0627\u0644 \u062E\u0645\u0633\u0629 \u0623\u064A\u0627\u0645 \u0639\u0645\u0644 \u0628\u0639\u062F \u0627\u0644\u0641\u062D\u0635."],["\u0645\u0627\u0630\u0627 \u0646\u0641\u0639\u0644 \u0639\u0646\u062F \u0646\u0641\u0627\u062F \u0645\u0646\u062A\u062C\u061F","\u0646\u0642\u062A\u0631\u062D \u0645\u0646\u062A\u062C\u064B\u0627 \u0645\u0645\u0627\u062B\u0644\u064B\u0627 \u0623\u0648 \u0646\u062D\u062F\u062F \u062A\u0627\u0631\u064A\u062E \u062A\u0648\u0641\u0631\u0647.","\u062F\u0644\u064A\u0644 \u062E\u062F\u0645\u0629 \u0627\u0644\u0639\u0645\u0644\u0627\u0621\u060C \u0635\u0641\u062D\u0629 6","\u0627\u0642\u062A\u0631\u0627\u062D \u0628\u062F\u064A\u0644 \u0623\u0648 \u062A\u062D\u062F\u064A\u062F \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u062A\u0648\u0641\u0631."]],t:["\u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u0637\u0631\u0648\u062F \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u0627\u0644\u0639\u0627\u062C\u0644\u0629","\u0625\u0639\u0627\u062F\u0629 \u062A\u062E\u0632\u064A\u0646 \u0627\u0644\u0645\u0646\u062A\u062C \u0627\u0644\u0623\u0643\u062B\u0631 \u0645\u0628\u064A\u0639\u064B\u0627","\u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u0637\u0644\u0628 \u0625\u0631\u062C\u0627\u0639"],m:["\u0625\u064A\u0645\u0627\u0646 \u0642\u0627\u0633\u0645","\u0645\u0642\u0627\u0633 \u062E\u0627\u0637\u0626","\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0627\u0633\u062A\u0644\u0645\u062A \u0645\u0642\u0627\u0633 M \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 L. \u0627\u0644\u0637\u0644\u0628 \u0631\u0642\u0645 1048. \u0647\u0644 \u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u0628\u062F\u0627\u0644\u0647\u061F","\u0627\u0633\u062A\u0628\u062F\u0627\u0644","\u0627\u0644\u0637\u0644\u0628 1048\u060C \u0645\u0642\u0627\u0633 L \u0628\u062F\u0644\u064B\u0627 \u0645\u0646 M"]},{q:[["\u0647\u0644 \u062A\u0639\u0645\u0644\u0648\u0646 \u064A\u0648\u0645 \u0627\u0644\u0633\u0628\u062A\u061F","\u0646\u0639\u0645\u060C \u0635\u0628\u0627\u062D \u0627\u0644\u0633\u0628\u062A \u0645\u0646 9:00 \u0625\u0644\u0649 12:30. \u0647\u0644 \u062A\u0631\u063A\u0628\u0648\u0646 \u0641\u064A \u0645\u0648\u0639\u062F\u061F"],["\u0645\u0627\u0630\u0627 \u0623\u062D\u0636\u0631 \u0641\u064A \u0627\u0644\u0632\u064A\u0627\u0631\u0629 \u0627\u0644\u0623\u0648\u0644\u0649\u061F","\u0648\u062B\u064A\u0642\u0629 \u0647\u0648\u064A\u0629 \u0648\u0623\u064A \u0645\u0633\u062A\u0646\u062F\u0627\u062A \u0645\u0641\u064A\u062F\u0629\u060C \u0648\u0627\u0644\u0641\u0631\u064A\u0642 \u064A\u062A\u0648\u0644\u0649 \u0627\u0644\u0628\u0627\u0642\u064A."]],d:[["\u0643\u064A\u0641 \u0646\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 \u0625\u0644\u063A\u0627\u0621 \u0645\u062A\u0623\u062E\u0631\u061F","\u0646\u0642\u062A\u0631\u062D \u0645\u0648\u0639\u062F\u064B\u0627 \u0622\u062E\u0631 \u0648\u0646\u0633\u062C\u0644 \u0627\u0644\u0633\u0628\u0628 \u0641\u064A \u0627\u0644\u0645\u0644\u0641.","\u062F\u0644\u064A\u0644 \u0627\u0644\u0627\u0633\u062A\u0642\u0628\u0627\u0644\u060C \u0635\u0641\u062D\u0629 5","\u0627\u0642\u062A\u0631\u0627\u062D \u0645\u0648\u0639\u062F \u0622\u062E\u0631 \u0648\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0633\u0628\u0628."],["\u0645\u0646 \u064A\u062D\u0642 \u0644\u0647 \u0627\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0645\u0644\u0641 \u0627\u0644\u0639\u0645\u064A\u0644\u061F","\u0627\u0644\u0623\u0634\u062E\u0627\u0635 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u0648\u0646 \u0639\u0646 \u0647\u0630\u0627 \u0627\u0644\u0639\u0645\u064A\u0644 \u0641\u0642\u0637.","\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0633\u0631\u064A\u0629\u060C \u0635\u0641\u062D\u0629 1","\u064A\u0642\u062A\u0635\u0631 \u0627\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u0624\u0648\u0644\u064A\u0646 \u0639\u0646 \u0627\u0644\u0639\u0645\u064A\u0644."]],t:["\u0645\u0639\u0627\u0648\u062F\u0629 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0639\u0645\u064A\u0644\u064A\u0646","\u062A\u0623\u0643\u064A\u062F \u0645\u0648\u0627\u0639\u064A\u062F \u0627\u0644\u063A\u062F","\u0637\u0644\u0628 \u0627\u0644\u0645\u0633\u062A\u0644\u0632\u0645\u0627\u062A"],m:["\u0633\u0627\u0631\u0629 \u0637\u0627\u0647\u0631","\u062A\u063A\u064A\u064A\u0631 \u0645\u0648\u0639\u062F\u064A","\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0644\u0627 \u0623\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u062D\u0636\u0648\u0631 \u064A\u0648\u0645 \u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621 \u0627\u0644\u0633\u0627\u0639\u0629 10:00. \u0647\u0644 \u0644\u062F\u064A\u0643\u0645 \u0645\u0648\u0639\u062F \u0628\u0639\u062F \u0638\u0647\u0631 \u0627\u0644\u062C\u0645\u0639\u0629\u061F","\u062A\u063A\u064A\u064A\u0631 \u0645\u0648\u0639\u062F","\u0645\u0646 \u0627\u0644\u062B\u0644\u0627\u062B\u0627\u0621 10:00 \u0625\u0644\u0649 \u0628\u0639\u062F \u0638\u0647\u0631 \u0627\u0644\u062C\u0645\u0639\u0629"]},{q:[["\u0647\u0644 \u064A\u0645\u0643\u0646\u0643\u0645 \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u0642\u0628\u0644 \u0627\u0644\u062C\u0645\u0639\u0629\u061F","\u064A\u0639\u062A\u0645\u062F \u0630\u0644\u0643 \u0639\u0644\u0649 \u0627\u0644\u062D\u062C\u0645. \u0643\u0645 \u0645\u0646\u0635\u0629 \u062A\u0631\u064A\u062F\u0648\u0646 \u0634\u062D\u0646\u0647\u0627\u061F"],["\u0647\u0644 \u062A\u0631\u0633\u0644\u0648\u0646 \u0631\u0627\u0628\u0637 \u062A\u062A\u0628\u0639\u061F","\u0646\u0639\u0645\u060C \u064A\u0635\u0644\u0643\u0645 \u0641\u0648\u0631 \u062E\u0631\u0648\u062C \u0627\u0644\u0628\u0636\u0627\u0639\u0629 \u0645\u0639 \u0643\u0644 \u0645\u0631\u062D\u0644\u0629 \u062D\u062A\u0649 \u0627\u0644\u062A\u0633\u0644\u064A\u0645."]],d:[["\u0645\u0627\u0630\u0627 \u0646\u0641\u0639\u0644 \u0625\u0630\u0627 \u062A\u0648\u0642\u0641\u062A \u0622\u0644\u0629\u061F","\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0648\u0625\u0628\u0644\u0627\u063A \u0631\u0626\u064A\u0633 \u0627\u0644\u0641\u0631\u064A\u0642 \u062B\u0645 \u0641\u062A\u062D \u062A\u0642\u0631\u064A\u0631 \u062D\u0627\u062F\u062B.","\u062A\u0639\u0644\u064A\u0645\u0627\u062A \u0627\u0644\u0633\u0644\u0627\u0645\u0629\u060C \u0635\u0641\u062D\u0629 7","\u062A\u0623\u0645\u064A\u0646 \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0648\u0625\u0628\u0644\u0627\u063A \u0631\u0626\u064A\u0633 \u0627\u0644\u0641\u0631\u064A\u0642 \u0648\u0641\u062A\u062D \u062A\u0642\u0631\u064A\u0631."],["\u0645\u062A\u0649 \u0646\u0641\u062D\u0635 \u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062A\u061F","\u0643\u0644 \u064A\u0648\u0645 \u0627\u062B\u0646\u064A\u0646 \u0642\u0628\u0644 \u0623\u0648\u0644 \u0627\u0646\u0637\u0644\u0627\u0642.","\u062E\u0637\u0629 \u0627\u0644\u0635\u064A\u0627\u0646\u0629\u060C \u0635\u0641\u062D\u0629 3","\u0641\u062D\u0635 \u0627\u0644\u0645\u0631\u0643\u0628\u0627\u062A: \u0627\u0644\u0627\u062B\u0646\u064A\u0646 \u0642\u0628\u0644 \u0623\u0648\u0644 \u0627\u0646\u0637\u0644\u0627\u0642."]],t:["\u0627\u0644\u062A\u062E\u0637\u064A\u0637 \u0644\u062A\u0633\u0644\u064A\u0645 \u0627\u0644\u062C\u0645\u0639\u0629","\u0641\u062D\u0635 \u0622\u0644\u0629 \u0627\u0644\u062E\u0637 2","\u0625\u063A\u0644\u0627\u0642 \u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u062D\u0627\u062F\u062B \u0627\u0644\u0645\u0641\u062A\u0648\u062D"],m:["\u0645\u0631\u0648\u0627\u0646 \u0625\u062F\u0631\u064A\u0633","\u0627\u0633\u062A\u0644\u0627\u0645 \u064A\u0648\u0645 \u0627\u0644\u062E\u0645\u064A\u0633","\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0644\u062F\u064A\u0646\u0627 \u0623\u0631\u0628\u0639 \u0645\u0646\u0635\u0627\u062A \u0644\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u064A\u0648\u0645 \u0627\u0644\u062E\u0645\u064A\u0633 \u0642\u0628\u0644 \u0627\u0644\u0638\u0647\u0631\u060C \u0639\u0644\u0649 \u0623\u0646 \u062A\u064F\u0633\u0644\u064E\u0651\u0645 \u064A\u0648\u0645 \u0627\u0644\u062C\u0645\u0639\u0629.","\u0627\u0633\u062A\u0644\u0627\u0645 \u0628\u0636\u0627\u0639\u0629","4 \u0645\u0646\u0635\u0627\u062A\u060C \u0627\u0644\u062E\u0645\u064A\u0633 \u0642\u0628\u0644 \u0627\u0644\u0638\u0647\u0631"]},{q:[["\u0643\u064A\u0641 \u064A\u062C\u0631\u064A \u0627\u0644\u0644\u0642\u0627\u0621 \u0627\u0644\u0623\u0648\u0644\u061F","\u064A\u0633\u062A\u063A\u0631\u0642 \u0646\u062D\u0648 30 \u062F\u0642\u064A\u0642\u0629: \u0646\u0633\u062A\u0645\u0639 \u0625\u0644\u0649 \u062D\u0627\u062C\u062A\u0643\u0645 \u062B\u0645 \u0646\u0642\u062A\u0631\u062D \u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629."],["\u0645\u0627 \u0627\u0644\u0648\u062B\u0627\u0626\u0642 \u0627\u0644\u062A\u064A \u062A\u062D\u062A\u0627\u062C\u0648\u0646\u0647\u0627\u061F","\u064A\u0643\u0641\u064A \u0648\u0635\u0641 \u0642\u0635\u064A\u0631 \u0644\u062D\u0627\u062C\u062A\u0643\u0645 \u0644\u0644\u0628\u062F\u0621\u060C \u0648\u0633\u0646\u0637\u0644\u0628 \u0627\u0644\u0628\u0627\u0642\u064A \u0644\u0627\u062D\u0642\u064B\u0627."]],d:[["\u062E\u0644\u0627\u0644 \u0643\u0645 \u0645\u0646 \u0627\u0644\u0648\u0642\u062A \u0646\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0639\u0645\u064A\u0644\u061F","\u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0648\u0627\u062D\u062F\u060C \u0648\u0644\u0648 \u0644\u062A\u062D\u062F\u064A\u062F \u0645\u0648\u0639\u062F \u0641\u0642\u0637.","\u0645\u064A\u062B\u0627\u0642 \u0627\u0644\u0639\u0645\u0644\u0627\u0621\u060C \u0635\u0641\u062D\u0629 2","\u0643\u0644 \u0637\u0644\u0628 \u064A\u062A\u0644\u0642\u0649 \u0631\u062F\u064B\u0627 \u062E\u0644\u0627\u0644 \u064A\u0648\u0645 \u0639\u0645\u0644 \u0648\u0627\u062D\u062F."],["\u0645\u0646 \u064A\u0648\u0642\u0639 \u062E\u0637\u0627\u0628 \u0627\u0644\u062A\u0643\u0644\u064A\u0641\u061F","\u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0639\u0646 \u0627\u0644\u0645\u0644\u0641\u060C \u0628\u0639\u062F \u0642\u0631\u0627\u0621\u0629 \u062B\u0627\u0646\u064A\u0629.","\u0627\u0644\u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629\u060C \u0635\u0641\u062D\u0629 9","\u064A\u0648\u0642\u0639\u0647 \u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0628\u0639\u062F \u0642\u0631\u0627\u0621\u0629 \u062B\u0627\u0646\u064A\u0629."]],t:["\u0627\u0644\u062A\u062D\u0636\u064A\u0631 \u0644\u0627\u062C\u062A\u0645\u0627\u0639 \u0627\u0644\u0627\u062B\u0646\u064A\u0646","\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0648\u062B\u0627\u0626\u0642 \u0627\u0644\u0646\u0627\u0642\u0635\u0629","\u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u0639\u0645\u064A\u0644 \u0627\u0644\u062C\u062F\u064A\u062F"],m:["\u0644\u064A\u0644\u0649 \u062D\u062F\u0627\u062F","\u0633\u0624\u0627\u0644 \u0639\u0646 \u0645\u0644\u0641\u0646\u0627","\u0645\u0631\u062D\u0628\u064B\u0627\u060C \u0639\u0644\u064A\u0646\u0627 \u062A\u062D\u062F\u064A\u062B \u0645\u0644\u0641\u0646\u0627 \u0642\u0628\u0644 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0634\u0647\u0631. \u0645\u0627 \u0627\u0644\u0648\u062B\u0627\u0626\u0642 \u0627\u0644\u062A\u064A \u0646\u0631\u0633\u0644\u0647\u0627 \u0625\u0644\u064A\u0643\u0645\u061F","\u062A\u062D\u062F\u064A\u062B \u0645\u0644\u0641","\u0642\u0628\u0644 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0634\u0647\u0631"]}]}};var Bd=["farm","building","office","car","office","beauty","site","office","fashion","class","solar","event","office","clinic","hotel","office","factory","desk","law","truck","creative","media","home","town","food","shop","building","gym","desk","coach","office"],zd={farm:{c:"#2f7d32",d:"#f2b705",by:["Christiaan Triebert","https://www.flickr.com/photos/christiaantriebert/3539339874"],t:{en:["From our land to your table","Fresh produce","Farm visits","Deliveries"],fr:["De nos terres \xE0 votre table","Produits frais","Visites de la ferme","Livraisons"],es:["De nuestra tierra a su mesa","Productos frescos","Visitas a la finca","Entregas"],ar:["\u0645\u0646 \u0623\u0631\u0636\u0646\u0627 \u0625\u0644\u0649 \u0645\u0627\u0626\u062F\u062A\u0643\u0645","\u0645\u0646\u062A\u062C\u0627\u062A \u0637\u0627\u0632\u062C\u0629","\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0632\u0631\u0639\u0629","\u0627\u0644\u062A\u0648\u0635\u064A\u0644"]}},building:{c:"#0b63ce",d:"#22c1f1",by:["James Cridland","https://www.flickr.com/photos/jamescridland/496397490"],t:{en:["Spaces designed to last","New buildings","Renovation","Technical studies"],fr:["Des espaces con\xE7us pour durer","Constructions neuves","R\xE9novation","\xC9tudes techniques"],es:["Espacios dise\xF1ados para durar","Obra nueva","Rehabilitaci\xF3n","Estudios t\xE9cnicos"],ar:["\u0645\u0633\u0627\u062D\u0627\u062A \u0645\u0635\u0645\u0645\u0629 \u0644\u062A\u062F\u0648\u0645","\u0645\u0628\u0627\u0646\u064D \u062C\u062F\u064A\u062F\u0629","\u0627\u0644\u062A\u062C\u062F\u064A\u062F","\u0627\u0644\u062F\u0631\u0627\u0633\u0627\u062A \u0627\u0644\u0641\u0646\u064A\u0629"]}},car:{c:"#d0021b",d:"#1f2937",by:["Cory Pulliam","https://www.flickr.com/photos/khouryp23/16272972562"],t:{en:["Your next drive starts here","New and used cars","Workshop","Test drives"],fr:["Votre prochaine route commence ici","V\xE9hicules neufs et d\u2019occasion","Atelier","Essais"],es:["Su pr\xF3ximo viaje empieza aqu\xED","Coches nuevos y usados","Taller","Pruebas de conducci\xF3n"],ar:["\u0631\u062D\u0644\u062A\u0643\u0645 \u0627\u0644\u0642\u0627\u062F\u0645\u0629 \u062A\u0628\u062F\u0623 \u0647\u0646\u0627","\u0633\u064A\u0627\u0631\u0627\u062A \u062C\u062F\u064A\u062F\u0629 \u0648\u0645\u0633\u062A\u0639\u0645\u0644\u0629","\u0627\u0644\u0648\u0631\u0634\u0629","\u062A\u062C\u0631\u0628\u0629 \u0627\u0644\u0642\u064A\u0627\u062F\u0629"]}},beauty:{c:"#c2307a",d:"#f7a8c4",by:["Vivianna_love","https://www.flickr.com/photos/ummella/4943967868"],t:{en:["Take a moment for yourself","Make-up","Skin care","Gift cards"],fr:["Prenez un moment pour vous","Maquillage","Soins du visage","Cartes cadeaux"],es:["Reg\xE1lese un momento","Maquillaje","Cuidado facial","Tarjetas regalo"],ar:["\u062E\u0635\u0635\u0648\u0627 \u0648\u0642\u062A\u064B\u0627 \u0644\u0623\u0646\u0641\u0633\u0643\u0645","\u0627\u0644\u0645\u0643\u064A\u0627\u062C","\u0627\u0644\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0628\u0634\u0631\u0629","\u0628\u0637\u0627\u0642\u0627\u062A \u0627\u0644\u0647\u062F\u0627\u064A\u0627"]}},site:{c:"#b45309",d:"#facc15",by:["zven-ug","https://www.flickr.com/photos/zven-ug/6015635990"],t:{en:["We build what you have in mind","Structural work","Extensions","Site follow-up"],fr:["Nous construisons ce que vous imaginez","Gros \u0153uvre","Extensions","Suivi de chantier"],es:["Construimos lo que imagina","Obra estructural","Ampliaciones","Seguimiento de obra"],ar:["\u0646\u0628\u0646\u064A \u0645\u0627 \u062A\u062A\u062E\u064A\u0644\u0648\u0646\u0647","\u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0625\u0646\u0634\u0627\u0626\u064A\u0629","\u0627\u0644\u062A\u0648\u0633\u0639\u0627\u062A","\u0645\u062A\u0627\u0628\u0639\u0629 \u0627\u0644\u0648\u0631\u0634\u0629"]}},fashion:{c:"#9d174d",d:"#f59e0b",by:["Helen Alfvegren","https://www.flickr.com/photos/rockspindeln/16424676030"],t:{en:["The new collection has arrived","Dresses","Accessories","Easy returns"],fr:["La nouvelle collection est arriv\xE9e","Robes","Accessoires","Retours faciles"],es:["Ya est\xE1 aqu\xED la nueva colecci\xF3n","Vestidos","Accesorios","Devoluciones f\xE1ciles"],ar:["\u0648\u0635\u0644\u062A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629","\u0641\u0633\u0627\u062A\u064A\u0646","\u0625\u0643\u0633\u0633\u0648\u0627\u0631\u0627\u062A","\u0625\u0631\u062C\u0627\u0639 \u0633\u0647\u0644"]}},class:{c:"#1d4ed8",d:"#38bdf8",by:["Dirty","https://www.flickr.com/photos/94324380@N06/10267323505"],t:{en:["Learn a skill that opens doors","Day courses","Evening courses","Company training"],fr:["Apprenez ce qui ouvre des portes","Cours en journ\xE9e","Cours du soir","Formation en entreprise"],es:["Aprenda lo que abre puertas","Cursos de d\xEDa","Cursos de tarde","Formaci\xF3n para empresas"],ar:["\u062A\u0639\u0644\u0651\u0645\u0648\u0627 \u0645\u0647\u0627\u0631\u0629 \u062A\u0641\u062A\u062D \u0644\u0643\u0645 \u0627\u0644\u0623\u0628\u0648\u0627\u0628","\u062F\u0648\u0631\u0627\u062A \u0646\u0647\u0627\u0631\u064A\u0629","\u062F\u0648\u0631\u0627\u062A \u0645\u0633\u0627\u0626\u064A\u0629","\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u0634\u0631\u0643\u0627\u062A"]}},solar:{c:"#0f766e",d:"#fbbf24",by:["Cummings Properties","https://www.flickr.com/photos/cummingsproperties/7538703720"],t:{en:["Produce your own energy","Solar panels","Maintenance","Energy survey"],fr:["Produisez votre propre \xE9nergie","Panneaux solaires","Maintenance","Bilan \xE9nerg\xE9tique"],es:["Produzca su propia energ\xEDa","Paneles solares","Mantenimiento","Estudio energ\xE9tico"],ar:["\u0623\u0646\u062A\u062C\u0648\u0627 \u0637\u0627\u0642\u062A\u0643\u0645 \u0628\u0623\u0646\u0641\u0633\u0643\u0645","\u0623\u0644\u0648\u0627\u062D \u0634\u0645\u0633\u064A\u0629","\u0627\u0644\u0635\u064A\u0627\u0646\u0629","\u062F\u0631\u0627\u0633\u0629 \u0627\u0644\u0637\u0627\u0642\u0629"]}},event:{c:"#7c4a21",d:"#d9a441",by:["Chatham House","https://www.flickr.com/photos/chathamhouse/18016140654"],t:{en:["An evening they will remember","Weddings","Company events","Catering"],fr:["Une soir\xE9e dont ils se souviendront","Mariages","\xC9v\xE9nements d\u2019entreprise","Traiteur"],es:["Una velada para recordar","Bodas","Eventos de empresa","Catering"],ar:["\u0623\u0645\u0633\u064A\u0629 \u0644\u0627 \u062A\u064F\u0646\u0633\u0649","\u062D\u0641\u0644\u0627\u062A \u0627\u0644\u0632\u0641\u0627\u0641","\u0641\u0639\u0627\u0644\u064A\u0627\u062A \u0627\u0644\u0634\u0631\u0643\u0627\u062A","\u0627\u0644\u0636\u064A\u0627\u0641\u0629"]}},clinic:{c:"#0e7490",d:"#5eead4",by:["SunnyView Dental","https://www.flickr.com/photos/sunnyviewdental/11042914985"],t:{en:["Care that takes its time","Check-ups","Treatments","Emergencies"],fr:["Des soins qui prennent le temps","Bilans","Soins","Urgences"],es:["Una atenci\xF3n sin prisas","Revisiones","Tratamientos","Urgencias"],ar:["\u0631\u0639\u0627\u064A\u0629 \u062A\u0645\u0646\u062D\u0643\u0645 \u0627\u0644\u0648\u0642\u062A","\u0627\u0644\u0641\u062D\u0648\u0635\u0627\u062A","\u0627\u0644\u0639\u0644\u0627\u062C\u0627\u062A","\u0627\u0644\u062D\u0627\u0644\u0627\u062A \u0627\u0644\u0639\u0627\u062C\u0644\u0629"]}},hotel:{c:"#0369a1",d:"#fbbf24",by:["Rene Lonkowsky","https://www.flickr.com/photos/lonko/8850439901"],t:{en:["Your holiday starts at the pool","Rooms","Restaurant","Pool and spa"],fr:["Vos vacances commencent \xE0 la piscine","Chambres","Restaurant","Piscine et spa"],es:["Sus vacaciones empiezan en la piscina","Habitaciones","Restaurante","Piscina y spa"],ar:["\u0639\u0637\u0644\u062A\u0643\u0645 \u062A\u0628\u062F\u0623 \u0645\u0646 \u0627\u0644\u0645\u0633\u0628\u062D","\u0627\u0644\u063A\u0631\u0641","\u0627\u0644\u0645\u0637\u0639\u0645","\u0627\u0644\u0645\u0633\u0628\u062D \u0648\u0627\u0644\u0633\u0628\u0627"]}},factory:{c:"#c2410c",d:"#fbbf24",by:["Land Rover MENA","https://www.flickr.com/photos/landrovermena/15572646535"],t:{en:["Precision on every line","Production","Quality control","Maintenance"],fr:["La pr\xE9cision sur chaque ligne","Production","Contr\xF4le qualit\xE9","Maintenance"],es:["Precisi\xF3n en cada l\xEDnea","Producci\xF3n","Control de calidad","Mantenimiento"],ar:["\u062F\u0642\u0629 \u0641\u064A \u0643\u0644 \u062E\u0637 \u0625\u0646\u062A\u0627\u062C","\u0627\u0644\u0625\u0646\u062A\u0627\u062C","\u0645\u0631\u0627\u0642\u0628\u0629 \u0627\u0644\u062C\u0648\u062F\u0629","\u0627\u0644\u0635\u064A\u0627\u0646\u0629"]}},truck:{c:"#c2410c",d:"#1d4ed8",by:["jacky ding","https://www.flickr.com/photos/jackyding/8009119323"],t:{en:["Your goods, on time","Road freight","Storage","Express delivery"],fr:["Vos marchandises, \xE0 l\u2019heure","Transport routier","Stockage","Livraison express"],es:["Sus mercanc\xEDas, a tiempo","Transporte por carretera","Almacenaje","Entrega urgente"],ar:["\u0628\u0636\u0627\u0626\u0639\u0643\u0645 \u0641\u064A \u0645\u0648\u0639\u062F\u0647\u0627","\u0627\u0644\u0646\u0642\u0644 \u0627\u0644\u0628\u0631\u064A","\u0627\u0644\u062A\u062E\u0632\u064A\u0646","\u0627\u0644\u062A\u0648\u0635\u064A\u0644 \u0627\u0644\u0633\u0631\u064A\u0639"]}},home:{c:"#0f766e",d:"#f97316",by:["Trysil","https://www.flickr.com/photos/trysil/6498609087/"],t:{en:["Find the place you will call home","Buy","Rent","Sell"],fr:["Trouvez le lieu qui sera chez vous","Acheter","Louer","Vendre"],es:["Encuentre el lugar que ser\xE1 su hogar","Comprar","Alquilar","Vender"],ar:["\u0627\u0639\u062B\u0631\u0648\u0627 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0630\u064A \u0633\u064A\u0635\u0628\u062D \u0628\u064A\u062A\u0643\u0645","\u0634\u0631\u0627\u0621","\u0625\u064A\u062C\u0627\u0631","\u0628\u064A\u0639"]}},food:{c:"#b91c1c",d:"#f59e0b",by:["Naoki Tomeno","https://www.flickr.com/photos/dancingpapa2007/14208329503"],t:{en:["Good food, good company","The menu","Book a table","Takeaway"],fr:["Bien manger, en bonne compagnie","La carte","R\xE9server une table","\xC0 emporter"],es:["Buena mesa, buena compa\xF1\xEDa","La carta","Reservar mesa","Para llevar"],ar:["\u0645\u0630\u0627\u0642 \u0637\u064A\u0628 \u0648\u0635\u062D\u0628\u0629 \u062C\u0645\u064A\u0644\u0629","\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0637\u0639\u0627\u0645","\u062D\u062C\u0632 \u0637\u0627\u0648\u0644\u0629","\u0637\u0644\u0628\u0627\u062A \u062E\u0627\u0631\u062C\u064A\u0629"]}},shop:{c:"#15803d",d:"#f59e0b",by:["Stevie Rocco","https://www.flickr.com/photos/stevier/14279426759"],t:{en:["Beautiful things for every day","New arrivals","Gifts","Click and collect"],fr:["De belles choses pour tous les jours","Nouveaut\xE9s","Cadeaux","Retrait en magasin"],es:["Cosas bonitas para cada d\xEDa","Novedades","Regalos","Recogida en tienda"],ar:["\u0623\u0634\u064A\u0627\u0621 \u062C\u0645\u064A\u0644\u0629 \u0644\u0643\u0644 \u064A\u0648\u0645","\u0648\u0635\u0644 \u062D\u062F\u064A\u062B\u064B\u0627","\u0647\u062F\u0627\u064A\u0627","\u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u062A\u062C\u0631"]}},gym:{c:"#dc2626",d:"#111827",by:["BCC Leisure Centres","https://www.flickr.com/photos/92902289@N06/8511767685"],t:{en:["Your first session is waiting","Cycling","Strength","Coaching"],fr:["Votre premi\xE8re s\xE9ance vous attend","V\xE9lo","Musculation","Coaching"],es:["Su primera sesi\xF3n le espera","Ciclismo","Fuerza","Entrenador"],ar:["\u062D\u0635\u062A\u0643\u0645 \u0627\u0644\u0623\u0648\u0644\u0649 \u0628\u0627\u0646\u062A\u0638\u0627\u0631\u0643\u0645","\u0627\u0644\u062F\u0631\u0627\u062C\u0627\u062A","\u0627\u0644\u0642\u0648\u0629","\u0627\u0644\u062A\u062F\u0631\u064A\u0628 \u0627\u0644\u0634\u062E\u0635\u064A"]}},coach:{c:"#1e40af",d:"#f5b301",by:["Shearings Holidays","https://www.flickr.com/photos/shearings/16590807494"],t:{en:["Travel together, comfortably","Group trips","School transport","Transfers"],fr:["Voyagez ensemble, confortablement","Voyages en groupe","Transport scolaire","Navettes"],es:["Viajen juntos, con comodidad","Viajes en grupo","Transporte escolar","Traslados"],ar:["\u0633\u0627\u0641\u0631\u0648\u0627 \u0645\u0639\u064B\u0627 \u0628\u0631\u0627\u062D\u0629","\u0631\u062D\u0644\u0627\u062A \u062C\u0645\u0627\u0639\u064A\u0629","\u0646\u0642\u0644 \u0645\u062F\u0631\u0633\u064A","\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u0646\u0642\u0644"]}},law:{c:"#6b3f1d",d:"#c89b3c",by:["Cofrin Library","https://www.flickr.com/photos/cofrin_library/4093454459"],t:{en:["Clear advice, at the right time","Companies","Family","Property"],fr:["Un conseil clair, au bon moment","Entreprises","Famille","Immobilier"],es:["Un consejo claro, a tiempo","Empresas","Familia","Inmobiliario"],ar:["\u0645\u0634\u0648\u0631\u0629 \u0648\u0627\u0636\u062D\u0629 \u0641\u064A \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0646\u0627\u0633\u0628","\u0627\u0644\u0634\u0631\u0643\u0627\u062A","\u0627\u0644\u0623\u0633\u0631\u0629","\u0627\u0644\u0639\u0642\u0627\u0631\u0627\u062A"]}},desk:{c:"#6d28d9",d:"#22d3ee",by:["Matthew Pearce","https://www.flickr.com/photos/48126477@N05/14794148557"],t:{en:["Technology that simply works","Support","Cloud","Security"],fr:["Une technologie qui fonctionne, simplement","Assistance","Cloud","S\xE9curit\xE9"],es:["Tecnolog\xEDa que simplemente funciona","Soporte","Nube","Seguridad"],ar:["\u062A\u0642\u0646\u064A\u0629 \u062A\u0639\u0645\u0644 \u0628\u0628\u0633\u0627\u0637\u0629","\u0627\u0644\u062F\u0639\u0645","\u0627\u0644\u0633\u062D\u0627\u0628\u0629","\u0627\u0644\u0623\u0645\u0646"]}},media:{c:"#be123c",d:"#fb923c",by:["Tor Even Mathisen","https://www.flickr.com/photos/tittentem/5662390422"],t:{en:["Stories worth watching","Filming","Editing","Live broadcast"],fr:["Des histoires qui se regardent","Tournage","Montage","Direct"],es:["Historias que merecen verse","Rodaje","Montaje","Directo"],ar:["\u0642\u0635\u0635 \u062A\u0633\u062A\u062D\u0642 \u0627\u0644\u0645\u0634\u0627\u0647\u062F\u0629","\u0627\u0644\u062A\u0635\u0648\u064A\u0631","\u0627\u0644\u0645\u0648\u0646\u062A\u0627\u062C","\u0627\u0644\u0628\u062B \u0627\u0644\u0645\u0628\u0627\u0634\u0631"]}},creative:{c:"#c026d3",d:"#f59e0b",by:["MIKI Yoshihito","https://www.flickr.com/photos/mujitra/7988446132"],t:{en:["Ideas people remember","Branding","Campaigns","Social media"],fr:["Des id\xE9es dont on se souvient","Identit\xE9 de marque","Campagnes","R\xE9seaux sociaux"],es:["Ideas que se recuerdan","Marca","Campa\xF1as","Redes sociales"],ar:["\u0623\u0641\u0643\u0627\u0631 \u062A\u0628\u0642\u0649 \u0641\u064A \u0627\u0644\u0630\u0627\u0643\u0631\u0629","\u0627\u0644\u0647\u0648\u064A\u0629","\u0627\u0644\u062D\u0645\u0644\u0627\u062A","\u0634\u0628\u0643\u0627\u062A \u0627\u0644\u062A\u0648\u0627\u0635\u0644"]}},office:{c:"#1f5fbf",d:"#10b981",by:["This is Edinburgh","https://www.flickr.com/photos/126452848@N08/15187952365"],t:{en:["A partner who knows your business","Advice","Follow-up","Documents"],fr:["Un partenaire qui conna\xEEt votre m\xE9tier","Conseil","Suivi","Documents"],es:["Un socio que conoce su negocio","Asesor\xEDa","Seguimiento","Documentos"],ar:["\u0634\u0631\u064A\u0643 \u064A\u0639\u0631\u0641 \u0637\u0628\u064A\u0639\u0629 \u0639\u0645\u0644\u0643\u0645","\u0627\u0644\u0627\u0633\u062A\u0634\u0627\u0631\u0627\u062A","\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629","\u0627\u0644\u0648\u062B\u0627\u0626\u0642"]}},town:{c:"#1d4ed8",d:"#ef4444",by:["Thibaut120094","https://www.flickr.com/photos/thibaut120094/15054522444/"],t:{en:["Your services, closer to you","Procedures","Appointments","Local news"],fr:["Vos services, plus pr\xE8s de vous","D\xE9marches","Rendez-vous","Actualit\xE9s"],es:["Sus servicios, m\xE1s cerca","Tr\xE1mites","Citas","Noticias locales"],ar:["\u062E\u062F\u0645\u0627\u062A\u0643\u0645 \u0623\u0642\u0631\u0628 \u0625\u0644\u064A\u0643\u0645","\u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062A","\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F","\u0627\u0644\u0623\u062E\u0628\u0627\u0631 \u0627\u0644\u0645\u062D\u0644\u064A\u0629"]}}};var S_=matchMedia("(prefers-reduced-motion: reduce)").matches,fS=document.documentElement.lang,pS=document.documentElement.dir==="rtl";var _l=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!=null&&(i.textContent=t),n==="button"&&(i.type="button"),i};var gi=(n,e=document)=>e.querySelector(n),xl=document.documentElement.lang,kd=sh[xl]||sh.en,b_=xl==="en"?"":"../",w_=n=>{let e=Bd[n<0?30:n],t=zd[e];return{w:t,T:t.t[xl]||t.t.en,img:b_+"img/sim/"+e+".webp"}},E_=n=>{let e=_l("p","v-cr",kd.ui.x.ph+(xl==="fr"?"\xA0: ":": ")),t=_l("a","",n.by[0]),i=_l("a","","CC BY 2.0");return t.href=n.by[1],i.href="https://creativecommons.org/licenses/by/2.0/",[t,i].forEach(s=>{s.target="_blank",s.rel="noopener"}),e.append(t,", ",i,", "+kd.ui.x.crop+"."),e},T_=n=>{let e=(t,i)=>(gi(`[data-e="${t}"]`,n).hidden=!i,n.elements[t].setAttribute("aria-invalid",i),i);return n.elements.company.addEventListener("input",()=>e("company",!1)),()=>{let t=e("company",!n.elements.company.value.trim()),i=e("sector",!n.elements.sector.value.trim());return t?n.elements.company.focus():i&&n.elements.sector.focus(),!t&&!i}};function Hd(){let n=gi(".try-f");if(!n)return;let e=gi(".try-v"),t=gi("img",e),i=gi("b",e),s=gi(".v-u",e),r=gi(".try-c"),a=T_(n),o=c=>{let h=w_(c);t.src=h.img,i.textContent=h.T[0],e.style.setProperty("--b",h.w.c),r.replaceChildren(E_(h.w))},l=vl(gi(".cb",n),()=>{gi('[data-e="sector"]',n).hidden=!0,n.elements.sector.setAttribute("aria-invalid","false");let c=l.index();c>=0&&o(c)});n.elements.company.addEventListener("input",()=>{s.textContent=n.elements.company.value.trim()||s.dataset.d}),n.addEventListener("submit",c=>{if(c.preventDefault(),!!a()){try{sessionStorage.setItem("334sim",JSON.stringify([n.elements.company.value.trim(),n.elements.sector.value.trim()]))}catch{}location.href="service-"+n.elements.kind.value+".html#simulation"}}),o(24)}var Ys=document.documentElement,Xt=matchMedia("(prefers-reduced-motion: reduce)").matches,kt=(n,e=document)=>e.querySelector(n),ss=(n,e=document)=>[...e.querySelectorAll(n)],Ni=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),is=(n,e,t)=>{let i=Ni((t-n)/(e-n));return i*i*(3-2*i)},oh={};ss("#tx [data-k]").forEach(n=>oh[n.dataset.k]=n.textContent.trim());var A_=n=>oh[n]||n,lh=kt("#prog"),R_=kt("i",lh),C_=kt("b",lh);function ah(){let n=Math.max(1,Ys.scrollHeight-innerHeight),e=Ni(scrollY/n);R_.style.transform="scaleX("+e.toFixed(3)+")",lh.classList.toggle("top",scrollY<innerHeight*.25),C_.textContent=Math.round(e*100)+"%"}var yl=ss(".nv a[data-s]"),rh=yl.map(n=>document.getElementById(n.dataset.s));function ch(){if(!rh[0])return;let n=-1,e=innerHeight*.4;rh.forEach((t,i)=>{t&&t.getBoundingClientRect().top<=e&&(n=i)}),innerHeight+scrollY>=Ys.scrollHeight-4&&(n=rh.length-1),yl.forEach((t,i)=>t.classList.toggle("on",i===n))}addEventListener("scroll",ch,{passive:!0});addEventListener("load",ch);ch();yl.forEach(n=>n.addEventListener("click",()=>{yl.forEach(e=>e.classList.toggle("on",e===n))}));if(!Xt&&"IntersectionObserver"in window){let n=new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting&&(t.target.classList.add("in"),n.unobserve(t.target))}),{threshold:.15});ss(".blk h2, .pr, .c-mail, .c-p").forEach(e=>{e.classList.add("rv"),n.observe(e)})}Ld();Fd();Od();Hd();var Un=document.createElement("dialog");Un.className="pj";Un.setAttribute("data-lenis-prevent","");document.body.appendChild(Un);var Gd=()=>Un.close();function Wd(n){let e=ss(".pj-data")[n];e&&(Un.innerHTML='<button type="button" class="pj-x" aria-label="'+(oh.close||"Close")+'"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg></button>'+e.innerHTML,kt(".pj-x",Un).addEventListener("click",Gd),Un.showModal(),Un.scrollTop=0,Ys.classList.add("modal"))}Un.addEventListener("click",n=>{n.target===Un&&Gd()});Un.addEventListener("close",()=>Ys.classList.remove("modal"));document.addEventListener("click",n=>{let e=n.target.closest("[data-open]");e&&Wd(+e.dataset.open)});(function(){let e=kt(".cyl"),t=kt(".cyl-ring");if(!e||!t)return;let i=ss(".cc",t),s=ss(".cap"),r=i.length,a=360/r,o=kt(".cyl-stage"),l=0,c=400,h=0,m=0,p=-1,d=!1,g=0,_=null,u=!1;function f(){let S=e.clientWidth,D=Ni(S*(innerWidth<800?.62:.34),210,440);t.style.setProperty("--cw",D+"px"),c=Math.round(D/2/Math.tan(Math.PI/r))+(innerWidth<800?14:34),i.forEach((A,I)=>A.style.transform="rotateY("+I*a+"deg) translateZ("+c+"px)")}function M(S){S!==p&&(p=S,s.forEach((D,A)=>D.classList.toggle("on",A===S)))}function T(){if(!d||document.hidden){E=!1;return}!Xt&&!_&&!u&&performance.now()-g>3500&&(m-=.11),h+=(m-h)*(Xt?1:.09),t.style.transform="translateZ("+-c+"px) rotateY("+h+"deg)",Xt||(l+=(Ni((m-h)*.16,-7,7)-l)*.12,o.style.transform="rotateX(-5deg) rotateZ("+l.toFixed(2)+"deg)"),M((Math.round(-h/a)%r+r)%r),requestAnimationFrame(T)}let E=!1,R=()=>{!E&&d&&!document.hidden&&(E=!0,requestAnimationFrame(T))},b=S=>{g=performance.now(),m=Math.round(m/a)*a+S*-a,R()};kt(".cyl-prev").addEventListener("click",()=>b(-1)),kt(".cyl-next").addEventListener("click",()=>b(1)),e.addEventListener("pointerdown",S=>{let D=S.target.closest(".cc");_={x:S.clientX,t:m,hit:D},e.classList.add("drag"),e.setPointerCapture(S.pointerId)}),e.addEventListener("pointermove",S=>{_&&(m=_.t+(S.clientX-_.x)*.3,g=performance.now())});let v=S=>{_&&(S&&S.type==="pointerup"&&_.hit&&Math.abs(S.clientX-_.x)<7&&Wd(+_.hit.dataset.i),_=null,e.classList.remove("drag"),m=Math.round(m/a)*a,g=performance.now())};e.addEventListener("pointerup",v),e.addEventListener("pointercancel",v),e.addEventListener("mouseenter",()=>u=!0),e.addEventListener("mouseleave",()=>u=!1),e.setAttribute("tabindex","0"),e.addEventListener("keydown",S=>{S.key==="ArrowLeft"&&b(-1),S.key==="ArrowRight"&&b(1)}),f(),addEventListener("resize",f),M(0),t.style.transform="translateZ("+-c+"px)",new IntersectionObserver(S=>{d=S[0].isIntersecting,R()},{threshold:.05}).observe(e),document.addEventListener("visibilitychange",R),window.__cyl={go:b,get act(){return p}}})();var vn;try{let n=document.createElement("canvas");if(!(n.getContext("webgl2")||n.getContext("webgl")))throw 0;vn=new Os({canvas:kt("#gl"),antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{vn=null}var Ml=ss(".sv-item"),bn=-1,Sl=kt(".sv-prev"),bl=kt(".sv-next");function Vd(n){n!==bn&&(bn=n,Ml.forEach((e,t)=>{e.classList.toggle("on",t===n),e.classList.toggle("nx",Math.abs(t-n)===1),e.classList.toggle("fx",Math.abs(t-n)===2),e.style.setProperty("--o",Math.max(-2,Math.min(2,t-n))),e.style.setProperty("--ao",Math.min(2,Math.abs(t-n)))}),Sl&&(Sl.disabled=n<=0),bl&&(bl.disabled=n>=Ml.length-1))}vn?P_():(Ys.classList.add("st"),Ml.forEach(n=>n.classList.add("on")),addEventListener("scroll",ah,{passive:!0}),ah());function P_(){let n=()=>innerWidth<800,e=Ys.dir==="rtl"?-1:1;vn.setPixelRatio(Math.min(devicePixelRatio||1,1.6)),vn.toneMapping=Or,vn.toneMappingExposure=1.05,vn.setClearColor(15328480,1);let t=new li,i=new Vt(45,1,.1,100);i.position.set(0,0,9);let s=new Li(vn);t.environment=s.fromScene(new Hs,.04).texture,t.environmentIntensity=.75;let r=new Ri(16777215,2.4);r.position.set(3,4,6),t.add(r);let a=new ui(16537148,90,30,2);a.position.set(-4,-1.5,4),t.add(a);let o=n()?4500:11e3,l=new Wt,c=new Float32Array(o*3),h=new Float32Array(o*3),m=new Float32Array(o*3),p=new Float32Array(o*4),d=Math.PI*(3-Math.sqrt(5));for(let Me=0;Me<o;Me++){let ht=1-Me/(o-1)*2,ze=Math.sqrt(1-ht*ht),He=d*Me;c.set([Math.cos(He)*ze*2.5,ht*2.5,Math.sin(He)*ze*2.5],Me*3);let et=Me/o*Math.PI*2*7%(Math.PI*2),Mt=4+(Math.random()-.5)*.7;h.set([Math.cos(et)*Mt,(Math.random()-.5)*.45,Math.sin(et)*Mt],Me*3),m.set([(Math.random()-.5)*16,0,(Math.random()-.5)*9],Me*3),p.set([Math.random(),Math.random()-.5,Math.random()-.5,Math.random()<.1?1:0],Me*4)}l.setAttribute("position",new en(c,3)),l.setAttribute("aR",new en(h,3)),l.setAttribute("aW",new en(m,3)),l.setAttribute("aX",new en(p,4));let g={uA:{value:0},uB:{value:0},uT:{value:0},uM:{value:0},uMouse:{value:new me(99,99)},uPx:{value:vn.getPixelRatio()},uSv:{value:0},uMob:{value:0},uMa:{value:0}},_=new tn({uniforms:g,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec3 aR; attribute vec3 aW; attribute vec4 aX;
      uniform float uA,uT,uM,uPx,uSv,uMob,uMa,uB; uniform vec2 uMouse;
      varying float vF; varying float vC;
      void main(){
        float br = 1.0 + 0.045*sin(uT*1.1 + aX.x*6.28);
        vec3 s = position*br;
        vec3 w = aW; w.y = sin(w.x*0.55+uT*0.9)*0.55 + cos(w.z*0.7+uT*0.7)*0.45 - 1.2;
        vec3 r = aR; float ca=cos(1.05), sa=sin(1.05); r = vec3(r.x, r.y*ca - r.z*sa, r.y*sa + r.z*ca);
        vec3 p = mix(s, r, clamp(uM,0.,1.));
        p = mix(p, w, clamp(uM-1.,0.,1.));
        p = mix(p, s, clamp(uM-2.,0.,1.));
        float b = max(1.0 - abs(2.0*fract(uM)-1.0), uB);
        p += normalize(vec3(aX.yz, aX.y*aX.z)+0.001) * b * (1.5 + 2.5*aX.x);
        vec4 wp = modelMatrix * vec4(p,1.0);
        float d = distance(wp.xy, uMouse);
        float f = (1.0 - smoothstep(0.0, 1.8, d)) * uMa;
        wp.z += f*1.4;
        vec4 cp = projectionMatrix * viewMatrix * wp;
        float nx = cp.x/cp.w, ny = cp.y/cp.w;
        float side = mix(smoothstep(-0.55, 0.05, nx), smoothstep(-0.3, 0.2, ny), uMob);
        vF = uA * (1.0 - 0.7*uSv*(1.0-side)) * (1.0 - 0.45*smoothstep(1.0,1.6,uM)*(1.0-smoothstep(2.4,3.0,uM)));
        vC = max(aX.w, f);
        gl_PointSize = (1.6 + 1.6*aX.x + f*5.0) * uPx * (9.0 / cp.w) ;
        gl_Position = cp;
      }`,fragmentShader:`
      varying float vF; varying float vC;
      void main(){
        vec2 c = gl_PointCoord-0.5; float d = length(c); if(d>0.5) discard;
        float a = smoothstep(0.5,0.0,d);
        vec3 col = mix(vec3(0.17,0.29,0.39), vec3(0.988,0.337,0.235), vC);
        gl_FragColor = vec4(col, a*0.8*vF);
      }`}),u=new bi(l,_);u.frustumCulled=!1,t.add(u);let f=new Qt;function M(Me){let ze=[[0,0],[1,1.2],[1.4,1.2],[.4,0],[1.4,-1.2],[1,-1.2]],He=new Pn;ze.forEach(([mt,ti],rs)=>{let Ui=Me?-mt:mt;rs?He.lineTo(Ui,ti):He.moveTo(Ui,ti)}),He.closePath();let et=new wi(He,{depth:.38,bevelEnabled:!0,bevelThickness:.07,bevelSize:.07,bevelSegments:4,curveSegments:4});et.computeBoundingBox();let Mt=new F;return et.boundingBox.getCenter(Mt),et.translate(-Mt.x,-Mt.y,-Mt.z),et}let T=new st(M(!1),new qt({color:15328480,metalness:1,roughness:.16})),E=new st(M(!0),new qt({color:16537148,metalness:.7,roughness:.25}));T.position.x=-1.75,E.position.x=1.75,f.add(T,E),t.add(f);let R=document.createElement("canvas");R.width=512,R.height=256;let b=R.getContext("2d"),v=new Wi(R);v.colorSpace=jt;let S=()=>{b.clearRect(0,0,512,256),b.fillStyle="#e9e4e0",b.textAlign="center",b.textBaseline="middle",b.font='800 190px "Mona Sans", system-ui, sans-serif',b.fillText("334",256,138),v.needsUpdate=!0};S(),document.fonts&&document.fonts.load('800 190px "Mona Sans"').then(S);let D=new st(new qi(3.2,1.6),new Yn({map:v,transparent:!0,toneMapped:!1,depthWrite:!1}));D.position.z=.1,f.add(D);let A=Pd(A_),I=new Wi(A.dc),O=new Wi(A.mc);[I,O].forEach(Me=>{Me.colorSpace=jt,Me.anisotropy=4});let L=(Me,ht,ze)=>{let He=new Pn,et=-Me/2,Mt=-ht/2;return He.moveTo(et+ze,Mt),He.lineTo(et+Me-ze,Mt),He.absarc(et+Me-ze,Mt+ze,ze,-Math.PI/2,0),He.lineTo(et+Me,Mt+ht-ze),He.absarc(et+Me-ze,Mt+ht-ze,ze,0,Math.PI/2),He.lineTo(et+ze,Mt+ht),He.absarc(et+ze,Mt+ht-ze,ze,Math.PI/2,Math.PI),He.lineTo(et,Mt+ze),He.absarc(et+ze,Mt+ze,ze,Math.PI,Math.PI*1.5),He},B=(Me,ht,ze,He,et=.015)=>{let Mt=new wi(L(Me-et*2,ht-et*2,He),{depth:Math.max(.001,ze-et*2),bevelEnabled:!0,bevelThickness:et,bevelSize:et,bevelSegments:3,curveSegments:14});return Mt.translate(0,0,et),Mt},k=(Me,ht,ze)=>{let He=new Cr(L(Me,ht,ze),14),et=He.attributes.position,Mt=He.attributes.uv;for(let mt=0;mt<et.count;mt++)Mt.setXY(mt,et.getX(mt)/Me+.5,et.getY(mt)/ht+.5);return He},q=Me=>(Me.rotateX(-Math.PI/2),Me),z=new Qt;t.add(z);let Y=new Qt;z.add(Y);let V=new qt({color:12896459,metalness:1,roughness:.3}),J=new qt({color:395274,metalness:.2,roughness:.18}),he=new qt({color:1316892,metalness:.1,roughness:.55});Y.add(new st(q(B(3.4,2.36,.11,.13)),V));let Se=new st(q(k(3,1.2,.05)),new qt({color:329223,roughness:.7}));Se.position.set(0,.112,-.36),Y.add(Se);let Ne=[[14,.095],[14,.18],[14,.18],[13,.18],[12,.18]],Z=[],ve=-.36-.6+.035;Ne.forEach(([Me,ht])=>{let ze=(2.93-.032*(Me-1))/Me;for(let He=0;He<Me;He++)Z.push([-1.465+ze/2+He*(ze+.032),ve+ht/2,ze,ht-.03]);ve+=ht});{let Me=-1.465;[[.2,4],[1.05,1],[.2,5]].forEach(([ht,ze])=>{for(let He=0;He<ze;He++)Z.push([Me+ht/2,ve+.09,ht,.15]),Me+=ht+.0088})}let Re=new Gi(new jr(1,.022,1,2,.01),he,Z.length),ne=new Gt;Z.forEach(([Me,ht,ze,He],et)=>{ne.position.set(Me,.12,ht),ne.scale.set(ze,1,He),ne.updateMatrix(),Re.setMatrixAt(et,ne.matrix)}),Y.add(Re);let te=new st(q(k(1.42,.84,.05)),new qt({color:11120306,metalness:.95,roughness:.42}));te.position.set(0,.1125,.71),Y.add(te);let de=new Qt;de.position.set(0,.12,-1.14),Y.add(de);let Je=new st(B(3.4,2.28,.05,.13,.012),V);Je.position.set(0,1.14,-.045),de.add(Je);let Ce=new st(k(3.35,2.23,.11),J);Ce.position.set(0,1.14,.0065),de.add(Ce);let ke=new st(k(3.25,2.04,.06),new Yn({map:I,toneMapped:!1}));ke.position.set(0,1.165,.009),de.add(ke);let Ke=new st(k(.36,.085,.03),new Yn({color:395274}));Ke.position.set(0,2.155,.0115),de.add(Ke);let $=new Qt;z.add($);let le=new qt({color:10132896,metalness:1,roughness:.26}),ae=new st(B(.95,1.96,.11,.155,.018),le);ae.position.z=-.055,$.add(ae);let Te=new st(k(.925,1.935,.158),J);Te.position.z=.0565,$.add(Te);let fe=new st(k(.875,1.885,.135),new Yn({map:O,toneMapped:!1}));fe.position.z=.059,$.add(fe);let Be=new st(k(.26,.075,.037),new Yn({color:197637}));Be.position.set(0,.87,.0615),$.add(Be),[[.478,.36,.26],[-.478,.42,.15],[-.478,.23,.15],[-.478,.62,.08]].forEach(([Me,ht,ze])=>{let He=new st(new jr(.02,ze,.045,2,.008),le);He.position.set(Me,ht,0),$.add(He)});let Ae=new st(k(.925,1.935,.158),new qt({color:2243149,metalness:.4,roughness:.35}));Ae.rotation.y=Math.PI,Ae.position.z=-.0565,$.add(Ae);let Ve=new st(B(.44,.44,.04,.11,.012),Ae.material);Ve.rotation.y=Math.PI,Ve.position.set(.2,.7,-.055),$.add(Ve),[[.1,.1],[.1,-.1],[-.1,0]].forEach(([Me,ht])=>{let ze=new st(new yr(.08,.08,.03,28),J);ze.rotation.x=Math.PI/2,ze.position.set(.2+Me,.7+ht,-.105),$.add(ze)});let We=new me,qe=new me,P=1,ft=1,je=1,ct=1;function pe(){P=innerWidth,ft=innerHeight,vn.setSize(P,ft,!1),i.aspect=P/ft,i.updateProjectionMatrix(),ct=Math.tan(i.fov*Math.PI/360)*9,je=ct*i.aspect,g.uMob.value=1,g.uPx.value=vn.getPixelRatio(),Pe=!0}addEventListener("resize",pe),addEventListener("pointermove",Me=>{We.set(Me.clientX/P*2-1,-(Me.clientY/ft)*2+1)},{passive:!0});let bt=kt(".sv-stick"),se=kt("#hero"),xe=kt("#svc"),w=kt("#work"),x=kt("#contact"),U=Me=>Me.getBoundingClientRect().top+scrollY,W=0,j=0,oe=0;function ge(){W=U(xe),j=U(w),oe=U(x)}addEventListener("load",()=>{ge(),Pe=!0}),new ResizeObserver(()=>{ge(),Pe=!0}).observe(document.body);let Q=null;Xt||(Q=new Ed({lerp:.09,smoothWheel:!0}),Q.on("scroll",()=>{Pe=!0})),addEventListener("scroll",()=>{Pe=!0},{passive:!0});let ee=0,ce=0,Pe=!0,C=0,K=0,ie=performance.now(),ue=!0,_e=0,Ee=!1;document.addEventListener("visibilitychange",()=>{Ee=document.hidden,Ee||(ie=performance.now(),Qe())}),pe(),ge();function Xe(Me){let ht=Math.min(.05,(Me-ie)/1e3);ie=Me;let ze=scrollY,He=ft,et=n();Xt||(_e+=ht);let Mt=ze+He*.35,mt=is(W-He*.9,W,Mt)+is(j-He*.9,j,Mt)+is(oe-He*1,oe-He*.1,Mt);g.uM.value=Xt?Math.round(mt):mt,g.uT.value=_e;let ti=is(W-He*.9,W-He*.3,ze)*(1-is(W+He*.1,W+He*.7,ze));g.uA.value=ti*.75,u.visible=ti>.01;let rs=Math.abs(ze-W)<He*.65;g.uSv.value+=((rs?1:0)-g.uSv.value)*.12,bn<0&&(Vd(0),C=Xt?12:0);let Ui=Math.max(0,bn);Xt||(C+=ht),ce*=Math.exp(-ht*2.6),g.uB.value=ce*.55,a.intensity=90+ce*520,i.position.z=9-ce*.5,qe.lerp(We,Xt?1:.08);let as=qe.x*je,ia=qe.y*ct;g.uMouse.value.set(as,ia),g.uMa.value=matchMedia("(pointer:fine)").matches?1:0;let wl=1-mt*0,os=et?0:[2.7,2.2,0,2.7][0]+(mt<=1?(2.2-2.7)*mt:mt<=2?(0-2.2)*0+(-2.2*(mt-1)+2.2-2.7*0-.5):0);u.position.set(e*(et?0:mt<1?2.7-.5*mt:mt<2?2.2-2.2*(mt-1):0+2.7*(mt-2)),et?1.5-1.5*Ni(mt-1)+0:0,0),u.scale.setScalar(et?.5+.5*Ni(mt-1):1),u.rotation.y=_e*.08+ze*3e-4,u.rotation.x=.15;let Zs=Ni(0);f.visible=Zs>.01,f.scale.setScalar((et?.36:.56)*(.3+.7*Zs)),f.position.set(et?0:e*Math.max(4.05,je-2.05),et?1.5:0,.3),f.rotation.y=Math.sin(_e*.6)*.5+Math.min(ze*2e-5,.15)+qe.x*.5,f.rotation.x=qe.y*-.4+Math.sin(_e*.6)*.1,z.visible=ze>W-He&&ze<W+He;let $s=et?Dt.getBoundingClientRect().bottom+4:xe.getBoundingClientRect().top+76,El=nt.getBoundingClientRect().top,sa=Math.max(110,El-$s-10),Tl=2*ct/ft,ls=Math.max(.28,Math.min(sa*Tl/3.05,2*je*.9/4.6,1.1)),y=$s+sa/2,N=(1-2*y/ft)*ct;z.position.set(e*(et?-.05:.45)*ls,N-1.15*ls,0),z.scale.setScalar(ls);let X=is(W-He*.7,W-He*.2,ze);de.rotation.x=1.55-(1.55+.2)*(Xt?1:X),Y.rotation.y=e*-.38+qe.x*.18+(Xt?0:Math.sin(_e*.5)*.04),Y.rotation.x=.2+qe.y*-.05-ce*.12,Y.scale.setScalar(1+ce*.05),de.rotation.x-=ce*.1,Y.position.set(et?-.15:-.3,0,0);let H=is(W-He*.7,W-He*.1,ze);$.position.set(e*(et?1.5:1.8),(et?.1:-.05)+(Xt?0:Math.sin(_e*1.1)*.06)+.1,.9),$.rotation.y=-.2+qe.x*.2+(Xt?0:(1-H)*6.28+ce*ce*6.28),$.rotation.x=.05+qe.y*-.05,$.scale.setScalar(et?.85:1),z.visible&&(Me-K>33||Pe)&&(A.draw(Math.max(0,Ui),C),I.needsUpdate=!0,O.needsUpdate=!0,K=Me),ah(),(ze>2||ee<4)&&(ee++,vn.render(t,i))}let re=Me=>1-Math.pow(1-Me,3);function Qe(Me=performance.now()){Ee||(Q&&Q.raf(Me),(!Xt||Pe)&&(Xe(Me),Pe=!1),requestAnimationFrame(Xt?()=>{Pe?Qe():setTimeout(Qe,120)}:Qe))}let De=(Me,ht)=>{Me=Ni(Me,0,Ml.length-1),Me!==bn&&(bn>=0&&!Xt&&(ce=1),Vd(Me),C=Xt?12:0,Pe=!0)};Sl&&Sl.addEventListener("click",()=>De(bn-1,!0)),bl&&bl.addEventListener("click",()=>De(bn+1,!0));let ye=null,nt=kt(".sv-band"),Dt=kt(".sv-h");nt.addEventListener("pointerdown",Me=>{ye=Me.clientX}),nt.addEventListener("pointerup",Me=>{ye!==null&&Math.abs(Me.clientX-ye)>50&&De(bn+(Me.clientX<ye?1:-1)*e,!0),ye=null}),addEventListener("keydown",Me=>{g.uSv.value<.5||document.querySelector("dialog[open]")||/input|textarea|select/i.test(Me.target.tagName)||(Me.key==="ArrowRight"&&De(bn+e,!0),Me.key==="ArrowLeft"&&De(bn-e,!0))}),addEventListener("pagehide",()=>{ue=!1}),Qe(),window.__imm={scene:t,renderer:vn,get cur(){return bn}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
