(()=>{var of=0,Bc=1,af=2;var Hr=1,lf=2,Ys=3,Wi=0,vn=1,Un=2,ui=0,Zs=1,zc=2,Vc=3,Gc=4,cf=5;var us=100,hf=101,uf=102,ff=103,df=104,pf=200,mf=201,gf=202,xf=203,Hc=204,Wc=205,_f=206,yf=207,vf=208,bf=209,Mf=210,Sf=211,wf=212,Af=213,Tf=214,Zo=0,Jo=1,jo=2,Hs=3,Ko=4,Qo=5,ta=6,ea=7,Xc=0,Ef=1,Cf=2,Zn=0,qc=1,$c=2,Yc=3,Zc=4,Jc=5,jc=6,Kc=7;var Qc=300,Xi=301,fs=302,Ra=303,Pa=304,Wr=306,na=1e3,oi=1001,ia=1002,nn=1003,Rf=1004;var Xr=1005;var Ze=1006,Ia=1007;var qi=1008;var Pn=1009,th=1010,eh=1011,Js=1012,La=1013,Jn=1014,jn=1015,Kn=1016,Da=1017,Na=1018,js=1020,nh=35902,ih=35899,sh=1021,rh=1022,kn=1023,ai=1026,$i=1027,oh=1028,Ua=1029,Yi=1030,ka=1031;var Fa=1033,qr=33776,$r=33777,Yr=33778,Zr=33779,Oa=35840,Ba=35841,za=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37488,qa=37489,Jr=37490,$a=37491,Ya=37808,Za=37809,Ja=37810,ja=37811,Ka=37812,Qa=37813,tl=37814,el=37815,nl=37816,il=37817,sl=37818,rl=37819,ol=37820,al=37821,ll=36492,cl=36494,hl=36495,ul=36283,fl=36284,jr=36285,dl=36286;var wr=2300,sa=2301,$o=2302,Dc=2303,Nc=2400,Uc=2401,kc=2402;var Pf=3200;var ah=0,If=1,Ei="",Ge="srgb",Ar="srgb-linear",Tr="linear",Ae="srgb";var Yo=7680;var Lf=519,Df=512,Nf=513,Uf=514,pl=515,kf=516,Ff=517,ml=518,Of=519,lh=35044;var ch="300 es",$n=2e3,Er=2001;function Bm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=Cr("canvas");return n.style.display="block",n}var Ou={},Ws=null;function Rr(...n){let t="THREE."+n.shift();Ws?Ws("log",t,...n):console.log(t,...n)}function zf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $t(...n){n=zf(n);let t="THREE."+n.shift();if(Ws)Ws("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=zf(n);let t="THREE."+n.shift();if(Ws)Ws("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function hs(...n){let t=n.join(" ");t in Ou||(Ou[t]=!0,$t(...n))}function Vf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Gf={[Zo]:Jo,[jo]:ta,[Ko]:ea,[Hs]:Qo,[Jo]:Zo,[ta]:jo,[ea]:Ko,[Qo]:Hs},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hc=Math.PI/180,ra=180/Math.PI;function Fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Vm(n,t){return(n%t+t)%t}function uc(n,t,e){return(1-e)*n+e*t}function ri(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ie(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ph=class ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var re=ph,ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],h=i[s+1],f=i[s+2],u=i[s+3],d=r[o+0],x=r[o+1],_=r[o+2],M=r[o+3];if(u!==M||c!==d||h!==x||f!==_){let p=c*d+h*x+f*_+u*M;p<0&&(d=-d,x=-x,_=-_,M=-M,p=-p);let g=1-a;if(p<.9995){let P=Math.acos(p),D=Math.sin(P);g=Math.sin(g*P)/D,a=Math.sin(a*P)/D,c=c*g+d*a,h=h*g+x*a,f=f*g+_*a,u=u*g+M*a}else{c=c*g+d*a,h=h*g+x*a,f=f*g+_*a,u=u*g+M*a;let P=1/Math.sqrt(c*c+h*h+f*f+u*u);c*=P,h*=P,f*=P,u*=P}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o],d=r[o+1],x=r[o+2],_=r[o+3];return t[e]=a*_+f*u+c*x-h*d,t[e+1]=c*_+f*d+h*u-a*x,t[e+2]=h*_+f*x+a*d-c*u,t[e+3]=f*_-a*u-c*d-h*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(i/2),f=a(s/2),u=a(r/2),d=c(i/2),x=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*f*u+h*x*_,this._y=h*x*u-d*f*_,this._z=h*f*_+d*x*u,this._w=h*f*u-d*x*_;break;case"YXZ":this._x=d*f*u+h*x*_,this._y=h*x*u-d*f*_,this._z=h*f*_-d*x*u,this._w=h*f*u+d*x*_;break;case"ZXY":this._x=d*f*u-h*x*_,this._y=h*x*u+d*f*_,this._z=h*f*_+d*x*u,this._w=h*f*u-d*x*_;break;case"ZYX":this._x=d*f*u-h*x*_,this._y=h*x*u+d*f*_,this._z=h*f*_-d*x*u,this._w=h*f*u+d*x*_;break;case"YZX":this._x=d*f*u+h*x*_,this._y=h*x*u+d*f*_,this._z=h*f*_-d*x*u,this._w=h*f*u-d*x*_;break;case"XZY":this._x=d*f*u-h*x*_,this._y=h*x*u-d*f*_,this._z=h*f*_+d*x*u,this._w=h*f*u+d*x*_;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],f=e[6],u=e[10],d=i+a+u;if(d>0){let x=.5/Math.sqrt(d+1);this._w=.25/x,this._x=(f-c)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(i>a&&i>u){let x=2*Math.sqrt(1+i-a-u);this._w=(f-c)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(a>u){let x=2*Math.sqrt(1+a-i-u);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(c+f)/x}else{let x=2*Math.sqrt(1+u-i-a);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(c+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,f=e._w;return this._x=i*f+o*a+s*h-r*c,this._y=s*f+o*c+r*a-i*h,this._z=r*f+o*h+i*c-s*a,this._w=o*f-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let h=Math.acos(a),f=Math.sin(h);c=Math.sin(c*h)/f,e=Math.sin(e*h)/f,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*i),f=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*h+o*u-a*f,this.y=i+c*f+a*h-r*u,this.z=s+c*u+r*f-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var et=mh,fc=new et,Bu=new ci,gh=class gh{constructor(t,e,i,s,r,o,a,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h)}set(t,e,i,s,r,o,a,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=c,f[6]=i,f[7]=o,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],f=i[4],u=i[7],d=i[2],x=i[5],_=i[8],M=s[0],p=s[3],g=s[6],P=s[1],D=s[4],w=s[7],R=s[2],I=s[5],k=s[8];return r[0]=o*M+a*P+c*R,r[3]=o*p+a*D+c*I,r[6]=o*g+a*w+c*k,r[1]=h*M+f*P+u*R,r[4]=h*p+f*D+u*I,r[7]=h*g+f*w+u*k,r[2]=d*M+x*P+_*R,r[5]=d*p+x*D+_*I,r[8]=d*g+x*w+_*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8];return e*o*f-e*a*h-i*r*f+i*a*c+s*r*h-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],u=f*o-a*h,d=a*c-f*r,x=h*r-o*c,_=e*u+i*d+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=u*M,t[1]=(s*h-f*i)*M,t[2]=(a*i-s*o)*M,t[3]=d*M,t[4]=(f*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=x*M,t[7]=(i*c-h*e)*M,t[8]=(o*e-i*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var Jt=gh,dc=new Jt,zu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gm(){let n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:t,whitePoint:i,transfer:Tr,toXYZ:zu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:Ae,toXYZ:zu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var ue=Gm();function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var As,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{As===void 0&&(As=Cr("canvas")),As.width=t.width,As.height=t.height;let s=As.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=As}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Wm=0,mc=new et,_n=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=oi,s=oi,r=Ze,o=qi,a=kn,c=Pn,h=n.DEFAULT_ANISOTROPY,f=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Fi(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case na:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case na:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Qc;_n.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],f=c[4],u=c[8],d=c[1],x=c[5],_=c[9],M=c[2],p=c[6],g=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+M)<.1&&Math.abs(_+p)<.1&&Math.abs(h+x+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(h+1)/2,w=(x+1)/2,R=(g+1)/2,I=(f+d)/4,k=(u+M)/4,S=(_+p)/4;return D>w&&D>R?D<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(D),s=I/i,r=k/i):w>R?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=I/s,r=S/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=k/r,s=S/r),this.set(i,s,r,e),this}let P=Math.sqrt((p-_)*(p-_)+(u-M)*(u-M)+(d-f)*(d-f));return Math.abs(P)<.001&&(P=1),this.x=(p-_)/P,this.y=(u-M)/P,this.z=(d-f)/P,this.w=Math.acos((h+x+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var He=xh,aa=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:i.depth},r=new _n(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends aa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pr=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends _n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ca=class Ca{constructor(t,e,i,s,r,o,a,c,h,f,u,d,x,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,h,f,u,d,x,_,M,p)}set(t,e,i,s,r,o,a,c,h,f,u,d,x,_,M,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=h,g[6]=f,g[10]=u,g[14]=d,g[3]=x,g[7]=_,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ca().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),o=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*f,x=o*u,_=a*f,M=a*u;e[0]=c*f,e[4]=-c*u,e[8]=h,e[1]=x+_*h,e[5]=d-M*h,e[9]=-a*c,e[2]=M-d*h,e[6]=_+x*h,e[10]=o*c}else if(t.order==="YXZ"){let d=c*f,x=c*u,_=h*f,M=h*u;e[0]=d+M*a,e[4]=_*a-x,e[8]=o*h,e[1]=o*u,e[5]=o*f,e[9]=-a,e[2]=x*a-_,e[6]=M+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*f,x=c*u,_=h*f,M=h*u;e[0]=d-M*a,e[4]=-o*u,e[8]=_+x*a,e[1]=x+_*a,e[5]=o*f,e[9]=M-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*f,x=o*u,_=a*f,M=a*u;e[0]=c*f,e[4]=_*h-x,e[8]=d*h+M,e[1]=c*u,e[5]=M*h+d,e[9]=x*h-_,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,x=o*h,_=a*c,M=a*h;e[0]=c*f,e[4]=M-d*u,e[8]=_*u+x,e[1]=u,e[5]=o*f,e[9]=-a*f,e[2]=-h*f,e[6]=x*u+_,e[10]=d-M*u}else if(t.order==="XZY"){let d=o*c,x=o*h,_=a*c,M=a*h;e[0]=c*f,e[4]=-u,e[8]=h*f,e[1]=d*u+M,e[5]=o*f,e[9]=x*u-_,e[2]=_*u-x,e[6]=a*f,e[10]=M*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xm,t,qm)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Li.crossVectors(i,An),Li.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Li.crossVectors(i,An)),Li.normalize(),Ao.crossVectors(An,Li),s[0]=Li.x,s[4]=Ao.x,s[8]=An.x,s[1]=Li.y,s[5]=Ao.y,s[9]=An.y,s[2]=Li.z,s[6]=Ao.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],f=i[1],u=i[5],d=i[9],x=i[13],_=i[2],M=i[6],p=i[10],g=i[14],P=i[3],D=i[7],w=i[11],R=i[15],I=s[0],k=s[4],S=s[8],C=s[12],L=s[1],F=s[5],q=s[9],W=s[13],G=s[2],H=s[6],lt=s[10],j=s[14],_t=s[3],at=s[7],nt=s[11],gt=s[15];return r[0]=o*I+a*L+c*G+h*_t,r[4]=o*k+a*F+c*H+h*at,r[8]=o*S+a*q+c*lt+h*nt,r[12]=o*C+a*W+c*j+h*gt,r[1]=f*I+u*L+d*G+x*_t,r[5]=f*k+u*F+d*H+x*at,r[9]=f*S+u*q+d*lt+x*nt,r[13]=f*C+u*W+d*j+x*gt,r[2]=_*I+M*L+p*G+g*_t,r[6]=_*k+M*F+p*H+g*at,r[10]=_*S+M*q+p*lt+g*nt,r[14]=_*C+M*W+p*j+g*gt,r[3]=P*I+D*L+w*G+R*_t,r[7]=P*k+D*F+w*H+R*at,r[11]=P*S+D*q+w*lt+R*nt,r[15]=P*C+D*W+w*j+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],f=t[2],u=t[6],d=t[10],x=t[14],_=t[3],M=t[7],p=t[11],g=t[15],P=c*x-h*d,D=a*x-h*u,w=a*d-c*u,R=o*x-h*f,I=o*d-c*f,k=o*u-a*f;return e*(M*P-p*D+g*w)-i*(_*P-p*R+g*I)+s*(_*D-M*R+g*k)-r*(_*w-M*I+p*k)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],h=t[6],f=t[10];return e*(o*f-a*h)-i*(r*f-a*c)+s*(r*h-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],f=t[8],u=t[9],d=t[10],x=t[11],_=t[12],M=t[13],p=t[14],g=t[15],P=e*a-i*o,D=e*c-s*o,w=e*h-r*o,R=i*c-s*a,I=i*h-r*a,k=s*h-r*c,S=f*M-u*_,C=f*p-d*_,L=f*g-x*_,F=u*p-d*M,q=u*g-x*M,W=d*g-x*p,G=P*W-D*q+w*F+R*L-I*C+k*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(a*W-c*q+h*F)*H,t[1]=(s*q-i*W-r*F)*H,t[2]=(M*k-p*I+g*R)*H,t[3]=(d*I-u*k-x*R)*H,t[4]=(c*L-o*W-h*C)*H,t[5]=(e*W-s*L+r*C)*H,t[6]=(p*w-_*k-g*D)*H,t[7]=(f*k-d*w+x*D)*H,t[8]=(o*q-a*L+h*S)*H,t[9]=(i*L-e*q-r*S)*H,t[10]=(_*I-M*w+g*P)*H,t[11]=(u*w-f*I-x*P)*H,t[12]=(a*C-o*F-c*S)*H,t[13]=(e*F-i*C+s*S)*H,t[14]=(M*D-_*R-p*P)*H,t[15]=(f*R-u*D+d*P)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,h=r*o,f=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,f*a+i,f*c-s*o,0,h*c-s*a,f*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,f=o+o,u=a+a,d=r*h,x=r*f,_=r*u,M=o*f,p=o*u,g=a*u,P=c*h,D=c*f,w=c*u,R=i.x,I=i.y,k=i.z;return s[0]=(1-(M+g))*R,s[1]=(x+w)*R,s[2]=(_-D)*R,s[3]=0,s[4]=(x-w)*I,s[5]=(1-(d+g))*I,s[6]=(p+P)*I,s[7]=0,s[8]=(_+D)*k,s[9]=(p-P)*k,s[10]=(1-(d+M))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ts.set(s[0],s[1],s[2]).length(),a=Ts.set(s[4],s[5],s[6]).length(),c=Ts.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);let h=1/o,f=1/a,u=1/c;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=f,Hn.elements[5]*=f,Hn.elements[6]*=f,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=$n,c=!1){let h=this.elements,f=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),x=(i+s)/(i-s),_,M;if(c)_=r/(o-r),M=o*r/(o-r);else if(a===$n)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Er)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n,c=!1){let h=this.elements,f=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),x=-(i+s)/(i-s),_,M;if(c)_=1/(o-r),M=o/(o-r);else if(a===$n)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===Er)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=f,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ca.prototype.isMatrix4=!0;var Xe=Ca,Ts=new et,Hn=new Xe,Xm=new et(0,0,0),qm=new et(1,1,1),Li=new et,Ao=new et,An=new et,Gu=new Xe,Hu=new ci,Oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],f=s[9],u=s[2],d=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,x),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(de(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,x));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$m=0,Wu=new et,Es=new ci,vi=new Xe,To=new et,xr=new et,Ym=new et,Zm=new ci,Xu=new et(1,0,0),qu=new et(0,1,0),$u=new et(0,0,1),Yu={type:"added"},Jm={type:"removed"},Cs={type:"childadded",child:null},gc={type:"childremoved",child:null},En=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new et,e=new Oi,i=new ci,s=new et(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Jt}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(Xu,t)}rotateY(t){return this.rotateOnAxis(qu,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return Wu.copy(t).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xu,t)}translateY(t){return this.translateOnAxis(qu,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?To.copy(t):To.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(xr,To,this.up):vi.lookAt(To,xr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(vi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jm),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),h=o(t.textures),f=o(t.images),u=o(t.shapes),d=o(t.skeletons),x=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),x.length>0&&(i.animations=x),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let h in a){let f=a[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new et(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let M of t.hand.values()){let p=e.getJointPose(M,i),g=this._getHandJoint(h,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let f=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=f.position.distanceTo(u.position),x=.02,_=.005;h.inputState.pinching&&d>x+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=x-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new on;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function xc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Vm(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=xc(o,r,t+1/3),this.g=xc(o,r,t),this.b=xc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=Hf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ue.workingToColorSpace(hn.copy(this),t),Math.round(de(hn.r*255,0,255))*65536+Math.round(de(hn.g*255,0,255))*256+Math.round(de(hn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,f=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Ge){ue.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Eo);let i=uc(Di.h,Eo.h,e),s=uc(Di.s,Eo.s,e),r=uc(Di.l,Eo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new jt;jt.NAMES=Hf;var Lr=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wn=new et,bi=new et,_c=new et,Mi=new et,Rs=new et,Ps=new et,Zu=new et,yc=new et,vc=new et,bc=new et,Mc=new He,Sc=new He,wc=new He,Ai=class n{constructor(t=new et,e=new et,i=new et){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),bi.subVectors(i,e),_c.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(bi),c=Wn.dot(_c),h=bi.dot(bi),f=bi.dot(_c),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,x=(h*c-a*f)*d,_=(o*f-a*c)*d;return r.set(1-x-_,_,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Mc.setScalar(0),Sc.setScalar(0),wc.setScalar(0),Mc.fromBufferAttribute(t,e),Sc.fromBufferAttribute(t,i),wc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(wc,r.z),o}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),bi.subVectors(t,e),Wn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Wn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Rs.subVectors(s,i),Ps.subVectors(r,i),yc.subVectors(t,i);let c=Rs.dot(yc),h=Ps.dot(yc);if(c<=0&&h<=0)return e.copy(i);vc.subVectors(t,s);let f=Rs.dot(vc),u=Ps.dot(vc);if(f>=0&&u<=f)return e.copy(s);let d=c*u-f*h;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Rs,o);bc.subVectors(t,r);let x=Rs.dot(bc),_=Ps.dot(bc);if(_>=0&&x<=_)return e.copy(r);let M=x*h-c*_;if(M<=0&&h>=0&&_<=0)return a=h/(h-_),e.copy(i).addScaledVector(Ps,a);let p=f*_-x*u;if(p<=0&&u-f>=0&&x-_>=0)return Zu.subVectors(r,s),a=(u-f)/(u-f+(x-_)),e.copy(s).addScaledVector(Zu,a);let g=1/(p+M+d);return o=M*g,a=d*g,e.copy(i).addScaledVector(Rs,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),Ro.subVectors(this.max,_r),Is.subVectors(t.a,_r),Ls.subVectors(t.b,_r),Ds.subVectors(t.c,_r),Ni.subVectors(Ls,Is),Ui.subVectors(Ds,Ls),os.subVectors(Is,Ds);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-os.z,os.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,os.z,0,-os.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-os.y,os.x,0];return!Ac(e,Is,Ls,Ds,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Ac(e,Is,Ls,Ds,Ro))?!1:(Po.crossVectors(Ni,Ui),e=[Po.x,Po.y,Po.z],Ac(e,Is,Ls,Ds,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new et,new et,new et,new et,new et,new et,new et,new et],Xn=new et,Co=new hi,Is=new et,Ls=new et,Ds=new et,Ni=new et,Ui=new et,os=new et,_r=new et,Ro=new et,Po=new et,as=new et;function Ac(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){as.fromArray(n,r);let a=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),c=t.dot(as),h=e.dot(as),f=i.dot(as);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>a)return!1}return!0}var Ye=new et,Io=new re,Km=0,je=class extends li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ri(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ri(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ri(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ri(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Dr=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Nr=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Dn=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qm=new hi,yr=new et,Tc=new et,$s=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yr.subVectors(t,this.center);let e=yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yr.copy(t.center).add(Tc)),this.expandByPoint(yr.copy(t.center).sub(Tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t0=0,Ln=new Xe,Ec=new En,Ns=new et,Tn=new hi,vr=new hi,en=new et,Cn=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bm(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return Ec.lookAt(t),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Tn.min,vr.min),Tn.expandByPoint(en),en.addVectors(Tn.max,vr.max),Tn.expandByPoint(en)):(Tn.expandByPoint(vr.min),Tn.expandByPoint(vr.max))}Tn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)en.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(t,h),en.add(Ns)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new et,c[S]=new et;let h=new et,f=new et,u=new et,d=new re,x=new re,_=new re,M=new et,p=new et;function g(S,C,L){h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,S),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,L),f.sub(h),u.sub(h),x.sub(d),_.sub(d);let F=1/(x.x*_.y-_.x*x.y);isFinite(F)&&(M.copy(f).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(F),p.copy(u).multiplyScalar(x.x).addScaledVector(f,-_.x).multiplyScalar(F),a[S].add(M),a[C].add(M),a[L].add(M),c[S].add(p),c[C].add(p),c[L].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let S=0,C=P.length;S<C;++S){let L=P[S],F=L.start,q=L.count;for(let W=F,G=F+q;W<G;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let D=new et,w=new et,R=new et,I=new et;function k(S){R.fromBufferAttribute(s,S),I.copy(R);let C=a[S];D.copy(C),D.sub(R.multiplyScalar(R.dot(C))).normalize(),w.crossVectors(I,C);let F=w.dot(c[S])<0?-1:1;o.setXYZW(S,D.x,D.y,D.z,F)}for(let S=0,C=P.length;S<C;++S){let L=P[S],F=L.start,q=L.count;for(let W=F,G=F+q;W<G;W+=3)k(t.getX(W+0)),k(t.getX(W+1)),k(t.getX(W+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,x=i.count;d<x;d++)i.setXYZ(d,0,0,0);let s=new et,r=new et,o=new et,a=new et,c=new et,h=new et,f=new et,u=new et;if(t)for(let d=0,x=t.count;d<x;d+=3){let _=t.getX(d+0),M=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,p),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,p),a.add(f),c.add(f),h.add(f),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,x=e.count;d<x;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),f.subVectors(o,r),u.subVectors(s,r),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let h=a.array,f=a.itemSize,u=a.normalized,d=new h.constructor(c.length*f),x=0,_=0;for(let M=0,p=c.length;M<p;M++){a.isInterleavedBufferAttribute?x=c[M]*a.data.stride+a.offset:x=c[M]*f;for(let g=0;g<f;g++)d[_++]=h[x++]}return new je(d,f,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=t(c,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let f=0,u=h.length;f<u;f++){let d=h[f],x=t(d,i);c.push(x)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let u=0,d=h.length;u<d;u++){let x=h[u];f.push(x.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],u=r[h];for(let d=0,x=u.length;d<x;d++)f.push(u[d].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,f=o.length;h<f;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let e={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return e.usage=this.usage,e}},xn=new et,Ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ri(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ie(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ri(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ri(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ri(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ri(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ie(e,this.array),i=Ie(i,this.array),s=Ie(s,this.array),r=Ie(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Cc=new et,e0=new et,n0=new Jt,qn=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Cc.subVectors(i,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||n0.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i0=0,Bi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Zs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hc,this.blendDst=Wc,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Nn=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,br=new et,ks=new et,Fs=new et,Os=new re,Mr=new re,Wf=new Xe,Lo=new et,Sr=new et,Do=new et,Ju=new re,Rc=new re,ju=new re,Yn=class extends En{constructor(t=new Nn){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ca(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Ur(i,3,0,!1)),Us.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=Us,this.material=t,this.center=new re(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Fs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;No(Lo.set(-.5,-.5,0),Fs,o,ks,s,r),No(Sr.set(.5,-.5,0),Fs,o,ks,s,r),No(Do.set(.5,.5,0),Fs,o,ks,s,r),Ju.set(0,0),Rc.set(1,0),ju.set(1,1);let a=t.ray.intersectTriangle(Lo,Sr,Do,!1,br);if(a===null&&(No(Sr.set(-.5,.5,0),Fs,o,ks,s,r),Rc.set(0,1),a=t.ray.intersectTriangle(Lo,Do,Sr,!1,br),a===null))return;let c=t.ray.origin.distanceTo(br);c<t.near||c>t.far||e.push({distance:c,point:br.clone(),uv:Ai.getInterpolation(br,Lo,Sr,Do,Ju,Rc,ju,new re),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function No(n,t,e,i,s,r){Os.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Mr.x=r*Os.x-s*Os.y,Mr.y=s*Os.x+r*Os.y):Mr.copy(Os),n.copy(t),n.x+=Mr.x,n.y+=Mr.y,n.applyMatrix4(Wf)}var wi=new et,Pc=new et,Uo=new et,ko=new et,ha=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Pc.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),ko.copy(this.origin).sub(Pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=ko.dot(this.direction),c=-ko.dot(Uo),h=ko.lengthSq(),f=Math.abs(1-o*o),u,d,x,_;if(f>0)if(u=o*c-a,d=o*a-c,_=r*f,u>=0)if(d>=-_)if(d<=_){let M=1/f;u*=M,d*=M,x=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),x=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),x=-u*u+d*(d+2*c)+h;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),x=-u*u+d*(d+2*c)+h):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),x=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),x=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),x=-u*u+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pc).addScaledVector(Uo,d),x}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,h=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),f>=0?(r=(t.min.y-d.y)*f,o=(t.max.y-d.y)*f):(r=(t.max.y-d.y)*f,o=(t.min.y-d.y)*f),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,h=a.y,f=a.z,u=t.x-o.x,d=t.y-o.y,x=t.z-o.z,_=e.x-o.x,M=e.y-o.y,p=e.z-o.z,g=i.x-o.x,P=i.y-o.y,D=i.z-o.z,w=Math.abs(c),R=Math.abs(h),I=Math.abs(f),k,S,C,L,F,q,W,G,H,lt,j,_t;if(w>=R&&w>=I?(C=c,q=u,H=_,_t=g,c>=0?(k=h,S=f,L=d,F=x,W=M,G=p,lt=P,j=D):(k=f,S=h,L=x,F=d,W=p,G=M,lt=D,j=P)):R>=I?(C=h,q=d,H=M,_t=P,h>=0?(k=f,S=c,L=x,F=u,W=p,G=_,lt=D,j=g):(k=c,S=f,L=u,F=x,W=_,G=p,lt=g,j=D)):(C=f,q=x,H=p,_t=D,f>=0?(k=c,S=h,L=u,F=d,W=_,G=M,lt=g,j=P):(k=h,S=c,L=d,F=u,W=M,G=_,lt=P,j=g)),C===0)return null;let at=k/C,nt=S/C,gt=1/C,kt=L-at*q,zt=F-nt*q,pe=W-at*H,ie=G-nt*H,oe=lt-at*_t,ct=j-nt*_t,xt=oe*ie-ct*pe,Dt=kt*ct-zt*oe,Wt=pe*zt-ie*kt;if(s){if(xt<0||Dt<0||Wt<0)return null}else if((xt<0||Dt<0||Wt<0)&&(xt>0||Dt>0||Wt>0))return null;let Et=xt+Dt+Wt;if(Et===0)return null;let Yt=gt*(xt*q+Dt*H+Wt*_t);return(Et>0?Yt<0:Yt>0)?null:this.at(Yt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ku=new Xe,ls=new ha,Fo=new $s,Qu=new et,Oo=new et,Bo=new et,zo=new et,Ic=new et,Vo=new et,tf=new et,Go=new et,Ne=class extends En{constructor(t=new Cn,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=a[c],u=r[c];f!==0&&(Ic.fromBufferAttribute(u,t),o?Vo.addScaledVector(Ic,f):Vo.addScaledVector(Ic.sub(e),f))}e.add(Vo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(Fo.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Fo,Qu)===null||ls.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(Ku.copy(r).invert(),ls.copy(t.ray).applyMatrix4(Ku),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,d=r.groups,x=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){let p=d[_],g=o[p.materialIndex],P=Math.max(p.start,x.start),D=Math.min(a.count,Math.min(p.start+p.count,x.start+x.count));for(let w=P,R=D;w<R;w+=3){let I=a.getX(w),k=a.getX(w+1),S=a.getX(w+2);s=Ho(this,g,t,i,h,f,u,I,k,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),M=Math.min(a.count,x.start+x.count);for(let p=_,g=M;p<g;p+=3){let P=a.getX(p),D=a.getX(p+1),w=a.getX(p+2);s=Ho(this,o,t,i,h,f,u,P,D,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=d.length;_<M;_++){let p=d[_],g=o[p.materialIndex],P=Math.max(p.start,x.start),D=Math.min(c.count,Math.min(p.start+p.count,x.start+x.count));for(let w=P,R=D;w<R;w+=3){let I=w,k=w+1,S=w+2;s=Ho(this,g,t,i,h,f,u,I,k,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,x.start),M=Math.min(c.count,x.start+x.count);for(let p=_,g=M;p<g;p+=3){let P=p,D=p+1,w=p+2;s=Ho(this,o,t,i,h,f,u,P,D,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function s0(n,t,e,i,s,r,o,a){let c;if(t.side===vn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Wi,a),c===null)return null;Go.copy(a),Go.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Go);return h<e.near||h>e.far?null:{distance:h,point:Go.clone(),object:n}}function Ho(n,t,e,i,s,r,o,a,c,h){n.getVertexPosition(a,Oo),n.getVertexPosition(c,Bo),n.getVertexPosition(h,zo);let f=s0(n,t,e,i,Oo,Bo,zo,tf);if(f){let u=new et;Ai.getBarycoord(tf,Oo,Bo,zo,u),s&&(f.uv=Ai.getInterpolatedAttribute(s,a,c,h,u,new re)),r&&(f.uv1=Ai.getInterpolatedAttribute(r,a,c,h,u,new re)),o&&(f.normal=Ai.getInterpolatedAttribute(o,a,c,h,u,new et),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new et,materialIndex:0};Ai.getNormal(Oo,Bo,zo,d.normal),f.face=d,f.barycoord=u}return f}var ua=class extends _n{constructor(t=null,e=1,i=1,s,r,o,a,c,h=nn,f=nn,u,d){super(null,o,a,c,h,f,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=new $s,r0=new re(.5,.5),Wo=new et,kr=class{constructor(t=new qn,e=new qn,i=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],h=r[3],f=r[4],u=r[5],d=r[6],x=r[7],_=r[8],M=r[9],p=r[10],g=r[11],P=r[12],D=r[13],w=r[14],R=r[15];if(s[0].setComponents(h-o,x-f,g-_,R-P).normalize(),s[1].setComponents(h+o,x+f,g+_,R+P).normalize(),s[2].setComponents(h+a,x+u,g+M,R+D).normalize(),s[3].setComponents(h-a,x-u,g-M,R-D).normalize(),i)s[4].setComponents(c,d,p,w).normalize(),s[5].setComponents(h-c,x-d,g-p,R-w).normalize();else if(s[4].setComponents(h-c,x-d,g-p,R-w).normalize(),e===$n)s[5].setComponents(h+c,x+d,g+p,R+w).normalize();else if(e===Er)s[5].setComponents(c,d,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=r0.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fr=class extends _n{constructor(t=[],e=Xi,i,s,r,o,a,c,h,f){super(t,e,i,s,r,o,a,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yn=class extends _n{constructor(t,e,i,s,r,o,a,c,h){super(t,e,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends _n{constructor(t,e,i=Jn,s,r,o,a=nn,c=nn,h,f=ai,u=1){if(f!==ai&&f!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},fa=class extends zi{constructor(t,e=Jn,i=Xi,s,r,o=nn,a=nn,c,h=ai){let f={width:t,height:t,depth:1},u=[f,f,f,f,f,f];super(t,t,e,i,s,r,o,a,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class n extends Cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],f=[],u=[],d=0,x=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Dn(h,3)),this.setAttribute("normal",new Dn(f,3)),this.setAttribute("uv",new Dn(u,2));function _(M,p,g,P,D,w,R,I,k,S,C){let L=w/k,F=R/S,q=w/2,W=R/2,G=I/2,H=k+1,lt=S+1,j=0,_t=0,at=new et;for(let nt=0;nt<lt;nt++){let gt=nt*F-W;for(let kt=0;kt<H;kt++){let zt=kt*L-q;at[M]=zt*P,at[p]=gt*D,at[g]=G,h.push(at.x,at.y,at.z),at[M]=0,at[p]=0,at[g]=I>0?1:-1,f.push(at.x,at.y,at.z),u.push(kt/k),u.push(1-nt/S),j+=1}}for(let nt=0;nt<S;nt++)for(let gt=0;gt<k;gt++){let kt=d+gt+H*nt,zt=d+gt+H*(nt+1),pe=d+(gt+1)+H*(nt+1),ie=d+(gt+1)+H*nt;c.push(kt,zt,ie),c.push(zt,pe,ie),_t+=6}a.addGroup(x,_t,C),x+=_t,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Br=class n extends Cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),h=a+1,f=c+1,u=t/a,d=e/c,x=[],_=[],M=[],p=[];for(let g=0;g<f;g++){let P=g*d-o;for(let D=0;D<h;D++){let w=D*u-r;_.push(w,-P,0),M.push(0,0,1),p.push(D/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let P=0;P<a;P++){let D=P+h*g,w=P+h*(g+1),R=P+1+h*(g+1),I=P+1+h*g;x.push(D,w,I),x.push(w,R,I)}this.setIndex(x),this.setAttribute("position",new Dn(_,3)),this.setAttribute("normal",new Dn(M,3)),this.setAttribute("uv",new Dn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function ds(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ef(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=ds(n[e]);for(let s in i)t[s]=i[s]}return t}function ef(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function o0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Xf={clone:ds,merge:pn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new et().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Xe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},da=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var pa=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Lc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends Vi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=t,a=2*e-i;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:o=t,c=2*i-e;break;case kc:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let h=(i-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(c-i),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,x=this._weightNext,_=(i-e)/(s-e),M=_*_,p=M*_,g=-d*p+2*d*M-d*_,P=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*_+1,D=(-1-x)*p+(1.5+x)*M+.5*_,w=x*p-x*M;for(let R=0;R!==a;++R)r[R]=g*o[f+R]+P*o[h+R]+D*o[c+R]+w*o[u+R];return r}},xa=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=(i-e)/(s-e),u=1-f;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*f;return r}},_a=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends Vi{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,h=c-a,f=this.inTangents,u=this.outTangents;if(!f||!u){let _=(i-e)/(s-e),M=1-_;for(let p=0;p!==a;++p)r[p]=o[h+p]*M+o[c+p]*_;return r}let d=a*2,x=t-1;for(let _=0;_!==a;++_){let M=o[h+_],p=o[c+_],g=x*d+_*2,P=u[g],D=u[g+1],w=t*d+_*2,R=f[w],I=f[w+1],k=h0(i,e,P,R,s);r[_]=qf(k,M,D,I,p)}return r}};function qf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function c0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function h0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=qf(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=c0(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Rn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Lc(t.settings)&&(i.settings={inTangents:Bs(t.settings.inTangents,Array),outTangents:Bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case sa:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case Dc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Lc(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&zm(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){qt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)c=!0;else{let u=a*i,d=u-i,x=u+i;for(let _=0;_!==i;++_){let M=e[u+_];if(M!==e[d+_]||M!==e[x+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let x=0;x!==i;++x)e[d+x]=e[u+x]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)e[c+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=sa;var Gi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};va.prototype.ValueTypeName="color";var ba=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};ba.prototype.ValueTypeName="number";var Ma=class extends Vi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)ci.slerpFlat(r,0,o,h-a,o,h,c);return r}},zr=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Rn{constructor(t,e,i){super(t,e,i)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=wr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Rn{constructor(t,e,i,s){super(t,e,i,s)}};Sa.prototype.ValueTypeName="vector";var wa=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return h.push(f,u),this},this.removeHandler=function(f){let u=h.indexOf(f);return u!==-1&&h.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=h.length;u<d;u+=2){let x=h[u],_=h[u+1];if(x.global&&(x.lastIndex=0),x.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new wa,Aa=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Aa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xo=new et,qo=new ci,si=new et,Vr=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Xo,qo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Xo,qo,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,qo,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ki=new et,sf=new re,rf=new re,un=class extends Vr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,sf,rf),e.subVectors(rf,sf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gr=class extends Vr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var zs=-90,Vs=1,Ta=class extends En{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(zs,Vs,t,e);s.layers=this.layers,this.add(s);let r=new un(zs,Vs,t,e);r.layers=this.layers,this.add(r);let o=new un(zs,Vs,t,e);o.layers=this.layers,this.add(o);let a=new un(zs,Vs,t,e);a.layers=this.layers,this.add(a);let c=new un(zs,Vs,t,e);c.layers=this.layers,this.add(c);let h=new un(zs,Vs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let h of e)this.remove(h);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Er)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,f]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(u,d,x),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ea=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var uh="\\[\\]\\.:\\/",u0=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",f0="[^"+uh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",fh),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),x0=new RegExp("^"+d0+p0+m0+g0+"$"),_0=["material","materials","bones","map"],Fc=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(t){let e=x0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Fc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pb=new Float32Array(1);var _h=class _h{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Oc=_h;function dh(n,t,e,i){let s=y0(i);switch(e){case sh:return n*t;case oh:return n*t/s.components*s.byteLength;case Ua:return n*t/s.components*s.byteLength;case Yi:return n*t*2/s.components*s.byteLength;case ka:return n*t*2/s.components*s.byteLength;case rh:return n*t*3/s.components*s.byteLength;case kn:return n*t*4/s.components*s.byteLength;case Fa:return n*t*4/s.components*s.byteLength;case qr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ba:case Va:return Math.max(n,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(n,8)*Math.max(t,8)/2;case Ga:case Ha:case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Jr:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case el:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ll:case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ul:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jr:case dl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function y0(n){switch(n){case Pn:case th:return{byteLength:1,components:1};case Js:case eh:case Kn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case Jn:case La:case jn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function md(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function b0(n){let t=new WeakMap;function e(a,c){let h=a.array,f=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),a.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?x=n.HALF_FLOAT:x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,f);else{u.sort((x,_)=>x.start-_.start);let d=0;for(let x=1;x<u.length;x++){let _=u[d],M=u[x];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,u[d]=M)}u.length=d+1;for(let x=0,_=u.length;x<_;x++){let M=u[x];n.bufferSubData(h,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,E0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,U0=`#ifdef USE_IRIDESCENCE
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
#endif`,k0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,bg=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`#include <common>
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
}`,Rx=`#if DEPTH_PACKING == 3200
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
}`,Px=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,zx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Gx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,qx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,Yx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Jx=`uniform float size;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,t_=`uniform float rotation;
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
}`,e_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:M0,alphahash_pars_fragment:S0,alphamap_fragment:w0,alphamap_pars_fragment:A0,alphatest_fragment:T0,alphatest_pars_fragment:E0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:N0,iridescence_fragment:U0,bumpmap_pars_fragment:k0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:V0,color_pars_fragment:G0,color_pars_vertex:H0,color_vertex:W0,common:X0,cube_uv_reflection_fragment:q0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:j0,colorspace_fragment:K0,colorspace_pars_fragment:Q0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:yg,lights_physical_pars_fragment:vg,lights_fragment_begin:bg,lights_fragment_maps:Mg,lights_fragment_end:Sg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Pg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Ug,morphcolor_vertex:kg,morphnormal_vertex:Fg,morphtarget_pars_vertex:Og,morphtarget_vertex:Bg,normal_fragment_begin:zg,normal_fragment_maps:Vg,normal_pars_fragment:Gg,normal_pars_vertex:Hg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:$g,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Zg,opaque_fragment:Jg,packing:jg,premultiplied_alpha_fragment:Kg,project_vertex:Qg,dithering_fragment:tx,dithering_pars_fragment:ex,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ox,shadowmask_pars_fragment:ax,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:fx,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:xx,uv_pars_fragment:_x,uv_pars_vertex:yx,uv_vertex:vx,worldpos_vertex:bx,background_vert:Mx,background_frag:Sx,backgroundCube_vert:wx,backgroundCube_frag:Ax,cube_vert:Tx,cube_frag:Ex,depth_vert:Cx,depth_frag:Rx,distance_vert:Px,distance_frag:Ix,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:kx,meshbasic_frag:Fx,meshlambert_vert:Ox,meshlambert_frag:Bx,meshmatcap_vert:zx,meshmatcap_frag:Vx,meshnormal_vert:Gx,meshnormal_frag:Hx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:$x,meshtoon_vert:Yx,meshtoon_frag:Zx,points_vert:Jx,points_frag:jx,shadow_vert:Kx,shadow_frag:Qx,sprite_vert:t_,sprite_frag:e_},Lt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new et},probesMax:{value:new et},probesResolution:{value:new et}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},di={basic:{uniforms:pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:pn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:pn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:pn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:pn([Lt.points,Lt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:pn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:pn([Lt.common,Lt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:pn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:pn([Lt.sprite,Lt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:pn([Lt.common,Lt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:pn([Lt.lights,Lt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};di.physical={uniforms:pn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var gl={r:0,b:0,g:0},n_=new Xe,gd=new Jt;gd.set(-1,0,0,0,1,0,0,0,1);function i_(n,t,e,i,s,r){let o=new jt(0),a=s===!0?0:1,c,h,f=null,u=0,d=null;function x(P){let D=P.isScene===!0?P.background:null;if(D&&D.isTexture){let w=P.backgroundBlurriness>0;D=t.get(D,w)}return D}function _(P){let D=!1,w=x(P);w===null?p(o,a):w&&w.isColor&&(p(w,1),D=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,D){let w=x(D);w&&(w.isCubeTexture||w.mapping===Wr)?(h===void 0&&(h=new Ne(new an(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ds(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=w,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(D.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(gd),h.material.toneMapped=ue.getTransfer(w.colorSpace)!==Ae,(f!==w||u!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=w,u=w.version,d=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ne(new Br(2,2),new dn({name:"BackgroundMaterial",uniforms:ds(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.toneMapped=ue.getTransfer(w.colorSpace)!==Ae,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||u!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,u=w.version,d=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function p(P,D){P.getRGB(gl,hh(n)),e.buffers.color.setClear(gl.r,gl.g,gl.b,D,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(P,D=1){o.set(P),a=D,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,p(o,a)},render:_,addToRenderList:M,dispose:g}}function s_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(F,q,W,G,H){let lt=!1,j=u(F,G,W,q);r!==j&&(r=j,h(r.object)),lt=x(F,G,W,H),lt&&_(F,G,W,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,w(F,q,W,G),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function h(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function u(F,q,W,G){let H=G.wireframe===!0,lt=i[q.id];lt===void 0&&(lt={},i[q.id]=lt);let j=F.isInstancedMesh===!0?F.id:0,_t=lt[j];_t===void 0&&(_t={},lt[j]=_t);let at=_t[W.id];at===void 0&&(at={},_t[W.id]=at);let nt=at[H];return nt===void 0&&(nt=d(c()),at[H]=nt),nt}function d(F){let q=[],W=[],G=[];for(let H=0;H<e;H++)q[H]=0,W[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:W,attributeDivisors:G,object:F,attributes:{},index:null}}function x(F,q,W,G){let H=r.attributes,lt=q.attributes,j=0,_t=W.getAttributes();for(let at in _t)if(_t[at].location>=0){let gt=H[at],kt=lt[at];if(kt===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(kt=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(kt=F.instanceColor)),gt===void 0||gt.attribute!==kt||kt&&gt.data!==kt.data)return!0;j++}return r.attributesNum!==j||r.index!==G}function _(F,q,W,G){let H={},lt=q.attributes,j=0,_t=W.getAttributes();for(let at in _t)if(_t[at].location>=0){let gt=lt[at];gt===void 0&&(at==="instanceMatrix"&&F.instanceMatrix&&(gt=F.instanceMatrix),at==="instanceColor"&&F.instanceColor&&(gt=F.instanceColor));let kt={};kt.attribute=gt,gt&&gt.data&&(kt.data=gt.data),H[at]=kt,j++}r.attributes=H,r.attributesNum=j,r.index=G}function M(){let F=r.newAttributes;for(let q=0,W=F.length;q<W;q++)F[q]=0}function p(F){g(F,0)}function g(F,q){let W=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;W[F]=1,G[F]===0&&(n.enableVertexAttribArray(F),G[F]=1),H[F]!==q&&(n.vertexAttribDivisor(F,q),H[F]=q)}function P(){let F=r.newAttributes,q=r.enabledAttributes;for(let W=0,G=q.length;W<G;W++)q[W]!==F[W]&&(n.disableVertexAttribArray(W),q[W]=0)}function D(F,q,W,G,H,lt,j){j===!0?n.vertexAttribIPointer(F,q,W,H,lt):n.vertexAttribPointer(F,q,W,G,H,lt)}function w(F,q,W,G){M();let H=G.attributes,lt=W.getAttributes(),j=q.defaultAttributeValues;for(let _t in lt){let at=lt[_t];if(at.location>=0){let nt=H[_t];if(nt===void 0&&(_t==="instanceMatrix"&&F.instanceMatrix&&(nt=F.instanceMatrix),_t==="instanceColor"&&F.instanceColor&&(nt=F.instanceColor)),nt!==void 0){let gt=nt.normalized,kt=nt.itemSize,zt=t.get(nt);if(zt===void 0)continue;let pe=zt.buffer,ie=zt.type,oe=zt.bytesPerElement,ct=ie===n.INT||ie===n.UNSIGNED_INT||nt.gpuType===La;if(nt.isInterleavedBufferAttribute){let xt=nt.data,Dt=xt.stride,Wt=nt.offset;if(xt.isInstancedInterleavedBuffer){for(let Et=0;Et<at.locationSize;Et++)g(at.location+Et,xt.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Et=0;Et<at.locationSize;Et++)p(at.location+Et);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let Et=0;Et<at.locationSize;Et++)D(at.location+Et,kt/at.locationSize,ie,gt,Dt*oe,(Wt+kt/at.locationSize*Et)*oe,ct)}else{if(nt.isInstancedBufferAttribute){for(let xt=0;xt<at.locationSize;xt++)g(at.location+xt,nt.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let xt=0;xt<at.locationSize;xt++)p(at.location+xt);n.bindBuffer(n.ARRAY_BUFFER,pe);for(let xt=0;xt<at.locationSize;xt++)D(at.location+xt,kt/at.locationSize,ie,gt,kt*oe,kt/at.locationSize*xt*oe,ct)}}else if(j!==void 0){let gt=j[_t];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(at.location,gt);break;case 3:n.vertexAttrib3fv(at.location,gt);break;case 4:n.vertexAttrib4fv(at.location,gt);break;default:n.vertexAttrib1fv(at.location,gt)}}}}P()}function R(){C();for(let F in i){let q=i[F];for(let W in q){let G=q[W];for(let H in G){let lt=G[H];for(let j in lt)f(lt[j].object),delete lt[j];delete G[H]}}delete i[F]}}function I(F){if(i[F.id]===void 0)return;let q=i[F.id];for(let W in q){let G=q[W];for(let H in G){let lt=G[H];for(let j in lt)f(lt[j].object),delete lt[j];delete G[H]}}delete i[F.id]}function k(F){for(let q in i){let W=i[q];for(let G in W){let H=W[G];if(H[F.id]===void 0)continue;let lt=H[F.id];for(let j in lt)f(lt[j].object),delete lt[j];delete H[F.id]}}}function S(F){for(let q in i){let W=i[q],G=F.isInstancedMesh===!0?F.id:0,H=W[G];if(H!==void 0){for(let lt in H){let j=H[lt];for(let _t in j)f(j[_t].object),delete j[_t];delete H[lt]}delete W[G],Object.keys(W).length===0&&delete i[q]}}}function C(){L(),o=!0,r!==s&&(r=s,h(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:I,releaseStatesOfObject:S,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:p,disableUnusedAttributes:P}}function r_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function o_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let k=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==kn&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let S=k===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Pn&&k!==jn&&!S&&i.convert(k)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(k){if(k==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=c(h);f!==h&&($t("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),P=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),D=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),I=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:P,maxVaryings:D,maxFragmentUniforms:w,maxSamples:R,samples:I}}function a_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new qn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let x=u.length!==0||d||i!==0||s;return s=d,i=u.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=f(u,d,0)},this.setState=function(u,d,x){let _=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||_===null||_.length===0||r&&!p)r?f(null):h();else{let P=r?0:i,D=P*4,w=g.clippingState||null;c.value=w,w=f(_,d,D,x);for(let R=0;R!==D;++R)w[R]=e[R];g.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=P}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(u,d,x,_){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=c.value,_!==!0||p===null){let g=x+M*4,P=d.matrixWorldInverse;a.getNormalMatrix(P),(p===null||p.length<g)&&(p=new Float32Array(g));for(let D=0,w=x;D!==M;++D,w+=4)o.copy(u[D]).applyMatrix4(P,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}var Qs=4,l_=6,c_=20,h_=256,Kr=new Gr,Yf=new jt,yh=null,vh=0,bh=0,Mh=!1,u_=new et,ps=new et,_l=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=u_}=r;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,vh,bh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,Ks(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ze,minFilter:Ze,generateMipmaps:!1,type:Kn,format:kn,colorSpace:Ar,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=f_(r)),this._blurMaterial=p_(r,t,e),this._ggxMaterial=d_(r,t,e)}return s}_compileMaterial(t){let e=new Ne(new Cn,t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,i,s,r){let c=new un(90,1,e,i),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,x=u.toneMapping;u.getClearColor(Yf),u.toneMapping=Zn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ne(new an,new fn({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,p=M.material,g=!1,P=t.background;P?P.isColor&&(p.color.copy(P),t.background=null,g=!0):(p.color.copy(Yf),g=!0);for(let D=0;D<6;D++){let w=D%3;w===0?(c.up.set(0,h[D],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[D],r.y,r.z)):w===1?(c.up.set(0,0,h[D]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[D],r.z)):(c.up.set(0,h[D],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[D]));let R=this._cubeSize;Ks(s,w*R,D>2?R:0,R,R),u.setRenderTarget(s),g&&u.render(M,c),u.render(t,c)}u.toneMapping=x,u.autoClear=d,t.background=P}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xi||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ks(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Kr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,h=i/(this._lodMeshes.length-1),f=e/(this._lodMeshes.length-1),u=Math.sqrt(h*h-f*f),d=h*1.25,x=u*d,{_lodMax:_}=this,M=this._sizeLods[i],p=3*M*(i>_-Qs?i-_+Qs:0),g=4*(this._cubeSize-M);c.envMap.value=t.texture,c.roughness.value=x,c.mipInt.value=_-e,Ks(r,p,g,3*M,2*M),s.setRenderTarget(r),s.render(a,Kr),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=_-i,Ks(t,p,g,3*M,2*M),s.setRenderTarget(t),s.render(a,Kr)}_blur(t,e,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,o),this._blurPass(r,t,i,i,o)}_blurPass(t,e,i,s,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[s];c.material=a;let h=a.uniforms;h.envMap.value=t.texture,h.sigma.value=r,h.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],u=3*f*(s>this._lodMax-Qs?s-this._lodMax+Qs:0),d=4*(this._cubeSize-f);Ks(e,u,d,3*f,2*f),o.setRenderTarget(e),o.render(c,Kr)}};function f_(n){let t=[],e=[],i=n,s=n-Qs+1+l_;for(let r=0;r<s;r++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),c=-a,h=1+a,f=[c,c,h,c,h,h,c,c,h,h,c,h],u=6,d=6,x=3,_=new Float32Array(x*d*u),M=new Float32Array(x*d*u);for(let g=0;g<u;g++){let P=g%3*2/3-1,D=g>2?0:-1,w=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];_.set(w,x*d*g);for(let R=0;R<d;R++){let I=f[R*2]*2-1,k=f[R*2+1]*2-1;g===0?ps.set(1,k,I):g===1?ps.set(-I,1,-k):g===2?ps.set(-I,k,1):g===3?ps.set(-1,k,-I):g===4?ps.set(-I,-1,k):ps.set(I,k,-1),ps.toArray(M,(g*d+R)*x)}}let p=new Cn;p.setAttribute("position",new je(_,x)),p.setAttribute("outputDirection",new je(M,x)),e.push(new Ne(p,null)),i>Qs&&i--}return{lodMeshes:e,sizeLods:t}}function Zf(n,t,e){let i=new Sn(n,t,e);return i.texture.mapping=Wr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ks(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function d_(n,t,e){return new dn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:h_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function p_(n,t,e){return new dn({name:"SphericalGaussianBlur",defines:{SAMPLES:c_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Jf(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function jf(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yl=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ui});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Ze),new Ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}};function m_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,x=!1){return d==null?null:x?o(d):r(d)}function r(d){if(d&&d.isTexture){let x=d.mapping;if(x===Ra||x===Pa)if(t.has(d)){let _=t.get(d).texture;return a(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new yl(_.height);return M.fromEquirectangularTexture(n,d),t.set(d,M),d.addEventListener("dispose",h),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let x=d.mapping,_=x===Ra||x===Pa,M=x===Xi||x===fs;if(_||M){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new _l(n)),p=_?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let P=d.image;return _&&P&&P.height>0||M&&P&&c(P)?(i===null&&(i=new _l(n)),p=_?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",f),p.texture):null}}}return d}function a(d,x){return x===Ra?d.mapping=Xi:x===Pa&&(d.mapping=fs),d}function c(d){let x=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&x++;return x===_}function h(d){let x=d.target;x.removeEventListener("dispose",h);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function f(d){let x=d.target;x.removeEventListener("dispose",f);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function g_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function x_(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let x=r.get(d);x&&(t.remove(x),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER)}function h(u){let d=[],x=u.index,_=u.attributes.position,M=0;if(_===void 0)return;if(x!==null){let P=x.array;M=x.version;for(let D=0,w=P.length;D<w;D+=3){let R=P[D+0],I=P[D+1],k=P[D+2];d.push(R,I,I,k,k,R)}}else{let P=_.array;M=_.version;for(let D=0,w=P.length/3-1;D<w;D+=3){let R=D+0,I=D+1,k=D+2;d.push(R,I,I,k,k,R)}}let p=new(_.count>=65535?Nr:Dr)(d,1);p.version=M;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function f(u){let d=r.get(u);if(d){let x=u.index;x!==null&&d.version<x.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function __(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,u*o,x),e.update(d,i,x))}function f(u,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,x);let M=0;for(let p=0;p<x;p++)M+=d[p];e.update(M,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function y_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function v_(n,t,e){let i=new WeakMap,s=new He;function r(o,a,c){let h=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let C=function(){k.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],P=a.morphAttributes.color||[],D=0;x===!0&&(D=1),_===!0&&(D=2),M===!0&&(D=3);let w=a.attributes.position.count*D,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let I=new Float32Array(w*R*4*u),k=new Pr(I,w,R,u);k.type=jn,k.needsUpdate=!0;let S=D*4;for(let L=0;L<u;L++){let F=p[L],q=g[L],W=P[L],G=w*R*4*L;for(let H=0;H<F.count;H++){let lt=H*S;x===!0&&(s.fromBufferAttribute(F,H),I[G+lt+0]=s.x,I[G+lt+1]=s.y,I[G+lt+2]=s.z,I[G+lt+3]=0),_===!0&&(s.fromBufferAttribute(q,H),I[G+lt+4]=s.x,I[G+lt+5]=s.y,I[G+lt+6]=s.z,I[G+lt+7]=0),M===!0&&(s.fromBufferAttribute(W,H),I[G+lt+8]=s.x,I[G+lt+9]=s.y,I[G+lt+10]=s.z,I[G+lt+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:k,size:new re(w,R)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let x=0;for(let M=0;M<h.length;M++)x+=h[M];let _=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function b_(n,t,e,i,s){let r=new WeakMap;function o(h){let f=s.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==f&&(t.update(d),r.set(d,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==f&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return d}function a(){r=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var M_={[qc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[Yc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function S_(n,t,e,i,s,r){let o=new Sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,h=new Cn;h.setAttribute("position",new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dn([0,2,0,0,2,0],2));let f=new da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,f),d=new Gr(-1,1,1,-1,0,1),x=null,_=null,M=!1,p,g=null,P=[],D=!1;this.setSize=function(w,R){o.setSize(w,R),a!==null&&a.setSize(w,R),c!==null&&c.setSize(w,R);for(let I=0;I<P.length;I++){let k=P[I];k.setSize&&k.setSize(w,R)}},this.setEffects=function(w){P=w,D=P.length>0&&P[0].isRenderPass===!0;let R=o.width,I=o.height;P.length>0&&a===null&&(a=new Sn(R,I,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new Sn(R,I,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));for(let k=0;k<P.length;k++){let S=P[k];S.setSize&&S.setSize(R,I)}},this.begin=function(w,R){if(M||w.toneMapping===Zn&&P.length===0)return!1;if(g=R,R!==null){let I=R.width,k=R.height;(o.width!==I||o.height!==k)&&this.setSize(I,k)}return D===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return D},this.end=function(w,R){w.toneMapping=p,M=!0;let I=o,k=a;for(let S=0;S<P.length;S++){let C=P[S];C.enabled!==!1&&(C.render(w,k,I,R),C.needsSwap!==!1&&(I=k,k=k===a?c:a))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,f.defines={},ue.getTransfer(x)===Ae&&(f.defines.SRGB_TRANSFER="");let S=M_[_];S&&(f.defines[S]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(g),w.render(u,d),g=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xd=new _n,Ah=new zi(1,1),_d=new Pr,yd=new la,vd=new Fr,Kf=[],Qf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ml(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function C_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;nd.set(i),n.uniformMatrix2fv(this.addr,!1,nd),Qe(e,i)}}function R_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Qe(e,i)}}function P_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Qe(e,i)}}function I_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function N_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function U_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function F_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function O_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function B_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=e.isReversedDepthBuffer()?ml:pl,r=Ah):r=xd,e.setTexture2D(t||r,s)}function z_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yd,s)}function V_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vd,s)}function G_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_d,s)}function H_(n){switch(n){case 5126:return w_;case 35664:return A_;case 35665:return T_;case 35666:return E_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return k_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(n,t){n.uniform1fv(this.addr,t)}function X_(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function q_(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function $_(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function Y_(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Z_(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function J_(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j_(n,t){n.uniform1iv(this.addr,t)}function K_(n,t){n.uniform2iv(this.addr,t)}function Q_(n,t){n.uniform3iv(this.addr,t)}function ty(n,t){n.uniform4iv(this.addr,t)}function ey(n,t){n.uniform1uiv(this.addr,t)}function ny(n,t){n.uniform2uiv(this.addr,t)}function iy(n,t){n.uniform3uiv(this.addr,t)}function sy(n,t){n.uniform4uiv(this.addr,t)}function ry(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ah:o=xd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function oy(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yd,r[o])}function ay(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vd,r[o])}function ly(n,t,e){let i=this.cache,s=t.length,r=Ml(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function cy(n){switch(n){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return $_;case 35674:return Y_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return j_;case 35667:case 35671:return K_;case 35668:case 35672:return Q_;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}var Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=H_(e.type)}},Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cy(e.type)}},Ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function id(n,t){n.seq.push(t),n.map[t.id]=t}function hy(n,t,e){let i=n.name,s=i.length;for(Sh.lastIndex=0;;){let r=Sh.exec(i),o=Sh.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){id(e,h===void 0?new Th(a,n,t):new Eh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ch(a),id(e,u)),e=u}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);hy(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var uy=37297,fy=0;function dy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var rd=new Jt;function py(n){ue._getMatrix(rd,ue.workingColorSpace,n);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Tr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+dy(n.getShaderSource(t),a)}else return r}function my(n,t){let e=py(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var gy={[qc]:"Linear",[$c]:"Reinhard",[Yc]:"Cineon",[Zc]:"ACESFilmic",[jc]:"AgX",[Kc]:"Neutral",[Jc]:"Custom"};function xy(n,t){let e=gy[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new et;function _y(){ue.getLuminanceCoefficients(xl);let n=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function vy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function by(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function to(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ld(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(n){return n.replace(My,wy)}var Sy=new Map;function wy(n,t){let e=ne[t];if(e===void 0){let i=Sy.get(t);if(i!==void 0)e=ne[i],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Rh(e)}var Ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(n){return n.replace(Ay,Ty)}function Ty(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Ey={[Hr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Cy(n){return Ey[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[Xi]:"ENVMAP_TYPE_CUBE",[fs]:"ENVMAP_TYPE_CUBE",[Wr]:"ENVMAP_TYPE_CUBE_UV"};function Py(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Ry[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Iy={[fs]:"ENVMAP_MODE_REFRACTION"};function Ly(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Iy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dy={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function Ny(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dy[n.combine]||"ENVMAP_BLENDING_NONE"}function Uy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ky(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Cy(e),h=Py(e),f=Ly(e),u=Ny(e),d=Uy(e),x=yy(e),_=vy(r),M=s.createProgram(),p,g,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(to).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(to).join(`
`),g.length>0&&(g+=`
`)):(p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Zn?xy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,my("linearToOutputTexel",e.outputColorSpace),_y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),o=Rh(o),o=ad(o,e),o=ld(o,e),a=Rh(a),a=ad(a,e),a=ld(a,e),o=cd(o),a=cd(a),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,p=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let D=P+p+o,w=P+g+a,R=sd(s,s.VERTEX_SHADER,D),I=sd(s,s.FRAGMENT_SHADER,w);s.attachShader(M,R),s.attachShader(M,I),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function k(F){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(M)||"",W=s.getShaderInfoLog(R)||"",G=s.getShaderInfoLog(I)||"",H=q.trim(),lt=W.trim(),j=G.trim(),_t=!0,at=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(_t=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,R,I);else{let nt=od(s,R,"vertex"),gt=od(s,I,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+H+`
`+nt+`
`+gt)}else H!==""?$t("WebGLProgram: Program Info Log:",H):(lt===""||j==="")&&(at=!1);at&&(F.diagnostics={runnable:_t,programLog:H,vertexShader:{log:lt,prefix:p},fragmentShader:{log:j,prefix:g}})}s.deleteShader(R),s.deleteShader(I),S=new tr(s,M),C=by(s,M)}let S;this.getUniforms=function(){return S===void 0&&k(this),S};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(M,uy)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fy++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=R,this.fragmentShader=I,this}var Fy=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ih(t),e.set(t,i)),i}},Ih=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(n){return n===Yi||n===Jr||n===jr}function By(n,t,e,i,s,r){let o=new Ir,a=new Ph,c=new Set,h=[],f=new Map,u=i.logarithmicDepthBuffer,d=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function M(S,C,L,F,q,W){let G=F.fog,H=q.geometry,lt=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,j=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,_t=t.get(S.envMap||lt,j),at=_t&&_t.mapping===Wr?_t.image.height:null,nt=x[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&$t("WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,kt=gt!==void 0?gt.length:0,zt=0;H.morphAttributes.position!==void 0&&(zt=1),H.morphAttributes.normal!==void 0&&(zt=2),H.morphAttributes.color!==void 0&&(zt=3);let pe,ie,oe,ct;if(nt){let ve=di[nt];pe=ve.vertexShader,ie=ve.fragmentShader}else{pe=S.vertexShader,ie=S.fragmentShader;let ve=a.getVertexShaderStage(S),ge=a.getFragmentShaderStage(S);a.update(S,ve,ge),oe=ve.id,ct=ge.id}let xt=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Wt=q.isInstancedMesh===!0,Et=q.isBatchedMesh===!0,Yt=!!S.map,Ce=!!S.matcap,Zt=!!_t,ae=!!S.aoMap,ye=!!S.lightMap,te=!!S.bumpMap&&S.wireframe===!1,Me=!!S.normalMap,Re=!!S.displacementMap,Oe=!!S.emissiveMap,Pe=!!S.metalnessMap,De=!!S.roughnessMap,X=S.anisotropy>0,fe=S.clearcoat>0,he=S.dispersion>0,U=S.retroreflectivity>0,b=S.iridescence>0,Z=S.sheen>0,K=S.transmission>0,ht=X&&!!S.anisotropyMap,pt=fe&&!!S.clearcoatMap,mt=fe&&!!S.clearcoatNormalMap,dt=fe&&!!S.clearcoatRoughnessMap,T=b&&!!S.iridescenceMap,O=b&&!!S.iridescenceThicknessMap,J=Z&&!!S.sheenColorMap,Y=Z&&!!S.sheenRoughnessMap,rt=!!S.specularMap,st=!!S.specularColorMap,At=!!S.specularIntensityMap,vt=K&&!!S.transmissionMap,B=K&&!!S.thicknessMap,Mt=!!S.gradientMap,ut=!!S.alphaMap,wt=S.alphaTest>0,Ct=!!S.alphaHash,yt=!!S.extensions,Vt=Zn;S.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let Ot={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:pe,fragmentShader:ie,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Et,batchingColor:Et&&q._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&q.instanceColor!==null,instancingMorph:Wt&&q.morphTexture!==null,outputColorSpace:xt===null?n.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Yt,matcap:Ce,envMap:Zt,envMapMode:Zt&&_t.mapping,envMapCubeUVHeight:at,aoMap:ae,lightMap:ye,bumpMap:te,normalMap:Me,displacementMap:Re,emissiveMap:Oe,normalMapObjectSpace:Me&&S.normalMapType===If,normalMapTangentSpace:Me&&S.normalMapType===ah,packedNormalMap:Me&&S.normalMapType===ah&&Oy(S.normalMap.format),metalnessMap:Pe,roughnessMap:De,anisotropy:X,anisotropyMap:ht,clearcoat:fe,clearcoatMap:pt,clearcoatNormalMap:mt,clearcoatRoughnessMap:dt,dispersion:he,retroreflection:U,iridescence:b,iridescenceMap:T,iridescenceThicknessMap:O,sheen:Z,sheenColorMap:J,sheenRoughnessMap:Y,specularMap:rt,specularColorMap:st,specularIntensityMap:At,transmission:K,transmissionMap:vt,thicknessMap:B,gradientMap:Mt,opaque:S.transparent===!1&&S.blending===Zs&&S.alphaToCoverage===!1,alphaMap:ut,alphaTest:wt,alphaHash:Ct,combine:S.combine,mapUv:Yt&&_(S.map.channel),aoMapUv:ae&&_(S.aoMap.channel),lightMapUv:ye&&_(S.lightMap.channel),bumpMapUv:te&&_(S.bumpMap.channel),normalMapUv:Me&&_(S.normalMap.channel),displacementMapUv:Re&&_(S.displacementMap.channel),emissiveMapUv:Oe&&_(S.emissiveMap.channel),metalnessMapUv:Pe&&_(S.metalnessMap.channel),roughnessMapUv:De&&_(S.roughnessMap.channel),anisotropyMapUv:ht&&_(S.anisotropyMap.channel),clearcoatMapUv:pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:mt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:T&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:O&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:J&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Y&&_(S.sheenRoughnessMap.channel),specularMapUv:rt&&_(S.specularMap.channel),specularColorMapUv:st&&_(S.specularColorMap.channel),specularIntensityMapUv:At&&_(S.specularIntensityMap.channel),transmissionMapUv:vt&&_(S.transmissionMap.channel),thicknessMapUv:B&&_(S.thicknessMap.channel),alphaMapUv:ut&&_(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Me||X),vertexNormals:!!H.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!H.attributes.uv&&(Yt||ut),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||H.attributes.normal===void 0&&Me===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Dt,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:zt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Yt&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===Ae,decodeVideoTextureEmissive:Oe&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===Ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Un,flipSided:S.side===vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:yt&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&S.extensions.multiDraw===!0||Et)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function p(S){let C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)C.push(L),C.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(g(C,S),P(C,S),C.push(n.outputColorSpace)),C.push(S.customProgramCacheKey),C.join()}function g(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapCubeUVHeight),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.morphAttributeCount),S.push(C.numSunLights),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numSunLightShadows),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbes),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function P(S,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),S.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),S.push(o.mask)}function D(S){let C=x[S.type],L;if(C){let F=di[C];L=Xf.clone(F.uniforms)}else L=S.uniforms;return L}function w(S,C){let L=f.get(C);return L!==void 0?++L.usedTimes:(L=new ky(n,C,S,s),h.push(L),f.set(C,L)),L}function R(S){if(--S.usedTimes===0){let C=h.indexOf(S);h[C]=h[h.length-1],h.pop(),f.delete(S.cacheKey),S.destroy()}}function I(S){a.remove(S)}function k(){a.dispose()}return{getParameters:M,getProgramCacheKey:p,getUniforms:D,acquireProgram:w,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:k}}function zy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let x=0;return d.isInstancedMesh&&(x+=2),d.isSkinnedMesh&&(x+=1),x}function a(d,x,_,M,p,g){let P=n[t];return P===void 0?(P={id:d.id,object:d,geometry:x,material:_,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:g},n[t]=P):(P.id=d.id,P.object=d,P.geometry=x,P.material=_,P.materialVariant=o(d),P.groupOrder=M,P.renderOrder=d.renderOrder,P.z=p,P.group=g),t++,P}function c(d,x,_,M,p,g,P){P.reversedDepth===!0&&(p=-p);let D=a(d,x,_,M,p,g);_.transmission>0?i.push(D):_.transparent===!0?s.push(D):e.push(D)}function h(d,x,_,M,p,g){let P=a(d,x,_,M,p,g);_.transmission>0?i.unshift(P):_.transparent===!0?s.unshift(P):e.unshift(P)}function f(d,x){e.length>1&&e.sort(d||Vy),i.length>1&&i.sort(x||ud),s.length>1&&s.sort(x||ud)}function u(){for(let d=t,x=n.length;d<x;d++){let _=n[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:h,finish:u,sort:f}}function Gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new fd,n.set(i,[o])):s>=r.length?(o=new fd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new et,color:new jt};break;case"SpotLight":e={position:new et,direction:new et,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new et,halfWidth:new et,halfHeight:new et};break}return n[t.id]=e,e}}}function Wy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xy=0;function qy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function $y(n){let t=new Hy,e=Wy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new et);let s=new et,r=new Xe,o=new Xe;function a(h){let f=0,u=0,d=0;for(let q=0;q<9;q++)i.probe[q].set(0,0,0);let x=0,_=0,M=0,p=0,g=0,P=0,D=0,w=0,R=0,I=0,k=0,S=0,C=0,L=0;h.sort(qy);for(let q=0,W=h.length;q<W;q++){let G=h[q],H=G.color,lt=G.intensity,j=G.distance,_t=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Yi?_t=G.shadow.map.texture:_t=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)f+=H.r*lt,u+=H.g*lt,d+=H.b*lt;else if(G.isLightProbe){for(let at=0;at<9;at++)i.probe[at].addScaledVector(G.sh.coefficients[at],lt);L++}else if(G.isSunLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let nt=G.shadow,gt=e.get(G);gt.shadowIntensity=nt.intensity,gt.shadowBias=nt.bias,gt.shadowNormalBias=nt.normalBias,gt.shadowRadius=nt.radius,gt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[_]=gt,i.sunShadowMap[_]=_t;let kt=nt.getViewportCount();for(let zt=0;zt<kt;zt++)i.sunShadowMatrix[M+zt]=nt.getMatrix(zt),i.sunShadowCascade[M+zt]=nt._cascadeData[zt];M+=kt,_++}i.sun[x]=at,x++}else if(G.isDirectionalLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let nt=G.shadow,gt=e.get(G);gt.shadowIntensity=nt.intensity,gt.shadowBias=nt.bias,gt.shadowNormalBias=nt.normalBias,gt.shadowRadius=nt.radius,gt.shadowMapSize=nt.mapSize,i.directionalShadow[p]=gt,i.directionalShadowMap[p]=_t,i.directionalShadowMatrix[p]=G.shadow.matrix,R++}i.directional[p]=at,p++}else if(G.isSpotLight){let at=t.get(G);at.position.setFromMatrixPosition(G.matrixWorld),at.color.copy(H).multiplyScalar(lt),at.distance=j,at.coneCos=Math.cos(G.angle),at.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),at.decay=G.decay,i.spot[P]=at;let nt=G.shadow;if(G.map&&(i.spotLightMap[S]=G.map,S++,nt.updateMatrices(G),G.castShadow&&C++),i.spotLightMatrix[P]=nt.matrix,G.castShadow){let gt=e.get(G);gt.shadowIntensity=nt.intensity,gt.shadowBias=nt.bias,gt.shadowNormalBias=nt.normalBias,gt.shadowRadius=nt.radius,gt.shadowMapSize=nt.mapSize,i.spotShadow[P]=gt,i.spotShadowMap[P]=_t,k++}P++}else if(G.isRectAreaLight){let at=t.get(G);at.color.copy(H).multiplyScalar(lt),at.halfWidth.set(G.width*.5,0,0),at.halfHeight.set(0,G.height*.5,0),i.rectArea[D]=at,D++}else if(G.isPointLight){let at=t.get(G);if(at.color.copy(G.color).multiplyScalar(G.intensity),at.distance=G.distance,at.decay=G.decay,G.castShadow){let nt=G.shadow,gt=e.get(G);gt.shadowIntensity=nt.intensity,gt.shadowBias=nt.bias,gt.shadowNormalBias=nt.normalBias,gt.shadowRadius=nt.radius,gt.shadowMapSize=nt.mapSize,gt.shadowCameraNear=nt.camera.near,gt.shadowCameraFar=nt.camera.far,i.pointShadow[g]=gt,i.pointShadowMap[g]=_t,i.pointShadowMatrix[g]=G.shadow.matrix,I++}i.point[g]=at,g++}else if(G.isHemisphereLight){let at=t.get(G);at.skyColor.copy(G.color).multiplyScalar(lt),at.groundColor.copy(G.groundColor).multiplyScalar(lt),i.hemi[w]=at,w++}}D>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2):(i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;(F.sunLength!==x||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==P||F.rectAreaLength!==D||F.hemiLength!==w||F.numSunShadows!==_||F.numDirectionalShadows!==R||F.numPointShadows!==I||F.numSpotShadows!==k||F.numSpotMaps!==S||F.numLightProbes!==L)&&(i.sun.length=x,i.directional.length=p,i.spot.length=P,i.rectArea.length=D,i.point.length=g,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=I,i.pointShadowMap.length=I,i.pointShadowMatrix.length=I,i.spotShadow.length=k,i.spotShadowMap.length=k,i.spotLightMatrix.length=k+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=L,F.sunLength=x,F.directionalLength=p,F.pointLength=g,F.spotLength=P,F.rectAreaLength=D,F.hemiLength=w,F.numSunShadows=_,F.numDirectionalShadows=R,F.numPointShadows=I,F.numSpotShadows=k,F.numSpotMaps=S,F.numLightProbes=L,i.version=Xy++)}function c(h,f){let u=0,d=0,x=0,_=0,M=0,p=0,g=f.matrixWorldInverse;for(let P=0,D=h.length;P<D;P++){let w=h[P];if(w.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),u++}else if(w.isDirectionalLight){let R=i.directional[d];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(w.isSpotLight){let R=i.spot[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),_++}else if(w.isRectAreaLight){let R=i.rectArea[M];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),M++}else if(w.isPointLight){let R=i.point[x];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(g),x++}else if(w.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function dd(n){let t=new $y(n),e=[],i=[],s=[];function r(d){u.camera=d,e.length=0,i.length=0,s.length=0}function o(d){e.push(d)}function a(d){i.push(d)}function c(d){s.push(d)}function h(){t.setup(e)}function f(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:f,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function Yy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new dd(n),t.set(s,[a])):r>=o.length?(a=new dd(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jy=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jy=[new et(1,0,0),new et(-1,0,0),new et(0,1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1)],Ky=[new et(0,-1,0),new et(0,-1,0),new et(0,0,1),new et(0,0,-1),new et(0,-1,0),new et(0,-1,0)],pd=new Xe,Qr=new et,wh=new et;function Qy(n,t,e){let i=new kr,s=new re,r=new re,o=new He,a=new pa,c=new ma,h={},f=e.maxTextureSize,u={[Wi]:vn,[vn]:Wi,[Un]:Un},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Zy,fragmentShader:Jy}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let _=new Cn;_.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ne(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hr;let g=this.type;this.render=function(I,k,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;this.type===lf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hr);let C=n.getRenderTarget(),L=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ui),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let W=g!==this.type;W&&k.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=I.length;G<H;G++){let lt=I[G],j=lt.shadow;if(j===void 0){$t("WebGLShadowMap:",lt,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let _t=j.getFrameExtents();s.multiply(_t),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/_t.x),s.x=r.x*_t.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/_t.y),s.y=r.y*_t.y,j.mapSize.y=r.y));let at=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=at,j.map===null||W===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Ys){if(lt.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Sn(s.x,s.y,{format:Yi,type:Kn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),j.map.texture.name=lt.name+".shadowMap",j.map.depthTexture=new zi(s.x,s.y,jn),j.map.depthTexture.name=lt.name+".shadowMapDepth",j.map.depthTexture.format=ai,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn}else lt.isPointLight?(j.map=new yl(s.x),j.map.depthTexture=new fa(s.x,Jn)):(j.map=new Sn(s.x,s.y),j.map.depthTexture=new zi(s.x,s.y,Jn)),j.map.depthTexture.name=lt.name+".shadowMap",j.map.depthTexture.format=ai,this.type===Hr?(j.map.depthTexture.compareFunction=at?ml:pl,j.map.depthTexture.minFilter=Ze,j.map.depthTexture.magFilter=Ze):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=nn,j.map.depthTexture.magFilter=nn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let nt=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();lt.isPointLight!==!0&&j.updateMatrices(lt,S);for(let gt=0;gt<nt;gt++){let kt=j.getCamera(gt);if(lt.isPointLight){let zt=j.camera,pe=j.matrix,ie=lt.distance||zt.far;ie!==zt.far&&(zt.far=ie,zt.updateProjectionMatrix()),Qr.setFromMatrixPosition(lt.matrixWorld),zt.position.copy(Qr),wh.copy(zt.position),wh.add(jy[gt]),zt.up.copy(Ky[gt]),zt.lookAt(wh),zt.updateMatrixWorld(),pe.makeTranslation(-Qr.x,-Qr.y,-Qr.z),pd.multiplyMatrices(zt.projectionMatrix,zt.matrixWorldInverse),j._frustum.setFromProjectionMatrix(pd,zt.coordinateSystem,zt.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(j.map),n.clear());let zt=j.getViewport(gt);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),q.viewport(o)}i=j.getFrustum(gt),w(k,S,kt,lt,this.type)}j.isPointLightShadow!==!0&&this.type===Ys&&P(j,S),j.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(C,L,F)};function P(I,k){let S=t.update(M);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,x.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),I.mapPass===null?I.mapPass=new Sn(s.x,s.y,{format:Yi,type:Kn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),d.uniforms.shadow_pass.value=I.map.depthTexture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(k,null,S,d,M,null),x.uniforms.shadow_pass.value=I.mapPass.texture,x.uniforms.resolution.value.set(I.map.width,I.map.height),x.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(k,null,S,x,M,null)}function D(I,k,S,C){let L=null,F=S.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)L=F;else if(L=S.isPointLight===!0?c:a,n.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let q=L.uuid,W=k.uuid,G=h[q];G===void 0&&(G={},h[q]=G);let H=G[W];H===void 0&&(H=L.clone(),G[W]=H,k.addEventListener("dispose",R)),L=H}if(L.visible=k.visible,L.wireframe=k.wireframe,C===Ys?L.side=k.shadowSide!==null?k.shadowSide:k.side:L.side=k.shadowSide!==null?k.shadowSide:u[k.side],L.alphaMap=k.alphaMap,L.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,L.map=k.map,L.clipShadows=k.clipShadows,L.clippingPlanes=k.clippingPlanes,L.clipIntersection=k.clipIntersection,L.displacementMap=k.displacementMap,L.displacementScale=k.displacementScale,L.displacementBias=k.displacementBias,L.wireframeLinewidth=k.wireframeLinewidth,L.linewidth=k.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let q=n.properties.get(L);q.light=S}return L}function w(I,k,S,C,L){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&L===Ys)&&(!I.frustumCulled||I.intersectsFrustum(i))){I.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,I.matrixWorld);let W=t.update(I),G=I.material;if(Array.isArray(G)){let H=W.groups;for(let lt=0,j=H.length;lt<j;lt++){let _t=H[lt],at=G[_t.materialIndex];if(at&&at.visible){let nt=D(I,at,C,L);I.onBeforeShadow(n,I,k,S,W,nt,_t),n.renderBufferDirect(S,null,W,nt,I,_t),I.onAfterShadow(n,I,k,S,W,nt,_t)}}}else if(G.visible){let H=D(I,G,C,L);I.onBeforeShadow(n,I,k,S,W,H,null),n.renderBufferDirect(S,null,W,H,I,null),I.onAfterShadow(n,I,k,S,W,H,null)}}let q=I.children;for(let W=0,G=q.length;W<G;W++)w(q[W],k,S,C,L)}function R(I){I.target.removeEventListener("dispose",R);for(let S in h){let C=h[S],L=I.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}}function tv(n,t){function e(){let B=!1,Mt=new He,ut=null,wt=new He(0,0,0,0);return{setMask:function(Ct){ut!==Ct&&!B&&(n.colorMask(Ct,Ct,Ct,Ct),ut=Ct)},setLocked:function(Ct){B=Ct},setClear:function(Ct,yt,Vt,Ot,ve){ve===!0&&(Ct*=Ot,yt*=Ot,Vt*=Ot),Mt.set(Ct,yt,Vt,Ot),wt.equals(Mt)===!1&&(n.clearColor(Ct,yt,Vt,Ot),wt.copy(Mt))},reset:function(){B=!1,ut=null,wt.set(-1,0,0,0)}}}function i(){let B=!1,Mt=!1,ut=null,wt=null,Ct=null;return{setReversed:function(yt){if(Mt!==yt){let Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Mt=yt;let Ot=Ct;Ct=null,this.setClear(Ot)}},getReversed:function(){return Mt},setTest:function(yt){yt?xt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(yt){ut!==yt&&!B&&(n.depthMask(yt),ut=yt)},setFunc:function(yt){if(Mt&&(yt=Gf[yt]),wt!==yt){switch(yt){case Zo:n.depthFunc(n.NEVER);break;case Jo:n.depthFunc(n.ALWAYS);break;case jo:n.depthFunc(n.LESS);break;case Hs:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case Qo:n.depthFunc(n.GEQUAL);break;case ta:n.depthFunc(n.GREATER);break;case ea:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=yt}},setLocked:function(yt){B=yt},setClear:function(yt){Ct!==yt&&(Ct=yt,Mt&&(yt=1-yt),n.clearDepth(yt))},reset:function(){B=!1,ut=null,wt=null,Ct=null,Mt=!1}}}function s(){let B=!1,Mt=null,ut=null,wt=null,Ct=null,yt=null,Vt=null,Ot=null,ve=null;return{setTest:function(ge){B||(ge?xt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(ge){Mt!==ge&&!B&&(n.stencilMask(ge),Mt=ge)},setFunc:function(ge,mn,bn){(ut!==ge||wt!==mn||Ct!==bn)&&(n.stencilFunc(ge,mn,bn),ut=ge,wt=mn,Ct=bn)},setOp:function(ge,mn,bn){(yt!==ge||Vt!==mn||Ot!==bn)&&(n.stencilOp(ge,mn,bn),yt=ge,Vt=mn,Ot=bn)},setLocked:function(ge){B=ge},setClear:function(ge){ve!==ge&&(n.clearStencil(ge),ve=ge)},reset:function(){B=!1,Mt=null,ut=null,wt=null,Ct=null,yt=null,Vt=null,Ot=null,ve=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,h=new WeakMap,f={},u={},d={},x=new WeakMap,_=[],M=null,p=!1,g=null,P=null,D=null,w=null,R=null,I=null,k=null,S=new jt(0,0,0),C=0,L=!1,F=null,q=null,W=null,G=null,H=null,lt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,_t=0,at=n.getParameter(n.VERSION);at.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(at)[1]),j=_t>=1):at.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),j=_t>=2);let nt=null,gt={},kt=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),pe=new He().fromArray(kt),ie=new He().fromArray(zt);function oe(B,Mt,ut,wt){let Ct=new Uint8Array(4),yt=n.createTexture();n.bindTexture(B,yt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<ut;Vt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(Mt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Ct):n.texImage2D(Mt+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ct);return yt}let ct={};ct[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(n.DEPTH_TEST),o.setFunc(Hs),te(!1),Me(Bc),xt(n.CULL_FACE),ae(ui);function xt(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function Dt(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Wt(B,Mt){return d[B]!==Mt?(n.bindFramebuffer(B,Mt),d[B]=Mt,B===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=Mt),B===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Et(B,Mt){let ut=_,wt=!1;if(B){ut=x.get(Mt),ut===void 0&&(ut=[],x.set(Mt,ut));let Ct=B.textures;if(ut.length!==Ct.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Vt=Ct.length;yt<Vt;yt++)ut[yt]=n.COLOR_ATTACHMENT0+yt;ut.length=Ct.length,wt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ut)}function Yt(B){return M!==B?(n.useProgram(B),M=B,!0):!1}let Ce={[us]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[uf]:n.FUNC_REVERSE_SUBTRACT};Ce[ff]=n.MIN,Ce[df]=n.MAX;let Zt={[pf]:n.ZERO,[mf]:n.ONE,[gf]:n.SRC_COLOR,[Hc]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[_f]:n.DST_ALPHA,[xf]:n.ONE_MINUS_SRC_COLOR,[Wc]:n.ONE_MINUS_SRC_ALPHA,[bf]:n.ONE_MINUS_DST_COLOR,[yf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[wf]:n.ONE_MINUS_CONSTANT_COLOR,[Af]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function ae(B,Mt,ut,wt,Ct,yt,Vt,Ot,ve,ge){if(B===ui){p===!0&&(Dt(n.BLEND),p=!1);return}if(p===!1&&(xt(n.BLEND),p=!0),B!==cf){if(B!==g||ge!==L){if((P!==us||R!==us)&&(n.blendEquation(n.FUNC_ADD),P=us,R=us),ge)switch(B){case Zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zc:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",B);break}else switch(B){case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",B);break}D=null,w=null,I=null,k=null,S.set(0,0,0),C=0,g=B,L=ge}return}Ct=Ct||Mt,yt=yt||ut,Vt=Vt||wt,(Mt!==P||Ct!==R)&&(n.blendEquationSeparate(Ce[Mt],Ce[Ct]),P=Mt,R=Ct),(ut!==D||wt!==w||yt!==I||Vt!==k)&&(n.blendFuncSeparate(Zt[ut],Zt[wt],Zt[yt],Zt[Vt]),D=ut,w=wt,I=yt,k=Vt),(Ot.equals(S)===!1||ve!==C)&&(n.blendColor(Ot.r,Ot.g,Ot.b,ve),S.copy(Ot),C=ve),g=B,L=!1}function ye(B,Mt){B.side===Un?Dt(n.CULL_FACE):xt(n.CULL_FACE);let ut=B.side===vn;Mt&&(ut=!ut),te(ut),B.blending===Zs&&B.transparent===!1?ae(ui):ae(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let wt=B.stencilWrite;a.setTest(wt),wt&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(B){F!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),F=B)}function Me(B){B!==of?(xt(n.CULL_FACE),B!==q&&(B===Bc?n.cullFace(n.BACK):B===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),q=B}function Re(B){B!==W&&(j&&n.lineWidth(B),W=B)}function Oe(B,Mt,ut){B?(xt(n.POLYGON_OFFSET_FILL),(G!==Mt||H!==ut)&&(G=Mt,H=ut,o.getReversed()&&(Mt=-Mt),n.polygonOffset(Mt,ut))):Dt(n.POLYGON_OFFSET_FILL)}function Pe(B){B?xt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function De(B){B===void 0&&(B=n.TEXTURE0+lt-1),nt!==B&&(n.activeTexture(B),nt=B)}function X(B,Mt,ut){ut===void 0&&(nt===null?ut=n.TEXTURE0+lt-1:ut=nt);let wt=gt[ut];wt===void 0&&(wt={type:void 0,texture:void 0},gt[ut]=wt),(wt.type!==B||wt.texture!==Mt)&&(nt!==ut&&(n.activeTexture(ut),nt=ut),n.bindTexture(B,Mt||ct[B]),wt.type=B,wt.texture=Mt)}function fe(){let B=gt[nt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function U(){try{n.compressedTexImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function b(){try{n.texSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Z(){try{n.texSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function ht(){try{n.compressedTexSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function pt(){try{n.texStorage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function mt(){try{n.texStorage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function dt(){try{n.texImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function T(){try{n.texImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function O(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function J(B,Mt){u[B]!==Mt&&(n.pixelStorei(B,Mt),u[B]=Mt)}function Y(B){pe.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),pe.copy(B))}function rt(B){ie.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ie.copy(B))}function st(B,Mt){let ut=h.get(Mt);ut===void 0&&(ut=new WeakMap,h.set(Mt,ut));let wt=ut.get(B);wt===void 0&&(wt=n.getUniformBlockIndex(Mt,B.name),ut.set(B,wt))}function At(B,Mt){let wt=h.get(Mt).get(B);c.get(Mt)!==wt&&(n.uniformBlockBinding(Mt,wt,B.__bindingPointIndex),c.set(Mt,wt))}function vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},nt=null,gt={},d={},x=new WeakMap,_=[],M=null,p=!1,g=null,P=null,D=null,w=null,R=null,I=null,k=null,S=new jt(0,0,0),C=0,L=!1,F=null,q=null,W=null,G=null,H=null,pe.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Dt,bindFramebuffer:Wt,drawBuffers:Et,useProgram:Yt,setBlending:ae,setMaterial:ye,setFlipSided:te,setCullFace:Me,setLineWidth:Re,setPolygonOffset:Oe,setScissorTest:Pe,activeTexture:De,bindTexture:X,unbindTexture:fe,compressedTexImage2D:he,compressedTexImage3D:U,texImage2D:dt,texImage3D:T,pixelStorei:J,getParameter:O,updateUBOMapping:st,uniformBlockBinding:At,texStorage2D:pt,texStorage3D:mt,texSubImage2D:b,texSubImage3D:Z,compressedTexSubImage2D:K,compressedTexSubImage3D:ht,scissor:Y,viewport:rt,reset:vt}}function ev(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new re,f=new WeakMap,u=new Set,d,x=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,b){return _?new OffscreenCanvas(U,b):Cr("canvas")}function p(U,b,Z){let K=1,ht=he(U);if((ht.width>Z||ht.height>Z)&&(K=Z/Math.max(ht.width,ht.height)),K<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let pt=Math.floor(K*ht.width),mt=Math.floor(K*ht.height);d===void 0&&(d=M(pt,mt));let dt=b?M(pt,mt):d;return dt.width=pt,dt.height=mt,dt.getContext("2d").drawImage(U,0,0,pt,mt),$t("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+pt+"x"+mt+")."),dt}else return"data"in U&&$t("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function g(U){return U.generateMipmaps}function P(U){n.generateMipmap(U)}function D(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(U,b,Z,K,ht,pt=!1){if(U!==null){if(n[U]!==void 0)return n[U];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let mt;K&&(mt=t.get("EXT_texture_norm16"),mt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=b;if(b===n.RED&&(Z===n.FLOAT&&(dt=n.R32F),Z===n.HALF_FLOAT&&(dt=n.R16F),Z===n.UNSIGNED_BYTE&&(dt=n.R8),Z===n.UNSIGNED_SHORT&&mt&&(dt=mt.R16_EXT),Z===n.SHORT&&mt&&(dt=mt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.R8UI),Z===n.UNSIGNED_SHORT&&(dt=n.R16UI),Z===n.UNSIGNED_INT&&(dt=n.R32UI),Z===n.BYTE&&(dt=n.R8I),Z===n.SHORT&&(dt=n.R16I),Z===n.INT&&(dt=n.R32I)),b===n.RG&&(Z===n.FLOAT&&(dt=n.RG32F),Z===n.HALF_FLOAT&&(dt=n.RG16F),Z===n.UNSIGNED_BYTE&&(dt=n.RG8),Z===n.UNSIGNED_SHORT&&mt&&(dt=mt.RG16_EXT),Z===n.SHORT&&mt&&(dt=mt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RG16UI),Z===n.UNSIGNED_INT&&(dt=n.RG32UI),Z===n.BYTE&&(dt=n.RG8I),Z===n.SHORT&&(dt=n.RG16I),Z===n.INT&&(dt=n.RG32I)),b===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),Z===n.UNSIGNED_INT&&(dt=n.RGB32UI),Z===n.BYTE&&(dt=n.RGB8I),Z===n.SHORT&&(dt=n.RGB16I),Z===n.INT&&(dt=n.RGB32I)),b===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(dt=n.RGBA32UI),Z===n.BYTE&&(dt=n.RGBA8I),Z===n.SHORT&&(dt=n.RGBA16I),Z===n.INT&&(dt=n.RGBA32I)),b===n.RGB&&(Z===n.UNSIGNED_SHORT&&mt&&(dt=mt.RGB16_EXT),Z===n.SHORT&&mt&&(dt=mt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),b===n.RGBA){let T=pt?Tr:ue.getTransfer(ht);Z===n.FLOAT&&(dt=n.RGBA32F),Z===n.HALF_FLOAT&&(dt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(dt=T===Ae?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&mt&&(dt=mt.RGBA16_EXT),Z===n.SHORT&&mt&&(dt=mt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function R(U,b){let Z;return U?b===null||b===Jn||b===js?Z=n.DEPTH24_STENCIL8:b===jn?Z=n.DEPTH32F_STENCIL8:b===Js&&(Z=n.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Jn||b===js?Z=n.DEPTH_COMPONENT24:b===jn?Z=n.DEPTH_COMPONENT32F:b===Js&&(Z=n.DEPTH_COMPONENT16),Z}function I(U,b){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==nn&&U.minFilter!==Ze?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function k(U){let b=U.target;b.removeEventListener("dispose",k),C(b),b.isVideoTexture&&f.delete(b),b.isHTMLTexture&&u.delete(b)}function S(U){let b=U.target;b.removeEventListener("dispose",S),F(b)}function C(U){let b=i.get(U);if(b.__webglInit===void 0)return;let Z=U.source,K=x.get(Z);if(K){let ht=K[b.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&L(U),Object.keys(K).length===0&&x.delete(Z)}i.remove(U)}function L(U){let b=i.get(U);n.deleteTexture(b.__webglTexture);let Z=U.source,K=x.get(Z);delete K[b.__cacheKey],o.memory.textures--}function F(U){let b=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ht=0;ht<b.__webglFramebuffer[K].length;ht++)n.deleteFramebuffer(b.__webglFramebuffer[K][ht]);else n.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)n.deleteFramebuffer(b.__webglFramebuffer[K]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=U.textures;for(let K=0,ht=Z.length;K<ht;K++){let pt=i.get(Z[K]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),o.memory.textures--),i.remove(Z[K])}i.remove(U)}let q=0;function W(){q=0}function G(){return q}function H(U){q=U}function lt(){let U=q;return U>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,U}function j(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function _t(U,b){let Z=i.get(U);if(U.isVideoTexture&&X(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let K=U.image;if(K===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(Z,U,b);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+b)}function at(U,b){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Dt(Z,U,b);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+b)}function nt(U,b){let Z=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Dt(Z,U,b);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+b)}function gt(U,b){let Z=i.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&Z.__version!==U.version){Wt(Z,U,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+b)}let kt={[na]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},zt={[nn]:n.NEAREST,[Rf]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[Ze]:n.LINEAR,[Ia]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},pe={[Df]:n.NEVER,[Of]:n.ALWAYS,[Nf]:n.LESS,[pl]:n.LEQUAL,[Uf]:n.EQUAL,[ml]:n.GEQUAL,[kf]:n.GREATER,[Ff]:n.NOTEQUAL};function ie(U,b){if(b.type===jn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ze||b.magFilter===Ia||b.magFilter===Xr||b.magFilter===qi||b.minFilter===Ze||b.minFilter===Ia||b.minFilter===Xr||b.minFilter===qi)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,kt[b.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,kt[b.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,kt[b.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,zt[b.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,zt[b.minFilter]),b.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==Xr&&b.minFilter!==qi||b.type===jn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(U,b){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",k));let K=b.source,ht=x.get(K);ht===void 0&&(ht={},x.set(K,ht));let pt=j(b);if(pt!==U.__cacheKey){ht[pt]===void 0&&(ht[pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ht[pt].usedTimes++;let mt=ht[U.__cacheKey];mt!==void 0&&(ht[U.__cacheKey].usedTimes--,mt.usedTimes===0&&L(b)),U.__cacheKey=pt,U.__webglTexture=ht[pt].texture}return Z}function ct(U,b,Z){return Math.floor(Math.floor(U/Z)/b)}function xt(U,b,Z,K){let pt=U.updateRanges;if(pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,Z,K,b.data);else{pt.sort((J,Y)=>J.start-Y.start);let mt=0;for(let J=1;J<pt.length;J++){let Y=pt[mt],rt=pt[J],st=Y.start+Y.count,At=ct(rt.start,b.width,4),vt=ct(Y.start,b.width,4);rt.start<=st+1&&At===vt&&ct(rt.start+rt.count-1,b.width,4)===At?Y.count=Math.max(Y.count,rt.start+rt.count-Y.start):(++mt,pt[mt]=rt)}pt.length=mt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),T=e.getParameter(n.UNPACK_SKIP_PIXELS),O=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let J=0,Y=pt.length;J<Y;J++){let rt=pt[J],st=Math.floor(rt.start/4),At=Math.ceil(rt.count/4),vt=st%b.width,B=Math.floor(st/b.width),Mt=At,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,B),e.texSubImage2D(n.TEXTURE_2D,0,vt,B,Mt,ut,Z,K,b.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,T),e.pixelStorei(n.UNPACK_SKIP_ROWS,O)}}function Dt(U,b,Z){let K=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=n.TEXTURE_3D);let ht=oe(U,b),pt=b.source;e.bindTexture(K,U.__webglTexture,n.TEXTURE0+Z);let mt=i.get(pt);if(pt.version!==mt.__version||ht===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ut=ue.getPrimaries(ue.workingColorSpace),wt=b.colorSpace===Ei?null:ue.getPrimaries(b.colorSpace),Ct=b.colorSpace===Ei||ut===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let T=p(b.image,!1,s.maxTextureSize);T=fe(b,T);let O=r.convert(b.format,b.colorSpace),J=r.convert(b.type),Y=w(b.internalFormat,O,J,b.normalized,b.colorSpace,b.isVideoTexture);ie(K,b);let rt,st=b.mipmaps,At=b.isVideoTexture!==!0,vt=mt.__version===void 0||ht===!0,B=pt.dataReady,Mt=I(b,T);if(b.isDepthTexture)Y=R(b.format===$i,b.type),vt&&(At?e.texStorage2D(n.TEXTURE_2D,1,Y,T.width,T.height):e.texImage2D(n.TEXTURE_2D,0,Y,T.width,T.height,0,O,J,null));else if(b.isDataTexture)if(st.length>0){At&&vt&&e.texStorage2D(n.TEXTURE_2D,Mt,Y,st[0].width,st[0].height);for(let ut=0,wt=st.length;ut<wt;ut++)rt=st[ut],At?B&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,rt.width,rt.height,O,J,rt.data):e.texImage2D(n.TEXTURE_2D,ut,Y,rt.width,rt.height,0,O,J,rt.data);b.generateMipmaps=!1}else At?(vt&&e.texStorage2D(n.TEXTURE_2D,Mt,Y,T.width,T.height),B&&xt(b,T,O,J)):e.texImage2D(n.TEXTURE_2D,0,Y,T.width,T.height,0,O,J,T.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){At&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Y,st[0].width,st[0].height,T.depth);for(let ut=0,wt=st.length;ut<wt;ut++)if(rt=st[ut],b.format!==kn)if(O!==null)if(At){if(B)if(b.layerUpdates.size>0){let Ct=dh(rt.width,rt.height,b.format,b.type);for(let yt of b.layerUpdates){let Vt=rt.data.subarray(yt*Ct/rt.data.BYTES_PER_ELEMENT,(yt+1)*Ct/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,yt,rt.width,rt.height,1,O,Vt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,rt.width,rt.height,T.depth,O,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Y,rt.width,rt.height,T.depth,0,rt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,rt.width,rt.height,T.depth,O,J,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Y,rt.width,rt.height,T.depth,0,O,J,rt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{At&&vt&&e.texStorage2D(n.TEXTURE_2D,Mt,Y,st[0].width,st[0].height);for(let ut=0,wt=st.length;ut<wt;ut++)rt=st[ut],b.format!==kn?O!==null?At?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,rt.width,rt.height,O,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Y,rt.width,rt.height,0,rt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?B&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,rt.width,rt.height,O,J,rt.data):e.texImage2D(n.TEXTURE_2D,ut,Y,rt.width,rt.height,0,O,J,rt.data)}else if(b.isDataArrayTexture)if(At){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Mt,Y,T.width,T.height,T.depth),B)if(b.layerUpdates.size>0){let ut=dh(T.width,T.height,b.format,b.type);for(let wt of b.layerUpdates){let Ct=T.data.subarray(wt*ut/T.data.BYTES_PER_ELEMENT,(wt+1)*ut/T.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,T.width,T.height,1,O,J,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,O,J,T.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Y,T.width,T.height,T.depth,0,O,J,T.data);else if(b.isData3DTexture)At?(vt&&e.texStorage3D(n.TEXTURE_3D,Mt,Y,T.width,T.height,T.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,O,J,T.data)):e.texImage3D(n.TEXTURE_3D,0,Y,T.width,T.height,T.depth,0,O,J,T.data);else if(b.isFramebufferTexture){if(vt)if(At)e.texStorage2D(n.TEXTURE_2D,Mt,Y,T.width,T.height);else{let ut=T.width,wt=T.height;for(let Ct=0;Ct<Mt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,Y,ut,wt,0,O,J,null),ut>>=1,wt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ut=n.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),T.parentNode!==ut){ut.appendChild(T),u.add(b),ut.onpaint=wt=>{let Ct=wt.changedElements;for(let yt of u)Ct.includes(yt.image)&&(yt.needsUpdate=!0)},ut.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,T);else{let Ct=n.RGBA,yt=n.RGBA,Vt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ct,yt,Vt,T)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(At&&vt){let ut=he(st[0]);e.texStorage2D(n.TEXTURE_2D,Mt,Y,ut.width,ut.height)}for(let ut=0,wt=st.length;ut<wt;ut++)rt=st[ut],At?B&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,O,J,rt):e.texImage2D(n.TEXTURE_2D,ut,Y,O,J,rt);b.generateMipmaps=!1}else if(At){if(vt){let ut=he(T);e.texStorage2D(n.TEXTURE_2D,Mt,Y,ut.width,ut.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,O,J,T)}else e.texImage2D(n.TEXTURE_2D,0,Y,O,J,T);g(b)&&P(K),mt.__version=pt.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Wt(U,b,Z){if(b.image.length!==6)return;let K=oe(U,b),ht=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Z);let pt=i.get(ht);if(ht.version!==pt.__version||K===!0){e.activeTexture(n.TEXTURE0+Z);let mt=ue.getPrimaries(ue.workingColorSpace),dt=b.colorSpace===Ei?null:ue.getPrimaries(b.colorSpace),T=b.colorSpace===Ei||mt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let O=b.isCompressedTexture||b.image[0].isCompressedTexture,J=b.image[0]&&b.image[0].isDataTexture,Y=[];for(let yt=0;yt<6;yt++)!O&&!J?Y[yt]=p(b.image[yt],!0,s.maxCubemapSize):Y[yt]=J?b.image[yt].image:b.image[yt],Y[yt]=fe(b,Y[yt]);let rt=Y[0],st=r.convert(b.format,b.colorSpace),At=r.convert(b.type),vt=w(b.internalFormat,st,At,b.normalized,b.colorSpace),B=b.isVideoTexture!==!0,Mt=pt.__version===void 0||K===!0,ut=ht.dataReady,wt=I(b,rt);ie(n.TEXTURE_CUBE_MAP,b);let Ct;if(O){B&&Mt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,vt,rt.width,rt.height);for(let yt=0;yt<6;yt++){Ct=Y[yt].mipmaps;for(let Vt=0;Vt<Ct.length;Vt++){let Ot=Ct[Vt];b.format!==kn?st!==null?B?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Ot.width,Ot.height,st,Ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,vt,Ot.width,Ot.height,0,Ot.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,0,0,Ot.width,Ot.height,st,At,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt,vt,Ot.width,Ot.height,0,st,At,Ot.data)}}}else{if(Ct=b.mipmaps,B&&Mt){Ct.length>0&&wt++;let yt=he(Y[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,vt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(J){B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Y[yt].width,Y[yt].height,st,At,Y[yt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,Y[yt].width,Y[yt].height,0,st,At,Y[yt].data);for(let Vt=0;Vt<Ct.length;Vt++){let ve=Ct[Vt].image[yt].image;B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,ve.width,ve.height,st,At,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,vt,ve.width,ve.height,0,st,At,ve.data)}}else{B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,st,At,Y[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,vt,st,At,Y[yt]);for(let Vt=0;Vt<Ct.length;Vt++){let Ot=Ct[Vt];B?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,0,0,st,At,Ot.image[yt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Vt+1,vt,st,At,Ot.image[yt])}}}g(b)&&P(n.TEXTURE_CUBE_MAP),pt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Et(U,b,Z,K,ht,pt){let mt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),T=w(Z.internalFormat,mt,dt,Z.normalized,Z.colorSpace),O=i.get(b),J=i.get(Z);if(J.__renderTarget=b,!O.__hasExternalTextures){let Y=Math.max(1,b.width>>pt),rt=Math.max(1,b.height>>pt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,pt,T,Y,rt,b.depth,0,mt,dt,null):e.texImage2D(ht,pt,T,Y,rt,0,mt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),De(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,ht,J.__webglTexture,0,Pe(b)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,ht,J.__webglTexture,pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(U,b,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,U),b.depthBuffer){let K=b.depthTexture,ht=K&&K.isDepthTexture?K.type:null,pt=R(b.stencilBuffer,ht),mt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(b),pt,b.width,b.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(b),pt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,pt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,mt,n.RENDERBUFFER,U)}else{let K=b.textures;for(let ht=0;ht<K.length;ht++){let pt=K[ht],mt=r.convert(pt.format,pt.colorSpace),dt=r.convert(pt.type),T=w(pt.internalFormat,mt,dt,pt.normalized,pt.colorSpace);De(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe(b),T,b.width,b.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe(b),T,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,T,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(U,b,Z){let K=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=i.get(b.depthTexture);if(ht.__renderTarget=b,(!ht.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K){if(ht.__webglInit===void 0&&(ht.__webglInit=!0,b.depthTexture.addEventListener("dispose",k)),ht.__webglTexture===void 0){ht.__webglTexture=n.createTexture(),e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture),ie(n.TEXTURE_CUBE_MAP,b.depthTexture);let O=r.convert(b.depthTexture.format),J=r.convert(b.depthTexture.type),Y;b.depthTexture.format===ai?Y=n.DEPTH_COMPONENT24:b.depthTexture.format===$i&&(Y=n.DEPTH24_STENCIL8);for(let rt=0;rt<6;rt++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Y,b.width,b.height,0,O,J,null)}}else _t(b.depthTexture,0);let pt=ht.__webglTexture,mt=Pe(b),dt=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,T=b.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ai)De(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,dt,pt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,T,dt,pt,0);else if(b.depthTexture.format===$i)De(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,T,dt,pt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,T,dt,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(U){let b=i.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let K=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){let ht=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ht)};K.addEventListener("dispose",ht),b.__depthDisposeCallback=ht}b.__boundDepthTexture=K}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let K=0;K<6;K++)Ce(b.__webglFramebuffer[K],U,K);else{let K=U.texture.mipmaps;K&&K.length>0?Ce(b.__webglFramebuffer[0],U,0):Ce(b.__webglFramebuffer,U,0)}else if(Z){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=n.createRenderbuffer(),Yt(b.__webglDepthbuffer[K],U,!1);else{let ht=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,pt)}}else{let K=U.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Yt(b.__webglDepthbuffer,U,!1);else{let ht=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,pt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,b,Z){let K=i.get(U);b!==void 0&&Et(K.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Zt(U)}function ye(U){let b=U.texture,Z=i.get(U),K=i.get(b);U.addEventListener("dispose",S);let ht=U.textures,pt=U.isWebGLCubeRenderTarget===!0,mt=ht.length>1;if(mt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=b.version,o.memory.textures++),pt){Z.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[dt]=[];for(let T=0;T<b.mipmaps.length;T++)Z.__webglFramebuffer[dt][T]=n.createFramebuffer()}else Z.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)Z.__webglFramebuffer[dt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(mt)for(let dt=0,T=ht.length;dt<T;dt++){let O=i.get(ht[dt]);O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&De(U)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let dt=0;dt<ht.length;dt++){let T=ht[dt];Z.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[dt]);let O=r.convert(T.format,T.colorSpace),J=r.convert(T.type),Y=w(T.internalFormat,O,J,T.normalized,T.colorSpace,U.isXRRenderTarget===!0),rt=Pe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,Y,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Yt(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),ie(n.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let T=0;T<b.mipmaps.length;T++)Et(Z.__webglFramebuffer[dt][T],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,T);else Et(Z.__webglFramebuffer[dt],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);g(b)&&P(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let dt=0,T=ht.length;dt<T;dt++){let O=ht[dt],J=i.get(O),Y=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Y=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Y,J.__webglTexture),ie(Y,O),Et(Z.__webglFramebuffer,U,O,n.COLOR_ATTACHMENT0+dt,Y,0),g(O)&&P(Y)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),ie(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let T=0;T<b.mipmaps.length;T++)Et(Z.__webglFramebuffer[T],U,b,n.COLOR_ATTACHMENT0,dt,T);else Et(Z.__webglFramebuffer,U,b,n.COLOR_ATTACHMENT0,dt,0);g(b)&&P(dt),e.unbindTexture()}U.depthBuffer&&Zt(U)}function te(U){let b=U.textures;for(let Z=0,K=b.length;Z<K;Z++){let ht=b[Z];if(g(ht)){let pt=D(U),mt=i.get(ht).__webglTexture;e.bindTexture(pt,mt),P(pt),e.unbindTexture()}}}let Me=[],Re=[];function Oe(U){if(U.samples>0){if(De(U)===!1){let b=U.textures,Z=U.width,K=U.height,ht=n.COLOR_BUFFER_BIT,pt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=i.get(U),dt=b.length>1;if(dt)for(let O=0;O<b.length;O++)e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);let T=U.texture.mipmaps;T&&T.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let O=0;O<b.length;O++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,mt.__webglColorRenderbuffer[O]);let J=i.get(b[O]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,Z,K,0,0,Z,K,ht,n.NEAREST),c===!0&&(Me.length=0,Re.length=0,Me.push(n.COLOR_ATTACHMENT0+O),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&(Me.push(pt),Re.push(pt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let O=0;O<b.length;O++){e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,mt.__webglColorRenderbuffer[O]);let J=i.get(b[O]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.TEXTURE_2D,J,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&c){let b=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Pe(U){return Math.min(s.maxSamples,U.samples)}function De(U){let b=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function X(U){let b=o.render.frame;f.get(U)!==b&&(f.set(U,b),U.update())}function fe(U,b){let Z=U.colorSpace,K=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Ar&&Z!==Ei&&(ue.getTransfer(Z)===Ae?(K!==kn||ht!==Pn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",Z)),b}function he(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=W,this.getTextureUnits=G,this.setTextureUnits=H,this.setTexture2D=_t,this.setTexture2DArray=at,this.setTexture3D=nt,this.setTextureCube=gt,this.rebindTextures=ae,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function nv(n,t){function e(i,s=Ei){let r,o=ue.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Da)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Na)return n.UNSIGNED_SHORT_5_5_5_1;if(i===nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===th)return n.BYTE;if(i===eh)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===La)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Kn)return n.HALF_FLOAT;if(i===sh)return n.ALPHA;if(i===rh)return n.RGB;if(i===kn)return n.RGBA;if(i===ai)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===oh)return n.RED;if(i===Ua)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===ka)return n.RG_INTEGER;if(i===Fa)return n.RGBA_INTEGER;if(i===qr||i===$r||i===Yr||i===Zr)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oa||i===Ba||i===za||i===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Ha||i===Wa||i===Xa||i===qa||i===Jr||i===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Ha)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Xa)return r.COMPRESSED_R11_EAC;if(i===qa)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return r.COMPRESSED_RG11_EAC;if(i===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ya||i===Za||i===Ja||i===ja||i===Ka||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ya)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Za)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ja)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===el)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===il)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===rl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ol)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===cl||i===hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ll)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ul||i===fl||i===jr||i===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ul)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new dn({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Br(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dh=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,f=null,u=null,d=null,x=null,_=null,M=typeof XRWebGLBinding<"u",p=new Lh,g={},P=e.getContextAttributes(),D=null,w=null,R=[],I=[],k=new re,S=null,C=null,L=new un;L.viewport=new He;let F=new un;F.viewport=new He;let q=[L,F],W=new Ea,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let xt=R[ct];return xt===void 0&&(xt=new qs,R[ct]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ct){let xt=R[ct];return xt===void 0&&(xt=new qs,R[ct]=xt),xt.getGripSpace()},this.getHand=function(ct){let xt=R[ct];return xt===void 0&&(xt=new qs,R[ct]=xt),xt.getHandSpace()};function lt(ct){let xt=I.indexOf(ct.inputSource);if(xt===-1)return;let Dt=R[xt];Dt!==void 0&&(Dt.update(ct.inputSource,ct.frame,h||o),Dt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function j(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",_t);for(let ct=0;ct<R.length;ct++){let xt=I[ct];xt!==null&&(I[ct]=null,R[ct].disconnect(xt))}G=null,H=null,p.reset();for(let ct in g)delete g[ct];if(t.setRenderTarget(D),x=null,d=null,u=null,s=null,w=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(k.width,k.height,!1),C!==null){let ct=C.camera;ct.fov=C.fov,ct.zoom=C.zoom,ct.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return d!==null?d:x},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",j),s.addEventListener("inputsourceschange",_t),P.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(k),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Wt=null,Et=null;P.depth&&(Et=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=P.stencil?$i:ai,Wt=P.stencil?js:Jn);let Yt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Yt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Sn(d.textureWidth,d.textureHeight,{format:kn,type:Pn,depthTexture:new zi(d.textureWidth,d.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Dt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new Sn(x.framebufferWidth,x.framebufferHeight,{format:kn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),oe.setContext(s),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function _t(ct){for(let xt=0;xt<ct.removed.length;xt++){let Dt=ct.removed[xt],Wt=I.indexOf(Dt);Wt>=0&&(I[Wt]=null,R[Wt].disconnect(Dt))}for(let xt=0;xt<ct.added.length;xt++){let Dt=ct.added[xt],Wt=I.indexOf(Dt);if(Wt===-1){for(let Yt=0;Yt<R.length;Yt++)if(Yt>=I.length){I.push(Dt),Wt=Yt;break}else if(I[Yt]===null){I[Yt]=Dt,Wt=Yt;break}if(Wt===-1)break}let Et=R[Wt];Et&&Et.connect(Dt)}}let at=new et,nt=new et;function gt(ct,xt,Dt){at.setFromMatrixPosition(xt.matrixWorld),nt.setFromMatrixPosition(Dt.matrixWorld);let Wt=at.distanceTo(nt),Et=xt.projectionMatrix.elements,Yt=Dt.projectionMatrix.elements,Ce=Et[14]/(Et[10]-1),Zt=Et[14]/(Et[10]+1),ae=(Et[9]+1)/Et[5],ye=(Et[9]-1)/Et[5],te=(Et[8]-1)/Et[0],Me=(Yt[8]+1)/Yt[0],Re=Ce*te,Oe=Ce*Me,Pe=Wt/(-te+Me),De=Pe*-te;if(xt.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(De),ct.translateZ(Pe),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Et[10]===-1)ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let X=Ce+Pe,fe=Zt+Pe,he=Re-De,U=Oe+(Wt-De),b=ae*Zt/fe*X,Z=ye*Zt/fe*X;ct.projectionMatrix.makePerspective(he,U,b,Z,X,fe),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function kt(ct,xt){xt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(xt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let xt=ct.near,Dt=ct.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(Dt=p.depthFar)),W.near=F.near=L.near=xt,W.far=F.far=L.far=Dt,(G!==W.near||H!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),G=W.near,H=W.far),W.layers.mask=ct.layers.mask|6,L.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;let Wt=ct.parent,Et=W.cameras;kt(W,Wt);for(let Yt=0;Yt<Et.length;Yt++)kt(Et[Yt],Wt);Et.length===2?gt(W,L,F):W.projectionMatrix.copy(L.projectionMatrix),C===null&&ct.isPerspectiveCamera&&(C={camera:ct,fov:ct.fov,zoom:ct.zoom}),zt(ct,W,Wt)};function zt(ct,xt,Dt){Dt===null?ct.matrix.copy(xt.matrixWorld):(ct.matrix.copy(Dt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(xt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(xt.projectionMatrix),ct.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=ra*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&x===null))return c},this.setFoveation=function(ct){c=ct,d!==null&&(d.fixedFoveation=ct),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ct)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(ct){return g[ct]};let pe=null;function ie(ct,xt){if(f=xt.getViewerPose(h||o),_=xt,f!==null){let Dt=f.views;x!==null&&(t.setRenderTargetFramebuffer(w,x.framebuffer),t.setRenderTarget(w));let Wt=!1;Dt.length!==W.cameras.length&&(W.cameras.length=0,Wt=!0);for(let Zt=0;Zt<Dt.length;Zt++){let ae=Dt[Zt],ye=null;if(x!==null)ye=x.getViewport(ae);else{let Me=u.getViewSubImage(d,ae);ye=Me.viewport,Zt===0&&(t.setRenderTargetTextures(w,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(w))}let te=q[Zt];te===void 0&&(te=new un,te.layers.enable(Zt),te.viewport=new He,q[Zt]=te),te.matrix.fromArray(ae.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ae.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Zt===0&&(W.matrix.copy(te.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Wt===!0&&W.cameras.push(te)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=i.getBinding();let Zt=u.getDepthInformation(Dt[0]);Zt&&Zt.isValid&&Zt.texture&&p.init(Zt,s.renderState)}if(Et&&Et.includes("camera-access")&&M){t.state.unbindTexture(),u=i.getBinding();for(let Zt=0;Zt<Dt.length;Zt++){let ae=Dt[Zt].camera;if(ae){let ye=g[ae];ye||(ye=new Or,g[ae]=ye);let te=u.getCameraImage(ae);ye.sourceTexture=te}}}}for(let Dt=0;Dt<R.length;Dt++){let Wt=I[Dt],Et=R[Dt];Wt!==null&&Et!==void 0&&Et.update(Wt,xt,h||o)}pe&&pe(ct,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),_=null}let oe=new md;oe.setAnimationLoop(ie),this.setAnimationLoop=function(ct){pe=ct},this.dispose=function(){}}},rv=new Xe,bd=new Jt;bd.set(-1,0,0,0,1,0,0,0,1);function ov(n,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,hh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,P,D,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),f(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&x(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,P,D):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let P=t.get(g),D=P.envMap,w=P.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(w)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bd),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,P,D){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*P,p.scale.value=D*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function f(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function x(p,g,P){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=P.texture,p.transmissionSamplerSize.value.set(P.width,P.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let P=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(P.matrixWorld),p.nearDistance.value=P.shadow.camera.near,p.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function av(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,R){let I=R.program;i.uniformBlockBinding(w,I)}function h(w,R){let I=s[w.id];I===void 0&&(p(w),I=f(w),s[w.id]=I,w.addEventListener("dispose",P));let k=R.program;i.updateUBOMapping(w,k);let S=t.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function f(w){let R=u();w.__bindingPointIndex=R;let I=n.createBuffer(),k=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,k,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,I),I}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let R=s[w.id],I=w.uniforms,k=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let S=0,C=I.length;S<C;S++){let L=I[S];if(Array.isArray(L))for(let F=0,q=L.length;F<q;F++)x(L[F],S,F,k);else x(L,S,0,k)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function x(w,R,I,k){if(M(w,R,I,k)===!0){let S=w.__offset,C=w.value;if(Array.isArray(C)){let L=0;for(let F=0;F<C.length;F++){let q=C[F],W=g(q);_(q,w.__data,L),typeof q!="number"&&typeof q!="boolean"&&!q.isMatrix3&&!ArrayBuffer.isView(q)&&(L+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(C,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function _(w,R,I){typeof w=="number"||typeof w=="boolean"?R[0]=w:w.isMatrix3?(R[0]=w.elements[0],R[1]=w.elements[1],R[2]=w.elements[2],R[3]=0,R[4]=w.elements[3],R[5]=w.elements[4],R[6]=w.elements[5],R[7]=0,R[8]=w.elements[6],R[9]=w.elements[7],R[10]=w.elements[8],R[11]=0):ArrayBuffer.isView(w)?R.set(new w.constructor(w.buffer,w.byteOffset,R.length)):w.toArray(R,I)}function M(w,R,I,k){let S=w.value,C=R+"_"+I;if(k[C]===void 0)return typeof S=="number"||typeof S=="boolean"?k[C]=S:ArrayBuffer.isView(S)?k[C]=S.slice():k[C]=S.clone(),!0;{let L=k[C];if(typeof S=="number"||typeof S=="boolean"){if(L!==S)return k[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(L.equals(S)===!1)return L.copy(S),!0}}return!1}function p(w){let R=w.uniforms,I=0,k=16;for(let C=0,L=R.length;C<L;C++){let F=Array.isArray(R[C])?R[C]:[R[C]];for(let q=0,W=F.length;q<W;q++){let G=F[q],H=Array.isArray(G.value)?G.value:[G.value];for(let lt=0,j=H.length;lt<j;lt++){let _t=H[lt],at=g(_t),nt=I%k,gt=nt%at.boundary,kt=nt+gt;I+=gt,kt!==0&&k-kt<at.storage&&(I+=k-kt),G.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=I,I+=at.storage}}}let S=I%k;return S>0&&(I+=k-S),w.__size=I,w.__cache={},this}function g(w){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",w),R}function P(w){let R=w.target;R.removeEventListener("dispose",P);let I=o.indexOf(R.__bindingPointIndex);o.splice(I,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function D(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:h,dispose:D}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function cv(){return fi===null&&(fi=new ua(lv,16,16,Yi,Kn),fi.name="DFG_LUT",fi.minFilter=Ze,fi.magFilter=Ze,fi.wrapS=oi,fi.wrapT=oi,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var vl=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:x=Pn}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let M=x,p=new Set([Fa,ka,Ua]),g=new Set([Pn,Jn,Js,js,Da,Na]),P=new Uint32Array(4),D=new Int32Array(4),w=new et,R=null,I=null,k=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,F=!1,q=null,W=null,G=null,H=null;this._outputColorSpace=Ge;let lt=0,j=0,_t=null,at=-1,nt=null,gt=new He,kt=new He,zt=null,pe=new jt(0),ie=0,oe=e.width,ct=e.height,xt=1,Dt=null,Wt=null,Et=new He(0,0,oe,ct),Yt=new He(0,0,oe,ct),Ce=!1,Zt=new kr,ae=!1,ye=!1,te=new Xe,Me=new et,Re=new He,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function De(){return _t===null?xt:1}let X=i;function fe(E,$){return e.getContext(E,$)}let he,U,b,Z,K,ht,pt,mt,dt,T,O,J,Y,rt,st,At,vt,B,Mt,ut,wt,Ct,yt;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",ge,!1),e.addEventListener("webglcontextcreationerror",mn,!1),X===null){let $="webgl2";if(X=fe($,E),X===null)throw fe($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),qt("WebGLRenderer: "+E.message),E}function Vt(){he=new g_(X),he.init(),wt=new nv(X,he),U=new o_(X,he,t,wt),b=new tv(X,he),U.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),W=X.createFramebuffer(),G=X.createFramebuffer(),H=X.createFramebuffer(),Z=new y_(X),K=new zy,ht=new ev(X,he,b,K,U,wt,Z),pt=new m_(L),mt=new b0(X),Ct=new s_(X,mt),dt=new x_(X,mt,Z,Ct),T=new b_(X,dt,mt,Ct,Z),B=new v_(X,U,ht),st=new a_(K),O=new By(L,pt,he,U,Ct,st),J=new ov(L,K),Y=new Gy,rt=new Yy(he),vt=new i_(L,pt,b,T,_,c),At=new Qy(L,T,U),yt=new av(X,Z,U,b),Mt=new r_(X,he,Z),ut=new __(X,he,Z),Z.programs=O.programs,L.capabilities=U,L.extensions=he,L.properties=K,L.renderLists=Y,L.shadowMap=At,L.state=b,L.info=Z}M!==Pn&&(C=new S_(M,e.width,e.height,a,s,r));let Ot=new Dh(L,X);this.xr=Ot,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let E=he.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=he.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E!==void 0&&(xt=E,this.setSize(oe,ct,!1))},this.getSize=function(E){return E.set(oe,ct)},this.setSize=function(E,$,ot=!0){if(Ot.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,ct=$,e.width=Math.floor(E*xt),e.height=Math.floor($*xt),ot===!0&&(e.style.width=E+"px",e.style.height=$+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,$)},this.getDrawingBufferSize=function(E){return E.set(oe*xt,ct*xt).floor()},this.setDrawingBufferSize=function(E,$,ot){oe=E,ct=$,xt=ot,e.width=Math.floor(E*ot),e.height=Math.floor($*ot),this.setViewport(0,0,E,$)},this.setEffects=function(E){if(M===Pn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let $=0;$<E.length;$++)if(E[$].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(gt)},this.getViewport=function(E){return E.copy(Et)},this.setViewport=function(E,$,ot,tt){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,$,ot,tt),b.viewport(gt.copy(Et).multiplyScalar(xt).round())},this.getScissor=function(E){return E.copy(Yt)},this.setScissor=function(E,$,ot,tt){E.isVector4?Yt.set(E.x,E.y,E.z,E.w):Yt.set(E,$,ot,tt),b.scissor(kt.copy(Yt).multiplyScalar(xt).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){b.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){Dt=E},this.setTransparentSort=function(E){Wt=E},this.getClearColor=function(E){return E.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(E=!0,$=!0,ot=!0){let tt=0;if(E){let Q=!1;if(_t!==null){let Pt=_t.texture.format;Q=p.has(Pt)}if(Q){let Pt=_t.texture.type,Nt=g.has(Pt),Rt=vt.getClearColor(),Ut=vt.getClearAlpha(),Bt=Rt.r,Qt=Rt.g,se=Rt.b;Nt?(P[0]=Bt,P[1]=Qt,P[2]=se,P[3]=Ut,X.clearBufferuiv(X.COLOR,0,P)):(D[0]=Bt,D[1]=Qt,D[2]=se,D[3]=Ut,X.clearBufferiv(X.COLOR,0,D))}else tt|=X.COLOR_BUFFER_BIT}$&&(tt|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&X.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),q=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",ge,!1),e.removeEventListener("webglcontextcreationerror",mn,!1),vt.dispose(),Y.dispose(),rt.dispose(),K.dispose(),pt.dispose(),T.dispose(),Ct.dispose(),yt.dispose(),O.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",_i),Ot.removeEventListener("sessionend",_s),Mn.stop()};function ve(E){E.preventDefault(),Rr("WebGLRenderer: Context Lost."),F=!0}function ge(){Rr("WebGLRenderer: Context Restored."),F=!1;let E=Z.autoReset,$=At.enabled,ot=At.autoUpdate,tt=At.needsUpdate,Q=At.type;Vt(),Z.autoReset=E,At.enabled=$,At.autoUpdate=ot,At.needsUpdate=tt,At.type=Q}function mn(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function bn(E){let $=E.target;$.removeEventListener("dispose",bn),Fl($)}function Fl(E){Ol(E),K.remove(E)}function Ol(E){let $=K.get(E).programs;$!==void 0&&($.forEach(function(ot){O.releaseProgram(ot)}),E.isShaderMaterial&&O.releaseShaderCache(E))}this.renderBufferDirect=function(E,$,ot,tt,Q,Pt){$===null&&($=Oe);let Nt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Rt=Bl(E,$,ot,tt,Q);b.setMaterial(tt,Nt);let Ut=ot.index,Bt=1;if(tt.wireframe===!0){if(Ut=dt.getWireframeAttribute(ot),Ut===void 0)return;Bt=2}let Qt=ot.drawRange,se=ot.attributes.position,Ft=Qt.start*Bt,Xt=(Qt.start+Qt.count)*Bt;Pt!==null&&(Ft=Math.max(Ft,Pt.start*Bt),Xt=Math.min(Xt,(Pt.start+Pt.count)*Bt)),Ut!==null?(Ft=Math.max(Ft,0),Xt=Math.min(Xt,Ut.count)):se!=null&&(Ft=Math.max(Ft,0),Xt=Math.min(Xt,se.count));let Ve=Xt-Ft;if(Ve<0||Ve===1/0)return;Ct.setup(Q,tt,Rt,ot,Ut);let Te,xe=Mt;if(Ut!==null&&(Te=mt.get(Ut),xe=ut,xe.setIndex(Te)),Q.isMesh)tt.wireframe===!0?(b.setLineWidth(tt.wireframeLinewidth*De()),xe.setMode(X.LINES)):xe.setMode(X.TRIANGLES);else if(Q.isLine){let Ee=tt.linewidth;Ee===void 0&&(Ee=1),b.setLineWidth(Ee*De()),Q.isLineSegments?xe.setMode(X.LINES):Q.isLineLoop?xe.setMode(X.LINE_LOOP):xe.setMode(X.LINE_STRIP)}else Q.isPoints?xe.setMode(X.POINTS):Q.isSprite&&xe.setMode(X.TRIANGLES);if(Q.isBatchedMesh)if(he.get("WEBGL_multi_draw"))xe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Ee=Q._multiDrawStarts,It=Q._multiDrawCounts,tn=Q._multiDrawCount,le=Ut?mt.get(Ut).bytesPerElement:1,We=K.get(tt).currentProgram.getUniforms();for(let gn=0;gn<tn;gn++)We.setValue(X,"_gl_DrawID",gn),xe.render(Ee[gn]/le,It[gn])}else if(Q.isInstancedMesh)xe.renderInstances(Ft,Ve,Q.count);else if(ot.isInstancedBufferGeometry){let Ee=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,It=Math.min(ot.instanceCount,Ee);xe.renderInstances(Ft,Ve,It)}else xe.render(Ft,Ve)};function Ri(E,$,ot,tt){q!==null&&E.isNodeMaterial&&q.setObject(tt,E),ae===!0&&st.setState(E,ot,!1),E.transparent===!0&&E.side===Un&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,zn(E,$,tt),E.side=Wi,E.needsUpdate=!0,zn(E,$,tt),E.side=Un):zn(E,$,tt)}this.compile=function(E,$,ot=null){ot===null&&(ot=E),q!==null&&q.renderStart(E,$,ot),I=rt.get(ot),I.init($),S.push(I),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),E!==ot&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test($.layers)&&(I.pushLight(Q),Q.castShadow&&I.pushShadow(Q))}),I.setupLights(),q!==null&&q.updateLights(I.state.lightsArray),ye=this.localClippingEnabled,ae=st.init(this.clippingPlanes,ye),ae===!0&&st.setGlobalState(this.clippingPlanes,$),q!==null&&At.render(I.state.shadowsArray,ot,$);let tt=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pt=Q.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){let Rt=Pt[Nt];Ri(Rt,ot,$,Q),tt.add(Rt)}else Ri(Pt,ot,$,Q),tt.add(Pt)}),I=S.pop(),q!==null&&q.renderEnd(),tt},this.compileAsync=function(E,$,ot=null){let tt=this.compile(E,$,ot);return new Promise(Q=>{function Pt(){if(tt.forEach(function(Nt){let Ut=K.get(Nt).currentProgram;(Ut===void 0||Ut.isReady())&&tt.delete(Nt)}),tt.size===0){Q(E);return}setTimeout(Pt,10)}he.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Pi=null;function uo(E){Pi&&Pi(E)}function _i(){Mn.stop()}function _s(){Mn.start()}let Mn=new md;Mn.setAnimationLoop(uo),typeof self<"u"&&Mn.setContext(self),this.setAnimationLoop=function(E){Pi=E,Ot.setAnimationLoop(E),E===null?Mn.stop():Mn.start()},Ot.addEventListener("sessionstart",_i),Ot.addEventListener("sessionend",_s),this.render=function(E,$){if($!==void 0&&$.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;q!==null&&q.renderStart(E,$);let ot=Ot.enabled===!0&&Ot.isPresenting===!0,tt=C!==null&&(_t===null||ot)&&C.begin(L,_t);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera($),$=Ot.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,$,_t),I=rt.get(E,S.length),I.init($),I.state.textureUnits=ht.getTextureUnits(),S.push(I),te.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),Zt.setFromProjectionMatrix(te,$n,$.reversedDepth),ye=this.localClippingEnabled,ae=st.init(this.clippingPlanes,ye),R=Y.get(E,k.length),R.init(),k.push(R),Ot.enabled===!0&&Ot.isPresenting===!0){let Nt=L.xr.getDepthSensingMesh();Nt!==null&&ys(Nt,$,-1/0,L.sortObjects)}ys(E,$,0,L.sortObjects),R.finish(),q!==null&&q.updateLights(I.state.lightsArray),L.sortObjects===!0&&R.sort(Dt,Wt),Pe=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Pe&&vt.addToRenderList(R,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&st.beginShadows();let Q=I.state.shadowsArray;if(At.render(Q,E,$),ae===!0&&st.endShadows(),(tt&&C.hasRenderPass())===!1){let Nt=R.opaque,Rt=R.transmissive;if(I.setupLights(),$.isArrayCamera){let Ut=$.cameras;if(Rt.length>0)for(let Bt=0,Qt=Ut.length;Bt<Qt;Bt++){let se=Ut[Bt];$e(Nt,Rt,E,se)}Pe&&vt.render(E);for(let Bt=0,Qt=Ut.length;Bt<Qt;Bt++){let se=Ut[Bt];vs(R,E,se,se.viewport)}}else Rt.length>0&&$e(Nt,Rt,E,$),Pe&&vt.render(E),vs(R,E,$)}_t!==null&&j===0&&(ht.updateMultisampleRenderTarget(_t),ht.updateRenderTargetMipmap(_t)),tt&&C.end(L),E.isScene===!0&&E.onAfterRender(L,E,$),Ct.resetDefaultState(),at=-1,nt=null,S.pop(),S.length>0?(I=S[S.length-1],ht.setTextureUnits(I.state.textureUnits),ae===!0&&st.setGlobalState(L.clippingPlanes,I.state.camera)):I=null,k.pop(),k.length>0?R=k[k.length-1]:R=null,q!==null&&q.renderEnd()};function ys(E,$,ot,tt){if(E.visible===!1)return;if(E.layers.test($.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update($);else if(E.isLightProbeGrid)I.pushLightProbeGrid(E);else if(E.isLight)I.pushLight(E),E.castShadow&&I.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Zt)){tt&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);let Nt=T.update(E),Rt=E.material;Rt.visible&&R.push(E,Nt,Rt,ot,Re.z,null,$)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Zt))){let Nt=T.update(E),Rt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Re.copy(Nt.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(Rt)){let Ut=Nt.groups;for(let Bt=0,Qt=Ut.length;Bt<Qt;Bt++){let se=Ut[Bt],Ft=Rt[se.materialIndex];Ft&&Ft.visible&&R.push(E,Nt,Ft,ot,Re.z,se,$)}}else Rt.visible&&R.push(E,Nt,Rt,ot,Re.z,null,$)}}let Pt=E.children;for(let Nt=0,Rt=Pt.length;Nt<Rt;Nt++)ys(Pt[Nt],$,ot,tt)}function vs(E,$,ot,tt){let{opaque:Q,transmissive:Pt,transparent:Nt}=E;I.setupLightsView(ot),ae===!0&&st.setGlobalState(L.clippingPlanes,ot),tt&&b.viewport(gt.copy(tt)),Q.length>0&&bs(Q,$,ot),Pt.length>0&&bs(Pt,$,ot),Nt.length>0&&bs(Nt,$,ot),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function $e(E,$,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[tt.id]===void 0){let Ft=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[tt.id]=new Sn(1,1,{generateMipmaps:!0,type:Ft?Kn:Pn,minFilter:qi,samples:Math.max(4,U.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Pt=I.state.transmissionRenderTarget[tt.id],Nt=tt.viewport||gt;Pt.setSize(Nt.z*L.transmissionResolutionScale,Nt.w*L.transmissionResolutionScale);let Rt=L.getRenderTarget(),Ut=L.getActiveCubeFace(),Bt=L.getActiveMipmapLevel();L.setRenderTarget(Pt),L.getClearColor(pe),ie=L.getClearAlpha(),ie<1&&L.setClearColor(16777215,.5),L.clear(),Pe&&vt.render(ot);let Qt=L.toneMapping;L.toneMapping=Zn;let se=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),I.setupLightsView(tt),ae===!0&&st.setGlobalState(L.clippingPlanes,tt),bs(E,ot,tt),ht.updateMultisampleRenderTarget(Pt),ht.updateRenderTargetMipmap(Pt),he.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let Xt=0,Ve=$.length;Xt<Ve;Xt++){let Te=$[Xt],{object:xe,geometry:Ee,material:It,group:tn}=Te;if(It.side===Un&&xe.layers.test(tt.layers)){let le=It.side;It.side=vn,It.needsUpdate=!0,sn(xe,ot,tt,Ee,It,tn),It.side=le,It.needsUpdate=!0,Ft=!0}}Ft===!0&&(ht.updateMultisampleRenderTarget(Pt),ht.updateRenderTargetMipmap(Pt))}L.setRenderTarget(Rt,Ut,Bt),L.setClearColor(pe,ie),se!==void 0&&(tt.viewport=se),L.toneMapping=Qt}function bs(E,$,ot){let tt=$.isScene===!0?$.overrideMaterial:null;for(let Q=0,Pt=E.length;Q<Pt;Q++){let Nt=E[Q],{object:Rt,geometry:Ut,group:Bt}=Nt,Qt=Nt.material;Qt.allowOverride===!0&&tt!==null&&(Qt=tt),Rt.layers.test(ot.layers)&&sn(Rt,$,ot,Ut,Qt,Bt)}}function sn(E,$,ot,tt,Q,Pt){q!==null&&Q.isNodeMaterial&&q.setObject(E,Q),E.onBeforeRender(L,$,ot,tt,Q,Pt),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(L,$,ot,tt,E,Pt),Q.transparent===!0&&Q.side===Un&&Q.forceSinglePass===!1?(Q.side=vn,Q.needsUpdate=!0,L.renderBufferDirect(ot,$,tt,Q,E,Pt),Q.side=Wi,Q.needsUpdate=!0,L.renderBufferDirect(ot,$,tt,Q,E,Pt),Q.side=Un):L.renderBufferDirect(ot,$,tt,Q,E,Pt),E.onAfterRender(L,$,ot,tt,Q,Pt)}function zn(E,$,ot){$.isScene!==!0&&($=Oe);let tt=K.get(E),Q=I.state.lights,Pt=I.state.shadowsArray,Nt=Q.state.version,Rt=O.getParameters(E,Q.state,Pt,$,ot,I.state.lightProbeGridArray),Ut=O.getProgramCacheKey(Rt),Bt=tt.programs;tt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;tt.envMap=pt.get(E.envMap||tt.environment,Qt),tt.envMapRotation=tt.environment!==null&&E.envMap===null?$.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",bn),Bt=new Map,tt.programs=Bt);let se=Bt.get(Ut);if(se!==void 0){if(tt.currentProgram===se&&tt.lightsStateVersion===Nt)return fo(E,Rt),se}else Rt.uniforms=O.getUniforms(E),q!==null&&E.isNodeMaterial&&q.build(E,ot,Rt),E.onBeforeCompile(Rt,L),se=O.acquireProgram(Rt,Ut),Bt.set(Ut,se),tt.uniforms=Rt.uniforms;let Ft=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ft.clippingPlanes=st.uniform),fo(E,Rt),tt.needsLights=go(E),tt.lightsStateVersion=Nt,tt.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.lightProbe.value=Q.state.probe,Ft.sunLights.value=Q.state.sun,Ft.sunLightShadows.value=Q.state.sunShadow,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ft.sunShadowCascade.value=Q.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),tt.lightProbeGrid=I.state.lightProbeGridArray.length>0,tt.currentProgram=se,tt.uniformsList=null,se}function Ms(E){if(E.uniformsList===null){let $=E.currentProgram.getUniforms();E.uniformsList=tr.seqWithValue($.seq,E.uniforms)}return E.uniformsList}function fo(E,$){let ot=K.get(E);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function po(E,$){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;w.setFromMatrixPosition($.matrixWorld);for(let ot=0,tt=E.length;ot<tt;ot++){let Q=E[ot];if(Q.texture!==null&&Q.boundingBox.containsPoint(w))return Q}return null}function Bl(E,$,ot,tt,Q){$.isScene!==!0&&($=Oe),ht.resetTextureUnits();let Pt=$.fog,Nt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,Rt=_t===null?L.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:ue.workingColorSpace,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Bt=pt.get(tt.envMap||Nt,Ut),Qt=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,se=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ft=!!ot.morphAttributes.position,Xt=!!ot.morphAttributes.normal,Ve=!!ot.morphAttributes.color,Te=Zn;tt.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(Te=L.toneMapping);let xe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ee=xe!==void 0?xe.length:0,It=K.get(tt),tn=I.state.lights;if(ae===!0&&(ye===!0||E!==nt)){let ce=E===nt&&tt.id===at;st.setState(tt,E,ce)}let le=!1;tt.version===It.__version?(It.needsLights&&It.lightsStateVersion!==tn.state.version||It.outputColorSpace!==Rt||Q.isBatchedMesh&&It.batching===!1||!Q.isBatchedMesh&&It.batching===!0||Q.isBatchedMesh&&It.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&It.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&It.instancing===!1||!Q.isInstancedMesh&&It.instancing===!0||Q.isSkinnedMesh&&It.skinning===!1||!Q.isSkinnedMesh&&It.skinning===!0||Q.isInstancedMesh&&It.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&It.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&It.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&It.instancingMorph===!1&&Q.morphTexture!==null||It.envMap!==Bt||tt.fog===!0&&It.fog!==Pt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Qt||It.vertexTangents!==se||It.morphTargets!==Ft||It.morphNormals!==Xt||It.morphColors!==Ve||It.toneMapping!==Te||It.morphTargetsCount!==Ee||!!It.lightProbeGrid!=I.state.lightProbeGridArray.length>0)&&(le=!0):(le=!0,It.__version=tt.version);let We=It.currentProgram;le===!0&&(We=zn(tt,$,Q),q&&tt.isNodeMaterial&&q.onUpdateProgram(tt,We,It));let gn=!1,Vn=!1,yi=!1,_e=We.getUniforms(),ze=It.uniforms;if(b.useProgram(We.program)&&(gn=!0,Vn=!0,yi=!0),tt.id!==at&&(at=tt.id,Vn=!0),It.needsLights){let ce=po(I.state.lightProbeGridArray,Q);It.lightProbeGrid!==ce&&(It.lightProbeGrid=ce,Vn=!0)}if(gn||nt!==E){b.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(X,"projectionMatrix",E.projectionMatrix),_e.setValue(X,"viewMatrix",E.matrixWorldInverse);let In=_e.map.cameraPosition;In!==void 0&&In.setValue(X,Me.setFromMatrixPosition(E.matrixWorld)),U.logarithmicDepthBuffer&&_e.setValue(X,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&_e.setValue(X,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Vn=!0,yi=!0)}if(It.needsLights&&(tn.state.sunShadowMap.length>0&&_e.setValue(X,"sunShadowMap",tn.state.sunShadowMap,ht),tn.state.directionalShadowMap.length>0&&_e.setValue(X,"directionalShadowMap",tn.state.directionalShadowMap,ht),tn.state.spotShadowMap.length>0&&_e.setValue(X,"spotShadowMap",tn.state.spotShadowMap,ht),tn.state.pointShadowMap.length>0&&_e.setValue(X,"pointShadowMap",tn.state.pointShadowMap,ht)),Q.isSkinnedMesh){_e.setOptional(X,Q,"bindMatrix"),_e.setOptional(X,Q,"bindMatrixInverse");let ce=Q.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),_e.setValue(X,"boneTexture",ce.boneTexture,ht))}Q.isBatchedMesh&&(_e.setOptional(X,Q,"batchingTexture"),_e.setValue(X,"batchingTexture",Q._matricesTexture,ht),_e.setOptional(X,Q,"batchingIdTexture"),_e.setValue(X,"batchingIdTexture",Q._indirectTexture,ht),_e.setOptional(X,Q,"batchingColorTexture"),Q._colorsTexture!==null&&_e.setValue(X,"batchingColorTexture",Q._colorsTexture,ht));let ei=ot.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&B.update(Q,ot,We),(Vn||It.receiveShadow!==Q.receiveShadow)&&(It.receiveShadow=Q.receiveShadow,_e.setValue(X,"receiveShadow",Q.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&(ze.envMapIntensity.value=$.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=cv()),Vn){if(_e.setValue(X,"toneMappingExposure",L.toneMappingExposure),It.needsLights&&mo(ze,yi),Pt&&tt.fog===!0&&J.refreshFogUniforms(ze,Pt),J.refreshMaterialUniforms(ze,tt,xt,ct,I.state.transmissionRenderTarget[E.id]),It.needsLights&&It.lightProbeGrid){let ce=It.lightProbeGrid;ze.probesSH.value=ce.texture,ze.probesMin.value.copy(ce.boundingBox.min),ze.probesMax.value.copy(ce.boundingBox.max),ze.probesResolution.value.copy(ce.resolution)}tr.upload(X,Ms(It),ze,ht)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(tr.upload(X,Ms(It),ze,ht),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&_e.setValue(X,"center",Q.center),_e.setValue(X,"modelViewMatrix",Q.modelViewMatrix),_e.setValue(X,"normalMatrix",Q.normalMatrix),_e.setValue(X,"modelMatrix",Q.matrixWorld),tt.uniformsGroups!==void 0){let ce=tt.uniformsGroups;for(let In=0,ni=ce.length;In<ni;In++){let Le=ce[In];yt.update(Le,We),yt.bind(Le,We)}}return We}function mo(E,$){E.ambientLightColor.needsUpdate=$,E.lightProbe.needsUpdate=$,E.sunLights.needsUpdate=$,E.sunLightShadows.needsUpdate=$,E.directionalLights.needsUpdate=$,E.directionalLightShadows.needsUpdate=$,E.pointLights.needsUpdate=$,E.pointLightShadows.needsUpdate=$,E.spotLights.needsUpdate=$,E.spotLightShadows.needsUpdate=$,E.rectAreaLights.needsUpdate=$,E.hemisphereLights.needsUpdate=$}function go(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(E,$,ot){let tt=K.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),K.get(E.texture).__webglTexture=$,K.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,$){let ot=K.get(E);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(E,$=0,ot=0){_t=E,lt=$,j=ot;let tt=null,Q=!1,Pt=!1;if(E){let Rt=K.get(E);if(Rt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(X.FRAMEBUFFER,Rt.__webglFramebuffer),gt.copy(E.viewport),kt.copy(E.scissor),zt=E.scissorTest,b.viewport(gt),b.scissor(kt),b.setScissorTest(zt),at=-1;return}else if(Rt.__webglFramebuffer===void 0)ht.setupRenderTarget(E);else if(Rt.__hasExternalTextures)ht.rebindTextures(E,K.get(E.texture).__webglTexture,K.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Rt.__boundDepthTexture!==Qt){if(Qt!==null&&K.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Pt=!0);let Bt=K.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[$])?tt=Bt[$][ot]:tt=Bt[$],Q=!0):E.samples>0&&ht.useMultisampledRTT(E)===!1?tt=K.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?tt=Bt[ot]:tt=Bt,gt.copy(E.viewport),kt.copy(E.scissor),zt=E.scissorTest}else gt.copy(Et).multiplyScalar(xt).floor(),kt.copy(Yt).multiplyScalar(xt).floor(),zt=Ce;if(ot!==0&&(tt=W),b.bindFramebuffer(X.FRAMEBUFFER,tt)&&b.drawBuffers(E,tt),b.viewport(gt),b.scissor(kt),b.setScissorTest(zt),Q){let Rt=K.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Rt.__webglTexture,ot)}else if(Pt){let Rt=$;for(let Ut=0;Ut<E.textures.length;Ut++){let Bt=K.get(E.textures[Ut]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ut,Bt.__webglTexture,ot,Rt)}}else if(E!==null&&ot!==0){let Rt=K.get(E.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Rt.__webglTexture,ot)}at=-1};function Be(E){let $=K.get(E);return($.__readFormat!==E.format||$.__readType!==E.type)&&($.__readFormat=E.format,$.__readType=E.type,$.__formatReadable=U.textureFormatReadable(E.format),$.__typeReadable=U.textureTypeReadable(E.type)),$}this.readRenderTargetPixels=function(E,$,ot,tt,Q,Pt,Nt,Rt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=K.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut){b.bindFramebuffer(X.FRAMEBUFFER,Ut);try{let Bt=E.textures[Rt],Qt=Bt.format,se=Bt.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let Ft=Be(Bt);if(Ft.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=E.width-tt&&ot>=0&&ot<=E.height-Q&&X.readPixels($,ot,tt,Q,wt.convert(Qt),wt.convert(se),Pt)}finally{let Bt=_t!==null?K.get(_t).__webglFramebuffer:null;b.bindFramebuffer(X.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,$,ot,tt,Q,Pt,Nt,Rt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=K.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Ut)if($>=0&&$<=E.width-tt&&ot>=0&&ot<=E.height-Q){b.bindFramebuffer(X.FRAMEBUFFER,Ut);let Bt=E.textures[Rt],Qt=Bt.format,se=Bt.type;E.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let Ft=Be(Bt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Xt),X.bufferData(X.PIXEL_PACK_BUFFER,Pt.byteLength,X.STREAM_READ),X.readPixels($,ot,tt,Q,wt.convert(Qt),wt.convert(se),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Ve=_t!==null?K.get(_t).__webglFramebuffer:null;b.bindFramebuffer(X.FRAMEBUFFER,Ve);let Te=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Vf(X,Te,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Xt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Pt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Xt),X.deleteSync(Te),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,$=null,ot=0){let tt=Math.pow(2,-ot),Q=Math.floor(E.image.width*tt),Pt=Math.floor(E.image.height*tt),Nt=$!==null?$.x:0,Rt=$!==null?$.y:0;ht.setTexture2D(E,0),X.copyTexSubImage2D(X.TEXTURE_2D,ot,0,0,Nt,Rt,Q,Pt),b.unbindTexture()},this.copyTextureToTexture=function(E,$,ot=null,tt=null,Q=0,Pt=0){let Nt,Rt,Ut,Bt,Qt,se,Ft,Xt,Ve,Te=E.isCompressedTexture?E.mipmaps[Pt]:E.image;if(ot!==null)Nt=ot.max.x-ot.min.x,Rt=ot.max.y-ot.min.y,Ut=ot.isBox3?ot.max.z-ot.min.z:1,Bt=ot.min.x,Qt=ot.min.y,se=ot.isBox3?ot.min.z:0;else{let ze=Math.pow(2,-Q);Nt=Math.floor(Te.width*ze),Rt=Math.floor(Te.height*ze),E.isDataArrayTexture?Ut=Te.depth:E.isData3DTexture?Ut=Math.floor(Te.depth*ze):Ut=1,Bt=0,Qt=0,se=0}tt!==null?(Ft=tt.x,Xt=tt.y,Ve=tt.z):(Ft=0,Xt=0,Ve=0);let xe=wt.convert($.format),Ee=wt.convert($.type),It;$.isData3DTexture?(ht.setTexture3D($,0),It=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ht.setTexture2DArray($,0),It=X.TEXTURE_2D_ARRAY):(ht.setTexture2D($,0),It=X.TEXTURE_2D),b.activeTexture(X.TEXTURE0),b.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),b.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),b.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);let tn=b.getParameter(X.UNPACK_ROW_LENGTH),le=b.getParameter(X.UNPACK_IMAGE_HEIGHT),We=b.getParameter(X.UNPACK_SKIP_PIXELS),gn=b.getParameter(X.UNPACK_SKIP_ROWS),Vn=b.getParameter(X.UNPACK_SKIP_IMAGES);b.pixelStorei(X.UNPACK_ROW_LENGTH,Te.width),b.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Te.height),b.pixelStorei(X.UNPACK_SKIP_PIXELS,Bt),b.pixelStorei(X.UNPACK_SKIP_ROWS,Qt),b.pixelStorei(X.UNPACK_SKIP_IMAGES,se);let yi=E.isDataArrayTexture||E.isData3DTexture,_e=$.isDataArrayTexture||$.isData3DTexture;if(E.isDepthTexture){let ze=K.get(E),ei=K.get($),ce=K.get(ze.__renderTarget),In=K.get(ei.__renderTarget);b.bindFramebuffer(X.READ_FRAMEBUFFER,ce.__webglFramebuffer),b.bindFramebuffer(X.DRAW_FRAMEBUFFER,In.__webglFramebuffer);for(let ni=0;ni<Ut;ni++)yi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,K.get(E).__webglTexture,Q,se+ni),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,K.get($).__webglTexture,Pt,Ve+ni)),X.blitFramebuffer(Bt,Qt,Nt,Rt,Ft,Xt,Nt,Rt,X.DEPTH_BUFFER_BIT,X.NEAREST);b.bindFramebuffer(X.READ_FRAMEBUFFER,null),b.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||K.has(E)){let ze=K.get(E),ei=K.get($);b.bindFramebuffer(X.READ_FRAMEBUFFER,G),b.bindFramebuffer(X.DRAW_FRAMEBUFFER,H);for(let ce=0;ce<Ut;ce++)yi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ze.__webglTexture,Q,se+ce):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ze.__webglTexture,Q),_e?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ei.__webglTexture,Pt,Ve+ce):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ei.__webglTexture,Pt),Q!==0?X.blitFramebuffer(Bt,Qt,Nt,Rt,Ft,Xt,Nt,Rt,X.COLOR_BUFFER_BIT,X.NEAREST):_e?X.copyTexSubImage3D(It,Pt,Ft,Xt,Ve+ce,Bt,Qt,Nt,Rt):X.copyTexSubImage2D(It,Pt,Ft,Xt,Bt,Qt,Nt,Rt);b.bindFramebuffer(X.READ_FRAMEBUFFER,null),b.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else _e?E.isDataTexture||E.isData3DTexture?X.texSubImage3D(It,Pt,Ft,Xt,Ve,Nt,Rt,Ut,xe,Ee,Te.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(It,Pt,Ft,Xt,Ve,Nt,Rt,Ut,xe,Te.data):X.texSubImage3D(It,Pt,Ft,Xt,Ve,Nt,Rt,Ut,xe,Ee,Te):E.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Pt,Ft,Xt,Nt,Rt,xe,Ee,Te.data):E.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Pt,Ft,Xt,Te.width,Te.height,xe,Te.data):X.texSubImage2D(X.TEXTURE_2D,Pt,Ft,Xt,Nt,Rt,xe,Ee,Te);b.pixelStorei(X.UNPACK_ROW_LENGTH,tn),b.pixelStorei(X.UNPACK_IMAGE_HEIGHT,le),b.pixelStorei(X.UNPACK_SKIP_PIXELS,We),b.pixelStorei(X.UNPACK_SKIP_ROWS,gn),b.pixelStorei(X.UNPACK_SKIP_IMAGES,Vn),Pt===0&&$.generateMipmaps&&X.generateMipmap(It),b.unbindTexture()},this.initRenderTarget=function(E){K.get(E).__webglFramebuffer===void 0&&ht.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ht.setTextureCube(E,0):E.isData3DTexture?ht.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ht.setTexture2DArray(E,0):ht.setTexture2D(E,0),b.unbindTexture()},this.resetState=function(){lt=0,j=0,_t=null,b.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var hv=["top","side","bottom"],uv={slab_bottom:1,slab_top:1,stairs:1},Md=[[0,.5,0,1,1,.5],[.5,.5,0,1,1,1],[0,.5,.5,1,1,1],[0,.5,0,.5,1,1]];function fv(n){return!n||!n.shape?null:n.shape==="slab_bottom"?[[0,0,0,1,.5,1]]:n.shape==="slab_top"?[[0,.5,0,1,1,1]]:n.shape==="stairs"?[[0,0,0,1,.5,1],Md[n.facing|0]]:n.shape==="pole"?[[.32,0,.32,.68,1,.68]]:null}function Sd(n){let t=n&&n.blocks||[],e=n&&n.items||[],i=new Array(256).fill(null),s=Object.create(null),r=[];for(let C of t){if(!C||typeof C.id!="string")throw new Error("block without id");if(!Number.isInteger(C.n)||C.n<0||C.n>255)throw new Error("bad n for "+C.id);if(i[C.n])throw new Error("duplicate n "+C.n+" ("+C.id+")");if(s[C.id])throw new Error("duplicate id "+C.id);let L=C.colors||{},F=Object.assign({solid:!0,transparent:!1,liquid:!1,emissive:!1,hardness:1,drops:"self",buy:null,maxStack:64,pattern:"plain",kind:"block"},C);if(F.placeable=F.n!==0&&!F.liquid,F.colors={top:L.top||"#888888",side:L.side||L.top||"#888888",bottom:L.bottom||L.top||"#888888"},F.opaque=F.solid&&!F.transparent&&!F.cutout&&!uv[F.shape],F.tile={},F.tileOf&&s[F.tileOf])F.tile=Object.assign({},s[F.tileOf].tile);else if(F.n!==0){let q={};for(let W of hv){let G=F.colors[W]+"|"+(F.pattern==="grass"||F.pattern==="log"||F.pattern==="lamp"||F.pattern==="table"||F.pattern==="stele"||F.pattern==="torch"||F.pattern==="bed"||F.pattern==="snow"||F.pattern==="lantern"||F.pattern==="bookshelf"||F.pattern==="hay"||F.pattern==="barrel"||F.pattern==="chest"||F.pattern==="farmland"?W:"");q[G]===void 0&&(q[G]=r.length,r.push({block:F.id,face:W,color:F.colors[W],pattern:F.pattern,accent:F.accent||null,top:F.colors.top})),F.tile[W]=q[G]}}i[F.n]=F,s[F.id]=F}if(!s.air)throw new Error("registry needs air");for(let C of e){if(s[C.id])throw new Error("duplicate id "+C.id);s[C.id]=Object.assign({kind:"item",placeable:!1,maxStack:64,buy:null},C)}for(let C in s){let L=s[C].drops;if(L&&L!=="self"&&!s[L])throw new Error(C+" drops unknown "+L)}let o=C=>(typeof C=="number"?i[C]:s[C])||null,a=new Uint8Array(256),c=new Uint8Array(256),h=new Uint8Array(256),f=new Uint8Array(256),u=new Uint8Array(256),d=new Uint8Array(256),x={torch:1,cross:2,small:3,carpet:4,slab_bottom:5,slab_top:6,stairs:7,ramp:8,pole:9},_=new Uint8Array(256),M=new Array(256).fill(null),p=new Uint8Array(256),g=new Uint8Array(256),P=new Uint8Array(256),D=new Uint8Array(256),w=new Uint8Array(256),R=new Int16Array(256).fill(-1),I=new Int16Array(256).fill(-1),k=new Int16Array(256).fill(-1);i.forEach((C,L)=>{C&&(p[L]=C.solid?1:0,g[L]=C.opaque?1:0,P[L]=C.transparent?1:0,D[L]=C.emissive?1:0,w[L]=C.liquid?1:0,a[L]=C.light!=null?C.light:C.emissive?15:0,c[L]=C.liquid?2:0,h[L]=x[C.shape]||0,f[L]=C.cutout?1:0,u[L]=+C.climbable||0,d[L]=C.plant?1:0,_[L]=C.facing|0,C.solid&&(M[L]=fv(C)),L&&(R[L]=C.tile.top,I[L]=C.tile.side,k[L]=C.tile.bottom))});let S=(n&&n.blueprints||[]).map(C=>Object.assign({kind:"blueprint"},C));return{blocks:i.filter(Boolean),items:e.map(C=>s[C.id]),blueprints:S,tiles:r,get:o,toolOf:C=>{let L=C&&s[C];return L&&L.kind==="item"&&L.tool&&typeof L.tool=="object"?L.tool:null},num:C=>{let L=s[C];if(!L||L.kind!=="block")throw new Error("no block "+C);return L.n},name:C=>{let L=o(C);return L?L.name_zh:String(C)},maxStack:C=>{let L=s[C];return L?L.maxStack:64},dropOf:C=>{let L=i[C];return!L||!L.drops?null:L.drops==="self"?L.id:L.drops},breakTime:C=>{let L=i[C];return!L||L.hardness<0?1/0:.25+L.hardness*.55},flat:{solid:p,opaque:g,trans:P,emit:D,liquid:w,tileTop:R,tileSide:I,tileBottom:k,lightEmit:a,attn:c,shape:h,cutout:f,climb:u,plant:d,facing:_,boxes:M}}}var Ci=n=>Math.floor(n/16);var Fn=(n,t,e)=>(t*16+e)*16+n;var ms=(n,t)=>n+","+t;function Nh(n,t,e){if(n=Math.floor(n),t=Math.floor(t),e=Math.floor(e),t<0||t>=64)return null;let i=Ci(n),s=Ci(e);return{cx:i,cz:s,i:Fn(n-i*16,t,e-s*16)}}function wd(n,t,e){let i=[];for(let s=-e;s<=e;s++)for(let r=-e;r<=e;r++){let o=r*r+s*s;o<=e*e+e&&i.push({cx:n+r,cz:t+s,d2:o})}return i.sort((s,r)=>s.d2-r.d2)}function Uh(n,t,e,i,s,r,o){let a=i/2,c=n-a,h=n+a,f=t,u=t+s,d=e-a,x=e+a,_=Math.floor(c),M=Math.floor(h-1e-6),p=Math.floor(f),g=Math.floor(u-1e-6),P=Math.floor(d),D=Math.floor(x-1e-6),w=!1;for(let R=p;R<=g;R++)for(let I=P;I<=D;I++)for(let k=_;k<=M;k++){let S=r(k,R,I);if(!S)continue;let C=S===!0?dv:S;for(let L of C){let F=k+L[0],q=R+L[1],W=I+L[2],G=k+L[3],H=R+L[4],lt=I+L[5];if(!(G<=c+1e-6||F>=h-1e-6||H<=f+1e-6||q>=u-1e-6||lt<=d+1e-6||W>=x-1e-6)){if(!o)return!0;w=!0,o.push([F,q,W,G,H,lt])}}}return w}var dv=[[0,0,0,1,1,1]],eo=(n,t,e,i,s,r)=>Uh(n,t,e,i,s,r,null),Ad=(n,t,e=.6,i=1.8)=>!eo(n.x,n.y,n.z,e,i,t);function Td(n,t,e,i,s={}){let r=s.w||.6,o=s.h||1.8,a=!!s.canStep,c=r/2,h=!1,f=0,u=Math.max(Math.abs(t.x),Math.abs(t.y),Math.abs(t.z))*e,d=Math.max(1,Math.ceil(u/.3)),x=e/d,_=[];for(let M=0;M<d;M++){let p=t.y*x;p&&(_.length=0,Uh(n.x,n.y+p,n.z,r,o,i,_)?(p<0?(n.y=Math.max(..._.map(g=>g[4])),h=!0):n.y=Math.min(..._.map(g=>g[1]))-o,t.y=0):n.y+=p);for(let g of["x","z"]){let P=t[g]*x;if(!P)continue;let D={x:n.x,y:n.y,z:n.z};if(D[g]+=P,_.length=0,!Uh(D.x,D.y,D.z,r,o,i,_)){n[g]=D[g];continue}if(a&&(h||s.grounded)){let R=Math.max(..._.map(I=>I[4]));if(R-n.y>0&&R-n.y<=1.01&&!eo(D.x,R,D.z,r,o,i)&&!eo(n.x,R,n.z,r,o,i)){f+=R-n.y,n.y=R,n[g]=D[g];continue}}let w=g==="x"?0:2;n[g]=P>0?Math.min(..._.map(R=>R[w]))-c-1e-4:Math.max(..._.map(R=>R[w+3]))+c+1e-4,eo(n.x,n.y,n.z,r,o,i)&&(n[g]=D[g]-P),t[g]=0}}return!h&&t.y<=0&&eo(n.x,n.y-.02,n.z,r,o,i)&&(h=!0),{onGround:h,stepped:f}}function pv(n,t,e,i,s,r){let o=[n.x,n.y,n.z],a=[t.x,t.y,t.z],c=null;for(let h of r){let f=[e+h[0],i+h[1],s+h[2]],u=[e+h[3],i+h[4],s+h[5]],d=0,x=1/0,_=-1,M=!0;for(let p=0;p<3&&M;p++){if(Math.abs(a[p])<1e-12){(o[p]<f[p]||o[p]>u[p])&&(M=!1);continue}let g=(f[p]-o[p])/a[p],P=(u[p]-o[p])/a[p];g>P&&([g,P]=[P,g]),g>d&&(d=g,_=p),P<x&&(x=P),d>x&&(M=!1)}if(M&&(!c||d<c.t)){let p=[0,0,0];_>=0&&(p[_]=-Math.sign(a[_])),c={t:d,face:_>=0?p:null}}}return c}function kh(n,t,e,i,s,r){let o=Math.floor(n.x),a=Math.floor(n.y),c=Math.floor(n.z),h=Math.sign(t.x),f=Math.sign(t.y),u=Math.sign(t.z),d=h?Math.abs(1/t.x):1/0,x=f?Math.abs(1/t.y):1/0,_=u?Math.abs(1/t.z):1/0,M=h?(h>0?o+1-n.x:n.x-o)*d:1/0,p=f?(f>0?a+1-n.y:n.y-a)*x:1/0,g=u?(u>0?c+1-n.z:n.z-c)*_:1/0,P=[0,0,0],D=0;for(;D<=e;){let w=i(o,a,c);if(w&&s(w)){let R=r&&r(w);if(!R)return{x:o,y:a,z:c,n:w,face:P,dist:D};let I=pv(n,t,o,a,c,R);if(I&&I.t<=e)return{x:o,y:a,z:c,n:w,face:I.face||P,dist:I.t}}M<p&&M<g?(o+=h,D=M,M+=d,P=[-h,0,0]):p<g?(a+=f,D=p,p+=x,P=[0,-f,0]):(c+=u,D=g,g+=_,P=[0,0,-u])}return null}function Zi(n,t,e,i,s){let r=[e.x-i/2,e.y,e.z-i/2],o=[e.x+i/2,e.y+s,e.z+i/2],a=[n.x,n.y,n.z],c=[t.x,t.y,t.z],h=0,f=1/0;for(let u=0;u<3;u++){if(Math.abs(c[u])<1e-9){if(a[u]<r[u]||a[u]>o[u])return null;continue}let d=(r[u]-a[u])/c[u],x=(o[u]-a[u])/c[u];if(d>x&&([d,x]=[x,d]),h=Math.max(h,d),f=Math.min(f,x),h>f)return null}return h}function Ed(n){return Object.keys(n||{}).filter(t=>n[t]&&!n[t].d).sort((t,e)=>(n[e].u||0)-(n[t].u||0))}function xv(n=0){return{coins:n|0,earned:0,spent:0,owned:[]}}var Fh=(n,t)=>n?t?2:1:0;function nr(n,t){return t=Math.max(0,t|0),n.coins+=t,n.earned+=t,n.coins}function Oh(n,t){return t=Math.max(0,t|0),n.coins<t?!1:(n.coins-=t,n.spent+=t,!0)}var Bh=n=>({coins:n.coins,earned:n.earned,spent:n.spent,owned:n.owned.slice()});function Sl(n){let t=xv(n&&n.coins);return n&&(t.earned=n.earned|0,t.spent=n.spent|0,t.owned=Array.isArray(n.owned)?n.owned.slice():[]),t}function A(n,t,...e){let i=document.createElement(n);for(let s in t||{}){let r=t[s];r==null||r===!1||(s.startsWith("on")?i.addEventListener(s.slice(2),r):s==="html"?i.innerHTML=r:i.setAttribute(s,r===!0?"":r))}for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var be=n=>document.querySelector(n);function zh(n,t,e,i,s){let r={t:i,id:n.id,m:n.module,k:n.tkey,y:n.type,ok:t?1:0,a:String(e??"").slice(0,120)};return s&&(r.r=s(r)),r}function Rd(n,t,e,i,s,r){if(!t||!t.id)return null;let o=zh(t,e,i,s,r),a=n.get("ke_log"),c=Array.isArray(a)?a:[];if(c.push(o),n.set("ke_log",c),t.local)return o;if(e){let u=n.get("ke_correct"),d=Array.isArray(u)?u:[];d.includes(t.id)||(d.push(t.id),n.set("ke_correct",d))}let h=n.get("ke_mistakes")||{},f=h[t.id]&&!h[t.id].d?h[t.id]:null;return e?f&&(f.c++,f.u=s,f.c>=3&&(h[t.id]={d:1,w:f.w,t:f.t,u:s})):h[t.id]={c:0,w:((h[t.id]||{}).w||0)+1,t:s,u:s},(!e||f)&&n.set("ke_mistakes",h),o}var ir=(n,t=()=>!1)=>n.filter(e=>!t(e)).concat(n.filter(e=>t(e)));function Vh(n,{learnedQ:t=new Set,mistakes:e={},correct:i=new Set,arrange:s=a=>a}={},r=5,o=Math.random){let a=[],c=[],h=[],f=[];for(let M of n)e[M]&&!e[M].d?a.push(M):t.has(M)?f.push(M):i.has(M)?h.push(M):c.push(M);let u=M=>{for(let p=M.length-1;p>0;p--){let g=Math.floor(o()*(p+1));[M[p],M[g]]=[M[g],M[p]]}return M};[a,c,h,f]=[a,c,h,f].map(M=>s(u(M)));let d=[],x=(M,p)=>{for(;p-- >0&&M.length;)d.push(M.pop())},_=Math.round(r*.7);return x(a,Math.ceil(_/2)),x(c,_-d.length),x(a,_-d.length),x(h,r-d.length),x(c,r-d.length),x(a,r-d.length),x(f,r-d.length),d}var Pd=(n,t,e)=>!!(n&&Array.isArray(n.units)&&n.units.length&&n.island===e&&t>=n.start&&t<=n.end);function Id(n,t,e,i=Math.random){let s=n.units.filter(a=>t.includes(a));if(!s.length||i()>=n.share)return"";let r=Date.parse(n.start+"T00:00:00+08:00"),o=a=>(e||[]).filter(c=>c&&c.t>=r&&String(c.id||"").startsWith(`town:life:class:${a}:`)).length;return s.map((a,c)=>[o(a),c,a]).sort((a,c)=>a[0]-c[0]||a[1]-c[1])[0][2]}var uw=.5*(Math.sqrt(3)-1),fw=(3-Math.sqrt(3))/6;function Qn(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}var Hh="../../",_v=["data/words.js","data/words-2.js","data/words-3.js","data/words-4.js","data/words-5.js","data/words-6.js","data/words-7.js","data/words-8.js","data/phrases.js","data/roots.js","data/grammar.js","data/patterns.js","data/en-grade-map.js","data/textbook-g7.js","data/textbook-g7-words-a.js","data/textbook-g7-words-b.js","data/textbook-g8.js","data/textbook-g8-words-a.js","data/textbook-g8-words-b.js","grades.js","grades/j2-english.js","grades/j2-chinese.js","engine.js","syncmerge.js"],Ud=["zh2en","en2zh","zh2en-type","phrase-fill","grammar-fill","pattern-choose"],wl=null,no=()=>({get:n=>{try{return JSON.parse(localStorage.getItem(n)||"null")}catch{return null}},set:(n,t)=>localStorage.setItem(n,JSON.stringify(t))}),Ld=null;var Al=null;function kd(n=Al){let t=window.KidsDaily&&window.KidsDaily._core,e=no();return n&&t?n.markOld(t.okCounts(e.get("ke_log"),(e.get("ke_agg")||{}).agg),e.get("ke_learned")):new Set}function El(){try{let n=window.KidsDaily&&window.KidsDaily._core,t=no();if(!n)return()=>!1;let e=n.okCounts(t.get("ke_log"),(t.get("ke_agg")||{}).agg);return i=>!!i&&!n.isNew(e.get(i)||0)}catch{return()=>!1}}var yv=n=>{try{return n&&n.local?El()(n.id):!!(n&&Al&&Al.byId[n.id]&&kd().has(n.id))}catch{return!1}};function vv(n,t,e,i=!0){i&&window.KidsDaily&&window.KidsDaily.rec("english",t,window.KE&&window.KE.dailyKind(n)||null,yv(n)?2:0);try{Rd(no(),n,t,e,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)}catch(s){console.warn("[hero-world] \u5B78\u7FD2\u7D00\u9304\u5BEB\u4E0D\u9032\u53BB",s)}if(Ld)try{Ld(t,n)}catch{}}function Fd(){try{let n=window.KidsDaily,t=n.today().rows.find(i=>i.key==="e");if(!t)return"";let e=t.done?"":(t.subs||[]).filter(i=>!i.done).map(i=>`${i.name} ${i.left} \u984C`).join("\u3001");return`\u9996\u9801\u6E05\u55AE\u7684${t.name}\uFF1A${t.n} / ${t.goal} \u984C${t.done?" \u2713":e?`\uFF0C\u9084\u8981\u7DF4\uFF1A${e}\uFF08\u77F3\u7891\u7684\u55AE\u5B57\u3001\u7247\u8A9E\u3001\u53E5\u578B\u984C\u4E5F\u7B97\uFF09`:""}`}catch{return""}}function Wh(n){let t=window.KE,e=(no().get("ke_settings")||{}).wordScope||"",i=e==="*"?"":t.island();return e&&e!=="*"&&!n.list({modules:["words"]}).some(s=>t.wordScopeOk(e,s,i))&&(e=""),{scope:e,zone:i,phz:t.island()}}function Gh(n,t){let e=window.KE,i=window.KidsGrades,s=Wh(n),r=new Set(n.list({phz:s.phz,withSetOnly:!0,allowSpeak:!0}).filter(o=>o.module!=="textbook"&&(o.module!=="words"||e.wordScopeOk(s.scope,o,s.zone))).map(o=>o.id));return(i&&i.only?i.only(t,null,{subject:"english"}):t).filter(o=>r.has(o))}var bv=(n,t)=>n.buildQuiz(Object.assign({modules:["words"],types:["zh2en","en2zh"],count:t},Wh(n)));function Od(n,t,e,i=[]){try{let s=no(),r=kd(n),o=window.KE;t=Object.assign({},t,Wh(n));let a=n.list(t).filter(d=>d.type!=="speak"&&(d.module!=="words"||o.wordScopeOk(t.scope,d,t.zone))).filter(d=>!i.includes(d.id)).map(d=>d.id);if(!a.length&&t.modules&&t.modules.includes("phrases")&&!t.modules.includes("words")){let d=(t.types||[]).filter(x=>o.MOD_TYPES.words.includes(x));return Od(n,{modules:["words"],types:d.length?d:["zh2en","en2zh"]},e)}let c=d=>n.byId[d].module==="words",h=d=>{let x=o.lvWeave(d.filter(c).map(M=>n.byId[M]),Math.floor(Math.random()*6),o.zoneCycle(t.zone)).map(M=>M.id).reverse(),_=0;return d.map(M=>c(M)?x[_++]:M)},f=Vh(a,{learnedQ:r,mistakes:s.get("ke_mistakes")||{},correct:new Set(s.get("ke_correct")||[]),arrange:h},e),u=f.length?n.buildQuiz(Object.assign({},t,{ids:f,count:f.length})):[];if(u.length)return u}catch{}return n.buildQuiz(Object.assign({},t,{count:e}))}var Tl=null;async function Xh(){return Tl||(Tl=await fetch(Hh+"game/hero-world/data/sprint.json",{cache:"no-cache"}).then(n=>n.ok?n.json():null).catch(()=>null)),io()}var io=()=>Pd(Tl,Qn(),window.KidsGrades?window.KidsGrades.island():"")?Tl:null;function Dd(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.async=!1,i.onload=t,i.onerror=()=>e(new Error("load "+n)),document.head.appendChild(i)})}function Mv(){return wl||(wl=(async()=>{await Promise.all(_v.map(e=>Dd(Hh+e)));let n=window,t=await Xh();return t&&await Dd(Hh+"data/textbook.js").catch(()=>{}),Al=new n.KE.Engine({textbook:t?(n.DATA_TEXTBOOK||[]).filter(e=>t.units.includes(e.id)):[],words:n.DATA_WORDS||[],phrases:n.DATA_PHRASES||[],roots:n.DATA_ROOTS||[],grammar:n.DATA_GRAMMAR||[],patterns:n.DATA_PATTERNS||[]})})().catch(n=>{throw wl=null,n})),wl}var Nd=new Set(Ud);async function Bd(n,{ids:t=[],first:e=[],recent:i=0,onDone:s,types:r,modules:o,title:a,okText:c,hint:h,daily:f=!0,question:u=null}){n.innerHTML="",n.hidden=!1;let d=A("div",{class:"panel quiz"});n.append(d),d.append(A("p",{class:"muted"},"\u932F\u984C\u602A\u51FA\u984C\u4E2D\u2026"));let x;try{x=await Mv()}catch{d.textContent="\u984C\u5EAB\u8F09\u5165\u5931\u6557",setTimeout(()=>{n.hidden=!0,s&&s(null)},1200);return}let _=window.KE,M=u,p=r?new Set(r.filter(S=>Nd.has(S))):Nd,g=i?Gh(x,t).slice(0,i).sort(()=>Math.random()-.5):Gh(x,t);if(!M)for(let S of Gh(x,e).concat(g)){let C=x.byId[S];if(C&&p.has(C.type)){M=x.get(S);break}}let P=!!M&&!u;M||(M=Od(x,{modules:o||["words","phrases","grammar","patterns"],types:r?[...p]:Ud},1)[0]||bv(x,1)[0]);let D=_.isTyped(M);n._q=M,d.innerHTML="";let w=A("div",{class:"fb"}),R=A("div",{class:"q-body"});d.append(A("div",{class:"p-head"},A("h2",{},a||"\u932F\u984C\u602A\u4F86\u4E86\uFF01")),A("div",{class:"q-type"},u?"\u8B80\u5B8C\u56DE\u7B54\uFF1A\u9078\u51FA\u5C0D\u7684\u7B54\u6848":(P?"\u4F60\u4EE5\u524D\u932F\u904E\u7684\u984C\u76EE":_.TYPES[M.type]||"\u984C\u76EE")+"\u3000"+(h||"\u7B54\u5C0D\u5C31\u80FD\u6253\u6557\u5B83")),A("div",{class:"q-prompt"+(M.en?" en":"")},M.prompt),M.sub?A("div",{class:"q-sub"},M.sub):"",R,w);let I=!1,k=(S,C)=>{I||(I=!0,vv(M,S,C,f),w.className="fb "+(S?"ok":"bad"),w.append(A("div",{},S?c||"\u7B54\u5C0D\u4E86\uFF01\u932F\u984C\u602A\u8B8A\u6210\u7D19\u7247\u98DB\u8D70\u4E86":"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",S?null:A("b",{class:"en"},M.answer)),!S&&M.why?A("div",{class:"why"},M.why):"",A("button",{class:"btn",onclick:()=>{n.hidden=!0,n.innerHTML="",s&&s(S,D,M)}},"\u7E7C\u7E8C")))};if(M.input==="type"){let S=A("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),C=()=>{I||!S.value.trim()||k(x.check(M,S.value).ok,S.value)};S.addEventListener("keydown",L=>{L.stopPropagation(),L.key==="Enter"&&C()}),R.append(A("div",{class:"typerow"},S,A("button",{class:"btn",onclick:C},"\u9001\u51FA"))),setTimeout(()=>S.focus(),50)}else{let S=A("div",{class:"opts"});(M.options||[]).forEach(C=>S.append(A("button",{class:"opt"+(/[a-z]/i.test(C)?" en":""),onclick:L=>{if(I)return;let F=x.check(M,C).ok;L.currentTarget.classList.add(F?"ok":"bad"),k(F,C)}},C))),R.append(S)}}function Sv(){return new Map}function zd(n,t,e,i){let s=n.get(t);s||(s=new Map,n.set(t,s)),s.set(e,i)}function qh(n){let t=new Array(n.size*2),e=0;for(let[i,s]of n)t[e++]=i,t[e++]=s;return t}function wv(n){let t=new Map;for(let e=0;e+1<(n||[]).length;e+=2)t.set(n[e]|0,n[e+1]|0);return t}function Vd(n){let t=Sv();for(let e in n||{})t.set(e,wv(n[e]));return t}var Cl=16;var Dw=18;var so=32;function Av(n){let t=n>>>0||7;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var qe=n=>[parseInt(n.slice(1,3),16),parseInt(n.slice(3,5),16),parseInt(n.slice(5,7),16)],St=(n,t=1,e=1)=>`rgba(${Math.round(Math.min(255,n[0]*t))},${Math.round(Math.min(255,n[1]*t))},${Math.round(Math.min(255,n[2]*t))},${e})`;function Tv(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}function Fe(n,t){n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let e=1;e<t.length;e++)n.lineTo(t[e][0],t[e][1]);n.closePath(),n.fill()}function pi(n,t,e,i,s){let r=3+Math.floor(t()*2),o=[];for(let a=0;a<r;a++){let c=a/r*Math.PI*2+t()*.8;o.push([e+Math.cos(c)*s*(.6+t()*.5),i+Math.sin(c)*s*(.6+t()*.5)])}Fe(n,o)}var Ev=new Set(["flower","tallgrass","fern","deadbush","mushroom","ladder","door_open","wheat","rail","scaffold"]);function Cv(n,t){let e=qe(t.color),i=Av(Tv(t.block+t.face)),s=so;if(Ev.has(t.pattern)){Rv(n,t,e,i,s);return}let r=1;t.pattern==="stained"?r=.5:t.pattern==="glass"?r=.22:t.pattern==="water"?r=.72:t.pattern==="ice"&&(r=.78),n.fillStyle=St(e,1,r),n.fillRect(0,0,s,s);let o=t.pattern,a=t.accent?qe(t.accent):null;if(o==="grass"&&t.face==="top"){n.fillStyle=St(e,1.12);for(let u=0;u<4;u++)pi(n,i,i()*s,i()*s,5+i()*4)}if(o==="snow"&&t.face==="top"){n.fillStyle=St(e,.96);for(let u=0;u<4;u++)pi(n,i,i()*s,i()*s,4+i()*4)}if((o==="grass"||o==="snow")&&t.face==="side"){let u=qe(t.top);n.fillStyle=St(u);let d=[[0,0],[s,0]];for(let x=s;x>=0;x-=4)d.push([x,8+Math.round(i()*5)]);Fe(n,d)}if(o==="stone"||o==="bedrock")for(let u=0;u<5;u++)n.fillStyle=St(e,i()<.5?.9:1.08),pi(n,i,i()*s,i()*s,4+i()*6);if(o==="ore"){for(let u=0;u<4;u++)n.fillStyle=St(e,.92),pi(n,i,i()*s,i()*s,5);n.fillStyle=St(a);for(let u=0;u<5;u++)pi(n,i,5+i()*(s-10),5+i()*(s-10),2.5+i()*2.5)}if(o==="sand")for(let u=0;u<26;u++)n.fillStyle=St(e,i()<.5?.92:1.05),n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2);if(o==="log"&&t.face==="side")for(let u=3;u<s;u+=7)n.fillStyle=St(e,.82),n.fillRect(u,0,2,s);if(o==="log"&&t.face!=="side"&&(n.fillStyle=St(e,.85),n.fillRect(6,6,s-12,s-12),n.fillStyle=St(e,1.05),n.fillRect(11,11,s-22,s-22)),o==="leaves")for(let u=0;u<9;u++)n.fillStyle=St(e,i()<.5?.78:1.15),pi(n,i,i()*s,i()*s,3+i()*4);if(o==="planks"||o==="table"&&t.face==="bottom"){for(let u=7;u<s;u+=8)n.fillStyle=St(e,.78),n.fillRect(0,u,s,1);n.fillStyle=St(e,.85),n.fillRect(12,0,1,7),n.fillRect(22,8,1,7),n.fillRect(6,16,1,7),n.fillRect(18,24,1,8)}if(o==="table"&&t.face==="top"&&(n.fillStyle=St(e,.8),n.fillRect(s/2-1,3,2,s-6),n.fillRect(3,s/2-1,s-6,2)),o==="table"&&t.face==="side"&&(n.fillStyle=St(e,.7),n.fillRect(6,10,7,14),n.fillStyle=St([185,182,174]),Fe(n,[[18,10],[27,12],[25,15],[19,14]]),n.fillStyle=St(e,.6),n.fillRect(21,14,2,10)),o==="glass"&&(n.fillStyle="rgba(255,255,255,0.45)",Fe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="water"){n.fillStyle=St(e,1.18,.72);for(let u=6;u<s;u+=10)n.fillRect(4+Math.floor(i()*10),u,10,2)}if(o==="gold"&&(n.fillStyle=St(e,1.15),Fe(n,[[0,0],[s,0],[0,s]]),n.fillStyle=St(e,.9),Fe(n,[[s,s],[s,8],[8,s]])),o==="lamp"&&(t.face==="side"?(n.fillStyle=St(qe("#F3E3B5")),n.fillRect(7,6,s-14,s-12),n.fillStyle=St(e,.85),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3)):t.face==="top"&&(n.fillStyle=St(e,1.05),n.fillRect(8,8,s-16,s-16))),o==="torch"&&(n.clearRect(0,0,s,s),t.face==="side"?(n.fillStyle=St(qe("#8C6640")),n.fillRect(13,0,6,s),n.fillStyle=St(qe("#F2C46B")),n.fillRect(13,0,6,8),n.fillStyle=St(a),n.fillRect(14,0,4,4)):(n.fillStyle=St(qe(t.face==="top"?"#F2C46B":"#8C6640")),n.fillRect(12,12,8,8))),o==="bed"&&(t.face==="top"?(n.fillStyle=St(a),n.fillRect(0,0,s,10),n.fillStyle=St(e,.85),n.fillRect(0,10,s,3)):t.face==="side"&&(n.fillStyle=St(qe("#E0352B")),n.fillRect(0,0,s,14),n.fillStyle=St(a),n.fillRect(0,0,9,14))),o==="wool")for(let u=0;u<7;u++)n.fillStyle=St(e,i()<.5?.94:1.04),pi(n,i,i()*s,i()*s,4+i()*4);if(o==="portal"&&(n.fillStyle=St(a),n.fillRect(5,5,s-10,s-10),n.fillStyle=St(a,1.3),Fe(n,[[s/2,8],[s-9,s/2],[s/2,s-8],[9,s/2]]),n.fillStyle=St(qe("#EFEBDD"),1,.8),Fe(n,[[s/2,12],[s-13,s/2],[s/2,s-12],[13,s/2]]),n.fillStyle=St(a),n.fillRect(s/2-3,s/2-3,6,6)),o==="sandstone")for(let u=8;u<s;u+=9)n.fillStyle=St(e,.9),n.fillRect(0,u,s,2);if(o==="cactus")if(t.face==="side"){for(let u=4;u<s;u+=8)n.fillStyle=St(e,.82),n.fillRect(u,0,2,s);n.fillStyle=St(qe("#EFEBDD"),1,.7);for(let u=0;u<6;u++)n.fillRect(Math.floor(i()*s),Math.floor(i()*s),2,2)}else n.fillStyle=St(e,.85),n.fillRect(6,6,s-12,s-12);if(o==="bamboo")if(t.face==="side"){n.fillStyle=St(e,.8),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s),n.fillStyle=St(e,1.25);for(let u of[9,24])n.fillRect(0,u,s,3)}else n.fillStyle=St(e,1.2),n.fillRect(8,8,s-16,s-16);if(o==="snowblock")for(let u=0;u<5;u++)n.fillStyle=St(e,i()<.5?.94:1.03),pi(n,i,i()*s,i()*s,4+i()*5);if(o==="ice"&&(n.fillStyle="rgba(255,255,255,0.4)",Fe(n,[[4,22],[8,22],[22,6],[18,6]])),o==="stained"&&(n.fillStyle="rgba(255,255,255,0.35)",Fe(n,[[6,24],[9,24],[24,9],[24,6]])),o==="paper"&&(n.fillStyle=St(e,1.1),Fe(n,[[0,0],[s,0],[0,s*.7]]),n.fillStyle=St(e,.92),Fe(n,[[s,s],[s*.45,s],[s,s*.4]])),o==="stonebricks"||o==="mossy"&&t.block.includes("bricks")||o==="cracked"){n.fillStyle=St(e,.78);for(let u=0;u<s;u+=8){n.fillRect(0,u+7,s,1);let d=u/8%2?0:8;for(let x=d;x<s;x+=16)n.fillRect(x,u,1,8)}}if(o==="mossy"){n.fillStyle=St(a);for(let u=0;u<6;u++)pi(n,i,i()*s,i()*s,3+i()*4)}if(o==="cracked"&&(n.fillStyle=St(e,.6),Fe(n,[[4,2],[12,14],[10,15],[3,4]]),Fe(n,[[20,18],[29,30],[27,31],[19,20]])),o==="chiseled"&&(n.fillStyle=St(e,.8),n.fillRect(5,5,s-10,s-10),n.fillStyle=St(e,1.08),n.fillRect(9,9,s-18,s-18),n.fillStyle=St(e,.85),n.fillRect(13,13,s-26,s-26)),o==="smooth"&&(n.fillStyle=St(e,.9),n.fillRect(0,s/2,s,1)),o==="polished"&&(n.fillStyle=St(e,1.08),Fe(n,[[0,0],[s*.6,0],[0,s*.6]])),o==="bricks"){n.fillStyle=St(qe("#D9CBB5"));for(let u=0;u<s;u+=8){n.fillRect(0,u+6,s,2);let d=u/8%2?0:8;for(let x=d;x<s;x+=16)n.fillRect(x,u,2,6)}}if(o==="checker"&&(n.fillStyle=St(a),n.fillRect(0,0,s/2,s/2),n.fillRect(s/2,s/2,s/2,s/2)),o==="bookshelf"&&t.face==="side"){let u=["#C2443A","#4D6A99","#5E8B4E","#E1C04F","#7A5C8E","#D99AA5"];for(let d of[3,18]){let x=3;for(;x<s-4;){let _=3+Math.floor(i()*3);n.fillStyle=u[Math.floor(i()*u.length)],n.fillRect(x,d+Math.floor(i()*3),_,11),x+=_+1}}n.fillStyle=St(e,.7),n.fillRect(0,15,s,2)}if(o==="bookshelf"&&t.face!=="side")for(let u=7;u<s;u+=8)n.fillStyle=St(e,.8),n.fillRect(0,u,s,1);if(o==="hay")if(t.face==="side"){for(let u=3;u<s;u+=5)n.fillStyle=St(e,.88),n.fillRect(u,0,1,s);n.fillStyle=St(qe("#8C6640")),n.fillRect(0,9,s,2),n.fillRect(0,21,s,2)}else n.fillStyle=St(e,.9),n.fillRect(8,8,s-16,s-16);if(o==="barrel")if(t.face==="side"){for(let u=5;u<s;u+=6)n.fillStyle=St(e,.85),n.fillRect(u,0,1,s);n.fillStyle=St(qe("#3B3D3A")),n.fillRect(0,5,s,2),n.fillRect(0,s-7,s,2)}else n.fillStyle=St(e,.85),n.beginPath(),n.arc(s/2,s/2,11,0,7),n.fill(),n.fillStyle=St(e,1.05),n.beginPath(),n.arc(s/2,s/2,7,0,7),n.fill();if(o==="crate"&&(n.fillStyle=St(e,.78),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),Fe(n,[[4,s-7],[s-7,4],[s-4,7],[7,s-4]])),o==="door"){for(let u=7;u<s;u+=8)n.fillStyle=St(e,.85),n.fillRect(u,0,1,s);n.fillStyle=St(qe("#EFEBDD"),1,.9),n.fillRect(8,5,6,7),n.fillRect(18,5,6,7),n.fillStyle=St(qe("#26302A")),n.fillRect(24,17,3,3)}if(o==="lantern"&&(t.face==="side"?(n.fillStyle=St(a),n.fillRect(0,0,s,5),n.fillRect(0,s-5,s,5),n.fillRect(0,0,5,s),n.fillRect(s-5,0,5,s)):(n.fillStyle=St(e),n.fillRect(0,0,s,s),n.fillStyle=St(qe("#F2C46B")),n.fillRect(12,12,8,8))),o==="chest"){for(let u=7;u<s;u+=8)n.fillStyle=St(e,.85),n.fillRect(0,u,s,1);t.face==="side"&&(n.fillStyle=St(a),n.fillRect(0,11,s,3),n.fillStyle=St(qe("#D9A63A")),n.fillRect(s/2-3,10,6,7))}if(o==="farmland"&&t.face==="top")for(let u=3;u<s;u+=6)n.fillStyle=St(e,.72),n.fillRect(0,u,s,2);if(o==="furnace"){for(let u=0;u<4;u++)n.fillStyle=St(e,i()<.5?.9:1.08),pi(n,i,i()*s,i()*s,4+i()*5);t.face==="side"?(n.fillStyle=St(a),n.fillRect(8,15,s-16,11),n.fillStyle=St(qe("#E0352B"),1,.85),Fe(n,[[11,26],[s/2,18],[s-11,26]])):(n.fillStyle=St(e,.8),n.fillRect(9,9,s-18,s-18))}if(o==="stele"&&t.face==="side"&&(n.fillStyle=St(e,1.12),n.fillRect(5,4,s-10,s-8),n.fillStyle=St(a),Fe(n,[[s/2,8],[s/2+6,s/2],[s/2,s-8],[s/2-6,s/2]])),o==="math_stele"&&t.face==="side"){n.fillStyle=St(e,1.16),n.fillRect(4,4,s-8,s-8),n.fillStyle=St(a);let u=(d,x,_)=>{n.save(),n.translate(d,x),n.rotate(_),n.fillRect(-4,-1.25,8,2.5),n.restore()};u(10.5,10.5,0),u(10.5,10.5,Math.PI/2),u(21.5,10.5,0),u(10.5,21.5,Math.PI/4),u(10.5,21.5,-Math.PI/4),u(21.5,21.5,0),n.fillRect(20.3,17.3,2.4,2.4),n.fillRect(20.3,23.4,2.4,2.4)}let c=n.getImageData(0,0,s,s),h=c.data;for(let u=0;u<h.length;u+=4){let d=1+(i()-.5)*.09;h[u]=Math.min(255,h[u]*d),h[u+1]=Math.min(255,h[u+1]*d),h[u+2]=Math.min(255,h[u+2]*d)}n.putImageData(c,0,0);let f=o==="glass"?"rgba(207,227,223,0.75)":"rgba(20,24,20,0.13)";n.fillStyle=f,n.fillRect(0,0,s,2),n.fillRect(0,s-2,s,2),n.fillRect(0,2,2,s-4),n.fillRect(s-2,2,2,s-4),o!=="glass"&&o!=="water"&&(n.fillStyle="rgba(20,24,20,0.06)",n.fillRect(2,2,s-4,2),n.fillRect(2,s-4,s-4,2))}function Hd(n){let t=document.createElement("canvas");t.width=t.height=so*Cl;let e=t.getContext("2d",{willReadFrequently:!0}),i=[];return n.tiles.forEach((s,r)=>{let o=document.createElement("canvas");o.width=o.height=so;let a=o.getContext("2d",{willReadFrequently:!0});Cv(a,s),e.drawImage(o,r%Cl*so,Math.floor(r/Cl)*so),i[r]=o}),{canvas:t,tileCanvas:i}}function Rv(n,t,e,i,s){n.clearRect(0,0,s,s);let r=t.pattern,o=t.accent?qe(t.accent):e,a=(c,h,f)=>{n.fillStyle=f,n.fillRect(c,s-h,2,h)};if(r==="flower"){a(15,18,St(e)),n.fillStyle=St(e,1.1),Fe(n,[[16,26],[9,20],[15,22]]),Fe(n,[[17,24],[24,18],[18,21]]),n.fillStyle=St(o);for(let c=0;c<5;c++){let h=c/5*Math.PI*2;Fe(n,[[16,9],[16+Math.cos(h)*7,9+Math.sin(h)*7],[16+Math.cos(h+.6)*7,9+Math.sin(h+.6)*7]])}n.fillStyle=St(qe("#E1C04F")),n.fillRect(14,7,4,4)}else if(r==="tallgrass"||r==="fern")for(let c=0;c<6;c++){let h=4+c*4+Math.floor(i()*2),f=14+Math.floor(i()*14);n.fillStyle=St(e,i()<.5?.9:1.1),Fe(n,[[h,s],[h+3,s],[h+1+(r==="fern"?2:0),s-f]])}else if(r==="deadbush")n.strokeStyle=St(e),n.lineWidth=2,n.beginPath(),n.moveTo(16,s),n.lineTo(16,18),n.lineTo(9,10),n.moveTo(16,20),n.lineTo(24,11),n.moveTo(16,24),n.lineTo(7,19),n.stroke();else if(r==="mushroom")n.fillStyle=St(e),n.fillRect(14,18,4,14),n.fillStyle=St(o),Fe(n,[[6,19],[10,11],[16,8],[22,11],[26,19]]),n.fillStyle=St(qe("#EFEBDD")),n.fillRect(12,13,3,2),n.fillRect(19,15,2,2);else if(r==="ladder"){n.fillStyle=St(e),n.fillRect(5,0,3,s),n.fillRect(s-8,0,3,s),n.fillStyle=St(e,1.12);for(let c=3;c<s;c+=7)n.fillRect(5,c,s-10,3)}else if(r==="scaffold")n.fillStyle=St(e,.82),n.fillRect(0,0,4,s),n.fillRect(s-4,0,4,s),n.fillStyle=St(e),n.fillRect(0,0,s,4),n.fillRect(0,s-4,s,4),n.fillStyle=St(e,1.1),Fe(n,[[3,s-6],[s-6,3],[s-3,6],[6,s-3]]);else if(r==="wheat"){let c=Number(t.block.split("_")[1])||0,h=[8,14,21,28][c];for(let f=0;f<5;f++){let u=5+f*5;n.fillStyle=St(e),n.fillRect(u,s-h,2,h),c===3&&(n.fillStyle=St(o),Fe(n,[[u-2,s-h+9],[u+1,s-h-1],[u+4,s-h+9]]))}}else if(r==="rail"){let c=(t.block.match(/_(ew|ne|nw|se|sw)$/)||[0,"ns"])[1],h={ns:0,ew:1,ne:0,se:1,sw:2,nw:3}[c];n.save(),n.translate(s/2,s/2),n.rotate(h*Math.PI/2),n.translate(-s/2,-s/2);let f=St(qe("#8C6640")),u=St(e),d=s*.33,x=s*.67;if(c==="ns"||c==="ew"){n.fillStyle=f;for(let _=2;_<s;_+=6)n.fillRect(4,_,s-8,3);n.fillStyle=u,n.fillRect(d-1.5,0,3,s),n.fillRect(x-1.5,0,3,s),t.accent&&(n.fillStyle=St(o),n.fillRect(s/2-1.5,3,3,s-6))}else{n.strokeStyle=f,n.lineWidth=3;for(let _=0;_<5;_++){let M=Math.PI/2+(_+.5)/5*Math.PI/2;n.beginPath(),n.moveTo(s+Math.cos(M)*(s-x-4),Math.sin(M)*(s-x-4)),n.lineTo(s+Math.cos(M)*(s-d+4),Math.sin(M)*(s-d+4)),n.stroke()}n.strokeStyle=u;for(let _ of[s-d,s-x])n.beginPath(),n.arc(s,0,_,Math.PI/2,Math.PI),n.stroke()}n.restore()}else r==="door_open"&&(n.fillStyle=St(e),n.fillRect(0,0,s,3),n.fillRect(0,s-3,s,3),n.fillRect(0,0,3,s),n.fillRect(s-3,0,3,s))}var Wd=`attribute float light; attribute vec2 lt; varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vUv=uv; vL=light; vLt=lt; vec4 mv=modelViewMatrix*vec4(position,1.0); vD=-mv.z; gl_Position=projectionMatrix*mv; }`,Xd=`uniform sampler2D uAtlas; uniform float uDay; uniform vec3 uFog; uniform float uNear; uniform float uFar;
varying vec2 vUv; varying float vL; varying vec2 vLt; varying float vD;
void main(){ vec4 t=texture2D(uAtlas,vUv); if(t.a<0.04) discard;
 vec3 tint=vec3(1.0); float l;
 if(vL>1.5){ l=1.12; } else {
  float sky=vLt.x*mix(0.35,1.0,uDay), bl=vLt.y;
  l=vL*mix(0.16,1.0,max(sky,bl)); l=floor(l*5.0+0.5)/5.0; l=max(l,0.08);
  tint=mix(vec3(1.0),vec3(1.12,0.97,0.8),step(sky,bl)*bl);
 }
 float f=smoothstep(uNear,uFar,vD); gl_FragColor=vec4(mix(t.rgb*l*tint,uFog,f), t.a); }`;function Pv(n,t){let e=Ci(n),i=Ci(t),s=[[e,i]];for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++){if(!o&&!r)continue;let a=(e+o)*16,c=(i+r)*16,h=n<a?a-n:n>=a+16?n-(a+16-1):0,f=t<c?c-t:t>=c+16?t-(c+16-1):0;Math.max(h,f)<=14&&s.push([e+o,i+r])}return s}function $d(n){let t=new yn(n);t.magFilter=Ze,t.minFilter=Ze,t.generateMipmaps=!1;let e={uAtlas:{value:t},uDay:{value:1},uFog:{value:new et(.94,.92,.87)},uNear:{value:30},uFar:{value:60}},i=new dn({uniforms:e,vertexShader:Wd,fragmentShader:Xd}),s=new dn({uniforms:e,vertexShader:Wd,fragmentShader:Xd,transparent:!0,depthWrite:!1,side:Un});return{opaque:i,trans:s,uniforms:e,tex:t}}function qd(n){let t=new Cn;return t.setAttribute("position",new je(n.pos,3)),t.setAttribute("uv",new je(n.uv,2)),t.setAttribute("light",new je(n.light,1)),t.setAttribute("lt",new je(n.lt,2,!0)),t.setIndex(new je(n.index,1)),t.computeBoundingSphere(),t}var Rl=class{constructor({scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}){Object.assign(this,{scene:t,mats:e,reg:i,worker:s,diffs:r,onDirty:o}),this.chunks=new Map,this.dirtyMesh=new Set,this.inflight=0,this.maxInflight=3,this.rd=4,this.rev=0,this.stats={meshMs:[],genMs:[],loaded:0},s.addEventListener("message",a=>this.onMsg(a.data))}onMsg(t){if(t.type!=="chunk"&&t.type!=="mesh")return;let e=ms(t.cx,t.cz),i=this.chunks.get(e);t.type==="chunk"&&this.inflight--,i&&(t.type==="chunk"&&(i.vox=t.vox,i.state="ready",this.stats.genMs.push(t.genMs)),!(t.rev<i.meshRev)&&(this.stats.meshMs.push(t.ms),this.stats.meshMs.length>400&&this.stats.meshMs.shift(),this.setMesh(i,t.mesh)))}setMesh(t,e){for(let i of["o","t"])t[i]&&(this.scene.remove(t[i]),t[i].geometry.dispose(),t[i]=null);e.opaque.index.length&&(t.o=new Ne(qd(e.opaque),this.mats.opaque),t.o.position.set(t.cx*16,0,t.cz*16),t.o.matrixAutoUpdate=!1,t.o.updateMatrix(),this.scene.add(t.o)),e.trans.index.length&&(t.t=new Ne(qd(e.trans),this.mats.trans),t.t.position.set(t.cx*16,0,t.cz*16),t.t.matrixAutoUpdate=!1,t.t.updateMatrix(),t.t.renderOrder=1,this.scene.add(t.t))}flushMeshes(){if(this.dirtyMesh.size){for(let t of this.dirtyMesh){let e=this.chunks.get(t);e&&e.state==="ready"&&(e.meshRev=++this.rev,this.worker.postMessage({type:"mesh",cx:e.cx,cz:e.cz,rev:e.meshRev}))}this.dirtyMesh.clear()}}update(t,e){this.flushMeshes();let i=Ci(t),s=Ci(e),r=wd(i,s,this.rd);for(let c of r){if(this.inflight>=this.maxInflight)break;let h=ms(c.cx,c.cz);if(this.chunks.has(h))continue;let f={cx:c.cx,cz:c.cz,vox:null,state:"loading",meshRev:++this.rev,o:null,t:null};this.chunks.set(h,f),this.inflight++,this.worker.postMessage({type:"load",cx:c.cx,cz:c.cz,rev:f.meshRev})}let o=this.rd+1.5,a=[];for(let[c,h]of this.chunks){let f=h.cx-i,u=h.cz-s;if(f*f+u*u>o*o){for(let d of["o","t"])h[d]&&(this.scene.remove(h[d]),h[d].geometry.dispose());this.chunks.delete(c),a.push(c)}}a.length&&this.worker.postMessage({type:"drop",keys:a.filter(c=>{let[h,f]=c.split(",").map(Number);return Math.abs(h-i)>this.rd+3||Math.abs(f-s)>this.rd+3})}),this.stats.loaded=[...this.chunks.values()].filter(c=>c.state==="ready").length}ready(t,e){let i=this.chunks.get(ms(Ci(t),Ci(e)));return!!(i&&i.state==="ready")}get(t,e,i){let s=Nh(t,e,i);if(!s)return e<0?13:0;let r=this.chunks.get(ms(s.cx,s.cz));return r&&r.vox?r.vox[s.i]:0}set(t,e,i,s){let r=Nh(t,e,i);if(!r)return!1;let o=ms(r.cx,r.cz),a=this.chunks.get(o);if(!a||!a.vox)return!1;a.vox[r.i]=s,zd(this.diffs,o,r.i,s),this.worker.postMessage({type:"set",x:t,y:e,z:i,n:s});let c=Math.floor(t),h=Math.floor(i);for(let[f,u]of Pv(c,h))this.dirtyMesh.add(ms(f,u));return this.onDirty&&this.onDirty(o),!0}setRenderDistance(t){this.rd=t;let e=this.mats.uniforms;e.uFar.value=t*16-2,e.uNear.value=Math.max(8,t*16*.45)}clear(){for(let t of this.chunks.values())for(let e of["o","t"])t[e]&&(this.scene.remove(t[e]),t[e].geometry.dispose());this.chunks.clear()}};var mi={};function sr(n){return mi[n]||(mi[n]=new fn({color:n,transparent:!0}),mi[n].userData.base=new jt(n)),mi[n]}var ro=null;function Iv(){if(ro)return ro;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d");return t.fillStyle="#26302A",t.fillRect(0,0,64,64),t.fillStyle="#EFEBDD",t.beginPath(),t.ellipse(20,28,8,10,0,0,7),t.ellipse(44,28,8,10,0,0,7),t.fill(),t.fillStyle="#151714",t.beginPath(),t.arc(22,31,4,0,7),t.arc(46,31,4,0,7),t.fill(),t.fillStyle="#E0352B",t.font="bold 18px sans-serif",t.textAlign="center",t.fillText("?",32,58),ro=new yn(n),ro.colorSpace=Ge,ro}function Yd(n,t){let e=new on,i=n.colors,[s,r]=n.size,o=(c,h,f,u,d,x,_,M)=>{let p=new Ne(new an(c,h,f),M||sr(u));return p.position.set(d,x,_),e.add(p),p},a=[];if(n.kind==="villager"){for(let h of[-.13,.13]){let f=o(.2,.6,.22,i.leg,h,.6,0);f.geometry.translate(0,-.6/2,0),a.push(f)}o(.56,.78,.34,t||i.body,0,.6+.39,0);for(let h of[-.36,.36])o(.16,.62,.18,t||i.body,h,1.3399999999999999,0).geometry.translate(0,-.27,0);o(.42,.42,.4,i.head,0,.6+.78+.22,0),o(.5,.1,.48,i.hat,0,.6+.78+.46,0),o(.32,.14,.3,i.hat,0,.6+.78+.56,0),o(.08,.12,.06,"#C9A27A",0,.6+.78+.18,-.22)}else if(n.kind==="quiz"){let c=o(s,r*.72,s*.8,i.body,0,r*.36+.12,0);mi.__face||(mi.__face=new fn({map:Iv(),transparent:!0}),mi.__face.userData.base=new jt("#ffffff"));let h=[sr(i.head),sr(i.head),sr(i.head),sr(i.head),sr(i.head),mi.__face],f=new Ne(new an(s*.9,s*.8,s*.8),h);f.position.set(0,r*.72+s*.4,0),e.add(f),a.push(o(.18,.24,.18,i.head,-.2,.12,0),o(.18,.24,.18,i.head,.2,.12,0))}else if(n.shape==="upright"){let h=r-.1-s*.5,f=s*.62;o(s,h,s*.8,i.body,0,.1+h/2,0),o(s*.62,h*.8,.02,i.patch,0,.1+h*.45,-s*.41);let u=o(f,f,f,i.head,0,.1+h+f/2,-.04);o(f*.7,f*.5,.02,i.patch,0,u.position.y-f*.05,u.position.z-f/2-.01);for(let d of[-f*.2,f*.2])o(.05,.06,.02,"#151714",d,u.position.y+f*.08,u.position.z-f/2-.02);o(.1,.06,.12,i.beak,0,u.position.y-f*.12,u.position.z-f/2-.06);for(let d of[-1,1]){let x=o(.06,h*.6,s*.4,i.body,d*(s/2+.03),.1+h*.55,0);x.rotation.z=d*.25}for(let d of[-s*.2,s*.2]){let x=o(.14,.1,.2,i.leg,d,.1,-.04);x.geometry.translate(0,-.1/2,0),a.push(x)}}else{let c=r<1&&n.id!=="chicken",h=n.id==="chicken"?.25:c?r*.35:.45,f=r-h-(n.id==="chicken"?.15:.25);o(s,f,n.id==="chicken"?s:s*1.35,i.body,0,h+f/2,0),i.patch&&o(s*.5,f*.55,.02+s*1.36,i.patch,s*.12,h+f*.55,0);let u=n.id==="chicken"?.3:c?.32:.45,d=o(u,u,u,i.head,0,h+f+u*.25,-(n.id==="chicken"?s*.35:s*.75));if(i.ear)for(let p of[-u*.3,u*.3])o(u*.26,u*.3,u*.16,i.ear,p,d.position.y+u*.6,d.position.z);if(i.eye)for(let p of[-u*.24,u*.24])o(u*.24,u*.26,.02,i.eye,p,d.position.y+u*.05,d.position.z-u/2-.01);if(n.pet){let p=o(.08,.08,.32,i.body,0,h+f*.85,s*.68+.12);p.rotation.x=n.id==="cat"?.7:.35}i.comb&&(o(.08,.12,.14,i.comb,0,d.position.y+u/2+.05,d.position.z),o(.12,.06,.12,"#D9A63A",0,d.position.y-.02,d.position.z-u/2-.05));let x=n.id==="chicken"?.06:.18,_=n.id==="chicken"?0:s*.45,M=s*.3;for(let[p,g]of n.id==="chicken"?[[-.1,0],[.1,0]]:[[-M,-_],[M,-_],[-M,_],[M,_]]){let P=o(x,h,x,i.leg,p,h/2,g);P.geometry.translate(0,-h/2,0),P.position.y=h,a.push(P)}}return e.userData.legs=a,e}function Zd(n){for(let t in mi){let e=mi[t];e.color.copy(e.userData.base).multiplyScalar(n)}}function Jd(n,t,e){n.position.set(t.p.x,t.p.y,t.p.z),n.rotation.y=t.yaw;let i=Math.hypot(t.v.x,t.v.z)>.05,s=i?Math.sin(e*8+t.id)*.5:0;if(n.userData.legs.forEach((r,o)=>{r.rotation.x=o%2?s:-s}),t.kind==="quiz"&&(n.position.y+=Math.sin(e*3+t.id)*.05),t.gone){let r=Math.max(.01,1-t.goneT*3);n.scale.setScalar(r),n.rotation.y+=t.goneT*12}}var ln=null,rr=null,$h=null;var gi=()=>window.HIAudio||null,Kd=()=>gi()?gi().get():{muted:!1,music:.35,sfx:.7};function Pl(){try{gi()&&gi().unlock()}catch{}if(!ln){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ln=new n,rr=ln.createGain(),rr.connect(ln.destination),$h=ln.createBuffer(1,ln.sampleRate,ln.sampleRate);let t=$h.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}ln.state==="suspended"&&ln.resume(),Yh()}function Yh(){if(rr){let n=Kd();rr.gain.setTargetAtTime(n.muted?0:n.sfx,ln.currentTime,.03)}}var or=()=>Kd().muted;function Qd(){return gi()&&gi().toggle(),Yh(),or()}function Zh(n){gi()&&gi().set(n),Yh()}function tp(n){try{gi()&&gi().scene(n)}catch{}}function ep(n,t,e,i,s){n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(i,t+e),n.gain.exponentialRampToValueAtTime(1e-4,t+e+s)}function On(n,t,e,i,s,r,o){let a=ln.createOscillator(),c=ln.createGain();a.type=n,a.frequency.setValueAtTime(t,e),o&&a.frequency.exponentialRampToValueAtTime(o,e+i+r),ep(c,e,i,s,r),a.connect(c),c.connect(rr),a.start(e),a.stop(e+i+r+.05)}function Ji(n,t,e,i,s,r=1){let o=ln.createBufferSource(),a=ln.createBiquadFilter(),c=ln.createGain();o.buffer=$h,a.type=n,a.frequency.value=t,a.Q.value=r,ep(c,e,.004,i,s),o.connect(a),a.connect(c),c.connect(rr),o.start(e,Math.random()*.5),o.stop(e+s+.05)}var jd={wood:(n,t)=>{On("sine",190*t,n,.003,.16,.12,95*t),Ji("bandpass",700*t,n,.08,.08,2)},stone:(n,t)=>{Ji("highpass",1800*t,n,.1,.06),On("triangle",140*t,n,.002,.08,.08,90*t)},sand:(n,t)=>{Ji("lowpass",520*t,n,.12,.18)},glass:(n,t)=>{On("sine",1900*t,n,.002,.08,.25,1500*t),Ji("highpass",4200,n,.06,.12)},soft:(n,t)=>{Ji("bandpass",850*t,n,.09,.1,.8)}};function Ue(n,t="soft"){if(!ln||or())return;let e=ln.currentTime+.005,i=jd[t]||jd.soft;switch(n){case"break":i(e,1),i(e+.05,.8);break;case"hit":i(e,1.15);break;case"place":i(e,1.3);break;case"step":{Ji(t==="stone"?"highpass":"bandpass",t==="stone"?1500:650,e,t==="sand"?.05:.035,.06);break}case"pickup":On("sine",880,e,.002,.07,.08,1320);break;case"chest":On("triangle",160,e,.02,.07,.3,120),On("sine",330,e+.12,.005,.05,.15);break;case"door":On("sawtooth",120,e,.03,.04,.3,160),Ji("lowpass",400,e+.25,.08,.1);break;case"eat":[0,.13,.26].forEach(s=>Ji("bandpass",1200+Math.random()*600,e+s,.07,.07,1.5));break;case"trade":On("triangle",659,e,.005,.08,.15),On("triangle",988,e+.1,.005,.08,.25);break;case"coin":On("sine",1319,e,.002,.08,.08),On("sine",1976,e+.07,.002,.08,.22);break;case"hurt":On("triangle",300,e,.005,.1,.18,200);break;default:break}}var ji=(n,t,e,i=0)=>t>=n[0]-i&&t<=n[2]+i&&e>=n[1]-i&&e<=n[3]+i,ip=(n,t)=>{let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Dv(n,t,e,i){let s=new Map,r=t.GY,o=n.x+n.w-1,a=n.z+n.d-1,c=(_,M,p,g)=>s.set(_+","+M+","+p,g),h=i?"s2n":n.door,f=i?1:n.doorW||2,u=i?"n":h,d=u==="n"||u==="s"?n.x+(n.w>>1):n.z+(n.d>>1),x=(_,M)=>{let p=u==="n"||u==="s"?_:M,g=d-(f>>1);return p<g||p>=g+f?!1:u==="n"&&M===n.z||u==="s"&&M===a||u==="w"&&_===n.x||u==="e"&&_===o};for(let _=n.x;_<=o;_++)for(let M=n.z;M<=a;M++){let p=_===n.x||_===o||M===n.z||M===a,g=(_===n.x||_===o)&&(M===n.z||M===a);c(_,r,M,e(n.floor||"planks")),c(_,r+n.h+1,M,e(n.roof));for(let P=r+1;P<=r+n.h;P++){if(!p){c(_,P,M,0);continue}if(x(_,M)&&P<=r+2){c(_,P,M,i?e("door"):0);continue}let D=_===n.x||_===o?M-n.z:_-n.x,w=!g&&P===r+2&&D%3===1&&!x((_===n.x||_===o,_),M)&&n.h>=4;c(_,P,M,e(w?"glass":n.wall))}}for(let[_,M,p,g]of n.props||[])c(n.x+M,r+1+p,n.z+g,e(_));return s}function sp(n,t){let e=w=>n.num(w),i=t.GY,s=t.sidewalk,r=t.bound,o=t.homes.map(w=>Object.assign({floor:"planks",door:"n",isHome:!0},w)),a=t.buildings.concat(o),c=a.map(w=>({b:w,arr:[...Dv(w,t,e,!!w.isHome)].map(([R,I])=>R.split(",").map(Number).concat(I))})),h=new Set;for(let w of a){let R=w.isHome?"n":w.door,I=w.x+w.w-1,k=w.z+w.d-1,S=w.x+(w.w>>1),C=w.z+(w.d>>1),L={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]}[R],F=R==="w"?w.x-1:R==="e"?I+1:S,q=R==="n"?w.z-1:R==="s"?k+1:C;for(let W=0;W<14&&!t.roads.some(G=>ji(G,F,q,s));W++){for(let G of[-1,0,1])h.add((L[0]?F:F+G)+","+(L[0]?q+G:q));F+=L[0],q+=L[1]}}let f=t.park,u=f.pond,d=(w,R)=>w>=f.x&&w<f.x+f.w&&R>=f.z&&R<f.z+f.d,x=new Set;for(let w of t.roads){let R=w[2]-w[0]>w[3]-w[1];for(let I=R?w[0]:w[1];I<=(R?w[2]:w[3]);I+=12)for(let k of[-1,1]){let S=R?I:k<0?w[0]-s:w[2]+s,C=R?k<0?w[1]-s:w[3]+s:I;t.roads.some(L=>L!==w&&ji(L,S,C,s+2))||[-1,0,1].some(L=>[-1,0,1].some(F=>h.has(S+L+","+(C+F))))||x.add(S+","+C)}}let _=(w,R)=>{for(let I of t.roads)if(ji(I,w,R)){let k=I[2]-I[0]>I[3]-I[1];return t.roads.find(L=>L!==I&&ji(L,w,R,5)&&!ji(L,w,R))?(k?w:R)&1?e("crossing"):e("road"):t.roads.some(L=>L!==I&&ji(L,w,R))?e("road"):(k?R===Math.round((I[1]+I[3])/2):w===Math.round((I[0]+I[2])/2))&&((k?w:R)%4+4)%4<2?e("road_line"):e("road")}return t.roads.some(I=>ji(I,w,R,s))||h.has(w+","+R)?e("sidewalk"):d(w,R)&&w>=u[0]&&w<=u[2]&&R>=u[1]&&R<=u[3]?e("water"):e("grass")},M=new Set(f.trees.map(([w,R])=>w+","+R));for(let w=-r+2;w<=r-2;w+=6)for(let[R,I]of[[w,-r+1],[w,r-1],[-r+1,w],[r-1,w]])t.roads.some(k=>ji(k,R,I,s+1))||M.add(R+","+I);let p=t.secrets||{rooms:[]},g=(p.board?p.board.ops:[]).concat(...p.rooms.map(w=>w.ops));function P(w,R){let I=new Uint8Array(16384),k=w*16,S=R*16,C=(L,F,q,W)=>{F>0&&F<64&&(I[Fn(L,F,q)]=W)};for(let L=0;L<16;L++)for(let F=0;F<16;F++){let q=k+F,W=S+L;I[Fn(F,0,L)]=e("bedrock");for(let H=1;H<i-3;H++)I[Fn(F,H,L)]=e("stone");for(let H=i-3;H<i;H++)I[Fn(F,H,L)]=e("dirt");let G=_(q,W);if(I[Fn(F,i,L)]=G,G===e("water")){I[Fn(F,i-1,L)]=e("sand");continue}if(Math.abs(q)>r||Math.abs(W)>r){C(F,i+1,L,e("hedge")),C(F,i+2,L,e("hedge"));continue}if(x.has(q+","+W)){for(let H=i+1;H<=i+3;H++)C(F,H,L,e("lamp_pole"));C(F,i+4,L,e("lantern"));continue}if(M.has(q+","+W)){for(let H=i+1;H<=i+3;H++)C(F,H,L,e("log"));continue}G===e("grass")&&d(q,W)&&ip(q,W)<.06&&C(F,i+1,L,e(["flower_rose","flower_dandelion","flower_cornflower","tallgrass"][Math.floor(ip(W,q)*4)]))}for(let L of M){let[F,q]=L.split(",").map(Number);for(let W=-2;W<=2;W++)for(let G=-2;G<=2;G++)for(let H=3;H<=5;H++){if(Math.abs(W)+Math.abs(G)>(H===5?1:3))continue;let lt=F+W-k,j=q+G-S;lt<0||lt>=16||j<0||j>=16||W===0&&G===0&&H===3||C(lt,i+H+1,j,e("leaves"))}}for(let{b:L,arr:F}of c)if(!(L.x>k+16-1||L.x+L.w-1<k||L.z>S+16-1||L.z+L.d-1<S))for(let[q,W,G,H]of F){let lt=q-k,j=G-S;lt>=0&&lt<16&&j>=0&&j<16&&C(lt,W,j,H)}for(let[L,F,q,W,G,H=q,lt=W,j=G]of g){if(H<k||q>k+16-1||j<S||G>S+16-1)continue;let _t=F==="air"?0:e(F);for(let at=Math.max(q,k);at<=Math.min(H,k+16-1);at++)for(let nt=Math.max(G,S);nt<=Math.min(j,S+16-1);nt++)for(let gt=W;gt<=lt;gt++){let kt=at===q||at===H||gt===W||gt===lt||nt===G||nt===j;C(at-k,gt,nt-S,L==="hollow"&&!kt?0:_t)}}for(let[L,F,q]of f.benches){let W=L-k,G=F-S;W>=0&&W<16&&G>=0&&G<16&&C(W,i+1,G,e("stairs_planks"+["","_e","_s","_w"][q]))}for(let[L,F,q,W]of t.cars)for(let G=0;G<4;G++)for(let H=0;H<2;H++){let lt=L+(W==="x"?G:H),j=F+(W==="x"?H:G),_t=lt-k,at=j-S;_t<0||_t>=16||at<0||at>=16||(C(_t,i+1,at,e(q)),C(_t,i+2,at,e(G===1||G===2?"glass":q)))}return I}let D={x:t.spawn[0],y:i+1,z:t.spawn[1],stele:{x:0,y:i+1,z:0}};return{genChunk:P,findSpawn:()=>D,height:()=>i,baseHeight:()=>i,biomeOf:()=>"town",villages:{around:()=>[]},homes:o,buildings:t.buildings,GY:i}}function rp(n,t,e,i,s){return n?t>n.x&&t<n.x+n.w-1&&i>n.z&&i<n.z+n.d-1&&e>=s+1&&e<=s+n.h:!1}function op(n,t,e){let i=[];for(let s=n.x;s<n.x+n.w;s++)for(let r=n.z;r<n.z+n.d;r++)for(let o=t+1;o<=t+n.h;o++)(s===n.x||s===n.x+n.w-1||r===n.z||r===n.z+n.d-1)&&e(s,o,r)&&i.push([s,o,r]);return i}var Jh=18;function oo(n,t,e=1){let i=t+n.h+1;return{slab:i,roof:e===2?i+n.h+1:i,ladder:[n.x+1,n.z+n.d-2],h:e===2?n.h*2+1:n.h}}function ap(n,t,e={}){let i=e.floors===2?2:1,s=e.theme||"none",r=oo(n,t,i),o=[],a=(p,g,P,D)=>o.push([p,g,P,D]),c=n.x+n.w-1,h=n.z+n.d-1,f=n.x+(n.w>>1),u=f,d=n.z+(n.d>>1),x=(p,g)=>s==="castle"?"stone_bricks":s==="tree"?g?"log":"planks":s==="lighthouse"?(p-t)%4<2?"wool":"wool_red":e.wall||n.wall,_={castle:"stone_bricks",tree:"leaves",lighthouse:"wool_red"}[s]||n.roof;for(let p=n.x;p<=c;p++)for(let g=n.z;g<=h;g++){let P=p===n.x||p===c||g===n.z||g===h,D=(p===n.x||p===c)&&(g===n.z||g===h),w=p===n.x||p===c?g-n.z:p-n.x,R=p===r.ladder[0]&&g===r.ladder[1];for(let I=t+1;I<=t+Jh;I++)if(I>r.roof)a(p,I,g,"air");else if(I===r.roof)a(p,I,g,_);else if(P){if(p===f&&g===n.z&&I<=t+2)continue;let k=(I-t-1)%(n.h+1);a(p,I,g,!D&&k===1&&w%3===1&&n.h>=4?"glass":x(I,D))}else i===2&&I===r.slab?a(p,I,g,R?"air":"planks"):i===2&&R&&I<r.slab&&a(p,I,g,"ladder")}let M=r.roof;if(s==="tree")for(let p=n.x-1;p<=c+1;p++)for(let g=n.z-1;g<=h+1;g++){let P=Math.max(n.x-p,p-c,0),D=Math.max(n.z-g,g-h,0),w=Math.min(p-n.x,c-p,g-n.z,h-g);P||D||(w>=1&&a(p,M+1,g,"leaves"),w>=2&&a(p,M+2,g,"leaves"))}if(s==="lighthouse")for(let p=u-1;p<=u+1;p++)for(let g=d-1;g<=d+1;g++){let P=p!==u||g!==d;for(let D=M+1;D<=M+3;D++)a(p,D,g,(D-M)%2?"wool":"wool_red");a(p,M+4,g,P?"glass":"lantern"),a(p,M+5,g,"wool_red")}if(s==="castle")for(let p=n.x;p<=c;p++)for(let g=n.z;g<=h;g++){let P=p===n.x||p===c||g===n.z||g===h,D=(p===n.x||p===c)&&(g===n.z||g===h),w=p===n.x||p===c?g-n.z:p-n.x;D?(a(p,M+1,g,"stone_bricks"),a(p,M+2,g,"stone_bricks"),a(p,M+3,g,"stone_bricks")):P&&w%2===0&&a(p,M+1,g,"stone_bricks")}return o}function lp(n,t=Math.random){let e=i=>{let s=i.slice();for(let r=s.length-1;r>0;r--){let o=Math.floor(t()*(r+1));[s[r],s[o]]=[s[o],s[r]]}return s};return{d:n,turn:0,tries:0,coins:0,right:0,phase:"talk",cards:n.turns.map(i=>e(i.cards)),check:e(n.check.options.map((i,s)=>({zh:i,ok:s===n.check.answer})))}}function cp(n,t){if(n.phase!=="talk")return{ok:!1};let e=n.cards[n.turn][t];if(!e)return{ok:!1};if(!e.ok)return n.tries++,{ok:!1,card:e};let i=n.tries===0;return i&&(n.coins++,n.right++),n.turn++,n.tries=0,n.turn>=n.d.turns.length&&(n.phase="check"),{ok:!0,first:i,card:e,next:n.phase}}function hp(n,t){if(n.phase!=="check")return{ok:!1};let e=n.check[t];return n.phase="done",e&&e.ok&&(n.coins+=2),{ok:!!(e&&e.ok),coins:n.coins}}function Il(n,t,e=1.2){if(n.wait>0){n.wait-=t,n.v={x:0,y:0,z:0};return}let i=n.route,s=i[n.ri%i.length],r=s[0]+.5-n.p.x,o=s[1]+.5-n.p.z,a=Math.hypot(r,o);if(a<.15){n.ri=(n.ri+1)%i.length,n.wait=s[2]?0:1.5;return}let c=Math.min(a,e*t);n.p.x+=r/a*c,n.p.z+=o/a*c,n.yaw=Math.atan2(-r,-o),n.v={x:r/a*e,y:0,z:o/a*e}}var Bn={skin:["#F3D6B8","#E7CDA6","#C99A6B","#8C5A3A","#5C3A24"],hair:["short","long","bun","spiky","none"],hairColor:["#151714","#5C3A24","#C9904F","#D9B860","#C2443A"],top:["#2F5A34","#3F6E9A","#C2443A","#D9A63A","#C9709F","#EFEBDD","stripe","star"],bottom:["#26302A","#3F6E9A","#8C6640","#5E6660"],hat:["none","cap","beanie","bow","flower","tophat","crown"],glasses:[!1,!0],acc:["none","scarf","goldbadge","backpack","cape","koala"]},Nv=()=>({skin:1,hair:0,hairColor:0,top:0,bottom:0,hat:0,glasses:0,acc:0});function Ki(n){let t=Nv();for(let e in t){let i=n&&Number.isInteger(n[e])?n[e]:t[e];t[e]=Math.max(0,Math.min(Bn[e].length-1,i))}return t}var up=n=>({skin:Bn.skin[n.skin],hair:Bn.hair[n.hair],hairColor:Bn.hairColor[n.hairColor],top:Bn.top[n.top],bottom:Bn.bottom[n.bottom],hat:Bn.hat[n.hat],glasses:Bn.glasses[n.glasses],acc:Bn.acc[n.acc]}),fp=(n,t,e,i)=>{let s=n[e+":"+i];return!!s&&!t.has(s)},dp=n=>Object.fromEntries(n.items.filter(t=>t.slot).map(t=>[t.slot+":"+t.value,t.id]));function pp(n,t,{coins:e=0,hasHome:i=!1}={}){return n?t.has(n.id)?{ok:!1,reason:"owned"}:n.needHome&&!i?{ok:!1,reason:"home"}:e<n.price?{ok:!1,reason:"coins",short:n.price-e}:{ok:!0}:{ok:!1,reason:"missing"}}var mp=n=>Array.from(String(n??"").replace(/[\u0000-\u001f<>]/g,"").trim()).slice(0,12).join("");var ao=8,ar=3,wn=(n,t)=>{let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e},gp=n=>(/^[aeiou]/i.test(n)?"an ":"a ")+n,jh=n=>n.charAt(0).toUpperCase()+n.slice(1),Kh=n=>String(n??"").toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim(),kv=(n,t)=>!!Kh(t)&&[n.a].concat(n.alts||[]).some(e=>Kh(e)===Kh(t)),xp=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],Fv=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];function Qi(n){return n>=100?"one hundred"+(n%100?" and "+Qi(n%100):""):n<20?xp[n]:Fv[Math.floor(n/10)]+(n%10?"-"+xp[n%10]:"")}function _p(n,t=Math.random,e=()=>!1){let i=n.exam.map((s,r)=>s.type==="typed"?{...s,k:r}:{...s,k:r,cards:wn(s.opts.map((o,a)=>({t:o,ok:a===s.a})),t)});return{job:n,i:0,right:0,answers:[],qs:ir(i,s=>e(String(s.k))),done:!1}}function yp(n,t){if(n.done)return null;let e=n.qs[n.i],i=e.type==="typed",s=i?kv(e,t):!!(e.cards[t]&&e.cards[t].ok);return n.answers.push(s),s&&n.right++,n.i++,n.i>=n.qs.length&&(n.done=!0),{ok:s,typed:i,answer:i?e.a:e.opts[e.a],text:i?String(t):(e.cards[t]||{}).t}}var vp=n=>n.done&&n.right>=ao;function bp(n,t=Math.random,e=()=>!1){let i=n.task,s=(c,h)=>wn(c,t).slice(0,h),r=(c,h)=>({t:c,ok:h}),o=(c,h,f=(u,d)=>"k"+d)=>ir(wn(c.map((u,d)=>({x:u,key:f(u,d)})),t),u=>e(u.key)).slice(0,h);if(i.kind==="go"){let c=o(i.calls,1,h=>h.to)[0].x;return{kind:"go",to:c.to,en:c.en,zh:c.zh,pay:i.pay||5,tries:0}}let a;if(i.kind==="cases")a=o(i.cases,ar).map(({x:c,key:h})=>({key:h,en:`${i.who}: "${c.says}"`,zh:c.zh,cards:wn([r(c.a,!0),...c.wrong.map(f=>r(f,!1))],t)}));else if(i.kind==="judge")a=o(i.items,ar).map(({x:c,key:h})=>{let f=s(i.students,1)[0],u="That's right! Good job.",d=_=>`Almost! Say: "${_}"`,x=c.ok?[r(u,!0),r(d(c.wrong[0]),!1),r(d(c.wrong[1]||c.wrong[0]),!1)]:[r(d(c.fix),!0),r(u,!1),r(d(c.wrong[0]),!1)];return{key:h,en:`${f} says: "${c.says}"`,zh:"\u9019\u53E5\u8A71\u5C0D\u4E0D\u5C0D\uFF1F\u9078\u8001\u5E2B\u8981\u8AAA\u7684\u8A71\u3002",cards:wn(x,t)}});else if(i.kind==="change")a=o(i.items.map(c=>({it:c,pay:c.price<50&&t()<.5?50:100})),ar,(c,h)=>"k"+h+"p"+c.pay).map(({x:{it:c,pay:h},key:f})=>{let u=h-c.price,d=[u+10,u-5,u+5,c.price,u-10].filter(_=>_>0&&_!==u&&_<200),x=[...new Set(d)].slice(0,2);return{key:f,en:`${jh(gp(c.en))} is ${Qi(c.price)} dollars. The customer gives you ${Qi(h)} dollars. How much change do you give?`,zh:`${c.zh} ${c.price} \u5143\uFF0C\u5BA2\u4EBA\u7D66 ${h} \u5143\uFF0C\u8981\u627E\u591A\u5C11\u9322\uFF1F`,cards:wn([r(jh(Qi(u))+" dollars.",!0),...x.map(_=>r(jh(Qi(_))+" dollars.",!1))],t),change:u}});else if(i.kind==="order")a=Array.from({length:ar},()=>{let[c,h]=s(i.foods,2),f=1+Math.floor(t()*3),u=1+Math.floor(t()*3),d=(p,g)=>g===1?gp(p.sg):Qi(g)+" "+p.pl,x=(p,g,P,D)=>p.icon.repeat(g)+" \uFF0B "+P.icon.repeat(D),_=s(i.foods.filter(p=>p!==c&&p!==h),1)[0],M=[f===u?x(c,f%3+1,h,u):x(c,u,h,f),x(c,f,_,u)];return{en:`Customer: "I'd like ${d(c,f)} and ${d(h,u)}, please."`,zh:"\u5BA2\u4EBA\u9EDE\u4E86\u4EC0\u9EBC\uFF1F\u9078\u5C0D\u7684\u9910\u76E4\u3002",cards:wn([r(x(c,f,h,u),!0),...M.map(p=>r(p,!1))],t)}});else if(i.kind==="library"){let c=o(i.books,ar),h=wn([0,1,2],t),f=x=>i.shelves.find(_=>_.id===x),u=x=>`The ${x.en} shelf.`,d=()=>s(i.readers,1)[0];a=c.map(({x,key:_},M)=>{let p=f(x.s),g=s(i.shelves.filter(D=>D.id!==x.s),2),P=h[M%3];return P===0?{key:_,en:`${d()}: "${s(i.borrow,1)[0].replace("{topic}",p.topic)}"`,zh:"\u8B80\u8005\u60F3\u501F\u4EC0\u9EBC\u66F8\uFF1F\u9078\u4E00\u672C\u7D66\u4ED6\u3002",cards:wn([r(x.t,!0),...g.map(D=>r(s(i.books.filter(w=>w.s===D.id),1)[0].t,!1))],t)}:{key:_,en:P===1?`${i.who}: "${i.shelve.replace("{t}",x.t)}"`:`${d()}: "${i.giveBack.replace("{t}",x.t)}"`,zh:P===1?"\u9019\u672C\u66F8\u8981\u653E\u5728\u54EA\u500B\u66F8\u67B6\uFF1F":"\u8B80\u8005\u9084\u66F8\u4E86\uFF0C\u9019\u672C\u66F8\u8981\u653E\u56DE\u54EA\u500B\u66F8\u67B6\uFF1F",cards:wn([r(u(p),!0),...g.map(D=>r(u(D),!1))],t)}})}else{if(i.kind==="police")return{kind:"police",i:0,right:0,coins:0,n:ar};if(i.kind==="bus")return{kind:"bus",i:0,right:0,coins:0,pass:Bv(i,t,e),tries:0}}return{kind:"quiz",i:0,right:0,qs:a,coins:0}}function Ov(n,t){let e=n.kinds[t.kind];return{en:`a ${e.en} with ${t.hat.en}. ${e.he} is wearing a ${t.shirt.en} shirt`+(t.glasses?" and glasses.":`. ${e.he} doesn't wear glasses.`),zh:`${t.hat.none?"\u6C92\u6234\u5E3D\u5B50":"\u6234"+t.hat.zh}\u7684${e.zh}\uFF0C\u7A7F${t.shirt.zh}\u4E0A\u8863\uFF0C${t.glasses?"\u6709\u6234\u773C\u93E1":"\u6C92\u6234\u773C\u93E1"}`}}function Mp(n,t=Math.random){let e=f=>f[Math.floor(t()*f.length)],i=Object.keys(n.kinds),s={kind:e(i),hat:e(n.hats),shirt:e(n.shirts),glasses:t()<.5},r={kind:()=>({...s,kind:i.find(f=>f!==s.kind)}),hat:()=>({...s,hat:e(n.hats.filter(f=>f.i!==s.hat.i))}),shirt:()=>({...s,shirt:e(n.shirts.filter(f=>f.i!==s.shirt.i))}),glasses:()=>({...s,glasses:!s.glasses})},o=wn([s,...wn(Object.keys(r),t).slice(0,n.spots.length-1).map(f=>r[f]())],t),a=Ov(n,s),c=e(n.clues),h=f=>({skin:Math.floor(t()*5),hair:e(n.kinds[f.kind].hair),hairColor:Math.floor(t()*4),top:f.shirt.i,bottom:Math.floor(t()*4),hat:f.hat.i,glasses:f.glasses?1:0,acc:0});return{people:o.map(f=>Object.assign({},f,{av:h(f)})),right:o.indexOf(s),en:c.en.replace("{d}",a.en),zh:c.zh.replace("{dz}",a.zh)+"\u3002"}}function Bv(n,t=Math.random,e=()=>!1){let i=ir(wn(n.stops,t),o=>e(o.id)).slice(0,n.per),s=wn(n.passengers,t),r=o=>o[Math.floor(t()*o.length)];return i.map((o,a)=>{let c=t()<.5,h=r(o.why),f=c?r(n.direct).replace("{stop}",o.en):h[0];return{to:o.id,who:s[a%s.length],direct:c,en:`${s[a%s.length]}: "${f}"`,zh:c?`\u4E58\u5BA2\u8981\u53BB${o.zh}\u3002`:h[1]}})}var Qh=(n,t,e)=>n.stops.find(i=>Math.hypot(t-i.at[0],e-i.at[1])<=(n.near||4))||null;function Sp(n,t){if(n.kind!=="quiz"||n.i>=n.qs.length)return null;let e=n.qs[n.i],i=e.cards[t];if(!i)return null;let s=!!i.ok;return s&&(n.right++,n.coins+=2),n.i++,{ok:s,answer:e.cards.find(r=>r.ok).t,text:i.t,done:n.i>=n.qs.length}}var wp=n=>({lic:Object.assign({},n&&n.lic),wear:n&&n.wear||null,done:Object.assign({},n&&n.done),go:n&&n.go||null}),Ap=20,Tp=(n,t)=>Math.max(0,Ap-(n.go&&n.go.d===t?n.go.n:0));function Ep(n,t,e){let i=n.go&&n.go.d===t?n.go:n.go={d:t,n:0},s=Math.max(0,Math.min(e,Ap-i.n));return i.n+=s,s}var Vv=[["Can you say this in English?","\u4F60\u6703\u7528\u82F1\u6587\u8AAA\u9019\u53E5\u55CE\uFF1F"],["How do you say this in English?","\u9019\u53E5\u82F1\u6587\u600E\u9EBC\u8AAA\uFF1F"],["Your turn! Say it in English.","\u63DB\u4F60\u4E86\uFF01\u7528\u82F1\u6587\u8AAA\u8AAA\u770B\u3002"]],tu=(n,t)=>n[Math.floor(t()*n.length)],lo=n=>typeof n=="string"&&/^[A-Z0-9"]/.test(n)&&/[.!?]$/.test(n);function Gv(n,t,{learned:e={},mistakes:i={}}={}){let s=(n==="pattern"?"p:":"ph:")+t+":";for(let o in i)if(o.startsWith(s)&&i[o]&&!i[o].d)return 0;let r=e[n+":"+t];return r&&r.at?2:1}function Hv(n,t){if(!n)return[];let e=new Map((t.patterns||[]).map(s=>[s.id,s])),i=new Map((t.phrases||[]).map(s=>[s.id,s]));return(n.patterns||[]).filter(s=>e.has(s)).map(s=>({kind:"pattern",id:s,item:e.get(s)})).concat((n.phrases||[]).filter(s=>i.has(s)).map(s=>({kind:"phrase",id:s,item:i.get(s)})))}function Cp(n,t,e={},i=Math.random){let s=Hv(n,t);if(!s.length)return null;let r=[[],[],[]];for(let a of s)r[Gv(a.kind,a.id,e)].push(a);let o=r.find(a=>a.length);for(let a=0;a<6;a++){let c=tu(o,i),h,f;if(c.kind==="pattern"){let _=(c.item.ex||[]).concat(c.item.extra||[]).filter(M=>lo(M.en)&&M.zh);if(h=tu((c.item.ex||[]).filter(M=>lo(M.en)&&M.zh),i),!h)continue;f=_.filter(M=>M.en!==h.en&&M.zh!==h.zh).map(M=>M.en)}else{if(!lo(c.item.ex)||!c.item.exZh)continue;h={en:c.item.ex,zh:c.item.exZh},f=s.filter(_=>_.kind==="phrase"&&_.id!==c.id&&lo(_.item.ex)).map(_=>_.item.ex),f.length<2&&(f=f.concat((t.phrases||[]).filter(_=>_.tag===c.item.tag&&_.id!==c.id&&lo(_.ex)).map(_=>_.ex)))}let u=[...new Set(f.filter(_=>_!==h.en))].sort(()=>i()-.5).slice(0,2);if(u.length<2)continue;let[d,x]=tu(Vv,i);return{npc:d,zh:x,say:h.zh,cards:[{en:h.en,ok:!0}].concat(u.map(_=>({en:_,ok:!1}))),src:c.kind+":"+c.id}}return null}function gs(n,t=null){let e=up(n),i=new on,s=[],r={stripe:"#EFEBDD",star:"#2B3F5C"},o=r[e.top]?e.top:null;o&&(e.top=r[o]),t&&(e.top=t.top||e.top,t.hat&&t.hat!=="none"&&(e.hat="none"));let a=(x,_,M,p,g,P,D,w=i)=>{let R=new fn({color:p});R.userData.base=new jt(p),s.push(R);let I=new Ne(new an(x,_,M),R);return I.position.set(g,P,D),w.add(I),I},c=(x,_,M,p,g,P)=>{let D=a(x,_,M,p,g,P,0);return D.geometry.translate(0,-_/2+.05,0),D.position.y+=_/2-.05,D},h=c(.24,.75,.26,e.bottom,-.14,.375),f=c(.24,.75,.26,e.bottom,.14,.375);if(a(.56,.7,.3,e.top,0,1.1,0),o==="stripe"&&!t)for(let x of[.86,1.06,1.26])a(.57,.08,.31,"#C2443A",0,x,0);o==="star"&&!t&&(a(.22,.07,.02,"#F2C46B",0,1.16,-.16),a(.07,.22,.02,"#F2C46B",0,1.16,-.16),a(.14,.14,.02,"#F2C46B",0,1.16,-.158));let u=c(.18,.66,.2,e.top,-.38,1.12),d=c(.18,.66,.2,e.top,.38,1.12);if(a(.12,.14,.18,e.skin,-.38,.84,0),a(.12,.14,.18,e.skin,.38,.84,0),a(.5,.48,.46,e.skin,0,1.7,0),a(.08,.08,.02,"#151714",-.11,1.74,-.235),a(.08,.08,.02,"#151714",.11,1.74,-.235),a(.14,.04,.02,"#C2443A",0,1.6,-.235),e.hair==="short"&&a(.54,.16,.5,e.hairColor,0,1.97,.02),e.hair==="long"&&(a(.54,.16,.5,e.hairColor,0,1.97,.02),a(.54,.5,.12,e.hairColor,0,1.7,.25)),e.hair==="bun"&&(a(.54,.14,.5,e.hairColor,0,1.96,.02),a(.22,.2,.22,e.hairColor,0,2.12,.12)),e.hair==="spiky")for(let x of[-.18,0,.18])a(.14,.24,.4,e.hairColor,x,2.02,.02);if(e.hat==="cap"&&(a(.56,.14,.52,"#C2443A",0,2.03,.02),a(.4,.04,.2,"#C2443A",0,1.97,-.32)),e.hat==="beanie"&&a(.56,.24,.52,"#3F6E9A",0,2.06,.02),e.hat==="bow"&&(a(.2,.14,.06,"#C9709F",-.12,2.02,-.1),a(.2,.14,.06,"#C9709F",.12,2.02,-.1)),e.hat==="flower"&&["#C2443A","#F2C46B","#C9709F","#EFEBDD","#3F6E9A","#F2C46B"].forEach((x,_)=>{let M=_/6*Math.PI*2;a(.12,.1,.12,x,Math.sin(M)*.24,1.99,Math.cos(M)*.22)}),e.hat==="tophat"&&(a(.62,.04,.58,"#151714",0,1.97,.02),a(.38,.38,.36,"#151714",0,2.18,.02),a(.39,.06,.37,"#C2443A",0,2.03,.02)),e.hat==="crown"){a(.5,.12,.46,"#D9A63A",0,2,.02);for(let[x,_]of[[-.2,-.2],[0,-.2],[.2,-.2],[-.2,.22],[.2,.22]])a(.09,.12,.06,"#D9A63A",x,2.12,_);a(.07,.07,.02,"#C2443A",0,2,-.215)}if(e.acc==="scarf"&&(a(.56,.1,.34,"#C2443A",0,1.43,0),a(.12,.3,.04,"#C2443A",.12,1.26,-.18)),e.acc==="goldbadge"&&a(.12,.12,.03,"#D9A63A",.14,1.28,-.165),e.acc==="backpack"&&(a(.42,.5,.18,"#D9A63A",0,1.1,.24),a(.3,.16,.04,"#8C6640",0,1,.34)),e.acc==="cape"&&a(.56,.95,.04,"#6E3F8C",0,.98,.18),e.acc==="koala"){a(.44,.42,.18,"#8E979B",0,1.02,.24),a(.4,.34,.2,"#A9B1B5",0,1.36,.27);for(let x of[-.23,.23])a(.17,.17,.1,"#8E979B",x,1.5,.25),a(.09,.09,.02,"#E3C4C9",x,1.5,.31);a(.1,.15,.04,"#26302A",0,1.33,.38);for(let x of[-.11,.11])a(.05,.06,.02,"#151714",x,1.42,.375);a(.24,.24,.02,"#D5DADC",0,1,.335)}if(e.glasses&&(a(.16,.12,.02,"#26302A",-.12,1.74,-.245),a(.16,.12,.02,"#26302A",.12,1.74,-.245)),t){let x=t.hatColor||"#F4F1E8",_=t.extraColor||"#26302A";t.hat==="chef"&&(a(.5,.1,.48,x,0,1.98,.02),a(.44,.36,.42,x,0,2.2,.02)),t.hat==="helmet"&&(a(.6,.22,.56,x,0,2.04,.02),a(.68,.04,.66,x,0,1.94,.04),a(.12,.1,.02,"#C2443A",0,2.06,-.255)),t.hat==="cap"&&(a(.56,.14,.52,x,0,2.03,.02),a(.4,.04,.2,x,0,1.97,-.32)),t.hat==="nurse"&&(a(.4,.12,.3,x,0,2,0),a(.08,.08,.02,"#C2443A",0,2,-.155)),t.extra==="apron"&&a(.44,.62,.03,_,0,1,-.165),t.extra==="tie"&&a(.08,.36,.03,_,0,1.22,-.165),t.extra==="bag"&&(a(.06,.62,.32,_,.32,1.12,0),a(.12,.26,.34,_,.36,.86,0)),t.extra==="stethoscope"&&(a(.04,.3,.03,_,-.12,1.28,-.165),a(.04,.3,.03,_,.12,1.28,-.165),a(.1,.1,.03,"#B9B6AE",.12,1.1,-.17)),t.extra==="badge"&&a(.12,.12,.03,_,-.14,1.28,-.165)}return i.userData={legL:h,legR:f,armL:u,armR:d,mats:s},i}function xs(n,t,e,i){let s=n.userData,r=Math.sin(e*9)*Math.min(1,t/4)*.7;s.legL.rotation.x=r,s.legR.rotation.x=-r,s.armL.rotation.x=-r,s.armR.rotation.x=r;for(let o of s.mats)o.color.copy(o.userData.base).multiplyScalar(i)}var Rp=()=>{let n=new on,t=[],e=(i,s,r,o,a,c,h,f=n)=>{let u=new fn({color:o});u.userData.base=new jt(o),t.push(u);let d=new Ne(new an(i,s,r),u);return d.position.set(a,c,h),f.add(d),d};return n.userData.mats=t,{g:n,bx:e}};function Pp(n){let{g:t,bx:e}=Rp(),i=(s,r,o)=>{for(let a of s)for(let c of r)e(.16,o,o,"#26302A",a,o/2,c)};if(n==="bike"){for(let s of[-.55,.55])e(.08,.5,.5,"#26302A",0,.25,s),e(.1,.2,.2,"#B9B6AE",0,.25,s);e(.08,.08,1.1,"#C2443A",0,.5,0),e(.08,.4,.08,"#C2443A",0,.65,-.5),e(.5,.06,.06,"#26302A",0,.86,-.5),e(.22,.06,.3,"#26302A",0,.62,.3)}else if(n==="scooter"){e(.3,.06,1,"#3F6E9A",0,.1,0);for(let s of[-.45,.45])e(.08,.16,.16,"#26302A",0,.08,s);e(.06,.95,.06,"#B9B6AE",0,.58,-.46),e(.5,.06,.06,"#26302A",0,1.05,-.46)}else if(n==="car")e(1.3,.55,2.4,"#C2443A",0,.55,0),e(1.2,.4,1,"#CFE3DF",0,1.02,.15),e(1.32,.08,1.02,"#C2443A",0,1.25,.15),e(.3,.14,.04,"#F2C46B",-.42,.62,-1.21),e(.3,.14,.04,"#F2C46B",.42,.62,-1.21),i([-.66,.66],[-.8,.8],.44);else if(n==="bus"){e(1.9,1.5,4.6,"#D9A63A",0,1,0);for(let s of[-1.6,-.6,.4,1.4])e(1.92,.5,.7,"#CFE3DF",0,1.25,s);e(1.6,.5,.04,"#CFE3DF",0,1.25,-2.31),e(1.92,.12,4.62,"#26302A",0,.5,0),i([-.9,.9],[-1.5,1.5],.6)}else n==="boat"&&(e(1.1,.36,2.2,"#8C6640",0,-.05,0),e(.9,.06,1.9,"#C49A63",0,.12,0),e(1.12,.1,.5,"#EFEBDD",0,.16,-.9));return t}function Ip(n){let{g:t,bx:e}=Rp(),i={dog:["#B88B55","#5C3A24"],cat:["#8C8A84","#5E6660"],rabbit:["#EFEBDD","#E8B4AC"],dalmatian:["#F4F1E8","#151714"]}[n]||["#B88B55","#5C3A24"],s=[-.12,.12].flatMap(o=>[-.18,.18].map(a=>e(.1,.22,.1,i[0],o,.11,a)));e(.32,.26,.56,i[0],0,.34,0);let r=e(.3,.28,.28,i[0],0,.56,-.32);if(e(.05,.05,.02,"#151714",-.08,.6,-.465),e(.05,.05,.02,"#151714",.08,.6,-.465),e(.06,.04,.02,"#151714",0,.52,-.465),n==="rabbit"?(e(.08,.3,.06,i[0],-.08,.84,-.3),e(.08,.3,.06,i[0],.08,.84,-.3),e(.04,.2,.02,i[1],-.08,.84,-.335),e(.04,.2,.02,i[1],.08,.84,-.335),e(.12,.12,.12,"#FFFFFF",0,.38,.32)):n==="cat"?(e(.08,.1,.06,i[1],-.1,.74,-.3),e(.08,.1,.06,i[1],.1,.74,-.3),e(.06,.06,.4,i[0],0,.5,.42)):(e(.08,.16,.08,i[1],-.15,.6,-.28),e(.08,.16,.08,i[1],.15,.6,-.28),e(.06,.06,.24,i[0],0,.46,.36)),n==="dalmatian")for(let[o,a,c]of[[.165,.38,-.1],[-.165,.32,.12],[.1,.475,.15],[-.08,.475,-.12],[.155,.6,-.32]])e(.02+(Math.abs(o)>.15?0:.08),.08,.08+(Math.abs(o)>.15?0:-.06),i[1],o,a,c);return t.userData.legs=s,t.userData.head=r,t}function Lp(n,t,e,i){let s=n.userData,r=Math.sin(e*12)*Math.min(1,t/3)*.6;s.legs.forEach((o,a)=>{o.rotation.x=a%3===0?r:-r});for(let o of s.mats)o.color.copy(o.userData.base).multiplyScalar(i)}var Dp=(n,t)=>{for(let e of n.userData.mats)e.color.copy(e.userData.base).multiplyScalar(t)};function Np(n,{mode:t="local",member:e=null}={}){return t==="member"&&e&&e.ready()?{source:"member",balance:()=>e.balance()??0,earn:(s,r)=>(e.report({type:"game",item:r||"hero-world",correct:s,total:s}),e.balance()),canSpend:s=>(e.balance()??0)>=s,spend:async(s,r)=>{try{let o=await e.spend(s,r);return o&&o.ok?{ok:!0}:{ok:!1,reason:o&&o.reason||"coins"}}catch{return{ok:!1,reason:"offline"}}}}:{source:"local",balance:()=>n.coins,earn:s=>nr(n,s),canSpend:s=>n.coins>=s,spend:async s=>Oh(n,s)?{ok:!0}:{ok:!1,reason:"coins"}}}var ti=(n,t)=>{let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e},nu=n=>n.charAt(0).toUpperCase()+n.slice(1),Xv=n=>typeof n=="string"&&/^[A-Z0-9"']/.test(n)&&/[.!?]$/.test(n),eu=(n,t)=>t===1?n.sg:Qi(t)+" "+n.pl,qv=n=>n.length<2?n.join(""):n.length===2?n.join(" and "):n.slice(0,-1).join(", ")+", and "+n[n.length-1];function Op(n,t=Math.random){let e=ti(n.items,t).slice(0,n.lines).map(i=>{let s=1+Math.floor(t()*n.maxQty);return{id:i.id,n:s,en:eu(i,s),zh:i.zh}});return{lines:e,en:`${n.please} ${qv(e.map(i=>i.en))}.`,shelf:ti(n.items,t).map(i=>i.id)}}function Bp(n,t){let e=Object.fromEntries(n.map(i=>[i.id,i.n]));return{results:n.map(i=>({id:i.id,want:i.n,got:t[i.id]||0,ok:(t[i.id]||0)===i.n})),extra:Object.keys(t).filter(i=>t[i]>0&&!e[i])}}function zp(n,t=Math.random){let e=ti(n.customers,t);return Array.from({length:n.per},(i,s)=>{let[r,o]=ti(n.menu,t),a=t()<.3?2:1,c=t()<.3?2:1,h=n.say[Math.floor(t()*n.say.length)],f=eu(r,a),u=eu(o,c);return{who:e[s%e.length],en:h.replace("{A}",nu(f)).replace("{a}",f).replace("{b}",u),want:{[r.id]:a,[o.id]:c}}})}var Vp=(n,t)=>{let e=new Set(Object.keys(n).concat(Object.keys(t).filter(i=>t[i]>0)));for(let i of e)if((n[i]||0)!==(t[i]||0))return!1;return!0},$v=["first","second","third","fourth"],Yv=["\u4E00","\u4E8C","\u4E09","\u56DB"];function Zv(n,t,e){let i={left:n.filter(r=>r.x>t).sort((r,o)=>r.x-o.x),right:n.filter(r=>r.x<t).sort((r,o)=>o.x-r.x)},s=[];for(let r of["left","right"])i[r].forEach((o,a,c)=>{let h=i[r==="left"?"right":"left"];for(let f of[c[a-1],c[a+1]].filter(Boolean)){let u=r==="left"?"right":"left",d=(x,_)=>x.replace("{turn}",r).replace("{nth}",$v[a]).replace("{side}",u).replace("{next}",f.en).replace("{turnZh}",r==="left"?"\u5DE6":"\u53F3").replace("{nthZh}",Yv[a]).replace("{sideZh}",u==="left"?"\u5DE6":"\u53F3").replace("{nextZh}",_?f.zh:"");s.push({to:o.id,turn:r,nth:a,next:f.id,en:d(e.how),zh:d(e.howZh,!0),cards:[o.id,f.id,(h[a]||h[0]).id]})}});return s}function Gp(n,t,e,i=Math.random,s=()=>!1){let r=Zv(n,t,e),o=r.filter(h=>!s(h.to)),a=o.length?o:r,c=a[Math.floor(i()*a.length)];return Object.assign({},c,{cards:ti(c.cards,i),tries:0})}var Up=/^hanlin-[56]-u\d+$/,kp=n=>{let t=/^hanlin-(\d)-u(\d+)$/.exec(n);return t?`${t[1]==="5"?"\u4E94\u4E0A":"\u4E94\u4E0B"} Unit ${t[2]}`:n};function Hp(n,t){let e=(n||[]).filter(s=>Up.test(s.id)&&(s.sents||[]).length).map(s=>({id:s.id,title:s.title||kp(s.id),sents:s.sents}));if(e.length)return e;let i={};for(let s of t||[])for(let r of s.tb||[])if(Up.test(r))for(let[o,a]of(s.ex||[]).entries())(i[r]=i[r]||[]).push({key:s.id+":"+o,en:a.en,zh:a.zh});return Object.keys(i).sort().map(s=>({id:s,title:kp(s),sents:i[s]}))}function Wp(n,t,e){if(!n.length)return null;let i=new Set(n.map(r=>r.id));for(let r=(t||[]).length-1;r>=0;r--){let o=/^tb:(hanlin-[56]-u\d+):/.exec(t[r]&&t[r].id||"");if(o&&i.has(o[1]))return o[1]}let s=0;for(let r of String(e))s=s*31+r.charCodeAt(0)>>>0;return n[s%n.length].id}function Xp(n,t,e=Math.random,i={},s=()=>!1){let r=n.sents.filter(d=>Xv(d.en)&&d.zh),o=[],a=new Set,c=d=>(d.blanks||[]).find(x=>x.w&&new RegExp("\\b"+x.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b").test(d.en)&&(x.opts||[]).filter(_=>_!==x.w).length>=2),h=d=>{let x=ti(r.filter(_=>_.en!==d.en&&_.zh!==d.zh),e).map(_=>_.en).filter((_,M,p)=>p.indexOf(_)===M).slice(0,2);return x.length<2?null:{kind:"zh2en",key:d.key,en:i.zh2en||"How do we say this in English?",zh:d.zh,showZh:!0,cards:ti([{t:d.en,ok:!0}].concat(x.map(_=>({t:_,ok:!1}))),e),say:""}},f=d=>{let x=c(d);if(!x)return null;let _=ti(x.opts.filter(M=>M!==x.w),e).slice(0,2);return{kind:"blank",key:d.key,en:d.en.replace(new RegExp("\\b"+x.w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b"),"____"),zh:d.zh+(x.cue?`\uFF08\u7A7A\u683C\uFF1A${x.cue}\uFF09`:""),showZh:!0,cards:ti([{t:x.w,ok:!0}].concat(_.map(M=>({t:M,ok:!1}))),e),say:"",full:d.en}},u=ti(r,e);for(let d=0;d<t;d++){let x=d%2?f:h,_=null;for(let M of[!0,!1]){for(let p of u){if(a.has(p.key))continue;let g=x(p)||(x===f?h(p):null);if(g&&(!M||!s(g))){_=g,a.add(p.key);break}}if(_)break}_&&o.push(_)}return o}var qp=(n,t)=>n.steps.length===5?[t.seq5,t.seqZh5]:[t.seq4,t.seqZh4],Fp=n=>nu(n.v)+" "+n.r+".";function iu(n,t){let[e,i]=qp(n,t);return n.steps.map((s,r)=>({en:`${e[r]}, ${s.v} ${s.r}.`,zh:`${i[r]}\uFF0C${s.zh}\u3002`}))}function $p(n,t,e=Math.random){let i=n.steps.length,[s,r]=qp(n,t),o=iu(n,t);return n.steps.map((a,c)=>{let h=n.steps.slice(c+1),f=h.length?h[Math.floor(e()*h.length)]:n.steps[Math.floor(e()*c)],u=ti([{t:Fp(a),ok:!0},{t:Fp(f),ok:!1},{t:nu(a.x)+" "+a.r+".",ok:!1}],e);return{kind:"step",key:n.id+":"+c,en:t.ask.replace("{seq}",s[c]),zh:t.askZh.replace("{seq}",r[c]),cards:u,full:o[c].en,n:i}})}function jv(n,t,e=3){let i=2166136261;for(let o of String(t))i=Math.imul(i^o.charCodeAt(0),16777619)>>>0;let s=n.map((o,a)=>a),r=[];for(;r.length<Math.min(e,n.length);)i=Math.imul(i^i>>>13,2654435761)>>>0,r.push(s.splice(i%s.length,1)[0]);return r.map(o=>n[o].id)}function Yp(n,t,e,i){let s=[];if(!n.tut.done){let r=t.tutorial[n.tut.step];r?(n.tut.base==null&&(n.tut.base=e(r.stat)),e(r.stat)-n.tut.base>=r.need&&(s.push({kind:"tut",q:r}),n.tut.step++,n.tut.base=null,n.tut.step>=t.tutorial.length&&(n.tut.done=!0))):n.tut.done=!0}for(;n.main<t.main.length&&e(t.main[n.main].stat)>=t.main[n.main].need;)s.push({kind:"main",q:t.main[n.main]}),n.main++;if(!n.daily||n.daily.date!==i){let r=jv(t.daily,i);n.daily={date:i,picks:r,base:Object.fromEntries(r.map(o=>{let a=t.daily.find(c=>c.id===o);return[o,e(a.stat)]})),done:[]}}for(let r of n.daily.picks){if(n.daily.done.includes(r))continue;let o=t.daily.find(a=>a.id===r);o&&e(o.stat)-n.daily.base[r]>=o.need&&(n.daily.done.push(r),s.push({kind:"daily",q:o}))}return s}var Zp=(n,t,e,i)=>{let s=t.daily.find(r=>r.id===i);return Math.min(s.need,Math.max(0,e(s.stat)-(n.daily&&n.daily.base[i]||0)))};function Jp(n){let t=new Map;return(e,i,s)=>{let r=Math.floor(e/16),o=Math.floor(s/16),a=r+","+o,c=t.get(a);return c||(c=n.genChunk(r,o),t.set(a,c)),c[Fn(e-r*16,i,s-o*16)]}}function su(n,t,e,i,s=t.num("water")){let r=t.flat.solid,o=c=>{let h=t.get(c);return!!(h&&h.interact==="door")},a=c=>!r[c]||o(c);return(c,h)=>Math.abs(c)<=i&&Math.abs(h)<=i&&n(c,e,h)!==s&&!!r[n(c,e,h)]&&a(n(c,e+1,h))&&a(n(c,e+2,h))}function co(n,t,e,i,s,r=.3){let o=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(o/.25));for(let c=0;c<=a;c++){let h=t+(i-t)*c/a,f=e+(s-e)*c/a;for(let[u,d]of[[-r,-r],[r,-r],[-r,r],[r,r]])if(!n(Math.floor(h+u),Math.floor(f+d)))return!1}return!0}function jp(n,t,e,i,s,r=25e3){if(!n(i,s))return null;if(t===i&&e===s)return[[t,e]];let o=(p,g)=>(p+2048)*4096+(g+2048),a=new Map,c=new Map,h=new Set,f=(p,g)=>{let P=Math.abs(p-i),D=Math.abs(g-s);return Math.max(P,D)+.4142*Math.min(P,D)},u=[],d=p=>{u.push(p);let g=u.length-1;for(;g;){let P=g-1>>1;if(u[P][0]<=p[0])break;u[g]=u[P],u[g=P]=p}},x=()=>{let p=u[0],g=u.pop();if(u.length){let P=0;for(u[0]=g;;){let D=2*P+1,w=D+1,R=P;if(D<u.length&&u[D][0]<u[R][0]&&(R=D),w<u.length&&u[w][0]<u[R][0]&&(R=w),R===P)break;[u[P],u[R]]=[u[R],u[P]],P=R}}return p},_=o(t,e);a.set(_,0),d([f(t,e),t,e]);let M=0;for(;u.length&&M<r;){let[,p,g]=x(),P=o(p,g);if(h.has(P))continue;if(h.add(P),M++,p===i&&g===s){let w=[[p,g]],R=P;for(;c.has(R);)R=c.get(R),w.push([Math.floor(R/4096)-2048,R%4096-2048]);return w.reverse()}let D=a.get(P);for(let w=-1;w<=1;w++)for(let R=-1;R<=1;R++){if(!w&&!R)continue;let I=p+w,k=g+R;if(!n(I,k)||w&&R&&(!n(p+w,g)||!n(p,g+R)))continue;let S=o(I,k),C=D+(w&&R?1.4142:1);h.has(S)||C>=(a.has(S)?a.get(S):1/0)||(a.set(S,C),c.set(S,P),d([C+f(I,k),I,k]))}}return null}function Kp(n,t){if(!t||t.length<3)return t;let e=s=>s[0]+.5,i=[t[0]];for(let s=0;s<t.length-1;){let r=t.length-1;for(;r>s+1&&!co(n,e(t[s]),t[s][1]+.5,e(t[r]),t[r][1]+.5);)r--;i.push(t[r]),s=r}return i}function Qp(n=64){let t=new Map;return{find(e,i,s,r,o){let a=i+","+s+">"+r+","+o;if(t.has(a)){let h=t.get(a);return t.delete(a),t.set(a,h),h}let c=Kp(e,jp(e,i,s,r,o));return t.set(a,c),t.size>n&&t.delete(t.keys().next().value),c},clear(){t.clear()},size:()=>t.size}}function Ll(n,t){let e=[];for(let i=0;i<t.length;i++){let s=t[i],r=t[(i+1)%t.length];if(e.push(s),t.length<2||co(n,s[0]+.5,s[1]+.5,r[0]+.5,r[1]+.5))continue;let o=Kp(n,jp(n,s[0],s[1],r[0],r[1]));if(o)for(let a of o.slice(1,-1))e.push([a[0],a[1],1])}return e}var tm=(n,t)=>{let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e};function tb(n,t){for(let[e,i]of Object.entries(n&&n.festivals||{}))if((i.dates||[]).some(([s,r])=>t>=s&&t<=r))return e;return null}function em(n,t,e,i){return e&&i!=null&&i!==""?i==="none"||!n.festivals[i]?null:i:tb(n,t)}var nm=(n,t)=>n.dates.find(([,e])=>e>=t)||n.dates[0];function im(n,t,e=Math.random,i=()=>!1){return ir(tm(n.qs.map((s,r)=>({q:s,i:r})),e),s=>i(String(s.i))).slice(0,t).map(({q:s,i:r})=>({key:String(r),en:s.q,zh:s.zh,cards:tm(s.opts.map((o,a)=>({t:o,ok:a===0})),e)}))}var sm=n=>!!n.id,lr=(n,t)=>n.id+":"+t.id,nb=(n,t)=>n.chapters.find(e=>e.id===t)||null,Dl=(n,t,e)=>e===0||!!t.done[n.chapters[e-1].id],rm=(n,t)=>n.chapters.every(e=>t.done[e.id]);function om(n,t){let e=c=>c&&typeof c=="object"?c:{},i=c=>Number.isInteger(c)&&c>=0?c:0,s=e(n),r={done:{},paid:{},cur:null};for(let c of t.chapters){e(s.done)[c.id]&&(r.done[c.id]=1);for(let h of c.steps)sm(h)&&e(s.paid)[lr(c,h)]&&(r.paid[lr(c,h)]=1)}let o=e(s.cur),a=t.chapters.findIndex(c=>c.id===o.ch);if(a>=0&&Dl(t,r,a)){let c=i(o.i)<t.chapters[a].steps.length;r.cur={ch:o.ch,i:c?i(o.i):0,miss:c?i(o.miss):0,right:c?i(o.right):0},c&&o.won&&(r.cur.won=1)}return r}function am(n,t,e){let i=n.chapters.findIndex(s=>s.id===e);return i<0||!Dl(n,t,i)?!1:(t.cur={ch:e,i:0,miss:0,right:0},!0)}var Nl=(n,t)=>{let e=t.cur&&nb(n,t.cur.ch);return e?{c:e,s:e.steps[t.cur.i],i:t.cur.i}:null};function lm(n,t){let e=Object.assign({},n.cast),i=n.time!=null?n.time:null;for(let r of n.steps.slice(0,t+1))Object.assign(e,r.cast),r.time!=null&&(i=r.time);let s=n.steps[t];return{cast:e,time:i,props:s.props?n.sets[s.props]:[],party:!!s.party,men:s.men||[],objs:s.objs||[]}}function cm(n,t=Math.random){let e=n.slice();for(let i=e.length-1;i>0;i--){let s=Math.floor(t()*(i+1));[e[i],e[s]]=[e[s],e[i]]}return e}var hm=(n,t=Math.random)=>cm([{en:n.ok[0],zh:n.ok[1],ok:!0,why:n.why}].concat(n.no.map(e=>({en:e[0],zh:e[1],ok:!1,why:e[2]}))),t);function um(n,t=Math.random){let e=cm(Array.from({length:n},(i,s)=>s),t);return e.every((i,s)=>i===s)?e.reverse():e}function fm(n,t,e){let i=o=>({ok:!0,why:t.why,text:o}),s=(o,a,c="",h="")=>({ok:!1,why:a,en:c,zh:h,text:o});if(t.t==="pick")return e.ok?i(e.en):s(e.en,e.why);if(t.t==="go")return e===t.to?i(e):s(e,"\u518D\u770B\u4E00\u6B21\u7DDA\u7D22\uFF0C\u627E\u627E\u770B\u5225\u7684\u5730\u65B9\u3002",...n.places[e]||n.places.home);if(t.t==="who")return e===t.to?i(e):s(e,"\u518D\u770B\u4E00\u6B21\u7DDA\u7D22\uFF0C\u770B\u770B\u6BCF\u500B\u4EBA\u7684\u8863\u670D\u548C\u5DE5\u4F5C\u3002",...n.people[e]);if(t.t==="find"&&t.okAnimal){if(e===t.okAnimal)return i(e);let o=n.animals[e];return s(e,`\u9019\u662F ${o[0]}\uFF08${o[1]}\uFF09${o[2]}\uFF0C\u7DDA\u7D22\u8981\u627E\u7684\u662F ${t.okAnimal}\u3002`)}if(t.t==="find"){let o=t.objs[e],a=`${o.c} ${o.k}`;return o.ok?i(a):s(`${a} #${e}`,o.why)}if(t.t==="lineup"){let o=t.men[e];return o.ok?i("#"+e):s("#"+e,o.why)}if(t.t==="order"){let o=e.filter((a,c)=>a===c).length;return o===t.items.length?i(e.join("")):s(e.join(""),`\u6709 ${o} \u53E5\u653E\u5C0D\u4F4D\u7F6E\u4E86\u3002\u63D0\u793A\uFF1A${t.why}`)}if(t.t==="basket"){let o=t.items.filter(([c])=>(e[c]||0)!==(t.want[c]||0)),a=t.items.filter(([c])=>e[c]).map(([c])=>c+e[c]).join(",");return o.length?s(a,"\u518D\u807D\u4E00\u6B21\uFF1A"+o.map(([c,,,h])=>t.want[c]?`${h}\u7684\u6578\u91CF\u4E0D\u5C0D`:`\u4E0D\u7528\u62FF${h}`).join("\u3001")+"\u3002"):i(a)}let r=t.labels.filter((o,a)=>e[a]!==t.code[a]);return r.length?s(e,`${r.map(o=>`${o[0]}\uFF08${o[1]}\uFF09`).join("\u3001")} \u7684\u6578\u5B57\u4E0D\u5C0D\u3002\u53EF\u4EE5\u5148\u95DC\u6389\uFF0C\u56DE\u516C\u5712\u518D\u6578\u4E00\u6B21\u3002`):i(e)}function ru(n,t,e){let{c:i,s}=Nl(n,t),r=t.cur,o=r.miss===0,a=lr(i,s);if(r.won)return{log:!1,coins:0};if(e?r.won=1:r.miss++,!e||!o)return{log:o,coins:0};r.right++;let c=t.paid[a]?0:n.perQ;return t.paid[a]=1,{log:!0,coins:c}}function dm(n,t){let{c:e,i}=Nl(n,t),s=t.cur;if(s.miss=0,delete s.won,i+1<e.steps.length)return s.i=i+1,{end:!1};let r=t.done[e.id]?0:e.reward;return t.done[e.id]=1,t.cur=null,{end:!0,c:e,coins:r,right:s.right,total:e.steps.filter(sm).length}}function pm(n,t,e){let i=-n*Math.sin(e)-t*Math.cos(e),s=n*Math.cos(e)-t*Math.sin(e),r=Math.round(Math.atan2(s,i)/(Math.PI/4));return{n:Math.round(Math.hypot(n,t)),zh:["\u6B63\u524D\u65B9","\u53F3\u524D\u65B9","\u53F3\u908A","\u53F3\u5F8C\u65B9","\u6B63\u5F8C\u65B9","\u5DE6\u5F8C\u65B9","\u5DE6\u908A","\u5DE6\u524D\u65B9"][(r+8)%8]}}var ts={yellow:"#F2C46B",gold:"#E0A52E",silver:"#B9BFC4",blue:"#3F6E9A",red:"#C2443A",white:"#FBF8EE",brown:"#8C6640",pink:"#C9709F"},mm="#26302A",sb=3.6,rb=[[784,1],[988,1],[1175,2],[1047,1],[988,1],[880,2],[784,1],[880,1],[988,1],[1175,1],[1319,2],[1175,3]],ob=(n,t,e,i,s)=>{n.beginPath();for(let r=0;r<10;r++){let o=r%2?s:i,a=-Math.PI/2+r*Math.PI/5;n.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}n.closePath()},ou={};function Ul(n,t="yellow",e=""){let i=n+t+e;if(ou[i])return ou[i];let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d");r.lineWidth=6,r.strokeStyle=mm,r.lineJoin="round",r.fillStyle=ts[t];let o=(c,h,f,u)=>{u&&(r.fillStyle=u),r.beginPath(),r.arc(c,h,f,0,Math.PI*2),r.fill(),r.stroke()};if(n==="star")ob(r,64,68,56,25),r.fill(),r.stroke();else if(n==="paper"){r.fillRect(26,12,76,104),r.strokeRect(26,12,76,104),r.fillStyle="#5E6660";for(let c of[36,54,72,90])r.fillRect(40,c,c===90?28:48,6)}else if(n==="cap")r.beginPath(),r.arc(58,78,44,Math.PI,0),r.lineTo(122,82),r.quadraticCurveTo(124,96,102,94),r.lineTo(14,94),r.closePath(),r.fill(),r.stroke(),o(58,34,5);else if(n==="gear"){for(let c=0;c<8;c++)r.save(),r.translate(64,64),r.rotate(c*Math.PI/4),r.fillRect(-10,-60,20,26),r.strokeRect(-10,-60,20,26),r.restore();o(64,64,40),o(64,64,13,"#EFEBDD")}else n==="coin"?(o(64,64,50),r.lineWidth=4,r.beginPath(),r.arc(64,64,36,0,Math.PI*2),r.stroke()):n==="mark"?(o(64,56,46,"#E0352B"),r.beginPath(),r.moveTo(48,98),r.lineTo(64,124),r.lineTo(80,98),r.fill(),r.fillStyle="#EFEBDD",r.font="bold 72px sans-serif",r.textAlign="center",r.fillText("!",64,82)):n==="animal"&&(r.fillStyle=ts.white,r.fillRect(8,6,112,112),r.strokeRect(8,6,112,112),r.fillStyle=mm,r.font="78px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,64,68));let a=new yn(s);return a.colorSpace=Ge,ou[i]=a}var au=n=>A("span",{class:"st-pic",html:n}),kl=(n,t,e)=>`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="46" width="40" height="18" rx="4" fill="${n}"/><rect x="17" y="18" width="30" height="30" rx="5" fill="#E7CDA6"/><rect x="24" y="30" width="4" height="5" fill="#151714"/><rect x="36" y="30" width="4" height="5" fill="#151714"/><rect x="27" y="40" width="10" height="3" fill="#C2443A"/>${e?'<circle cx="20" cy="16" r="6" fill="#C2443A"/><circle cx="32" cy="12" r="6" fill="#F2C46B"/><circle cx="44" cy="16" r="6" fill="#C9709F"/><path d="M21 29h10v8H21zM34 29h10v8H34z" fill="none" stroke="#26302A" stroke-width="2"/>':`<rect x="13" y="10" width="38" height="11" rx="3" fill="${t}"/>`}</svg>`;function ab(n){let[t,e,i]=n.slice(4).split(","),s=t==="big",r=s?84:44,o=s?62:34,a=12+(84-r)/2,c=84-o,h=a+r/2,f=c+o/2+3,u=s?17:11,d=Array.from({length:10},(_,M)=>{let p=M%2?u*.45:u,g=-Math.PI/2+M*Math.PI/5;return(h+Math.cos(g)*p).toFixed(1)+","+(f+Math.sin(g)*p).toFixed(1)}).join(" "),x=`<path transform="translate(${h} ${f}) scale(${u/11})" d="M0 9 C-14 -1 -8 -11 0 -4 C8 -11 14 -1 0 9Z" fill="#E0A52E" stroke="#26302A" stroke-width="1.5"/>`;return`<svg viewBox="0 0 128 92"><rect x="${a}" y="${c}" width="${r}" height="${o}" rx="4" fill="${ts[e]}" stroke="#26302A" stroke-width="3"/><path d="M${a} ${c+o*.2}h${r}" stroke="#26302A" stroke-width="2"/>${i==="star"?`<polygon points="${d}" fill="#E0A52E" stroke="#26302A" stroke-width="1.5"/>`:x}<path d="M108 84V42l6-12 6 12v42z" fill="#F2C46B" stroke="#26302A" stroke-width="2.5"/></svg>`}function gm(n,t,e){let{G:i,GY:s,scene:r}=n,o=om(e,t),a=new on;r.add(a);let c=Object.fromEntries(n.npcs.map(T=>[T.n.id,T])),h=T=>T==="lostkid"?n.kid:c[T],f=()=>Nl(t,o),u=n.PLACES.map(T=>({id:T.id,at:T.f,r:sb})).concat(t.spots),d=T=>t.names[T]||[c[T].n.en,c[T].n.zh],x=[],_=[],M=null,p=null,g=null,P=null,D=null,w=null,R=0,I={},k=null,S={goal:be("#story"),here:be("#b-here"),ui:be("#ui")},C=T=>A("button",{class:"say","aria-label":"\u5538\u4E00\u6B21",onclick:()=>n.speak(T)},"\u{1F50A}"),L=T=>A("button",{class:"zhb",onclick:O=>{for(let J of T)J.hidden=!J.hidden;O.currentTarget.classList.toggle("on",!T[0].hidden)}},"\u4E2D\u6587"),F=T=>A("p",{class:"st-zh",hidden:!0},T),q=(T,O)=>{let J=F(O);return A("div",{class:"st-line"},A("div",{class:"npc-line"},C(T),A("b",{class:"en"},T),L([J])),J)},W=T=>au(T==="me"?'<span class="em">\u{1F642}</span>':T==="narr"?'<span class="em">\u{1F4D6}</span>':T==="lostkid"?kl(ts.blue,ts.red):T==="rosie"?kl(ts.pink,"",!0):kl(c[T].n.robe,c[T].n.hat)),G=T=>{let[O,J]=d(T);return A("div",{class:"st-who","data-who":T},W(T),A("b",{},O),A("small",{},J))};function H(...T){let O=f();n.openPanel("\u{1F4D6} "+(O?O.c.en:t.title[0]),...T),lt().classList.add("talk","story"),i.overlay="story"}let lt=()=>n.ui.ov.querySelector(".panel"),j=(T,O,J="btn big")=>A("button",{class:J,onclick:()=>O()},T);function _t(T){if(!T)return null;if(T.cal)return A("div",{class:"st-board cal"},["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map(J=>A("span",{class:"en"+(J===T.cal?" today":"")},J,J==="Monday"?A("i",{},"\u2B50"):null)));if(T.table)return A("div",{class:"st-board"},A("table",{class:"en"},T.table.map((J,Y)=>A("tr",{},J.map((rt,st)=>A(Y&&st?"td":"th",{},rt))))));if(T.face)return A("div",{class:"st-board"},au(kl(ts[T.face.shirt],ts[T.face.cap])),A("b",{class:"en"},"Max"));let O=T.note.map(J=>F(J[1]));return A("div",{class:"st-board note"},A("div",{class:"st-tools"},C(T.note.map(J=>J[0]).join(" ")),L(O)),T.note.flatMap((J,Y)=>[A("b",{class:"en"},J[0]),O[Y]]))}function at(T,O,J,Y,rt,st=a){let At=new Yn(new Nn({map:T,depthWrite:!1}));return At.scale.set(rt,rt,1),At.position.set(O,J,Y),st.add(At),At}function nt(T,O){if(T===n.kid){i.lost&&(i.lost=null,n.renderGo()),O&&(T.spot={x:O[0],z:O[1]},T.p={x:O[0],y:s+1,z:O[1]}),T.hide=!O,T.cast=!0;return}T.story={at:O},T.rel=!1,T.g.visible=!!O,T.p.y=O?s+1:-60,O&&(T.p.x=O[0],T.p.z=O[1])}function gt(T){if(T===n.kid){T.cast=T.hide=!1,T.spot=n.kidHome;return}T.story=null,T.rel=!1,T.g.visible=!0,T.p.x=T.route[0][0]+.5,T.p.z=T.route[0][1]+.5,T.p.y=s+1,T.ri=1,T.wait=0}function kt(){for(let st of[...a.children])a.remove(st),st.material&&st.material.dispose();x=[],_=[],M=P=D=null,zt(rm(t,o));let T=f();if(!T){for(let st in I){let At=h(st);At===n.kid||!At.story.at?gt(At):At.rel=!0}I={};return}let O=lm(T.c,T.i),J=T.s;D=O.time,O.party&&zt(!0);for(let st in I)st in O.cast||(gt(h(st)),delete I[st]);for(let st in O.cast){let At=JSON.stringify(O.cast[st]);I[st]!==At&&(nt(h(st),O.cast[st]),I[st]=At)}let Y=(st,At,vt,B,Mt=0)=>{let ut=at(st,At[0],s+1.15+vt*.35+Mt,At[1],vt),wt=Math.max(.9,vt);x.push({p:{x:At[0],y:ut.position.y-wt/2,z:At[1]},w:wt,h:wt,tap:B})};O.objs.forEach((st,At)=>Y(Ul(st.k,st.c),st.at,st.s,()=>Re(At)));for(let[st,At,vt]of O.props)Y(Ul("animal","white",t.animals[st][2]),[At,vt],1.3,()=>Oe(st),.25);O.men.forEach((st,At)=>{let vt=gs(Ki(st.av)),B={x:st.at[0],y:s+1,z:st.at[1]};vt.position.set(B.x,B.y,B.z),a.add(vt),_.push({g:vt,p:B}),J.t==="lineup"&&x.push({p:B,w:.8,h:1.9,tap:()=>Re(At)})});let rt=(J.t==="talk"||J.t==="tail"||J.ask)&&J.npc&&!J.nomark?h(J.npc):null;rt&&(M={m:rt,sp:at(Ul("mark"),rt.p.x,s+4,rt.p.z,.9)}),J.t==="tail"&&pe(J)}function zt(T){T&&!p?(p=new on,t.party.forEach(([O,J,Y],rt)=>at(Ul("star",["yellow","red","blue","pink","white"][rt%5]),O,J,Y,1.1,p)),r.add(p)):!T&&p&&(r.remove(p),p=null)}function pe(T){let O=c[T.npc],J=T.path.map(st=>[Math.floor(st[0]),Math.floor(st[1])]),Y=Ll(n.mapWalk,J),rt=Y.lastIndexOf(J[J.length-1]);P={m:O,o:{p:O.p,v:O.v,yaw:O.yaw,wait:0,ri:1,route:Y.slice(0,rt+1).map(st=>[st[0],st[1],1])},far:!1}}function ie(T,O){if(!T.story)return!1;let J=i.p.x-T.p.x,Y=i.p.z-T.p.z,rt=Math.hypot(J,Y);if(T.v={x:0,y:0,z:0},T.rel)return rt>20&&!T.busy&&gt(T),!0;if(i.overlay||T.busy||!T.story.at)return!0;if(P&&P.m===T){let st=P.o;return rt>13&&!P.far&&(P.far=!0,n.toast("\u5C0F\u73ED\u505C\u4E0B\u4F86\u7D81\u978B\u5E36\u4E86\u3002\u5FEB\u8DDF\u4E0A\uFF01")),rt<9&&(P.far=!1),P.far||(Il(st,O,3.4),T.v=st.v,T.yaw=st.yaw,st.ri===0&&Dt()),!0}return rt<7&&(T.yaw=Math.atan2(-J,-Y)),!0}let oe=T=>!!T.npc||["go","who","find","lineup"].includes(T.t);function ct(T){if(!am(t,o,T))return;n.closeOverlay(),g=null,kt(),n.save(),U();let{c:O}=f();H(A("p",{class:"st-ch"},`Chapter ${t.chapters.indexOf(O)+1}\u30FB${O.zh}`),q(...O.intro),A("div",{class:"row"},j("\u958B\u59CB",xt))),n.speak(O.intro[0])}function xt(){let T=f();T?oe(T.s)?Z():Wt():K()}function Dt(){let T=dm(t,o);if(g=null,T.end){ht(T);return}kt(),n.save(),U(),xt()}function Wt(T){let{s:O}=f();T&&(i.talkNpc=T,T.busy=!0,T.yaw=Math.atan2(-(i.p.x-T.p.x),-(i.p.z-T.p.z))),{talk:()=>Et(0),pick:ae,order:ye,basket:te,code:Me}[O.t]()}function Et(T){let{s:O}=f(),[J,Y,rt]=O.lines[T],st=T===O.lines.length-1;O.tune&&T===0&&pt(),H(_t(O.board),G(J),q(Y,rt),A("div",{class:"row st-nav"},T?j("\u25C0 \u4E0A\u4E00\u53E5",()=>Et(T-1),"btn ghost"):null,A("span",{class:"st-n"},`${T+1} / ${O.lines.length}`),j(st?"\u597D\uFF0C\u7E7C\u7E8C \u25B6":"\u4E0B\u4E00\u53E5 \u25B6",()=>st?Dt():Et(T+1),"btn big fwd"))),n.speak(Y)}function Yt(T){let{c:O,s:J}=f(),Y=fm(t,J,T),rt=ru(t,o,Y.ok);return rt.log&&n.lifeAnswer("story",lr(O,J),Y.ok,Y.text),Ue(Y.ok?"pickup":"hurt"),rt.coins&&n.earn(rt.coins),n.save(),U(),Y.coins=rt.coins,Y}function Ce(T,O){let J=lt().querySelector(".fb");J&&J.remove();let Y=A("div",{class:"fb "+(T.ok?"ok":"bad")},A("div",{},T.ok?`\u7B54\u5C0D\u4E86\uFF01${T.coins?` +${T.coins} \u91D1\u5E63`:""}`:"\u5DEE\u4E00\u9EDE\uFF01\u518D\u8A66\u4E00\u6B21\u3002"),T.en?q(T.en,T.zh):null,O?A("div",{class:"why en"},O):null,A("div",{class:"why"},T.why),T.ok?j("\u7E7C\u7E8C \u25B6",Dt,"btn big fwd"):null);lt().append(Y),Y.scrollIntoView({block:"nearest"}),T.en&&n.speak(T.en)}let Zt=T=>[_t(T.board),G(T.by||T.npc||"narr"),q(...T.ask)];function ae(){let{s:T}=f(),O=hm(T),J=!1;H(...Zt(T),A("div",{class:"cards st-cards"},O.map(Y=>{let rt=Y.en.startsWith("box:");return A("div",{class:"st-opt"},rt?null:C(Y.en),A("button",{class:"card en","data-ok":Y.ok?1:0,"aria-label":rt?Y.zh:null,onclick:st=>{if(J)return;let At=st.currentTarget,vt=Yt(Y);J=vt.ok,At.classList.add(vt.ok?"ok":"bad"),At.disabled=!0,rt||n.speak(Y.en),Ce(vt,rt?"":`${Y.en}\u3000${Y.zh}`)}},rt?au(ab(Y.en)):Y.en))}))),n.speak(T.ask[0])}function ye(){let{s:T}=f(),O=um(T.items.length),J=[],Y=!1,rt=A("div",{class:"st-order"}),st=A("button",{class:"zhb",onclick:()=>{rt.classList.toggle("zh"),st.classList.toggle("on")}},"\u4E2D\u6587"),At=(Mt,ut,wt)=>A("button",{class:"st-item"+(wt?" in":""),"data-i":Mt,onclick:ut},wt?A("i",{},wt):null,A("span",{class:"en"},T.items[Mt][0]),A("small",{},T.items[Mt][1])),vt=()=>{rt.innerHTML="",rt.append(A("div",{class:"st-slots"},J.length?J.map((Mt,ut)=>At(Mt,()=>{Y||(J=J.filter(wt=>wt!==Mt),vt())},ut+1)):A("span",{class:"muted"},"\u7167\u9806\u5E8F\u9EDE\u4E0B\u9762\u7684\u53E5\u5B50\u3002\u9EDE\u932F\u4E86\uFF0C\u518D\u9EDE\u4E00\u6B21\u5C31\u62FF\u56DE\u4F86\u3002")),A("div",{class:"st-pool"},O.filter(Mt=>!J.includes(Mt)).map(Mt=>At(Mt,()=>{J.push(Mt),Ue("pickup"),n.speak(T.items[Mt][0]),vt()})))),B.disabled=Y||J.length!==T.items.length},B=j("\u6AA2\u67E5",()=>{let Mt=Yt(J);Y=Mt.ok,Ce(Mt),vt()});H(...Zt(T),A("div",{class:"st-tools"},st),rt,A("div",{class:"row"},B)),vt(),n.speak(T.ask[0])}function te(){let{s:T}=f(),O=g||(g={}),J=j("\u597D\u4E86",()=>{let Y=Yt(O);Y.ok&&(J.disabled=!0,lt().classList.add("done")),Ce(Y)});H(...Zt(T),...n.picker(T.items.map(Y=>({id:Y[0],icon:Y[1],label:Y[2]})),O,T.tray),A("div",{class:"row"},J)),n.speak(T.ask[0])}function Me(){let{s:T}=f(),O=g||(g=T.labels.map(()=>0)),J=(rt,st)=>{let At=A("b",{class:"num"},O[st]),vt=(B,Mt,ut)=>A("button",{class:"dial","aria-label":rt[1]+ut,onclick:()=>{O[st]=(O[st]+B+10)%10,At.textContent=O[st],Ue("pickup")}},Mt);return A("div",{class:"st-dial"},A("b",{class:"en"},rt[0]),vt(1,"\u25B2","\u52A0\u4E00"),At,vt(-1,"\u25BC","\u6E1B\u4E00"))},Y=j("\u{1F513} \u6253\u958B",()=>{let rt=Yt(O.join(""));rt.ok&&(Y.disabled=!0,Ue("door"),lt().classList.add("done")),Ce(rt)});H(...Zt(T),A("div",{class:"st-lock"},T.labels.map(J)),A("div",{class:"row"},Y)),n.speak(T.ask[0])}function Re(T,O){let{s:J}=f(),Y=Yt(T);H(O?G(O):null,Y.ok?q(...J.clue):null),Ce(Y),Y.ok||lt().append(A("div",{class:"row"},j("\u518D\u627E\u627E\u770B",n.closeOverlay),j("\u518D\u770B\u7DDA\u7D22",Z,"btn ghost")))}function Oe(T){let{s:O}=f();if(O.okAnimal){Re(T);return}let J=t.animals[T];n.speak(J[0]),n.toast(`${J[2]} ${J[0]}`)}function Pe(){let T=f();w&&T&&T.s.t==="go"&&!i.overlay&&Re(w.id)}function De(T){let O=f();if(!O)return null;let{s:J}=O,Y=T.n.id;return J.t==="who"?A("button",{class:"card st-card",onclick:()=>Re(Y,Y)},"\u{1F4D6} \u6545\u4E8B\uFF1A\u7DDA\u7D22\u8AAA\u7684\u5C31\u662F\u4F60\uFF01"):J.npc===Y&&J.t!=="tail"?A("button",{class:"card st-card",onclick:()=>Wt(T)},J.t==="talk"?"\u{1F4D6} \u6545\u4E8B\uFF1A\u7E7C\u7E8C":"\u{1F4D6} \u6545\u4E8B\uFF1A\u6211\u6E96\u5099\u597D\u4E86\uFF0C\u4F86\u56DE\u7B54\uFF01"):null}function X(){let T=De(n.kid);return T?f().s.t!=="who"?(Wt(n.kid),!0):(n.openPanel("\u{1F9D2} Max\u30FB\u5C0F\u9EA5\u514B",A("div",{class:"cards"},T)),i.overlay="menu",!0):(n.kid.cast&&n.toast("\u5C0F\u9EA5\u514B\u6B63\u5728\u5FD9\u6545\u4E8B\u88E1\u7684\u4E8B"),!!n.kid.cast)}let fe=T=>T.clue||T.goal,he=["Go on with the story.","\u7E7C\u7E8C\u770B\u6545\u4E8B\u3002"];function U(){let T=f();if(S.goal.hidden=!T,S.ui.classList.toggle("has-story",!!T),!T){S.here.hidden=!0;return}let{s:O}=T;S.goal.innerHTML="",S.goal.append(A("span",{class:"ico"},"\u{1F4D6}"),A("span",{class:"en"},oe(O)?O.listen&&!o.cur.miss?"Listen to the clue again. \u{1F442}":fe(O)[0]:he[0]+" \u25B6"))}let b=()=>{let{c:T,s:O}=f();if(O.t==="go")return u.find(Y=>Y.id===O.to).at;if(O.t==="lineup")return O.men.find(Y=>Y.ok).at;if(O.t==="find")return O.okAnimal?T.sets[O.props].find(Y=>Y[0]===O.okAnimal).slice(1):O.objs.find(Y=>Y.ok).at;let J=h(O.t==="who"?O.to:O.npc);return[J.p.x,J.p.z]};function Z(){let{c:T,s:O,i:J}=f(),Y=fe(O),rt=A("p",{class:"st-way"}),st=()=>!!O.clue&&o.cur.miss===0&&!o.cur.won,At=j(st()?"\u{1F9ED} \u544A\u8A34\u6211\u5F80\u54EA\u88E1\u8D70\uFF08\u9019\u984C\u5C31\u6C92\u6709\u91D1\u5E63\uFF09":"\u{1F9ED} \u5F80\u54EA\u88E1\u8D70\uFF1F",()=>{st()&&(n.lifeAnswer("story",lr(T,O),!1,"hint"),ru(t,o,!1),n.save(),U(),At.textContent="\u{1F9ED} \u5F80\u54EA\u88E1\u8D70\uFF1F");let[ut,wt]=b(),Ct=pm(ut-i.p.x,wt-i.p.z,i.yaw);rt.textContent=`\u73FE\u5728\u5F80\u4F60\u7684${Ct.zh}\u8D70\uFF0C\u5927\u7D04 ${Ct.n} \u6B65\u3002\u8D70\u904E\u982D\u4E86\u53EF\u4EE5\u518D\u4F86\u554F\u3002`},"btn ghost"),vt=q(...Y),B=O.listen&&!o.cur.miss?j("\u{1F440} \u770B\u6587\u5B57",()=>{vt.classList.remove("listen"),B.remove()},"btn ghost small"):null;B&&vt.classList.add("listen");let Mt={go:"\u5230\u4E86\u4EE5\u5F8C\uFF0C\u6309\u756B\u9762\u4E0B\u9762\u7684\u300C\u{1F4CD} \u5C31\u662F\u9019\u88E1\uFF01\u300D\u3002",who:"\u627E\u5230\u90A3\u500B\u4EBA\u4EE5\u5F8C\uFF0C\u9EDE\u4ED6\u3002",find:"\u627E\u5230\u4EE5\u5F8C\uFF0C\u9EDE\u5B83\u3002",lineup:"\u627E\u5230\u5979\u4EE5\u5F8C\uFF0C\u9EDE\u5979\u3002",tail:"\u8DDF\u5728\u4ED6\u5F8C\u9762\u8D70\u3002\u96E2\u592A\u9060\u7684\u8A71\uFF0C\u4ED6\u6703\u505C\u4E0B\u4F86\u7B49\u4F60\u3002"}[O.t]||(O.nomark?"\u627E\u5230\u5728\u54ED\u7684\u4EBA\uFF0C\u9EDE\u4ED6\u3002":"\u8D70\u904E\u53BB\uFF0C\u9EDE\u982D\u4E0A\u6709\u7D05\u8272\u9A5A\u5606\u865F\u7684\u4EBA\u3002");H(A("p",{class:"st-ch"},`Chapter ${t.chapters.indexOf(T)+1}\u30FB${T.zh}\u3000${Math.round(J/T.steps.length*100)}%`),vt,B,A("p",{class:"muted"},Mt),rt,A("div",{class:"row"},j("\u51FA\u767C\uFF01",n.closeOverlay),At,j("\u{1F4D6} \u7AE0\u7BC0",K,"btn ghost"))),n.speak(Y[0])}function K(){let T=f(),O=t.chapters.filter(st=>o.done[st.id]).length,J=A("div",{class:"st-list"}),Y=null,rt=()=>{J.innerHTML="",t.chapters.forEach((st,At)=>{let vt=!!T&&T.c===st,B=Dl(t,o,At),Mt=o.done[st.id];J.append(A("button",{class:"st-chap"+(vt?" on":Mt?" done":""),"data-ch":st.id,disabled:!B,onclick:()=>{vt?xt():T&&Y!==st.id?(Y=st.id,rt()):ct(st.id)}},A("b",{},`${Mt?"\u2713":B?"\u25B6":"\u{1F512}"} Chapter ${At+1}`),A("span",{class:"en"},st.en),A("small",{},Y===st.id?`\u300C${T.c.zh}\u300D\u73A9\u5230\u4E00\u534A\uFF0C\u63DB\u7AE0\u7BC0\u5C31\u8981\u5F9E\u982D\u73A9\u3002\u518D\u6309\u4E00\u6B21\u5C31\u63DB\u3002`:vt?`\u6B63\u5728\u73A9\uFF1A${st.zh}\uFF08${Math.round(T.i/st.steps.length*100)}%\uFF09`:B?Mt?`${st.zh}\uFF08\u53EF\u4EE5\u518D\u73A9\uFF0C\u734E\u52F5\u53EA\u7D66\u4E00\u6B21\uFF09`:`${st.zh}\uFF08\u5B8C\u6210\u6709 ${st.reward} \u91D1\u5E63\uFF09`:"\u5B8C\u6210\u524D\u4E00\u7AE0\u5C31\u6703\u958B")))})};rt(),H(A("p",{class:"st-ch"},`${t.title[1]}\u3000\u5B8C\u6210 ${O} / ${t.chapters.length} \u7AE0`),T?A("div",{class:"st-now"},A("small",{},"\u73FE\u5728\u8981\u505A\u7684\u4E8B"),q(...oe(T.s)&&!T.s.listen?fe(T.s):he),j("\u7E7C\u7E8C\u6545\u4E8B \u25B6",xt)):A("p",{},O===t.chapters.length?"\u{1F389} \u4F60\u89E3\u958B\u4E86\u5168\u90E8\u7684\u8B0E\u984C\uFF01\u6BCF\u4E00\u7AE0\u90FD\u53EF\u4EE5\u518D\u73A9\u4E00\u6B21\u3002":O?"\u9078\u4E0B\u4E00\u7AE0\uFF0C\u7E7C\u7E8C\u627E\u7DDA\u7D22\u3002":"\u93AE\u4E0A\u6BCF\u5929\u90FD\u6703\u51FA\u73FE\u4E00\u9846\u7D19\u661F\u661F\u3002\u7576\u5C0F\u5075\u63A2\uFF0C\u627E\u51FA\u662F\u8AB0\u505A\u7684\uFF01"),J,T?A("div",{class:"row"},j("\u5148\u4E0D\u73A9\u9019\u4E00\u7AE0",()=>{o.cur=null,kt(),n.save(),U(),K(),n.toast("\u6545\u4E8B\u5148\u505C\u4E0B\u4F86\u3002\u4E0B\u6B21\u9019\u4E00\u7AE0\u6703\u5F9E\u982D\u958B\u59CB")},"btn ghost small")):null)}function ht(T){let O=t.chapters.indexOf(T.c),J=O===t.chapters.length-1,Y=t.souvenir,rt=J&&!n.owned.has(Y.id);rt&&n.owned.add(Y.id),T.coins&&n.earn(T.coins),kt(),n.save(),U(),n.closeOverlay(),H(A("p",{class:"st-done"},J?"\u{1F389} \u6545\u4E8B\u5B8C\u6210\uFF01":`\u{1F31F} \u7B2C ${O+1} \u7AE0\u5B8C\u6210\uFF01`),q(...T.c.end),A("p",{},`\u7B2C\u4E00\u6B21\u5C31\u7B54\u5C0D ${T.right} / ${T.total} \u984C${T.coins?`\u3000\u5B8C\u6210\u734E\u52F5 +${T.coins} \u91D1\u5E63`:""}`),J?A("p",{},`\u7D00\u5FF5\u54C1\uFF1A${Y.zh}\uFF08${Y.en}\uFF09\u3002\u516C\u5712\u7684\u7D19\u661F\u661F\u4E5F\u6703\u4E00\u76F4\u639B\u8457\u3002`):null,A("div",{class:"row"},rt?j("\u{1F428} \u99AC\u4E0A\u80CC\u8D77\u4F86",()=>{n.wear(Y),n.closeOverlay(),n.toast("\u80CC\u597D\u4E86\uFF01\u5230\u300C\u5916\u89C0\u300D\u53EF\u4EE5\u63DB\u914D\u4EF6")}):null,J?null:j("\u4E0B\u4E00\u7AE0 \u25B6",()=>ct(t.chapters[O+1].id)),j("\u4F11\u606F\u4E00\u4E0B",n.closeOverlay,"btn ghost"))),n.speak(T.c.end[0])}function pt(){let T=window.AudioContext||window.webkitAudioContext;if(!(n.TEST||or()||!T))try{k=k||new T,k.resume();let O=k.currentTime+.1;for(let[J,Y]of rb){let rt=k.createOscillator(),st=k.createGain();rt.type="triangle",rt.frequency.value=J,st.gain.setValueAtTime(1e-4,O),st.gain.exponentialRampToValueAtTime(.09,O+.01),st.gain.exponentialRampToValueAtTime(1e-4,O+.3*Y+.5),rt.connect(st),st.connect(k.destination),rt.start(O),rt.stop(O+.3*Y+.6),O+=.3*Y}}catch{}}function mt(T,O,J){let Y=null;for(let rt of x){let st=Zi(T,O,rt.p,rt.w,rt.h);st!=null&&st<J&&(J=st,Y=rt)}return Y}function dt(T,O,J){D!=null&&(i.time=D),M&&(M.sp.position.set(M.m.p.x,s+4+Math.sin(O*3)*.12,M.m.p.z),M.sp.visible=!i.overlay);for(let rt of _){let st=i.p.x-rt.p.x,At=i.p.z-rt.p.z;Math.hypot(st,At)<8&&(rt.g.rotation.y=Math.atan2(-st,-At)),xs(rt.g,0,O,J)}if((R+=T)<.2)return;R=0;let Y=f();w=Y&&Y.s.t==="go"&&!i.overlay&&u.find(rt=>Math.hypot(i.p.x-rt.at[0],i.p.z-rt.at[1])<=rt.r)||null,S.here.hidden!==!w&&(S.here.hidden=!w)}return S.goal.onclick=T=>{T.stopPropagation(),i.overlay||xt()},S.here.onclick=T=>{T.stopPropagation(),Pe()},kt(),U(),{D:t,st:o,menu:K,begin:ct,card:De,kidMenu:X,hit:mt,npcStep:ie,tick:dt,tapHere:Pe,cur:f,fresh:()=>!o.cur&&!Object.keys(o.done).length,peek:()=>({here:w&&w.id,hits:x.length,men:_.length,tail:!!P,party:!!p,hold:D,mark:M&&M.m.n.id})}}var xm="fbcaca59cb",cb="965626523d",lu=new URLSearchParams(location.search),cr=lu.get("test")==="1"||window.__HW_TEST__===!0,hb=720,ub=(n,t)=>{try{let e=localStorage.getItem(n);return e??t}catch{return t}},fb=(n,t)=>{try{localStorage.setItem(n,t)}catch{}};function _m(n){let t=null,e=()=>t||(t=new Promise((s,r)=>{let o=indexedDB.open(n,1);o.onupgradeneeded=()=>o.result.createObjectStore("kv"),o.onsuccess=()=>s(o.result),o.onerror=()=>r(o.error)})),i=(s,r)=>e().then(o=>new Promise((a,c)=>{let h=o.transaction("kv",s),f=r(h.objectStore("kv"));h.oncomplete=()=>a(f&&f.result),h.onerror=()=>c(h.error)}));return{get:s=>i("readonly",r=>r.get(s)),putMany:s=>i("readwrite",r=>{for(let o in s)r.put(s[o],o)}),all:s=>e().then(r=>new Promise((o,a)=>{let c={},h=r.transaction("kv").objectStore("kv").openCursor(IDBKeyRange.bound(s,s+"\uFFFF"));h.onsuccess=()=>{let f=h.result;f?(c[f.key]=f.value,f.continue()):o(c)},h.onerror=()=>a(h.error)}))}}var xi=_m("kids_town"),ho=_m("hw_world"),y={started:!1,overlay:null,p:{x:.5,y:22,z:8.5},v:{x:0,y:0,z:0},yaw:Math.PI,pitch:-.15,onGround:!1,view:"tp",bike:!1,keys:{},joy:{x:0,y:0,active:!1},time:.25,frames:[],dirty:new Set,furn:!1,furnSel:0,furnRot:0,zh:ub("kt_zh","on")==="on",touch:matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,pending:0};async function db(){let[n,t,e,i,s,r,o,a,c]=await Promise.all(["data/blocks.json","data/town.json","data/dialogues.json","data/jobs.json","data/shop.json","data/chatgen.json","data/life.json","data/festivals.json","data/story.json"].map(l=>fetch(l,{cache:"no-cache"}).then(m=>m.json()))),h={blocks:n.blocks.concat(t.blocks),items:n.items,blueprints:n.blueprints},f=Sd(h),u=t.GY,d=sp(f,t),x={};try{let[l,m,v,N,V,z,it,ft,bt]=await Promise.all([xi.get("kt_player"),xi.get("kt_home"),xi.get("kt_avatar"),ho.get("hw_coins"),xi.get("kt_jobs"),xi.get("kt_owned"),xi.get("kt_pets"),xi.get("kt_life"),xi.get("kt_story")]);x={pl:l,home:m,av:v,coins:N,jobs:V,owned:z,pets:it,life:ft,story:bt,chunks:await xi.all("kt_chunk:")}}catch(l){console.warn("save unavailable",l)}let _=Sl(x.coins),M=Vd(Object.fromEntries(Object.entries(x.chunks||{}).map(([l,m])=>[l.slice(9),m]))),p=Object.assign({id:null,locked:!1,wall:null,floor:null},x.home||{}),g=Ki(x.av),P=i.jobs,D=wp(x.jobs),w=new Set(Array.isArray(x.owned)?x.owned:[]),R=Object.fromEntries(s.items.map(l=>[l.id,l])),I=Object.assign(dp(s),{[c.souvenir.slot+":"+c.souvenir.value]:c.souvenir.id}),k=Object.assign({active:null,names:{}},x.pets||{}),S=Object.assign({stats:{},daily:null},x.life||{}),C=t.secrets&&t.secrets.rooms||[],L=()=>D.wear&&P[D.wear]?P[D.wear].uniform:null;x.pl&&Object.assign(y,{p:{x:x.pl.x,y:x.pl.y,z:x.pl.z},yaw:x.pl.yaw||0,view:x.pl.view||"tp"});let F=be("#c"),q=new vl({canvas:F,antialias:!1,powerPreference:"high-performance"});q.setPixelRatio(Math.min(window.devicePixelRatio||1,y.touch?1.5:1.25));let W=new Lr,G=new jt("#EFEBDD");W.background=G;let H=new un(70,1,.08,200);H.rotation.order="YXZ";let lt=Hd(f),j=$d(lt.canvas),_t=new Worker("assets/kt-worker.js?v="+cb),at=Qp(),nt=new Rl({scene:W,mats:j,reg:f,worker:_t,diffs:M,onDirty:l=>{y.dirty.add(l),at.clear()}});nt.setRenderDistance(y.touch?3:4),H.far=nt.rd*16+40,H.updateProjectionMatrix();let gt=await new Promise(l=>{let m=v=>{v.data.type==="ready"&&(_t.removeEventListener("message",m),l(v.data.spawn))};_t.addEventListener("message",m),_t.postMessage({type:"init",seed:1,blocks:h,structures:t,diffs:Object.fromEntries([...M].map(([v,N])=>[v,qh(N)]))})});x.pl||(y.p={x:gt.x,y:gt.y,z:gt.z});let kt=new Set;for(let l of t.buildings.concat(d.homes))for(let m=l.x;m<l.x+l.w;m++)for(let v=l.z;v<l.z+l.d;v++)kt.add(m+","+v);let zt=f.num("water"),pe=(l,m)=>nt.get(l,u,m)===zt,ie=Jp(d),oe=su(ie,f,u,t.bound),ct=su((l,m,v)=>nt.ready(l,v)?nt.get(l,m,v):ie(l,m,v),f,u,t.bound),xt=(l,m,v)=>Dt(b(),l,m,v),Dt=(l,m,v,N)=>{if(l&&fe[l].big&&v>u&&v<=u+3&&kt.has(m+","+N)||l==="boat"&&(v===u&&pe(m,N)||v>u&&v<=u+2&&!pe(m,N)))return!0;let V=nt.get(m,v,N);return f.flat.solid[V]===1&&(f.flat.boxes[V]||!0)};function Wt(l,m,v,N,V,z,it=""){do l.font=it+V+"px sans-serif";while(l.measureText(m).width>z&&(V-=2)>10);l.fillText(m,v,N)}let Et=(l,m,v,N,V,z="#26302A")=>{let it=document.createElement("canvas");it.width=320,it.height=120;let ft=it.getContext("2d");ft.fillStyle="#EFEBDD",ft.fillRect(6,6,308,108),ft.strokeStyle=z,ft.lineWidth=8,ft.strokeRect(6,6,308,108),ft.fillStyle=z,ft.textAlign="center",Wt(ft,l,160,60,46,296,"bold "),Wt(ft,m,160,100,30,296);let bt=new yn(it);bt.colorSpace=Ge;let Tt=new Yn(new Nn({map:bt,depthWrite:!1}));return Tt.scale.set(3.2,1.2,1),Tt.position.set(v,N,V),W.add(Tt),Tt};for(let l of t.buildings){let m=l.door==="s"?l.z+l.d+.4:l.door==="n"?l.z-.4:l.z+l.d/2,v=l.door==="e"?l.x+l.w+.4:l.door==="w"?l.x-.4:l.x+l.w/2;Et(l.en,l.zh,v,u+l.h+.4,m,"#C2443A")}Et(t.park.en,t.park.zh,t.park.x+2,u+3.5,t.park.z-.5,"#3E6B3A");let Yt=l=>"note:"+l.room.id+":"+l.i,Ce=l=>{let m=document.createElement("canvas");m.width=96,m.height=96;let v=m.getContext("2d");v.fillStyle="#F4F1E8",v.fillRect(8,8,80,80),v.strokeStyle="#26302A",v.lineWidth=4,v.strokeRect(8,8,80,80),v.fillStyle="#C2443A",v.fillRect(40,2,16,14),v.fillStyle="#5E6660";for(let V=34;V<80;V+=12)v.fillRect(20,V,56,4);v.fillStyle="#26302A",v.font="bold 18px sans-serif",v.textAlign="center",v.fillText("NOTE",48,30),l&&(v.fillStyle="#3E6B3A",v.beginPath(),v.arc(70,72,20,0,Math.PI*2),v.fill(),v.strokeStyle="#EFEBDD",v.lineWidth=6,v.beginPath(),v.moveTo(60,72),v.lineTo(68,80),v.lineTo(81,63),v.stroke());let N=new yn(m);return N.colorSpace=Ge,N},Zt=Ce(!1),ae=Ce(!0),ye=C.flatMap(l=>l.notes.map((m,v)=>{let N=new Yn(new Nn({map:w.has("note:"+l.id+":"+v)?ae:Zt,depthWrite:!1}));return N.scale.set(.7,.7,1),N.position.set(m.at[0],m.at[1],m.at[2]),W.add(N),{room:l,i:v,n:m,sp:N,p:{x:m.at[0],y:m.at[1]-.35,z:m.at[2]}}}));t.secrets&&t.secrets.board&&Et("Notice Board","\u516C\u544A\u6B04",...t.secrets.board.sign,"#8C6640");let te={},Me=()=>{for(let l of d.homes){te[l.id]&&W.remove(te[l.id]);let m=p.id===l.id;te[l.id]=Et(m?"My Home":"For Rent",m?"\u6211\u7684\u5BB6":"\u7A7A\u623F\u5B50\uFF0C\u514D\u8CBB\u5165\u4F4F",l.x+l.w/2,u+(m&&p.floors===2?oo(l,u,2).h:l.h)+.6,l.z-.4,m?"#3E6B3A":"#5E6660")}};Me();let Re=()=>d.homes.find(l=>l.id===p.id)||null,Oe=()=>{let l=Re();return l&&p.floors===2?Object.assign({},l,{h:oo(l,u,2).h}):l},Pe=()=>{let l=P[D.wear];if(!l)return null;let m=document.createElement("canvas");m.width=256,m.height=64;let v=m.getContext("2d");v.fillStyle=l.color,v.fillRect(4,4,248,56),v.fillStyle="#EFEBDD",v.textAlign="center",Wt(v,l.en+" "+l.zh,128,43,30,236,"bold ");let N=new yn(m);N.colorSpace=Ge;let V=new Yn(new Nn({map:N,depthWrite:!1}));return V.scale.set(1.6,.4,1),V.position.y=2.75,V},De=()=>{let l=gs(g,L()),m=Pe();return m&&l.add(m),l},X=De();W.add(X);let fe={bike:{zh:"\u8173\u8E0F\u8ECA",speed:8,run:10,lift:.35}};for(let l of s.items)l.cat==="ride"&&(fe[l.id]=l);let he=Object.fromEntries(Object.keys(fe).map(l=>{let m=Pp(l);return m.visible=!1,W.add(m),[l,m]})),U=Object.fromEntries(Object.keys(fe).filter(l=>fe[l].big).map(l=>{let m=new hi().setFromObject(he[l]).getSize(new et);return[l,Math.hypot(m.x,m.z)]})),b=()=>y.bike?fe[y.ride]?y.ride:"bike":null,Z=()=>y.bike?fe[b()].lift:0,K=()=>{W.remove(X),X=De(),W.add(X)},ht=t.npcs.map((l,m)=>{let v={id:l.id,kind:"villager",size:[.6,1.8],speed:1.2,colors:{leg:"#26302A",body:l.robe,head:"#E7CDA6",hat:l.hat}},N={id:m+1,type:l.id,kind:"villager",def:v,n:l,route:Ll(oe,l.route),ri:1,wait:0,p:{x:l.route[0][0]+.5,y:u+1,z:l.route[0][1]+.5},v:{x:0,y:0,z:0},yaw:0,gone:!1};return N.g=Yd(v,l.robe),W.add(N.g),N}),pt={coins:be("#coins"),ov:be("#ov"),toasts:be("#toasts"),joy:be("#joy"),knob:be("#knob"),hotbar:be("#hotbar"),start:be("#start"),dbg:lu.get("debug")!==null?be("#dbg"):null,loading:be("#loading")};pt.dbg&&(pt.dbg.hidden=!1);let mt=l=>{for(;pt.toasts.children.length>3;)pt.toasts.firstChild.remove();let m=A("div",{class:"toast"},l);pt.toasts.append(m),setTimeout(()=>m.remove(),2400)},dt=()=>{pt.coins.textContent=_.coins},T=()=>{pt.ov.hidden=!0,pt.ov.innerHTML="",y.overlay=null,y.talkNpc&&(y.talkNpc.busy=!1,y.talkNpc=null);try{speechSynthesis.cancel()}catch{}},O=(l,...m)=>{document.pointerLockElement&&document.exitPointerLock(),pt.ov.innerHTML="",pt.ov.hidden=!1,pt.ov.append(A("div",{class:"panel"},A("div",{class:"p-head"},A("h2",{},l),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")),...m))},J=l=>{l<=0||(nr(_,l),y.pending+=l,dt(),Ue("coin"))};function Y(l,m,v,N,V){try{let z=JSON.parse(localStorage.getItem("ke_log")||"[]");if(!Array.isArray(z))return;z.push(zh({id:l,module:"town",tkey:m,type:v},N,V,Date.now(),window.KESyncMerge&&window.KESyncMerge.rid)),localStorage.setItem("ke_log",JSON.stringify(z))}catch(z){console.warn("ke_log",z)}}let rt=(l,m,v,N)=>Y(`town:${l}:${m}`,"town:"+l,"town-dialogue",v,N);function st(l,m){window.KidsDaily&&window.KidsDaily.rec("english",l,null,m&&El()(m)?2:0)}let At=l=>(m=>v=>m(l+v))(El()),vt=l=>{if(!(cr||!l||!("speechSynthesis"in window)))try{speechSynthesis.cancel();let m=new SpeechSynthesisUtterance(l.replace(/_{2,}/g," ... "));m.lang="en-US",m.rate=.9,speechSynthesis.speak(m)}catch{}},B=(l,m,v)=>[A("div",{class:"npc-line"},A("button",{class:"say","aria-label":"\u518D\u5538\u4E00\u6B21",onclick:()=>vt(l)},"\u{1F50A}"),A("b",{class:"en"},l)),m&&v?A("p",{class:"muted"},m):""],Mt=l=>Object.keys(P).find(m=>P[m].npc===l.n.id)||null,ut=[],wt=null;function Ct(l){let m=Mt(l),v=ut.map(it=>it(l)).filter(Boolean),N=wt.card(l);if(!m&&!v.length&&!N){mn(l);return}let V=P[m],z=m&&D.lic[m];O(`${l.n.en}\u30FB${l.n.zh}`,A("p",{},"\u4F60\u60F3\u8981\u505A\u4EC0\u9EBC\uFF1F"),A("div",{class:"cards"},N,A("button",{class:"card",onclick:()=>mn(l)},"\u{1F4AC} \u804A\u5929"),m?A("button",{class:"card",onclick:()=>z?_i(m):Pi(m)},z?`\u{1F9F0} ${V.zh}\u7684\u5DE5\u4F5C\uFF1A${V.task.title}`:`\u{1F4DD} \u8003${V.zh}\u57F7\u7167\uFF0810 \u984C\uFF0C\u5C0D ${ao} \u984C\u5C31\u901A\u904E\uFF09`):null,...v)),y.talkNpc=l,l.busy=!0,y.overlay="menu",l.yaw=Math.atan2(-(y.p.x-l.p.x),-(y.p.z-l.p.z))}let yt=null,Vt=l=>new Promise((m,v)=>{let N=document.createElement("script");N.src=l,N.onload=m,N.onerror=()=>v(new Error("load "+l)),document.head.appendChild(N)});async function Ot(){try{for(let l of["patterns.js","patterns-2.js","phrases.js","phrases-2.js"])await Vt("../../data/"+l);yt={patterns:(window.DATA_PATTERNS||[]).slice(),phrases:(window.DATA_PHRASES||[]).slice()}}catch(l){console.warn("chat data",l)}try{await Vt("../../data/textbook.js"),Vl=(window.DATA_TEXTBOOK||[]).slice()}catch(l){console.warn("textbook",l)}try{window.KidsGrades||await Vt("../../grades.js"),await Xh()}catch(l){console.warn("sprint",l)}}let ve=(l,m)=>{try{return JSON.parse(localStorage.getItem(l)||"null")||m}catch{return m}};function ge(l,m){let v=yt&&Cp(r[l.replace(/\d+$/,"")],yt,{learned:ve("ke_learned",{}),mistakes:ve("ke_mistakes",{})});return v?Object.assign({},m,{turns:m.turns.concat(v)}):m}function mn(l,m){let v=[].concat(l.n.dlg);m=m||v[(l.dlgN=(l.dlgN==null?-1:l.dlgN)+1)%v.length];let N=e[m]&&ge(m,e[m]);N&&(y.talkNpc=l,l.busy=!0,y.overlay="talk",y.dlg=lp(N),y.dlg.id=m,l.yaw=Math.atan2(-(y.p.x-l.p.x),-(y.p.z-l.p.z)),bn(!0))}function bn(l){let m=y.dlg,v=y.talkNpc,N=pt.ov;N.innerHTML="",N.hidden=!1;let V=A("div",{class:"p-head"},A("h2",{},`${v.n.en}\u30FB${v.n.zh}`,A("small",{},`\u3000${m.d.place}`)),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")),z=A("div",{class:"panel talk"},V);if(N.append(z),m.phase==="talk"){let it=m.d.turns[m.turn];z.append(...B(it.npc,it.zh,y.zh),it.say?A("p",{class:"say-zh"},"\u8981\u8AAA\uFF1A"+it.say):"",A("p",{class:"muted small"},`\u7B2C ${m.turn+1} / ${m.d.turns.length} \u53E5\u3000\u9078\u4E00\u5F35\u5361\u7247\u56DE\u7B54`),A("div",{class:"cards"},m.cards[m.turn].map((ft,bt)=>A("button",{class:"card en",onclick:Tt=>Fl(bt,Tt.currentTarget)},ft.en)))),l&&vt(it.npc)}else m.phase==="check"?z.append(A("p",{class:"big"},"\u5C0F\u6E2C\u9A57\uFF1A"+m.d.check.q),A("div",{class:"cards"},m.check.map((it,ft)=>A("button",{class:"card",onclick:()=>Ol(ft)},it.zh)))):z.append(A("p",{class:"big"},m.coins?`\u5C0D\u8A71\u5B8C\u6210\uFF01 +${m.coins} \u91D1\u5E63`:"\u5C0D\u8A71\u5B8C\u6210\uFF01"),A("p",{class:"muted"},`\u7B2C\u4E00\u6B21\u5C31\u9078\u5C0D ${m.right} / ${m.d.turns.length} \u53E5`),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u597D")))}function Fl(l,m){let v=y.dlg,N=v.turn,V=v.cards[N][l],z=cp(v,l);if(rt(v.id,v.d.turns[N].src?"gen:"+v.d.turns[N].src:N,z.ok&&z.first,V.en),!z.ok){m.classList.add("bad"),Ue("hurt"),mt("\u518D\u60F3\u60F3\u770B\uFF0C\u54EA\u4E00\u53E5\u6700\u5408\u9069\uFF1F");return}z.first&&J(1),Ue("pickup"),vt(V.en),setTimeout(()=>bn(v.phase==="talk"),450)}function Ol(l){let m=y.dlg,v=m.coins,N=hp(m,l);rt(m.id,"check",N.ok,m.check[l].zh),N.ok?J(m.coins-v):mt("\u7B54\u6848\u662F\uFF1A"+m.check.find(V=>V.ok).zh),Ee("talk"),bn(!1)}function Ri(l,m,v,N){let V=A("div",{class:"fb"}),z=A("div",{}),it=!1,ft=(bt,Tt)=>{if(it)return;it=!0;let Gt=v(bt);Tt&&Tt.classList.add(Gt.ok?"ok":"bad"),Ue(Gt.ok?"pickup":"hurt"),Gt.coins&&J(Gt.coins),V.className="fb "+(Gt.ok?"ok":"bad"),V.append(A("div",{},Gt.ok?`\u7B54\u5C0D\u4E86\uFF01${Gt.coins?` +${Gt.coins} \u91D1\u5E63`:""}`:"\u5DEE\u4E00\u9EDE\uFF01 \u6B63\u78BA\u7B54\u6848\uFF1A",Gt.ok?null:A("b",{class:"en"},Gt.answer)),A("button",{class:"btn",onclick:N},Gt.last?"\u770B\u7D50\u679C":"\u4E0B\u4E00\u984C"))};if(m.typed){let bt=A("input",{class:"typein en",type:"text",autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",placeholder:"\u5728\u9019\u88E1\u6253\u82F1\u6587"}),Tt=()=>{it||!bt.value.trim()||(bt.disabled=!0,ft(bt.value))};bt.addEventListener("keydown",Gt=>{Gt.stopPropagation(),Gt.key==="Enter"&&Tt()}),z.append(A("div",{class:"typerow"},bt,A("button",{class:"btn",onclick:Tt},"\u9001\u51FA"))),setTimeout(()=>bt.focus(),50)}else z.append(A("div",{class:"cards"},m.cards.map((bt,Tt)=>A("button",{class:"card"+(/[a-z]/i.test(bt.t)?" en":""),onclick:Gt=>ft(Tt,Gt.currentTarget)},bt.t))));l.append(...B(m.en,m.zh,m.typed||m.showZh||y.zh),z,V),m.say!==""&&vt(m.say||m.en)}function Pi(l){y.exam=_p(P[l],Math.random,At(`town:lic:${l}:`)),y.exam.id=l,uo()}function uo(){let l=y.exam,m=P[l.id],v=pt.ov;v.innerHTML="",v.hidden=!1,y.overlay="exam";let N=A("div",{class:"panel talk"},A("div",{class:"p-head"},A("h2",{},`${m.zh}\u57F7\u7167\u8003\u8A66`,A("small",{},l.done?"":`\u3000\u7B2C ${l.i+1} / ${l.qs.length} \u984C\u30FB\u7B54\u5C0D ${l.right}`)),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")));if(v.append(N),!l.done){let it=l.qs[l.i],ft=`town:lic:${l.id}:${it.k}`;Ri(N,{en:it.q,zh:it.zh,typed:it.type==="typed",cards:it.cards},bt=>{let Tt=yp(l,bt);return st(Tt.ok,ft),Y(ft,"town:license:"+l.id,"town-license",Tt.ok,Tt.text),{ok:Tt.ok,answer:Tt.answer,coins:Fh(Tt.ok,Tt.typed),last:l.done}},uo);return}let V=vp(l),z=V&&!D.lic[l.id];V&&(z&&(D.lic[l.id]=Date.now(),J(10)),D.wear=l.id,K(),me()),N.append(A("p",{class:"big"},V?`\u{1F389} \u901A\u904E\u4E86\uFF01\u4F60\u62FF\u5230${m.zh}\u57F7\u7167`:`\u7B54\u5C0D ${l.right} / ${l.qs.length} \u984C\uFF0C\u8981 ${ao} \u984C\u624D\u901A\u904E`),A("p",{class:"muted"},V?`${z?"\u57F7\u7167\u734E\u52F5 +10 \u91D1\u5E63\u3002":""}\u63DB\u4E0A${m.zh}\u5236\u670D\u4E86\uFF0C\u982D\u4E0A\u6703\u51FA\u73FE\u300C${m.en}\u300D\u3002\u4EE5\u5F8C\u627E\u9019\u4F4D\u5C45\u6C11\u5C31\u80FD\u4E0A\u73ED\u8CFA\u91D1\u5E63\uFF1B\u5728\u300C\u5DE5\u4F5C\u300D\u53EF\u4EE5\u63DB\u5236\u670D\u3002`:"\u6C92\u95DC\u4FC2\uFF0C\u518D\u8003\u4E00\u6B21\uFF01\u984C\u76EE\u4E00\u6A23\uFF0C\u9078\u9805\u9806\u5E8F\u6703\u63DB\u3002"),A("div",{class:"row"},V?A("button",{class:"btn big",onclick:()=>_i(l.id)},"\u99AC\u4E0A\u4E0A\u73ED"):A("button",{class:"btn big",onclick:()=>Pi(l.id)},"\u518D\u8003\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u5148\u4E0D\u8981")))}function _i(l){if(!D.lic[l]){Pi(l);return}let m=bp(P[l],Math.random,At(`town:job:${l}:`));if(m.id=l,m.kind==="go"){y.go=m,y.goWrong=null,vs(),$e();return}if(m.kind==="police"){fo(m);return}if(m.kind==="bus"){$(m);return}y.task=m,_s()}function _s(){let l=y.task,m=P[l.id],v=pt.ov;v.innerHTML="",v.hidden=!1,y.overlay="task";let N=A("div",{class:"panel talk"},A("div",{class:"p-head"},A("h2",{},`${m.zh}\u7684\u5DE5\u4F5C\uFF1A${m.task.title}`,A("small",{},l.i<l.qs.length&&l.started?`\u3000\u7B2C ${l.i+1} / ${l.qs.length} \u984C`:"")),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")));if(v.append(N),!l.started){l.started=!0,N.append(...B(m.task.intro,m.task.introZh,!0),A("div",{class:"row"},A("button",{class:"btn big",onclick:_s},"\u958B\u59CB"))),vt(m.task.intro);return}if(l.i<l.qs.length){let V=l.qs[l.i],z=l.i,it=`town:job:${l.id}:${V.key!=null?V.key:z}`;Ri(N,{en:V.en,zh:V.zh,cards:V.cards},ft=>{let bt=Sp(l,ft);return st(bt.ok,V.key!=null?it:null),Y(it,"town:job:"+l.id,"town-job",bt.ok,bt.text),{ok:bt.ok,answer:bt.answer,coins:bt.ok?2:0,last:bt.done}},_s);return}D.done[l.id]=(D.done[l.id]||0)+1,Ee("work"),me(),N.append(A("p",{class:"big"},`\u4E0B\u73ED\u4E86\uFF01\u7B54\u5C0D ${l.right} / ${l.qs.length} \u984C\uFF0C\u8CFA\u5230 ${l.coins} \u91D1\u5E63`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>_i(l.id)},"\u518D\u505A\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u4F11\u606F")))}let Mn=t.buildings.map(l=>({id:l.id,en:"the "+l.en,zh:l.zh,b:l})).concat(d.homes.map(l=>({id:l.id,en:"the "+l.en,zh:l.zh,b:l})));for(let l of Mn){let m=l.b,v=m.isHome?"n":m.door,N=m.x+(m.w>>1)+.5,V=m.z+(m.d>>1)+.5;l.f=v==="n"?[N,m.z-.5]:v==="s"?[N,m.z+m.d+.5]:v==="w"?[m.x-.5,V]:[m.x+m.w+.5,V]}let ys="\u4ECA\u5929\u9001\u4FE1\u3001\u6551\u706B\u7684\u91D1\u5E63\u5DF2\u7D93\u9818\u5B8C\u4E86\uFF0C\u660E\u5929\u518D\u4F86\uFF01";function vs(){let l=y.go,m=P[l.id];O(`${m.zh}\u7684\u5DE5\u4F5C\uFF1A${m.task.title}`,...B(l.en,l.zh,y.zh),A("p",{class:"muted small"},`\u8D70\u5230\u5C0D\u7684\u5730\u65B9\u9580\u53E3\u5C31\u5B8C\u6210\u4E86${Tp(D,Qn())?`\uFF08\u734E\u52F5 ${l.pay} \u91D1\u5E63\uFF09`:`\uFF08${ys}\u9084\u662F\u53EF\u4EE5\u9001\u5594\uFF09`}\u3002\u5DE6\u4E0A\u89D2\u7684\u4EFB\u52D9\u5361\u53EF\u4EE5\u518D\u770B\u4E00\u6B21\u3002`),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u51FA\u767C\uFF01"),A("button",{class:"btn ghost",onclick:()=>{y.go=null,$e(),T(),mt("\u9019\u8D9F\u5148\u4E0D\u505A\u4E86")}},"\u9019\u8D9F\u4E0D\u505A\u4E86"))),y.overlay="task",vt(l.en)}function $e(){let l=be("#task");if(!l)return;let m=y.go?(y.go.id==="firefighter"?"\u{1F525} ":"\u2709\uFE0F ")+y.go.en.split(/[.!] /)[0]:y.police&&y.police.L?"\u{1F46E} "+y.police.L.en:E()?"\u{1F68C} "+E().en:y.lost?`\u{1F9D2} \u5E36 ${o.lost.kid.en} \u56DE\u5BB6`:y.list?"\u{1F9FA} \u8CFC\u7269\u6E05\u55AE\uFF1A"+y.list.lines.map(v=>v.en).join("\u3001"):null;l.hidden=!m,m&&(l.textContent=m+"\u2026\uFF08\u9EDE\u6211\u518D\u770B\uFF09")}function bs(){let l=y.go;if(l)for(let m of Mn){if(Math.hypot(y.p.x-m.f[0],y.p.z-m.f[1])>3.2){y.goWrong===m.id&&(y.goWrong=null);continue}if(m.id!==l.to){y.goWrong!==m.id&&m.id!==P[l.id].place&&(y.goWrong=m.id,l.tries++,mt(`\u9019\u88E1\u662F ${m.en}\uFF08${m.zh}\uFF09\uFF0C\u4E0D\u662F\u9019\u88E1\u5594\u3002\u518D\u770B\u4E00\u6B21\u4EFB\u52D9\u5361`));continue}let v=P[l.id],N=l.tries===0,V=`town:job:${l.id}:${l.to}`;y.go=null,$e(),st(N,V),Y(V,"town:job:"+l.id,"town-job",N,l.to),D.done[l.id]=(D.done[l.id]||0)+1,Ee("work"),O(`${v.zh}\u7684\u5DE5\u4F5C`,...B(v.task.arrive,v.task.arriveZh,!0),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{let z=Ep(D,Qn(),l.pay);J(z),me(),T(),mt(z?`\u5B8C\u6210\u4E86\uFF01 +${z} \u91D1\u5E63`:ys)}},v.task.button))),y.overlay="task";return}}let sn=P.police&&P.police.task,zn=[],Ms=()=>{for(let l of zn)W.remove(l.g);zn.length=0};function fo(l){y.police=Object.assign(l,{L:null}),O(`${P.police.zh}\u7684\u5DE5\u4F5C\uFF1A${sn.title}`,...B(sn.intro,sn.introZh,!0),A("p",{class:"muted small"},`\u8B66\u5BDF\u5C40\u9580\u53E3\u6703\u7AD9 4 \u500B\u4EBA\u3002\u770B\u756B\u9762\u4E0B\u65B9\u7684\u7DDA\u7D22\u5361\uFF0C\u9EDE\u5C0D\u7684\u90A3\u500B\u4EBA\uFF08\u4E00\u56DE ${l.n} \u500B\u4EBA\uFF0C\u6BCF\u500B\u7B2C\u4E00\u6B21\u5C31\u9EDE\u5C0D +2 \u91D1\u5E63\uFF09\u3002`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{T(),po()}},"\u958B\u59CB"),A("button",{class:"btn ghost",onclick:mo},"\u5148\u4E0D\u8981"))),y.overlay="task",vt(sn.intro)}function po(){Ms();let l=y.police;l&&(l.L=Mp(sn),l.tries=0,l.L.people.forEach((m,v)=>{let N=gs(Ki(m.av)),[V,z]=sn.spots[v];N.position.set(V,u+1,z),N.rotation.y=Math.PI,W.add(N),zn.push({g:N,i:v,p:{x:V,y:u+1,z},suspect:!0})}),(y.p.z<-12||y.p.z>-5||y.p.x<53||y.p.x>69)&&(y.p={x:61.5,y:u+1,z:-4.5},y.v={x:0,y:0,z:0},y.yaw=0,y.pitch=-.1),$e(),vt(l.L.en))}function Bl(){let l=y.police;!l||!l.L||(O(`\u{1F46E} \u7DDA\u7D22\uFF08\u7B2C ${l.i+1} / ${l.n} \u500B\u4EBA\uFF09`,...B(l.L.en,l.L.zh,y.zh),A("p",{class:"muted small"},"\u5728\u8B66\u5BDF\u5C40\u9580\u53E3\u7684 4 \u500B\u4EBA\u88E1\uFF0C\u9EDE\u7B26\u5408\u7DDA\u7D22\u7684\u90A3\u4E00\u500B\u3002"),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u53BB\u627E"),A("button",{class:"btn ghost",onclick:mo},"\u4ECA\u5929\u5148\u4E0D\u505A\u4E86"))),y.overlay="task",vt(l.L.en))}function mo(){y.police=null,Ms(),$e(),T()}function go(l){let m=y.police;if(!m||!m.L)return;let v=l===m.L.right,N=`town:job:police:${m.i}`;if(!v){m.tries++||(st(!1),Y(N,"town:job:police","town-job",!1,m.L.en)),Ue("hurt"),mt(`${sn.wrong}\u3000${y.zh?sn.wrongZh:""}`);return}let V=!m.tries;if(V&&(st(!0),Y(N,"town:job:police","town-job",!0,m.L.en),m.right++,m.coins+=2,J(2)),Ue("pickup"),m.i++,m.i<m.n){mt(`${sn.right}${V?"\u3000+2 \u91D1\u5E63":""}`),po(),vt(sn.right+" "+m.L.en);return}Ms(),y.police=null,$e(),D.done.police=(D.done.police||0)+1,Ee("work"),me(),O(`${P.police.zh}\u7684\u5DE5\u4F5C\uFF1A${sn.title}`,...B(sn.right,sn.rightZh,y.zh),A("p",{class:"big"},`\u4E0B\u73ED\u4E86\uFF01\u4E00\u6B21\u5C31\u627E\u5C0D ${m.right} / ${m.n} \u500B\u4EBA\uFF0C\u8CFA\u5230 ${m.coins} \u91D1\u5E63`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>_i("police")},"\u518D\u505A\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u4F11\u606F"))),y.overlay="task",vt(sn.right)}let Be=P.busdriver&&P.busdriver.task;if(Be)for(let l of Be.stops){Et(l.en,l.zh,l.sign[0],u+2.7,l.sign[1],"#2F6E5A");let m=new Ne(new an(.12,2.1,.12),new fn({color:6186592}));m.position.set(l.sign[0],u+1.05,l.sign[1]),W.add(m)}let E=()=>y.bus&&y.bus.pass[y.bus.i];function $(l){y.bus=Object.assign(l,{at:null}),O(`${P.busdriver.zh}\u7684\u5DE5\u4F5C\uFF1A${Be.title}`,...B(Be.intro,Be.introZh,!0),A("p",{class:"muted small"},`\u6703\u5E36\u4F60\u5230\u516C\u8ECA\u7E3D\u7AD9\u524D\u9762\u5750\u4E0A\u516C\u8ECA\uFF08\u4E0A\u73ED\u7684\u516C\u8ECA\uFF0C\u4E0D\u7528\u8CB7\uFF09\u3002\u958B\u5230\u4E58\u5BA2\u8981\u53BB\u7684\u7AD9\u724C\u524D\u9762\u300C\u505C\u4E0B\u4F86\u300D\u624D\u7B97\u5230\u7AD9\u3002\u4E00\u56DE ${l.pass.length} \u4F4D\u4E58\u5BA2\uFF0C\u6BCF\u4F4D\u4E00\u6B21\u5C31\u958B\u5C0D +${Be.pay} \u91D1\u5E63\u3002`),A("div",{class:"row"},A("button",{class:"btn big",onclick:ot},"\u{1F68C} \u4E0A\u8ECA\u51FA\u767C"),A("button",{class:"btn ghost",onclick:Q},"\u5148\u4E0D\u8981"))),y.overlay="task",vt(Be.intro)}function ot(){let l=y.bus;if(!l)return;T(),b()!=="bus"&&(y.p={x:Be.depot[0],y:u+1,z:Be.depot[1]},y.v={x:0,y:0,z:0},y.yaw=-Math.PI/2,y.pitch=-.15,y.view="tp",ns("bus")),l.at=null,$e();let m=E();m&&vt(m.en)}function tt(){let l=y.bus,m=E();!l||!m||(O(`\u{1F68C} \u7B2C ${l.i+1} / ${l.pass.length} \u4F4D\u4E58\u5BA2`,...B(m.en,m.zh,y.zh),A("p",{class:"muted small"},"\u958B\u5230\u5C0D\u7684\u7AD9\u724C\u524D\u9762\u505C\u4E0B\u4F86\u3002\u7AD9\u724C\uFF1A"+Be.stops.map(v=>v.en).join("\u3001")),A("div",{class:"row"},b()==="bus"?A("button",{class:"btn big",onclick:T},"\u7E7C\u7E8C\u958B"):A("button",{class:"btn big",onclick:ot},"\u{1F68C} \u5750\u4E0A\u516C\u8ECA"),A("button",{class:"btn ghost",onclick:Q},"\u4ECA\u5929\u5148\u4E0D\u958B\u4E86"))),y.overlay="task",vt(m.en))}function Q(){let l=y.bus;y.bus=null,$e(),T(),l&&b()==="bus"&&!w.has("bus")&&ns(null)}function Pt(){let l=y.bus,m=E();if(!l||!m||b()!=="bus")return;let v=Math.hypot(y.v.x,y.v.z)<2?Qh(Be,y.p.x,y.p.z):null;if(!v){Qh(Be,y.p.x,y.p.z)||(l.at=null);return}if(v.id===l.at)return;l.at=v.id;let N=`town:job:busdriver:${m.to}`;if(v.id!==m.to){l.tries++||(st(!1,N),Y(N,"town:job:busdriver","town-job",!1,v.id)),Ue("hurt"),mt(`This is ${v.en}\uFF08${v.zh}\uFF09. \u4E0D\u662F\u9019\u4E00\u7AD9\uFF0C\u518D\u807D\u4E00\u6B21\u4E58\u5BA2\u8AAA\u4EC0\u9EBC`);return}let V=!l.tries;V&&(st(!0,N),Y(N,"town:job:busdriver","town-job",!0,v.id),l.right++,l.coins+=Be.pay,J(Be.pay)),l.i++,l.tries=0,Ue("pickup");let z=E();if(z){mt(`${V?`+${Be.pay} \u91D1\u5E63\u3000`:""}${Be.thanks}`),$e(),vt(Be.thanks+" "+z.en);return}y.bus=null,$e(),D.done.busdriver=(D.done.busdriver||0)+1,Ee("work"),w.has("bus")||ns(null),me(),O(`${P.busdriver.zh}\u7684\u5DE5\u4F5C\uFF1A${Be.title}`,...B(Be.thanks,Be.thanksZh,y.zh),A("p",{class:"big"},`\u4E0B\u73ED\u4E86\uFF01\u8F09\u4E86 ${l.pass.length} \u4F4D\u4E58\u5BA2\uFF0C\u4E00\u6B21\u5C31\u958B\u5C0D ${l.right} \u4F4D\uFF0C\u8CFA\u5230 ${l.coins} \u91D1\u5E63`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>_i("busdriver")},"\u518D\u958B\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u4F11\u606F"))),y.overlay="task",vt(Be.thanks)}let Nt=null;async function Rt(){if(Nt)return Nt;try{let l=await(await fetch("../hero-world/data/books.json",{cache:"no-cache"})).json(),m=(l&&Array.isArray(l.books)?l.books:[]).filter(v=>v&&typeof v.id=="string"&&typeof v.title=="string"&&typeof v.en=="string"&&v.en.length>20);m.length&&(Nt=m)}catch(l){console.warn("books",l)}return Nt}async function Ut(l){let m=await Rt();if(!m){mt("\u4ECA\u5929\u7684\u66F8\u9084\u6C92\u9001\u5230\uFF08\u8B80\u4E0D\u5230\u66F8\u55AE\uFF09\uFF0C\u7B49\u4E00\u4E0B\u518D\u4F86");return}let v=l&&m.find(z=>z.id===l);if(!v){O("\u{1F4D6} \u5716\u66F8\u9928\u7684\u95B1\u8B80\u89D2",A("p",{class:"muted"},`\u9019\u88E1\u6709 ${m.length} \u672C\u82F1\u6587\u5C0F\u66F8\uFF08\u8DDF\u65B9\u584A\u4E16\u754C\u540C\u4E00\u5957\uFF09\u3002\u53EF\u4EE5\u6162\u6162\u770B\u3001\u807D\u6717\u8B80\uFF0C\u4E0D\u7528\u7B54\u984C\u3002\u60F3\u8B80\u5B8C\u7B54\u984C\u8CFA\u91D1\u5E63\uFF0C\u5230\u65B9\u584A\u4E16\u754C\u62FF\u300C\u82F1\u6587\u5C0F\u66F8\u300D\u8B80\u3002`),A("div",{class:"shop"},m.map(z=>A("div",{class:"offer"},A("div",{class:"of-t"},A("b",{class:"en"},z.title),A("small",{},typeof z.title_zh=="string"?z.title_zh:"")),A("button",{class:"btn small","data-book":z.id,onclick:()=>Ut(z.id)},"\u8B80"))))),y.overlay="panel";return}let N=!1,V=()=>{O("\u{1F4D6} "+(typeof v.title_zh=="string"?v.title_zh:v.title),A("h3",{class:"en"},v.title),A("p",{class:"book-text en"},v.en),N&&typeof v.zh=="string"?A("p",{class:"book-text zh"},v.zh):null,A("div",{class:"row"},typeof v.zh=="string"?A("button",{class:"btn ghost",onclick:()=>{N=!N,V()}},N?"\u96B1\u85CF\u4E2D\u6587":"\u770B\u4E2D\u6587\u7FFB\u8B6F"):null,A("button",{class:"btn ghost",onclick:()=>vt(v.en)},"\u{1F50A} \u6717\u8B80"),A("button",{class:"btn ghost",onclick:()=>Ut()},"\u2190 \u63DB\u4E00\u672C"))),pt.ov.querySelector(".panel").classList.add("book"),y.overlay="panel"};V()}ut.push(l=>l.n.id==="librarian"?A("button",{class:"card",onclick:()=>Ut()},"\u{1F4D6} \u5230\u95B1\u8B80\u89D2\u770B\u82F1\u6587\u5C0F\u66F8"):null);let Bt=()=>C.filter(l=>w.has("secret:"+l.id)).length;function Qt(l){let m=w.has(Yt(l));m||(w.add(Yt(l)),l.sp.material.map=ae,l.sp.material.needsUpdate=!0,me()),O(`\u{1F4DC} \u7D19\u689D\uFF08${l.room.zh}\uFF09${m?"\u3000\u2713 \u8B80\u904E\u4E86":""}`,...B(l.n.en,l.n.zh,y.zh),A("p",{class:"muted small"},w.has("secret:"+l.room.id)?"\u9019\u500B\u79D8\u5BC6\u623F\u9593\u4F60\u5DF2\u7D93\u627E\u5230\u4E86\uFF01":"\u7167\u8457\u82F1\u6587\u8D70\uFF0C\u627E\u5230\u79D8\u5BC6\u7684\u9580\u3002"),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u77E5\u9053\u4E86"))),y.overlay="panel",vt(l.n.en)}function se(l){if(y.riddleBusy)return;y.riddleBusy=!0,document.pointerLockElement&&document.exitPointerLock(),y.overlay="ask";let m=[];try{m=Ed(JSON.parse(localStorage.getItem("ke_mistakes")||"{}"))}catch{}Bd(pt.ov,{ids:m,types:["en2zh","zh2en","zh2en-type","phrase-fill"],title:"\u79D8\u5BC6\u623F\u9593\u7684\u9580\uFF1A\u7B54\u5C0D\u5C31\u6703\u6253\u958B",okText:"\u7B54\u5C0D\u4E86\uFF01\u9580\u6162\u6162\u6253\u958B\u4E86",daily:!1,onDone:v=>{if(y.overlay=null,y.riddleBusy=!1,!v){v===!1&&mt("\u9580\u9084\u9396\u8457\uFF0C\u518D\u8A66\u4E00\u6B21\uFF01");return}for(let N=-2;N<=2;N++){let V=f.get(nt.get(l.x,l.y+N,l.z));V&&V.interact==="riddle"&&nt.set(l.x,l.y+N,l.z,0)}Ue("door"),me()}})}function Ft(l){let m=C.find(N=>N.treasure[0]===l.x&&N.treasure[1]===l.y&&N.treasure[2]===l.z);if(!m||(nt.set(l.x,l.y,l.z,f.num("chest")),w.has("secret:"+m.id)))return;w.add("secret:"+m.id),w.add(m.reward.id),pu();let v;m.reward.kind==="pet"?(v="\u4E00\u96BB"+Ss[m.reward.id]+"\uFF01\u5230\u300C\u5BF5\u7269\u300D\u5E6B\u7260\u53D6\u540D\u5B57",k.active||(k.active=m.reward.id,is())):(v="\u7A00\u6709\u5BB6\u5177\u300C"+f.name(m.reward.id)+"\u300D\uFF01\u5BB6\u5177\u6A21\u5F0F\u53EF\u4EE5\u653E",fr()),me(),Ue("coin"),O("\u{1F389} \u627E\u5230\u79D8\u5BC6\u623F\u9593\uFF1A"+m.zh,A("p",{class:"big"},"\u5BF6\u7BB1\u88E1\u6709"+v),A("p",{class:"muted"},`\u79D8\u5BC6\u623F\u9593\u627E\u5230 ${Bt()} / ${C.length} \u9593`),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u592A\u68D2\u4E86"))),y.overlay="panel"}let Xt=o.pay,Ve={tutorial:[],main:[],daily:o.daily},Te=l=>S.stats[l]||0;function xe(){let l={tut:{done:!0},main:0,daily:S.daily};for(let m of Yp(l,Ve,Te,Qn()))J(m.q.coins),mt(`\u{1F4EE} \u59D4\u8A17\u5B8C\u6210\uFF1A${m.q.zh} +${m.q.coins} \u91D1\u5E63`);S.daily=l.daily}function Ee(l,m=1){S.stats[l]=Te(l)+m,xe()}function It(l,m,v,N,V=!0){let z=`town:life:${l}:${m}`;st(v,V?z:null),Y(z,"town:life:"+l,"town-life",v,N)}let tn=()=>(xe(),A("div",{class:"quests"},A("h3",{},"\u{1F4EE} \u4ECA\u65E5\u93AE\u6C11\u59D4\u8A17\uFF08\u6BCF\u5929\u63DB 3 \u500B\uFF09"),S.daily.picks.map(l=>{let m=o.daily.find(N=>N.id===l),v=S.daily.done.includes(l);return A("div",{class:"quest"+(v?" done":"")},A("b",{},(v?"\u2713 ":"")+m.zh),A("small",{class:"en"},m.en),A("small",{},v?"\u5B8C\u6210\u4E86\uFF01":`${Zp(S,Ve,Te,l)} / ${m.need}\u30FB\u734E\u52F5 ${m.coins} \u91D1\u5E63`))})));function le(l,m,v,N){let V=A("div",{class:"tray"}),z=Object.fromEntries(l.map(ft=>[ft.id,ft])),it=()=>{V.innerHTML="";let ft=Object.keys(m).filter(bt=>m[bt]>0);V.append(A("b",{},v+"\uFF1A"),...ft.length?ft.map(bt=>A("button",{class:"chip","data-id":bt,onclick:()=>{m[bt]--,it(),N&&N()}},`${z[bt].icon} ${z[bt].label} \xD7${m[bt]}`)):[A("span",{class:"muted small"},"\u9084\u662F\u7A7A\u7684")])};return it(),[A("div",{class:"cards items"},l.map(ft=>A("button",{class:"card item","data-id":ft.id,onclick:()=>{m[ft.id]=(m[ft.id]||0)+1,it(),Ue("pickup"),N&&N()}},A("span",{class:"ico"},ft.icon),A("span",{class:"en"},ft.label)))),V]}let We=o.grocery,gn=Object.fromEntries(We.items.map(l=>[l.id,l])),Vn=l=>A("div",{class:"glist"},l.lines.map(m=>A("div",{class:"npc-line"},A("button",{class:"say","aria-label":"\u5538\u9019\u4E00\u884C",onclick:()=>vt(m.en)},"\u{1F50A}"),A("b",{class:"en"},m.en),y.zh?A("small",{class:"muted"},"\u3000"+m.zh):null)));function yi(){y.list=Op(We),y.basket={},$e(),_e(!0)}function _e(l){let m=y.list;m&&(O("\u{1F9FA} \u55AC\u723A\u723A\u7684\u8CFC\u7269\u6E05\u55AE",...l?B(We.intro,We.introZh,y.zh):[],Vn(m),A("p",{class:"muted small"},"\u5230\u5546\u5E97\u627E\u674E\u8001\u95C6\uFF0C\u7167\u6E05\u55AE\u628A\u6771\u897F\u653E\u9032\u7C43\u5B50\u3001\u7D50\u5E33\u3002\u6578\u91CF\u8981\u525B\u525B\u597D\u5594\uFF01"),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u51FA\u767C\uFF01"),A("button",{class:"btn ghost",onclick:()=>{y.list=null,$e(),T(),mt("\u9019\u6B21\u5148\u4E0D\u8CB7\u4E86")}},"\u9019\u6B21\u4E0D\u8CB7\u4E86"))),y.overlay="task",vt(l?We.intro+" "+m.en:m.en))}function ze(){let l=y.list;if(!l)return;let m=y.basket=y.basket||{},v=Vn(l),N=A("button",{class:"btn ghost small",onclick:()=>{v.classList.toggle("listen"),N.textContent=v.classList.contains("listen")?"\u{1F440} \u770B\u6587\u5B57":"\u{1F442} \u53EA\u7528\u807D\u7684\uFF08\u6311\u6230\uFF09"}},"\u{1F442} \u53EA\u7528\u807D\u7684\uFF08\u6311\u6230\uFF09");O("\u{1F9FA} \u7167\u6E05\u55AE\u62FF\u6771\u897F",v,A("div",{class:"row"},A("button",{class:"btn ghost small",onclick:()=>vt(l.en)},"\u{1F50A} \u807D\u6574\u5F35\u6E05\u55AE"),N),...le(l.shelf.map(V=>gn[V]),m,"\u7C43\u5B50"),A("div",{class:"row"},A("button",{class:"btn big",onclick:ei},"\u{1F9FE} \u7D50\u5E33"))),y.overlay="task"}function ei(){let l=y.list,m=Bp(l.lines,y.basket||{}),v=m.results.filter(z=>z.ok).length,N=v===l.lines.length&&!m.extra.length;m.results.forEach(z=>It("shop",z.id,z.ok,`${z.got} ${z.id}`,!1));let V=v*Xt.perQ+(N?Xt.allRight:0);J(V),y.list=null,y.basket=null,$e(),Ee("shop"),me(),Ue(N?"coin":"pickup"),O("\u{1F9FE} \u7D50\u5E33",...m.results.map((z,it)=>A("p",{},`${z.ok?"\u2705":"\u274C"} ${gn[z.id].icon} `,A("b",{class:"en"},l.lines[it].en),z.ok?"":`\uFF08\u7C43\u5B50\u88E1\u6709 ${z.got} \u500B\uFF09`)),m.extra.length?A("p",{class:"muted"},"\u6E05\u55AE\u4E0A\u6C92\u6709\u7684\uFF1A"+m.extra.map(z=>gn[z].icon+" "+gn[z].label).join("\u3001")+"\uFF08\u4E0B\u6B21\u53EA\u62FF\u6E05\u55AE\u4E0A\u7684\uFF09"):null,...N?B(We.thanks,We.thanksZh,y.zh):[A("p",{},`\u6E05\u55AE\u4E0A ${l.lines.length} \u6A23\uFF0C\u5C0D\u4E86 ${v} \u6A23\u3002\u518D\u5E6B\u55AC\u723A\u723A\u8CB7\u4E00\u6B21\u5427\uFF01`)],A("p",{class:"big"},`+${V} \u91D1\u5E63`),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u597D"))),y.overlay="task",N&&vt(We.thanks)}let ce=o.waiter;function In(){y.waiter={orders:zp(ce),i:-1,right:0},ni()}function ni(){let l=y.waiter;if(y.overlay="task",l.i<0){O("\u{1F37D}\uFE0F \u9910\u5EF3\u670D\u52D9\u751F",...B(ce.intro,ce.introZh,y.zh),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{l.i=0,ni()}},"\u958B\u59CB"))),vt(ce.intro),y.overlay="task";return}if(l.i>=l.orders.length){let it=l.right===l.orders.length,ft=it?Xt.allRight:0;J(ft),Ee("waiter"),me(),O("\u{1F37D}\uFE0F \u4E0B\u73ED\u4E86",...it?B(ce.thanks,ce.thanksZh,y.zh):[],A("p",{class:"big"},`\u9001\u5C0D ${l.right} / ${l.orders.length} \u4F4D\u5BA2\u4EBA${ft?`\uFF0C\u5168\u5C0D +${ft} \u91D1\u5E63`:""}`),A("div",{class:"row"},A("button",{class:"btn big",onclick:In},"\u518D\u505A\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u4F11\u606F"))),y.overlay="task",it&&vt(ce.thanks);return}let m=l.orders[l.i],v={},N=A("div",{class:"fb"}),V=`${m.who}: "${m.en}"`,z=A("button",{class:"btn big",onclick:()=>{if(z.disabled)return;z.disabled=!0;let it=Vp(m.want,v),ft=Object.keys(m.want).map(bt=>`${ce.menu.find(Tt=>Tt.id===bt).icon} \xD7${m.want[bt]}`).join(" \uFF0B ");It("waiter",Object.keys(m.want).join("+"),it,Object.keys(v).filter(bt=>v[bt]>0).map(bt=>bt+"x"+v[bt]).join(","),!1),it&&(l.right++,J(Xt.perQ),Ee("served")),Ue(it?"pickup":"hurt"),N.className="fb "+(it?"ok":"bad"),N.append(A("div",{},it?`\u9001\u5C0D\u4E86\uFF01 +${Xt.perQ} \u91D1\u5E63`:"\u9001\u932F\u4E86\uFF01\u5BA2\u4EBA\u9EDE\u7684\u662F\uFF1A"+ft),A("button",{class:"btn",onclick:()=>{l.i++,ni()}},l.i+1>=l.orders.length?"\u770B\u7D50\u679C":"\u4E0B\u4E00\u4F4D\u5BA2\u4EBA"))}},"\u{1F6CE}\uFE0F \u9001\u9910");O(`\u{1F37D}\uFE0F \u7B2C ${l.i+1} / ${l.orders.length} \u4F4D\u5BA2\u4EBA`,...B(V,null,!1),...le(ce.menu,v,"\u6258\u76E4"),A("div",{class:"row"},z),N),y.overlay="task",vt(m.en)}let Le=o.lost,Se=(()=>{let l=gs(Ki({skin:0,hair:3,hairColor:2,top:1,bottom:2,hat:1})),m=Kl("\u{1F9D2} "+Le.kid.en);m.position.y=2.75,m.scale.multiplyScalar(1.5),l.add(m),l.scale.setScalar(.7),W.add(l);let[v,N]=Le.kid.at;return{n:{id:"lostkid",en:Le.kid.en,zh:Le.kid.zh},spot:{x:v,z:N},p:{x:v,y:u+1,z:N},g:l,yaw:Math.PI,sp:0}})(),cu=l=>d.homes.find(m=>m.id===l);function hu(){if(y.lost){uu();return}let l=y.lostQ=Gp(d.homes,Le.kid.at[0],Le,Math.random,(m=>v=>m(v+":pick"))(At("town:life:lost:")));O(`\u{1F9D2} ${Le.kid.en}\u30FB${Le.kid.zh}`,...B(Le.hello,Le.helloZh,y.zh),...B(l.en,l.zh,y.zh),A("p",{class:"big"},Le.ask+(y.zh?"\u3000"+Le.askZh:"")),A("div",{class:"cards"},l.cards.map(m=>A("button",{class:"card en","data-id":m,onclick:v=>ym(m,v.currentTarget)},cu(m).en)))),y.overlay="task",vt(Le.hello+" "+l.en)}function ym(l,m){let v=y.lostQ;if(!v||v.picked)return;v.picked=!0;let N=l===v.to;It("lost",v.to+":pick",N,l),N&&J(Xt.perQ),m.classList.add(N?"ok":"bad"),Ue(N?"pickup":"hurt"),pt.ov.querySelector(".panel").append(A("div",{class:"fb "+(N?"ok":"bad")},A("div",{},N?`\u7B54\u5C0D\u4E86\uFF01 +${Xt.perQ} \u91D1\u5E63`:`\u5DEE\u4E00\u9EDE\uFF01${Le.kid.en} \u4F4F\u5728 `,N?null:A("b",{class:"en"},cu(v.to).en)),...B(Le.walk,Le.walkZh,y.zh),A("button",{class:"btn big",onclick:()=>{y.lost={to:v.to,tries:0,right:N,en:v.en,zh:v.zh},y.lostQ=null,$e(),T()}},"\u5E36\u4ED6\u56DE\u5BB6")))}function uu(){let l=y.lost;l&&(O(`\u{1F9D2} \u5E36 ${Le.kid.en} \u56DE\u5BB6`,...B(l.en,l.zh,y.zh),A("p",{class:"muted small"},`${Le.kid.en} \u8DDF\u5728\u4F60\u5F8C\u9762\u3002\u8D70\u5230\u4ED6\u5BB6\u9580\u53E3\u5C31\u5B8C\u6210\u4E86\u3002`),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u597D"),A("button",{class:"btn ghost",onclick:()=>{y.lost=null,$e(),T()}},"\u5148\u4E0D\u5E36\u4E86"))),y.overlay="task",vt(l.en))}function vm(){let l=y.lost;if(l)for(let m of Mn){if(!m.b.isHome)continue;if(Math.hypot(y.p.x-m.f[0],y.p.z-m.f[1])>3.2){y.lostWrong===m.id&&(y.lostWrong=null);continue}if(m.id!==l.to){y.lostWrong!==m.id&&(y.lostWrong=m.id,l.tries++,mt(`${Le.kid.en}\uFF1A\u300C${Le.wrong}\u300D${Le.wrongZh}`));continue}let v=l.tries===0,N=(v?Xt.perQ:0)+(v&&l.right?Xt.allRight:0);y.lost=null,$e(),It("lost",l.to+":walk",v,l.to),J(N),Ee("lost"),me(),O(`\u{1F3E0} ${m.b.en}`,...B(Le.home,Le.homeZh,y.zh),A("p",{class:"big"},v?`\u4E00\u6B21\u5C31\u8D70\u5C0D\u4E86\uFF01 +${N} \u91D1\u5E63`:"\u627E\u5230\u4E86\uFF01\u4E0B\u6B21\u8A66\u8A66\u770B\u4E00\u6B21\u5C31\u8D70\u5230\u5C0D\u7684\u9580\u53E3\u3002"),A("div",{class:"row"},A("button",{class:"btn big",onclick:T},"\u63B0\u63B0"))),y.overlay="task",vt(Le.home);return}}let zl=(l,m)=>{for(let v=0;v<=4;v++)for(let N=-v;N<=v;N++)for(let V=-v;V<=v;V++){let z=Math.floor(l)+N,it=Math.floor(m)+V;if(ct(z,it))return[z+.5,it+.5]}return null};function bm(l,m){return ct(Math.floor(l),Math.floor(m))?[l,m]:ct(Math.floor(y.p.x),Math.floor(y.p.z))?[y.p.x,y.p.z]:zl(y.p.x,y.p.z)}function fu(l,m,v){let N=y.p.x+Math.sin(y.yaw)*1.4+Math.cos(y.yaw)*v,V=y.p.z+Math.cos(y.yaw)*1.4-Math.sin(y.yaw)*v,z=Math.hypot(N-l.p.x,V-l.p.z),it=0;if(z>30||l.stuck){let Gt=zl(y.p.x,y.p.z);Gt&&(l.p.x=Gt[0],l.p.z=Gt[1],l.jumps=(l.jumps||0)+1),l.stuck=!1,l.path=null,l.pt=0}else if(z>.3){if((l.pt=(l.pt||0)-m)<=0&&(l.pt=.3,l.goal=bm(N,V),l.path=null,l.goal&&!co(ct,l.p.x,l.p.z,l.goal[0],l.goal[1]))){let Ht=at.find(ct,Math.floor(l.p.x),Math.floor(l.p.z),Math.floor(l.goal[0]),Math.floor(l.goal[1]));Ht?l.path=Ht.slice(1,-1).map(ee=>[ee[0]+.5,ee[1]+.5]):l.stuck=!0}for(;l.path&&l.path.length&&Math.hypot(l.path[0][0]-l.p.x,l.path[0][1]-l.p.z)<.25;)l.path.shift();let Gt=l.path&&l.path.length?l.path[0]:l.goal;if(Gt&&!l.stuck){let Ht=Gt[0]-l.p.x,ee=Gt[1]-l.p.z,Je=Math.hypot(Ht,ee);if(Je>.05){it=Math.min(9,z*2.5);let ss=Math.min(Je,it*m),rs=l.p.x+Ht/Je*ss,gr=l.p.z+ee/Je*ss;pe(Math.floor(rs),Math.floor(gr))?it=0:(l.p.x=rs,l.p.z=gr),l.yaw=Math.atan2(-Ht,-ee)}}}let ft=Math.floor(y.p.y)+1,bt=Math.floor(l.p.x),Tt=Math.floor(l.p.z);for(;ft>u-3&&!f.flat.solid[nt.get(bt,ft-1,Tt)];)ft--;return l.p.y+=(ft-l.p.y)*Math.min(1,m*10),it}function Mm(l,m,v){y.lost&&!y.overlay?Se.sp=fu(Se,l,-.7):!y.lost&&!y.overlay&&Math.hypot(Se.p.x-Se.spot.x,Se.p.z-Se.spot.z)>.5?(Se.p={x:Se.spot.x,y:u+1,z:Se.spot.z},Se.yaw=Math.PI,Se.sp=0):y.overlay&&(Se.sp=0),Se.g.visible=!Se.hide,Se.g.position.set(Se.p.x,Se.p.y,Se.p.z),Se.g.rotation.y=Se.yaw,xs(Se.g,Se.sp,m,v)}let Vl=null,Sm=()=>Hp(Vl,yt&&yt.patterns);function xo(l){let m=Sm();if(!m.length){mt("\u8AB2\u672C\u9084\u6C92\u8F09\u597D\uFF0C\u7B49\u4E00\u4E0B\u518D\u4F86\u4E0A\u8AB2");return}let v=io(),N=ve("ke_log",[]),V=m.find(z=>z.id===(l||v&&Id(v,m.map(it=>it.id),N)||Wp(m,N,Qn())))||m[0];y.cls={u:V,U:m,qs:Xp(V,o.class.n,Math.random,o.class,(z=>it=>z(`${it.kind}:${it.key}`))(At(`town:life:class:${V.id}:`))),i:-1,right:0},Gl()}function Gl(){let l=y.cls,m=o.class,v=pt.ov;v.innerHTML="",v.hidden=!1,y.overlay="task";let N=A("div",{class:"panel talk"},A("div",{class:"p-head"},A("h2",{},`\u{1F4D8} \u82F1\u6587\u8AB2\uFF1A${l.u.title}`,A("small",{},l.i>=0&&l.i<l.qs.length?`\u3000\u7B2C ${l.i+1} / ${l.qs.length} \u984C`:"")),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")));if(v.append(N),l.i<0){let z=l.U[(l.U.indexOf(l.u)+1)%l.U.length],it=io();it&&it.units.includes(l.u.id)&&N.append(A("div",{class:"q-tag"},it.text)),N.append(...B(m.intro.replace("{unit}",l.u.title),m.introZh.replace("{unit}",l.u.title),y.zh),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{l.i=0,Gl()}},"\u958B\u59CB\u4E0A\u8AB2"),l.U.length>1?A("button",{class:"btn ghost",onclick:()=>xo(z.id)},"\u63DB\u4E00\u8AB2\uFF1A"+z.title):null)),vt(m.intro.replace("{unit}",l.u.title));return}if(l.i<l.qs.length){let z=l.qs[l.i];Ri(N,z,it=>{let ft=z.cards[it],bt=!!(ft&&ft.ok),Tt=z.cards.find(Gt=>Gt.ok).t;return It("class",`${l.u.id}:${z.kind}:${z.key}`,bt,ft&&ft.t),bt&&l.right++,l.i++,vt(z.full||Tt),{ok:bt,answer:z.full||Tt,coins:bt?Xt.perQ:0,last:l.i>=l.qs.length}},Gl);return}let V=l.right===l.qs.length;V&&J(Xt.allRight),Ee("class"),me(),N.append(...B(m.thanks,m.thanksZh,y.zh),A("p",{class:"big"},`\u7B54\u5C0D ${l.right} / ${l.qs.length} \u984C${V?`\uFF0C\u5168\u5C0D +${Xt.allRight} \u91D1\u5E63`:""}`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>xo(l.u.id)},"\u518D\u4E0A\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u4E0B\u8AB2"))),vt(m.thanks)}let Gn=o.cook;function _o(){let l=new Set(S.cooked||[]);O("\u{1F373} \u6E6F\u59C6\u4E3B\u5EDA\u7684\u5EDA\u623F",...B(Gn.intro,Gn.introZh,y.zh),A("p",{class:"muted small"},`\u505A\u904E ${l.size} / ${Gn.dishes.length} \u9053\u83DC\u3002\u6BCF\u4E00\u6B65\u7B54\u5C0D +${Xt.perQ} \u91D1\u5E63\uFF0C\u6574\u9053\u83DC\u5168\u5C0D\u518D +${Xt.allRight}\u3002`),A("div",{class:"cards items"},Gn.dishes.map(m=>A("button",{class:"card item"+(l.has(m.id)?" ok":""),"data-dish":m.id,onclick:()=>du(m.id)},A("span",{class:"ico"},m.icon),A("span",{class:"en"},m.en))))),y.overlay="task",vt(Gn.intro)}function du(l){let m=Gn.dishes.find(v=>v.id===l);m&&(y.cook={d:m,lines:iu(m,Gn),qs:$p(m,Gn),i:-1,right:0,hide:!1},Hl())}function Hl(){let l=y.cook,m=pt.ov;m.innerHTML="",m.hidden=!1,y.overlay="task";let v=A("div",{class:"panel talk"},A("div",{class:"p-head"},A("h2",{},`${l.d.icon} ${l.d.en}\u30FB${l.d.zh}`,A("small",{},l.i>=0&&l.i<l.qs.length?`\u3000\u7B2C ${l.i+1} / ${l.qs.length} \u6B65`:"")),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")));m.append(v);let N=A("div",{class:"glist recipe"+(l.hide&&l.i<l.qs.length?" listen":"")},l.lines.map((ft,bt)=>A("div",{class:"npc-line"+(bt<l.i?" done":"")},A("button",{class:"say","aria-label":"\u5538\u9019\u4E00\u6B65",onclick:()=>vt(ft.en)},"\u{1F50A}"),A("b",{class:"en"},ft.en),y.zh?A("small",{class:"muted"},"\u3000"+ft.zh):null))),V=A("button",{class:"btn ghost small",onclick:()=>{l.hide=!l.hide,N.classList.toggle("listen",l.hide),V.textContent=l.hide?"\u{1F440} \u770B\u98DF\u8B5C":"\u{1F648} \u84CB\u4F4F\u98DF\u8B5C\uFF08\u6311\u6230\uFF09"}},l.hide?"\u{1F440} \u770B\u98DF\u8B5C":"\u{1F648} \u84CB\u4F4F\u98DF\u8B5C\uFF08\u6311\u6230\uFF09");if(l.i<0){v.append(A("p",{class:"big"},"\u{1F4DC} \u98DF\u8B5C Recipe"),N,A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{l.i=0,Hl()}},"\u958B\u59CB\u505A\u83DC"),A("button",{class:"btn ghost",onclick:_o},"\u63DB\u4E00\u9053\u83DC"))),vt(l.d.en+". "+l.lines.map(ft=>ft.en).join(" "));return}if(l.i<l.qs.length){v.append(N,A("div",{class:"row"},V));let ft=l.qs[l.i];Ri(v,ft,bt=>{let Tt=ft.cards[bt],Gt=!!(Tt&&Tt.ok);return It("cook",ft.key,Gt,Tt&&Tt.t),Gt&&l.right++,l.i++,vt(ft.full),{ok:Gt,answer:ft.cards.find(Ht=>Ht.ok).t,coins:Gt?Xt.perQ:0,last:l.i>=l.qs.length}},Hl);return}let z=l.right===l.qs.length;z&&J(Xt.allRight),S.cooked=[...new Set((S.cooked||[]).concat(l.d.id))],Ee("cook"),me();let it=Gn.done.replace("{dish}",l.d.en);v.append(A("p",{class:"dish-big"},l.d.icon),...B(it,Gn.doneZh.replace("{dishZh}",l.d.zh),y.zh),A("p",{class:"big"},`\u7B54\u5C0D ${l.right} / ${l.qs.length} \u6B65${z?`\uFF0C\u5168\u5C0D +${Xt.allRight} \u91D1\u5E63`:""}`),A("div",{class:"row"},A("button",{class:"btn big",onclick:_o},"\u518D\u505A\u4E00\u9053"),A("button",{class:"btn ghost",onclick:T},"\u4F11\u606F"))),vt(it)}ut.push(l=>l.n.id===Gn.npc?A("button",{class:"card",onclick:_o},"\u{1F373} \u8DDF\u4E3B\u5EDA\u5B78\u505A\u83DC\uFF08\u82F1\u6587\u98DF\u8B5C\uFF09"):null),ut.push(l=>l.n.id===We.npc?A("button",{class:"card",onclick:()=>y.list?_e(!1):yi()},y.list?"\u{1F9FA} \u518D\u770B\u4E00\u6B21\u8CFC\u7269\u6E05\u55AE":"\u{1F9FA} \u5E6B\u55AC\u723A\u723A\u8CB7\u6771\u897F\uFF08\u8CFC\u7269\u6E05\u55AE\uFF09"):null),ut.push(l=>l.n.id==="shopkeeper"&&y.list?A("button",{class:"card",onclick:ze},"\u{1F9FA} \u7167\u55AC\u723A\u723A\u7684\u6E05\u55AE\u62FF\u6771\u897F\u3001\u7D50\u5E33"):null),ut.push(l=>l.n.id===ce.npc?A("button",{class:"card",onclick:In},"\u{1F37D}\uFE0F \u7576\u670D\u52D9\u751F\uFF08\u9001\u9910\u7D66 3 \u4F4D\u5BA2\u4EBA\uFF09"):null),ut.push(l=>l.n.id===o.class.npc?A("button",{class:"card",onclick:()=>xo()},"\u{1F4D8} \u4E0A\u4E00\u5802\u82F1\u6587\u8AB2\uFF08\u8AB2\u672C\uFF09"):null);let hr=em(a,Qn(),cr,lu.get("fest")),we=hr?a.festivals[hr]:null,ur=[];function Wl(l){let m=document.createElement("canvas");m.width=128,m.height=128;let v=m.getContext("2d"),N=(z,it,ft,bt)=>{v.fillStyle=bt,v.beginPath(),v.arc(z,it,ft,0,Math.PI*2),v.fill()};if(v.lineWidth=5,v.strokeStyle="#26302A",v.lineJoin="round",l==="pumpkin"){v.fillStyle="#E07A1F",v.beginPath(),v.ellipse(64,74,50,40,0,0,Math.PI*2),v.fill(),v.stroke(),v.fillStyle="#3E6B3A",v.fillRect(58,22,12,18),v.fillStyle="#26302A";for(let z of[44,84])v.beginPath(),v.moveTo(z-9,72),v.lineTo(z,56),v.lineTo(z+9,72),v.fill();v.beginPath(),v.moveTo(36,86);for(let z=0;z<=8;z++)v.lineTo(36+z*7,z%2?98:88);v.lineTo(92,86),v.fill()}else if(l==="wreath"){v.strokeStyle="#2F6E3A",v.lineWidth=22,v.beginPath(),v.arc(64,64,38,0,Math.PI*2),v.stroke();for(let z=0;z<8;z++)N(64+Math.cos(z*.8)*38,64+Math.sin(z*.8)*38,6,"#C2443A");v.fillStyle="#C2443A",v.beginPath(),v.moveTo(64,30),v.lineTo(40,14),v.lineTo(40,40),v.closePath(),v.moveTo(64,30),v.lineTo(88,14),v.lineTo(88,40),v.closePath(),v.fill()}else if(l==="gift")v.fillStyle="#3F6E9A",v.fillRect(22,44,84,70),v.strokeRect(22,44,84,70),v.fillStyle="#F2C46B",v.fillRect(56,44,16,70),v.fillRect(22,70,84,14),N(52,36,12,"#F2C46B"),N(76,36,12,"#F2C46B");else if(l==="lantern"){v.fillStyle="#C2443A",v.beginPath(),v.ellipse(64,66,40,34,0,0,Math.PI*2),v.fill(),v.stroke(),v.fillStyle="#F2C46B",v.fillRect(44,26,40,10),v.fillRect(44,96,40,10),v.fillRect(60,106,8,18),v.strokeStyle="#F2C46B",v.lineWidth=3;for(let z of[48,64,80])v.beginPath(),v.moveTo(z,36),v.quadraticCurveTo(z+(z-64)*.6,66,z,96),v.stroke()}else if(l==="fu")v.save(),v.translate(64,64),v.rotate(Math.PI/4),v.fillStyle="#C2443A",v.fillRect(-40,-40,80,80),v.strokeRect(-40,-40,80,80),v.restore(),v.fillStyle="#F2C46B",v.font="bold 54px sans-serif",v.textAlign="center",v.textBaseline="middle",v.fillText("\u798F",64,68);else if(l==="rabbit"){v.fillStyle="#F4F1E8";for(let z of[50,74])v.beginPath(),v.ellipse(z,34,9,24,0,0,Math.PI*2),v.fill(),v.stroke();v.beginPath(),v.ellipse(64,80,40,30,0,0,Math.PI*2),v.fill(),v.stroke(),N(82,74,5,"#C2443A"),N(64,112,6,"#F2C46B")}else if(l==="moon")N(64,64,58,"#F6E7A8"),N(44,50,9,"#E9D58A"),N(80,78,12,"#E9D58A"),N(70,40,6,"#E9D58A");else if(l==="star"){v.fillStyle="#F2C46B",v.beginPath();for(let z=0;z<10;z++){let it=z%2?22:54,ft=-Math.PI/2+z*Math.PI/5;v.lineTo(64+Math.cos(ft)*it,64+Math.sin(ft)*it)}v.closePath(),v.fill(),v.stroke()}let V=new yn(m);return V.colorSpace=Ge,V}let Xl=(l,m,v,N,V)=>{let z=new Yn(new Nn({map:l,depthWrite:!1}));return z.scale.set(V,V,1),z.position.set(m,v,N),W.add(z),ur.push(z),z},es=null,yo=null;if(we){let l=we.deco.map(Wl);for(let it of Mn){let ft=it.b.isHome?"n":it.b.door,bt=ft==="n"||ft==="s",[Tt,Gt]=it.f;[-1,1].forEach((Ht,ee)=>Xl(l[ee%l.length],Tt+(bt?Ht*2.2:0),u+1.6,Gt+(bt?0:Ht*2.2),1.1))}if(we.tree){let[it,ft]=we.tree,bt=(Tt,Gt,Ht,ee)=>{let Je=new Ne(new an(Tt,Gt,Tt),new fn({color:ee}));Je.position.set(it,Ht,ft),W.add(Je),ur.push(Je)};bt(.5,1,u+1.5,9201216),bt(3.2,1.1,u+2.5,3108410),bt(2.4,1.1,u+3.5,4094789),bt(1.5,1.1,u+4.5,3108410),[[1.4,2.6,12731450],[-1.2,3.6,15909995],[.6,4.6,4157082],[-1.5,2.4,13201567]].forEach(([Tt,Gt,Ht])=>{let ee=new Ne(new an(.3,.3,.3),new fn({color:Ht}));ee.position.set(it+Tt,u+Gt,ft-1.2),W.add(ee),ur.push(ee)}),Xl(Wl("star"),it,u+5.6,ft,1.1)}we.moon&&(yo=Xl(Wl("moon"),0,0,0,20));let[m,v]=a.stand,N=we.outfit,V=gs(Ki({skin:1,hair:1,hairColor:1,top:N.top,bottom:0,hat:N.hat,glasses:0,acc:N.acc})),z=Kl(we.icon+" "+a.host.en);z.position.y=2.75,z.scale.multiplyScalar(1.4),V.add(z),V.position.set(m,u+1,v),V.rotation.y=-Math.PI/2,W.add(V),es={g:V,p:{x:m,y:u+1,z:v},fest:!0},ur.push(Et(we.banner[0],we.banner[1],m,u+5.1,v,we.color))}function ql(){we&&(y.fest={qs:im(we,a.n,Math.random,At(`town:life:fest:${hr}:`)),i:-1,right:0},$l())}function $l(){let l=y.fest,m=pt.ov;m.innerHTML="",m.hidden=!1,y.overlay="task";let[v,N]=nm(we,Qn()),V=A("div",{class:"panel talk"},A("div",{class:"p-head"},A("h2",{},`${we.icon} ${we.en}\u30FB${we.zh}`,A("small",{},l.i>=0&&l.i<l.qs.length?`\u3000\u7B2C ${l.i+1} / ${l.qs.length} \u984C`:"")),A("button",{class:"x","aria-label":"\u95DC\u9589",onclick:T},"\xD7")));if(m.append(V),l.i<0){V.append(...B(we.hello,we.helloZh,y.zh),A("p",{class:"muted small"},`${we.zh}\u9650\u5B9A\u6D3B\u52D5\uFF08${v.slice(5).replace("-","/")}\uFF5E${N.slice(5).replace("-","/")}\uFF09\uFF1A${l.qs.length} \u984C\u82F1\u6587\uFF0C\u6BCF\u984C\u7B54\u5C0D +${Xt.perQ} \u91D1\u5E63\u3001\u5168\u5C0D\u518D +${Xt.allRight}\uFF08\u7B97\u6BCF\u65E5\u82F1\u6587\uFF09\u3002`),A("div",{class:"row"},A("button",{class:"btn big",onclick:()=>{l.i=0,$l()}},"\u958B\u59CB"),A("button",{class:"btn ghost",onclick:T},"\u7B49\u4E00\u4E0B"))),vt(we.hello);return}if(l.i<l.qs.length){let it=l.qs[l.i];Ri(V,it,ft=>{let bt=it.cards[ft],Tt=!!(bt&&bt.ok);return It("fest",`${hr}:${it.key}`,Tt,bt&&bt.t),Tt&&l.right++,l.i++,{ok:Tt,answer:it.cards.find(Gt=>Gt.ok).t,coins:Tt?Xt.perQ:0,last:l.i>=l.qs.length}},$l);return}let z=l.right===l.qs.length;z&&J(Xt.allRight),Ee("fest"),me(),V.append(A("p",{class:"dish-big"},we.icon),...B(z?we.thanks:we.banner[0],z?we.thanksZh:we.banner[1],y.zh),A("p",{class:"big"},`\u7B54\u5C0D ${l.right} / ${l.qs.length} \u984C${z?`\uFF0C\u5168\u5C0D +${Xt.allRight} \u91D1\u5E63`:""}`),A("div",{class:"row"},A("button",{class:"btn big",onclick:ql},"\u518D\u73A9\u4E00\u6B21"),A("button",{class:"btn ghost",onclick:T},"\u597D"))),vt(z?we.thanks:we.banner[0])}function Yl(){O("\u5DE5\u4F5C",tn(),A("p",{class:"muted"},`\u5230\u5DE5\u4F5C\u5730\u9EDE\u627E\u5C45\u6C11\u8003\u57F7\u7167\uFF0810 \u984C\u82F1\u6587\uFF0C\u7B54\u5C0D ${ao} \u984C\u901A\u904E\uFF09\uFF0C\u901A\u904E\u5C31\u80FD\u7A7F\u5236\u670D\u3001\u4E0A\u73ED\u8CFA\u91D1\u5E63\u3002\u751F\u6D3B\u4EFB\u52D9\uFF08\u627E\u55AC\u723A\u723A\u3001\u6E6F\u59C6\u4E3B\u5EDA\u3001\u6797\u8001\u5E2B\u3001\u8FF7\u8DEF\u7684\u5C0F\u9EA5\u514B\uFF09\u4E0D\u7528\u57F7\u7167\u3002`),y.go?A("div",{class:"row"},A("button",{class:"btn",onclick:vs},"\u770B\u73FE\u5728\u7684\u4EFB\u52D9")):null,A("div",{class:"shop"},Object.keys(P).map(l=>{let m=P[l],v=t.buildings.find(z=>z.id===m.place),N=t.npcs.find(z=>z.id===m.npc),V=D.lic[l];return A("div",{class:"offer"},A("div",{class:"of-t"},A("b",{},`${m.zh} ${m.en}`),A("small",{},V?`\u2713 \u6709\u57F7\u7167\u30FB\u4E0A\u73ED ${D.done[l]||0} \u6B21`:`\u5230${v?v.zh:""}\u627E${N?N.zh:""}\u8003\u8A66`)),V?A("button",{class:"btn small",onclick:()=>{D.wear=D.wear===l?null:l,K(),me(),Yl()}},D.wear===l?"\u812B\u4E0B\u5236\u670D":"\u7A7F\u4E0A\u5236\u670D"):null)}))),y.overlay="panel"}let wm=C.filter(l=>l.reward.kind==="furniture").map(l=>l.reward.id),vo=t.furniture.slice(),pu=()=>{for(let l of wm)w.has(l)&&!vo.includes(l)&&vo.push(l)};pu();function fr(){pt.hotbar.innerHTML="",pt.hotbar.hidden=!y.furn,y.furn&&(vo.forEach((l,m)=>pt.hotbar.append(A("button",{class:"slot"+(m===y.furnSel?" on":""),title:f.name(l),onpointerdown:v=>{v.stopPropagation(),y.furnSel=m,fr()}},A("span",{class:"fname"},f.name(l))))),pt.hotbar.append(A("button",{class:"slot rot",onpointerdown:l=>{l.stopPropagation(),y.furnRot=(y.furnRot+1)%4,mt("\u6905\u5B50\u65B9\u5411\uFF1A"+["\u5317","\u6771","\u5357","\u897F"][y.furnRot])}},"\u8F49\u5411")))}function bo(){let l=Oe(),m=A("div",{class:"shop"},d.homes.map((N,V)=>A("div",{class:"offer"},A("div",{class:"of-t"},A("b",{},`${V+1} \u865F\u623F\u5B50`),A("small",{},p.id===N.id?"\u9019\u662F\u4F60\u7684\u5BB6":"\u7A7A\u623F\u5B50\uFF0C\u514D\u8CBB\u5165\u4F4F")),p.id===N.id?A("button",{class:"btn small",onclick:()=>{Zl(),T()}},"\u56DE\u5BB6"):A("button",{class:"btn small",onclick:()=>mu(N.id)},p.id?"\u642C\u904E\u53BB":"\u4F4F\u9019\u9593")))),v=(N,V)=>A("div",{class:"swatches"},N.map(z=>A("button",{class:"sw",title:f.name(z),style:"background:"+f.get(z).colors.top,onclick:()=>V(z)})));O("\u6211\u7684\u5BB6",m,l?A("div",{},A("div",{class:"row"},A("button",{class:"btn",onclick:()=>{y.furn=!y.furn,fr(),T(),mt(y.furn?"\u5BB6\u5177\u6A21\u5F0F\uFF1A\u9EDE\u5730\u677F\u653E\u3001\u9577\u6309\uFF08\u6216\u5DE6\u9375\uFF09\u62FF\u6389\uFF0C\u53EA\u6709\u5BB6\u88E1\u53EF\u4EE5":"\u5BB6\u5177\u6A21\u5F0F\u95DC\u6389\u4E86")}},y.furn?"\u95DC\u6389\u5BB6\u5177\u6A21\u5F0F":"\u5BB6\u5177\u6A21\u5F0F\uFF08\u653E\u5BB6\u5177\uFF09"),A("button",{class:"btn ghost",onclick:()=>{p.locked=!p.locked,mt(p.locked?"\u9580\u9396\u4E0A\u4E86":"\u9580\u6253\u958B\u9396\u4E86"),bo()}},p.locked?"\u9580\uFF1A\u9396\u8457\uFF08\u9EDE\u4E00\u4E0B\u89E3\u9396\uFF09":"\u9580\uFF1A\u6C92\u9396\uFF08\u9EDE\u4E00\u4E0B\u4E0A\u9396\uFF09")),A("h3",{},"\u7246\u58C1\u984F\u8272"),v(t.wallColors,N=>Jl("wall",N)),A("h3",{},"\u5730\u677F"),v(t.floorColors,N=>Jl("floor",N)),Cm()):A("p",{class:"muted"},"\u5148\u9078\u4E00\u9593\u623F\u5B50\u4F4F\u4E0B\u4F86\uFF08\u514D\u8CBB\uFF09\u3002"))}function mu(l){p.id&&p.id!==l&&(p.restore=(p.restore||[]).filter(m=>m!==l).concat(p.id),p.wall=null,p.floor=null),p.id=l,Me(),Zl(),T(),mt("\u6B61\u8FCE\u56DE\u5BB6\uFF01\u6253\u958B\u300C\u6211\u7684\u5BB6\u300D\u53EF\u4EE5\u653E\u5BB6\u5177\u3001\u63DB\u984F\u8272"),me()}function Zl(){let l=Oe();l&&(y.p={x:l.x+l.w/2,y:u+1,z:l.z-1.5},y.v={x:0,y:0,z:0},y.yaw=Math.PI)}function Jl(l,m){let v=Oe();if(v){if(Math.hypot(y.p.x-(v.x+v.w/2),y.p.z-(v.z+v.d/2))>30){mt("\u5148\u56DE\u5BB6\u518D\u63DB\u984F\u8272");return}if(l==="wall"){let N=["glass","door","door_open"];for(let[V,z,it]of op(v,u,(ft,bt,Tt)=>{let Gt=nt.get(ft,bt,Tt);return Gt&&!N.includes(f.get(Gt).id)}))nt.set(V,z,it,f.num(m));p.wall=m}else for(let N=v.x+1;N<v.x+v.w-1;N++)for(let V=v.z+1;V<v.z+v.d-1;V++){let z=m.startsWith("carpet");nt.set(N,u,V,f.num(z?"planks":m));let it=f.get(nt.get(N,u+1,V));z&&it&&it.n===0?nt.set(N,u+1,V,f.num(m)):!z&&it&&it.id.startsWith("carpet")&&nt.set(N,u+1,V,0)}l==="floor"&&(p.floor=m),mt("\u63DB\u597D\u4E86\uFF01"),me()}}let gu={bike:"\u{1F6B2}",scooter:"\u{1F6F4}",boat:"\u{1F6F6}",car:"\u{1F697}",bus:"\u{1F68C}"};function xu(){let l=be("#b-bike");l&&(l.textContent=Object.keys(fe).some(m=>w.has(m))?"\u4EA4\u901A":"\u8173\u8E0F\u8ECA")}function ns(l){let m=b(),v=Math.floor(y.p.x),N=Math.floor(y.p.z);if(l&&fe[l].big&&kt.has(v+","+N))return mt("\u5728\u5C4B\u5B50\u88E1\u4E0D\u80FD\u958B\u8ECA\uFF0C\u5148\u8D70\u5230\u5916\u9762"),!1;if(U[l]){let V=null;for(let z=0;z<=3&&!V;z++)for(let it=-z;it<=z&&!V;it++)for(let ft=-z;ft<=z&&!V;ft++){let bt={x:y.p.x+it,y:y.p.y,z:y.p.z+ft};Ad(bt,(Tt,Gt,Ht)=>Dt(l,Tt,Gt,Ht),U[l])&&(V=bt)}if(!V)return mt("\u9019\u88E1\u592A\u7A84\u4E86\uFF0C\u8ECA\u5B50\u653E\u4E0D\u4E0B\u3002\u5230\u99AC\u8DEF\u4E0A\u518D\u53EB\u8ECA"),!1;y.p=V}if(l==="boat"){let V=null;for(let z=-2;z<=2&&!V;z++)for(let it=-2;it<=2&&!V;it++)pe(v+z,N+it)&&(V=[v+z,N+it]);if(!V)return mt("\u5C0F\u8239\u8981\u5728\u516C\u5712\u7684\u6C60\u5858\u908A\u624D\u80FD\u5750"),!1;y.p={x:V[0]+.5,y:u+1,z:V[1]+.5}}if(m==="boat"&&l!=="boat"){let V=null;for(let z=1;z<=4&&!V;z++)for(let it=-z;it<=z&&!V;it++)for(let ft=-z;ft<=z&&!V;ft++){let bt=v+it,Tt=N+ft;!pe(bt,Tt)&&!f.flat.solid[nt.get(bt,u+1,Tt)]&&!f.flat.solid[nt.get(bt,u+2,Tt)]&&(V=[bt,Tt])}V&&(y.p={x:V[0]+.5,y:u+1,z:V[1]+.5})}return y.ride=l||null,y.bike=!!l,y.v={x:0,y:0,z:0},mt(l?`${gu[l]||""} \u5750\u4E0A${fe[l].zh.replace(/（.*）/,"")}\u4E86\uFF01`:"\u4E0B\u8ECA\u4E86\uFF0C\u7528\u8D70\u7684"),!0}function _u(){let l=["bike"].concat(Object.keys(fe).filter(m=>w.has(m)));O("\u4EA4\u901A\u5DE5\u5177",A("div",{class:"cards"},A("button",{class:"card",onclick:()=>{ns(null),T()}},"\u{1F6B6} \u8D70\u8DEF"),l.map(m=>A("button",{class:"card"+(b()===m?" ok":""),onclick:()=>{ns(m)&&T()}},`${gu[m]||""} ${fe[m].zh}`))),A("p",{class:"muted small"},"\u6C7D\u8ECA\u3001\u516C\u8ECA\u958B\u4E0D\u9032\u5C4B\u5B50\uFF1B\u5C0F\u8239\u53EA\u80FD\u5728\u516C\u5712\u7684\u6C60\u5858\u3002")),y.overlay="panel"}let rn=null,Ss={dog:"\u5C0F\u72D7",cat:"\u5C0F\u8C93",rabbit:"\u5154\u5B50",dalmatian:"\u6591\u9EDE\u72D7"},jl=()=>Object.keys(Ss).filter(l=>w.has(l));function Kl(l){let m=document.createElement("canvas");m.width=256,m.height=56;let v=m.getContext("2d");v.fillStyle="rgba(239,235,221,.92)",v.fillRect(4,4,248,48),v.fillStyle="#26302A",v.textAlign="center",Wt(v,l,128,40,30,236,"bold ");let N=new yn(m);N.colorSpace=Ge;let V=new Yn(new Nn({map:N,depthWrite:!1}));return V.scale.set(1.3,.28,1),V.position.y=1,V}function is(){rn&&(W.remove(rn.g),rn=null);let l=k.active;if(!l||!w.has(l)){k.active=null;return}let m=Ip(l);m.add(Kl(k.names[l]||Ss[l])),W.add(m);let v=zl(y.p.x+1,y.p.z+1)||[y.p.x+1,y.p.z+1];rn={id:l,g:m,p:{x:v[0],y:y.p.y,z:v[1]},sp:0}}function Am(l,m,v){let N=be("#b-pet"),V=!jl().length;N.hidden!==V&&(N.hidden=V),rn&&(rn.sp=fu(rn,l,.7),rn.g.position.set(rn.p.x,rn.p.y,rn.p.z),rn.yaw!=null&&(rn.g.rotation.y=rn.yaw),Lp(rn.g,rn.sp,m,v))}function Ql(){O("\u6211\u7684\u5BF5\u7269",A("p",{class:"muted"},"\u5BF5\u7269\u6703\u8DDF\u8457\u4F60\u8D70\u3002\u540D\u5B57\u53EA\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\u3002"),A("div",{class:"shop"},jl().map(l=>A("div",{class:"offer"},A("div",{class:"of-t"},A("b",{},Ss[l]),A("input",{class:"typein pet-name",type:"text",maxlength:12,value:k.names[l]||"",placeholder:"\u5E6B\u7260\u53D6\u540D\u5B57",onkeydown:m=>m.stopPropagation(),onchange:m=>{k.names[l]=mp(m.target.value),m.target.value=k.names[l],k.active===l&&is(),me()}})),A("button",{class:"btn small",onclick:()=>{k.active=k.active===l?null:l,is(),me(),Ql()}},k.active===l?"\u8B93\u7260\u5F85\u5728\u5BB6":"\u5E36\u7260\u51FA\u9580"))))),y.overlay="panel"}let tc=()=>A("button",{class:"btn ghost",onclick:ec},"\u2190 \u56DE\u624B\u6A5F");function ec(){let l=(v,N,V,z)=>A("button",{class:"app","data-app":v,onclick:z},A("span",{class:"ico"},N),A("span",{},V)),m=new Intl.DateTimeFormat("zh-TW",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",hour12:!1}).format(new Date);O("\u{1F4F1} \u5C0F\u93AE\u624B\u6A5F",A("div",{class:"phone-bar"},A("b",{},m),A("span",{},`\u{1FA99} ${_.coins}`)),A("div",{class:"apps"},l("ride","\u{1F697}","\u53EB\u8ECA",_u),l("wear","\u{1F455}","\u63DB\u8863\u670D",dr),l("pet","\u{1F436}","\u53EB\u5BF5\u7269",yu),l("today","\u{1F4CA}","\u4ECA\u65E5\u984C\u6578",Tm),l("photo","\u{1F4F7}","\u62CD\u7167",bu),l("story","\u{1F4D6}","\u6545\u4E8B",()=>wt.menu()))),pt.ov.querySelector(".panel").classList.add("phone"),y.overlay="panel"}function yu(){let l=jl();if(!l.length){mt("\u9084\u6C92\u6709\u5BF5\u7269\uFF1A\u5230\u5546\u5E97\u627E\u674E\u8001\u95C6\u8CB7\uFF0C\u6216\u627E\u79D8\u5BC6\u623F\u9593");return}O("\u{1F436} \u53EB\u5BF5\u7269",A("p",{class:"muted"},"\u9EDE\u4E00\u96BB\uFF0C\u7260\u6703\u99AC\u4E0A\u8DD1\u5230\u4F60\u8EAB\u908A\u3002"),A("div",{class:"cards"},l.map(m=>A("button",{class:"card"+(k.active===m?" ok":""),"data-pet":m,onclick:()=>{k.active=m,is(),me(),T(),mt(`${k.names[m]||Ss[m]} \u8DD1\u904E\u4F86\u4E86\uFF01`)}},`${Ss[m]}${k.names[m]?"\u300C"+k.names[m]+"\u300D":""}`))),A("div",{class:"row"},k.active?A("button",{class:"btn ghost",onclick:()=>{k.active=null,is(),me(),yu()}},"\u8B93\u7260\u5F85\u5728\u5BB6"):null,tc())),pt.ov.querySelector(".panel").classList.add("phone"),y.overlay="panel"}function vu(){let l=Qn(),m=Date.parse(l+"T00:00:00+08:00"),v=ve("ke_log",[]).filter(V=>V&&V.m==="town"&&V.t>=m&&V.t<m+864e5),N=V=>v.filter(z=>V.test(z.k||"")).length;return{all:v.length,license:N(/^town:license:/),job:N(/^town:job:/),life:N(/^town:life:/),chat:v.length-N(/^town:(license|job|life):/)}}function Tm(){let l=null;try{l=window.KidsDaily&&window.KidsDaily.today()}catch{}let m=l&&l.rows?l.rows.find(N=>N.key==="e"):null,v=vu();O("\u{1F4CA} \u4ECA\u65E5\u984C\u6578",m?A("p",{},Fd()):A("p",{class:"muted"},"\u6BCF\u65E5\u82F1\u6587\u6E05\u55AE\u8981\u767B\u5165\u5B78\u7FD2\u7AD9\u624D\u6703\u8A18\u9304\u3002"),A("div",{class:"quests"},A("div",{class:"quest"},A("b",{},`\u4ECA\u5929\u5728\u5C0F\u93AE\u7B54\u4E86 ${v.license+v.job+v.life} \u984C`),A("small",{},`\u57F7\u7167\u8003\u8A66 ${v.license}\u30FB\u5DE5\u4F5C ${v.job}\u30FB\u751F\u6D3B\u4EFB\u52D9 ${v.life}\u3002\u7B97\u9032\u9996\u9801\u6E05\u55AE\u7684\u82F1\u6587\u7E3D\u984C\u6578\uFF1B\u540C\u4E00\u984C\u7B54\u5C0D\u904E 2 \u6B21\u5C31\u4E0D\u518D\u7B97`)),A("div",{class:"quest"},A("b",{},`\u8DDF\u5C45\u6C11\u804A\u5929 ${v.chat} \u53E5`),A("small",{},"\u804A\u5929\u7DF4\u7FD2\u4E0D\u7B97\u6BCF\u65E5\u984C\u6578"))),tn(),A("div",{class:"row"},tc())),pt.ov.querySelector(".panel").classList.add("phone"),y.overlay="panel"}function bu(){T(),q.render(W,H);let l=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Taipei",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}).format(new Date).replace(/:/g,"");F.toBlob(m=>{if(!m){mt("\u62CD\u7167\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21");return}y.photo&&URL.revokeObjectURL(y.photo.url),y.photo={url:URL.createObjectURL(m),name:`\u5C0F\u670B\u53CB\u93AE_${Qn()}_${l}.png`,size:m.size},Ue("pickup"),O("\u{1F4F7} \u7167\u7247",A("img",{class:"photo",src:y.photo.url,alt:"\u525B\u525B\u62CD\u7684\u5C0F\u93AE\u7167\u7247"}),A("p",{class:"muted small"},"iPad\uFF1A\u9577\u6309\u7167\u7247 \u2192\u300C\u52A0\u5165\u7167\u7247\u300D\uFF0C\u6216\u6309\u300C\u4E0B\u8F09\u7167\u7247\u300D\u3002\u7167\u7247\u53EA\u5B58\u5728\u9019\u53F0\u88DD\u7F6E\uFF0C\u4E0D\u6703\u4E0A\u50B3\u5230\u4EFB\u4F55\u5730\u65B9\u3002"),A("div",{class:"row"},A("a",{class:"btn",href:y.photo.url,download:y.photo.name},"\u2B07\uFE0F \u4E0B\u8F09\u7167\u7247"),A("button",{class:"btn ghost",onclick:bu},"\u518D\u62CD\u4E00\u5F35"),tc())),pt.ov.querySelector(".panel").classList.add("phone"),y.overlay="panel"},"image/png")}let nc=s.cats[0][0];function Mo(){let l=s.items.filter(m=>m.cat===nc);O("\u674E\u8001\u95C6\u7684\u5546\u5E97",A("div",{class:"row tabs"},s.cats.map(([m,v])=>A("button",{class:"btn small"+(m===nc?"":" ghost"),onclick:()=>{nc=m,Mo()}},v))),A("p",{class:"muted small"},`\u4F60\u6709 ${_.coins} \u91D1\u5E63\uFF08\u8DDF\u65B9\u584A\u4E16\u754C\u540C\u4E00\u500B\u9322\u5305\uFF09\u3002`),A("div",{class:"shop"},l.map(m=>{let v=w.has(m.id);return A("div",{class:"offer"},A("div",{class:"of-t"},A("b",{},`${m.zh}`),A("small",{},v?"\u2713 \u5DF2\u7D93\u6709\u4E86":`${m.price} \u91D1\u5E63`)),v?null:A("button",{class:"btn small",onclick:()=>Mu(m.id)},"\u8CB7"))}))),y.overlay="shop"}async function Mu(l){let m=R[l];if(!m||y.buying)return!1;y.buying=!0;try{await me();let v=Sl(await ho.get("hw_coins")),N=Np(v),V=pp(m,w,{coins:N.balance(),hasHome:!!p.id});return V.ok?(await N.spend(m.price,"town:"+m.id)).ok?(w.add(m.id),await ho.putMany({hw_coins:Bh(v)}),_.coins=v.coins,dt(),m.cat==="pet"&&!k.active&&(k.active=m.id,is()),m.id==="floor2"&&(p.floors=2,Me()),m.theme&&(p.theme=m.theme),await me(),xu(),Ue("coin"),mt({ride:"\u8CB7\u5230\u4E86\uFF01\u6309\u300C\u4EA4\u901A\u300D\u5750\u4E0A\u53BB",pet:"\u8CB7\u5230\u4E86\uFF01\u7260\u6703\u8DDF\u8457\u4F60\uFF0C\u5230\u300C\u5BF5\u7269\u300D\u5E6B\u7260\u53D6\u540D\u5B57",wear:"\u8CB7\u5230\u4E86\uFF01\u5230\u300C\u5916\u89C0\u300D\u7A7F\u4E0A",house:"\u8CB7\u5230\u4E86\uFF01\u56DE\u5BB6\u770B\u770B\uFF08\u5728\u300C\u6211\u7684\u5BB6\u300D\u53EF\u4EE5\u63DB\u6A23\u5F0F\uFF09"}[m.cat]),y.overlay==="shop"&&Mo(),!0):(mt("\u8CB7\u4E0D\u4E86\uFF0C\u518D\u8A66\u4E00\u6B21"),!1):(mt(V.reason==="coins"?`\u91D1\u5E63\u4E0D\u5920\uFF0C\u9084\u5DEE ${V.short} \u679A\u3002\u53BB\u4E0A\u73ED\u6216\u7B54\u984C\u8CFA\u91D1\u5E63\u5427\uFF01`:V.reason==="home"?"\u5148\u5230\u300C\u6211\u7684\u5BB6\u300D\u9078\u4E00\u9593\u623F\u5B50":"\u5DF2\u7D93\u6709\u4E86"),!1)}finally{y.buying=!1}}ut.push(l=>l.n.id==="shopkeeper"?A("button",{class:"card",onclick:Mo},"\u{1F6D2} \u8CB7\u6771\u897F\uFF08\u4EA4\u901A\u5DE5\u5177\u30FB\u5BF5\u7269\u30FB\u8863\u670D\u30FB\u623F\u5B50\uFF09"):null);let ic=()=>[p.id,p.floors||1,p.theme||"none"].join(":"),Su=l=>[[l.x,l.z],[l.x+l.w-1,l.z],[l.x,l.z+l.d-1],[l.x+l.w-1,l.z+l.d-1]].every(([m,v])=>nt.ready(m,v));function Em(){for(let l of(p.restore||[]).slice()){let m=d.homes.find(V=>V.id===l);if(!m||l===p.id){p.restore=p.restore.filter(V=>V!==l);continue}if(!Su(m))continue;let v=new Map,N=(V,z,it)=>{let ft=Math.floor(V/16),bt=Math.floor(it/16),Tt=ft+","+bt;return v.has(Tt)||v.set(Tt,d.genChunk(ft,bt)),v.get(Tt)[Fn(V-ft*16,z,it-bt*16)]};for(let V=m.x;V<m.x+m.w;V++)for(let z=m.z;z<m.z+m.d;z++)for(let it=u;it<=u+Jh;it++){let ft=N(V,it,z);nt.get(V,it,z)!==ft&&nt.set(V,it,z,ft)}p.restore=p.restore.filter(V=>V!==l),me()}}function sc(){Em();let l=Re();if(!l||p.built===ic()||!Su(l))return;let m=0;for(let[v,N,V,z]of ap(l,u,{floors:p.floors,theme:p.theme,wall:p.wall})){let it=z==="air"?0:f.num(z);nt.get(v,N,V)!==it&&(nt.set(v,N,V,it),m++)}p.built=ic(),m&&me()}let wu={none:"\u539F\u672C\u7684\u6A23\u5B50",tree:"\u6A39\u5C4B",lighthouse:"\u71C8\u5854",castle:"\u57CE\u5821"},Cm=()=>{let l=["none"].concat(s.items.filter(m=>m.theme&&w.has(m.id)).map(m=>m.theme));return l.length<2&&p.floors!==2?A("p",{class:"muted small"},"\u5546\u5E97\uFF08\u627E\u674E\u8001\u95C6\uFF09\u53EF\u4EE5\u8CB7\u4E8C\u6A13\u548C\u6A39\u5C4B\uFF0F\u71C8\u5854\uFF0F\u57CE\u5821\u6A23\u5F0F\u3002"):A("div",{},A("h3",{},"\u623F\u5B50\u6A23\u5F0F"+(p.floors===2?"\uFF08\u6709\u4E8C\u6A13\uFF0C\u5C4B\u88E1\u89D2\u843D\u6709\u68AF\u5B50\uFF09":"")),A("div",{class:"swatches"},l.map(m=>A("button",{class:"sw"+((p.theme||"none")===m?" on":""),onclick:()=>{p.theme=m,sc(),me(),bo(),mt("\u63DB\u6210"+wu[m])}},wu[m]))))};function dr(){let l=(v,N,V)=>A("div",{class:"av-row"},A("b",{},v),A("div",{class:"swatches"},Bn[N].map((z,it)=>fp(I,w,N,z)?null:A("button",{class:"sw"+(g[N]===it?" on":""),style:typeof z=="string"&&z[0]==="#"?"background:"+z:"",onclick:()=>{g[N]=it,K(),dr(),me()}},V?V(z):"")))),m={short:"\u77ED\u9AEE",long:"\u9577\u9AEE",bun:"\u5305\u982D",spiky:"\u523A\u523A",none:"\u5149\u982D",cap:"\u68D2\u7403\u5E3D",beanie:"\u6BDB\u5E3D",bow:"\u8774\u8776\u7D50",true:"\u6234",false:"\u4E0D\u6234",flower:"\u82B1\u5708",tophat:"\u7D33\u58EB\u5E3D",crown:"\u7687\u51A0",stripe:"\u689D\u7D0B",star:"\u661F\u661F",scarf:"\u570D\u5DFE",goldbadge:"\u91D1\u5FBD\u7AE0",backpack:"\u80CC\u5305",cape:"\u62AB\u98A8",koala:"\u7121\u5C3E\u718A"};O("\u6211\u7684\u6A23\u5B50",l("\u819A\u8272","skin"),l("\u9AEE\u578B","hair",v=>m[v]),l("\u982D\u9AEE\u984F\u8272","hairColor"),l("\u4E0A\u8863","top",v=>v[0]==="#"?"":m[v]),l("\u8932\u5B50","bottom"),l("\u5E3D\u5B50","hat",v=>v==="none"?"\u4E0D\u6234":m[v]),l("\u773C\u93E1","glasses",v=>m[v]),l("\u914D\u4EF6","acc",v=>v==="none"?"\u4E0D\u6234":m[v]),A("p",{class:"muted small"},"\u5E3D\u5B50\u3001\u8863\u670D\u3001\u914D\u4EF6\u53EF\u4EE5\u5728\u5546\u5E97\uFF08\u627E\u674E\u8001\u95C6\uFF09\u8CB7\u66F4\u591A\u3002"),A("p",{class:"muted"},"\u63DB\u597D\u5C31\u81EA\u52D5\u5B58\u8D77\u4F86\u3002"),A("div",{class:"row"},A("button",{class:"btn",onclick:T},"\u5B8C\u6210")))}function Rm(){O("\u8A2D\u5B9A",A("label",{class:"set"},"\u97F3\u6A02",A("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().music:.35,oninput:l=>Zh({music:+l.target.value,muted:!1})})),A("label",{class:"set"},"\u97F3\u6548",A("input",{type:"range",min:0,max:1,step:.05,value:window.HIAudio?HIAudio.get().sfx:.7,oninput:l=>Zh({sfx:+l.target.value,muted:!1})})),A("p",{},"\u91D1\u5E63\u8DDF\u300C\u65B9\u584A\u4E16\u754C\u300D\u662F\u540C\u4E00\u500B\u9322\u5305\u3002"),A("p",{},`\u79D8\u5BC6\u623F\u9593\uFF1A\u627E\u5230 ${Bt()} / ${C.length} \u9593\uFF08\u7DDA\u7D22\u5728\u516C\u5712\u65C1\u908A\u7684\u516C\u544A\u6B04\uFF09`),A("p",{},A("a",{class:"home-link",href:"../../#s/game",onclick:()=>me()},"\u2190 \u56DE\u5C0F\u670B\u53CB\u5B78\u7FD2\u7AD9")),A("p",{class:"muted small"},"\u7248\u672C "+xm))}let ii=(l,m)=>{let v=be(l);v&&(v.onclick=N=>{N.stopPropagation(),Pl(),m()})};ii("#b-av",dr),ii("#b-home",bo),ii("#b-set",Rm),ii("#b-job",Yl),ii("#b-pet",Ql),ii("#b-phone",ec),be("#task").onclick=l=>{l.stopPropagation(),!y.overlay&&(y.go?vs():y.police?Bl():y.bus?tt():y.lost?uu():y.list&&_e(!1))},ii("#b-bike",()=>{if(!Object.keys(fe).some(l=>w.has(l))){ns(y.bike?null:"bike");return}_u()}),ii("#b-view",()=>{y.view=y.view==="tp"?"fp":"tp"}),ii("#b-zh",()=>{y.zh=!y.zh,fb("kt_zh",y.zh?"on":"off"),be("#b-zh").textContent=y.zh?"\u4E2D\u6587\uFF1A\u958B":"\u4E2D\u6587\uFF1A\u95DC"}),be("#b-zh").textContent=y.zh?"\u4E2D\u6587\uFF1A\u958B":"\u4E2D\u6587\uFF1A\u95DC",ii("#b-snd",()=>{Qd(),be("#b-snd").textContent=or()?"\u{1F507}":"\u{1F50A}"});let Ii=new et,Au=()=>{let l=Math.cos(y.pitch);return{x:-Math.sin(y.yaw)*l,y:Math.sin(y.pitch),z:-Math.cos(y.yaw)*l}},rc=()=>({x:y.p.x,y:y.p.y+1.62+Z(),z:y.p.z}),Pm=l=>f.flat.boxes[l]||(f.flat.shape[l]===4?[[0,0,0,1,.1,1]]:null);function Im(l,m,v){return l==="screen"?(Ii.set(m/innerWidth*2-1,-(v/innerHeight)*2+1,.5).unproject(H).sub(H.position).normalize(),{o:{x:H.position.x,y:H.position.y,z:H.position.z},d:{x:Ii.x,y:Ii.y,z:Ii.z}}):y.view==="tp"?(H.getWorldDirection(Ii),{o:{x:H.position.x,y:H.position.y,z:H.position.z},d:{x:Ii.x,y:Ii.y,z:Ii.z}}):{o:rc(),d:Au()}}function oc(l,m,v){let{o:N,d:V}=Im(l,m,v),z=y.view==="tp"?9:5,it=kh(N,V,z,(Ht,ee,Je)=>nt.get(Ht,ee,Je),Ht=>Ht&&!f.flat.liquid[Ht],Pm),ft=null,bt=it?it.dist+.3:z;for(let Ht of ht){let ee=Zi(N,V,Ht.p,.8,1.9);ee!=null&&ee<bt&&(bt=ee,ft=Ht)}if(!Se.hide){let Ht=Zi(N,V,Se.p,.7,1.4);Ht!=null&&Ht<bt&&(bt=Ht,ft=Se)}for(let Ht of zn){let ee=Zi(N,V,Ht.p,.8,1.9);ee!=null&&ee<bt&&(bt=ee,ft=Ht)}if(es){let Ht=Zi(N,V,es.p,.8,1.9);Ht!=null&&Ht<bt&&(bt=Ht,ft=es)}let Tt=null;for(let Ht of ye){let ee=Zi(N,V,Ht.p,.7,.7);ee!=null&&ee<bt&&(bt=ee,Tt=Ht,ft=null)}let Gt=wt.hit(N,V,bt);return Gt&&(ft=null,Tt=null),it&&(it.at={x:N.x+V.x*it.dist,y:N.y+V.y*it.dist,z:N.z+V.z*it.dist}),{npc:ft,blk:Tt||Gt?null:it,note:Tt,tale:Gt}}function pr(l,m,v,N){if(y.overlay)return;let{npc:V,blk:z,note:it,tale:ft}=oc(l,m,v);if(ft){N||ft.tap();return}if(it&&!N){Qt(it);return}if(V&&!N){V===Se?wt.kidMenu()||hu():V.suspect?go(V.i):V.fest?ql():Ct(V);return}if(!z)return;let bt=f.get(z.n);if(!y.furn&&bt&&bt.interact==="door"){Dm(z);return}if(!y.furn&&bt&&bt.interact==="riddle"){se(z);return}if(!y.furn&&bt&&bt.interact==="treasure"){Ft(z);return}if(y.furn){if(N){y.furnPrev=null,Tu(z.x,z.y,z.z)?(nt.set(z.x,z.y,z.z,0),Ue("break","wood")):mt("\u53EA\u6709\u81EA\u5DF1\u5BB6\u88E1\u9762\u53EF\u4EE5\u62FF\u6389\u6771\u897F");return}let Tt=ac(z);if(!Tt.ok){Tt.why&&mt(Tt.why);return}if(l==="screen"&&!(y.furnPrev&&y.furnPrev.x===Tt.x&&y.furnPrev.y===Tt.y&&y.furnPrev.z===Tt.z)){y.furnPrev=Tt,mt("\u770B\u534A\u900F\u660E\u7684\u9810\u89BD\uFF1A\u518D\u9EDE\u4E00\u6B21\u5C31\u653E\u4E0B\uFF0C\u300C\u8F49\u5411\u300D\u53EF\u4EE5\u8F49\u65B9\u5411");return}y.furnPrev=null,nt.set(Tt.x,Tt.y,Tt.z,f.num(Eu())),Ue("place","wood");return}N&&mt("\u9019\u88E1\u662F\u5C0F\u93AE\u7684\u516C\u5171\u7A7A\u9593\uFF0C\u4E0D\u80FD\u6316\u4E5F\u4E0D\u80FD\u84CB\u5594")}let Tu=(l,m,v)=>{let N=Oe(),V=p.floors===2?oo(Re(),u,2).slab:-1;return m!==V&&rp(N,l,m,v,u)},Eu=()=>{let l=vo[y.furnSel];return f.get(l).place==="stairs"?l+["","_e","_s","_w"][y.furnRot]:l};function ac(l){let m=l.x+l.face[0],v=l.y+l.face[1],N=l.z+l.face[2];return Tu(m,v,N)?nt.get(m,v,N)?{ok:!1}:Math.abs(m+.5-y.p.x)<.8&&Math.abs(N+.5-y.p.z)<.8&&v>=Math.floor(y.p.y)&&v<=Math.floor(y.p.y)+1?{ok:!1}:{ok:!0,x:m,y:v,z:N}:{ok:!1,why:Oe()?"\u5BB6\u5177\u53EA\u80FD\u653E\u5728\u81EA\u5DF1\u5BB6\u88E1\u9762":"\u5148\u5230\u300C\u6211\u7684\u5BB6\u300D\u9078\u4E00\u9593\u623F\u5B50"}}let Cu=new fn({color:15723485,transparent:!0,opacity:.45,depthWrite:!1}),ws=new on,Ru=[0,1].map(()=>{let l=new Ne(new an(1,1,1),Cu);return ws.add(l),l});ws.visible=!1,W.add(ws);function Lm(l){let m=null;if(y.furn&&y.started&&!y.overlay)if(y.touch)m=y.furnPrev&&ac({x:y.furnPrev.x,y:y.furnPrev.y,z:y.furnPrev.z,face:[0,0,0]});else{let{blk:z}=oc("center");m=z&&ac(z)}if(!m||!m.ok){ws.visible=!1;return}let v=f.num(Eu()),N=f.flat.shape[v],V=f.flat.boxes[v]||(N===4?[[0,0,0,1,.1,1]]:N>=1&&N<=3?[[.2,0,.2,.8,.7,.8]]:[[0,0,0,1,1,1]]);Ru.forEach((z,it)=>{let ft=V[it];z.visible=!!ft,ft&&(z.scale.set((ft[3]-ft[0])*.98,(ft[4]-ft[1])*.98,(ft[5]-ft[2])*.98),z.position.set(m.x+(ft[0]+ft[3])/2,m.y+(ft[1]+ft[4])/2,m.z+(ft[2]+ft[5])/2))}),Cu.color.setScalar(.5+.5*l),ws.visible=!0}function Dm(l){let m=Oe(),v=m&&l.x>=m.x&&l.x<m.x+m.w&&l.z>=m.z&&l.z<m.z+m.d;if(d.homes.find(ft=>l.x>=ft.x&&l.x<ft.x+ft.w&&l.z>=ft.z&&l.z<ft.z+ft.d)&&!v){mt("\u9019\u4E0D\u662F\u4F60\u7684\u5BB6\uFF0C\u6572\u6572\u9580\u5C31\u597D");return}if(v&&p.locked){mt("\u9580\u9396\u8457\uFF0C\u5230\u300C\u6211\u7684\u5BB6\u300D\u89E3\u9396");return}let V=f.get(l.n),z=f.get(V.openAs||V.closeAs);if(!z)return;let it=l.y;for(;f.get(nt.get(l.x,it-1,l.z)).interact==="door";)it--;for(let ft=it;f.get(nt.get(l.x,ft,l.z)).interact==="door";ft++)nt.set(l.x,ft,l.z,z.n);Ue("door")}let Pu=()=>{cr||!F.requestPointerLock||F.requestPointerLock()};addEventListener("keydown",l=>{if(l.target&&l.target.tagName==="INPUT")return;let m=l.key.toLowerCase();if(m==="escape"&&y.overlay){T();return}y.overlay||(y.keys[m]=!0,l.code==="Space"&&(y.keys[" "]=!0,l.preventDefault()),m==="b"&&be("#b-bike").click(),m==="v"&&be("#b-view").click(),m==="p"&&be("#b-phone").click(),m==="e"&&wt.tapHere(),m==="r"&&(y.furnRot=(y.furnRot+1)%4),m>="1"&&m<="9"&&y.furn&&(y.furnSel=+m-1,fr()))}),addEventListener("keyup",l=>{y.keys[l.key.toLowerCase()]=!1,l.code==="Space"&&(y.keys[" "]=!1)}),addEventListener("blur",()=>{y.keys={}}),F.addEventListener("mousedown",l=>{y.touch||y.overlay||document.pointerLockElement!==F&&(Pu(),!cr)||(l.button===0&&pr("center",0,0,y.furn),l.button===2&&pr("center",0,0,!1))}),F.addEventListener("contextmenu",l=>l.preventDefault()),addEventListener("mousemove",l=>{document.pointerLockElement===F&&(y.yaw-=l.movementX*.0024,y.pitch=Math.max(-1.4,Math.min(1.4,y.pitch-l.movementY*.0024)))});let mr=new Map;F.addEventListener("pointerdown",l=>{if(l.pointerType!=="touch"||y.overlay)return;if(y.touch=!0,l.preventDefault(),Pl(),l.clientX<innerWidth*.4&&l.clientY>innerHeight*.35&&!y.joy.active){y.joy={x:0,y:0,active:!0,ox:l.clientX,oy:l.clientY},pt.joy.style.transform=`translate(${l.clientX-60}px, ${l.clientY-60}px)`,pt.joy.hidden=!1,mr.set(l.pointerId,{kind:"joy"});return}let m={kind:"look",x:l.clientX,y:l.clientY,sx:l.clientX,sy:l.clientY,t0:performance.now(),drag:!1};m.timer=setTimeout(()=>{m.drag||(m.long=!0,pr("screen",m.x,m.y,!0))},450),mr.set(l.pointerId,m)},{passive:!1}),addEventListener("pointermove",l=>{let m=mr.get(l.pointerId);if(!m)return;if(m.kind==="joy"){let V=l.clientX-y.joy.ox,z=l.clientY-y.joy.oy,it=Math.hypot(V,z);it>55&&(V*=55/it,z*=55/it),y.joy.x=V/55,y.joy.y=z/55,pt.knob.style.transform=`translate(${V}px,${z}px)`;return}let v=l.clientX-m.x,N=l.clientY-m.y;m.x=l.clientX,m.y=l.clientY,!m.drag&&Math.hypot(m.x-m.sx,m.y-m.sy)>12&&(m.drag=!0,clearTimeout(m.timer)),m.drag&&(y.yaw-=v*.0055,y.pitch=Math.max(-1.4,Math.min(1.4,y.pitch-N*.0055)))});let Iu=l=>{let m=mr.get(l.pointerId);if(m){if(mr.delete(l.pointerId),m.kind==="joy"){y.joy={x:0,y:0,active:!1},pt.joy.hidden=!0;return}clearTimeout(m.timer),!m.drag&&!m.long&&performance.now()-m.t0<450&&pr("screen",m.x,m.y,!1)}};addEventListener("pointerup",Iu),addEventListener("pointercancel",Iu),F.addEventListener("touchend",l=>l.preventDefault(),{passive:!1});let lc=be("#b-jump");lc.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),y.jumpHeld=!0}),lc.addEventListener("pointerup",()=>{y.jumpHeld=!1}),lc.addEventListener("pointerleave",()=>{y.jumpHeld=!1}),document.addEventListener("touchmove",l=>{l.target.closest(".panel")||l.preventDefault()},{passive:!1}),["gesturestart","dblclick"].forEach(l=>document.addEventListener(l,m=>m.preventDefault(),{passive:!1})),document.body.classList.toggle("is-touch",y.touch),be("#ui").classList.toggle("touch",y.touch);async function me(){let l={kt_player:{x:y.p.x,y:y.p.y,z:y.p.z,yaw:y.yaw,view:y.view},kt_home:p,kt_avatar:g,kt_jobs:D,kt_owned:[...w],kt_pets:k,kt_life:S,kt_story:wt.st};for(let m of y.dirty){let v=M.get(m);v&&(l["kt_chunk:"+m]=qh(v))}y.dirty.clear();try{if(await xi.putMany(l),y.pending){let m=y.pending;y.pending=0;let v=Sl(await ho.get("hw_coins"));nr(v,m),await ho.putMany({hw_coins:Bh(v)}),_.coins=v.coins,dt()}}catch(m){console.warn("save failed",m),!y.quotaWarned&&m&&m.name==="QuotaExceededError"&&(y.quotaWarned=!0,mt("\u5B58\u6A94\u7A7A\u9593\u4E0D\u5920\u4E86\uFF0C\u8ACB\u5927\u4EBA\u6E05\u4E00\u4E0B\u700F\u89BD\u5668\u7A7A\u9593"))}}setInterval(()=>{y.started&&me()},8e3),document.addEventListener("visibilitychange",()=>{document.hidden&&y.started&&me()}),addEventListener("pagehide",()=>{y.started&&me()}),wt=gm({G:y,GY:u,scene:W,ui:pt,npcs:ht,kid:Se,kidHome:Se.spot,PLACES:Mn,mapWalk:oe,openPanel:O,closeOverlay:T,speak:vt,earn:J,toast:mt,picker:le,lifeAnswer:It,save:me,owned:w,renderGo:$e,TEST:cr,wear:l=>{g[l.slot]=Bn[l.slot].indexOf(l.value),K(),me()}},c,x.story),be("#go").onclick=()=>{be("#start").hidden=!0,y.started=!0,yt||Ot(),Pl(),y.touch||Pu(),x.av||setTimeout(dr,300),we&&setTimeout(()=>mt(`${we.icon} ${we.zh}\u6D3B\u52D5\u958B\u59CB\u4E86\uFF01\u5F9E\u51FA\u751F\u9EDE\u5F80\u5357\u8D70\uFF0C\u8DEF\u908A\u6709\u6D3B\u52D5\u5C0F\u5E6B\u624B`),1200),setTimeout(()=>{wt.fresh()&&mt("\u{1F4D6} \u65B0\u6545\u4E8B\uFF1A\u6253\u958B\u300C\u624B\u6A5F\u300D\u2192\u300C\u6545\u4E8B\u300D\uFF0C\u7576\u5C0F\u5075\u63A2\uFF01")},2600)},dt(),fr(),$e(),xu(),is(),xe();let Nm=new jt("#EFEBDD"),Um=new jt("#22302F"),km=new jt("#E6B48C"),Lu=performance.now(),So=0,cc=0;function Fm(l){let m=y.keys,v=(m.d?1:0)-(m.a?1:0),N=(m.w?1:0)-(m.s?1:0);y.joy.active&&(v=y.joy.x,N=-y.joy.y);let V=Math.min(1,Math.hypot(v,N));if(V>0){let Fu=Math.hypot(v,N);v=v/Fu*V,N=N/Fu*V}let z=-Math.sin(y.yaw),it=-Math.cos(y.yaw),ft=Math.cos(y.yaw),bt=-Math.sin(y.yaw),Tt=m.shift||y.joy.active&&V>.92,Gt=y.bike?fe[b()]:null,Ht=Gt?Tt?Gt.run:Gt.speed:Tt?6.2:4.3,ee=(z*N+ft*v)*Ht,Je=(it*N+bt*v)*Ht,ss=1-Math.exp(-(y.onGround?12:5)*l);y.v.x+=(ee-y.v.x)*ss,y.v.z+=(Je-y.v.z)*ss;let rs=Math.floor(y.p.x),gr=Math.floor(y.p.z),Uu=!y.bike&&(f.flat.climb[nt.get(rs,Math.floor(y.p.y),gr)]||f.flat.climb[nt.get(rs,Math.floor(y.p.y)+1,gr)]);Uu?y.v.y=m[" "]||y.jumpHeld||N>.1?3.2:Math.max(y.v.y-28*l,-1.5):(y.v.y-=28*l,y.v.y<-40&&(y.v.y=-40)),(m[" "]||y.jumpHeld)&&y.onGround&&!Uu&&b()!=="boat"&&(y.v.y=8.6,y.onGround=!1);let Om=Td(y.p,y.v,l,xt,{canStep:!0,grounded:y.onGround,w:U[b()]});y.onGround=Om.onGround;let wo=t.bound+1;y.p.x=Math.max(-wo,Math.min(wo,y.p.x)),y.p.z=Math.max(-wo,Math.min(wo,y.p.z)),y.p.y<0&&(y.p={x:gt.x,y:gt.y,z:gt.z},y.v={x:0,y:0,z:0});let ku=Math.hypot(y.v.x,y.v.z);y.onGround&&ku>1&&(y.stepT=(y.stepT||0)+l*ku,y.stepT>(y.bike?4:1.8)&&b()!=="boat"&&(y.stepT=0,Ue("step","stone")))}function Du(l){requestAnimationFrame(Du);let m=(l-Lu)/1e3;Lu=l;let v=Math.min(.05,m);y.frames.push(m*1e3),y.frames.length>4e3&&y.frames.shift(),nt.update(y.p.x,y.p.z);let N=nt.ready(y.p.x,y.p.z);y.started&&!y.overlay&&N&&(Fm(v),(y.go||y.lost||y.bus)&&(y.goT=(y.goT||0)+v)>.25&&(y.goT=0,bs(),vm(),Pt())),y.time=(y.time+v/hb)%1,wt.tick(v,l/1e3,y.light||1);let V=Math.sin(y.time*Math.PI*2),z=Math.min(1,Math.max(0,(V+.12)/.42)),it=y.light=.35+.65*z;G.copy(Um).lerp(Nm,z).lerp(km,Math.max(0,1-Math.abs(V)/.3)*.4*(z>.05?1:.4)),j.uniforms.uDay.value=z;let ft=G.getHexString();j.uniforms.uFog.value.set(parseInt(ft.slice(0,2),16)/255,parseInt(ft.slice(2,4),16)/255,parseInt(ft.slice(4,6),16)/255);let bt=z>.3?"calm":"night";bt!==y.scene&&(y.scene=bt,tp(bt));for(let Ht of ht)wt.npcStep(Ht,v)||(!Ht.busy&&!y.overlay?Il(Ht,v):Ht.v={x:0,y:0,z:0}),Jd(Ht.g,Ht,l/1e3);Zd(it),X.position.set(y.p.x,y.p.y+Z(),y.p.z),X.rotation.y=y.yaw,xs(X,y.bike?0:Math.hypot(y.v.x,y.v.z),l/1e3,it),X.visible=y.view==="tp";for(let Ht in he){let ee=he[Ht],Je=Ht===b();ee.visible=Je,Je&&(ee.position.set(y.p.x,y.p.y,y.p.z),ee.rotation.y=y.yaw,Dp(ee,it))}Am(v,l/1e3,it),Mm(v,l/1e3,it),Lm(it);for(let Ht of zn)xs(Ht.g,0,l/1e3,it);es&&xs(es.g,0,l/1e3,it),yo&&yo.position.set(y.p.x+38,y.p.y+34,y.p.z-42),(y.houseT=(y.houseT||0)+v)>1&&(y.houseT=0,sc());let Tt=rc(),Gt=Au();if(y.view==="tp"){let Ht=kh(Tt,{x:-Gt.x,y:-Gt.y,z:-Gt.z},4.5,(Je,ss,rs)=>nt.get(Je,ss,rs),Je=>f.flat.opaque[Je]===1),ee=Ht?Math.max(.4,Ht.dist-.25):4.5;H.position.set(Tt.x-Gt.x*ee,Tt.y-Gt.y*ee+.3,Tt.z-Gt.z*ee),ee<1&&(X.visible=!1)}else H.position.set(Tt.x,Tt.y,Tt.z);H.rotation.set(y.pitch,y.yaw,0),q.render(W,H),So+=m,cc++,So>.5&&(pt.dbg&&(pt.dbg.textContent=`${Math.round(cc/So)} fps \xB7 \u5340\u584A ${nt.stats.loaded} \xB7 ${y.p.x.toFixed(1)}, ${y.p.y.toFixed(1)}, ${y.p.z.toFixed(1)}`),So=0,cc=0),pt.loading.hidden=N||!y.started}let Nu=()=>{q.setSize(innerWidth,innerHeight,!1),H.aspect=innerWidth/innerHeight,H.updateProjectionMatrix()};addEventListener("resize",Nu),Nu(),window.KT={sprint:io,build:xm,TEST:cr,G:y,reg:f,world:nt,wallet:_,npcs:ht,terr:d,homeState:p,DLG:e,spawn:gt,start(){be("#go").click()},ready:()=>nt.ready(y.p.x,y.p.z),state:()=>({pos:{...y.p},coins:_.coins,loaded:nt.stats.loaded,overlay:y.overlay}),talk:(l,m)=>mn(ht.find(v=>v.n.id===l),m),menu:l=>Ct(ht.find(m=>m.n.id===l)),JOBS:P,jobs:D,places:Mn,me:()=>X,openShop:Mo,buy:Mu,owned:w,notes:ye,readNote:Qt,secrets:C,chatReady:()=>!!yt,setRide:ns,rideId:b,pets:k,pet:()=>rn,openPets:Ql,houseTick:sc,houseSig:ic,myHome:Oe,exam:Pi,work:_i,ex:()=>y.exam,task:()=>y.task,go:()=>y.go,openJobs:Yl,pick:l=>{let m=pt.ov.querySelectorAll(".cards .card")[l];m&&m.click()},dlg:()=>y.dlg,claim:mu,goHome:Zl,paint:Jl,close:T,save:me,avatar:()=>g,setAvatar(l){g=Ki(l),K()},openAvatar:dr,openHome:bo,lookAt(l,m,v){let N=rc(),V=l-N.x,z=m-N.y,it=v-N.z;y.yaw=Math.atan2(-V,-it),y.pitch=Math.atan2(z,Math.hypot(V,it))},use(l){pr("center",0,0,!!l)},ghost:()=>({visible:ws.visible,boxes:Ru.filter(l=>l.visible).map(l=>[...l.position.toArray().map(m=>+m.toFixed(2)),...l.scale.toArray().map(m=>+m.toFixed(2))])}),furnPrev:()=>y.furnPrev,noteTex:()=>[Zt,ae],phone:ec,photo:()=>y.photo,rideW:l=>U[l],townToday:vu,LIFE:o,life:S,lifeTick:xe,giveList:yi,basketPanel:ze,waiterStart:In,waiter:()=>y.waiter,cookMenu:_o,cookStart:du,cook:()=>y.cook,lostStart:hu,lost:()=>y.lost,lostQ:()=>y.lostQ,kid:Se,classStart:xo,cls:()=>y.cls,tbReady:()=>!!Vl,list:()=>y.list,festId:hr,fest:()=>y.fest,festStart:ql,festHost:()=>es,deco:()=>ur.length,moon:()=>yo,police:()=>y.police,suspects:zn,policePick:go,bus:()=>y.bus,busTick:Pt,readingCorner:Ut,loadBooks:Rt,story:wt,aim:()=>{let l=oc("center");return l.tale?"tale "+[l.tale.p.x,l.tale.p.z]:l.npc?l.npc===Se?"lostkid":l.npc.n&&l.npc.n.id:null},walk:(l,m)=>ct(l,m),los:(l,m,v,N)=>co(ct,l,m,v,N),perf(){return{frames:y.frames.slice()}},resetPerf(){y.frames.length=0}},requestAnimationFrame(Du)}db().catch(n=>{console.error(n);let t=document.getElementById("err");t&&(t.hidden=!1,t.textContent="\u8F09\u5165\u5931\u6557\uFF1A"+n.message)});})();
