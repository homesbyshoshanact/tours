(()=>{var ps={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ms={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xd=0,Bh=1,vd=2;var ju=1,eh=2,ui=3,Ni=0,je=1,pn=2,He=0,Ys=1,kh=2,zh=3,Hh=4,nh=5,Un=100,yd=101,_d=102,bd=103,Md=104,ur=200,Sd=201,Ed=202,Td=203,Fl=204,Bl=205,Ea=206,wd=207,Ta=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Dd=214,kl=0,zl=1,Hl=2,Js=3,Vl=4,Gl=5,Wl=6,Xl=7,Ju=0,Ld=1,Ud=2,Ui=0,ih=1,sh=2,rh=3,$r=4,Nd=5,oh=6,ah=7;var Ku=300,Ks=301,Qs=302,Yl=303,ql=304,wa=306,qn=1e3,os=1001,Zl=1002,Ve=1003,Od=1004;var _o=1005;var Nn=1006,sl=1007;var fi=1008;var Zn=1009,Qu=1010,$u=1011,kr=1012,lh=1013,as=1014,di=1015,ln=1016,ch=1017,hh=1018,Oi=1020,tf=35902,ef=1021,nf=1022,An=1023,sf=1024,rf=1025,qs=1026,Fi=1027,of=1028,uh=1029,af=1030,fh=1031;var dh=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,jl=35840,Jl=35841,Kl=35842,Ql=35843,$l=36196,tc=37492,ec=37496,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,jo=36492,gc=36494,xc=36495,lf=36283,vc=36284,yc=36285,_c=36286;var Jo=2300,bc=2301,rl=2302,Vh=2400,Gh=2401,Wh=2402;var Fd=3200,Bd=3201;var ph=0,kd=1,Li="",Ne="srgb",fr="srgb-linear",Aa="linear",ve="srgb";var Cs=7680;var Xh=519,zd=512,Hd=513,Vd=514,cf=515,Gd=516,Wd=517,Xd=518,Yd=519,Yh=35044;var qh="300 es",pi=2e3,Ko=2001,gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,Lr=Math.PI/180,zr=180/Math.PI;function gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function mh(i,t){return(i%t+t)%t}function qd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function jd(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function Jd(i,t=1){return t-Math.abs(mh(i,t*2)-t)}function Kd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function t0(i,t){return i+Math.random()*(t-i)}function e0(i){return i*(.5-Math.random())}function n0(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function i0(i){return i*Lr}function s0(i){return i*zr}function r0(i){return(i&i-1)===0&&i!==0}function o0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function a0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function l0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xs={DEG2RAD:Lr,RAD2DEG:zr,generateUUID:gs,clamp:Be,euclideanModulo:mh,mapLinear:qd,inverseLerp:Zd,lerp:Ur,damp:jd,pingpong:Jd,smoothstep:Kd,smootherstep:Qd,randInt:$d,randFloat:t0,randFloatSpread:e0,seededRandom:n0,degToRad:i0,radToDeg:s0,isPowerOfTwo:r0,ceilPowerOfTwo:o0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:l0,normalize:fn,denormalize:Gs},Q=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],p=n[8],v=s[0],x=s[3],g=s[6],b=s[1],_=s[4],y=s[7],P=s[2],A=s[5],C=s[8];return r[0]=o*v+a*b+l*P,r[3]=o*x+a*_+l*A,r[6]=o*g+a*y+l*C,r[1]=c*v+u*b+f*P,r[4]=c*x+u*_+f*A,r[7]=c*g+u*y+f*C,r[2]=d*v+m*b+p*P,r[5]=d*x+m*_+p*A,r[8]=d*g+m*y+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,d=a*l-u*r,m=c*r-o*l,p=e*f+n*d+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ol.makeScale(t,e)),this}rotate(t){return this.premultiply(ol.makeRotation(-t)),this}translate(t,e){return this.premultiply(ol.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ol=new ie;function hf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){let i=Qo("canvas");return i.style.display="block",i}var jh={};function Ir(i){i in jh||(jh[i]=!0,console.warn(i))}function h0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function u0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function f0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?Aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jh=[.64,.33,.3,.6,.15,.06],Kh=[.2126,.7152,.0722],Qh=[.3127,.329],$h=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[fr]:{primaries:Jh,whitePoint:Qh,transfer:Aa,toXYZ:$h,fromXYZ:tu,luminanceCoefficients:Kh,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Jh,whitePoint:Qh,transfer:ve,toXYZ:$h,fromXYZ:tu,luminanceCoefficients:Kh,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});var Ps,Mc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=Qo("canvas")),Ps.width=t.width,Ps.height=t.height;let n=Ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},d0=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=gs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(al(s[o].image)):r.push(al(s[o]))}else r=al(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p0=0,tn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=Nn,o=fi,a=An,l=Zn,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=gs(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ku;tn.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],p=l[9],v=l[2],x=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(m+1)/2,P=(g+1)/2,A=(u+d)/4,C=(f+v)/4,D=(p+x)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=A/n,r=C/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-p)*(x-p)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(f-v)/b,this.z=(d-u)/b,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sc=class extends gi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends Sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],p=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=p,t[e+3]=v;return}if(f!==v||l!==d||c!==m||u!==p){let x=1-a,g=l*d+c*m+u*p+f*v,b=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let P=Math.sqrt(_),A=Math.atan2(P,g*b);x=Math.sin(x*A)/P,a=Math.sin(a*A)/P}let y=a*b;if(l=l*x+d*y,c=c*x+m*y,u=u*x+p*y,f=f*x+v*y,x===1-a){let P=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=P,c*=P,u*=P,f*=P}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+u*f+l*m-c*d,t[e+1]=l*p+u*d+c*f-a*m,t[e+2]=c*p+u*m+a*d-l*f,t[e+3]=u*p-a*f-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),m=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f-d*m*p;break;case"YXZ":this._x=d*u*f+c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f+d*m*p;break;case"ZXY":this._x=d*u*f-c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f-d*m*p;break;case"ZYX":this._x=d*u*f-c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f+d*m*p;break;case"YZX":this._x=d*u*f+c*m*p,this._y=c*m*f+d*u*p,this._z=c*u*p-d*m*f,this._w=c*u*f-d*m*p;break;case"XZY":this._x=d*u*f-c*m*p,this._y=c*m*f-d*u*p,this._z=c*u*p+d*m*f,this._w=c*u*f+d*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ll.copy(this).projectOnVector(t),this.sub(ll)}reflect(t){return this.sub(ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ll=new I,eu=new jn,ls=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),Mo.subVectors(this.max,wr),Is.subVectors(t.a,wr),Ds.subVectors(t.b,wr),Ls.subVectors(t.c,wr),Ai.subVectors(Ds,Is),Ri.subVectors(Ls,Ds),Ki.subVectors(Is,Ls);let e=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!cl(e,Is,Ds,Ls,Mo)||(e=[1,0,0,0,1,0,0,0,1],!cl(e,Is,Ds,Ls,Mo))?!1:(So.crossVectors(Ai,Ri),e=[So.x,So.y,So.z],cl(e,Is,Ds,Ls,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new I,new I,new I,new I,new I,new I,new I,new I],Wn=new I,bo=new ls,Is=new I,Ds=new I,Ls=new I,Ai=new I,Ri=new I,Ki=new I,wr=new I,Mo=new I,So=new I,Qi=new I;function cl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var m0=new ls,Ar=new I,hl=new I,Hr=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):m0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(hl)),this.expandByPoint(Ar.copy(t.center).sub(hl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new I,ul=new I,Eo=new I,Ci=new I,fl=new I,To=new I,dl=new I,$s=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ul.copy(t).add(e).multiplyScalar(.5),Eo.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(ul);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Eo),a=Ci.dot(this.direction),l=-Ci.dot(Eo),c=Ci.lengthSq(),u=Math.abs(1-o*o),f,d,m,p;if(u>0)if(f=o*l-a,d=o*a-l,p=r*u,f>=0)if(d>=-p)if(d<=p){let v=1/u;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ul).addScaledVector(Eo,d),m}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){fl.subVectors(e,t),To.subVectors(n,t),dl.crossVectors(fl,To);let o=this.direction.dot(dl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(To.crossVectors(Ci,To));if(l<0)return null;let c=a*this.direction.dot(fl.cross(Ci));if(c<0||l+c>o)return null;let u=-a*Ci.dot(dl);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,l,c,u,f,d,m,p,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,f,d,m,p,v,x)}set(t,e,n,s,r,o,a,l,c,u,f,d,m,p,v,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=m,g[7]=p,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*f,p=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=m+p*c,e[5]=d-v*c,e[9]=-a*l,e[2]=v-d*c,e[6]=p+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*f,p=c*u,v=c*f;e[0]=d+v*a,e[4]=p*a-m,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=m*a-p,e[6]=v+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*f,p=c*u,v=c*f;e[0]=d-v*a,e[4]=-o*f,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*u,e[9]=v-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*f,p=a*u,v=a*f;e[0]=l*u,e[4]=p*c-m,e[8]=d*c+v,e[1]=l*f,e[5]=v*c+d,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=v-d*f,e[8]=p*f+m,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*f+p,e[10]=d-v*f}else if(t.order==="XZY"){let d=o*l,m=o*c,p=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=d*f+v,e[5]=o*u,e[9]=m*f-p,e[2]=p*f-m,e[6]=a*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g0,t,x0)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Pi.crossVectors(n,En),Pi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Pi.crossVectors(n,En)),Pi.normalize(),wo.crossVectors(En,Pi),s[0]=Pi.x,s[4]=wo.x,s[8]=En.x,s[1]=Pi.y,s[5]=wo.y,s[9]=En.y,s[2]=Pi.z,s[6]=wo.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],p=n[2],v=n[6],x=n[10],g=n[14],b=n[3],_=n[7],y=n[11],P=n[15],A=s[0],C=s[4],D=s[8],T=s[12],S=s[1],L=s[5],H=s[9],z=s[13],G=s[2],et=s[6],q=s[10],nt=s[14],W=s[3],ft=s[7],Et=s[11],vt=s[15];return r[0]=o*A+a*S+l*G+c*W,r[4]=o*C+a*L+l*et+c*ft,r[8]=o*D+a*H+l*q+c*Et,r[12]=o*T+a*z+l*nt+c*vt,r[1]=u*A+f*S+d*G+m*W,r[5]=u*C+f*L+d*et+m*ft,r[9]=u*D+f*H+d*q+m*Et,r[13]=u*T+f*z+d*nt+m*vt,r[2]=p*A+v*S+x*G+g*W,r[6]=p*C+v*L+x*et+g*ft,r[10]=p*D+v*H+x*q+g*Et,r[14]=p*T+v*z+x*nt+g*vt,r[3]=b*A+_*S+y*G+P*W,r[7]=b*C+_*L+y*et+P*ft,r[11]=b*D+_*H+y*q+P*Et,r[15]=b*T+_*z+y*nt+P*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],d=t[10],m=t[14],p=t[3],v=t[7],x=t[11],g=t[15];return p*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*m-n*l*m)+v*(+e*l*m-e*c*d+r*o*d-s*o*m+s*c*u-r*l*u)+x*(+e*c*f-e*a*m-r*o*f+n*o*m+r*a*u-n*c*u)+g*(-s*a*u-e*l*f+e*a*d+s*o*f-n*o*d+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],d=t[10],m=t[11],p=t[12],v=t[13],x=t[14],g=t[15],b=f*x*c-v*d*c+v*l*m-a*x*m-f*l*g+a*d*g,_=p*d*c-u*x*c-p*l*m+o*x*m+u*l*g-o*d*g,y=u*v*c-p*f*c+p*a*m-o*v*m-u*a*g+o*f*g,P=p*f*l-u*v*l-p*a*d+o*v*d+u*a*x-o*f*x,A=e*b+n*_+s*y+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=b*C,t[1]=(v*d*r-f*x*r-v*s*m+n*x*m+f*s*g-n*d*g)*C,t[2]=(a*x*r-v*l*r+v*s*c-n*x*c-a*s*g+n*l*g)*C,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*m-n*l*m)*C,t[4]=_*C,t[5]=(u*x*r-p*d*r+p*s*m-e*x*m-u*s*g+e*d*g)*C,t[6]=(p*l*r-o*x*r-p*s*c+e*x*c+o*s*g-e*l*g)*C,t[7]=(o*d*r-u*l*r+u*s*c-e*d*c-o*s*m+e*l*m)*C,t[8]=y*C,t[9]=(p*f*r-u*v*r-p*n*m+e*v*m+u*n*g-e*f*g)*C,t[10]=(o*v*r-p*a*r+p*n*c-e*v*c-o*n*g+e*a*g)*C,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*m-e*a*m)*C,t[12]=P*C,t[13]=(u*v*s-p*f*s+p*n*d-e*v*d-u*n*x+e*f*x)*C,t[14]=(p*a*s-o*v*s-p*n*l+e*v*l+o*n*x-e*a*x)*C,t[15]=(o*f*s-u*a*s+u*n*l-e*f*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,f=a+a,d=r*c,m=r*u,p=r*f,v=o*u,x=o*f,g=a*f,b=l*c,_=l*u,y=l*f,P=n.x,A=n.y,C=n.z;return s[0]=(1-(v+g))*P,s[1]=(m+y)*P,s[2]=(p-_)*P,s[3]=0,s[4]=(m-y)*A,s[5]=(1-(d+g))*A,s[6]=(x+b)*A,s[7]=0,s[8]=(p+_)*C,s[9]=(x-b)*C,s[10]=(1-(d+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let c=1/r,u=1/o,f=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi){let l=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,p;if(a===pi)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Ko)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi){let l=this.elements,c=1/(e-t),u=1/(n-s),f=1/(o-r),d=(e+t)*c,m=(n+s)*u,p,v;if(a===pi)p=(o+r)*f,v=-2*f;else if(a===Ko)p=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new I,Xn=new de,g0=new I(0,0,0),x0=new I(1,1,1),Pi=new I,wo=new I,En=new I,nu=new de,iu=new jn,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return iu.setFromEuler(this),this.setFromQuaternion(iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v0=0,su=new I,Ns=new jn,li=new de,Ao=new I,Rr=new I,y0=new I,_0=new jn,ru=new I(1,0,0),ou=new I(0,1,0),au=new I(0,0,1),lu={type:"added"},b0={type:"removed"},Os={type:"childadded",child:null},pl={type:"childremoved",child:null},mn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new ni,n=new jn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new ie}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(ru,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ru,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Rr,Ao,this.up):li.lookAt(Ao,Rr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(li),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lu),Os.child=t,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(b0),pl.child=t,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lu),Os.child=t,this.dispatchEvent(Os),Os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),d=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new I(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new I,ci=new I,ml=new I,hi=new I,Fs=new I,Bs=new I,cu=new I,gl=new I,xl=new I,vl=new I,yl=new be,_l=new be,bl=new be,ss=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),ci.subVectors(n,e),ml.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(ci),l=Yn.dot(ml),c=ci.dot(ci),u=ci.dot(ml),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return yl.setScalar(0),_l.setScalar(0),bl.setScalar(0),yl.fromBufferAttribute(t,e),_l.fromBufferAttribute(t,n),bl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yl,r.x),o.addScaledVector(_l,r.y),o.addScaledVector(bl,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),ci.subVectors(t,e),Yn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Yn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fs.subVectors(s,n),Bs.subVectors(r,n),gl.subVectors(t,n);let l=Fs.dot(gl),c=Bs.dot(gl);if(l<=0&&c<=0)return e.copy(n);xl.subVectors(t,s);let u=Fs.dot(xl),f=Bs.dot(xl);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Fs,o);vl.subVectors(t,r);let m=Fs.dot(vl),p=Bs.dot(vl);if(p>=0&&m<=p)return e.copy(r);let v=m*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Bs,a);let x=u*p-m*f;if(x<=0&&f-u>=0&&m-p>=0)return cu.subVectors(r,s),a=(f-u)/(f-u+(m-p)),e.copy(s).addScaledVector(cu,a);let g=1/(x+v+d);return o=v*g,a=d*g,e.copy(n).addScaledVector(Fs,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=mh(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ml(o,r,t+1/3),this.g=Ml(o,r,t),this.b=Ml(o,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ue.fromWorkingColorSpace(on.copy(this),t),Math.round(Be(on.r*255,0,255))*65536+Math.round(Be(on.g*255,0,255))*256+Math.round(Be(on.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ne){ue.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(Ro);let n=Ur(Ii.h,Ro.h,e),s=Ur(Ii.s,Ro.s,e),r=Ur(Ii.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new te;te.NAMES=uf;var M0=0,Bi=class extends gi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=gs(),this.name="",this.blending=Ys,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Bl,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fl&&(n.blendSrc=this.blendSrc),this.blendDst!==Bl&&(n.blendDst=this.blendDst),this.blendEquation!==Un&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xi=class extends Bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new I,Co=new Q,yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),n=fn(n,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yh&&(t.usage=this.usage),t}};var ea=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fe=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},S0=0,Ln=new de,Sl=new mn,ks=new I,Tn=new ls,Cr=new ls,Ze=new I,We=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hf(t)?na:ea)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Sl.lookAt(t),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new fe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(Tn.min,Cr.min),Tn.expandByPoint(Ze),Ze.addVectors(Tn.max,Cr.max),Tn.expandByPoint(Ze)):(Tn.expandByPoint(Cr.min),Tn.expandByPoint(Cr.max))}Tn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ze.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),Ze.add(ks)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new I,l[D]=new I;let c=new I,u=new I,f=new I,d=new Q,m=new Q,p=new Q,v=new I,x=new I;function g(D,T,S){c.fromBufferAttribute(n,D),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,S),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,T),p.fromBufferAttribute(r,S),u.sub(c),f.sub(c),m.sub(d),p.sub(d);let L=1/(m.x*p.y-p.x*m.y);isFinite(L)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(L),x.copy(f).multiplyScalar(m.x).addScaledVector(u,-p.x).multiplyScalar(L),a[D].add(v),a[T].add(v),a[S].add(v),l[D].add(x),l[T].add(x),l[S].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,T=b.length;D<T;++D){let S=b[D],L=S.start,H=S.count;for(let z=L,G=L+H;z<G;z+=3)g(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new I,y=new I,P=new I,A=new I;function C(D){P.fromBufferAttribute(s,D),A.copy(P);let T=a[D];_.copy(T),_.sub(P.multiplyScalar(P.dot(T))).normalize(),y.crossVectors(A,T);let L=y.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,T=b.length;D<T;++D){let S=b[D],L=S.start,H=S.count;for(let z=L,G=L+H;z<G;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,f=new I;if(t)for(let d=0,m=t.count;d<m;d+=3){let p=t.getX(d+0),v=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),m=0,p=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let g=0;g<u;g++)d[p++]=c[m++]}return new yn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=t(d,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hu=new de,$i=new $s,Po=new Hr,uu=new I,Io=new I,Do=new I,Lo=new I,El=new I,Uo=new I,fu=new I,No=new I,Qt=class extends mn{constructor(t=new We,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],f=r[l];u!==0&&(El.fromBufferAttribute(f,t),o?Uo.addScaledVector(El,u):Uo.addScaledVector(El.sub(e),u))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Po.containsPoint($i.origin)===!1&&($i.intersectSphere(Po,uu)===null||$i.origin.distanceToSquared(uu)>(t.far-t.near)**2))&&(hu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let x=d[p],g=o[x.materialIndex],b=Math.max(x.start,m.start),_=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let y=b,P=_;y<P;y+=3){let A=a.getX(y),C=a.getX(y+1),D=a.getX(y+2);s=Oo(this,g,t,n,c,u,f,A,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let x=p,g=v;x<g;x+=3){let b=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Oo(this,o,t,n,c,u,f,b,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){let x=d[p],g=o[x.materialIndex],b=Math.max(x.start,m.start),_=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let y=b,P=_;y<P;y+=3){let A=y,C=y+1,D=y+2;s=Oo(this,g,t,n,c,u,f,A,C,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let x=p,g=v;x<g;x+=3){let b=x,_=x+1,y=x+2;s=Oo(this,o,t,n,c,u,f,b,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function E0(i,t,e,n,s,r,o,a){let l;if(t.side===je?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:i}}function Oo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Io),i.getVertexPosition(l,Do),i.getVertexPosition(c,Lo);let u=E0(i,t,e,n,Io,Do,Lo,fu);if(u){let f=new I;ss.getBarycoord(fu,Io,Do,Lo,f),s&&(u.uv=ss.getInterpolatedAttribute(s,a,l,c,f,new Q)),r&&(u.uv1=ss.getInterpolatedAttribute(r,a,l,c,f,new Q)),o&&(u.normal=ss.getInterpolatedAttribute(o,a,l,c,f,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new I,materialIndex:0};ss.getNormal(Io,Do,Lo,d.normal),u.face=d,u.barycoord=f}return u}var Rn=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(u,3)),this.setAttribute("uv",new fe(f,2));function p(v,x,g,b,_,y,P,A,C,D,T){let S=y/C,L=P/D,H=y/2,z=P/2,G=A/2,et=C+1,q=D+1,nt=0,W=0,ft=new I;for(let Et=0;Et<q;Et++){let vt=Et*L-z;for(let qt=0;qt<et;qt++){let se=qt*S-H;ft[v]=se*b,ft[x]=vt*_,ft[g]=G,c.push(ft.x,ft.y,ft.z),ft[v]=0,ft[x]=0,ft[g]=A>0?1:-1,u.push(ft.x,ft.y,ft.z),f.push(qt/C),f.push(1-Et/D),nt+=1}}for(let Et=0;Et<D;Et++)for(let vt=0;vt<C;vt++){let qt=d+vt+et*Et,se=d+vt+et*(Et+1),j=d+(vt+1)+et*(Et+1),mt=d+(vt+1)+et*Et;l.push(qt,se,mt),l.push(se,j,mt),W+=6}a.addGroup(m,W,T),m+=W,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function dn(i){let t={};for(let e=0;e<i.length;e++){let n=tr(i[e]);for(let s in n)t[s]=n[s]}return t}function T0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ff(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var gn={clone:tr,merge:dn},w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ce=class extends Bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=A0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=tr(t.uniforms),this.uniformsGroups=T0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new I,du=new Q,pu=new Q,an=class extends ia{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,du,pu),e.subVectors(pu,du)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zs=-90,Hs=1,Gr=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(zs,Hs,t,e);s.layers=this.layers,this.add(s);let r=new an(zs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new an(zs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new an(zs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new an(zs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new an(zs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sa=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Ks,super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wr=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Ce({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:He});r.uniforms.tEquirect.value=e;let o=new Qt(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Nn),new Gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tl=new I,R0=new I,C0=new ie,wn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Tl.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Tl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Hr,Fo=new I,Xr=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],f=s[6],d=s[7],m=s[8],p=s[9],v=s[10],x=s[11],g=s[12],b=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,x-m,y-g).normalize(),n[1].setComponents(l+r,d+c,x+m,y+g).normalize(),n[2].setComponents(l+o,d+u,x+p,y+b).normalize(),n[3].setComponents(l-o,d-u,x-p,y-b).normalize(),n[4].setComponents(l-a,d-f,x-v,y-_).normalize(),e===pi)n[5].setComponents(l+a,d+f,x+v,y+_).normalize();else if(e===Ko)n[5].setComponents(a,f,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){return ts.center.set(0,0,0),ts.radius=.7071067811865476,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function P0(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,p)=>m.start-p.start);let d=0;for(let m=1;m<f.length;m++){let p=f[d],v=f[m];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,p=f.length;m<p;m++){let v=f[m];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var er=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=t/a,d=e/l,m=[],p=[],v=[],x=[];for(let g=0;g<u;g++){let b=g*d-o;for(let _=0;_<c;_++){let y=_*f-r;p.push(y,-b,0),v.push(0,0,1),x.push(_/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let _=b+c*g,y=b+c*(g+1),P=b+1+c*(g+1),A=b+1+c*g;m.push(_,y,A),m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},I0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,L0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,B0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,W0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,tp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Pp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bm=`#define DISTANCE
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
}`,km=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Zm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qm=`#define PHONG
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
}`,$m=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,tg=`#define STANDARD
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
}`,eg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ng=`#define TOON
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
}`,ig=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sg=`uniform float size;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:I0,alphahash_pars_fragment:D0,alphamap_fragment:L0,alphamap_pars_fragment:U0,alphatest_fragment:N0,alphatest_pars_fragment:O0,aomap_fragment:F0,aomap_pars_fragment:B0,batching_pars_vertex:k0,batching_vertex:z0,begin_vertex:H0,beginnormal_vertex:V0,bsdfs:G0,iridescence_fragment:W0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:j0,color_fragment:J0,color_pars_fragment:K0,color_pars_vertex:Q0,color_vertex:$0,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:op,colorspace_fragment:ap,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:fp,envmap_physical_pars_fragment:Sp,envmap_vertex:dp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:xp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:yp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:bp,lights_pars_begin:Mp,lights_toon_fragment:Ep,lights_toon_pars_fragment:Tp,lights_phong_fragment:wp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Ip,lights_fragment_end:Dp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Op,map_fragment:Fp,map_pars_fragment:Bp,map_particle_fragment:kp,map_particle_pars_fragment:zp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:Xp,morphtarget_pars_vertex:Yp,morphtarget_vertex:qp,normal_fragment_begin:Zp,normal_fragment_maps:jp,normal_pars_fragment:Jp,normal_pars_vertex:Kp,normal_vertex:Qp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:om,project_vertex:am,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:fm,shadowmap_pars_vertex:dm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:xm,skinning_vertex:vm,skinnormal_vertex:ym,specularmap_fragment:_m,specularmap_pars_fragment:bm,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:Em,transmission_pars_fragment:Tm,uv_pars_fragment:wm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Dm,backgroundCube_frag:Lm,cube_vert:Um,cube_frag:Nm,depth_vert:Om,depth_frag:Fm,distanceRGBA_vert:Bm,distanceRGBA_frag:km,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:Ym,meshlambert_frag:qm,meshmatcap_vert:Zm,meshmatcap_frag:jm,meshnormal_vert:Jm,meshnormal_frag:Km,meshphong_vert:Qm,meshphong_frag:$m,meshphysical_vert:tg,meshphysical_frag:eg,meshtoon_vert:ng,meshtoon_frag:ig,points_vert:sg,points_frag:rg,shadow_vert:og,shadow_frag:ag,sprite_vert:lg,sprite_frag:cg},At={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},ti={basic:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:dn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:dn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:dn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new te(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:dn([At.points,At.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:dn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:dn([At.common,At.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:dn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:dn([At.sprite,At.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:dn([At.common,At.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:dn([At.lights,At.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ti.physical={uniforms:dn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Bo={r:0,b:0,g:0},es=new ni,hg=new de;function ug(i,t,e,n,s,r,o){let a=new te(0),l=r===!0?0:1,c,u,f=null,d=0,m=null;function p(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?e:t).get(_)),_}function v(b){let _=!1,y=p(b);y===null?g(a,l):y&&y.isColor&&(g(y,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,_){let y=p(_);y&&(y.isCubeTexture||y.mapping===wa)?(u===void 0&&(u=new Qt(new Rn(1,1,1),new Ce({name:"BackgroundCubeMaterial",uniforms:tr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),es.copy(_.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(es)),u.material.toneMapped=ue.getTransfer(y.colorSpace)!==ve,(f!==y||d!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Qt(new er(2,2),new Ce({name:"BackgroundMaterial",uniforms:tr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ue.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function g(b,_){b.getRGB(Bo,ff(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,g(a,l)},render:v,addToRenderList:x}}function fg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,L,H,z,G){let et=!1,q=f(z,H,L);r!==q&&(r=q,c(r.object)),et=m(S,z,H,G),et&&p(S,z,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,y(S,L,H,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,L,H){let z=H.wireframe===!0,G=n[S.id];G===void 0&&(G={},n[S.id]=G);let et=G[L.id];et===void 0&&(et={},G[L.id]=et);let q=et[z];return q===void 0&&(q=d(l()),et[z]=q),q}function d(S){let L=[],H=[],z=[];for(let G=0;G<e;G++)L[G]=0,H[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function m(S,L,H,z){let G=r.attributes,et=L.attributes,q=0,nt=H.getAttributes();for(let W in nt)if(nt[W].location>=0){let Et=G[W],vt=et[W];if(vt===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),Et===void 0||Et.attribute!==vt||vt&&Et.data!==vt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function p(S,L,H,z){let G={},et=L.attributes,q=0,nt=H.getAttributes();for(let W in nt)if(nt[W].location>=0){let Et=et[W];Et===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(Et=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(Et=S.instanceColor));let vt={};vt.attribute=Et,Et&&Et.data&&(vt.data=Et.data),G[W]=vt,q++}r.attributes=G,r.attributesNum=q,r.index=z}function v(){let S=r.newAttributes;for(let L=0,H=S.length;L<H;L++)S[L]=0}function x(S){g(S,0)}function g(S,L){let H=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;H[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),G[S]!==L&&(i.vertexAttribDivisor(S,L),G[S]=L)}function b(){let S=r.newAttributes,L=r.enabledAttributes;for(let H=0,z=L.length;H<z;H++)L[H]!==S[H]&&(i.disableVertexAttribArray(H),L[H]=0)}function _(S,L,H,z,G,et,q){q===!0?i.vertexAttribIPointer(S,L,H,G,et):i.vertexAttribPointer(S,L,H,z,G,et)}function y(S,L,H,z){v();let G=z.attributes,et=H.getAttributes(),q=L.defaultAttributeValues;for(let nt in et){let W=et[nt];if(W.location>=0){let ft=G[nt];if(ft===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),ft!==void 0){let Et=ft.normalized,vt=ft.itemSize,qt=t.get(ft);if(qt===void 0)continue;let se=qt.buffer,j=qt.type,mt=qt.bytesPerElement,Lt=j===i.INT||j===i.UNSIGNED_INT||ft.gpuType===lh;if(ft.isInterleavedBufferAttribute){let yt=ft.data,Ot=yt.stride,Wt=ft.offset;if(yt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<W.locationSize;Bt++)g(W.location+Bt,yt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<W.locationSize;Bt++)x(W.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Bt=0;Bt<W.locationSize;Bt++)_(W.location+Bt,vt/W.locationSize,j,Et,Ot*mt,(Wt+vt/W.locationSize*Bt)*mt,Lt)}else{if(ft.isInstancedBufferAttribute){for(let yt=0;yt<W.locationSize;yt++)g(W.location+yt,ft.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let yt=0;yt<W.locationSize;yt++)x(W.location+yt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let yt=0;yt<W.locationSize;yt++)_(W.location+yt,vt/W.locationSize,j,Et,vt*mt,vt/W.locationSize*yt*mt,Lt)}}else if(q!==void 0){let Et=q[nt];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(W.location,Et);break;case 3:i.vertexAttrib3fv(W.location,Et);break;case 4:i.vertexAttrib4fv(W.location,Et);break;default:i.vertexAttrib1fv(W.location,Et)}}}}b()}function P(){D();for(let S in n){let L=n[S];for(let H in L){let z=L[H];for(let G in z)u(z[G].object),delete z[G];delete L[H]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let L=n[S.id];for(let H in L){let z=L[H];for(let G in z)u(z[G].object),delete z[G];delete L[H]}delete n[S.id]}function C(S){for(let L in n){let H=n[L];if(H[S.id]===void 0)continue;let z=H[S.id];for(let G in z)u(z[G].object),delete z[G];delete H[S.id]}}function D(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function dg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let p=0;p<f;p++)m+=u[p];e.update(m,n,1)}function l(c,u,f,d){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let p=0;for(let v=0;v<f;v++)p+=u[v]*d[v];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==An&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let D=C===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Zn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==di&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function mg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let p=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!x)r?u(null):c();else{let b=r?0:n,_=b*4,y=g.clippingState||null;l.value=y,y=u(p,d,_,m);for(let P=0;P!==_;++P)y[P]=e[P];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,p){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,p!==!0||x===null){let g=m+v*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,y=m;_!==v;++_,y+=4)o.copy(f[_]).applyMatrix4(b,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function gg(i){let t=new WeakMap;function e(o,a){return a===Yl?o.mapping=Ks:a===ql&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yl||a===ql)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wr(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var nr=class extends ia{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ws=4,mu=[.125,.215,.35,.446,.526,.582],rs=20,wl=new nr,gu=new te,Al=null,Rl=0,Cl=0,Pl=!1,is=(1+Math.sqrt(5))/2,Vs=1/is,xu=[new I(-is,Vs,0),new I(is,Vs,0),new I(-Vs,0,is),new I(Vs,0,is),new I(0,is,-Vs),new I(0,is,Vs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Al,Rl,Cl),this._renderer.xr.enabled=Pl,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ks||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:ln,format:An,colorSpace:fr,depthBuffer:!1},s=vu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xg(r)),this._blurMaterial=vg(r,t,e)}return s}_compileMaterial(t){let e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,n,s){let a=new an(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(gu),u.toneMapping=Ui,u.autoClear=!1;let m=new xi({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),p=new Qt(new Rn,m),v=!1,x=t.background;x?x.isColor&&(m.color.copy(x),t.background=null,v=!0):(m.color.copy(gu),v=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let _=this._cubeSize;ko(s,b*_,g>2?_:0,_,_),u.setRenderTarget(s),v&&u.render(p,a),u.render(t,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ks||t.mapping===Qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xu[(s-r-1)%xu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Qt(this._lodPlanes[s],c),d=c.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*rs-1),v=r/p,x=isFinite(r)?1+Math.floor(u*v):rs;x>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${rs}`);let g=[],b=0;for(let C=0;C<rs;++C){let D=C/v,T=Math.exp(-D*D/2);g.push(T),C===0?b+=T:C<x&&(b+=2*T)}for(let C=0;C<g.length;C++)g[C]=g[C]/b;d.envMap.value=t.texture,d.samples.value=x,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-Ws?s-_+Ws:0),A=4*(this._cubeSize-y);ko(e,P,A,3*y,2*y),l.setRenderTarget(e),l.render(f,wl)}};function xg(i){let t=[],e=[],n=[],s=i,r=i-Ws+1+mu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ws?l=mu[o-i+Ws-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,p=6,v=3,x=2,g=1,b=new Float32Array(v*p*m),_=new Float32Array(x*p*m),y=new Float32Array(g*p*m);for(let A=0;A<m;A++){let C=A%3*2/3-1,D=A>2?0:-1,T=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];b.set(T,v*p*A),_.set(d,x*p*A);let S=[A,A,A,A,A,A];y.set(S,g*p*A)}let P=new We;P.setAttribute("position",new yn(b,v)),P.setAttribute("uv",new yn(_,x)),P.setAttribute("faceIndex",new yn(y,g)),t.push(P),s>Ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vu(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vg(i,t,e){let n=new Float32Array(rs),s=new I(0,1,0);return new Ce({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:He,depthTest:!1,depthWrite:!1})}function yu(){return new Ce({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gh(),fragmentShader:`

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
		`,blending:He,depthTest:!1,depthWrite:!1})}function _u(){return new Ce({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:He,depthTest:!1,depthWrite:!1})}function gh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yl||l===ql,u=l===Ks||l===Qs;if(c||u){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ir(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new ir(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bg(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let v=d.morphAttributes[p];for(let x=0,g=v.length;x<g;x++)t.remove(v[x])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let p in m){let v=m[p];for(let x=0,g=v.length;x<g;x++)t.update(v[x],i.ARRAY_BUFFER)}}function c(f){let d=[],m=f.index,p=f.attributes.position,v=0;if(m!==null){let b=m.array;v=m.version;for(let _=0,y=b.length;_<y;_+=3){let P=b[_+0],A=b[_+1],C=b[_+2];d.push(P,A,A,C,C,P)}}else if(p!==void 0){let b=p.array;v=p.version;for(let _=0,y=b.length/3-1;_<y;_+=3){let P=_+0,A=_+1,C=_+2;d.push(P,A,A,C,C,P)}}else return;let x=new(hf(d)?na:ea)(d,1);x.version=v;let g=r.get(f);g&&t.remove(g),r.set(f,x)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function Mg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function c(d,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,d*o,p),e.update(m,n,p))}function u(d,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=m[g];e.update(x,n,1)}function f(d,m,p,v){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<d.length;g++)c(d[g]/o,m[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,v,0,p);let g=0;for(let b=0;b<p;b++)g+=m[b]*v[b];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Sg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let T=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],_=0;m===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let y=a.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*P*4*f),C=new ta(A,y,P,f);C.type=di,C.needsUpdate=!0;let D=_*4;for(let S=0;S<f;S++){let L=x[S],H=g[S],z=b[S],G=y*P*4*S;for(let et=0;et<L.count;et++){let q=et*D;m===!0&&(s.fromBufferAttribute(L,et),A[G+q+0]=s.x,A[G+q+1]=s.y,A[G+q+2]=s.z,A[G+q+3]=0),p===!0&&(s.fromBufferAttribute(H,et),A[G+q+4]=s.x,A[G+q+5]=s.y,A[G+q+6]=s.z,A[G+q+7]=0),v===!0&&(s.fromBufferAttribute(z,et),A[G+q+8]=s.x,A[G+q+9]=s.y,A[G+q+10]=s.z,A[G+q+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Q(y,P)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var sr=class extends tn{constructor(t,e,n,s,r,o,a,l,c,u=qs){if(u!==qs&&u!==Fi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===qs&&(n=as),n===void 0&&u===Fi&&(n=Oi),super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pf=new tn,bu=new sr(1,1),mf=new ta,gf=new Ec,xf=new sa,Mu=[],Su=[],Eu=new Float32Array(16),Tu=new Float32Array(9),wu=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function Cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function Pg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;wu.set(n),i.uniformMatrix2fv(this.addr,!1,wu),Ye(e,n)}}function Ig(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Tu.set(n),i.uniformMatrix3fv(this.addr,!1,Tu),Ye(e,n)}}function Dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Xe(e,n))return;Eu.set(n),i.uniformMatrix4fv(this.addr,!1,Eu),Ye(e,n)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Fg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function Hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bu.compareFunction=cf,r=bu):r=pf,e.setTexture2D(t||r,s)}function Vg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gf,s)}function Gg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xf,s)}function Wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mf,s)}function Xg(i){switch(i){case 5126:return wg;case 35664:return Ag;case 35665:return Rg;case 35666:return Cg;case 35674:return Pg;case 35675:return Ig;case 35676:return Dg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ug;case 35668:case 35672:return Ng;case 35669:case 35673:return Og;case 5125:return Fg;case 36294:return Bg;case 36295:return kg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}function Yg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function Zg(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function jg(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kg(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $g(i,t){i.uniform1iv(this.addr,t)}function t1(i,t){i.uniform2iv(this.addr,t)}function e1(i,t){i.uniform3iv(this.addr,t)}function n1(i,t){i.uniform4iv(this.addr,t)}function i1(i,t){i.uniform1uiv(this.addr,t)}function s1(i,t){i.uniform2uiv(this.addr,t)}function r1(i,t){i.uniform3uiv(this.addr,t)}function o1(i,t){i.uniform4uiv(this.addr,t)}function a1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pf,r[o])}function l1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gf,r[o])}function c1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xf,r[o])}function h1(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mf,r[o])}function u1(i){switch(i){case 5126:return Yg;case 35664:return qg;case 35665:return Zg;case 35666:return jg;case 35674:return Jg;case 35675:return Kg;case 35676:return Qg;case 5124:case 35670:return $g;case 35667:case 35671:return t1;case 35668:case 35672:return e1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return s1;case 36295:return r1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return h1}}var Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u1(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Il=/(\w+)(\])?(\[|\.)?/g;function Au(i,t){i.seq.push(t),i.map[t.id]=t}function f1(i,t,e){let n=i.name,s=n.length;for(Il.lastIndex=0;;){let r=Il.exec(n),o=Il.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Au(e,c===void 0?new Tc(a,i,t):new wc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ac(a),Au(e,f)),e=f}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);f1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d1=37297,p1=0;function m1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Cu=new ie;function g1(i){ue._getMatrix(Cu,ue.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Aa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m1(i.getShaderSource(t),o)}else return s}function x1(i,t){let e=g1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v1(i,t){let e;switch(t){case ih:e="Linear";break;case sh:e="Reinhard";break;case rh:e="Cineon";break;case $r:e="ACESFilmic";break;case oh:e="AgX";break;case ah:e="Neutral";break;case Nd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new I;function y1(){ue.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function b1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function Iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(S1,T1)}var E1=new Map;function T1(i,t){let e=oe[t];if(e===void 0){let n=E1.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lu(i){return i.replace(w1,A1)}function A1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function R1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ks:case Qs:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function P1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function I1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case Ld:t="ENVMAP_BLENDING_MIX";break;case Ud:t="ENVMAP_BLENDING_ADD";break}return t}function D1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=R1(e),c=C1(e),u=P1(e),f=I1(e),d=D1(e),m=_1(e),p=b1(r),v=s.createProgram(),x,g,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Dr).join(`
`),g.length>0&&(g+=`
`)):(x=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),g=[Uu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?v1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,x1("linearToOutputTexel",e.outputColorSpace),y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=Rc(o),o=Iu(o,e),o=Du(o,e),a=Rc(a),a=Iu(a,e),a=Du(a,e),o=Lu(o),a=Lu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=b+x+o,y=b+g+a,P=Ru(s,s.VERTEX_SHADER,_),A=Ru(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(L){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(P).trim(),G=s.getShaderInfoLog(A).trim(),et=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,A);else{let nt=Pu(s,P,"vertex"),W=Pu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+nt+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||G==="")&&(q=!1);q&&(L.diagnostics={runnable:et,programLog:H,vertexShader:{log:z,prefix:x},fragmentShader:{log:G,prefix:g}})}s.deleteShader(P),s.deleteShader(A),D=new js(s,v),T=M1(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,d1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=A,this}var U1=0,Cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pc(t),e.set(t,n)),n}},Pc=class{constructor(t){this.id=U1++,this.code=t,this.usedTimes=0}};function N1(i,t,e,n,s,r,o){let a=new Vr,l=new Cc,c=new Set,u=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,S,L,H,z){let G=H.fog,et=z.geometry,q=T.isMeshStandardMaterial?H.environment:null,nt=(T.isMeshStandardMaterial?e:t).get(T.envMap||q),W=nt&&nt.mapping===wa?nt.image.height:null,ft=p[T.type];T.precision!==null&&(m=s.getMaxPrecision(T.precision),m!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",m,"instead."));let Et=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,vt=Et!==void 0?Et.length:0,qt=0;et.morphAttributes.position!==void 0&&(qt=1),et.morphAttributes.normal!==void 0&&(qt=2),et.morphAttributes.color!==void 0&&(qt=3);let se,j,mt,Lt;if(ft){let Zt=ti[ft];se=Zt.vertexShader,j=Zt.fragmentShader}else se=T.vertexShader,j=T.fragmentShader,l.update(T),mt=l.getVertexShaderID(T),Lt=l.getFragmentShaderID(T);let yt=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Wt=z.isInstancedMesh===!0,Bt=z.isBatchedMesh===!0,ae=!!T.map,it=!!T.matcap,gt=!!nt,U=!!T.aoMap,Nt=!!T.lightMap,dt=!!T.bumpMap,Rt=!!T.normalMap,_t=!!T.displacementMap,Xt=!!T.emissiveMap,wt=!!T.metalnessMap,R=!!T.roughnessMap,E=T.anisotropy>0,V=T.clearcoat>0,$=T.dispersion>0,rt=T.iridescence>0,K=T.sheen>0,It=T.transmission>0,Mt=E&&!!T.anisotropyMap,Tt=V&&!!T.clearcoatMap,$t=V&&!!T.clearcoatNormalMap,pt=V&&!!T.clearcoatRoughnessMap,Ut=rt&&!!T.iridescenceMap,Yt=rt&&!!T.iridescenceThicknessMap,Jt=K&&!!T.sheenColorMap,Ct=K&&!!T.sheenRoughnessMap,re=!!T.specularMap,Kt=!!T.specularColorMap,le=!!T.specularIntensityMap,F=It&&!!T.transmissionMap,St=It&&!!T.thicknessMap,Z=!!T.gradientMap,ot=!!T.alphaMap,N=T.alphaTest>0,O=!!T.alphaHash,J=!!T.extensions,xt=Ui;T.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let kt={shaderID:ft,shaderType:T.type,shaderName:T.name,vertexShader:se,fragmentShader:j,defines:T.defines,customVertexShaderID:mt,customFragmentShaderID:Lt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:m,batching:Bt,batchingColor:Bt&&z._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&z.instanceColor!==null,instancingMorph:Wt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:fr,alphaToCoverage:!!T.alphaToCoverage,map:ae,matcap:it,envMap:gt,envMapMode:gt&&nt.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Nt,bumpMap:dt,normalMap:Rt,displacementMap:d&&_t,emissiveMap:Xt,normalMapObjectSpace:Rt&&T.normalMapType===kd,normalMapTangentSpace:Rt&&T.normalMapType===ph,metalnessMap:wt,roughnessMap:R,anisotropy:E,anisotropyMap:Mt,clearcoat:V,clearcoatMap:Tt,clearcoatNormalMap:$t,clearcoatRoughnessMap:pt,dispersion:$,iridescence:rt,iridescenceMap:Ut,iridescenceThicknessMap:Yt,sheen:K,sheenColorMap:Jt,sheenRoughnessMap:Ct,specularMap:re,specularColorMap:Kt,specularIntensityMap:le,transmission:It,transmissionMap:F,thicknessMap:St,gradientMap:Z,opaque:T.transparent===!1&&T.blending===Ys&&T.alphaToCoverage===!1,alphaMap:ot,alphaTest:N,alphaHash:O,combine:T.combine,mapUv:ae&&v(T.map.channel),aoMapUv:U&&v(T.aoMap.channel),lightMapUv:Nt&&v(T.lightMap.channel),bumpMapUv:dt&&v(T.bumpMap.channel),normalMapUv:Rt&&v(T.normalMap.channel),displacementMapUv:_t&&v(T.displacementMap.channel),emissiveMapUv:Xt&&v(T.emissiveMap.channel),metalnessMapUv:wt&&v(T.metalnessMap.channel),roughnessMapUv:R&&v(T.roughnessMap.channel),anisotropyMapUv:Mt&&v(T.anisotropyMap.channel),clearcoatMapUv:Tt&&v(T.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&v(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&v(T.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&v(T.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&v(T.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&v(T.sheenRoughnessMap.channel),specularMapUv:re&&v(T.specularMap.channel),specularColorMapUv:Kt&&v(T.specularColorMap.channel),specularIntensityMapUv:le&&v(T.specularIntensityMap.channel),transmissionMapUv:F&&v(T.transmissionMap.channel),thicknessMapUv:St&&v(T.thicknessMap.channel),alphaMapUv:ot&&v(T.alphaMap.channel),vertexTangents:!!et.attributes.tangent&&(Rt||E),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!et.attributes.uv&&(ae||ot),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ot,skinning:z.isSkinnedMesh===!0,morphTargets:et.morphAttributes.position!==void 0,morphNormals:et.morphAttributes.normal!==void 0,morphColors:et.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:qt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:ae&&T.map.isVideoTexture===!0&&ue.getTransfer(T.map.colorSpace)===ve,decodeVideoTextureEmissive:Xt&&T.emissiveMap.isVideoTexture===!0&&ue.getTransfer(T.emissiveMap.colorSpace)===ve,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===pn,flipSided:T.side===je,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:J&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&T.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function g(T){let S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)S.push(L),S.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(b(S,T),_(S,T),S.push(i.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function b(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function _(T,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let S=p[T.type],L;if(S){let H=ti[S];L=gn.clone(H.uniforms)}else L=T.uniforms;return L}function P(T,S){let L;for(let H=0,z=u.length;H<z;H++){let G=u[H];if(G.cacheKey===S){L=G,++L.usedTimes;break}}return L===void 0&&(L=new L1(i,S,T,r),u.push(L)),L}function A(T){if(--T.usedTimes===0){let S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function C(T){l.remove(T)}function D(){l.dispose()}return{getParameters:x,getProgramCacheKey:g,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:D}}function O1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ou(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,m,p,v,x){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:m,groupOrder:p,renderOrder:f.renderOrder,z:v,group:x},i[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=m,g.groupOrder=p,g.renderOrder=f.renderOrder,g.z=v,g.group=x),t++,g}function a(f,d,m,p,v,x){let g=o(f,d,m,p,v,x);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):e.push(g)}function l(f,d,m,p,v,x){let g=o(f,d,m,p,v,x);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function c(f,d){e.length>1&&e.sort(f||F1),n.length>1&&n.sort(d||Nu),s.length>1&&s.sort(d||Nu)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function B1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Ou,i.set(n,[o])):s>=r.length?(o=new Ou,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function k1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new te};break;case"SpotLight":e={position:new I,direction:new I,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var H1=0;function V1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G1(i){let t=new k1,e=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new de,o=new de;function a(c){let u=0,f=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let m=0,p=0,v=0,x=0,g=0,b=0,_=0,y=0,P=0,A=0,C=0;c.sort(V1);for(let T=0,S=c.length;T<S;T++){let L=c[T],H=L.color,z=L.intensity,G=L.distance,et=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=H.r*z,f+=H.g*z,d+=H.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);C++}else if(L.isDirectionalLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,W=e.get(L);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=L.shadow.matrix,b++}n.directional[m]=q,m++}else if(L.isSpotLight){let q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(H).multiplyScalar(z),q.distance=G,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[v]=q;let nt=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,nt.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=nt.matrix,L.castShadow){let W=e.get(L);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=et,y++}v++}else if(L.isRectAreaLight){let q=t.get(L);q.color.copy(H).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=q,x++}else if(L.isPointLight){let q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let nt=L.shadow,W=e.get(L);W.shadowIntensity=nt.intensity,W.shadowBias=nt.bias,W.shadowNormalBias=nt.normalBias,W.shadowRadius=nt.radius,W.shadowMapSize=nt.mapSize,W.shadowCameraNear=nt.camera.near,W.shadowCameraFar=nt.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=q,p++}else if(L.isHemisphereLight){let q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[g]=q,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let D=n.hash;(D.directionalLength!==m||D.pointLength!==p||D.spotLength!==v||D.rectAreaLength!==x||D.hemiLength!==g||D.numDirectionalShadows!==b||D.numPointShadows!==_||D.numSpotShadows!==y||D.numSpotMaps!==P||D.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=m,D.pointLength=p,D.spotLength=v,D.rectAreaLength=x,D.hemiLength=g,D.numDirectionalShadows=b,D.numPointShadows=_,D.numSpotShadows=y,D.numSpotMaps=P,D.numLightProbes=C,n.version=H1++)}function l(c,u){let f=0,d=0,m=0,p=0,v=0,x=u.matrixWorldInverse;for(let g=0,b=c.length;g<b;g++){let _=c[g];if(_.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(_.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function Fu(i){let t=new G1(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function W1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Fu(i),t.set(s,[a])):r>=o.length?(a=new Fu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ic=class extends Bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Dc=class extends Bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q1(i,t,e){let n=new Xr,s=new Q,r=new Q,o=new be,a=new Ic({depthPacking:Bd}),l=new Dc,c={},u=e.maxTextureSize,f={[Ni]:je,[je]:Ni,[pn]:pn},d=new Ce({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:X1,fragmentShader:Y1}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let g=this.type;this.render=function(A,C,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let T=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),H=i.state;H.setBlending(He),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=g!==ui&&this.type===ui,G=g===ui&&this.type!==ui;for(let et=0,q=A.length;et<q;et++){let nt=A[et],W=nt.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ft=W.getFrameExtents();if(s.multiply(ft),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ft.x),s.x=r.x*ft.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ft.y),s.y=r.y*ft.y,W.mapSize.y=r.y)),W.map===null||z===!0||G===!0){let vt=this.type!==ui?{minFilter:Ve,magFilter:Ve}:{};W.map!==null&&W.map.dispose(),W.map=new Ge(s.x,s.y,vt),W.map.texture.name=nt.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let Et=W.getViewportCount();for(let vt=0;vt<Et;vt++){let qt=W.getViewport(vt);o.set(r.x*qt.x,r.y*qt.y,r.x*qt.z,r.y*qt.w),H.viewport(o),W.updateMatrices(nt,vt),n=W.getFrustum(),y(C,D,W.camera,nt,this.type)}W.isPointLightShadow!==!0&&this.type===ui&&b(W,D),W.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(T,S,L)};function b(A,C){let D=t.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ge(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,D,d,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,D,m,v,null)}function _(A,C,D,T){let S=null,L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=S.uuid,z=C.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let et=G[z];et===void 0&&(et=S.clone(),G[z]=et,C.addEventListener("dispose",P)),S=et}if(S.visible=C.visible,S.wireframe=C.wireframe,T===ui?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=i.properties.get(S);H.light=D}return S}function y(A,C,D,T,S){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===ui)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let z=t.update(A),G=A.material;if(Array.isArray(G)){let et=z.groups;for(let q=0,nt=et.length;q<nt;q++){let W=et[q],ft=G[W.materialIndex];if(ft&&ft.visible){let Et=_(A,ft,T,S);A.onBeforeShadow(i,A,C,D,z,Et,W),i.renderBufferDirect(D,null,z,Et,A,W),A.onAfterShadow(i,A,C,D,z,Et,W)}}}else if(G.visible){let et=_(A,G,T,S);A.onBeforeShadow(i,A,C,D,z,et,null),i.renderBufferDirect(D,null,z,et,A,null),A.onAfterShadow(i,A,C,D,z,et,null)}}let H=A.children;for(let z=0,G=H.length;z<G;z++)y(H[z],C,D,T,S)}function P(A){A.target.removeEventListener("dispose",P);for(let D in c){let T=c[D],S=A.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}var Z1={[kl]:zl,[Hl]:Wl,[Vl]:Xl,[Js]:Gl,[zl]:kl,[Wl]:Hl,[Xl]:Vl,[Gl]:Js};function j1(i,t){function e(){let F=!1,St=new be,Z=null,ot=new be(0,0,0,0);return{setMask:function(N){Z!==N&&!F&&(i.colorMask(N,N,N,N),Z=N)},setLocked:function(N){F=N},setClear:function(N,O,J,xt,kt){kt===!0&&(N*=xt,O*=xt,J*=xt),St.set(N,O,J,xt),ot.equals(St)===!1&&(i.clearColor(N,O,J,xt),ot.copy(St))},reset:function(){F=!1,Z=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,St=!1,Z=null,ot=null,N=null;return{setReversed:function(O){if(St!==O){let J=t.get("EXT_clip_control");St?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);let xt=N;N=null,this.setClear(xt)}St=O},getReversed:function(){return St},setTest:function(O){O?yt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(O){Z!==O&&!F&&(i.depthMask(O),Z=O)},setFunc:function(O){if(St&&(O=Z1[O]),ot!==O){switch(O){case kl:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Hl:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Vl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Wl:i.depthFunc(i.GREATER);break;case Xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=O}},setLocked:function(O){F=O},setClear:function(O){N!==O&&(St&&(O=1-O),i.clearDepth(O),N=O)},reset:function(){F=!1,Z=null,ot=null,N=null,St=!1}}}function s(){let F=!1,St=null,Z=null,ot=null,N=null,O=null,J=null,xt=null,kt=null;return{setTest:function(Zt){F||(Zt?yt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Zt){St!==Zt&&!F&&(i.stencilMask(Zt),St=Zt)},setFunc:function(Zt,Ae,Oe){(Z!==Zt||ot!==Ae||N!==Oe)&&(i.stencilFunc(Zt,Ae,Oe),Z=Zt,ot=Ae,N=Oe)},setOp:function(Zt,Ae,Oe){(O!==Zt||J!==Ae||xt!==Oe)&&(i.stencilOp(Zt,Ae,Oe),O=Zt,J=Ae,xt=Oe)},setLocked:function(Zt){F=Zt},setClear:function(Zt){kt!==Zt&&(i.clearStencil(Zt),kt=Zt)},reset:function(){F=!1,St=null,Z=null,ot=null,N=null,O=null,J=null,xt=null,kt=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,m=[],p=null,v=!1,x=null,g=null,b=null,_=null,y=null,P=null,A=null,C=new te(0,0,0),D=0,T=!1,S=null,L=null,H=null,z=null,G=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=nt>=2);let ft=null,Et={},vt=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),se=new be().fromArray(vt),j=new be().fromArray(qt);function mt(F,St,Z,ot){let N=new Uint8Array(4),O=i.createTexture();i.bindTexture(F,O),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<Z;J++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(St+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return O}let Lt={};Lt[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Js),dt(!1),Rt(Bh),yt(i.CULL_FACE),U(He);function yt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Ot(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Wt(F,St){return f[F]!==St?(i.bindFramebuffer(F,St),f[F]=St,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Bt(F,St){let Z=m,ot=!1;if(F){Z=d.get(St),Z===void 0&&(Z=[],d.set(St,Z));let N=F.textures;if(Z.length!==N.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let O=0,J=N.length;O<J;O++)Z[O]=i.COLOR_ATTACHMENT0+O;Z.length=N.length,ot=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Z)}function ae(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let it={[Un]:i.FUNC_ADD,[yd]:i.FUNC_SUBTRACT,[_d]:i.FUNC_REVERSE_SUBTRACT};it[bd]=i.MIN,it[Md]=i.MAX;let gt={[ur]:i.ZERO,[Sd]:i.ONE,[Ed]:i.SRC_COLOR,[Fl]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Ta]:i.DST_COLOR,[Ea]:i.DST_ALPHA,[Td]:i.ONE_MINUS_SRC_COLOR,[Bl]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Dd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,St,Z,ot,N,O,J,xt,kt,Zt){if(F===He){v===!0&&(Ot(i.BLEND),v=!1);return}if(v===!1&&(yt(i.BLEND),v=!0),F!==nh){if(F!==x||Zt!==T){if((g!==Un||y!==Un)&&(i.blendEquation(i.FUNC_ADD),g=Un,y=Un),Zt)switch(F){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,_=null,P=null,A=null,C.set(0,0,0),D=0,x=F,T=Zt}return}N=N||St,O=O||Z,J=J||ot,(St!==g||N!==y)&&(i.blendEquationSeparate(it[St],it[N]),g=St,y=N),(Z!==b||ot!==_||O!==P||J!==A)&&(i.blendFuncSeparate(gt[Z],gt[ot],gt[O],gt[J]),b=Z,_=ot,P=O,A=J),(xt.equals(C)===!1||kt!==D)&&(i.blendColor(xt.r,xt.g,xt.b,kt),C.copy(xt),D=kt),x=F,T=!1}function Nt(F,St){F.side===pn?Ot(i.CULL_FACE):yt(i.CULL_FACE);let Z=F.side===je;St&&(Z=!Z),dt(Z),F.blending===Ys&&F.transparent===!1?U(He):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ot=F.stencilWrite;a.setTest(ot),ot&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Xt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function Rt(F){F!==xd?(yt(i.CULL_FACE),F!==L&&(F===Bh?i.cullFace(i.BACK):F===vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),L=F}function _t(F){F!==H&&(q&&i.lineWidth(F),H=F)}function Xt(F,St,Z){F?(yt(i.POLYGON_OFFSET_FILL),(z!==St||G!==Z)&&(i.polygonOffset(St,Z),z=St,G=Z)):Ot(i.POLYGON_OFFSET_FILL)}function wt(F){F?yt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+et-1),ft!==F&&(i.activeTexture(F),ft=F)}function E(F,St,Z){Z===void 0&&(ft===null?Z=i.TEXTURE0+et-1:Z=ft);let ot=Et[Z];ot===void 0&&(ot={type:void 0,texture:void 0},Et[Z]=ot),(ot.type!==F||ot.texture!==St)&&(ft!==Z&&(i.activeTexture(Z),ft=Z),i.bindTexture(F,St||Lt[F]),ot.type=F,ot.texture=St)}function V(){let F=Et[ft];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Jt(F){se.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),se.copy(F))}function Ct(F){j.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function re(F,St){let Z=c.get(St);Z===void 0&&(Z=new WeakMap,c.set(St,Z));let ot=Z.get(F);ot===void 0&&(ot=i.getUniformBlockIndex(St,F.name),Z.set(F,ot))}function Kt(F,St){let ot=c.get(St).get(F);l.get(St)!==ot&&(i.uniformBlockBinding(St,ot,F.__bindingPointIndex),l.set(St,ot))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ft=null,Et={},f={},d=new WeakMap,m=[],p=null,v=!1,x=null,g=null,b=null,_=null,y=null,P=null,A=null,C=new te(0,0,0),D=0,T=!1,S=null,L=null,H=null,z=null,G=null,se.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Ot,bindFramebuffer:Wt,drawBuffers:Bt,useProgram:ae,setBlending:U,setMaterial:Nt,setFlipSided:dt,setCullFace:Rt,setLineWidth:_t,setPolygonOffset:Xt,setScissorTest:wt,activeTexture:R,bindTexture:E,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:rt,texImage2D:Ut,texImage3D:Yt,updateUBOMapping:re,uniformBlockBinding:Kt,texStorage2D:$t,texStorage3D:pt,texSubImage2D:K,texSubImage3D:It,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Tt,scissor:Jt,viewport:Ct,reset:le}}function Bu(i,t,e,n){let s=J1(n);switch(e){case ef:return i*t;case sf:return i*t;case rf:return i*t*2;case of:return i*t/s.components*s.byteLength;case uh:return i*t/s.components*s.byteLength;case af:return i*t*2/s.components*s.byteLength;case fh:return i*t*2/s.components*s.byteLength;case nf:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case dh:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(i,16)*Math.max(t,8)/4;case jl:case Kl:return Math.max(i,8)*Math.max(t,8)/2;case $l:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lf:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yc:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case Zn:case Qu:return{byteLength:1,components:1};case kr:case $u:case ln:return{byteLength:2,components:1};case ch:case hh:return{byteLength:2,components:4};case as:case lh:case di:return{byteLength:4,components:1};case tf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function K1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,E){return m?new OffscreenCanvas(R,E):Qo("canvas")}function v(R,E,V){let $=1,rt=wt(R);if((rt.width>V||rt.height>V)&&($=V/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor($*rt.width),It=Math.floor($*rt.height);f===void 0&&(f=p(K,It));let Mt=E?p(K,It):f;return Mt.width=K,Mt.height=It,Mt.getContext("2d").drawImage(R,0,0,K,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+It+")."),Mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function x(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,E,V,$,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=E;if(E===i.RED&&(V===i.FLOAT&&(K=i.R32F),V===i.HALF_FLOAT&&(K=i.R16F),V===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.R8UI),V===i.UNSIGNED_SHORT&&(K=i.R16UI),V===i.UNSIGNED_INT&&(K=i.R32UI),V===i.BYTE&&(K=i.R8I),V===i.SHORT&&(K=i.R16I),V===i.INT&&(K=i.R32I)),E===i.RG&&(V===i.FLOAT&&(K=i.RG32F),V===i.HALF_FLOAT&&(K=i.RG16F),V===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RG8UI),V===i.UNSIGNED_SHORT&&(K=i.RG16UI),V===i.UNSIGNED_INT&&(K=i.RG32UI),V===i.BYTE&&(K=i.RG8I),V===i.SHORT&&(K=i.RG16I),V===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGB8UI),V===i.UNSIGNED_SHORT&&(K=i.RGB16UI),V===i.UNSIGNED_INT&&(K=i.RGB32UI),V===i.BYTE&&(K=i.RGB8I),V===i.SHORT&&(K=i.RGB16I),V===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),V===i.UNSIGNED_INT&&(K=i.RGBA32UI),V===i.BYTE&&(K=i.RGBA8I),V===i.SHORT&&(K=i.RGBA16I),V===i.INT&&(K=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),E===i.RGBA){let It=rt?Aa:ue.getTransfer($);V===i.FLOAT&&(K=i.RGBA32F),V===i.HALF_FLOAT&&(K=i.RGBA16F),V===i.UNSIGNED_BYTE&&(K=It===ve?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function y(R,E){let V;return R?E===null||E===as||E===Oi?V=i.DEPTH24_STENCIL8:E===di?V=i.DEPTH32F_STENCIL8:E===kr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===Oi?V=i.DEPTH_COMPONENT24:E===di?V=i.DEPTH_COMPONENT32F:E===kr&&(V=i.DEPTH_COMPONENT16),V}function P(R,E){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==Nn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function A(R){let E=R.target;E.removeEventListener("dispose",A),D(E),E.isVideoTexture&&u.delete(E)}function C(R){let E=R.target;E.removeEventListener("dispose",C),S(E)}function D(R){let E=n.get(R);if(E.__webglInit===void 0)return;let V=R.source,$=d.get(V);if($){let rt=$[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(R),Object.keys($).length===0&&d.delete(V)}n.remove(R)}function T(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let V=R.source,$=d.get(V);delete $[E.__cacheKey],o.memory.textures--}function S(R){let E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let rt=0;rt<E.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)i.deleteFramebuffer(E.__webglFramebuffer[$]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=R.textures;for(let $=0,rt=V.length;$<rt;$++){let K=n.get(V[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(R)}let L=0;function H(){L=0}function z(){let R=L;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function G(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function et(R,E){let V=n.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,R,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function q(R,E){let V=n.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function nt(R,E){let V=n.get(R);if(R.version>0&&V.__version!==R.version){j(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function W(R,E){let V=n.get(R);if(R.version>0&&V.__version!==R.version){mt(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let ft={[qn]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[Zl]:i.MIRRORED_REPEAT},Et={[Ve]:i.NEAREST,[Od]:i.NEAREST_MIPMAP_NEAREST,[_o]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[sl]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},vt={[zd]:i.NEVER,[Yd]:i.ALWAYS,[Hd]:i.LESS,[cf]:i.LEQUAL,[Vd]:i.EQUAL,[Xd]:i.GEQUAL,[Gd]:i.GREATER,[Wd]:i.NOTEQUAL};function qt(R,E){if(E.type===di&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Nn||E.magFilter===sl||E.magFilter===_o||E.magFilter===fi||E.minFilter===Nn||E.minFilter===sl||E.minFilter===_o||E.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ft[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ft[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ft[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Et[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Et[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ve||E.minFilter!==_o&&E.minFilter!==fi||E.type===di&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function se(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",A));let $=E.source,rt=d.get($);rt===void 0&&(rt={},d.set($,rt));let K=G(E);if(K!==R.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[K].usedTimes++;let It=rt[R.__cacheKey];It!==void 0&&(rt[R.__cacheKey].usedTimes--,It.usedTimes===0&&T(E)),R.__cacheKey=K,R.__webglTexture=rt[K].texture}return V}function j(R,E,V){let $=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&($=i.TEXTURE_3D);let rt=se(R,E),K=E.source;e.bindTexture($,R.__webglTexture,i.TEXTURE0+V);let It=n.get(K);if(K.version!==It.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let Mt=ue.getPrimaries(ue.workingColorSpace),Tt=E.colorSpace===Li?null:ue.getPrimaries(E.colorSpace),$t=E.colorSpace===Li||Mt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let pt=v(E.image,!1,s.maxTextureSize);pt=Xt(E,pt);let Ut=r.convert(E.format,E.colorSpace),Yt=r.convert(E.type),Jt=_(E.internalFormat,Ut,Yt,E.colorSpace,E.isVideoTexture);qt($,E);let Ct,re=E.mipmaps,Kt=E.isVideoTexture!==!0,le=It.__version===void 0||rt===!0,F=K.dataReady,St=P(E,pt);if(E.isDepthTexture)Jt=y(E.format===Fi,E.type),le&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Jt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,pt.width,pt.height,0,Ut,Yt,null));else if(E.isDataTexture)if(re.length>0){Kt&&le&&e.texStorage2D(i.TEXTURE_2D,St,Jt,re[0].width,re[0].height);for(let Z=0,ot=re.length;Z<ot;Z++)Ct=re[Z],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Ut,Yt,Ct.data):e.texImage2D(i.TEXTURE_2D,Z,Jt,Ct.width,Ct.height,0,Ut,Yt,Ct.data);E.generateMipmaps=!1}else Kt?(le&&e.texStorage2D(i.TEXTURE_2D,St,Jt,pt.width,pt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Ut,Yt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,pt.width,pt.height,0,Ut,Yt,pt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Kt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Jt,re[0].width,re[0].height,pt.depth);for(let Z=0,ot=re.length;Z<ot;Z++)if(Ct=re[Z],E.format!==An)if(Ut!==null)if(Kt){if(F)if(E.layerUpdates.size>0){let N=Bu(Ct.width,Ct.height,E.format,E.type);for(let O of E.layerUpdates){let J=Ct.data.subarray(O*N/Ct.data.BYTES_PER_ELEMENT,(O+1)*N/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,O,Ct.width,Ct.height,1,Ut,J)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,pt.depth,Ut,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Jt,Ct.width,Ct.height,pt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Ct.width,Ct.height,pt.depth,Ut,Yt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Jt,Ct.width,Ct.height,pt.depth,0,Ut,Yt,Ct.data)}else{Kt&&le&&e.texStorage2D(i.TEXTURE_2D,St,Jt,re[0].width,re[0].height);for(let Z=0,ot=re.length;Z<ot;Z++)Ct=re[Z],E.format!==An?Ut!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Ut,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Jt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ct.width,Ct.height,Ut,Yt,Ct.data):e.texImage2D(i.TEXTURE_2D,Z,Jt,Ct.width,Ct.height,0,Ut,Yt,Ct.data)}else if(E.isDataArrayTexture)if(Kt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Jt,pt.width,pt.height,pt.depth),F)if(E.layerUpdates.size>0){let Z=Bu(pt.width,pt.height,E.format,E.type);for(let ot of E.layerUpdates){let N=pt.data.subarray(ot*Z/pt.data.BYTES_PER_ELEMENT,(ot+1)*Z/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,Ut,Yt,N)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ut,Yt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,pt.width,pt.height,pt.depth,0,Ut,Yt,pt.data);else if(E.isData3DTexture)Kt?(le&&e.texStorage3D(i.TEXTURE_3D,St,Jt,pt.width,pt.height,pt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ut,Yt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,pt.width,pt.height,pt.depth,0,Ut,Yt,pt.data);else if(E.isFramebufferTexture){if(le)if(Kt)e.texStorage2D(i.TEXTURE_2D,St,Jt,pt.width,pt.height);else{let Z=pt.width,ot=pt.height;for(let N=0;N<St;N++)e.texImage2D(i.TEXTURE_2D,N,Jt,Z,ot,0,Ut,Yt,null),Z>>=1,ot>>=1}}else if(re.length>0){if(Kt&&le){let Z=wt(re[0]);e.texStorage2D(i.TEXTURE_2D,St,Jt,Z.width,Z.height)}for(let Z=0,ot=re.length;Z<ot;Z++)Ct=re[Z],Kt?F&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ut,Yt,Ct):e.texImage2D(i.TEXTURE_2D,Z,Jt,Ut,Yt,Ct);E.generateMipmaps=!1}else if(Kt){if(le){let Z=wt(pt);e.texStorage2D(i.TEXTURE_2D,St,Jt,Z.width,Z.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Yt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,Ut,Yt,pt);x(E)&&g($),It.__version=K.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function mt(R,E,V){if(E.image.length!==6)return;let $=se(R,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let K=n.get(rt);if(rt.version!==K.__version||$===!0){e.activeTexture(i.TEXTURE0+V);let It=ue.getPrimaries(ue.workingColorSpace),Mt=E.colorSpace===Li?null:ue.getPrimaries(E.colorSpace),Tt=E.colorSpace===Li||It===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let $t=E.isCompressedTexture||E.image[0].isCompressedTexture,pt=E.image[0]&&E.image[0].isDataTexture,Ut=[];for(let ot=0;ot<6;ot++)!$t&&!pt?Ut[ot]=v(E.image[ot],!0,s.maxCubemapSize):Ut[ot]=pt?E.image[ot].image:E.image[ot],Ut[ot]=Xt(E,Ut[ot]);let Yt=Ut[0],Jt=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),re=_(E.internalFormat,Jt,Ct,E.colorSpace),Kt=E.isVideoTexture!==!0,le=K.__version===void 0||$===!0,F=rt.dataReady,St=P(E,Yt);qt(i.TEXTURE_CUBE_MAP,E);let Z;if($t){Kt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,re,Yt.width,Yt.height);for(let ot=0;ot<6;ot++){Z=Ut[ot].mipmaps;for(let N=0;N<Z.length;N++){let O=Z[N];E.format!==An?Jt!==null?Kt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N,0,0,O.width,O.height,Jt,O.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N,re,O.width,O.height,0,O.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N,0,0,O.width,O.height,Jt,Ct,O.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N,re,O.width,O.height,0,Jt,Ct,O.data)}}}else{if(Z=E.mipmaps,Kt&&le){Z.length>0&&St++;let ot=wt(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,re,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut[ot].width,Ut[ot].height,Jt,Ct,Ut[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,re,Ut[ot].width,Ut[ot].height,0,Jt,Ct,Ut[ot].data);for(let N=0;N<Z.length;N++){let J=Z[N].image[ot].image;Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N+1,0,0,J.width,J.height,Jt,Ct,J.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N+1,re,J.width,J.height,0,Jt,Ct,J.data)}}else{Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Jt,Ct,Ut[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,re,Jt,Ct,Ut[ot]);for(let N=0;N<Z.length;N++){let O=Z[N];Kt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N+1,0,0,Jt,Ct,O.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,N+1,re,Jt,Ct,O.image[ot])}}}x(E)&&g(i.TEXTURE_CUBE_MAP),K.__version=rt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Lt(R,E,V,$,rt,K){let It=r.convert(V.format,V.colorSpace),Mt=r.convert(V.type),Tt=_(V.internalFormat,It,Mt,V.colorSpace),$t=n.get(E),pt=n.get(V);if(pt.__renderTarget=E,!$t.__hasExternalTextures){let Ut=Math.max(1,E.width>>K),Yt=Math.max(1,E.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Tt,Ut,Yt,E.depth,0,It,Mt,null):e.texImage2D(rt,K,Tt,Ut,Yt,0,It,Mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,pt.__webglTexture,0,dt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,pt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let $=E.depthTexture,rt=$&&$.isDepthTexture?$.type:null,K=y(E.stencilBuffer,rt),It=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=dt(E);Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,K,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,R)}else{let $=E.textures;for(let rt=0;rt<$.length;rt++){let K=$[rt],It=r.convert(K.format,K.colorSpace),Mt=r.convert(K.type),Tt=_(K.internalFormat,It,Mt,K.colorSpace),$t=dt(E);V&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,Tt,E.width,E.height):Rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,Tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(E.depthTexture);$.__renderTarget=E,(!$.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),et(E.depthTexture,0);let rt=$.__webglTexture,K=dt(E);if(E.depthTexture.format===qs)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===Fi)Rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Wt(R){let E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),$){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=$}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ot(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[$]),E.__webglDepthbuffer[$]===void 0)E.__webglDepthbuffer[$]=i.createRenderbuffer(),yt(E.__webglDepthbuffer[$],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),yt(E.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(R,E,V){let $=n.get(R);E!==void 0&&Lt($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Wt(R)}function ae(R){let E=R.texture,V=n.get(R),$=n.get(E);R.addEventListener("dispose",C);let rt=R.textures,K=R.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=E.version,o.memory.textures++),K){V.__webglFramebuffer=[];for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Mt]=[];for(let Tt=0;Tt<E.mipmaps.length;Tt++)V.__webglFramebuffer[Mt][Tt]=i.createFramebuffer()}else V.__webglFramebuffer[Mt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Mt=0;Mt<E.mipmaps.length;Mt++)V.__webglFramebuffer[Mt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(It)for(let Mt=0,Tt=rt.length;Mt<Tt;Mt++){let $t=n.get(rt[Mt]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Rt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Mt=0;Mt<rt.length;Mt++){let Tt=rt[Mt];V.__webglColorRenderbuffer[Mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt]);let $t=r.convert(Tt.format,Tt.colorSpace),pt=r.convert(Tt.type),Ut=_(Tt.internalFormat,$t,pt,Tt.colorSpace,R.isXRRenderTarget===!0),Yt=dt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Ut,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),yt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),qt(i.TEXTURE_CUBE_MAP,E);for(let Mt=0;Mt<6;Mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)Lt(V.__webglFramebuffer[Mt][Tt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,Tt);else Lt(V.__webglFramebuffer[Mt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0);x(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let Mt=0,Tt=rt.length;Mt<Tt;Mt++){let $t=rt[Mt],pt=n.get($t);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),qt(i.TEXTURE_2D,$t),Lt(V.__webglFramebuffer,R,$t,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,0),x($t)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let Mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,$.__webglTexture),qt(Mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Tt=0;Tt<E.mipmaps.length;Tt++)Lt(V.__webglFramebuffer[Tt],R,E,i.COLOR_ATTACHMENT0,Mt,Tt);else Lt(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,Mt,0);x(E)&&g(Mt),e.unbindTexture()}R.depthBuffer&&Wt(R)}function it(R){let E=R.textures;for(let V=0,$=E.length;V<$;V++){let rt=E[V];if(x(rt)){let K=b(R),It=n.get(rt).__webglTexture;e.bindTexture(K,It),g(K),e.unbindTexture()}}}let gt=[],U=[];function Nt(R){if(R.samples>0){if(Rt(R)===!1){let E=R.textures,V=R.width,$=R.height,rt=i.COLOR_BUFFER_BIT,K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(R),Mt=E.length>1;if(Mt)for(let Tt=0;Tt<E.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Tt=0;Tt<E.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let $t=n.get(E[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,V,$,0,0,V,$,rt,i.NEAREST),l===!0&&(gt.length=0,U.length=0,gt.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(gt.push(K),U.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Mt)for(let Tt=0;Tt<E.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Tt]);let $t=n.get(E[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function Rt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function _t(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function Xt(R,E){let V=R.colorSpace,$=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==fr&&V!==Li&&(ue.getTransfer(V)===ve?($!==An||rt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=et,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=W,this.rebindTextures=Bt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Rt}function Q1(i,t){function e(n,s=Li){let r,o=ue.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.BYTE;if(n===$u)return i.SHORT;if(n===kr)return i.UNSIGNED_SHORT;if(n===lh)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===nf)return i.RGB;if(n===An)return i.RGBA;if(n===sf)return i.LUMINANCE;if(n===rf)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===of)return i.RED;if(n===uh)return i.RED_INTEGER;if(n===af)return i.RG;if(n===fh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Jl||n===Kl||n===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$l||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$l||n===tc)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ec)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===gc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lf||n===vc||n===yc||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Lc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ei=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$1={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,p=.005;c.inputState.pinching&&d>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ce({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,p=null,v=new Uc,x=e.getContextAttributes(),g=null,b=null,_=[],y=[],P=new Q,A=null,C=new an;C.viewport=new be;let D=new an;D.viewport=new be;let T=[C,D],S=new Lc,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let mt=_[j];return mt===void 0&&(mt=new Nr,_[j]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(j){let mt=_[j];return mt===void 0&&(mt=new Nr,_[j]=mt),mt.getGripSpace()},this.getHand=function(j){let mt=_[j];return mt===void 0&&(mt=new Nr,_[j]=mt),mt.getHandSpace()};function z(j){let mt=y.indexOf(j.inputSource);if(mt===-1)return;let Lt=_[mt];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||o),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",et);for(let j=0;j<_.length;j++){let mt=y[j];mt!==null&&(y[j]=null,_[j].disconnect(mt))}L=null,H=null,v.reset(),t.setRenderTarget(g),m=null,d=null,f=null,s=null,b=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",et),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ge(m.framebufferWidth,m.framebufferHeight,{format:An,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let mt=null,Lt=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=x.stencil?Fi:qs,Lt=x.stencil?Oi:as);let Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Ot),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Ge(d.textureWidth,d.textureHeight,{format:An,type:Zn,depthTexture:new sr(d.textureWidth,d.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function et(j){for(let mt=0;mt<j.removed.length;mt++){let Lt=j.removed[mt],yt=y.indexOf(Lt);yt>=0&&(y[yt]=null,_[yt].disconnect(Lt))}for(let mt=0;mt<j.added.length;mt++){let Lt=j.added[mt],yt=y.indexOf(Lt);if(yt===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=y.length){y.push(Lt),yt=Wt;break}else if(y[Wt]===null){y[Wt]=Lt,yt=Wt;break}if(yt===-1)break}let Ot=_[yt];Ot&&Ot.connect(Lt)}}let q=new I,nt=new I;function W(j,mt,Lt){q.setFromMatrixPosition(mt.matrixWorld),nt.setFromMatrixPosition(Lt.matrixWorld);let yt=q.distanceTo(nt),Ot=mt.projectionMatrix.elements,Wt=Lt.projectionMatrix.elements,Bt=Ot[14]/(Ot[10]-1),ae=Ot[14]/(Ot[10]+1),it=(Ot[9]+1)/Ot[5],gt=(Ot[9]-1)/Ot[5],U=(Ot[8]-1)/Ot[0],Nt=(Wt[8]+1)/Wt[0],dt=Bt*U,Rt=Bt*Nt,_t=yt/(-U+Nt),Xt=_t*-U;if(mt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Xt),j.translateZ(_t),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ot[10]===-1)j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse);else{let wt=Bt+_t,R=ae+_t,E=dt-Xt,V=Rt+(yt-Xt),$=it*ae/R*wt,rt=gt*ae/R*wt;j.projectionMatrix.makePerspective(E,V,$,rt,wt,R),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ft(j,mt){mt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(mt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let mt=j.near,Lt=j.far;v.texture!==null&&(v.depthNear>0&&(mt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),S.near=D.near=C.near=mt,S.far=D.far=C.far=Lt,(L!==S.near||H!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,H=S.far),C.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,S.layers.mask=C.layers.mask|D.layers.mask;let yt=j.parent,Ot=S.cameras;ft(S,yt);for(let Wt=0;Wt<Ot.length;Wt++)ft(Ot[Wt],yt);Ot.length===2?W(S,C,D):S.projectionMatrix.copy(C.projectionMatrix),Et(j,S,yt)};function Et(j,mt,Lt){Lt===null?j.matrix.copy(mt.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(mt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(mt.projectionMatrix),j.projectionMatrixInverse.copy(mt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=zr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let vt=null;function qt(j,mt){if(u=mt.getViewerPose(c||o),p=mt,u!==null){let Lt=u.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let yt=!1;Lt.length!==S.cameras.length&&(S.cameras.length=0,yt=!0);for(let Wt=0;Wt<Lt.length;Wt++){let Bt=Lt[Wt],ae=null;if(m!==null)ae=m.getViewport(Bt);else{let gt=f.getViewSubImage(d,Bt);ae=gt.viewport,Wt===0&&(t.setRenderTargetTextures(b,gt.colorTexture,d.ignoreDepthValues?void 0:gt.depthStencilTexture),t.setRenderTarget(b))}let it=T[Wt];it===void 0&&(it=new an,it.layers.enable(Wt),it.viewport=new be,T[Wt]=it),it.matrix.fromArray(Bt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Bt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(S.matrix.copy(it.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),yt===!0&&S.cameras.push(it)}let Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){let Wt=f.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&v.init(t,Wt,s.renderState)}}for(let Lt=0;Lt<_.length;Lt++){let yt=y[Lt],Ot=_[Lt];yt!==null&&Ot!==void 0&&Ot.update(yt,mt,c||o)}vt&&vt(j,mt),mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:mt}),p=null}let se=new df;se.setAnimationLoop(qt),this.setAnimationLoop=function(j){vt=j},this.dispose=function(){}}},ns=new ni,n2=new de;function i2(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,ff(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function s(x,g,b,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g)):g.isMeshStandardMaterial?(r(x,g),d(x,g),g.isMeshPhysicalMaterial&&m(x,g,y)):g.isMeshMatcapMaterial?(r(x,g),p(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,b,_):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===je&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===je&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let b=t.get(g),_=b.envMap,y=b.envMapRotation;_&&(x.envMap.value=_,ns.copy(y),ns.x*=-1,ns.y*=-1,ns.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),x.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(ns)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,b,_){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*b,x.scale.value=_*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function d(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function m(x,g,b){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,g){g.matcap&&(x.matcap.value=g.matcap)}function v(x,g){let b=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,_){let y=_.program;n.uniformBlockBinding(b,y)}function c(b,_){let y=s[b.id];y===void 0&&(p(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",x));let P=_.program;n.updateUBOMapping(b,P);let A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function u(b){let _=f();b.__bindingPointIndex=_;let y=i.createBuffer(),P=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let _=s[b.id],y=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,C=y.length;A<C;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,S=D.length;T<S;T++){let L=D[T];if(m(L,A,T,P)===!0){let H=L.__offset,z=Array.isArray(L.value)?L.value:[L.value],G=0;for(let et=0;et<z.length;et++){let q=z[et],nt=v(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,H+G,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,_,y,P){let A=b.value,C=_+"_"+y;if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:P[C]=A.clone(),!0;{let D=P[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function p(b){let _=b.uniforms,y=0,P=16;for(let C=0,D=_.length;C<D;C++){let T=Array.isArray(_[C])?_[C]:[_[C]];for(let S=0,L=T.length;S<L;S++){let H=T[S],z=Array.isArray(H.value)?H.value:[H.value];for(let G=0,et=z.length;G<et;G++){let q=z[G],nt=v(q),W=y%P,ft=W%nt.boundary,Et=W+ft;y+=ft,Et!==0&&P-Et<nt.storage&&(y+=P-Et),H.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=nt.storage}}}let A=y%P;return A>0&&(y+=P-A),b.__size=y,b.__cache={},this}function v(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function x(b){let _=b.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var ra=class{constructor(t={}){let{canvas:e=c0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,b=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Ui,this.toneMappingExposure=1;let y=this,P=!1,A=0,C=0,D=null,T=-1,S=null,L=new be,H=new be,z=null,G=new te(0),et=0,q=e.width,nt=e.height,W=1,ft=null,Et=null,vt=new be(0,0,q,nt),qt=new be(0,0,q,nt),se=!1,j=new Xr,mt=!1,Lt=!1,yt=new de,Ot=new de,Wt=new I,Bt=new be,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function gt(){return D===null?W:1}let U=n;function Nt(w,B){return e.getContext(w,B)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",O,!1),U===null){let B="webgl2";if(U=Nt(B,w),U===null)throw Nt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let dt,Rt,_t,Xt,wt,R,E,V,$,rt,K,It,Mt,Tt,$t,pt,Ut,Yt,Jt,Ct,re,Kt,le,F;function St(){dt=new _g(U),dt.init(),Kt=new Q1(U,dt),Rt=new pg(U,dt,t,Kt),_t=new j1(U,dt),Rt.reverseDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),Xt=new Sg(U),wt=new O1,R=new K1(U,dt,_t,wt,Rt,Kt,Xt),E=new gg(y),V=new yg(y),$=new P0(U),le=new fg(U,$),rt=new bg(U,$,Xt,le),K=new Tg(U,rt,$,Xt),Jt=new Eg(U,Rt,R),pt=new mg(wt),It=new N1(y,E,V,dt,Rt,le,pt),Mt=new i2(y,wt),Tt=new B1,$t=new W1(dt),Yt=new ug(y,E,V,_t,K,m,l),Ut=new q1(y,K,Rt),F=new s2(U,Xt,Rt,_t),Ct=new dg(U,dt,Xt),re=new Mg(U,dt,Xt),Xt.programs=It.programs,y.capabilities=Rt,y.extensions=dt,y.properties=wt,y.renderLists=Tt,y.shadowMap=Ut,y.state=_t,y.info=Xt}St();let Z=new Nc(y,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(w){w!==void 0&&(W=w,this.setSize(q,nt,!1))},this.getSize=function(w){return w.set(q,nt)},this.setSize=function(w,B,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,nt=B,e.width=Math.floor(w*W),e.height=Math.floor(B*W),X===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(q*W,nt*W).floor()},this.setDrawingBufferSize=function(w,B,X){q=w,nt=B,W=X,e.width=Math.floor(w*X),e.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,B,X,Y){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,B,X,Y),_t.viewport(L.copy(vt).multiplyScalar(W).round())},this.getScissor=function(w){return w.copy(qt)},this.setScissor=function(w,B,X,Y){w.isVector4?qt.set(w.x,w.y,w.z,w.w):qt.set(w,B,X,Y),_t.scissor(H.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){_t.setScissorTest(se=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){Et=w},this.getClearColor=function(w){return w.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(w=!0,B=!0,X=!0){let Y=0;if(w){let k=!1;if(D!==null){let bt=D.texture.format;k=bt===dh||bt===fh||bt===uh}if(k){let bt=D.texture.type,Pt=bt===Zn||bt===as||bt===kr||bt===Oi||bt===ch||bt===hh,zt=Yt.getClearColor(),Ht=Yt.getClearAlpha(),ee=zt.r,ne=zt.g,Vt=zt.b;Pt?(p[0]=ee,p[1]=ne,p[2]=Vt,p[3]=Ht,U.clearBufferuiv(U.COLOR,0,p)):(v[0]=ee,v[1]=ne,v[2]=Vt,v[3]=Ht,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",O,!1),Tt.dispose(),$t.dispose(),wt.dispose(),E.dispose(),V.dispose(),K.dispose(),le.dispose(),F.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",un),Z.removeEventListener("sessionend",Zi),Vn.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let w=Xt.autoReset,B=Ut.enabled,X=Ut.autoUpdate,Y=Ut.needsUpdate,k=Ut.type;St(),Xt.autoReset=w,Ut.enabled=B,Ut.autoUpdate=X,Ut.needsUpdate=Y,Ut.type=k}function O(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){let B=w.target;B.removeEventListener("dispose",J),xt(B)}function xt(w){kt(w),wt.remove(w)}function kt(w){let B=wt.get(w).programs;B!==void 0&&(B.forEach(function(X){It.releaseProgram(X)}),w.isShaderMaterial&&It.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,Y,k,bt){B===null&&(B=ae);let Pt=k.isMesh&&k.matrixWorld.determinant()<0,zt=pd(w,B,X,Y,k);_t.setMaterial(Y,Pt);let Ht=X.index,ee=1;if(Y.wireframe===!0){if(Ht=rt.getWireframeAttribute(X),Ht===void 0)return;ee=2}let ne=X.drawRange,Vt=X.attributes.position,me=ne.start*ee,Ee=(ne.start+ne.count)*ee;bt!==null&&(me=Math.max(me,bt.start*ee),Ee=Math.min(Ee,(bt.start+bt.count)*ee)),Ht!==null?(me=Math.max(me,0),Ee=Math.min(Ee,Ht.count)):Vt!=null&&(me=Math.max(me,0),Ee=Math.min(Ee,Vt.count));let Te=Ee-me;if(Te<0||Te===1/0)return;le.setup(k,Y,zt,X,Ht);let vn,ge=Ct;if(Ht!==null&&(vn=$.get(Ht),ge=re,ge.setIndex(vn)),k.isMesh)Y.wireframe===!0?(_t.setLineWidth(Y.wireframeLinewidth*gt()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(k.isLine){let Gt=Y.linewidth;Gt===void 0&&(Gt=1),_t.setLineWidth(Gt*gt()),k.isLineSegments?ge.setMode(U.LINES):k.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else k.isPoints?ge.setMode(U.POINTS):k.isSprite&&ge.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ge.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ge.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Gt=k._multiDrawStarts,ri=k._multiDrawCounts,xe=k._multiDrawCount,Gn=Ht?$.get(Ht).bytesPerElement:1,Rs=wt.get(Y).currentProgram.getUniforms();for(let Sn=0;Sn<xe;Sn++)Rs.setValue(U,"_gl_DrawID",Sn),ge.render(Gt[Sn]/Gn,ri[Sn])}else if(k.isInstancedMesh)ge.renderInstances(me,Te,k.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ri=Math.min(X.instanceCount,Gt);ge.renderInstances(me,Te,ri)}else ge.render(me,Te)};function Zt(w,B,X){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,As(w,B,X),w.side=Ni,w.needsUpdate=!0,As(w,B,X),w.side=pn):As(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),g=$t.get(X),g.init(B),_.push(g),X.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),w!==X&&w.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();let Y=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let bt=k.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let zt=bt[Pt];Zt(zt,X,k),Y.add(zt)}else Zt(bt,X,k),Y.add(bt)}),_.pop(),g=null,Y},this.compileAsync=function(w,B,X=null){let Y=this.compile(w,B,X);return new Promise(k=>{function bt(){if(Y.forEach(function(Pt){wt.get(Pt).currentProgram.isReady()&&Y.delete(Pt)}),Y.size===0){k(w);return}setTimeout(bt,10)}dt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Ae=null;function Oe(w){Ae&&Ae(w)}function un(){Vn.stop()}function Zi(){Vn.start()}let Vn=new df;Vn.setAnimationLoop(Oe),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(w){Ae=w,Z.setAnimationLoop(w),w===null?Vn.stop():Vn.start()},Z.addEventListener("sessionstart",un),Z.addEventListener("sessionend",Zi),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(B),B=Z.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,B,D),g=$t.get(w,_.length),g.init(B),_.push(g),Ot.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(Ot),Lt=this.localClippingEnabled,mt=pt.init(this.clippingPlanes,Lt),x=Tt.get(w,b.length),x.init(),b.push(x),Z.enabled===!0&&Z.isPresenting===!0){let bt=y.xr.getDepthSensingMesh();bt!==null&&ji(bt,B,-1/0,y.sortObjects)}ji(w,B,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ft,Et),it=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,it&&Yt.addToRenderList(x,w),this.info.render.frame++,mt===!0&&pt.beginShadows();let X=g.state.shadowsArray;Ut.render(X,w,B),mt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=x.opaque,k=x.transmissive;if(g.setupLights(),B.isArrayCamera){let bt=B.cameras;if(k.length>0)for(let Pt=0,zt=bt.length;Pt<zt;Pt++){let Ht=bt[Pt];vo(Y,k,w,Ht)}it&&Yt.render(w);for(let Pt=0,zt=bt.length;Pt<zt;Pt++){let Ht=bt[Pt];Ji(x,w,Ht,Ht.viewport)}}else k.length>0&&vo(Y,k,w,B),it&&Yt.render(w),Ji(x,w,B);D!==null&&(R.updateMultisampleRenderTarget(D),R.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(y,w,B),le.resetDefaultState(),T=-1,S=null,_.pop(),_.length>0?(g=_[_.length-1],mt===!0&&pt.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function ji(w,B,X,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){Y&&Bt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ot);let Pt=K.update(w),zt=w.material;zt.visible&&x.push(w,Pt,zt,X,Bt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let Pt=K.update(w),zt=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Bt.copy(w.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Bt.copy(Pt.boundingSphere.center)),Bt.applyMatrix4(w.matrixWorld).applyMatrix4(Ot)),Array.isArray(zt)){let Ht=Pt.groups;for(let ee=0,ne=Ht.length;ee<ne;ee++){let Vt=Ht[ee],me=zt[Vt.materialIndex];me&&me.visible&&x.push(w,Pt,me,X,Bt.z,Vt)}}else zt.visible&&x.push(w,Pt,zt,X,Bt.z,null)}}let bt=w.children;for(let Pt=0,zt=bt.length;Pt<zt;Pt++)ji(bt[Pt],B,X,Y)}function Ji(w,B,X,Y){let k=w.opaque,bt=w.transmissive,Pt=w.transparent;g.setupLightsView(X),mt===!0&&pt.setGlobalState(y.clippingPlanes,X),Y&&_t.viewport(L.copy(Y)),k.length>0&&Ie(k,B,X),bt.length>0&&Ie(bt,B,X),Pt.length>0&&Ie(Pt,B,X),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function vo(w,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new Ge(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?ln:Zn,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let bt=g.state.transmissionRenderTarget[Y.id],Pt=Y.viewport||L;bt.setSize(Pt.z,Pt.w);let zt=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(G),et=y.getClearAlpha(),et<1&&y.setClearColor(16777215,.5),y.clear(),it&&Yt.render(X);let Ht=y.toneMapping;y.toneMapping=Ui;let ee=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),mt===!0&&pt.setGlobalState(y.clippingPlanes,Y),Ie(w,X,Y),R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Vt=0,me=B.length;Vt<me;Vt++){let Ee=B[Vt],Te=Ee.object,vn=Ee.geometry,ge=Ee.material,Gt=Ee.group;if(ge.side===pn&&Te.layers.test(Y.layers)){let ri=ge.side;ge.side=je,ge.needsUpdate=!0,sn(Te,X,Y,vn,ge,Gt),ge.side=ri,ge.needsUpdate=!0,ne=!0}}ne===!0&&(R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt))}y.setRenderTarget(zt),y.setClearColor(G,et),ee!==void 0&&(Y.viewport=ee),y.toneMapping=Ht}function Ie(w,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,bt=w.length;k<bt;k++){let Pt=w[k],zt=Pt.object,Ht=Pt.geometry,ee=Y===null?Pt.material:Y,ne=Pt.group;zt.layers.test(X.layers)&&sn(zt,B,X,Ht,ee,ne)}}function sn(w,B,X,Y,k,bt){w.onBeforeRender(y,B,X,Y,k,bt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(y,B,X,Y,w,bt),k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=je,k.needsUpdate=!0,y.renderBufferDirect(X,B,Y,k,w,bt),k.side=Ni,k.needsUpdate=!0,y.renderBufferDirect(X,B,Y,k,w,bt),k.side=pn):y.renderBufferDirect(X,B,Y,k,w,bt),w.onAfterRender(y,B,X,Y,k,bt)}function As(w,B,X){B.isScene!==!0&&(B=ae);let Y=wt.get(w),k=g.state.lights,bt=g.state.shadowsArray,Pt=k.state.version,zt=It.getParameters(w,k.state,bt,B,X),Ht=It.getProgramCacheKey(zt),ee=Y.programs;Y.environment=w.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(w.isMeshStandardMaterial?V:E).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,ee===void 0&&(w.addEventListener("dispose",J),ee=new Map,Y.programs=ee);let ne=ee.get(Ht);if(ne!==void 0){if(Y.currentProgram===ne&&Y.lightsStateVersion===Pt)return Oh(w,zt),ne}else zt.uniforms=It.getUniforms(w),w.onBeforeCompile(zt,y),ne=It.acquireProgram(zt,Ht),ee.set(Ht,ne),Y.uniforms=zt.uniforms;let Vt=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=pt.uniform),Oh(w,zt),Y.needsLights=gd(w),Y.lightsStateVersion=Pt,Y.needsLights&&(Vt.ambientLightColor.value=k.state.ambient,Vt.lightProbe.value=k.state.probe,Vt.directionalLights.value=k.state.directional,Vt.directionalLightShadows.value=k.state.directionalShadow,Vt.spotLights.value=k.state.spot,Vt.spotLightShadows.value=k.state.spotShadow,Vt.rectAreaLights.value=k.state.rectArea,Vt.ltc_1.value=k.state.rectAreaLTC1,Vt.ltc_2.value=k.state.rectAreaLTC2,Vt.pointLights.value=k.state.point,Vt.pointLightShadows.value=k.state.pointShadow,Vt.hemisphereLights.value=k.state.hemi,Vt.directionalShadowMap.value=k.state.directionalShadowMap,Vt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Vt.spotShadowMap.value=k.state.spotShadowMap,Vt.spotLightMatrix.value=k.state.spotLightMatrix,Vt.spotLightMap.value=k.state.spotLightMap,Vt.pointShadowMap.value=k.state.pointShadowMap,Vt.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=ne,Y.uniformsList=null,ne}function yo(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=js.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Oh(w,B){let X=wt.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function pd(w,B,X,Y,k){B.isScene!==!0&&(B=ae),R.resetTextureUnits();let bt=B.fog,Pt=Y.isMeshStandardMaterial?B.environment:null,zt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fr,Ht=(Y.isMeshStandardMaterial?V:E).get(Y.envMap||Pt),ee=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ne=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Vt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,Te=Ui;Y.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Te=y.toneMapping);let vn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ge=vn!==void 0?vn.length:0,Gt=wt.get(Y),ri=g.state.lights;if(mt===!0&&(Lt===!0||w!==S)){let Dn=w===S&&Y.id===T;pt.setState(Y,w,Dn)}let xe=!1;Y.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ri.state.version||Gt.outputColorSpace!==zt||k.isBatchedMesh&&Gt.batching===!1||!k.isBatchedMesh&&Gt.batching===!0||k.isBatchedMesh&&Gt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Gt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Gt.instancing===!1||!k.isInstancedMesh&&Gt.instancing===!0||k.isSkinnedMesh&&Gt.skinning===!1||!k.isSkinnedMesh&&Gt.skinning===!0||k.isInstancedMesh&&Gt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Gt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Gt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Gt.instancingMorph===!1&&k.morphTexture!==null||Gt.envMap!==Ht||Y.fog===!0&&Gt.fog!==bt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==pt.numPlanes||Gt.numIntersection!==pt.numIntersection)||Gt.vertexAlphas!==ee||Gt.vertexTangents!==ne||Gt.morphTargets!==Vt||Gt.morphNormals!==me||Gt.morphColors!==Ee||Gt.toneMapping!==Te||Gt.morphTargetsCount!==ge)&&(xe=!0):(xe=!0,Gt.__version=Y.version);let Gn=Gt.currentProgram;xe===!0&&(Gn=As(Y,B,k));let Rs=!1,Sn=!1,Er=!1,we=Gn.getUniforms(),$n=Gt.uniforms;if(_t.useProgram(Gn.program)&&(Rs=!0,Sn=!0,Er=!0),Y.id!==T&&(T=Y.id,Sn=!0),Rs||S!==w){_t.buffers.depth.getReversed()?(yt.copy(w.projectionMatrix),u0(yt),f0(yt),we.setValue(U,"projectionMatrix",yt)):we.setValue(U,"projectionMatrix",w.projectionMatrix),we.setValue(U,"viewMatrix",w.matrixWorldInverse);let Ti=we.map.cameraPosition;Ti!==void 0&&Ti.setValue(U,Wt.setFromMatrixPosition(w.matrixWorld)),Rt.logarithmicDepthBuffer&&we.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Sn=!0,Er=!0)}if(k.isSkinnedMesh){we.setOptional(U,k,"bindMatrix"),we.setOptional(U,k,"bindMatrixInverse");let Dn=k.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),we.setValue(U,"boneTexture",Dn.boneTexture,R))}k.isBatchedMesh&&(we.setOptional(U,k,"batchingTexture"),we.setValue(U,"batchingTexture",k._matricesTexture,R),we.setOptional(U,k,"batchingIdTexture"),we.setValue(U,"batchingIdTexture",k._indirectTexture,R),we.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&we.setValue(U,"batchingColorTexture",k._colorsTexture,R));let Tr=X.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&Jt.update(k,X,Gn),(Sn||Gt.receiveShadow!==k.receiveShadow)&&(Gt.receiveShadow=k.receiveShadow,we.setValue(U,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&($n.envMap.value=Ht,$n.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&($n.envMapIntensity.value=B.environmentIntensity),Sn&&(we.setValue(U,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&md($n,Er),bt&&Y.fog===!0&&Mt.refreshFogUniforms($n,bt),Mt.refreshMaterialUniforms($n,Y,W,nt,g.state.transmissionRenderTarget[w.id]),js.upload(U,yo(Gt),$n,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(js.upload(U,yo(Gt),$n,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(U,"center",k.center),we.setValue(U,"modelViewMatrix",k.modelViewMatrix),we.setValue(U,"normalMatrix",k.normalMatrix),we.setValue(U,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Dn=Y.uniformsGroups;for(let Ti=0,wi=Dn.length;Ti<wi;Ti++){let Fh=Dn[Ti];F.update(Fh,Gn),F.bind(Fh,Gn)}}return Gn}function md(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,B,X){wt.get(w.texture).__webglTexture=B,wt.get(w.depthTexture).__webglTexture=X;let Y=wt.get(w);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let X=wt.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,X=0){D=w,A=B,C=X;let Y=!0,k=null,bt=!1,Pt=!1;if(w){let Ht=wt.get(w);if(Ht.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ht.__hasExternalTextures)R.rebindTextures(w,wt.get(w.texture).__webglTexture,wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Vt=w.depthTexture;if(Ht.__boundDepthTexture!==Vt){if(Vt!==null&&wt.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let ee=w.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Pt=!0);let ne=wt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ne[B])?k=ne[B][X]:k=ne[B],bt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?k=wt.get(w).__webglMultisampledFramebuffer:Array.isArray(ne)?k=ne[X]:k=ne,L.copy(w.viewport),H.copy(w.scissor),z=w.scissorTest}else L.copy(vt).multiplyScalar(W).floor(),H.copy(qt).multiplyScalar(W).floor(),z=se;if(_t.bindFramebuffer(U.FRAMEBUFFER,k)&&Y&&_t.drawBuffers(w,k),_t.viewport(L),_t.scissor(H),_t.setScissorTest(z),bt){let Ht=wt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ht.__webglTexture,X)}else if(Pt){let Ht=wt.get(w.texture),ee=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,X||0,ee)}T=-1},this.readRenderTargetPixels=function(w,B,X,Y,k,bt,Pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){_t.bindFramebuffer(U.FRAMEBUFFER,zt);try{let Ht=w.texture,ee=Ht.format,ne=Ht.type;if(!Rt.textureFormatReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&X>=0&&X<=w.height-k&&U.readPixels(B,X,Y,k,Kt.convert(ee),Kt.convert(ne),bt)}finally{let Ht=D!==null?wt.get(D).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,Y,k,bt,Pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Pt!==void 0&&(zt=zt[Pt]),zt){let Ht=w.texture,ee=Ht.format,ne=Ht.type;if(!Rt.textureFormatReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-Y&&X>=0&&X<=w.height-k){_t.bindFramebuffer(U.FRAMEBUFFER,zt);let Vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.bufferData(U.PIXEL_PACK_BUFFER,bt.byteLength,U.STREAM_READ),U.readPixels(B,X,Y,k,Kt.convert(ee),Kt.convert(ne),0);let me=D!==null?wt.get(D).__webglFramebuffer:null;_t.bindFramebuffer(U.FRAMEBUFFER,me);let Ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await h0(U,Ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,bt),U.deleteBuffer(Vt),U.deleteSync(Ee),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,X=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);let Y=Math.pow(2,-X),k=Math.floor(w.image.width*Y),bt=Math.floor(w.image.height*Y),Pt=B!==null?B.x:0,zt=B!==null?B.y:0;R.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Pt,zt,k,bt),_t.unbindTexture()},this.copyTextureToTexture=function(w,B,X=null,Y=null,k=0){w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,w=arguments[1],B=arguments[2],k=arguments[3]||0,X=null);let bt,Pt,zt,Ht,ee,ne,Vt,me,Ee,Te=w.isCompressedTexture?w.mipmaps[k]:w.image;X!==null?(bt=X.max.x-X.min.x,Pt=X.max.y-X.min.y,zt=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,ee=X.min.y,ne=X.isBox3?X.min.z:0):(bt=Te.width,Pt=Te.height,zt=Te.depth||1,Ht=0,ee=0,ne=0),Y!==null?(Vt=Y.x,me=Y.y,Ee=Y.z):(Vt=0,me=0,Ee=0);let vn=Kt.convert(B.format),ge=Kt.convert(B.type),Gt;B.isData3DTexture?(R.setTexture3D(B,0),Gt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),Gt=U.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),Gt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);let ri=U.getParameter(U.UNPACK_ROW_LENGTH),xe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Gn=U.getParameter(U.UNPACK_SKIP_PIXELS),Rs=U.getParameter(U.UNPACK_SKIP_ROWS),Sn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Te.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Te.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,ee),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let Er=w.isDataArrayTexture||w.isData3DTexture,we=B.isDataArrayTexture||B.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let $n=wt.get(w),Tr=wt.get(B),Dn=wt.get($n.__renderTarget),Ti=wt.get(Tr.__renderTarget);_t.bindFramebuffer(U.READ_FRAMEBUFFER,Dn.__webglFramebuffer),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let wi=0;wi<zt;wi++)Er&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(w).__webglTexture,k,ne+wi),w.isDepthTexture?(we&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wt.get(B).__webglTexture,k,Ee+wi),U.blitFramebuffer(Ht,ee,bt,Pt,Vt,me,bt,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST)):we?U.copyTexSubImage3D(Gt,k,Vt,me,Ee+wi,Ht,ee,bt,Pt):U.copyTexSubImage2D(Gt,k,Vt,me,Ee+wi,Ht,ee,bt,Pt);_t.bindFramebuffer(U.READ_FRAMEBUFFER,null),_t.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else we?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Gt,k,Vt,me,Ee,bt,Pt,zt,vn,ge,Te.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Gt,k,Vt,me,Ee,bt,Pt,zt,vn,Te.data):U.texSubImage3D(Gt,k,Vt,me,Ee,bt,Pt,zt,vn,ge,Te):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,k,Vt,me,bt,Pt,vn,ge,Te.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,k,Vt,me,Te.width,Te.height,vn,Te.data):U.texSubImage2D(U.TEXTURE_2D,k,Vt,me,bt,Pt,vn,ge,Te);U.pixelStorei(U.UNPACK_ROW_LENGTH,ri),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Gn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rs),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Sn),k===0&&B.generateMipmaps&&U.generateMipmap(Gt),_t.unbindTexture()},this.copyTextureToTexture3D=function(w,B,X=null,Y=null,k=0){return w.isTexture!==!0&&(Ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,w=arguments[2],B=arguments[3],k=arguments[4]||0),Ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,X,Y,k)},this.initRenderTarget=function(w){wt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),_t.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,_t.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var rr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var or=class extends tn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ve,u=Ve,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends tn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Q:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],o=[],a=new I,l=new de;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Be(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,p))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Be(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Yr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Q){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends Yr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,f){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ho=new I,Dl=new xh,Ll=new xh,Ul=new xh,cs=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),c=Ho);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(u),m);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),Dl.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,v,x),Ll.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,v,x),Ul.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,v,x)}else this.curveType==="catmullrom"&&(Dl.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Ll.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Ul.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Dl.calc(l),Ll.calc(l),Ul.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function r2(i,t){let e=1-i;return e*e*t}function o2(i,t){return 2*(1-i)*i*t}function a2(i,t){return i*i*t}function Or(i,t,e,n){return r2(i,t)+o2(i,e)+a2(i,n)}function l2(i,t){let e=1-i;return e*e*e*t}function c2(i,t){let e=1-i;return 3*e*e*i*t}function h2(i,t){return 3*(1-i)*i*i*t}function u2(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return l2(i,t)+c2(i,e)+h2(i,n)+u2(i,s)}var oa=class extends Fn{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fc=class extends Fn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},aa=class extends Fn{constructor(t=new Q,e=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bc=class extends Fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Fn{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Fn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Q){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ku(a,l.x,c.x,u.x,f.x),ku(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:cs,CubicBezierCurve:oa,CubicBezierCurve3:Fc,EllipseCurve:Yr,LineCurve:aa,LineCurve3:Bc,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),kc=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ua[s.type]().fromJSON(s))}return this}},fa=class extends kc{constructor(t){super(),this.type="Path",this.currentPoint=new Q,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new aa(this.currentPoint.clone(),new Q(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new la(this.currentPoint.clone(),new Q(t,e),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new oa(this.currentPoint.clone(),new Q(t,e),new Q(n,s),new Q(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Yr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},da=class i extends We{constructor(t=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,f=new I,d=new Q,m=new I,p=new I,v=new I,x=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,m.x=g*1,m.y=-x,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,m.x=g*1,m.y=-x,m.z=g*0,p.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(p)}for(let b=0;b<=e;b++){let _=n+b*u*s,y=Math.sin(_),P=Math.cos(_);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*y,f.y=t[A].y,f.z=t[A].x*P,o.push(f.x,f.y,f.z),d.x=b/e,d.y=A/(t.length-1),a.push(d.x,d.y);let C=l[3*A+0]*y,D=l[3*A+1],T=l[3*A+0]*P;c.push(C,D,T)}}for(let b=0;b<e;b++)for(let _=0;_<t.length-1;_++){let y=_+b*t.length,P=y,A=y+t.length,C=y+t.length+1,D=y+1;r.push(P,A,D),r.push(C,D,A)}this.setIndex(r),this.setAttribute("position",new fe(o,3)),this.setAttribute("uv",new fe(a,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var hs=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],p=0,v=[],x=n/2,g=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(m,2));function b(){let y=new I,P=new I,A=0,C=(e-t)/n;for(let D=0;D<=r;D++){let T=[],S=D/r,L=S*(e-t)+t;for(let H=0;H<=s;H++){let z=H/s,G=z*l+a,et=Math.sin(G),q=Math.cos(G);P.x=L*et,P.y=-S*n+x,P.z=L*q,f.push(P.x,P.y,P.z),y.set(et,C,q).normalize(),d.push(y.x,y.y,y.z),m.push(z,1-S),T.push(p++)}v.push(T)}for(let D=0;D<s;D++)for(let T=0;T<r;T++){let S=v[T][D],L=v[T+1][D],H=v[T+1][D+1],z=v[T][D+1];(t>0||T!==0)&&(u.push(S,L,z),A+=3),(e>0||T!==r-1)&&(u.push(L,H,z),A+=3)}c.addGroup(g,A,0),g+=A}function _(y){let P=p,A=new Q,C=new I,D=0,T=y===!0?t:e,S=y===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,x*S,0),d.push(0,S,0),m.push(.5,.5),p++;let L=p;for(let H=0;H<=s;H++){let G=H/s*l+a,et=Math.cos(G),q=Math.sin(G);C.x=T*q,C.y=x*S,C.z=T*et,f.push(C.x,C.y,C.z),d.push(0,S,0),A.x=et*.5+.5,A.y=q*.5*S+.5,m.push(A.x,A.y),p++}for(let H=0;H<s;H++){let z=P+H,G=L+H;y===!0?u.push(G,G+1,z):u.push(G+1,G,z),D+=3}c.addGroup(g,D,y===!0?1:2),g+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qr=class extends fa{constructor(t){super(t),this.uuid=gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fa().fromJSON(s))}return this}},f2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,f,d,m;if(n&&(r=x2(i,t,r,e)),i.length>80*e){a=c=i[0],l=u=i[1];for(let p=e;p<s;p+=e)f=i[p],d=i[p+1],f<a&&(a=f),d<l&&(l=d),f>c&&(c=f),d>u&&(u=d);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return Zr(r,o,e,a,l,m,0),o}};function vf(i,t,e,n,s){let r,o;if(s===R2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=zu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=zu(r,i[r],i[r+1],o);return o&&Ca(o,o.next)&&(Jr(o),o=o.next),o}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ca(e,e.next)||De(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&M2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?p2(i,n,s,r):d2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=m2(us(i),t,e),Zr(i,t,e,n,s,r,2)):o===2&&g2(i,t,e,n,s,r):Zr(us(i),t,e,n,s,r,1);break}}}function d2(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=s<r?s<o?s:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=m&&Xs(s,a,r,l,o,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function p2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,f=r.y,d=o.y,m=a<l?a<c?a:c:l<c?l:c,p=u<f?u<d?u:d:f<d?f:d,v=a>l?a>c?a:c:l>c?l:c,x=u>f?u>d?u:d:f>d?f:d,g=zc(m,p,t,e,n),b=zc(v,x,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=g&&y&&y.z<=b;){if(_.x>=m&&_.x<=v&&_.y>=p&&_.y<=x&&_!==s&&_!==o&&Xs(a,u,l,f,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Xs(a,u,l,f,c,d,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=m&&_.x<=v&&_.y>=p&&_.y<=x&&_!==s&&_!==o&&Xs(a,u,l,f,c,d,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=m&&y.x<=v&&y.y>=p&&y.y<=x&&y!==s&&y!==o&&Xs(a,u,l,f,c,d,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ca(s,r)&&yf(s,n,n.next,r)&&jr(s,r)&&jr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Jr(n),Jr(n.next),n=i=r),n=n.next}while(n!==i);return us(n)}function g2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T2(o,a)){let l=_f(o,a);o=us(o,o.next),l=us(l,l.next),Zr(o,t,e,n,s,r,0),Zr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function x2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=vf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(E2(c));for(s.sort(v2),r=0;r<s.length;r++)e=y2(s[r],e);return e}function v2(i,t){return i.x-t.x}function y2(i,t){let e=_2(i,t);if(!e)return t;let n=_f(e,i);return us(n,n.next),us(e,e.next)}function _2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Xs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),jr(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&b2(s,e)))&&(s=e,u=f)),e=e.next;while(e!==a);return s}function b2(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function M2(i,t,e,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,S2(s)}function S2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function zc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function E2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function T2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!w2(i,t)&&(jr(i,t)&&jr(t,i)&&A2(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ca(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ca(i,t){return i.x===t.x&&i.y===t.y}function yf(i,t,e,n){let s=Go(De(i,t,e)),r=Go(De(i,t,n)),o=Go(De(e,n,i)),a=Go(De(e,n,t));return!!(s!==r&&o!==a||s===0&&Vo(i,e,t)||r===0&&Vo(i,n,t)||o===0&&Vo(e,i,n)||a===0&&Vo(e,t,n))}function Vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Go(i){return i>0?1:i<0?-1:0}function w2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function A2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _f(i,t){let e=new Hc(i.i,i.x,i.y),n=new Hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=new Hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Br=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hu(t),Vu(n,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Vu(n,e[l]);let a=f2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Vu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var pa=class i extends We{constructor(t=new qr([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new fe(s,3)),this.setAttribute("uv",new fe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:C2,_,y=!1,P,A,C,D;g&&(_=g.getSpacedPoints(u),y=!0,d=!1,P=g.computeFrenetFrames(u,!1),A=new I,C=new I,D=new I),d||(x=0,m=0,p=0,v=0);let T=a.extractPoints(c),S=T.shape,L=T.holes;if(!Br.isClockWise(S)){S=S.reverse();for(let it=0,gt=L.length;it<gt;it++){let U=L[it];Br.isClockWise(U)&&(L[it]=U.reverse())}}let z=Br.triangulateShape(S,L),G=S;for(let it=0,gt=L.length;it<gt;it++){let U=L[it];S=S.concat(U)}function et(it,gt,U){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(gt,U)}let q=S.length,nt=z.length;function W(it,gt,U){let Nt,dt,Rt,_t=it.x-gt.x,Xt=it.y-gt.y,wt=U.x-it.x,R=U.y-it.y,E=_t*_t+Xt*Xt,V=_t*R-Xt*wt;if(Math.abs(V)>Number.EPSILON){let $=Math.sqrt(E),rt=Math.sqrt(wt*wt+R*R),K=gt.x-Xt/$,It=gt.y+_t/$,Mt=U.x-R/rt,Tt=U.y+wt/rt,$t=((Mt-K)*R-(Tt-It)*wt)/(_t*R-Xt*wt);Nt=K+_t*$t-it.x,dt=It+Xt*$t-it.y;let pt=Nt*Nt+dt*dt;if(pt<=2)return new Q(Nt,dt);Rt=Math.sqrt(pt/2)}else{let $=!1;_t>Number.EPSILON?wt>Number.EPSILON&&($=!0):_t<-Number.EPSILON?wt<-Number.EPSILON&&($=!0):Math.sign(Xt)===Math.sign(R)&&($=!0),$?(Nt=-Xt,dt=_t,Rt=Math.sqrt(E)):(Nt=_t,dt=Xt,Rt=Math.sqrt(E/2))}return new Q(Nt/Rt,dt/Rt)}let ft=[];for(let it=0,gt=G.length,U=gt-1,Nt=it+1;it<gt;it++,U++,Nt++)U===gt&&(U=0),Nt===gt&&(Nt=0),ft[it]=W(G[it],G[U],G[Nt]);let Et=[],vt,qt=ft.concat();for(let it=0,gt=L.length;it<gt;it++){let U=L[it];vt=[];for(let Nt=0,dt=U.length,Rt=dt-1,_t=Nt+1;Nt<dt;Nt++,Rt++,_t++)Rt===dt&&(Rt=0),_t===dt&&(_t=0),vt[Nt]=W(U[Nt],U[Rt],U[_t]);Et.push(vt),qt=qt.concat(vt)}for(let it=0;it<x;it++){let gt=it/x,U=m*Math.cos(gt*Math.PI/2),Nt=p*Math.sin(gt*Math.PI/2)+v;for(let dt=0,Rt=G.length;dt<Rt;dt++){let _t=et(G[dt],ft[dt],Nt);yt(_t.x,_t.y,-U)}for(let dt=0,Rt=L.length;dt<Rt;dt++){let _t=L[dt];vt=Et[dt];for(let Xt=0,wt=_t.length;Xt<wt;Xt++){let R=et(_t[Xt],vt[Xt],Nt);yt(R.x,R.y,-U)}}}let se=p+v;for(let it=0;it<q;it++){let gt=d?et(S[it],qt[it],se):S[it];y?(C.copy(P.normals[0]).multiplyScalar(gt.x),A.copy(P.binormals[0]).multiplyScalar(gt.y),D.copy(_[0]).add(C).add(A),yt(D.x,D.y,D.z)):yt(gt.x,gt.y,0)}for(let it=1;it<=u;it++)for(let gt=0;gt<q;gt++){let U=d?et(S[gt],qt[gt],se):S[gt];y?(C.copy(P.normals[it]).multiplyScalar(U.x),A.copy(P.binormals[it]).multiplyScalar(U.y),D.copy(_[it]).add(C).add(A),yt(D.x,D.y,D.z)):yt(U.x,U.y,f/u*it)}for(let it=x-1;it>=0;it--){let gt=it/x,U=m*Math.cos(gt*Math.PI/2),Nt=p*Math.sin(gt*Math.PI/2)+v;for(let dt=0,Rt=G.length;dt<Rt;dt++){let _t=et(G[dt],ft[dt],Nt);yt(_t.x,_t.y,f+U)}for(let dt=0,Rt=L.length;dt<Rt;dt++){let _t=L[dt];vt=Et[dt];for(let Xt=0,wt=_t.length;Xt<wt;Xt++){let R=et(_t[Xt],vt[Xt],Nt);y?yt(R.x,R.y+_[u-1].y,_[u-1].x+U):yt(R.x,R.y,f+U)}}}j(),mt();function j(){let it=s.length/3;if(d){let gt=0,U=q*gt;for(let Nt=0;Nt<nt;Nt++){let dt=z[Nt];Ot(dt[2]+U,dt[1]+U,dt[0]+U)}gt=u+x*2,U=q*gt;for(let Nt=0;Nt<nt;Nt++){let dt=z[Nt];Ot(dt[0]+U,dt[1]+U,dt[2]+U)}}else{for(let gt=0;gt<nt;gt++){let U=z[gt];Ot(U[2],U[1],U[0])}for(let gt=0;gt<nt;gt++){let U=z[gt];Ot(U[0]+q*u,U[1]+q*u,U[2]+q*u)}}n.addGroup(it,s.length/3-it,0)}function mt(){let it=s.length/3,gt=0;Lt(G,gt),gt+=G.length;for(let U=0,Nt=L.length;U<Nt;U++){let dt=L[U];Lt(dt,gt),gt+=dt.length}n.addGroup(it,s.length/3-it,1)}function Lt(it,gt){let U=it.length;for(;--U>=0;){let Nt=U,dt=U-1;dt<0&&(dt=it.length-1);for(let Rt=0,_t=u+x*2;Rt<_t;Rt++){let Xt=q*Rt,wt=q*(Rt+1),R=gt+Nt+Xt,E=gt+dt+Xt,V=gt+dt+wt,$=gt+Nt+wt;Wt(R,E,V,$)}}}function yt(it,gt,U){l.push(it),l.push(gt),l.push(U)}function Ot(it,gt,U){Bt(it),Bt(gt),Bt(U);let Nt=s.length/3,dt=b.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);ae(dt[0]),ae(dt[1]),ae(dt[2])}function Wt(it,gt,U,Nt){Bt(it),Bt(gt),Bt(Nt),Bt(gt),Bt(U),Bt(Nt);let dt=s.length/3,Rt=b.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);ae(Rt[0]),ae(Rt[1]),ae(Rt[3]),ae(Rt[1]),ae(Rt[2]),ae(Rt[3])}function Bt(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function ae(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return P2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ua[s.type]().fromJSON(s)),new i(n,t.options)}},C2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Q(r,o),new Q(a,l),new Q(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],p=t[s*3+2],v=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Q(o,1-l),new Q(c,1-f),new Q(d,1-p),new Q(v,1-g)]:[new Q(a,1-l),new Q(u,1-f),new Q(m,1-p),new Q(x,1-g)]}};function P2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Bn=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new I,d=new I,m=[],p=[],v=[],x=[];for(let g=0;g<=n;g++){let b=[],_=g/n,y=0;g===0&&o===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let A=P/e;f.x=-t*Math.cos(s+A*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+A*r)*Math.sin(o+_*a),p.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),x.push(A+y,1-_),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let _=u[g][b+1],y=u[g][b],P=u[g+1][b],A=u[g+1][b+1];(g!==0||o>0)&&m.push(_,y,A),(g!==n-1||l<Math.PI)&&m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new fe(p,3)),this.setAttribute("normal",new fe(v,3)),this.setAttribute("uv",new fe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new I,f=new I,d=new I;for(let m=0;m<=n;m++)for(let p=0;p<=s;p++){let v=p/s*r,x=m/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let v=(s+1)*m+p-1,x=(s+1)*(m-1)+p-1,g=(s+1)*(m-1)+p,b=(s+1)*m+p;o.push(v,x,b),o.push(x,g,b)}this.setIndex(o),this.setAttribute("position",new fe(a,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ar=class i extends We{constructor(t=new ca(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new Q,u=new I,f=[],d=[],m=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new fe(f,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(m,2));function v(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),b(),g()}function x(_){u=t.getPointAt(_/e,u);let y=o.normals[_],P=o.binormals[_];for(let A=0;A<=s;A++){let C=A/s*Math.PI*2,D=Math.sin(C),T=-Math.cos(C);l.x=T*y.x+D*P.x,l.y=T*y.y+D*P.y,l.z=T*y.z+D*P.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let P=(s+1)*(_-1)+(y-1),A=(s+1)*_+(y-1),C=(s+1)*_+y,D=(s+1)*(_-1)+y;p.push(P,A,D),p.push(A,C,D)}}function b(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ga=class extends Ce{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}},ki=class extends Bi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lr=class extends ki{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var xa=class extends Bi{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};function Wo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vc=class extends cr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,a=2*e-n;break;case Wh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=t,l=2*n-e;break;case Wh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),v=p*p,x=v*p,g=-d*x+2*d*v-d*p,b=(1+d)*x+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-m)*x+(1.5+m)*v+.5*p,y=m*x-m*v;for(let P=0;P!==a;++P)r[P]=g*o[u+P]+b*o[c+P]+_*o[l+P]+y*o[f+P];return r}},Gc=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},Wc=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wo(e,this.TimeBufferType),this.values=Wo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wo(t.times,Array),values:Wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jo:e=this.InterpolantFactoryMethodDiscrete;break;case bc:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jo;case this.InterpolantFactoryMethodLinear:return bc;case this.InterpolantFactoryMethodSmooth:return rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&I2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[d+p]||v!==e[m+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=bc;var fs=class extends Jn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Jo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xc=class extends Jn{};Xc.prototype.ValueTypeName="color";var Yc=class extends Jn{};Yc.prototype.ValueTypeName="number";var qc=class extends cr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},va=class extends Jn{InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Jn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Jo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends Jn{};Zc.prototype.ValueTypeName="vector";var jc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],p=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return p}return null}}},D2=new jc,Jc=class{constructor(t){this.manager=t!==void 0?t:D2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nl=new de,Gu=new I,Wu=new I,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Xu=new de,Pr=new I,Ol=new I,Kc=class extends _a{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pr),Ol.copy(n.position),Ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ol),n.updateMatrixWorld(),s.makeTranslation(-Pr.x,-Pr.y,-Pr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}},hr=class extends Kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Qc=class extends _a{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ba=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Yu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Yu(){return performance.now()}var vh="\\[\\]\\.:\\/",L2=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",U2="[^"+vh.replace("\\.","")+"]",N2=/((?:WC+[\/:])*)/.source.replace("WC",yh),O2=/(WCOD+)?/.source.replace("WCOD",U2),F2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),B2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),k2=new RegExp("^"+N2+O2+F2+B2+"$"),z2=["material","materials","bones","map"],$c=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L2,"")}static parseTrackName(t){let e=k2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=$c;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zx=new Float32Array(1);var qu=new de,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,n=[]){return th(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)th(t[s],this,n,e);return n.sort(Zu),n}};function Zu(i,t){return i.distance-t.distance}function th(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)th(r[o],t,e,!0)}}var vi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sa=class extends gi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var bf={type:"change"},bh={type:"start"},Sf={type:"end"},Pa=new $s,Mf=new wn,H2=Math.cos(70*xs.DEG2RAD),qe=new I,_n=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_h=1e-6,Ia=class extends Sa{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ps.ROTATE,MIDDLE:ps.DOLLY,RIGHT:ps.PAN},this.touches={ONE:ms.ROTATE,TWO:ms.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new jn,this._lastTargetPosition=new I,this._quat=new jn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vi,this._sphericalDelta=new vi,this._scale=1,this._panOffset=new I,this._rotateStart=new Q,this._rotateEnd=new Q,this._rotateDelta=new Q,this._panStart=new Q,this._panEnd=new Q,this._panDelta=new Q,this._dollyStart=new Q,this._dollyEnd=new Q,this._dollyDelta=new Q,this._dollyDirection=new I,this._mouse=new Q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G2.bind(this),this._onPointerDown=V2.bind(this),this._onPointerUp=W2.bind(this),this._onContextMenu=K2.bind(this),this._onMouseWheel=q2.bind(this),this._onKeyDown=Z2.bind(this),this._onTouchStart=j2.bind(this),this._onTouchMove=J2.bind(this),this._onMouseDown=X2.bind(this),this._onMouseMove=Y2.bind(this),this._interceptControlDown=Q2.bind(this),this._interceptControlUp=$2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=Me.NONE}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=qe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pa.origin.copy(this.object.position),Pa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pa.direction))<H2?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pa.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_h||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_h||this._lastTargetPosition.distanceToSquared(this.target)>_h?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_n/60*this.autoRotateSpeed*t:_n/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;qe.copy(s).sub(this.target);let r=qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-_n*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/e.clientHeight),this._rotateUp(_n*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function V2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function G2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function W2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Sf),this.state=Me.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function X2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ps.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case ps.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case ps.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(bh)}function Y2(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function q2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(bh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Sf))}function Z2(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function j2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ms.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case ms.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case ms.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case ms.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(bh)}function J2(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function K2(i){this.enabled!==!1&&i.preventDefault()}function Q2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Da=class extends rr{constructor(){super();let t=new Rn;t.deleteAttribute("uv");let e=new ki({side:je}),n=new ki,s=new hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Qt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Qt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Qt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Qt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Qt(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new Qt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let d=new Qt(t,pr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let m=new Qt(t,pr(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let p=new Qt(t,pr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let v=new Qt(t,pr(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let x=new Qt(t,pr(20));x.position.set(3.235,11.486,-12.541),x.scale.set(2.5,2,.1),this.add(x);let g=new Qt(t,pr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function pr(i){let t=new xi;return t.color.setScalar(i),t}var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var xn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tx=new nr(-1,1,1,-1,0,1),Mh=class extends We{constructor(){super(),this.setAttribute("position",new fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new fe([0,2,0,0,2,0],2))}},ex=new Mh,ii=class{constructor(t){this._mesh=new Qt(ex,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var La=class extends xn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ce?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gn.clone(t.uniforms),this.material=new Ce({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ii(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var to=class extends xn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ua=class extends xn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Na=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Q);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new La(mr),this.copyPass.material.blending=He,this.clock=new ba}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(o instanceof to?n=!0:o instanceof Ua&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Oa=class extends xn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new te}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var eo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new de},cameraProjectionMatrixInverse:{value:new de},cameraWorldMatrix:{value:new de},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new I(-1,-1,-1)},sceneBoxMax:{value:new I(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},no={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Fa={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ef(i=5){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=nx(t),n=e.length,s=new Uint8Array(n*4);for(let o=0;o<n;++o){let a=e[o],l=2*Math.PI*a/n,c=new I(Math.cos(l),Math.sin(l),0).normalize();s[o*4]=(c.x*.5+.5)*255,s[o*4+1]=(c.y*.5+.5)*255,s[o*4+2]=127,s[o*4+3]=255}let r=new or(s,t,t);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}function nx(i){let t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0),s=Math.floor(t/2),r=t-1;for(let o=1;o<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=o++;r++,s--}return n}var io={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Sh(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Q},cameraProjectionMatrixInverse:{value:new de},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Sh(i,t,e){let n=ix(i,t,e),s="vec3[SAMPLES](";for(let r=0;r<i;r++){let o=n[r];s+=`vec3(${o.x}, ${o.y}, ${o.z})${r<i-1?",":")"}`}return s}function ix(i,t,e){let n=[];for(let s=0;s<i;s++){let r=2*Math.PI*t*s/i,o=Math.pow(s/(i-1),e);n.push(new I(Math.cos(r),Math.sin(r),o))}return n}var Ba=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}noise(t,e){let n,s,r,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,l=Math.floor(t+a),c=Math.floor(e+a),u=(3-Math.sqrt(3))/6,f=(l+c)*u,d=l-f,m=c-f,p=t-d,v=e-m,x,g;p>v?(x=1,g=0):(x=0,g=1);let b=p-x+u,_=v-g+u,y=p-1+2*u,P=v-1+2*u,A=l&255,C=c&255,D=this.perm[A+this.perm[C]]%12,T=this.perm[A+x+this.perm[C+g]]%12,S=this.perm[A+1+this.perm[C+1]]%12,L=.5-p*p-v*v;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[D],p,v));let H=.5-b*b-_*_;H<0?s=0:(H*=H,s=H*H*this.dot(this.grad3[T],b,_));let z=.5-y*y-P*P;return z<0?r=0:(z*=z,r=z*z*this.dot(this.grad3[S],y,P)),70*(n+s+r)}noise3d(t,e,n){let s,r,o,a,c=(t+e+n)*.3333333333333333,u=Math.floor(t+c),f=Math.floor(e+c),d=Math.floor(n+c),m=1/6,p=(u+f+d)*m,v=u-p,x=f-p,g=d-p,b=t-v,_=e-x,y=n-g,P,A,C,D,T,S;b>=_?_>=y?(P=1,A=0,C=0,D=1,T=1,S=0):b>=y?(P=1,A=0,C=0,D=1,T=0,S=1):(P=0,A=0,C=1,D=1,T=0,S=1):_<y?(P=0,A=0,C=1,D=0,T=1,S=1):b<y?(P=0,A=1,C=0,D=0,T=1,S=1):(P=0,A=1,C=0,D=1,T=1,S=0);let L=b-P+m,H=_-A+m,z=y-C+m,G=b-D+2*m,et=_-T+2*m,q=y-S+2*m,nt=b-1+3*m,W=_-1+3*m,ft=y-1+3*m,Et=u&255,vt=f&255,qt=d&255,se=this.perm[Et+this.perm[vt+this.perm[qt]]]%12,j=this.perm[Et+P+this.perm[vt+A+this.perm[qt+C]]]%12,mt=this.perm[Et+D+this.perm[vt+T+this.perm[qt+S]]]%12,Lt=this.perm[Et+1+this.perm[vt+1+this.perm[qt+1]]]%12,yt=.6-b*b-_*_-y*y;yt<0?s=0:(yt*=yt,s=yt*yt*this.dot3(this.grad3[se],b,_,y));let Ot=.6-L*L-H*H-z*z;Ot<0?r=0:(Ot*=Ot,r=Ot*Ot*this.dot3(this.grad3[j],L,H,z));let Wt=.6-G*G-et*et-q*q;Wt<0?o=0:(Wt*=Wt,o=Wt*Wt*this.dot3(this.grad3[mt],G,et,q));let Bt=.6-nt*nt-W*W-ft*ft;return Bt<0?a=0:(Bt*=Bt,a=Bt*Bt*this.dot3(this.grad3[Lt],nt,W,ft)),32*(s+r+o+a)}noise4d(t,e,n,s){let r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,u,f,d,m,p,v=(t+e+n+s)*l,x=Math.floor(t+v),g=Math.floor(e+v),b=Math.floor(n+v),_=Math.floor(s+v),y=(x+g+b+_)*c,P=x-y,A=g-y,C=b-y,D=_-y,T=t-P,S=e-A,L=n-C,H=s-D,z=T>S?32:0,G=T>L?16:0,et=S>L?8:0,q=T>H?4:0,nt=S>H?2:0,W=L>H?1:0,ft=z+G+et+q+nt+W,Et=o[ft][0]>=3?1:0,vt=o[ft][1]>=3?1:0,qt=o[ft][2]>=3?1:0,se=o[ft][3]>=3?1:0,j=o[ft][0]>=2?1:0,mt=o[ft][1]>=2?1:0,Lt=o[ft][2]>=2?1:0,yt=o[ft][3]>=2?1:0,Ot=o[ft][0]>=1?1:0,Wt=o[ft][1]>=1?1:0,Bt=o[ft][2]>=1?1:0,ae=o[ft][3]>=1?1:0,it=T-Et+c,gt=S-vt+c,U=L-qt+c,Nt=H-se+c,dt=T-j+2*c,Rt=S-mt+2*c,_t=L-Lt+2*c,Xt=H-yt+2*c,wt=T-Ot+3*c,R=S-Wt+3*c,E=L-Bt+3*c,V=H-ae+3*c,$=T-1+4*c,rt=S-1+4*c,K=L-1+4*c,It=H-1+4*c,Mt=x&255,Tt=g&255,$t=b&255,pt=_&255,Ut=a[Mt+a[Tt+a[$t+a[pt]]]]%32,Yt=a[Mt+Et+a[Tt+vt+a[$t+qt+a[pt+se]]]]%32,Jt=a[Mt+j+a[Tt+mt+a[$t+Lt+a[pt+yt]]]]%32,Ct=a[Mt+Ot+a[Tt+Wt+a[$t+Bt+a[pt+ae]]]]%32,re=a[Mt+1+a[Tt+1+a[$t+1+a[pt+1]]]]%32,Kt=.6-T*T-S*S-L*L-H*H;Kt<0?u=0:(Kt*=Kt,u=Kt*Kt*this.dot4(r[Ut],T,S,L,H));let le=.6-it*it-gt*gt-U*U-Nt*Nt;le<0?f=0:(le*=le,f=le*le*this.dot4(r[Yt],it,gt,U,Nt));let F=.6-dt*dt-Rt*Rt-_t*_t-Xt*Xt;F<0?d=0:(F*=F,d=F*F*this.dot4(r[Jt],dt,Rt,_t,Xt));let St=.6-wt*wt-R*R-E*E-V*V;St<0?m=0:(St*=St,m=St*St*this.dot4(r[Ct],wt,R,E,V));let Z=.6-$*$-rt*rt-K*K-It*It;return Z<0?p=0:(Z*=Z,p=Z*Z*this.dot4(r[re],$,rt,K,It)),27*(u+f+d+m+p)}};var so=class i extends xn{constructor(t,e,n,s,r,o,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ef(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ge(this.width,this.height,{type:ln}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Ce({defines:Object.assign({},eo.defines),uniforms:gn.clone(eo.uniforms),vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader,blending:He,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new xa,this.normalMaterial.blending=He,this.pdMaterial=new Ce({defines:Object.assign({},io.defines),uniforms:gn.clone(io.uniforms),vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Ce({defines:Object.assign({},no.defines),uniforms:gn.clone(no.uniforms),vertexShader:no.vertexShader,fragmentShader:no.fragmentShader,blending:He}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ce({uniforms:gn.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ta,blendDst:ur,blendEquation:Un,blendSrcAlpha:Ea,blendDstAlpha:ur,blendEquationAlpha:Un}),this.blendMaterial=new Ce({uniforms:gn.clone(Fa.uniforms),vertexShader:Fa.vertexShader,fragmentShader:Fa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:nh,blendSrc:Ta,blendDst:ur,blendEquation:Un,blendSrcAlpha:Ea,blendDstAlpha:ur,blendEquationAlpha:Un}),this.fsQuad=new ii(null),this.originalClearColor=new te,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new sr,this.depthTexture.format=Fi,this.depthTexture.type=Oi,this.normalRenderTarget=new Ge(this.width,this.height,{minFilter:Ve,magFilter:Ve,type:ln,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);let n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sh(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case i.OUTPUT.Off:break;case i.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=He,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=He,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=He,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=He,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case i.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=He,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}renderOverride(t,e,n,s,r){t.getClearColor(this.originalClearColor);let o=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(n){let s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){let e=new Ba,n=t*t*4,s=new Uint8Array(n);for(let o=0;o<t;o++)for(let a=0;a<t;a++){let l=o,c=a;s[(o*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(o*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(o*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(o*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new or(s,t,t,An,Zn);return r.wrapS=qn,r.wrapT=qn,r.needsUpdate=!0,r}};so.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Tf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ka=class extends xn{constructor(){super();let t=Tf;this.uniforms=gn.clone(t.uniforms),this.material=new ga({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ii(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ih?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===$r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ah&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ro={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Q(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},oo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Q(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},za={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Q(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Ha=class extends xn{constructor(t,e){super(),this.edgesRT=new Ge(t,e,{depthBuffer:!1,type:ln}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Ge(t,e,{depthBuffer:!1,type:ln}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,s=new Image;s.src=this.getAreaTexture(),s.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new tn,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=s,this.areaTexture.minFilter=Nn,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let r=new Image;r.src=this.getSearchTexture(),r.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new tn,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=r,this.searchTexture.magFilter=Ve,this.searchTexture.minFilter=Ve,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=gn.clone(ro.uniforms),this.uniformsEdges.resolution.value.set(1/t,1/e),this.materialEdges=new Ce({defines:Object.assign({},ro.defines),uniforms:this.uniformsEdges,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader}),this.uniformsWeights=gn.clone(oo.uniforms),this.uniformsWeights.resolution.value.set(1/t,1/e),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new Ce({defines:Object.assign({},oo.defines),uniforms:this.uniformsWeights,vertexShader:oo.vertexShader,fragmentShader:oo.fragmentShader}),this.uniformsBlend=gn.clone(za.uniforms),this.uniformsBlend.resolution.value.set(1/t,1/e),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new Ce({uniforms:this.uniformsBlend,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader}),this.fsQuad=new ii(null)}render(t,e,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,t.setRenderTarget(this.edgesRT),this.clear&&t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.materialWeights,t.setRenderTarget(this.weightsRT),this.clear&&t.clear(),this.fsQuad.render(t),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(),this.fsQuad.render(t))}setSize(t,e){this.edgesRT.setSize(t,e),this.weightsRT.setSize(t,e),this.materialEdges.uniforms.resolution.value.set(1/t,1/e),this.materialWeights.uniforms.resolution.value.set(1/t,1/e),this.materialBlend.uniforms.resolution.value.set(1/t,1/e)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};var ao=new I;function kn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ao.copy(t),ao[n]=0,ao.normalize();let c=.5*o/(o+a),u=1-ao.angleTo(i)/l;return Math.sign(ao[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Va=class extends Rn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new I,l=new I,c=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,p=new I,v=.5/s;for(let x=0,g=0;x<u.length;x+=3,g+=2)switch(a.fromArray(u,x),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[x+0]=c.x*Math.sign(a.x)+l.x*r,u[x+1]=c.y*Math.sign(a.y)+l.y*r,u[x+2]=c.z*Math.sign(a.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/m)){case 0:p.set(1,0,0),d[g+0]=kn(p,l,"z","y",r,n),d[g+1]=1-kn(p,l,"y","z",r,e);break;case 1:p.set(-1,0,0),d[g+0]=1-kn(p,l,"z","y",r,n),d[g+1]=1-kn(p,l,"y","z",r,e);break;case 2:p.set(0,1,0),d[g+0]=1-kn(p,l,"x","z",r,t),d[g+1]=kn(p,l,"z","x",r,n);break;case 3:p.set(0,-1,0),d[g+0]=1-kn(p,l,"x","z",r,t),d[g+1]=1-kn(p,l,"z","x",r,n);break;case 4:p.set(0,0,1),d[g+0]=1-kn(p,l,"x","y",r,t),d[g+1]=1-kn(p,l,"y","x",r,e);break;case 5:p.set(0,0,-1),d[g+0]=kn(p,l,"x","y",r,t),d[g+1]=1-kn(p,l,"y","x",r,e);break}}};function Af(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new We,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let p=0;p<m.count;++p)f.push(m.getX(p)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=wf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let m=[];for(let v=0;v<o[u].length;++v)m.push(o[u][v][d]);let p=wf(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}return l}function wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new yn(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,m=u.count;d<m;d++)for(let p=0;p<e;p++){let v=u.getComponent(d,p);a.setComponent(d+f,p,v)}}else o.set(u.array,l);l+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function ye(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ce(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function ke(i,t=!0){let e=new On(i);return e.wrapS=e.wrapT=qn,e.anisotropy=8,t&&(e.colorSpace=Ne),e}function sx(i,t,e){let n=ye(e),s=new Float32Array(t*t);for(let a=0;a<s.length;a++)s[a]=n();let r=new Float32Array(i*i),o=t/i;for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=l*o,u=a*o,f=Math.floor(c),d=Math.floor(u),m=c-f,p=u-d;m=m*m*(3-2*m),p=p*p*(3-2*p);let v=(f+1)%t,x=(d+1)%t,g=s[d*t+f],b=s[d*t+v],_=s[x*t+f],y=s[x*t+v];r[a*i+l]=g+(b-g)*m+(_-g)*p+(g-b-_+y)*m*p}return r}function cn(i,t,e=5,n=4){let s=new Float32Array(i*i),r=1,o=0,a=n;for(let l=0;l<e;l++){let c=sx(i,a,t+l*101);for(let u=0;u<s.length;u++)s[u]+=c[u]*r;o+=r,r*=.5,a*=2}for(let l=0;l<s.length;l++)s[l]/=o;return s}function Rf(i=16){let e=ye(7),n=ce(2048,2048),s=n.getContext("2d"),r=ce(2048,2048),o=r.getContext("2d"),a=2048/i,l=.6*a,c=Math.round(2048/l),u=2048/c;o.fillStyle="#808080",o.fillRect(0,0,2048,2048);for(let v=0;v<c;v++){let x=-e()*6*a;for(;x<2048;){let g=(4+e()*5)*a,b=61+e()*7,_=36+e()*8,y=31+e()*4;s.fillStyle=`hsl(${y} ${_}% ${b}%)`,s.fillRect(x,v*u,g,u);let P=46;for(let A=0;A<P;A++){let C=v*u+e()*u,D=x+e()*g,T=(.6+e()*3)*a;s.strokeStyle=e()<.5?`rgba(120,84,48,${.035+e()*.06})`:`rgba(255,244,225,${.04+e()*.07})`,s.lineWidth=.6+e()*1.6,s.beginPath(),s.moveTo(D,C),s.bezierCurveTo(D+T*.3,C+(e()-.5)*3,D+T*.7,C+(e()-.5)*3,D+T,C+(e()-.5)*2),s.stroke()}s.fillStyle="rgba(96,66,38,0.38)",s.fillRect(x+g-1,v*u,1.6,u),o.fillStyle="#5a5a5a",o.fillRect(x+g-1,v*u,2,u),x+=g}s.fillStyle="rgba(96,66,38,0.34)",s.fillRect(0,v*u-.8,2048,1.6),o.fillStyle="#585858",o.fillRect(0,v*u-1,2048,2)}let f=cn(256,21,3,3),d=ce(256,256),m=d.getContext("2d"),p=m.createImageData(256,256);for(let v=0;v<f.length;v++){let x=f[v];p.data[v*4]=x>.5?255:80,p.data[v*4+1]=x>.5?240:55,p.data[v*4+2]=x>.5?215:30,p.data[v*4+3]=Math.abs(x-.5)*70}return m.putImageData(p,0,0),s.drawImage(d,0,0,2048,2048),{map:ke(n),bump:ke(r,!1)}}function Th(i=3,t=[205,203,200],e=!0){let s=ce(1024,1024),r=s.getContext("2d"),o=cn(1024,i,5,2),a=cn(1024,i+50,6,3),l=cn(1024,i+90,5,6),c=r.createImageData(1024,1024);for(let u=0;u<o.length;u++){let f=(o[u]-.5)*20,d=1-Math.abs(a[u]*2-1),m=Math.pow(d,34)*30,p=1-Math.abs(l[u]*2-1),v=Math.pow(p,26)*16,x=e?m+v:-(m+v);c.data[u*4]=t[0]+f+x,c.data[u*4+1]=t[1]+f+x,c.data[u*4+2]=t[2]+f+x+1,c.data[u*4+3]=255}return r.putImageData(c,0,0),ke(s)}function Cf(){let t=ce(512,512),e=t.getContext("2d"),n=ce(512,512),s=n.getContext("2d");e.fillStyle="#d9d6cf",e.fillRect(0,0,512,512),s.fillStyle="#404040",s.fillRect(0,0,512,512);let r=512/6,o=512/2,a=ye(11);for(let l=0;l<6;l++)for(let c=-1;c<3;c++){let u=c*o+(l%2?o/2:0),f=95+a()*2.5;e.fillStyle=`hsl(42 18% ${f}%)`,e.fillRect(u+2,l*r+2,o-4,r-4),s.fillStyle="#c0c0c0",s.fillRect(u+3,l*r+3,o-6,r-6)}return{map:ke(t),bump:ke(n,!1)}}function lo(i=5,t=38){let n=ce(512,512),s=n.getContext("2d"),r=cn(512,i,5,24),o=s.createImageData(512,512),a=ye(i);for(let l=0;l<512;l++)for(let c=0;c<512;c++){let u=l*512+c,f=((c>>1)+(l>>1))%2?4:-4,d=Math.abs((c+l)%64-32)<2||Math.abs((c-l+6400)%64-32)<2?-9:0,m=222+(r[u]-.5)*34+f+d+(a()-.5)*10;o.data[u*4]=m,o.data[u*4+1]=m-7,o.data[u*4+2]=m-22,o.data[u*4+3]=255}return s.putImageData(o,0,0),ke(n)}function wh(i=9,t=96){let n=ce(256,256),s=n.getContext("2d"),r=cn(256,i,3,t),o=s.createImageData(256,256);for(let a=0;a<r.length;a++){let l=90+r[a]*150;o.data[a*4]=o.data[a*4+1]=o.data[a*4+2]=l,o.data[a*4+3]=255}return s.putImageData(o,0,0),ke(n,!1)}function Ga(i=36,t=14,e=78){let s=ce(512,512),r=s.getContext("2d"),o=ye(31),a=8,l=512/a;for(let c=0;c<a;c++){r.fillStyle=`hsl(${i} ${t}% ${e+o()*5}%)`,r.fillRect(0,c*l,512,l);for(let u=0;u<30;u++){r.strokeStyle=`rgba(110,95,75,${.04+o()*.05})`,r.lineWidth=1;let f=c*l+o()*l,d=o()*512;r.beginPath(),r.moveTo(d,f),r.lineTo(d+40+o()*160,f+(o()-.5)*2),r.stroke()}r.fillStyle="rgba(70,60,48,0.45)",r.fillRect(0,c*l,512,2)}return ke(s)}function Pf(i="#f1f0ea"){let e=ce(512,512),n=e.getContext("2d"),s=ye(77);n.fillStyle=i,n.fillRect(0,0,512,512);let r=8,o=512/r;for(let a=0;a<r;a++){let l=-s()*40;for(;l<512;){let u=30+s()*46;n.fillStyle=`rgba(120,118,108,${s()*.07})`,n.fillRect(l,a*o,u,o),n.fillStyle="rgba(96,94,86,0.5)",n.fillRect(l+u-1.5,a*o,1.5,o),l+=u}let c=n.createLinearGradient(0,a*o,0,a*o+9);c.addColorStop(0,"rgba(60,58,52,0.55)"),c.addColorStop(1,"rgba(60,58,52,0)"),n.fillStyle=c,n.fillRect(0,a*o,512,9)}return ke(e)}function Ah(i="#f3f2ec",t=10){let n=ce(512,512),s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,512,512);let r=512/t;for(let o=0;o<t;o++)s.fillStyle="rgba(96,118,130,0.5)",s.fillRect(0,o*r,512,2),s.fillStyle="rgba(255,255,255,0.4)",s.fillRect(0,o*r+2,512,2);return ke(n)}function Rh(i=!1){let t=ce(16,512),e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,512);i?(n.addColorStop(0,"#0d1626"),n.addColorStop(.42,"#263650"),n.addColorStop(.5,"#c98f6b"),n.addColorStop(.515,"#2a3238"),n.addColorStop(1,"#161a1c")):(n.addColorStop(0,"#7fb0e0"),n.addColorStop(.4,"#c3dcf2"),n.addColorStop(.497,"#f2f6f8"),n.addColorStop(.51,"#a9b89a"),n.addColorStop(.6,"#8fa583"),n.addColorStop(1,"#7c9272")),e.fillStyle=n,e.fillRect(0,0,16,512);let s=new On(t);return s.colorSpace=Ne,s}function Wa(i=33,t=36,e=68,n=17){let r=ye(n),o=ce(512,512),a=o.getContext("2d");a.fillStyle=`hsl(${i} ${t}% ${e}%)`,a.fillRect(0,0,512,512);for(let l=0;l<900;l++){let c=r()*512,u=r()*512,f=60+r()*380,d=r()<.55;a.strokeStyle=d?`hsla(${i-4} ${t+6}% ${e-22}% / ${.05+r()*.09})`:`hsla(${i+3} ${t}% ${Math.min(96,e+16)}% / ${.05+r()*.08})`,a.lineWidth=.6+r()*2,a.beginPath(),a.moveTo(u,c),a.bezierCurveTo(u+f*.33,c+(r()-.5)*5,u+f*.66,c+(r()-.5)*5,u+f,c+(r()-.5)*4),a.stroke()}return ke(o)}function Ch(i=4,t=["#e9e4da","#c9d5d6","#8fa9b0","#d9c9ad","#f4f1ea"]){let s=ye(i),r=ce(512,384),o=r.getContext("2d");o.fillStyle=t[4],o.fillRect(0,0,512,384);let a=0;for(let c=0;c<9;c++){let u=20+s()*80,f=o.createLinearGradient(0,a,0,a+u),d=t[Math.floor(s()*t.length)];f.addColorStop(0,"rgba(255,255,255,0)"),f.addColorStop(.5,d),f.addColorStop(1,"rgba(255,255,255,0)"),o.globalAlpha=.55+s()*.4,o.fillStyle=f,o.fillRect(0,a-10,512,u+20),a+=u*.62}o.globalAlpha=1;for(let c=0;c<260;c++){o.strokeStyle=`rgba(255,255,255,${.04+s()*.08})`,o.lineWidth=1+s()*5;let u=s()*384,f=s()*512;o.beginPath(),o.moveTo(f,u),o.lineTo(f+40+s()*220,u+(s()-.5)*8),o.stroke()}let l=new On(r);return l.colorSpace=Ne,l}function gr(i,t=2){let e=i.width,n=i.height,s=i.getContext("2d").getImageData(0,0,e,n).data,r=ce(e,n),o=r.getContext("2d"),a=o.createImageData(e,n),l=a.data;for(let c=0;c<n;c++){let u=(c-1+n)%n*e,f=(c+1)%n*e,d=c*e;for(let m=0;m<e;m++){let p=s[(d+(m-1+e)%e)*4],v=s[(d+(m+1)%e)*4],x=s[(u+m)*4],g=s[(f+m)*4],b=(v-p)/255*t,_=(g-x)/255*t,y=Math.sqrt(b*b+_*_+1),P=(d+m)*4;l[P]=(-b/y*.5+.5)*255,l[P+1]=(_/y*.5+.5)*255,l[P+2]=(1/y*.5+.5)*255,l[P+3]=255}}return o.putImageData(a,0,0),ke(r,!1)}function If(i,t,e){let n=i.width,s=i.height,r=i.getContext("2d").getImageData(0,0,n,s).data,o=ce(n,s),a=o.getContext("2d"),l=a.createImageData(n,s),c=l.data;for(let u=0;u<n*s;u++){let f=Math.max(0,Math.min(255,t+(128-r[u*4])*e));c[u*4]=c[u*4+1]=c[u*4+2]=f,c[u*4+3]=255}return a.putImageData(l,0,0),ke(o,!1)}function Df(i=12){let e=ye(41),n=ce(2048,2048),s=n.getContext("2d"),r=ce(2048,2048),o=r.getContext("2d");o.fillStyle="#808080",o.fillRect(0,0,2048,2048);let a=2048/i,l=Math.round(i/.64),c=2048/l,u=d=>{d(s,!1),d(o,!0)};function f(d,m,p){let v=32+e()*4,x=25+e()*8,g=63+e()*8;s.save(),o.save();for(let y of[s,o])y.beginPath(),y.rect(d,m,p,c),y.clip();s.fillStyle=`hsl(${v} ${x}% ${g}%)`,s.fillRect(d,m,p,c);for(let y=0;y<3;y++){let P=m+e()*c,A=c*(.15+e()*.3),C=s.createLinearGradient(0,P-A,0,P+A),D=e()<.5;C.addColorStop(0,"rgba(0,0,0,0)"),C.addColorStop(.5,D?"rgba(96,62,30,0.10)":"rgba(255,238,205,0.12)"),C.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=C,s.fillRect(d,P-A,p,A*2)}let b=e()<.3,_=b?34:78;for(let y=0;y<_;y++){let P=m+e()*c,A=e()*2.2,C=.004+e()*.012,D=e()*6.28,T=.05+e()*.13,S=.5+e()*1.4;u((L,H)=>{L.strokeStyle=H?`rgba(0,0,0,${T*1.3})`:`rgba(112,78,44,${T})`,L.lineWidth=S,L.beginPath();let z=0;for(let G=d-4;G<=d+p+24;G+=24){z+=(e()-.5)*.9;let et=P+A*Math.sin(G*C+D)+z;G===d-4?L.moveTo(G,et):L.lineTo(G,et)}L.stroke()})}if(b){let y=m+c*(.35+e()*.3),P=d+e()*300;for(;P<d+p+200;){let A=380+e()*520,C=e()<.5?1:-1,D=7+Math.floor(e()*5);for(let T=1;T<=D;T++){let S=T*(c*.5/D)*(.85+e()*.3),L=P+C*T*16,H=.07+e()*.12,z=.8+e()*1.5;u((G,et)=>{G.strokeStyle=et?`rgba(0,0,0,${H*1.3})`:`rgba(108,74,40,${H})`,G.lineWidth=z;for(let q of[-1,1]){G.beginPath();for(let nt=0;nt<=1.0001;nt+=.05){let W=L-C*nt*A,ft=y+q*S*Math.sqrt(nt);nt===0?G.moveTo(W,ft):G.lineTo(W,ft)}G.stroke()}})}P+=A*(.9+e()*.8)}}for(let y=0;y<p*.5;y++){let P=d+e()*p,A=m+e()*c,C=3+e()*9;s.fillStyle=`rgba(84,54,26,${.1+e()*.16})`,s.fillRect(P,A,C,1),o.fillStyle="rgba(0,0,0,0.3)",o.fillRect(P,A,C,1)}for(let y=0;y<p*.05;y++){let P=d+e()*p,A=m+e()*c;s.strokeStyle=`rgba(255,243,220,${.1+e()*.14})`,s.lineWidth=1+e(),s.beginPath(),s.moveTo(P,A),s.lineTo(P+5+e()*14,A+(e()-.5)*5),s.stroke()}if(e()<.1){let y=d+p*(.2+e()*.6),P=m+c*(.3+e()*.4),A=5+e()*7,C=s.createRadialGradient(y,P,1,y,P,A*1.6);C.addColorStop(0,"rgba(58,36,18,0.85)"),C.addColorStop(.55,"rgba(92,60,30,0.45)"),C.addColorStop(1,"rgba(92,60,30,0)"),s.fillStyle=C,s.beginPath(),s.ellipse(y,P,A*2.2,A*1.3,0,0,6.3),s.fill()}s.restore(),o.restore();for(let[y,P]of[[s,"rgba(58,38,20,0.5)"],[o,"rgba(0,0,0,0.75)"]])y.fillStyle=P,y.fillRect(d,m,p,1.6),y.fillRect(d,m+c-1.6,p,1.6),y.fillRect(d+p-2,m,2.4,c);o.fillStyle="rgba(0,0,0,0.25)",o.fillRect(d,m+1.6,p,2.5),o.fillRect(d,m+c-4.1,p,2.5)}for(let d=0;d<l;d++){let m=-e()*8*a;for(;m<2048;){let p=(5+e()*5.5)*a,v={s:e};f(m,d*c,p),m+=p}}return{map:ke(n),normal:gr(r,2.6),rough:If(r,108,.75)}}function Xa(i=33,t=34,e=66,n=61){let r=ye(n),o=ce(1024,1024),a=o.getContext("2d"),l=ce(1024,1024),c=l.getContext("2d");a.fillStyle=`hsl(${i} ${t}% ${e}%)`,a.fillRect(0,0,1024,1024),c.fillStyle="#808080",c.fillRect(0,0,1024,1024);for(let u=0;u<6;u++){let f=r()*1024,d=30+r()*120,m=a.createLinearGradient(0,f-d,0,f+d);m.addColorStop(0,"rgba(0,0,0,0)"),m.addColorStop(.5,r()<.5?`hsla(${i-4} ${t}% ${e-18}% / 0.16)`:`hsla(${i+3} ${t}% ${Math.min(95,e+14)}% / 0.18)`),m.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=m,a.fillRect(0,f-d,1024,d*2)}for(let u=0;u<620;u++){let f=r()*1024,d=r()*1.6,m=1+Math.floor(r()*3),p=r()*6.28,v=.06+r()*.2,x=.5+r()*1.4;for(let[g,b]of[[a,`hsla(${i-5} ${t+8}% ${e-30}% / ${v})`],[c,`rgba(0,0,0,${v})`]]){g.strokeStyle=b,g.lineWidth=x,g.beginPath();for(let _=0;_<=1024;_+=32){let y=f+d*Math.sin(_/1024*6.2832*m+p);_?g.lineTo(_,y):g.moveTo(_,y)}g.stroke()}}for(let u=0;u<2600;u++){let f=r()*1024,d=r()*1024,m=3+r()*10;a.fillStyle=`hsla(${i-6} ${t}% ${e-34}% / ${.1+r()*.15})`,a.fillRect(f,d,m,1),c.fillStyle="rgba(0,0,0,0.28)",c.fillRect(f,d,m,1)}return{map:ke(o),normal:gr(l,1.8)}}function Lf(i=5,t=[199,197,194],e=14){let s=ye(i),r=ce(2048,2048),o=r.getContext("2d"),a=512,l=cn(a,i,5,3),c=cn(a,i+9,4,14),u=ce(a,a),f=u.getContext("2d"),d=f.createImageData(a,a);for(let v=0;v<l.length;v++){let x=(l[v]-.5)*34+(c[v]-.5)*12;d.data[v*4]=t[0]+x,d.data[v*4+1]=t[1]+x,d.data[v*4+2]=t[2]+x+1.5,d.data[v*4+3]=255}f.putImageData(d,0,0),o.imageSmoothingQuality="high",o.drawImage(u,0,0,2048,2048),o.lineCap="round",o.lineJoin="round";let m=.42+s()*.25;function p(v,x,g,b,_,y,P,A){let C=[[v,x]],D=g;for(let T=0;T<b;T+=16)D+=(s()-.5)*.62,D=g+(D-g)*.9,v+=Math.cos(D)*16,x+=Math.sin(D)*16,C.push([v,x]),A<2&&s()<.028&&p(v,x,D+(s()<.5?1:-1)*(.35+s()*.6),80+s()*b*.4,_*.55,y*.85,P,A+1);for(let T of[-2048,0,2048])for(let S of[-2048,0,2048])for(let[L,H]of[[9,.07],[4,.16],[1.6,.4],[.7,.9]])o.strokeStyle=`rgba(${P},${y*H})`,o.lineWidth=_*L,o.beginPath(),C.forEach((z,G)=>G?o.lineTo(z[0]+T,z[1]+S):o.moveTo(z[0]+T,z[1]+S)),o.stroke()}for(let v=0;v<7;v++)p(s()*2048,s()*2048,m+(s()-.5)*.4,800+s()*1500,2+s()*3.2,.34+s()*.3,"244,243,240",0);for(let v=0;v<16;v++)p(s()*2048,s()*2048,m+(s()-.5)*.8,250+s()*700,.8+s()*.8,.22+s()*.25,"238,237,234",1);for(let v=0;v<9;v++)p(s()*2048,s()*2048,m+(s()-.5)*.6,300+s()*900,.7+s()*1,.2+s()*.22,"128,126,124",1);return ke(r)}function Uf(){let t=ye(77),e=ce(512,512),n=e.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,512,512);for(let s=0;s<5200;s++){let r=t()*512,o=t()*512,a=60+t()*420;n.fillStyle=t()<.5?`rgba(0,0,0,${.08+t()*.3})`:`rgba(255,255,255,${.08+t()*.3})`,n.fillRect(r,o,1,a),o+a>512&&n.fillRect(r,o-512,1,a)}return{normal:gr(e,1.1),rough:If(e,50,.36)}}function Nf(){let t=ye(19),e=ce(1024,1024),n=e.getContext("2d"),s=ce(1024,1024),r=s.getContext("2d");n.fillStyle="#cfccc5",n.fillRect(0,0,1024,1024),r.fillStyle="#202020",r.fillRect(0,0,1024,1024);let o=12,a=4,l=1024/o,c=1024/a,u=3;for(let f=0;f<o;f++)for(let d=-1;d<=a;d++){let m=d*c+(f%2?c/2:0),p=f*l;n.fillStyle=`hsl(${40+t()*8} ${10+t()*8}% ${93.5+t()*3.5}%)`,n.fillRect(m+u,p+u,c-u*2,l-u*2);let v=n.createLinearGradient(m,p,m+c,p+l);v.addColorStop(0,"rgba(255,255,255,0.25)"),v.addColorStop(1,"rgba(120,112,100,0.06)"),n.fillStyle=v,n.fillRect(m+u,p+u,c-u*2,l-u*2);for(let x=0;x<7;x++){let g=Math.round(110+x*18+(t()-.5)*6);r.fillStyle=`rgb(${g},${g},${g})`,r.fillRect(m+u+x,p+u+x,c-(u+x)*2,l-(u+x)*2)}}return{map:ke(e),normal:gr(s,2.2)}}function Ya(i=6,t=26,e=3){let s=ye(e),r=ce(256,256),o=r.getContext("2d"),a=o.createImageData(256,256),l=Math.PI*2/i;for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(Math.floor(u/(i/2))+Math.floor(c/(i/2)))%2?1:-1,d=128+46*Math.sin(u*l)*Math.sin(c*l)*f+(s()-.5)*t,m=(c*256+u)*4;a.data[m]=a.data[m+1]=a.data[m+2]=d,a.data[m+3]=255}return o.putImageData(a,0,0),gr(r,2.4)}function Of(i=13){let e=cn(512,i,3,90),n=ce(512,512),s=n.getContext("2d"),r=s.createImageData(512,512);for(let o=0;o<e.length;o++){let a=Math.pow(e[o],1.6)*330;r.data[o*4]=r.data[o*4+1]=r.data[o*4+2]=Math.min(255,a),r.data[o*4+3]=255}return s.putImageData(r,0,0),gr(n,3.2)}function Ff(i,t,e,n){let o=ye(i),a=ce(96,384),l=a.getContext("2d");l.fillStyle=`hsl(${t} ${e}% ${n}%)`,l.fillRect(0,0,96,384);for(let p=0;p<900;p++)l.fillStyle=`rgba(${o()<.5?"0,0,0":"255,255,255"},${.03+o()*.05})`,l.fillRect(o()*96,o()*384,1+o()*2,1);let c=n>55?"rgba(40,36,30,0.82)":"rgba(244,236,214,0.9)",u=n>55?"rgba(120,96,48,0.8)":"rgba(214,184,116,0.9)";l.fillStyle=u,l.fillRect(8,22,80,3),l.fillRect(8,358,80,3),o()<.6&&(l.fillRect(8,30,80,1.5),l.fillRect(8,351,80,1.5));let f=60+o()*60,d=2+Math.floor(o()*3);o()<.45&&(l.fillStyle=n>55?`hsl(${t} ${e}% ${n-30}%)`:`hsl(${t} ${Math.max(0,e-10)}% ${n+32}%)`,l.fillRect(12,f-12,72,d*20+20)),l.fillStyle=c;for(let p=0;p<d;p++){let v=56*(.55+o()*.45);l.fillRect((96-v)/2,f+p*20,v,7+o()*4)}l.fillRect(96/2-12,314,24,3),l.fillRect(96/2-8,322,16,2);let m=new On(a);return m.colorSpace=Ne,m.anisotropy=8,m}function Bf(){let t=ye(5),e=ce(128,128),n=e.getContext("2d");n.fillStyle="#efe7d6",n.fillRect(0,0,128,128);for(let r=0;r<128;r+=2)n.fillStyle=`rgba(120,104,78,${.1+t()*.2})`,n.fillRect(r,0,1,128);return ke(e)}function kf(){let t=ce(128,128),e=t.getContext("2d");e.fillStyle="#f1ece0",e.fillRect(0,0,128,128),e.fillStyle="#7f95a6";for(let s of[18,26,34,94,102,110])e.fillRect(s,0,4,128);let n=new On(t);return n.colorSpace=Ne,n}function _s(i=1,t=1024,e=640,n={}){let s=ye(i),r=ce(t,e),o=r.getContext("2d"),a=e*(n.horizon??.44),l=o.createLinearGradient(0,0,0,a);l.addColorStop(0,n.skyTop||"#8fb0c8"),l.addColorStop(.62,"#cfdde2"),l.addColorStop(1,n.glow||"#f3e6d2"),o.fillStyle=l,o.fillRect(0,0,t,a);for(let p=0;p<16;p++){let v=s()*t,x=s()*a*.8,g=70+s()*230,b=12+s()*38;o.save(),o.translate(v,x),o.scale(1,b/g);let _=o.createRadialGradient(0,0,0,0,0,g);_.addColorStop(0,`rgba(255,253,248,${.35+s()*.4})`),_.addColorStop(1,"rgba(255,253,248,0)"),o.fillStyle=_,o.beginPath(),o.arc(0,0,g,0,6.3),o.fill(),o.restore()}let c=e*(n.shoreL??.78),u=e*(n.shoreR??.66);l=o.createLinearGradient(0,a,0,e*.8),l.addColorStop(0,n.deep||"#3d6a82"),l.addColorStop(.45,"#5f97a6"),l.addColorStop(1,"#b4d4cd"),o.fillStyle=l,o.fillRect(0,a,t,e-a),o.fillStyle="rgba(255,250,240,0.35)",o.fillRect(0,a-1.5,t,3);for(let p=0;p<900;p++){let v=a+Math.pow(s(),1.4)*(e*.8-a),x=s()*t,g=20+s()*140*(.3+(v-a)/e*2);o.strokeStyle=s()<.5?`rgba(255,255,255,${.05+s()*.13})`:`rgba(30,70,95,${.05+s()*.12})`,o.lineWidth=1+s()*3*(.4+(v-a)/e*2),o.beginPath(),o.moveTo(x,v),o.quadraticCurveTo(x+g/2,v+(s()-.5)*6,x+g,v+(s()-.5)*4),o.stroke()}let f=p=>c+(u-c)*(p/t)+Math.sin(p*.011+i)*9+Math.sin(p*.031)*4;for(let p=5;p>=0;p--){o.strokeStyle=`rgba(255,255,255,${.75-p*.11})`,o.lineWidth=2.5+p*.6,o.beginPath();for(let v=-10;v<=t+10;v+=8){let x=f(v)-6-p*(9+p*2.5)+Math.sin(v*.02+p*1.7)*5;v===-10?o.moveTo(v,x):o.lineTo(v,x)}o.stroke()}l=o.createLinearGradient(0,e*.66,0,e),l.addColorStop(0,"#cfc6ae"),l.addColorStop(.3,"#ddd2b8"),l.addColorStop(1,n.sand||"#ebdfc6"),o.fillStyle=l,o.beginPath(),o.moveTo(-10,e+10);for(let p=-10;p<=t+10;p+=8)o.lineTo(p,f(p));o.lineTo(t+10,e+10),o.closePath(),o.fill(),o.strokeStyle="rgba(110,140,150,0.28)",o.lineWidth=12,o.beginPath();for(let p=-10;p<=t+10;p+=8){let v=f(p)+8;p===-10?o.moveTo(p,v):o.lineTo(p,v)}o.stroke();for(let p=0;p<700;p++){let v=s()*t,x=f(v)+10+s()*(e-f(v)),g=10+s()*70;o.strokeStyle=s()<.5?`rgba(255,248,230,${.06+s()*.12})`:`rgba(150,128,96,${.05+s()*.1})`,o.lineWidth=1+s()*3,o.beginPath(),o.moveTo(v,x),o.lineTo(v+g,x+(s()-.5)*5),o.stroke()}let d=n.grass??3;for(let p=0;p<d;p++){let v=p%2?t*(.78+s()*.2):t*(s()*.22),x=e*(.9+s()*.12),g=150+s()*120;for(let b=0;b<g;b++){let _=v+(s()-.5)*t*.26,y=e*(.1+s()*.22),P=(s()-.35)*70,A=["96,104,62","140,132,78","176,160,104","74,92,60","200,186,132"];o.strokeStyle=`rgba(${A[Math.floor(s()*A.length)]},${.5+s()*.4})`,o.lineWidth=.8+s()*1.8,o.beginPath(),o.moveTo(_,x+s()*20),o.quadraticCurveTo(_+P*.2,x-y*.6,_+P,x-y),o.stroke()}}for(let p=0;p<5e3;p++)o.fillStyle=`rgba(${s()<.5?"255,255,255":"60,60,60"},${.02+s()*.035})`,o.fillRect(s()*t,s()*e,2,2);let m=new On(r);return m.colorSpace=Ne,m.anisotropy=8,m}var yi=(i,t,e)=>i+(t-i)*e,ys=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function Eh(i,t){t=Math.min(1,Math.max(0,t));for(let n=1;n<i.length;n++)if(t<=i[n][0]){let s=i[n-1],r=i[n],o=ys(s[0],r[0],t);return[yi(s[1],r[1],o),yi(s[2],r[2],o),yi(s[3],r[3],o)]}let e=i[i.length-1];return[e[1],e[2],e[3]]}function Ph(i){let t=new On(i);return t.colorSpace=Ne,t.anisotropy=8,t}function qa(i=3){let e=ce(1024,1024),n=e.getContext("2d"),s=n.createImageData(1024,1024),r=s.data,o=cn(1024,i,5,3),a=cn(1024,i+7,5,8),l=cn(1024,i+19,4,40),c=cn(1024,i+31,3,120),u=[[0,16,62,92],[.35,30,104,128],[.7,66,158,168],[1,150,212,204]],f=[[0,184,160,126],[.35,208,188,154],[1,236,223,198]];for(let m=0;m<1024;m++)for(let p=0;p<1024;p++){let v=m*1024+p,x=p/1024,g=m/1024,b=x*.62+g*.82-.8+(o[v]-.5)*.42+(a[v]-.5)*.09,_;if(b<0){_=Eh(u,1+b*2.6+(a[v]-.5)*.25);let D=Math.sin((b+(a[v]-.5)*.1)*58)*.5+.5,T=ys(.8,.97,D)*ys(.42,.62,l[v]+b*.9+.22),S=Math.min(1,T*.9);_=[yi(_[0],250,S),yi(_[1],252,S),yi(_[2],250,S)]}else{_=Eh(f,b*5.5+(l[v]-.5)*.25);let D=(c[v]-.5)*16;_=[_[0]+D,_[1]+D,_[2]+D]}let y=Math.abs(b-.004-(l[v]-.5)*.035),P=(1-ys(.012,.05,y))*ys(.3,.55,l[v]*.6+c[v]*.5+(b<0?.12:0)),A=b<0?(1-ys(0,.11,-b))*.5*ys(.4,.6,l[v]):0,C=Math.min(1,P+A);r[v*4]=yi(_[0],252,C),r[v*4+1]=yi(_[1],253,C),r[v*4+2]=yi(_[2],250,C),r[v*4+3]=255}n.putImageData(s,0,0);let d=ye(i);for(let m=0;m<5e3;m++)n.fillStyle=`rgba(${d()<.5?"255,255,255":"50,60,60"},${.02+d()*.03})`,n.fillRect(d()*1024,d()*1024,2,2);return Ph(e)}function Za(i=5){let e=ce(1024,1024),n=e.getContext("2d"),s=n.createImageData(1024,1024),r=s.data,o=cn(1024,i,4,2),a=cn(1024,i+3,5,6),l=cn(1024,i+9,4,48),c=[[0,244,240,232],[.16,226,232,232],[.3,176,204,216],[.42,96,148,178],[.52,30,66,98],[.6,44,104,126],[.7,120,180,176],[.78,208,224,212],[.84,222,198,150],[.9,240,232,214],[1,246,242,234]];for(let f=0;f<1024;f++)for(let d=0;d<1024;d++){let m=f*1024+d,p=Math.floor(d/9)%1024,v=l[f*1024+p],x=f/1024+(o[m]-.5)*.2+(a[m]-.5)*.07+(v-.5)*.045,g=Eh(c,x),b=(v-.5)*22+(a[m]-.5)*14;r[m*4]=g[0]+b,r[m*4+1]=g[1]+b,r[m*4+2]=g[2]+b,r[m*4+3]=255}n.putImageData(s,0,0);let u=ye(i);for(let f=0;f<260;f++){let d=1024*(.3+u()*.55),m=u()*1024,p=60+u()*380;n.strokeStyle=`rgba(255,255,255,${.03+u()*.09})`,n.lineWidth=1+u()*7,n.beginPath(),n.moveTo(m,d),n.lineTo(m+p,d+(u()-.5)*6),n.stroke()}n.strokeStyle="rgba(196,160,92,0.75)",n.lineWidth=3,n.beginPath();for(let f=0;f<=1024;f+=16){let d=834.56+Math.sin(f*.011+i)*6+(a[Math.floor(819.2)*1024+Math.min(1023,f)]-.5)*30;f?n.lineTo(f,d):n.moveTo(f,d)}n.stroke();for(let f=0;f<5e3;f++)n.fillStyle=`rgba(${u()<.5?"255,255,255":"40,50,60"},${.02+u()*.03})`,n.fillRect(u()*1024,u()*1024,2,2);return Ph(e)}function Ih(i=7){let n=ye(i),s=ce(1200,800),r=s.getContext("2d"),o=800*.63,a=r.createLinearGradient(0,0,0,o);a.addColorStop(0,"#7fa8c6"),a.addColorStop(.6,"#b4cfdd"),a.addColorStop(1,"#d9e0da"),r.fillStyle=a,r.fillRect(0,0,1200,o);for(let c=0;c<22;c++){let u=n()*1200,f=n()*o*.75,d=90+n()*260,m=14+n()*44;r.save(),r.translate(u,f),r.scale(1,m/d);let p=r.createRadialGradient(0,0,0,0,0,d);p.addColorStop(0,`rgba(255,253,248,${.22+n()*.3})`),p.addColorStop(1,"rgba(255,253,248,0)"),r.fillStyle=p,r.beginPath(),r.arc(0,0,d,0,6.3),r.fill(),r.restore()}r.fillStyle="#7f98a6",r.beginPath(),r.moveTo(0,o);for(let c=0;c<=1200*.46;c+=12)r.lineTo(c,o-16-Math.sin(c*.012)*7-n()*4-10*(1-c/(1200*.46)));r.lineTo(1200*.5,o),r.closePath(),r.fill(),a=r.createLinearGradient(0,o,0,800),a.addColorStop(0,"#6f9fb4"),a.addColorStop(.5,"#4f879e"),a.addColorStop(1,"#3a708a"),r.fillStyle=a,r.fillRect(0,o,1200,800-o);for(let c=0;c<1300;c++){let u=o+Math.pow(n(),1.3)*(800-o),f=n()*1200,d=(u-o)/(800-o),m=14+n()*150*(.3+d);r.strokeStyle=n()<.55?`rgba(255,255,255,${.05+n()*.14})`:`rgba(24,60,84,${.05+n()*.13})`,r.lineWidth=1+n()*3.5*(.4+d),r.beginPath(),r.moveTo(f,u),r.lineTo(f+m,u+(n()-.5)*3),r.stroke()}let l=(c,u,f)=>{let d=o+26*u;for(let m=0;m<26;m++){let p=d+6+m*5.2*u,v=(34-m*.9)*u*(.6+n()*.7);r.strokeStyle=`rgba(255,252,244,${.5-m*.017})`,r.lineWidth=2.2*u,r.beginPath(),r.moveTo(c-v+(n()-.5)*10*u,p),r.lineTo(c+v*.6+(n()-.5)*10*u,p),r.stroke()}r.fillStyle="#fbf7ee",r.beginPath(),r.moveTo(c+2*u,d-6*u),r.lineTo(c+(4+f)*u,d-150*u),r.lineTo(c+62*u,d-8*u),r.closePath(),r.fill(),r.fillStyle="#ece4d4",r.beginPath(),r.moveTo(c-3*u,d-8*u),r.lineTo(c+(3+f)*u,d-132*u),r.lineTo(c-40*u,d-8*u),r.closePath(),r.fill(),r.strokeStyle="rgba(120,130,140,0.5)",r.lineWidth=1.5*u,r.beginPath(),r.moveTo(c,d),r.lineTo(c+(4+f)*u,d-152*u),r.stroke(),r.fillStyle="#24465c",r.beginPath(),r.moveTo(c-46*u,d-6*u),r.lineTo(c+66*u,d-6*u),r.lineTo(c+54*u,d+6*u),r.lineTo(c-38*u,d+6*u),r.closePath(),r.fill(),r.fillStyle="rgba(255,255,255,0.8)",r.fillRect(c-44*u,d-7*u,108*u,2.2*u)};l(1200*.6,1.25,6),l(1200*.3,.62,3),l(1200*.83,.42,2);for(let c=0;c<6e3;c++)r.fillStyle=`rgba(${n()<.5?"255,255,255":"50,60,70"},${.02+n()*.03})`,r.fillRect(n()*1200,n()*800,2,2);return Ph(s)}function co(i="#f6f4ee",t="#3f5873",e=8,n=.5,s=31){let o=ye(s),a=ce(512,512),l=a.getContext("2d");l.fillStyle=i,l.fillRect(0,0,512,512);let c=512/e;l.fillStyle=t;for(let u=0;u<e;u++)l.fillRect(Math.round(u*c),0,Math.round(c*n),512);for(let u=0;u<9e3;u++)l.fillStyle=o()<.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.04)",l.fillRect(o()*512,o()*512,1,2+o()*5);return ke(a)}function zf(i=5){let n=ye(i),s=ce(1024,512),r=s.getContext("2d");r.fillStyle="#f6f5f0",r.fillRect(0,0,1024,512);let o=l=>`rgba(42,74,128,${l})`;for(let[l,c]of[[18,10],[40,4],[416,4],[432,12]])r.fillStyle=o(.85),r.fillRect(0,l,1024,c);let a=8;for(let l=0;l<a;l++){let c=(l+.5)*(1024/a),u=512*.47;r.strokeStyle=o(.8),r.lineWidth=5,r.lineCap="round",r.beginPath(),r.moveTo(c,u+90),r.quadraticCurveTo(c-26,u,c+6,u-96),r.stroke();for(let f=0;f<7;f++){let d=f/6,m=c-14*Math.sin(d*3.14),p=u+80-d*160,v=f%2?1:-1;r.fillStyle=o(.55+n()*.3),r.beginPath(),r.ellipse(m+v*26,p-8,22,9,v*-.6,0,6.2832),r.fill()}r.fillStyle=o(.75);for(let f=0;f<5;f++){let d=f/5*6.2832;r.beginPath(),r.ellipse(c+6+Math.cos(d)*15,u-104+Math.sin(d)*15,11,7,d,0,6.2832),r.fill()}r.fillStyle="#f6f5f0",r.beginPath(),r.arc(c+6,u-104,6,0,6.2832),r.fill()}return ke(s)}var Je={address:"387 Birch Road",page_title:"387 Birch Road 3D",subtitle:"3D model and renderings",note:"Illustrative model and renderings, not photographs. Layout and room sizes follow the builder\u2019s floor plans. Finishes follow the builder\u2019s kitchen rendering; furnishings are for illustration. Ceilings shown at 9 ft; third-level ceilings follow the roof. The outlook from the deck is illustrative. The home is under construction and details may change.",logo:{src:"img/homes-by-shoshana-black.svg",alt:"Homes by Shoshana",w:173,h:64},ceiling_ft:9,order:["main","second","third"],outside:{comment:"Plan x, y of each tree in MAIN-level plan coordinates, kind 0-2, scale. Lawn only west of lawn_west_of, so windows facing other ways look onto open sky.",ground_z:-10.5,lawn_west_of:34,sun_dir:[46,58,-62],trees:[[-30,-6,0,1],[-44,12,2,1],[-28,26,1,.95],[-42,40,0,1.05],[-22,50,2,.9],[-58,-2,2,1.1],[-60,30,0,1.15],[-6,64,1,1],[13,57,0,.92],[29,70,2,1],[-20,78,0,1.1],[6,88,2,1.15],[-38,68,1,1.1],[82,-36,0,1],[62,-48,2,1],[18,-38,1,1],[-2,-46,0,1.05],[38,-58,2,1.1],[-24,-34,1,1]]},levels:{main:{name:"Main Level",busy:"Building the main level\u2026",center:[27.25,13.7],over:{target:[27.25,14.6,1],from:[77.25,79.7,58],fov:30},cube:[16.6,12.4,4.8],foot:[[-.6,-.6,55.1,28],[20.3,-4.4,27.6,-.6],[19,27.5,34.8,33.2],[27.6,-4.3,35.4,-.6]],rooms:[{id:"kitchen",name:"Kitchen",dim:"21\u2032 \xD7 15\u2032-6\u2033",p:[10.6,7.5,3.4],focus:[10.6,8.2,1],rect:[-.7,-.7,21.5,15.5]},{id:"dining",name:"Dining Room",dim:"17\u2032 \xD7 11\u2032-6\u2033",p:[8.75,21.3,3.2],focus:[8.75,21.4,1],rect:[-.7,15.5,17,28.2]},{id:"great",name:"Great Room",dim:"27\u2032 \xD7 18\u2032",p:[42.6,9,2.6],focus:[41,9,1],rect:[27.6,-.7,55.2,18.2]},{id:"study",name:"Study",dim:"15\u2032-6\u2033 \xD7 9\u2032",p:[46,23,2.6],focus:[45.9,23,1],rect:[37.2,18.2,55.2,28.2]},{id:"foyer",name:"Foyer",dim:"",p:[27,23.6,1.2],focus:[27,22.6,1],rect:[17,18,37.2,28.2]}],shots:[{id:"kitchen",room:"kitchen",name:"Kitchen",note:"21\u2032 \xD7 15\u2032-6\u2033 \xB7 toward the dining room",img:"kitchen.jpg",alt:"Kitchen: marble island with brass lantern pendants, white cabinets, sink under a window, dining room beyond.",cam:{eye:[19.5,3.2,5],look:[2.5,12,3.7],fov:47}},{id:"island",room:"kitchen",name:"Kitchen",note:"Island and range",img:"island.jpg",alt:"Kitchen island close up: veined marble top, upholstered stools, range and hood behind.",cam:{eye:[17.9,12.1,5.1],look:[10.4,7.3,3.1],fov:40}},{id:"dining",room:"dining",name:"Dining Room",note:"17\u2032 \xD7 11\u2032-6\u2033",img:"dining.jpg",alt:"Dining room: dark wood table set for eight under a brass light, windows on two sides.",cam:{eye:[15.9,16.5,5],look:[4.5,23.6,3.3],fov:52},exposure:1.45,retouch:[[1425,690,1460,765],[1455,25,1490,60]]},{id:"great",room:"great",name:"Great Room",note:"27\u2032 \xD7 18\u2032 \xB7 toward the fireplace",img:"great.jpg",alt:"Great room: marble fireplace wall between two windows, swivel chairs and a coffee table.",cam:{eye:[32.7,9,5],look:[52,9,3.6],fov:50},exposure:2},{id:"greatback",room:"great",name:"Great Room",note:"Toward the stair and kitchen",img:"greatback.jpg",alt:"Great room looking back: sofa, the stair on the left, the kitchen in the distance.",cam:{eye:[51.5,9,5],look:[28,10,3.6],fov:56},exposure:2},{id:"study",room:"study",name:"Study",note:"15\u2032-6\u2033 \xD7 9\u2032",img:"study.jpg",alt:"Study: desk and chair under a large coastal painting, side window with a tree outside, leather armchair by the large window.",cam:{eye:[37.8,24.8,5],look:[50,19.8,4.1],fov:58},exposure:1.35},{id:"foyer",room:"foyer",name:"Foyer",note:"Stair and elevator",img:"foyer.jpg",alt:"Foyer: front door, brass lantern, elevator and the stair to the second floor.",cam:{eye:[36.3,24.6,5],look:[23,19.6,3.8],fov:56},exposure:1.7,retouch:[[690,575,735,630],[785,665,830,725]]}],render:{y_offset:0,drop:0,glass:"principled",tree_quality:1,bark:1,fire:{x:[53,53.8],y:[7.2,10.8],z:[2.1,3.95]},extra_trees:[{at:[112,13.5],kind:1,scale:[.68,.68,1.08],why:"the one tree for the study side window, placed where the fireplace windows cannot see it"}],portals:[{at:[-.9,7.2,5.78],faces:[1,0],w:5.2,h:4.05},{at:[-.9,21.95,4.7],faces:[1,0],w:5.3,h:6.2},{at:[9.2,28.3,4.7],faces:[0,-1],w:9,h:6.2},{at:[22.6,27.8,5.2],faces:[0,-1],w:2.4,h:5.2},{at:[31.1,27.8,5.2],faces:[0,-1],w:2.4,h:5.2},{at:[26.9,27.8,4],faces:[0,-1],w:3,h:8},{at:[45.05,28.3,5.2],faces:[0,-1],w:9.1,h:5.2},{at:[43.65,-.9,5],faces:[0,1],w:9.1,h:5.6},{at:[31,-.9,4],faces:[0,1],w:2.6,h:8},{at:[55.4,3.25,5],faces:[-1,0],w:3.1,h:5.6},{at:[55.4,14.65,5],faces:[-1,0],w:3.1,h:5.6},{at:[55.4,22.25,5.2],faces:[-1,0],w:3.1,h:5.2}]}},second:{name:"Second Floor",busy:"Building the second floor\u2026",center:[27.25,15.35],over:{target:[27.25,16.2,1],from:[80.25,86.2,61.5],fov:30},cube:[27,26.8,4.8],foot:[[-.6,-.6,21.4,31.3],[21.4,2.4,33,30.8],[33,-.6,55.1,31.3],[17.8,30.8,36.6,35.4],[21.4,-.6,33,2.4]],rooms:[{id:"primary",name:"Primary Bedroom",dim:"13\u2032-6\u2033 \xD7 14\u2032",p:[47.6,7.4,2.8],rect:[40.8,0,54.5,14.3]},{id:"pbath",name:"Primary Bath",dim:"",p:[46,26.4,2.2],rect:[37.5,22.3,54.5,30.7]},{id:"bed1",name:"Bedroom 1",dim:"14\u2032-6\u2033 \xD7 11\u2032",p:[7.2,25.2,2.8],rect:[0,19.6,14.3,30.7]},{id:"bed2",name:"Bedroom 2",dim:"12\u2032 \xD7 13\u2032-6\u2033",p:[6,6.6,2.8],rect:[0,0,12,13.85]},{id:"bed3",name:"Bedroom 3",dim:"12\u2032 \xD7 11\u2032-6\u2033",p:[27.2,8.6,2.8],rect:[21.2,3,33.2,14.3]}],shots:[{id:"primary",room:"primary",name:"Primary Bedroom",note:"13\u2032-6\u2033 \xD7 14\u2032",img:"l2-primary.jpg",alt:"Primary bedroom: upholstered bed with a bench at its foot, a wide window on the far wall.",cam:{eye:[53.6,13.9,5],look:[43,5,3.5],fov:58},exposure:2.3},{id:"pbath",room:"pbath",name:"Primary Bath",note:"Double vanity, soaking tub and walk-in shower",img:"l2-pbath.jpg",alt:"Primary bath: long white double vanity with brass fittings, a freestanding tub in the foreground, a glass shower in the corner.",cam:{eye:[40.95,29.9,5],look:[50.5,24,3.4],fov:62},exposure:1.35},{id:"bed1",room:"bed1",name:"Bedroom 1",note:"14\u2032-6\u2033 \xD7 11\u2032",img:"l2-bed1.jpg",alt:"Bedroom 1: bed between two nightstands, windows on two walls with trees outside.",cam:{eye:[13.6,20.4,5],look:[3,27.5,3.4],fov:58},exposure:1.5,retouch:[[1378,742,1406,800]]},{id:"bed2",room:"bed2",name:"Bedroom 2",note:"12\u2032 \xD7 13\u2032-6\u2033",img:"l2-bed2.jpg",alt:"Bedroom 2: bed against the far wall, a bench under the side window.",cam:{eye:[11.5,.9,5],look:[3.5,10.5,3.3],fov:58},exposure:1.8,retouch:[[105,870,130,900]]},{id:"bed3",room:"bed3",name:"Bedroom 3",note:"12\u2032 \xD7 11\u2032-6\u2033",img:"l2-bed3.jpg",alt:"Bedroom 3: bed beside a wide window looking onto trees.",cam:{eye:[21.9,13.5,5],look:[30,6,3.4],fov:58},exposure:2.4}],render:{y_offset:3.3,drop:10.25,glass:"thin",tree_quality:1.45,bark:.45,fire:null,extra_trees:[],portals:[{at:[6,-.9,5.2],faces:[0,1],w:6.2,h:5.2},{at:[16.5,-.9,5.75],faces:[0,1],w:2.75,h:4.1},{at:[47.65,-.9,5.2],faces:[0,1],w:6.1,h:5.2},{at:[27.3,2.1,4],faces:[0,1],w:6,h:8},{at:[55.4,5.8,5.2],faces:[-1,0],w:6.4,h:5.2},{at:[55.4,25.1,5.75],faces:[-1,0],w:3,h:4.1},{at:[-.9,8.85,5.2],faces:[1,0],w:3.1,h:5.2},{at:[-.9,15.7,5.75],faces:[1,0],w:1.95,h:4.1},{at:[-.9,21.9,5.2],faces:[1,0],w:3,h:5.2},{at:[9.05,31.6,5.2],faces:[0,-1],w:6.3,h:5.2},{at:[27.25,31.1,5.2],faces:[0,-1],w:7.7,h:5.2},{at:[45.4,31.6,5.55],faces:[0,-1],w:6.6,h:4.5}]}},third:{name:"Third Level",busy:"Building the third level\u2026",center:[24.65,6.85],over:{target:[24.65,7.6,1],from:[77.65,77.6,61.5],fov:30},cube:[21,1.5,4.8],foot:[[-.6,-.6,14.1,13.3],[1.4,13.3,14.1,22.6],[4.9,-8.9,14.1,-.6],[14.1,-5.7,33.2,14.65],[16.6,14.3,30.15,20.9],[33.2,-5.7,49.9,19.8],[36.2,-8.9,44.95,-5.7],[35.4,19.8,44.4,22.6]],rooms:[{id:"suite",name:"Guest Suite / Home Office",dim:"14\u2032-6\u2033 \xD7 22\u2032",p:[6.8,9.5,2.8],rect:[0,0,13.6,22]},{id:"sitting",name:"Sitting Area",dim:"12\u2032-6\u2033 \xD7 11\u2032-6\u2033",p:[20.6,1.2,2.8],rect:[14.1,-5.1,27.6,6.1]},{id:"deck",name:"Deck",dim:"",p:[41.5,7,2.6],rect:[33.2,-5.1,49.9,19.2]}],shots:[{id:"office",room:"suite",name:"Guest Suite / Home Office",note:"14\u2032-6\u2033 \xD7 22\u2032",img:"l3-office.jpg",alt:"Home office under a low, gently pitched ceiling: a white writing desk with an oak top in front of a wide window, a bookcase on the far wall, a fiddle-leaf plant in the corner.",cam:{eye:[12.7,13,5],look:[3.4,4.6,3.5],fov:58},exposure:2},{id:"sitting",room:"sitting",name:"Sitting Area",note:"12\u2032-6\u2033 \xD7 11\u2032-6\u2033, opens to the deck",img:"l3-sitting.jpg",alt:"Sitting area beside the stair: two armchairs and a round table along a low window wall with a built-in ledge, a closet with a coastal painting, a glass door to the deck.",cam:{eye:[15,5.3,5.2],look:[27.5,-2.2,3.7],fov:60},exposure:2.8},{id:"deck",room:"deck",name:"Deck",note:"Covered deck",img:"l3-deck.jpg",alt:"Covered deck: a white tongue-and-groove ceiling, a low shingled wall with a white cap, a sofa and low table to one side, and beyond the wall a photograph of the view: the house next door, a street with houses and bare trees, and a band of water in the distance.",cam:{eye:[33.47,6.37,4.6],look:[50.91,15.96,2.61],fov:39.5},exposure:1.3,clip_end:12e4,plate:{photo:"photos/deck-view-IMG_1749.jpg",patch:[[698,826,762,872,818,826],[758,826,822,872,838,826]],water:{box:[838,598,1190,648],min:120,color:[150,195,240],amount:.6},look:{smooth:.45,lift:.22,sat:1.12}}}],render:{x_offset:-3.75,y_offset:-5.5,drop:20.5,glass:"thin",tree_quality:1.45,bark:.45,fire:null,lawn_west_of:null,sky:"gradient",water:{dir:12,dist:1215,sand:25,from:[33,6],color:[.026,.075,.125],spec:0},portals:[{at:[-.9,6.5,5.1],faces:[1,0],w:7.8,h:3.6},{at:[7.75,22.9,5.3],faces:[0,-1],w:2.8,h:4},{at:[7.15,-9.2,5.1],faces:[0,1],w:2.5,h:3},{at:[23.43,-6,4.25],faces:[0,1],w:3.05,h:3.3},{at:[23.4,21.2,4.15],faces:[0,-1],w:8,h:3.5},{at:[50.4,7,4.2],faces:[-1,0],w:25,h:5.2},{at:[33.5,3.6,4],faces:[-1,0],w:3,h:7.8},{at:[33.5,9.6,4.8],faces:[-1,0],w:3.4,h:4},{at:[41.4,-8.4,2.2],faces:[0,1],w:2.8,h:1.4},{at:[41.4,22.5,2.2],faces:[0,-1],w:3,h:1.4}],outlook_dim:.12,sky_view:[.072,.1,.145],lawn_color:[.075,.115,.05],outlook:"outlook3"}}},render_defaults:{exposure:2.3,sky:3,sun:9,res:[1600,900],samples:72,noise:.025,marble_rough:.1}};var Ft=Je.ceiling_ft,h={};function at(i){return new ki(i)}function Vf(){let i=Rf(16),t=Cf(),e=wh(9,96),n=wh(12,48),s=Wa(33,34,70,17),r=Wa(24,26,24,23);h.wall=at({color:15986922,roughness:.93}),h.ceiling=at({color:16316145,roughness:.95}),h.trim=at({color:16513782,roughness:.5}),h.cap=at({color:2960426,roughness:.9}),h.floor=at({map:i.map,bumpMap:i.bump,bumpScale:.6,roughness:.46}),h.floor.userData.worldUV=16,h.slab=at({color:15328991,roughness:.9}),h.oak=at({map:s,roughness:.5}),h.oak.userData.worldUV=5,h.walnut=at({map:r,roughness:.42}),h.walnut.userData.worldUV=5,h.cab=at({color:16250352,roughness:.38}),h.cabShadow=at({color:14276303,roughness:.6}),h.marble=at({map:Th(3,[196,194,191],!0),roughness:.16,metalness:0}),h.marble.userData.worldUV=8,h.marbleLight=at({map:Th(8,[236,233,228],!1),roughness:.22}),h.marbleLight.userData.worldUV=9,h.tile=at({map:t.map,bumpMap:t.bump,bumpScale:.4,roughness:.22}),h.tile.userData.worldUV=2,h.brass=at({color:13214554,metalness:1,roughness:.27}),h.steel=at({color:13027788,metalness:1,roughness:.3}),h.dark=at({color:1907999,metalness:.5,roughness:.42}),h.black=at({color:1381653,roughness:.7}),h.glass=new lr({color:15398138,transparent:!0,opacity:.09,roughness:.02,metalness:0,envMapIntensity:1.6,depthWrite:!1}),h.clearGlass=new lr({color:16777215,transparent:!0,opacity:.2,roughness:.03,envMapIntensity:1.8,depthWrite:!1}),h.boucle=at({color:15722716,roughness:.97,bumpMap:e,bumpScale:1.2}),h.boucle.userData.worldUV=1.2,h.linen=at({color:14208184,roughness:.96,bumpMap:n,bumpScale:.9}),h.linen.userData.worldUV=1.2,h.pillow=at({color:9345702,roughness:.95,bumpMap:n,bumpScale:.8}),h.pillow.userData.worldUV=1,h.leather=at({color:10248761,roughness:.48}),h.rug=at({map:lo(5),roughness:1}),h.rug.userData.worldUV=3,h.deck=at({map:Ga(),roughness:.82}),h.deck.userData.worldUV=4,h.leaf=at({color:4155960,roughness:.55}),h.leafDark=at({color:2903851,roughness:.55}),h.pot=at({color:15262422,roughness:.6}),h.basket=at({color:12162662,roughness:.9}),h.flower=at({color:16513521,roughness:.85}),h.flowerGreen=at({color:13622446,roughness:.85}),h.orange=at({color:15042863,roughness:.6}),h.apple=at({color:10335306,roughness:.5}),h.ceramic=at({color:16777215,roughness:.12}),h.shade=at({color:16183007,roughness:.9,emissive:16767392,emissiveIntensity:.15}),h.bulb=at({color:16774109,emissive:16769194,emissiveIntensity:.6}),h.can=at({color:16777215,emissive:16773334,emissiveIntensity:.5}),h.strip=at({color:16774109,emissive:16769716,emissiveIntensity:.8}),h.flame=at({color:16756810,emissive:16747042,emissiveIntensity:2.2}),h.flameCore=at({color:16771496,emissive:16765040,emissiveIntensity:2.6}),h.art1=at({map:Ch(4),roughness:.9}),h.art2=at({map:Ch(12,["#efe9df","#d8cdb8","#a9b7a6","#c7d3d6","#f6f3ec"]),roughness:.9}),h.mirror=at({color:14673642,metalness:1,roughness:.05}),h.books=[15328214,13620956,9413557,12168600,16052714,7176078,14206886].map(P=>at({color:P,roughness:.8}));let o=P=>new lr(P),a=Df(12);h.floor=at({map:a.map,normalMap:a.normal,normalScale:new Q(.55,.55),roughnessMap:a.rough,roughness:1}),h.floor.userData.worldUV=12;let l=Xa(33,34,66,61),c=Xa(24,30,25,67);h.oak=at({map:l.map,normalMap:l.normal,normalScale:new Q(.35,.35),roughness:.5}),h.oak.userData.worldUV=4,h.walnut=at({map:c.map,normalMap:c.normal,normalScale:new Q(.3,.3),roughness:.4}),h.walnut.userData.worldUV=4;let u=P=>{let A=P.clone();return A.center.set(.5,.5),A.rotation=Math.PI/2,A.repeat.set(1,.35),A.needsUpdate=!0,A};h.oakTurn=at({map:u(l.map),roughness:.5}),h.walnutTurn=at({map:u(c.map),roughness:.42}),h.oakGap=at({color:6047280,roughness:.8}),h.cab=o({color:16184559,roughness:.44,clearcoat:.25,clearcoatRoughness:.4}),h.cabGap=at({color:11117980,roughness:.8}),h.kick=at({color:3880495,roughness:.8}),h.hood=at({color:15987179,roughness:.78}),h.marble=o({map:Lf(5,[188,186,183],14),roughness:.24,clearcoat:.7,clearcoatRoughness:.06}),h.marble.userData.worldUV=14;let f=Uf();h.steel=o({color:13225167,envMapIntensity:1.5,metalness:1,roughness:1,roughnessMap:f.rough,normalMap:f.normal,normalScale:new Q(.14,.14),anisotropy:.7,anisotropyRotation:0}),h.steel.userData.worldUV=.34,h.steelPlain=at({color:13488339,metalness:1,roughness:.2,envMapIntensity:1.5});let d=Nf();h.tile=o({map:d.map,normalMap:d.normal,normalScale:new Q(.9,.9),roughness:.2,clearcoat:.6,clearcoatRoughness:.12}),h.tile.userData.worldUV=3;let m=Ya(6,26,3),p=Of(13);h.linen=at({color:14273977,roughness:.94,normalMap:m,normalScale:new Q(.8,.8)}),h.linen.userData.worldUV=.22,h.boucle=at({color:15722716,roughness:.97,normalMap:p,normalScale:new Q(1,1)}),h.boucle.userData.worldUV=1.1,h.brass=at({color:13280608,metalness:1,roughness:.3}),h.iron=at({color:1644826,metalness:.35,roughness:.62}),h.ovenGlass=o({color:789775,metalness:.2,roughness:.06,clearcoat:1,clearcoatRoughness:.03}),h.enamel=o({color:12174512,roughness:.28,clearcoat:.8,clearcoatRoughness:.1}),h.stone=at({color:15196887,roughness:.55}),h.amber=o({color:4864534,roughness:.08,transparent:!0,opacity:.86,clearcoat:1}),h.olive=o({color:2568988,roughness:.08,clearcoat:1}),h.paper=at({map:Bf(),roughness:.9}),h.towel=at({map:kf(),roughness:.95,normalMap:m,normalScale:new Q(.6,.6)}),h.bark=at({color:4864040,roughness:.9}),h.coast=[at({map:_s(11,1024,640,{}),roughness:.9}),at({map:_s(23,1024,680,{horizon:.5,shoreL:.7,shoreR:.8,skyTop:"#a9bfcd",deep:"#4b7c8c",grass:2}),roughness:.9}),at({map:_s(37,1100,640,{horizon:.38,shoreL:.8,shoreR:.7,skyTop:"#86a9c4",grass:4}),roughness:.9}),at({map:_s(51,640,900,{horizon:.36,shoreL:.72,shoreR:.62,grass:2}),roughness:.9}),at({map:qa(3),roughness:.9}),at({map:Za(5),roughness:.9}),at({map:Ih(7),roughness:.9})],h.flowerCream=at({color:15985881,roughness:.85}),h.roof=at({color:8157813,roughness:.92}),h.bedWhite=at({color:16250352,roughness:.96,normalMap:m,normalScale:new Q(.5,.5)}),h.bedWhite.userData.worldUV=.3,h.bedBlue=at({color:9349051,roughness:.96,normalMap:m,normalScale:new Q(.9,.9)}),h.bedBlue.userData.worldUV=.3,h.bedGrey=at({color:12173252,roughness:.96,normalMap:m,normalScale:new Q(.8,.8)}),h.bedGrey.userData.worldUV=.3,h.cloth=[15921128,14273977,9349051,3095887,12166282,7307122,15260880].map(P=>at({color:P,roughness:.95})),h.coast2=[at({map:Ih(13),roughness:.9}),at({map:_s(77,1024,600,{horizon:.46,shoreL:.74,shoreR:.68,skyTop:"#93b2c9",grass:3}),roughness:.9}),at({map:Za(21),roughness:.9}),at({map:qa(8),roughness:.9})],h.throw=at({color:12174278,roughness:.96,normalMap:m,normalScale:new Q(.9,.9)}),h.throw.userData.worldUV=.3,h.ember=at({color:9209984,roughness:.9});let v=(P,A=.9)=>{let C=at({color:P,roughness:.96,normalMap:m,normalScale:new Q(A,A)});return C.userData.worldUV=.3,C};h.sand=v(14470576),h.seafoam=v(11128258),h.navy=v(3426666),h.coral=v(15317411),h.skyBlue=v(12441062,.7),h.stripeNavy=at({map:co("#f6f4ee","#3b5273",8,.5,31),roughness:.96}),h.stripeNavy.userData.worldUV=2.2,h.stripeSea=at({map:co("#f7f5ef","#9cc7bb",10,.34,33),roughness:.96}),h.stripeSea.userData.worldUV=2,h.cane=at({color:14269839,roughness:.8,normalMap:Ya(12,18,9),normalScale:new Q(1.8,1.8)}),h.cane.userData.worldUV=.45,h.rattan=at({color:13215346,roughness:.62});let x=Xa(36,9,66,71);h.drift=at({map:x.map,normalMap:x.normal,normalScale:new Q(.7,.7),roughness:.78}),h.drift.userData.worldUV=4,h.paint=at({color:16052971,roughness:.5}),h.mist=at({color:12176600,roughness:.5}),h.chambray=v(8823746);let g=Ga();g.center.set(.5,.5),g.rotation=Math.PI/2,h.deckNS=at({map:g,roughness:.82}),h.deckNS.userData.worldUV=4,h.jute=at({color:13480323,roughness:1,normalMap:m,normalScale:new Q(1.6,1.6)}),h.jute.userData.worldUV=.35,h.aqua=at({color:9423302,roughness:.07}),h.ginger=at({map:zf(5),roughness:.12}),h.rugJute=at({map:lo(9),color:14468508,roughness:1}),h.rugJute.userData.worldUV=2.2,h.rugBlue=at({map:lo(12),color:13622760,roughness:1}),h.rugBlue.userData.worldUV=3,h.rugStripe=at({map:co("#f1ede3","#b7c9d6",5,.5,37),roughness:1}),h.rugStripe.userData.worldUV=5,h.blossom=at({color:16644851,roughness:.8}),h.ticking=at({map:co("#f7f5ef","#7f9db8",22,.3,41),roughness:.96}),h.ticking.userData.worldUV=2;let b=Wa(30,44,58,29);h.teak=at({map:b,roughness:.6}),h.teak.userData.worldUV=5,h.rugSisal=at({map:lo(17),color:15327951,roughness:1}),h.rugSisal.userData.worldUV=2.6,h.wicker=at({color:13151618,roughness:.75,normalMap:Ya(10,20,15),normalScale:new Q(1.6,1.6)}),h.wicker.userData.worldUV=.5,h.porch=at({map:Ah(),roughness:.6}),h.porch.userData.worldUV=4.6;{let P=Ah();P.rotation=Math.PI/2,P.center.set(.5,.5),h.porchEW=at({map:P,roughness:.6}),h.porchEW.userData.worldUV=4.6}h.shingle=at({map:Pf(),roughness:.85}),h.shingle.userData.worldUV=3.4;let _=Ga(28,8,58);_.center.set(.5,.5),_.rotation=Math.PI/2,h.deckGrey=at({map:_,roughness:.8}),h.deckGrey.userData.worldUV=3.7,h.coast3=[at({map:_s(105,1024,620,{horizon:.42,shoreL:.66,shoreR:.78,skyTop:"#9dbbd0",grass:3}),roughness:.9}),at({map:qa(17),roughness:.9}),at({map:Za(41),roughness:.9})];let y=[[212,22,30],[28,34,78],[200,14,62],[12,48,40],[150,16,36],[40,30,86],[220,26,22],[20,44,58],[95,14,46],[0,0,90]];h.bookCovers=y.map(([P,A,C],D)=>at({map:Ff(200+D,P,A,C),roughness:.82})),h.treeGreens=[4678202,3888433,5599295,3361067].map(P=>at({color:P,roughness:.95,envMapIntensity:0}))}var ho=null;function ut(i,t){let e=ho;return ho=i,t(i),ho=e,i}function ht(i=ho){let t=new ei;return i&&i.add(t),t}function zn(i,t={}){return i.castShadow=t.cast!==!1&&!i.material.transparent,i.receiveShadow=t.recv!==!1,ho.add(i),i}function M(i,t,e,n,s,r,o,a){let l=new Qt(new Rn(Math.abs(t-i),Math.abs(r-s),Math.abs(n-e)),o);return l.position.set((i+t)/2,(s+r)/2,(e+n)/2),zn(l,a)}function st(i,t,e,n,s,r,o,a=.08,l){let c=Math.abs(t-i),u=Math.abs(r-s),f=Math.abs(n-e),d=Math.min(a,c/2-.001,u/2-.001,f/2-.001),m=new Qt(new Va(c,u,f,3,d),o);return m.position.set((i+t)/2,(s+r)/2,(e+n)/2),zn(m,l)}function tt(i,t,e,n,s,r,o=s,a=28,l){let c=new Qt(new hs(o,s,n-e,a),r);return c.position.set(i,(e+n)/2,t),zn(c,l)}function _e(i,t,e,n,s,r=1,o=1,a=1,l){let c=new Qt(new Bn(n,16,12),s);return c.position.set(i,e,t),c.scale.set(r,a,o),zn(c,l)}function Hn(i,t,e,n,s,r,o){let a=new Qt(new ma(n,s,10,40),r);return a.position.set(i,e,t),a.rotation.x=Math.PI/2,zn(a,o)}function Pe(i,t,e,n,s,r){let o=new Qt(new da(n.map(a=>new Q(a[0],a[1])),28),s);return o.position.set(i,e,t),r&&r.double&&(o.material.side=pn),zn(o,r)}function zi(i,t,e,n,s,r,o,a,l=0,c){let u=new qr,f=Math.PI/2-o/2,d=Math.PI/2+o/2;u.absarc(0,0,s,f,d,!1),u.absarc(0,0,s-r,d,f,!0);let m=new pa(u,{depth:n-e,bevelEnabled:!1,curveSegments:20});m.rotateX(-Math.PI/2);let p=new Qt(m,a);return p.position.set(i,e,t),p.rotation.y=l,zn(p,c)}function Cn(i,t,e,n,s,r){let o=i[0],a=i[1],l=i[2],c=new I().subVectors(a,o).cross(new I().subVectors(l,o)).normalize(),u=new I;i.forEach(x=>u.add(x)),u.multiplyScalar(1/i.length);let f=i;c.dot(u.clone().sub(t))<0&&(f=i.slice().reverse(),c.negate());let d=f.length===3?[[0,1,2]]:[[0,1,2],[0,2,3]],m=Math.abs(c.x),p=Math.abs(c.y),v=Math.abs(c.z);for(let x of d)for(let g of x){let b=f[g];e.push(b.x,b.y,b.z),n.push(c.x,c.y,c.z),p>=m&&p>=v?s.push(b.x/r.x+.5,b.z/r.z+.5):m>=v?s.push(b.z/r.z+.5,b.y/r.y+.5):s.push(b.x/r.x+.5,b.y/r.y+.5)}}function Dh(i,t,e){let n=new We;return n.setAttribute("position",new fe(i,3)),n.setAttribute("normal",new fe(t,3)),n.setAttribute("uv",new fe(e,2)),n}function ox(i,t,e,n){let s=i/2,r=t/2,o=e/2,a=[],l=[],c=[],u=new I,f=new I(i,t,e),d=(g,b,_)=>new I(g,b,_),m=(g,b,_)=>d(g*s,b*(r-n),_*(o-n)),p=(g,b,_)=>d(g*(s-n),b*r,_*(o-n)),v=(g,b,_)=>d(g*(s-n),b*(r-n),_*o),x=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let g of[-1,1])Cn(x.map(([b,_])=>m(g,b,_)),u,a,l,c,f),Cn(x.map(([b,_])=>p(b,g,_)),u,a,l,c,f),Cn(x.map(([b,_])=>v(b,_,g)),u,a,l,c,f);for(let g of[-1,1])for(let b of[-1,1]){Cn([m(g,b,-1),m(g,b,1),p(g,b,1),p(g,b,-1)],u,a,l,c,f),Cn([p(-1,g,b),p(1,g,b),v(1,g,b),v(-1,g,b)],u,a,l,c,f),Cn([m(g,-1,b),m(g,1,b),v(g,1,b),v(g,-1,b)],u,a,l,c,f);for(let _ of[-1,1])Cn([m(g,b,_),p(g,b,_),v(g,b,_)],u,a,l,c,f)}return Dh(a,l,c)}function lt(i,t,e,n,s,r,o,a=.02,l){let c=Math.abs(t-i),u=Math.abs(r-s),f=Math.abs(n-e),d=Math.max(5e-4,Math.min(a,c*.45,u*.45,f*.45)),m=new Qt(ox(c,u,f,d),o);return m.position.set((i+t)/2,(s+r)/2,(e+n)/2),zn(m,l)}function Gf(i,t,e,n,s,r){let o=[],a=[],l=[],c=new I(1,1,1),u=i.map(([m,p])=>new I(m,e,p)),f=t.map(([m,p])=>new I(m,n,p)),d=new I;[...u,...f].forEach(m=>d.add(m)),d.multiplyScalar(1/8),Cn(u,d,o,a,l,c),Cn(f,d,o,a,l,c);for(let m=0;m<4;m++){let p=(m+1)%4;Cn([u[m],u[p],f[p],f[m]],d,o,a,l,c)}return zn(new Qt(Dh(o,a,l),s),r)}function Pn(i,t,e,n,s,r){let o=[],a=[],l=[],c=new I(1,1,1),u=(p,v,x)=>i==="y"?new I(p,v,x):new I(x,v,p),f=n.map(([p,v])=>u(p,v,t)),d=n.map(([p,v])=>u(p,v,e)),m=new I;[...f,...d].forEach(p=>m.add(p)),m.multiplyScalar(1/(2*n.length));for(let p=1;p<n.length-1;p++)Cn([f[0],f[p],f[p+1]],m,o,a,l,c),Cn([d[0],d[p],d[p+1]],m,o,a,l,c);for(let p=0;p<n.length;p++){let v=(p+1)%n.length;Cn([f[p],f[v],d[v],d[p]],m,o,a,l,c)}return zn(new Qt(Dh(o,a,l),s),r)}function jt(i,t,e,n,s=e,r=12,o){let a=new I(i[0],i[2],i[1]),l=new I(t[0],t[2],t[1]),c=new Qt(new hs(s,e,a.distanceTo(l),r),n);return c.position.copy(a).add(l).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new I(0,1,0),l.clone().sub(a).normalize()),zn(c,o||(Math.max(e,s)<.09?{recv:!1}:void 0))}function Lh(i,t,e,n=28,s){let r=new cs(i.map(o=>new I(o[0],o[2],o[1])));return zn(new Qt(new ar(r,n,t,10),e),s||(t<.09?{recv:!1}:void 0))}function ct(i,t,e,n=0,s=1,r=0){return i.position.set(t,r,e),i.rotation.y=Math.atan2(n,s),i}function Uh(i){i.updateMatrixWorld(!0);let t=new de().copy(i.matrixWorld).invert(),e=new Map,n=[];i.traverse(s=>{if(!s.isMesh)return;let r=s.material.uuid+(s.castShadow?"c":"n")+(s.receiveShadow?"r":"n"),o=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(let l of Object.keys(o.attributes))["position","normal","uv"].includes(l)||o.deleteAttribute(l);o.applyMatrix4(new de().multiplyMatrices(t,s.matrixWorld));let a=s.material.userData.worldUV;if(a){let l=o.attributes.position,c=o.attributes.normal,u=o.attributes.uv;for(let f=0;f<l.count;f++){let d=Math.abs(c.getX(f)),m=Math.abs(c.getY(f)),p=Math.abs(c.getZ(f));m>=d&&m>=p?u.setXY(f,l.getX(f)/a,l.getZ(f)/a):d>=p?u.setXY(f,l.getZ(f)/a,l.getY(f)/a):u.setXY(f,l.getX(f)/a,l.getY(f)/a)}}e.has(r)||e.set(r,{mat:s.material,cast:s.castShadow,recv:s.receiveShadow,geos:[]}),e.get(r).geos.push(o),n.push(s)});for(let s of n)s.parent.remove(s),s.geometry.dispose();for(let s=i.children.length-1;s>=0;s--)i.children[s].isLight||i.remove(i.children[s]);for(let s of e.values()){let r=Af(s.geos,!1),o=new Qt(r,s.mat);o.castShadow=s.cast,o.receiveShadow=s.recv,i.add(o)}return i}var pe=.6,ax=.42,lx=8;function _i(i,t,e,n,s,r){let o=new I(i[0],i[2],i[1]),a=new I(t[0],t[2],t[1]),l=o.distanceTo(a),c=new Qt(new Rn(l,n,e),s);return c.position.copy(o).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new I(1,0,0),a.clone().sub(o).normalize()),c.castShadow=!0,c.receiveShadow=!0,r.add(c),c}function Wf(i,t){return i==="x"?t==="S"?1:-1:t==="W"?1:-1}function cx(i,t,e,n,s){let r=Math.max(1,Math.round((t-i)/3.05)),o=(t-i)/r,a=.07;for(let l=0;l<r;l++){let c=i+l*o,u=c+o,f=.13;M(c,c+f,-a,a,e,n,h.trim),M(u-f,u,-a,a,e,n,h.trim),M(c+f,u-f,-a,a,n-.16,n,h.trim),M(c+f,u-f,-a,a,e,e+.2,h.trim);let d=(e+n)/2;M(c+f,u-f,-a+.004,a-.004,d-.07,d+.07,h.trim),M(c+f,u-f,-.015,.015,e+.2,n-.16,h.glass,{cast:!1});let m=(c+u)/2;M(m-.025,m+.025,-.035,.035,e+.2,d-.07,h.trim,{cast:!1}),M(m-.025,m+.025,-.035,.035,d+.07,n-.16,h.trim,{cast:!1});for(let p of[.25,.75]){let v=e+(n-e)*p;M(c+f,m-.025,-.03,.03,v-.025,v+.025,h.trim,{cast:!1}),M(m+.025,u-f,-.03,.03,v-.025,v+.025,h.trim,{cast:!1})}}}function hx(i,t,e,n,s,r,o){let a=r*(s/2),l=r*(s/2+.07),c=.33;M(i-c,i,a,l,e,n,h.trim),M(t,t+c,a,l,e,n,h.trim),M(i-c-.06,t+c+.06,a,r*(s/2+.1),n,n+.42,h.trim),o&&(M(i-c-.08,t+c+.08,a,r*(s/2+.2),e-.09,e,h.trim),M(i-c,t+c,a,r*(s/2+.05),e-.42,e-.09,h.trim))}function ux(i,t,e,n){let s=ht();return ut(s,()=>{if(e==="glass"){M(0,.38,-.075,.075,.02,t,h.trim),M(i-.38,i,-.075,.075,.02,t,h.trim),M(.38,i-.38,-.075,.075,t-.38,t,h.trim),M(.38,i-.38,-.075,.075,.02,.85,h.trim),M(.38,i-.38,-.015,.015,.85,t-.38,h.glass,{cast:!1});let c=i/2;M(c-.025,c+.025,-.03,.03,.85,t-.38,h.trim,{cast:!1});for(let u=1;u<4;u++){let f=.85+(t-.38-.85)*u/4;M(.38,i-.38,-.03,.03,f-.025,f+.025,h.trim,{cast:!1})}}else if(e==="steel"){M(0,i/2-.008,-.075*.6,.075*.6,.02,t,h.steel),M(i/2+.008,i,-.075*.6,.075*.6,.02,t,h.steel);return}else{M(0,i,-.075,.075,.02,t,h.trim);let l=.36;for(let c of[-1,1])M(l,i-l,c*.075,c*(.075+.012),.5,3.3,h.cab),M(l,i-l,c*.075,c*(.075+.012),3.75,t-.45,h.cab)}let o=n?.22:i-.22,a=n?-1:1;for(let l of[-1,1])M(o-.04,o+.04,l*.075,l*(.075+.2),3,3.08,h.brass),M(Math.min(o-a*.38,o+a*.04),Math.max(o-a*.38,o+a*.04),l*(.075+.14),l*(.075+.2),3,3.08,h.brass)}),s}function uo(i){let{dir:t,c:e,a:n,b:s}=i,r=i.t??ax,o=i.h??Ft,a=(i.open||[]).slice().sort((f,d)=>f.a-d.a),l=ht(i.grp);t==="x"?l.position.set(0,0,e):(l.position.set(e,0,0),l.rotation.y=-Math.PI/2);let c=i.ext?Wf(t,i.ext):0,u=i.plain?[]:[1,-1].filter(f=>f!==c);return ut(l,()=>{let f=(p,v,x,g,b)=>{if(!(v-p<.01||g-x<.01)&&(M(p,v,-r/2,r/2,x,g,i.mat??h.wall),b))for(let _ of u)M(p,v,_*(r/2),_*(r/2+.06),0,.5,h.trim),M(p,v,_*(r/2+.06),_*(r/2+.085),0,.12,h.trim)},d=n;for(let p of a){let v=p.sill??0,x=p.head??lx;f(d,p.a,0,o,!0),f(p.a,p.b,0,v,v>.6),f(p.a,p.b,x,o,!1),M(p.a,p.a+.05,-r/2-.01,r/2+.01,v,x,h.trim),M(p.b-.05,p.b,-r/2-.01,r/2+.01,v,x,h.trim),M(p.a+.05,p.b-.05,-r/2-.01,r/2+.01,x-.05,x,h.trim);for(let g of[1,-1])hx(p.a,p.b,v,x,r,g,p.kind==="win");if(p.kind==="win")cx(p.a+.05,p.b-.05,v,x-.05,r);else if(p.kind==="door"||p.kind==="french"){let g=Wf(t,p.swing),b=xs.degToRad(p.angle??90),_=p.kind==="french"?[{hinge:"a",w:(p.b-p.a)/2-.06},{hinge:"b",w:(p.b-p.a)/2-.06}]:[{hinge:p.hinge||"a",w:p.b-p.a-.12}];for(let y of _){let P=ht(),A=ux(y.w,x-.08,p.style||"panel",y.hinge!=="a");P.add(A),y.hinge==="a"?(P.position.set(p.a+.06,0,0),P.rotation.y=-g*b):(P.position.set(p.b-.06,0,0),A.position.x=-y.w,P.rotation.y=g*b)}}d=p.b}if(f(d,s,0,o,!0),i.crown!==!1)for(let p of u)M(n,s,p*(r/2),p*(r/2+.1),o-.42,o,h.trim,{cast:!1}),M(n,s,p*(r/2+.1),p*(r/2+.24),o-.14,o,h.trim,{cast:!1});let m=i.capInset??0;i.cap!==!1&&M(n+m,s-m,-r/2+m,r/2-m,o,o+.03,h.cap,{cast:!1})}),l}function Xf(i){let t={floor:ht(i),N:ht(i),S:ht(i),E:ht(i),W:ht(i),inner:ht(i),ceiling:ht(i),outside:ht(i)};ut(t.floor,()=>{M(-pe,54.5+pe,-pe,28,-.03,0,h.floor,{cast:!1}),M(20.3,27.6,-4.4,-pe,-.03,0,h.floor,{cast:!1}),M(-pe,54.5+pe,-pe,28,-1,-.03,h.slab),M(20.3,27.6,-4.4,-pe,-1,-.03,h.slab)});let e=o=>uo(o);e({dir:"x",c:-.3,a:-pe,b:20.3,t:pe,ext:"N",grp:t.N}),e({dir:"x",c:-.3,a:27.6,b:55.1,t:pe,ext:"N",grp:t.N,open:[{a:29.7,b:32.3,kind:"door",style:"glass",hinge:"a",swing:"S",angle:88},{a:39.1,b:48.2,kind:"win",sill:2.2,head:7.8}]}),e({dir:"y",c:20.6,a:-4.4,b:-pe,t:pe,ext:"W",grp:t.N}),e({dir:"y",c:27.3,a:-4.4,b:-pe,t:pe,ext:"E",grp:t.N}),e({dir:"x",c:-4.1,a:20.3,b:27.6,t:pe,ext:"N",grp:t.N}),e({dir:"y",c:54.8,a:-pe,b:28,t:pe,ext:"E",grp:t.E,open:[{a:1.7,b:4.8,kind:"win",sill:2.2,head:7.8},{a:13.1,b:16.2,kind:"win",sill:2.2,head:7.8},{a:20.7,b:23.8,kind:"win",sill:2.6,head:7.8}]}),e({dir:"y",c:-.3,a:-pe,b:28,t:pe,ext:"W",grp:t.W,open:[{a:4.6,b:9.8,kind:"win",sill:3.75,head:7.8},{a:19.3,b:24.6,kind:"win",sill:1.6,head:7.8}]}),e({dir:"x",c:27.7,a:-pe,b:17.15,t:pe,ext:"S",grp:t.S,open:[{a:4.7,b:13.7,kind:"win",sill:1.6,head:7.8}]}),e({dir:"x",c:27.2,a:17.15,b:35.3,t:pe,ext:"S",grp:t.S,open:[{a:21.4,b:23.8,kind:"win",sill:2.6,head:7.8},{a:25.4,b:28.4,kind:"door",style:"panel",hinge:"a",swing:"N",angle:86},{a:29.9,b:32.3,kind:"win",sill:2.6,head:7.8}]}),e({dir:"y",c:35,a:27,b:28,t:pe,grp:t.S}),e({dir:"x",c:27.7,a:35.3,b:55.1,t:pe,ext:"S",grp:t.S,open:[{a:40.5,b:49.6,kind:"win",sill:2.6,head:7.8}]});let n=t.inner;e({dir:"x",c:2.55,a:20.3,b:27.6,grp:n,open:[{a:21.6,b:23.8,kind:"door",hinge:"a",swing:"N",angle:80}]}),e({dir:"y",c:20.6,a:-pe,b:2.6,grp:n,t:.5}),e({dir:"y",c:27.3,a:-pe,b:2.6,grp:n,t:.5}),e({dir:"x",c:15.35,a:0,b:29.1,grp:n,open:[{a:3,b:14.8,kind:"cased",head:8}]}),e({dir:"x",c:11.6,a:19.6,b:32.8,grp:n}),e({dir:"y",c:32.55,a:11.4,b:15.3,grp:n}),e({dir:"y",c:19.8,a:11.8,b:15.15,grp:n,open:[{a:12.2,b:14.75,kind:"door",hinge:"b",swing:"W",angle:0}]}),e({dir:"y",c:16.9,a:15.55,b:27.4,grp:n,open:[{a:20.2,b:23.8,kind:"cased",head:8}]}),e({dir:"x",c:20,a:16.7,b:24.25,grp:n,open:[{a:19.1,b:21.4,kind:"door",hinge:"b",swing:"N",angle:85}]}),e({dir:"x",c:20,a:24.25,b:29.1,grp:n,open:[{a:25,b:27.7,kind:"door",style:"steel",hinge:"a",swing:"S",angle:0,head:7.2}]}),e({dir:"y",c:24.05,a:15.55,b:20.2,grp:n}),e({dir:"y",c:28.9,a:15.55,b:20.2,grp:n}),e({dir:"x",c:24,a:16.7,b:20.9,grp:n,open:[{a:17.5,b:20,kind:"door",hinge:"a",swing:"N",angle:0}]}),e({dir:"y",c:20.65,a:23.8,b:26.9,grp:n}),e({dir:"x",c:18.28,a:36.9,b:54.5,grp:n}),e({dir:"y",c:37.15,a:18.3,b:27.4,grp:n,open:[{a:21.05,b:25.7,kind:"french",style:"glass",swing:"E",angle:92}]}),ut(n,()=>{for(let l=1;l<=6;l++){let c=19.9-(l-1)*.767,u=c-.767,f=l*.625;M(29.12,32.3,u,c,0,f-.07,h.trim),M(29.12,32.36,u-0,c+.08,f-.07,f,h.oak)}M(29.12,32.3,11.81,15.3,0,3.68,h.trim),M(29.12,32.3,11.81,15.3,3.68,3.75,h.oak);for(let l=1;l<=8;l++){let c=29.12-(l-1)*.92,u=c-.92,f=3.75+l*.625;M(u,c,11.81,15.14,0,f-.07,h.trim),M(u-0,c+.08,11.81,15.14,f-.07,f,h.oak)}let a=32.38;M(a-.17,a+.17,19.75,20.09,0,3.9,h.trim),M(a-.2,a+.2,19.72,20.12,3.9,3.98,h.oak);for(let l=1;l<=6;l++){let c=19.9-(l-.5)*.767,u=l*.625;M(a-.045,a+.045,c-.045,c+.045,u,u+2.85,h.trim)}_i([a,19.9,3.55],[a,15.3,3.55+6*.625],.2,.16,h.oak,n)}),ut(n,()=>{M(24.3,28.68,15.6,19.78,0,.02,h.marbleLight,{cast:!1}),M(24.4,28.6,15.62,15.68,2.6,2.75,h.steel),M(28.15,28.4,20.21,20.24,3.3,3.95,h.steel,{cast:!1}),tt(28.275,20.245,3.55,3.7,.045,h.brass,.045,12,{cast:!1}).rotation.x=Math.PI/2}),ut(t.ceiling,()=>{M(-pe,54.5+pe,-pe,28.3,Ft+.035,Ft+.5,h.ceiling),M(20.3,27.6,-4.4,-pe,Ft+.035,Ft+.5,h.ceiling);let o=[],a=(l,c,u,f,d,m)=>{for(let p=0;p<d;p++)for(let v=0;v<m;v++)o.push([l+(c-l)*(p+.5)/d,u+(f-u)*(v+.5)/m])};a(2.5,19,2.5,14,4,2),a(33,52,1.5,17,3,2),a(1.5,15.5,16.5,26.5,2,2),a(38.5,52,19.5,26.5,2,1),a(21,36,21,26,2,1),o.push([24,-.8],[20.5,17.7],[26.5,17.7],[24,10]);for(let[l,c]of o)tt(l,c,Ft+0,Ft+.04,.24,h.trim,.24,20,{cast:!1}),tt(l,c,Ft-.005,Ft+.03,.17,h.can,.17,20,{cast:!1})});let s=(o,a)=>{let[l,c]=o,[u,f]=a,d=Math.hypot(u-l,f-c),m=Math.max(2,Math.round(d/.42));_i([l,c,2.95],[u,f,2.95],.26,.14,h.trim,t.outside),_i([l,c,.22],[u,f,.22],.16,.12,h.trim,t.outside);for(let p=1;p<m;p++){let v=p/m,x=l+(u-l)*v,g=c+(f-c)*v;_i([x,g,.28],[x,g,2.9],.09,.09,h.trim,t.outside)}},r=(o,a,l=3.35)=>ut(t.outside,()=>{M(o-.3,o+.3,a-.3,a+.3,-.12,l,h.trim),M(o-.36,o+.36,a-.36,a+.36,l,l+.1,h.trim)});t.outside.position.y=-.12,ut(t.outside,()=>{M(19,34.8,27.5,32.25,-.88,0,h.deck),M(24.3,29.7,32.25,33.2,-.88,-.45,h.deck),st(25,29,28,30.3,0,.05,h.basket,.02),M(27.6,34.4,-4.3,-pe,-.88,0,h.deck),M(34.4,35.4,-4.3,-pe,-.88,-.45,h.deck)});for(let[o,a]of[[19.3,31.95],[24.3,31.95],[29.7,31.95],[34.5,31.95]])r(o,a);s([19.3,31.95],[24.3,31.95]),s([29.7,31.95],[34.5,31.95]),s([19.3,27.9],[19.3,31.95]),s([34.5,28.3],[34.5,31.95]);for(let[o,a]of[[27.95,-4],[34.1,-4],[34.1,-.95]])r(o,a);return s([27.95,-4],[34.1,-4]),t}var he=2.92,Dt=he+.125,bn=ye(321);function bs(i,t,e,n=!0){if(n){jt([i-e/2,.16,t],[i+e/2,.16,t],.022,h.brass);for(let o of[-1,1])jt([i+o*(e/2-.07),.06,t],[i+o*(e/2-.07),.16,t],.016,h.brass,.016,8)}else{jt([i,.16,t-e/2],[i,.16,t+e/2],.022,h.brass);for(let o of[-1,1])jt([i,.06,t+o*(e/2-.07)],[i,.16,t+o*(e/2-.07)],.016,h.brass,.016,8)}}var Ke=.012;function Hi(i,t,e,n,s=h.cab,r=.2){let o=i+Ke,a=t-Ke,l=e+Ke,c=n-Ke,u=.066;M(o+r-.01,a-r+.01,0,.03,l+r-.01,c-r+.01,s),lt(o,a,0,u,c-r,c,s,.012),lt(o,a,0,u,l,l+r,s,.012),lt(o,o+r,0,u,l+r,c-r,s,.012),lt(a-r,a,0,u,l+r,c-r,s,.012);let f=.035;M(o+r,a-r,.03,.045,c-r-f,c-r,s),M(o+r,a-r,.03,.045,l+r,l+r+f,s),M(o+r,o+r+f,.03,.045,l+r+f,c-r-f,s),M(a-r-f,a-r,.03,.045,l+r+f,c-r-f,s)}function Yf(i,t,e,n,s=h.cab){lt(i+Ke,t-Ke,0,.066,e+Ke,n-Ke,s,.012)}function xr(i,t,e,n,s={}){let r=s.mat||h.cab,o=s.gap||h.cabGap,a=s.top??he;M(i,t,-e,-.004,.33,a,r),M(i,t,-.004,0,.33,he,o,{cast:!1}),M(i+.02,t-.02,-e+.1,-.22,0,.33,h.kick);let l=n.reduce((u,f)=>u+f[1],0),c=i;for(let[u,f]of n){let d=(t-i)*f/l;if(u==="d"){let m=he;for(let[p,v]of[[.62,!1],[.97,!0],[.97,!0]])v&&s.shaker!==!1?Hi(c,c+d,m-p,m,r,.17):Yf(c,c+d,m-p,m,r),bs(c+d/2,m-p/2,Math.min(.8,d*.42)),m-=p}else{let m=d>2.1?2:1;for(let p=0;p<m;p++){let v=c+d*p/m,x=c+d*(p+1)/m;Yf(v,x,he-.62,he,r),Hi(v,x,.36,he-.62,r),u==="c"&&bs((v+x)/2,he-.31,Math.min(.7,(x-v)*.42)),bs(m===2?p===0?x-.17:v+.17:x-.17,he-1.25,.62,!1)}}c+=d}}function ja(i,t,e,n){M(i,t,-e,-.004,4.6,8.6,h.cab),M(i,t,-.004,0,4.6,8.6,h.cabGap,{cast:!1});let a=(t-i)/n;for(let l=0;l<n;l++)Hi(i+l*a,i+(l+1)*a,4.6,7.25,h.cab),Hi(i+l*a,i+(l+1)*a,7.25,8.6,h.cab,.17),bs(l%2?i+l*a+.17:i+(l+1)*a-.17,4.6+.62,.62,!1);lt(i,t,-e,.02,4.6-.1,4.6,h.cab,.01),M(i+.1,t-.1,-e+.15,-.2,4.6-.115,4.6-.1,h.strip,{cast:!1}),M(i,t,-e,0,8.6,Ft-.345,h.cab),lt(i-.02,t+.02,-e,.13,Ft-.2,Ft,h.cab,.02),lt(i-.01,t+.01,-e,.07,Ft-.34,Ft-.2,h.cab,.015)}function qf(i,t,e,n){let s=ht();return ut(s,()=>{M(-i/2,-i/2+.014,-e,0,0,t,n),M(i/2-.014,i/2,-e,0,0,t,n),M(-i/2,i/2,-.014,0,0,t,n),M(-i/2+.014,i/2-.014,-e+.02,-.014,.018,t-.018,h.paper)}),s}function fx(){let i=ht();return ut(i,()=>{Pe(0,0,2.12-.3,[[0,0],[.7,0],[.76,.05],[.79,.14],[.77,.24],[.68,.3],[.4,.33],[0,.34]],h.linen),Hn(0,0,2.12-.15,.785,.016,h.linen),tt(0,0,2.12-.36,2.12-.3,.72,h.oakTurn,.7,32),zi(0,0,2.12+.12,2.12+1.12,.84,.15,Math.PI*.98,h.linen);let e=zi(0,0,2.12+1.1,2.12+1.2,.86,.19,Math.PI*.98,h.linen);for(let o of[-1.25,-.42,.42,1.25]){let a=Math.sin(o)*.765,l=-Math.cos(o)*.765;jt([a,l,2.12-.3],[a,l,2.12+.14],.022,h.brass)}let n=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]];for(let[o,a]of n)jt([o*1.22,a*1.22,.1],[o,a,2.12-.36],.036,h.oakTurn,.058,14),jt([o*1.235,a*1.235,0],[o*1.22,a*1.22,.1],.038,h.brass,.038,14);let s=.78,r=1.17;for(let[o,a]of[[0,1],[1,3],[3,2],[2,0]])jt([n[o][0]*r,n[o][1]*r,s],[n[a][0]*r,n[a][1]*r,s],.02,h.brass,.02,10)}),i}function dx(i,t,e,n){M(i-.42,i+.42,t,t+.045,n,n+.05,h.iron,{recv:!1}),M(i-.42,i+.42,e-.045,e,n,n+.05,h.iron,{recv:!1}),M(i-.42,i-.42+.045,t,e,n,n+.05,h.iron,{recv:!1}),M(i+.42-.045,i+.42,t,e,n,n+.05,h.iron,{recv:!1}),M(i-.42,i+.42,(t+e)/2-.045/2,(t+e)/2+.045/2,n,n+.05,h.iron,{recv:!1});for(let o of[t+(e-t)*.25,t+(e-t)*.75]){M(i-.42,i-.1,o-.045/2,o+.045/2,n,n+.05,h.iron,{recv:!1}),M(i+.1,i+.42,o-.045/2,o+.045/2,n,n+.05,h.iron,{recv:!1}),M(i-.045/2,i+.045/2,o-.36,o-.1,n,n+.05,h.iron,{recv:!1}),M(i-.045/2,i+.045/2,o+.1,o+.36,n,n+.05,h.iron,{recv:!1});for(let[a,l]of[[-.42,t],[.42-.06,t],[-.42,e-.06],[.42-.06,e-.06]])M(i+a,i+a+.06,l,l+.06,n-.045,n,h.iron,{recv:!1})}}function Zf(i,t,e,n){let{lantern:s}=n;ut(i,()=>{let r=ct(ht(),0,2.15,0,1);ut(r,()=>{M(0,2.15,-2.1,-.004,0,he,h.cab),xr(2.15,7,2.1,[["d",1],["c",1.15]]),xr(10,13.9,2.1,[["c",1.05],["d",1]]),ja(1.1,6.5,1.1,3),ja(10.5,13.9,1.1,2),M(.002,1.098,-2.098,-1.002,4.6,Ft-.35,h.cab),M(17.6,20.3,-2.1,-.004,.33,8.6,h.cab),M(17.6,20.3,-.004,0,.33,8.6,h.cabGap,{cast:!1}),M(17.62,20.28,-2,-.22,0,.33,h.kick);for(let p=0;p<2;p++){let v=17.6+p*1.35,x=v+1.35;Hi(v,x,.36,5.6,h.cab),Hi(v,x,5.6,8.6,h.cab),bs(p?v+.17:x-.17,3.7,1.2,!1)}M(17.6,20.3,-2.1,0,8.6,Ft-.345,h.cab),lt(17.58,20.32,-2.1,.13,Ft-.2,Ft,h.cab,.02),lt(17.59,20.31,-2.1,.07,Ft-.34,Ft-.2,h.cab,.015),M(13.9,13.99,-2.1,.07,0,Ft-.345,h.cab),M(17.51,17.6,-2.1,.07,0,Ft-.345,h.cab),M(13.99,17.51,-2.1,-.004,7.06,8.6,h.cab),M(13.99,17.51,-.004,0,7.06,8.6,h.cabGap,{cast:!1}),Hi(13.99,15.75,7.06,8.6,h.cab),Hi(15.75,17.51,7.06,8.6,h.cab),M(13.99,17.51,-2.1,0,8.6,Ft-.345,h.cab),lt(13.88,17.62,-2.1,.13,Ft-.2,Ft,h.cab,.02),lt(13.89,17.61,-2.1,.07,Ft-.34,Ft-.2,h.cab,.015),M(14,17.5,-2.05,.02,.22,7.04,h.iron),M(14,17.5,-2,-.05,0,.22,h.kick);for(let p=0;p<6;p++)M(14.1,17.4,0,.03,.04+p*.03,.055+p*.03,h.steelPlain,{cast:!1});lt(14.01,15.745,.02,.16,2.74,7.03,h.steel,.022),lt(15.755,17.49,.02,.16,2.74,7.03,h.steel,.022),lt(14.01,17.49,.02,.16,1.5,2.72,h.steel,.022),lt(14.01,17.49,.02,.16,.26,1.48,h.steel,.022);for(let p of[15.5,16]){jt([p,.36,3.25],[p,.36,6.5],.035,h.steelPlain);for(let v of[3.4,6.35])jt([p,.16,v],[p,.36,v],.022,h.steelPlain,.022,8)}for(let p of[2.45,1.22]){jt([14.5,.36,p],[17,.36,p],.035,h.steelPlain);for(let v of[14.65,16.85])jt([v,.16,p],[v,.36,p],.022,h.steelPlain,.022,8)}lt(7.01,9.99,-2.1,.1,.3,2.44,h.steel,.02),M(7.06,9.94,-2,.02,0,.3,h.iron),lt(7.05,9.95,.1,.19,.4,2.4,h.steel,.02),M(7.5,9.5,.19,.196,.9,1.95,h.ovenGlass,{cast:!1}),lt(7.44,9.56,.185,.2,.84,.9,h.steelPlain,.004),lt(7.44,9.56,.185,.2,1.95,2.01,h.steelPlain,.004),jt([7.3,.38,2.22],[9.7,.38,2.22],.04,h.steelPlain);for(let p of[7.5,9.5])jt([p,.19,2.22],[p,.38,2.22],.026,h.steelPlain,.026,8);lt(7.01,9.99,-2.1,.2,2.46,2.96,h.steel,.02);for(let p=0;p<6;p++){let v=7.35+p*.46;jt([v,.2,2.7],[v,.225,2.7],.095,h.steelPlain,.095,20),jt([v,.225,2.7],[v,.31,2.7],.062,h.iron,.055,20),M(v-.008,v+.008,.31,.316,2.7,2.755,h.steelPlain,{cast:!1})}lt(7,10,-2.1,.22,2.96,3.03,h.steel,.015),M(7.1,9.9,-1.95,.1,3.03,3.04,h.iron,{cast:!1}),lt(7,10,-2.1,-1.97,3.03,3.32,h.steel,.015);for(let p of[7.55,8.5,9.45]){for(let v of[-1.42,-.43])tt(p,v,3.04,3.065,.21,h.steelPlain,.21,24),tt(p,v,3.065,3.09,.13,h.iron,.13,24);dx(p,-1.9,.05,3.1)}let m=ct(ht(),7.55,-.43,0,1,3.15);ut(m,()=>{Pe(0,0,0,[[0,0],[.36,0],[.4,.03],[.41,.34],[.43,.36],[.43,.39],[0,.39]],h.enamel),Pe(0,0,.39,[[.43,0],[.4,.05],[.2,.1],[0,.11]],h.enamel),tt(0,0,.5,.56,.035,h.brass,.035,12),tt(0,0,.56,.6,.075,h.brass,.065,16);for(let p of[-1,1])lt(p*.42-.06,p*.42+.06,-.14,.14,.27,.33,h.enamel,.02)}),M(8.05,8.75,.42,.435,1.25,2.26,h.towel),M(8.05,8.75,.33,.435,2.22,2.275,h.towel),M(8.05,8.75,.33,.345,1.75,2.26,h.towel),Gf([[6.56,-2.12],[10.44,-2.12],[10.44,-.12],[6.56,-.12]],[[7.5,-2.12],[9.5,-2.12],[9.5,-.9],[7.5,-.9]],5.78,7.45,h.hood),lt(6.5,10.5,-2.12,-.06,5.4,5.8,h.hood,.025),lt(6.49,10.51,-2.12,-.05,5.5,5.57,h.brass,.006),lt(7.5,9.5,-2.12,-.9,7.45,Ft-.004,h.hood,.01),lt(7.46,9.54,-2.12,-.86,7.4,7.5,h.hood,.02),M(6.75,10.25,-1.95,-.3,5.385,5.4,h.steelPlain,{cast:!1});for(let p of[7.6,9.4])tt(p,-.7,5.37,5.386,.11,h.can,.11,16,{cast:!1})}),e.push({p:[8.5,1.3,5.2],color:16770756,day:2.5,eve:12,dist:9});let o=ct(ht(),2.15,15.1,1,0);ut(o,()=>{lt(-.07,0,-2.1,.066,0,he,h.cab,.01),xr(0,3.2,2.1,[["c",1]]),M(3.2,5.2,-2.1,-.004,.33,he,h.iron),M(3.22,5.18,-2,-.22,0,.33,h.kick),lt(3.215,5.185,0,.075,.37,2.66,h.steel,.02),lt(3.215,5.185,0,.075,2.68,he-.012,h.iron,.012),jt([3.42,.2,2.5],[4.98,.2,2.5],.034,h.steelPlain);for(let m of[3.56,4.84])jt([m,.075,2.5],[m,.2,2.5],.022,h.steelPlain,.022,8);xr(5.2,6.3,2.1,[["d",1]]),xr(6.3,9.5,2.1,[["s",1]],{top:2.2}),xr(9.5,12.95,2.1,[["d",1],["d",1]]),ja(0,4.9,1.1,3),ja(10.9,14,1.1,2)});let a=.45,l=1.8,c=5.95,u=8.55,f=Dt-.74;M(a,l,c,u,f-.03,f,h.steel),M(a,a+.03,c,u,f,Dt-.02,h.steel),M(l-.03,l,c,u,f,Dt-.02,h.steel),M(a,l,c,c+.03,f,Dt-.02,h.steel),M(a,l,u-.03,u,f,Dt-.02,h.steel),M(a-.2,l+.2,c-.2,u+.2,f-.2,f-.03,h.iron,{cast:!1}),tt(1.1,7.25,f,f+.012,.11,h.steelPlain,.11,20,{cast:!1}),tt(1.1,7.25,f+.012,f+.016,.07,h.iron,.07,16,{cast:!1}),tt(.24,7.25,Dt,Dt+.1,.075,h.steelPlain,.06,20),Lh([[.24,7.25,Dt+.08],[.24,7.25,Dt+1.05],[.34,7.25,Dt+1.33],[.62,7.25,Dt+1.42],[.9,7.25,Dt+1.3],[.98,7.25,Dt+1.02]],.042,h.steelPlain,40),tt(.98,7.25,Dt+.9,Dt+1.04,.05,h.steelPlain,.055,16),jt([.24,7.42,Dt+.22],[.24,7.72,Dt+.34],.022,h.steelPlain),tt(.24,7.38,Dt+.16,Dt+.28,.045,h.steelPlain,.045,14),tt(.26,6.35,Dt,Dt+.42,.085,h.amber,.085,18,{cast:!1}),tt(.26,6.35,Dt+.42,Dt+.52,.03,h.brass,.03,10),jt([.26,6.35,Dt+.52],[.42,6.35,Dt+.5],.018,h.brass,.018,8),lt(.03,13.9,.03,2.27,he,Dt,h.marble,.016),lt(.03,2.27,2.27,c,he,Dt,h.marble,.016),lt(.03,2.27,u,15.17,he,Dt,h.marble,.016),M(.03,a,c,u,he,Dt,h.marble),lt(l,2.27,c,u,he,Dt,h.marble,.016),M(0,6.5,0,.035,Dt,4.6,h.tile,{cast:!1}),M(6.5,10.5,0,.035,Dt,5.4,h.tile,{cast:!1}),M(10.5,13.9,0,.035,Dt,4.6,h.tile,{cast:!1}),M(0,.035,0,15.1,Dt,3.66,h.tile,{cast:!1}),M(0,.035,0,4.27,3.66,4.6,h.tile,{cast:!1}),M(0,.035,10.13,15.1,3.66,4.6,h.tile,{cast:!1});for(let m of[3.3,12.6]){lt(m-.12,m+.12,.035,.05,3.72,4.1,h.trim,.006,{cast:!1});for(let p of[3.83,3.99])M(m-.045,m+.045,.05,.053,p-.045,p+.045,h.cabGap,{cast:!1})}lt(.035,.05,12.9,13.14,3.72,4.1,h.trim,.006,{cast:!1});let d=ct(ht(),16.45,5.25,0,-1);ut(d,()=>{M(0,11.7,-3.6,-.004,.33,he,h.oak),M(0,11.7,-.004,0,.33,he,h.oakGap,{cast:!1}),M(.12,11.7-.12,-3.6+.12,-.22,0,.33,h.kick);let v=11.7/4;for(let x=0;x<4;x++){let g=x*v,b=g+v;if(lt(g+Ke,b-Ke,0,.07,he-.62+Ke,he-Ke,h.oak,.012),bs((g+b)/2,he-.31,.9),x===2){lt(g+Ke,b-Ke,0,.075,.37,he-.63,h.steel,.015),M(g+.3,b-.3,.075,.081,1,1.92,h.ovenGlass,{cast:!1}),jt([g+.4,.21,2.1],[b-.4,.21,2.1],.03,h.steelPlain);for(let _ of[g+.55,b-.55])jt([_,.075,2.1],[_,.21,2.1],.02,h.steelPlain,.02,8);M(g+.3,b-.3,.075,.079,.62,.76,h.iron,{cast:!1})}else for(let[_,y]of[[1.36,he-.63],[.36,1.35]])lt(g+Ke,b-Ke,0,.07,_+Ke,y-Ke,h.oak,.012),bs((g+b)/2,(_+y)/2,.9)}for(let x=0;x<4;x++){let g=x*v+.02,b=g+v-.04,_=-3.6-.045,y=-3.6;lt(g,b,_,y,he-.3,he-.02,h.oak,.012),lt(g,b,_,y,.36,.72,h.oak,.012),lt(g,g+.28,_,y,.72,he-.3,h.oak,.012),lt(b-.28,b,_,y,.72,he-.3,h.oak,.012)}});for(let[m,p]of[[16.45,16.495],[4.705,4.75]])lt(m,p,5.27,8.83,he-.3,he-.02,h.oak,.012),lt(m,p,5.27,8.83,.36,.72,h.oak,.012),lt(m,p,5.27,5.55,.72,he-.3,h.oak,.012),lt(m,p,8.55,8.83,.72,he-.3,h.oak,.012);lt(4.58,16.62,5.08,9.92,he,he+.19,h.marble,.03)}),ut(t,()=>{let r=he+.19;for(let p of[7.1,9.5,11.9,14.3])ct(fx(),p,10.42,0,-1);for(let p of[8.2,13])ct(s(.55),p,7.5,0,1,Ft),e.push({p:[p,7.5,Ft-1.9],color:16767400,day:3.5,eve:30,dist:26,shadow:p<10});let o=ct(ht(),14.7,7.75,0,1,r);ut(o,()=>{Pe(0,0,0,[[0,.03],[.22,.03],[.3,.06],[.62,.3],[.68,.34],[.66,.36],[.56,.3],[.3,.1],[0,.07]],h.stone,{double:!0}),[[0,0,.27],[.27,.05,.3],[-.24,.12,.3],[.05,-.27,.3],[-.1,.3,.31],[.2,-.2,.44],[-.12,-.08,.5],[.08,.16,.5]].forEach(([v,x,g],b)=>{let _=_e(v,x,g,.165,b%4===3?h.apple:h.orange,1,1,.94);_.geometry=new Bn(.165,24,18)})});let a=ct(ht(),10.6,7.35,0,1,r);ut(a,()=>{Pe(0,0,0,[[0,0],[.2,0],[.3,.12],[.34,.45],[.27,.78],[.16,.95],[.19,1.05],[.15,1.05],[.12,.95],[0,.94]],h.stone);for(let p=0;p<7;p++){let v=p*.9+.3,x=.35+p%3*.22,g=2+p%4*.42,b=[[0,0,.95]];for(let _=1;_<=4;_++){let y=_/4;b.push([Math.cos(v)*x*y*y*2+(bn()-.5)*.08,Math.sin(v)*x*y*y*2+(bn()-.5)*.08,.95+g*y])}Lh(b,.014,h.bark,14);for(let _=0;_<12;_++){let y=.3+bn()*.7,P=Math.min(3,Math.floor(y*4)),A=y*4-P,C=b[P],D=b[P+1],T=C[0]+(D[0]-C[0])*A+(bn()-.5)*.14,S=C[1]+(D[1]-C[1])*A+(bn()-.5)*.14,L=C[2]+(D[2]-C[2])*A+(bn()-.5)*.08;_e(T,S,L,.035+bn()*.03,h.blossom,1,1,.7),_%4===0&&_e(T+.04,S,L-.03,1,h.leaf,.035,.09,.012).rotation.set(bn(),bn()*6,bn())}}});let l=[[1.1,.75,.11,1],[1,.72,.09,4],[.86,.62,.075,6]],c=r;l.forEach(([p,v,x,g],b)=>{let _=qf(x,p,v,h.bookCovers[g]);_.rotation.set(0,.25-b*.18,Math.PI/2,"YXZ"),_.position.set(6.6+p/2,c+x/2,6.55),c+=x}),tt(6.35,6.2,c,c+.3,.14,h.stone,.12,20),Hn(6.35,6.2,c+.3,.13,.014,h.stone),tt(2.9,.85,Dt,Dt+.62,.26,h.stone,.24,24),Hn(2.9,.85,Dt+.62,.25,.02,h.stone);for(let p=0;p<6;p++){let v=p*1.1;jt([2.9+Math.cos(v)*.08,.85+Math.sin(v)*.08,Dt+.1],[2.9+Math.cos(v)*.3,.85+Math.sin(v)*.3,Dt+1.25+p%3*.1],.022,p%2?h.oakTurn:h.walnutTurn,.03,8)}let u=st(3.75,5,0,.07,0,1.5,h.walnut,.03);u.position.set(4.4,Dt+.74,.32),u.rotation.x=-.2;let f=st(4.3,5.25,0,.06,0,1.15,h.oak,.03);f.position.set(4.9,Dt+.57,.46),f.rotation.x=-.22;for(let[p,v,x]of[[5.75,.62,.21],[6.2,.48,.18]])tt(p,.7,Dt,Dt+v,x,h.stone,x,24),tt(p,.7,Dt+v,Dt+v+.06,x+.01,h.oakTurn,x+.01,24),tt(p,.7,Dt+v+.06,Dt+v+.12,.04,h.oakTurn,.05,12);lt(10.55,11.75,.35,1,Dt,Dt+.04,h.walnut,.012),tt(10.8,.68,Dt+.04,Dt+.62,.09,h.olive,.09,16),tt(10.8,.68,Dt+.62,Dt+.88,.035,h.olive,.06,12),tt(10.8,.68,Dt+.88,Dt+.93,.04,h.brass,.04,10);for(let[p,v]of[[11.15,h.walnut],[11.45,h.oak]])Pe(p,.68,Dt+.04,[[0,0],[.085,0],[.09,.05],[.06,.2],[.075,.42],[.05,.52],[.07,.6],[.05,.68],[0,.7]],v===h.oak?h.oakTurn:h.walnutTurn);let d=12.1;[[.11,.98,0],[.085,.9,2],[.13,1.02,5],[.07,.84,7],[.1,.95,3],[.09,.88,9],[.12,1,8],[.08,.92,1]].forEach(([p,v,x],g)=>{let b=qf(p,v,.66,h.bookCovers[x]);b.position.set(d+p/2,Dt,.95),g===7&&(b.rotation.z=-.16,b.position.x+=.07),d+=p+.006}),lt(13.05,13.25,.35,.95,Dt,Dt+.62,h.marbleLight,.02),st(.5,1.45,12.2,13.1,Dt,Dt+.62,h.steelPlain,.09);for(let p of[12.45,12.78])M(.62,1.33,p-.05,p+.05,Dt+.615,Dt+.625,h.iron,{cast:!1});M(1.45,1.47,12.55,12.75,Dt+.2,Dt+.45,h.iron),lt(1.47,1.53,12.58,12.72,Dt+.38,Dt+.44,h.iron,.01);let m=ct(ht(),.75,4.75,0,1,Dt);ut(m,()=>{Pe(0,0,0,[[0,0],[.17,0],[.22,.34],[.24,.36],[.2,.36],[0,.33]],h.pot);for(let p=0;p<26;p++){let v=p*2.4,x=.05+bn()*.2,g=.42+bn()*.34;_e(Math.cos(v)*x,Math.sin(v)*x,g,1,p%3?h.leaf:h.leafDark,.05,.09,.014).rotation.set((bn()-.5)*1.4,v,(bn()-.5)*1.2)}})})}var ze=2.92,en=ye(99),px=new Bn(1,7,5);function Ja(i,t,e){let n=new cs(i.map(r=>new I(r[0],r[2],r[1]))),s=new Qt(new ar(n,24,t,10),e);return s.castShadow=!0,s.receiveShadow=!0,s}function Vi(i,t,e=!0,n=.55){e?(M(i-n/2,i+n/2,.14,.18,t-.02,t+.02,h.brass),M(i-n/2+.05,i-n/2+.09,.07,.15,t-.015,t+.015,h.brass),M(i+n/2-.09,i+n/2-.05,.07,.15,t-.015,t+.015,h.brass)):(M(i-.02,i+.02,.14,.18,t-n/2,t+n/2,h.brass),M(i-.015,i+.015,.07,.15,t-n/2+.05,t-n/2+.09,h.brass),M(i-.015,i+.015,.07,.15,t+n/2-.09,t+n/2-.05,h.brass))}function bi(i,t,e,n,s,r=!0){M(i+.012,t-.012,0,.05,e+.012,n-.012,s),r&&(M(i+.012+.19,t-.012-.19,.05,.075,n-.012-.19,n-.012,s),M(i+.012+.19,t-.012-.19,.05,.075,e+.012,e+.012+.19,s),M(i+.012,i+.012+.19,.05,.075,e+.012,n-.012,s),M(t-.012-.19,t-.012,.05,.075,e+.012,n-.012,s))}function Nh(i,t,e,n,s=h.cab,r=!0){M(i,t,-e,-.005,.33,ze,s),M(i,t,-e,-.25,0,.33,h.cabShadow);let o=n.reduce((l,c)=>l+c[1],0),a=i;for(let[l,c]of n){let u=(t-i)*c/o;if(l==="d"){let f=[.62,.95,.95],d=ze;for(let m of f)bi(a,a+u,d-m,d,s,r),Vi(a+u/2,d-m/2,!0,Math.min(.7,u*.4)),d-=m+.01}else if(l==="c"){let f=u>2.2?2:1;for(let d=0;d<f;d++){let m=a+u*d/f,p=a+u*(d+1)/f;bi(m,p,.38,ze-.63,s,r),bi(m,p,ze-.62,ze,s,r),Vi((m+p)/2,ze-.31,!0,.45),Vi(f===2?d===0?p-.2:m+.2:p-.2,ze-1.2,!1,.45)}}a+=u}}function Qf(i,t,e,n,s,r){M(i,t,-s,-.005,e,n,h.cab);let o=(t-i)/r,a=n-1.25;for(let l=0;l<r;l++)bi(i+l*o,i+(l+1)*o,e,a-.005,h.cab),bi(i+l*o,i+(l+1)*o,a+.005,n,h.cab),Vi(l%2?i+l*o+.2:i+(l+1)*o-.2,e+.5,!1,.45);M(i,t,-s+.1,-.15,e-.03,e-.005,h.strip,{cast:!1})}function fo(){let i=ht();return ut(i,()=>{st(-.85,.85,-.78,.86,1.28,1.64,h.linen,.13),M(-.84,.84,-.76,.85,1.2,1.3,h.walnut),st(-.86,.86,-.98,-.66,1.5,3.3,h.linen,.14),st(-.88,.88,-1,-.64,3.18,3.36,h.linen,.09);for(let t=0;t<13;t++)for(let e of[-.87,.87])_e(e,-.82,1.62+t*.125,.017,h.brass);for(let[t,e,n]of[[-.72,-.8,1],[.72,-.8,1],[-.72,.72,0],[.72,.72,0]]){let s=new Qt(new hs(.065,.04,1.24,12),h.walnutTurn);s.position.set(t*(1+.04),.62,e+(n?-.05:.04)),s.rotation.x=n?.07:-.05,s.castShadow=!0,s.receiveShadow=!1,i.add(s)}}),i}function mx(i=9.4,t=3.9){let e=ht();return ut(e,()=>{let n=-t/2;st(-i/2,i/2,n,t/2-.1,.22,1.12,h.boucle,.16),st(-i/2,i/2,n,n+1,.22,2.7,h.boucle,.3),st(-i/2-.02,-i/2+.85,n-.02,t/2-.06,.2,2.05,h.boucle,.3),st(i/2-.85,i/2+.02,n-.02,t/2-.06,.2,2.05,h.boucle,.3),st(i/2-.9,i/2+.05,-.5,.9,2.02,2.1,h.throw,.03),st(i/2+0,i/2+.07,-.5,.9,.9,2.08,h.throw,.03);let s=st(-.6,.6,-.17,.17,0,1.05,h.linen,.17);s.position.set(-i/2+3,2.15,n+1.85),s.rotation.set(-.3,-.15,-.05);let r=(i-1.7)/3;for(let l=0;l<3;l++){let c=-i/2+.85+l*r;st(c+.02,c+r-.02,n+.9,t/2,1.05,1.62,h.boucle,.2),st(c+.05,c+r-.05,n+.75,n+1.45,1.55,2.95,h.boucle,.26)}let o=st(-.75,.75,-.2,.2,0,1.3,h.pillow,.2);o.position.set(-i/2+1.9,2.25,n+1.75),o.rotation.set(-.35,.25,.1);let a=st(-.7,.7,-.2,.2,0,1.25,h.boucle,.2);a.position.set(i/2-1.8,2.22,n+1.75),a.rotation.set(-.35,-.3,-.08);for(let[l,c]of[[-i/2+.3,n+.3],[i/2-.3,n+.3],[-i/2+.3,t/2-.4],[i/2-.3,t/2-.4]])tt(l,c,0,.24,.09,h.walnut,.07,12)}),e}function jf(i=h.boucle){let t=ht();return ut(t,()=>{tt(0,0,0,.1,1.05,h.brass,1.05,32),tt(0,0,.1,.55,.2,h.brass,.2,16),tt(0,0,.55,1.5,1.3,i,1.36,36),zi(0,0,.55,2.55,1.5,.42,Math.PI*1.22,i),tt(0,.08,1.48,1.7,1.02,i,1.06,32),Hn(0,0,1.5,1.33,.02,i),Hn(0,.08,1.7,1.03,.018,i);let e=st(-.55,.55,-.16,.16,0,.95,h.linen,.16);e.position.set(0,2.15,-.85),e.rotation.x=-.25}),t}function gx(){let i=ht();return ut(i,()=>{st(-1.45,1.45,-1.4,1.3,.35,1.25,h.leather,.15),st(-1.45,1.45,-1.5,-.85,.35,2.75,h.leather,.22),st(-1.5,-.95,-1.4,1.3,.35,1.95,h.leather,.2),st(.95,1.5,-1.4,1.3,.35,1.95,h.leather,.2),st(-.93,.93,-.8,1.35,1.2,1.6,h.leather,.16);for(let[t,e]of[[-1.25,-1.25],[1.25,-1.25],[-1.25,1.1],[1.25,1.1]])tt(t,e,0,.36,.07,h.walnut,.05,10)}),i}function vr(i){Pe(0,0,i,[[0,0],[.28,0],[.3,.05],[.16,.2],[.24,.6],[.2,.95],[.06,1.1],[0,1.1]],h.pot),tt(0,0,i+1.1,i+1.45,.03,h.brass,.03,8),tt(0,0,i+1.35,i+2.25,.72,h.shade,.52,32,{cast:!1}),_e(0,0,i+1.75,.16,h.bulb,1,1,1,{cast:!1})}function Jf(i=.85,t=1.85){let e=ht();return ut(e,()=>{tt(0,0,t-.1,t,i,h.oak,i,32),tt(0,0,.06,t-.1,.09,h.brass,.09,12),tt(0,0,0,.06,i*.62,h.brass,i*.62,28),vr(t)}),e}function yr(i,t,e,n,s,r,o,a,l){let c=_e(i,t,e,1,l,n,s,r);return c.rotation.set(a,o,0,"YXZ"),c}function si(i=5.6){let t=ht();return ut(t,()=>{Pe(0,0,0,[[0,0],[.55,0],[.75,.9],[.8,1.5],[.7,1.5],[0,1.45]],h.pot),tt(0,0,1.4,i-.6,.07,h.walnut,.05,8);let e=26;for(let n=0;n<e;n++){let s=n/e,r=n*2.4,o=2.3+s*(i-2.4),a=.55+(1-s)*.55+en()*.2;yr(Math.cos(r)*a,Math.sin(r)*a,o,.42+en()*.12,.62+en()*.2,.05,-r+Math.PI/2,-.25-en()*.45,n%3?h.leaf:h.leafDark)}}),t}function Gi(){let i=ht();return ut(i,()=>{Pe(0,0,0,[[0,0],[.6,0],[.8,1],[.85,1.6],[.74,1.6],[0,1.55]],h.basket);for(let t=0;t<16;t++){let e=t*2.39996,n=.35+t%4*.22,s=1.9+en()*.8,r=Math.cos(n)*s*.5,o=Math.sin(n)*s*.5;yr(Math.cos(e)*r,Math.sin(e)*r,1.7+o,.2,s*.5,.035,-e+Math.PI/2,-n,t%2?h.leaf:h.leafDark)}}),i}function Kn(i=1,t=h.pot){let e=ht();return ut(e,()=>{let n=Pe(0,0,0,[[0,0],[.2,0],[.26,.3],[.2,.6],[.24,.72]],t,{cast:t!==h.clearGlass});n.material.side=pn;for(let s=0;s<11;s++){let r=s*2.39996,o=s===0?0:.12+Math.sqrt(s)*.1,a=Math.cos(r)*o,l=Math.sin(r)*o,c=1.06-o*.5+s%3*.05,u=.15+s%2*.02;_e(a,l,c,u*.86,h.flowerCream);for(let f=0;f<110;f++){let d=en()*2-1,m=en()*6.2832,p=Math.sqrt(1-d*d),v=en()<.12?h.flowerGreen:en()<.5?h.flower:h.flowerCream,x=_e(a+p*Math.cos(m)*u,l+p*Math.sin(m)*u,c+d*u*.92,.02,v),g=.02+en()*.012;x.geometry=px,x.scale.set(g,g*.55,g),x.rotation.set(en()*3,en()*3,en()*3)}}for(let s=0;s<6;s++){let r=s*1.05;yr(Math.cos(r)*.4,Math.sin(r)*.4,.8,.11,.26,.012,-r+Math.PI/2,.25,s%2?h.leaf:h.leafDark)}}),e.scale.setScalar(i),e}function Kf(i){let t=ht();return ut(t,()=>{let e=-i,n=2.1,s=.72;tt(0,0,-.08,0,.3,h.brass,.3,20),tt(0,0,e,-.08,.02,h.brass,.02,6),Hn(0,0,e-.55,s,.035,h.brass),Hn(0,0,e-n,s,.035,h.brass),tt(0,0,e-n-.03,e-n+.02,s*.5,h.brass,s*.5,20);for(let r=0;r<4;r++){let o=r*Math.PI/2+Math.PI/4,a=Math.cos(o)*s,l=Math.sin(o)*s;tt(a,l,e-n,e-.55,.025,h.brass,.025,6),t.add(Ja([[a,l,e-.55],[a*.55,l*.55,e-.2],[0,0,e]],.022,h.brass)),t.add(Ja([[a,l,e-n],[a*.5,l*.5,e-n+.02],[0,0,e-n+.02]],.02,h.brass))}for(let r=0;r<4;r++){let o=r*Math.PI/2,a=Math.cos(o)*.2,l=Math.sin(o)*.2;tt(a,l,e-n+.3,e-n+.85,.035,h.ceramic,.035,8,{cast:!1}),_e(a,l,e-n+.95,.07,h.bulb,1,1,1.5,{cast:!1})}}),t}function $f(i){let t=ht(i),e=ht(i),n=[];return ut(t,()=>{let s=ct(ht(),32.2,9.42,0,-1);ut(s,()=>{Nh(0,12.55,1.95,[["c",1],["d",1],["c",1],["d",1],["c",1]],h.oak,!1)}),M(19.62,32.25,9.32,11.39,ze,ze+.14,h.marble),M(19.65,32.2,11.33,11.39,ze+.14,7.3,h.marble,{cast:!1});for(let m of[4.75,6.05])M(20.2,31.65,10.45,11.33,m,m+.1,h.oak),M(20.2,31.65,10.43,10.46,m+.1,m+.2,h.brass),M(20.3,31.55,10.6,11.2,m-.025,m-.005,h.strip,{cast:!1});M(29.25,30.85,9.75,10.85,ze+.14,ze+.15,h.steel,{cast:!1}),M(29.35,30.75,9.85,10.75,ze+.145,ze+.155,h.dark,{cast:!1}),t.add(Ja([[30.05,11.05,ze+.14],[30.05,11.05,ze+1.1],[30.05,10.85,ze+1.3],[30.05,10.55,ze+1.15],[30.05,10.5,ze+.9]],.035,h.brass));let r=[h.dark,h.leafDark,h.walnut,h.clearGlass];for(let m=0;m<20;m++){let p=20.8+m*.54+(en()-.5)*.1,x=m%2===0?4.85:6.15;m%5!==2&&(m%3===0?(tt(p,10.9,x,x+.75,.12,r[m%3],.12,12),tt(p,10.9,x+.75,x+1.05,.045,r[m%3],.045,8)):(tt(p,10.9,x,x+.42,.11,h.clearGlass,.13,12,{cast:!1}),tt(p+.27,10.85,x,x+.42,.11,h.clearGlass,.13,12,{cast:!1})))}for(let m of[1.4,2.9,4.4,5.9,7.4]){M(20.86,21.85,-2.8,-.3,m,m+.08,h.trim),M(20.86,27.04,-3.8,-2.8,m,m+.08,h.trim),M(26.05,27.04,-2.8,2.28,m,m+.08,h.trim);for(let p=0;p<7;p++){let v=[h.pot,h.basket,h.clearGlass,h.oak][(p+Math.round(m))%4];tt(21.6+p*.75,-3.3,m+.08,m+.6+p%3*.15,.2,v,.2,12,{cast:v!==h.clearGlass})}for(let p=0;p<6;p++)st(26.25,26.9,-2.5+p*.75,-1.95+p*.75,m+.08,m+.7,p%2?h.basket:h.pot,.05)}let o=9,a=o-3,l=o+3,c=o-2,u=o+2,f=2,d=4.2;lt(51.7,54.49,a-.5,l+.5,0,.5,h.marbleLight,.02),M(52.6,54.49,a,c,.5,Ft-.004,h.marbleLight),M(52.6,54.49,u,l,.5,Ft-.004,h.marbleLight),M(52.6,54.49,c,u,.5,f,h.marbleLight),M(52.6,54.49,c,u,d,Ft-.004,h.marbleLight),M(54,54.45,c+.002,u-.002,f+.002,d-.002,h.black,{cast:!1}),M(52.75,54,c+.002,c+.03,f+.002,d-.002,h.black,{cast:!1}),M(52.75,54,u-.03,u-.002,f+.002,d-.002,h.black,{cast:!1}),M(52.75,54,c+.03,u-.03,d-.03,d-.002,h.black,{cast:!1}),M(52.75,54,c+.03,u-.03,f+.002,f+.08,h.dark,{cast:!1}),M(52.56,52.6,c-.08,u+.08,d,d+.08,h.brass,{cast:!1}),M(52.56,52.6,c-.08,u+.08,f-.08,f,h.brass,{cast:!1}),M(52.56,52.6,c-.08,c,f,d,h.brass,{cast:!1}),M(52.56,52.6,u,u+.08,f,d,h.brass,{cast:!1}),M(53.25,53.55,c+.25,u-.25,f+.08,f+.13,h.iron,{cast:!1});for(let m=0;m<90;m++){let p=52.9+en()*.95,v=c+.15+en()*(u-c-.3),x=.045+en()*.05;Math.abs(p-53.4)<.2||_e(p,v,f+.08+x*.55,x,m%3?h.ember:h.stone,1,1,.7)}n.push({p:[51.5,o,3],color:16747066,day:3,eve:26,dist:22}),M(17.12,18.7,15.58,19.78,.5,2.62,h.oak),M(17.12,18.78,15.58,19.78,2.62,2.76,h.marble),tt(17.95,17.6,2.76,2.9,.52,h.ceramic,.6,28),tt(17.95,17.6,2.895,2.905,.5,h.cabShadow,.5,28,{cast:!1}),t.add(Ja([[17.35,17.6,2.76],[17.35,17.6,3.35],[17.5,17.6,3.5],[17.75,17.6,3.38]],.03,h.brass)),M(17.12,17.16,16.5,18.7,3.7,6.7,h.brass,{cast:!1}),M(17.16,17.18,16.58,18.62,3.78,6.62,h.mirror,{cast:!1}),st(22,23.35,16,17.2,0,1.3,h.ceramic,.25),st(21.95,23.3,15.98,17.22,1.3,1.4,h.ceramic,.04),st(23.25,23.82,15.85,17.35,.9,2.5,h.ceramic,.08)}),ut(e,()=>{ct(Kn(1.3,h.pot),21.3,10.2,0,1,ze+.14),st(2.2,15.1,17.7,26.2,0,.05,h.rug,.02,{cast:!1});let s=8.75,r=21.2;lt(s-4.15,s+4.15,r-1.7,r+1.7,2.33,2.5,h.walnut,.025),lt(s-3.9,s+3.9,r-1.45,r+1.45,2.2,2.33,h.walnut,.02);for(let f of[-1,1])M(s+f*2.7-.28,s+f*2.7+.28,r-1.05,r+1.05,.2,2.34,h.walnut),M(s+f*2.7-.36,s+f*2.7+.36,r-1.4,r+1.4,0,.22,h.walnut);M(s-2.7,s+2.7,r-.1,r+.1,.85,1.12,h.walnut);for(let f of[6.15,8.75,11.35])ct(fo(),f,r-2.15,0,1),ct(fo(),f,r+2.15,0,-1);ct(fo(),s-4.75,r,1,0),ct(fo(),s+4.75,r,-1,0),ct(Kn(1.7,h.pot),s,r,0,1,2.5);let o=()=>{let f=ht();return ut(f,()=>{tt(0,0,0,.02,.5,h.stone,.5,36),Pe(0,0,.02,[[0,0],[.26,0],[.4,.035],[.41,.045],[.26,.015],[0,.015]],h.ceramic),st(-.16,.16,-.26,.26,.04,.075,h.linen,.012),tt(.5,-.5,0,.36,.1,h.clearGlass,.12,20,{cast:!1}),M(-.68,-.64,-.3,.3,0,.012,h.steelPlain,{cast:!1}),M(.64,.68,-.32,.3,0,.012,h.steelPlain,{cast:!1})}),f};for(let f of[6.15,8.75,11.35])ct(o(),f,r-1.05,0,1,2.5),ct(o(),f,r+1.05,0,-1,2.5);ct(o(),s-3.45,r,1,0,2.5),ct(o(),s+3.45,r,-1,0,2.5),ct(si(5.8),1.7,25.4,0,1);let a=ct(ht(),s,r,0,1,Ft);ut(a,()=>{tt(0,0,-.08,0,.35,h.brass,.35,20);for(let f of[-1.5,1.5])tt(f,0,-2.3,0,.02,h.brass,.02,6);M(-2.6,2.6,-.035,.035,-2.37,-2.3,h.brass);for(let f=0;f<5;f++){let d=-2.2+f*1.1;tt(d,0,-2.75,-2.37,.02,h.brass,.02,6),tt(d,0,-3.3,-2.7,.26,h.clearGlass,.2,20,{cast:!1}),_e(d,0,-3,.09,h.bulb,1,1,1.4,{cast:!1})}}),n.push({p:[s,r,Ft-3.1],color:16767400,day:5,eve:34,dist:26,shadow:!0});let l=9;st(33.4,49.3,l-5.9,l+5.9,0,.05,h.rug,.02,{cast:!1}),ct(mx(9.4,3.9),36.95,l,1,0),ct(Jf(),36,l-5.75,0,1),ct(Jf(),36,l+5.75,0,1),n.push({p:[36,l-5.75,3.7],color:16764822,day:2,eve:22,dist:22}),n.push({p:[36,l+5.75,3.7],color:16764822,day:2,eve:22,dist:22,shadow:!0}),lt(41.8,44.4,l-2.8,l+2.8,1.15,1.32,h.oak,.025);for(let[f,d]of[[42.05,l-2.55],[44.15,l-2.55],[42.05,l+2.55],[44.15,l+2.55]])M(f-.1,f+.1,d-.1,d+.1,0,1.15,h.oak);lt(42,44.2,l-2.6,l+2.6,.35,.42,h.oak,.015),ct(Kn(1.2),43.1,l-.9,0,1,1.32),st(42.55,43.65,l+.75,l+2.15,1.32,1.4,h.bookCovers[2],.01),st(42.7,43.5,l+.9,l+2,1.4,1.47,h.bookCovers[9],.01),tt(43.1,l+1.45,1.47,1.72,.14,h.stone,.14,20),tt(43.1,l+1.45,1.72,1.74,.11,h.flowerCream,.11,16),st(42.3,43.9,l-2.3,l-1.5,.42,.62,h.bookCovers[5],.01),st(42.4,43.8,l-2.25,l-1.55,.62,.78,h.bookCovers[8],.01),ct(jf(),47,l-2.85,-.85,.5),ct(jf(),47,l+2.85,-.85,-.5),st(41.6,43.4,l+4.1,l+5.9,.1,1.35,h.boucle,.2),st(43.6,45.4,l+4.1,l+5.9,.1,1.35,h.boucle,.2),lt(42,43,l+4.5,l+5.5,1.35,1.41,h.walnut,.015),tt(42.5,l+5,1.41,1.75,.12,h.flowerCream,.12,18),ct(Gi(),51.2,1.6,0,1),st(39.2,51.4,20,26.1,0,.05,h.rug,.02,{cast:!1}),st(42.4,49.1,19.25,21.4,2.38,2.5,h.oak,.02);for(let[f,d]of[[42.6,19.45],[48.9,19.45],[42.6,21.2],[48.9,21.2]])M(f-.09,f+.09,d-.09,d+.09,0,2.38,h.oak);M(42.6,48.9,19.4,19.5,1.9,2.38,h.oak),st(45.1,46.7,19.8,20.9,2.5,2.55,h.dark,.02);let c=ct(ht(),48.5,20.4,0,1);ut(c,()=>vr(2.5)),n.push({p:[48.5,20.4,4.3],color:16764822,day:2,eve:20,dist:20}),ct(si(4.2),43.2,20.2,0,1,2.5).scale.setScalar(.4),ct(gx(),51.4,25.5,-.8,-.6),ct(fo(),45.7,22.35,0,-1),tt(49,26.9,0,1.7,.55,h.brass,.45,24),tt(49,26.9,1.7,1.78,.62,h.marbleLight,.62,28),ct(si(5.2),52.8,20.4,0,1);let u=(f,d,m,p,v,x,g,b)=>{b==="yN"&&(lt(f,d,m,p,v,x,h.oak,.012),M(f+.12,d-.12,m-.012,m+.004,v+.12,x-.12,g,{cast:!1})),b==="yS"&&(lt(f,d,m,p,v,x,h.oak,.012),M(f+.12,d-.12,p-.004,p+.012,v+.12,x-.12,g,{cast:!1})),b==="xW"&&(lt(f,d,m,p,v,x,h.oak,.012),M(f-.012,f+.004,m+.12,p-.12,v+.12,x-.12,g,{cast:!1}))};u(37.3,41.8,17.975,18.075,3.6,7.3,h.coast[5],"yN"),u(44.6,50.4,17.975,18.075,3.35,7.6,h.coast[4],"yN"),u(33.1,38.7,-.005,.095,3.6,7.3,h.coast[6],"yS"),u(43,49.4,18.485,18.585,4.1,7.75,h.coast[2],"yS"),u(16.595,16.695,16.35,19.25,3.2,7.2,h.coast[3],"xW"),ct(Kf(.5),27,23.4,0,1,Ft).scale.setScalar(.85),n.push({p:[27,23.4,Ft-2],color:16767400,day:3,eve:22,dist:22});for(let f of[21.6,32.2]){let d=ct(ht(),f,29.9,0,1,-.12);ut(d,()=>{Pe(0,0,0,[[0,0],[.6,0],[.85,1.1],[.9,1.5],[.78,1.5],[0,1.45]],h.pot);for(let m=0;m<12;m++){let p=m*2.4,v=m?.3+m%3*.22:0;_e(Math.cos(p)*v,Math.sin(p)*v,1.75+m%4*.12,.34,m%4===3?h.flowerGreen:h.flower)}for(let m=0;m<8;m++){let p=m*.8;yr(Math.cos(p)*.85,Math.sin(p)*.85,1.55,.2,.42,.03,-p+Math.PI/2,.25,h.leaf)}})}}),Zf(t,e,n,{lantern:Kf}),n.push({p:[26,9.6,5.6],color:16768432,day:2,eve:16,dist:18}),{fixed:t,furn:e,lights:n}}var Le=.6;function td(i){let t={floor:ht(i),N:ht(i),S:ht(i),E:ht(i),W:ht(i),inner:ht(i),ceiling:ht(i),outside:ht(i)},e=a=>uo(a),n=(a,l,c=2.6,u=7.8)=>({a,b:l,kind:"win",sill:c,head:u});ut(t.floor,()=>{let a=(c,u,f,d)=>{M(c,u,f,d,-.03,0,h.floor,{cast:!1}),M(c,u,f,d,-1,-.03,h.slab)};a(-Le,21.4,-Le,31.3),a(21.4,29.75,2.4,14.76),a(21.4,29.75,18.34,30.8),a(29.75,33.2,2.4,14.76),a(29.75,33.2,23.55,30.8),a(33.2,55.1,-Le,31.3);let l=(c,u,f,d)=>M(c,u,f,d,0,.02,h.marbleLight,{cast:!1});l(12.36,20.8,0,5.04),l(0,8.09,14.26,19.19),l(8.51,16.49,14.26,19.19),l(37.51,54.5,22.31,30.7)}),e({dir:"x",c:-.3,a:-Le,b:21.4,t:Le,ext:"N",grp:t.N,open:[n(2.9,9.1),n(15.15,17.9,3.7)]}),e({dir:"y",c:21.1,a:-Le,b:2.4,t:Le,ext:"E",grp:t.N}),e({dir:"x",c:2.7,a:21.21,b:33.19,t:Le,ext:"N",grp:t.N,open:[{a:24.3,b:30.3,kind:"french",style:"glass",swing:"N",angle:0}]}),e({dir:"y",c:33.3,a:-Le,b:2.4,t:Le,ext:"W",grp:t.N}),e({dir:"x",c:-.3,a:33,b:55.1,t:Le,ext:"N",grp:t.N,open:[n(44.6,50.7)]}),e({dir:"y",c:54.8,a:-Le,b:31.3,t:Le,ext:"E",grp:t.E,open:[n(2.6,9),n(23.6,26.6,3.7)]}),e({dir:"y",c:-.3,a:-Le,b:31.3,t:Le,ext:"W",grp:t.W,open:[n(7.3,10.4),n(14.75,16.7,3.7),n(20.4,23.4)]}),e({dir:"x",c:31,a:-Le,b:19.2,t:Le,ext:"S",grp:t.S,open:[n(5.9,12.2)]}),e({dir:"x",c:30.5,a:19.2,b:37.09,t:Le,ext:"S",grp:t.S,open:[n(23.4,25.9),n(26,28.5),n(28.6,31.1)]}),e({dir:"x",c:31,a:36.9,b:55.1,t:Le,ext:"S",grp:t.S,open:[n(42.1,48.7,3.3)]});let s=t.inner,r=(a,l,c,u,f=86,d={})=>({a,b:l,kind:"door",hinge:c,swing:u,angle:f,...d});e({dir:"y",c:12.15,a:0,b:10.46,grp:s,open:[{a:6.2,b:9.4,kind:"cased",head:7}]}),e({dir:"x",c:5.25,a:12.36,b:20.8,grp:s,open:[r(18.3,20.5,"b","N",80)]}),e({dir:"y",c:14.55,a:5.46,b:10.04,grp:s}),e({dir:"y",c:16.95,a:5.46,b:10.04,grp:s,open:[{a:6.2,b:9.4,kind:"cased",head:7}]}),e({dir:"x",c:10.25,a:12.36,b:21.21,grp:s}),e({dir:"y",c:21,a:2.4,b:5.46,grp:s}),e({dir:"y",c:21,a:10.46,b:14.34,grp:s,open:[r(11.7,14.2,"b","E",84)]}),e({dir:"x",c:14.05,a:0,b:16.49,grp:s,open:[r(12.3,14.2,"a","S",82)]}),e({dir:"y",c:16.7,a:10.46,b:30.7,grp:s,open:[r(10.75,13.55,"a","W",84),r(26.65,29.45,"a","W",84)]}),e({dir:"x",c:19.4,a:0,b:16.49,grp:s,open:[r(2.7,4.8,"b","N",80)]}),e({dir:"y",c:8.3,a:14.26,b:19.19,grp:s}),e({dir:"y",c:14.3,a:19.61,b:26.51,grp:s,open:[{a:21.2,b:25.2,kind:"cased",head:7}]}),e({dir:"x",c:26.3,a:14.51,b:16.49,grp:s}),e({dir:"x",c:14.55,a:21.21,b:33.19,grp:s}),e({dir:"y",c:33.4,a:2.4,b:23.7,grp:s}),e({dir:"x",c:18.55,a:20.79,b:29.81,grp:s}),e({dir:"y",c:21,a:18.76,b:23.71,grp:s,open:[r(20,22.3,"b","W",20)]}),e({dir:"y",c:24.65,a:18.76,b:23.29,grp:s}),e({dir:"y",c:29.6,a:18.76,b:23.71,grp:s}),e({dir:"x",c:23.5,a:21.21,b:29.39,grp:s,open:[{a:25.4,b:28.4,kind:"door",style:"steel",hinge:"a",swing:"S",angle:0,head:7.2}]}),e({dir:"x",c:3.2,a:33.61,b:40.39,grp:s,open:[r(35.5,37.7,"a","S",10)]}),e({dir:"y",c:40.6,a:0,b:11.01,grp:s}),e({dir:"x",c:10.8,a:33.61,b:40.39,grp:s,open:[r(33.8,36,"a","N",78)]}),e({dir:"y",c:37.3,a:11.01,b:30.7,grp:s,open:[r(11.5,14.25,"b","E",86),r(27.4,29.8,"b","W",12)]}),e({dir:"x",c:14.5,a:37.51,b:50,grp:s}),e({dir:"y",c:49.8,a:14.71,b:15.9,grp:s}),e({dir:"x",c:22.1,a:37.51,b:50,grp:s}),e({dir:"y",c:49.8,a:19.7,b:21.89,grp:s}),e({dir:"y",c:40.4,a:22.31,b:24.6,grp:s}),e({dir:"x",c:26.9,a:37.51,b:40.61,grp:s}),e({dir:"y",c:40.4,a:27.11,b:30.7,grp:s});let o=(a,l,c)=>ut(s,()=>{let f=(c-l)/4;for(let d=0;d<4;d++)M(a-.04,a+.04,l+d*f+.02,l+(d+1)*f-.02,.05,6.95,h.trim),M(a-.055,a+.055,l+d*f+.28,l+(d+1)*f-.28,.5,6.5,h.cab);for(let d of[l+2*f-.12,l+2*f+.12])for(let m of[-1,1])tt(a+m*.09,d,3.1,3.2,.045,h.brass,.045,10)});return o(12.15,6.2,9.4),o(16.95,6.2,9.4),o(14.3,21.2,25.2),ut(s,()=>{for(let l=1;l<=9;l++){let c=21.4+(l-1)*.92,u=-l*.64;M(c,c+.92,14.76,18.34,u-1.2,u-.07,h.trim),M(c-.06,c+.92,14.76,18.34,u-.07,u,h.oak)}M(21.2,21.4,14.76,18.34,-1,0,h.trim);for(let l=1;l<=6;l++){let c=23.55-(l-1)*.8,u=c-.8,f=l*.64;M(29.81,33.19,u,c,0,f-.07,h.trim),M(29.81,33.19,u,c+.08,f-.07,f,h.oak)}M(29.75,33.19,14.76,18.75,3.2,3.77,h.trim),M(29.75,33.19,14.76,18.75,3.77,3.84,h.oak);for(let l=1;l<=8;l++){let c=29.75-(l-1)*.92,u=c-.92,f=3.84+l*.64;M(u,c,14.76,18.34,f-.95,f-.07,h.trim),M(u,c+.08,14.76,18.34,f-.07,f,h.oak)}M(29.83,30.17,23.5,23.84,0,3.9,h.trim),M(29.8,30.2,23.47,23.87,3.9,3.98,h.oak),_i([33.05,23.5,3.5],[33.05,18.8,3.5+6*.64],.14,.14,h.oak,s),M(21.3,21.42,14.76,15.9,0,3,h.trim),_i([21.36,14.8,3],[21.36,15.9,3],.2,.14,h.oak,s)}),ut(s,()=>{M(24.87,29.38,18.77,23.28,0,.02,h.marbleLight,{cast:!1}),M(24.95,29.3,18.8,18.86,2.6,2.75,h.steel),M(28.75,28.99,23.71,23.74,3.3,3.95,h.steel,{cast:!1})}),ut(t.ceiling,()=>{M(-Le,21.4,-Le,31.3,Ft+.035,Ft+.5,h.ceiling),M(21.4,33,2.4,30.8,Ft+.035,Ft+.5,h.ceiling),M(33,55.1,-Le,31.3,Ft+.035,Ft+.5,h.ceiling);let a=[],l=(c,u,f,d,m,p)=>{for(let v=0;v<m;v++)for(let x=0;x<p;x++)a.push([c+(u-c)*(v+.5)/m,f+(d-f)*(x+.5)/p])};l(1.5,10.5,1.5,12.5,2,2),l(22.5,32,4.5,13,2,2),l(1.5,13,21,29.5,2,2),l(42,53.5,1.5,13,2,2),l(39,53.5,24.8,29.2,3,1),l(38.5,48.5,16.5,20,2,1),l(18,36,25.5,28.5,3,1),a.push([16.5,2.6],[4.2,16.7],[12.5,16.7],[18.9,12.3],[18.9,20],[35.3,14],[35.3,21],[36.3,6.8],[52.2,18.3],[19,7.8]);for(let[c,u]of a)tt(c,u,Ft+0,Ft+.04,.24,h.trim,.24,20,{cast:!1}),tt(c,u,Ft-.005,Ft+.03,.17,h.can,.17,20,{cast:!1})}),ut(t.outside,()=>{let a=(x,g,b,_)=>{let y=Math.hypot(b-x,_-g),P=Math.max(1,Math.round(y/4.2)),A=3.5;for(let C=0;C<=P;C++){let D=x+(b-x)*C/P,T=g+(_-g)*C/P;M(D-.085,D+.085,T-.085,T+.085,-.02,A,h.steelPlain)}jt([x,g,A+.04],[b,_,A+.04],.1,h.steelPlain,.1,10);for(let C=0;C<9;C++)jt([x,g,.3+C*.35],[b,_,.3+C*.35],.016,h.steelPlain,.016,6,{recv:!1})},f=2.7-Le/2-.02;M(21.42,32.98,-.55,f,-.16,-.02,h.deck,{cast:!1}),M(21.42,32.98,-.55,f,-.9,-.16,h.trim),a(21.42+.1,-.55+.12,32.98-.1,-.55+.12);let d=17.9,m=36.5,p=31.32,v=35.4;M(d,m,p,v,-.16,-.02,h.deckNS,{cast:!1}),M(19.22,m,30.82,p,-.16,-.02,h.deckNS,{cast:!1}),M(d,m,p,v,-.9,-.16,h.trim),a(d+.12,v-.12,m-.12,v-.12),a(d+.12,p+.2,d+.12,v-.5),a(m-.12,p+.2,m-.12,v-.5)}),t}var Qe=2.92,Ms=ye(207);function po(i,t,e={}){let n=-t/2,s=t/2;st(-i/2,i/2,n+.03,s,1,1.86,h.bedWhite,.17),st(-i/2-.1,i/2+.1,n+2.55,s+.09,1.12,2.06,e.duvet||h.bedWhite,.2),st(-i/2-.09,i/2+.09,n+2.35,n+3.2,1.98,2.2,e.fold||h.bedWhite,.1),e.throwMat&&(st(-i/2-.135,i/2+.135,s-2.75,s-.95,1.2,2.115,e.throwMat,.08),st(-i/2-.14,i/2+.14,s-2.9,s-2.7,1.3,2.12,e.throwMat,.06));let r=i/2-.12,o=(a,l,c,u,f,d,m,p)=>{let v=st(a-u/2,a+u/2,l-d/2,l+d/2,c-f/2,c+f/2,p,Math.min(.2,d/2-.01));return v.rotation.x=m,v};for(let a of[-1,1])o(a*i/4,n+.5,2.72,r,1.7,.5,-.3,e.shams||h.bedWhite),o(a*i/4,n+1.2,2.52,r*.92,1.35,.46,-.42,e.sleep||h.bedGrey);e.accent&&o(e.accent2?-i*.1:0,n+1.85,2.38,Math.min(2.6,i*.45),.9,.4,-.5,e.accent),e.accent2&&o(i*.27,n+1.8,2.42,1.15,1.1,.38,-.5,e.accent2)}var rd=(i,t,e,n,s,r)=>{for(let[o,a]of[[-i/2+e,-t/2+e+.05],[i/2-e,-t/2+e+.05],[-i/2+e,t/2-e],[i/2-e,t/2-e]])tt(o,a,0,n,s,r,s*.72,10)};function xx(i,t,e=5.1){let n=ht();return ut(n,()=>{let s=-t/2,r=t/2;st(-i/2-.3,i/2+.3,s-.36,s-.05,.2,e,h.linen,.12);for(let l of[-1,1])st(l*(i/2+.52),l*(i/2+.2),s-.33,s+.72,.23,e-.12,h.linen,.11);let o=[2.75,3.45,4.15],a=7;o.forEach((l,c)=>{for(let u=0;u<a-c%2;u++)_e(-i/2+.35+c%2*((i-.7)/(a-1)/2)+u*(i-.7)/(a-1),s-.045,l,.05,h.linen,1,.5,1,{cast:!1})}),st(-i/2-.07,i/2+.07,s,r+.07,.32,1.02,h.linen,.07),rd(i,t,.16,.34,.075,h.oak),po(i,t,{throwMat:h.sand,sleep:h.linen,accent:h.sand})}),n}function vx(i,t,e=4.55){let n=ht();return ut(n,()=>{let s=-t/2,r=t/2,o=s-.14;for(let a of[-1,1])tt(a*(i/2+.14),o,0,e+.02,.075,h.rattan,.075,14),_e(a*(i/2+.14),o,e+.03,.085,h.rattan);st(-i/2-.12,i/2+.12,o-.07,o+.07,e-.2,e-.06,h.rattan,.06),st(-i/2-.12,i/2+.12,o-.07,o+.07,1.86,2,h.rattan,.06),st(-.06,.06,o-.06,o+.06,1.94,e-.12,h.rattan,.05),M(-i/2-.1,i/2+.1,o-.022,o+.022,1.93,e-.13,h.cane),lt(-i/2-.1,i/2+.1,s+.02,r+.1,.55,1,h.oak,.025),rd(i,t,.22,.57,.085,h.oak),po(i,t,{throwMat:h.seafoam,sleep:h.stripeSea,accent:h.seafoam})}),n}function yx(i,t,e=4.7){let n=ht();return ut(n,()=>{let s=-t/2,r=t/2;for(let l of[-1,1])lt(l*(i/2+.24),l*(i/2+.02),s-.32,s-.1,0,e+.12,h.paint,.02),_e(l*(i/2+.13),s-.21,e+.2,.13,h.paint),lt(l*(i/2+.24),l*(i/2+.02),r+.1,r+.32,0,2.3,h.paint,.02),_e(l*(i/2+.13),r+.21,2.37,.12,h.paint),M(l*(i/2+.2),l*(i/2+.1),s-.12,r+.12,.72,1.14,h.paint);M(-i/2-.05,i/2+.05,s-.25,s-.19,1.1,e-.24,h.paint);let o=Math.round(i/.42),a=i/o;for(let l=0;l<o;l++)M(-i/2+l*a+.02,-i/2+(l+1)*a-.02,s-.2,s-.165,1.2,e-.34,h.paint);lt(-i/2-.06,i/2+.06,s-.29,s-.13,e-.27,e-.08,h.paint,.02),M(-i/2-.05,i/2+.05,r+.17,r+.25,.8,2,h.paint),lt(-i/2-.06,i/2+.06,r+.13,r+.29,1.98,2.14,h.paint,.02),po(i,t,{throwMat:h.stripeNavy,sleep:h.navy,accent:h.stripeNavy,accent2:h.coral})}),n}function _x(i,t,e=4.1){let n=ht();return ut(n,()=>{let s=-t/2,r=t/2,o=5,a=1.25,l=(e-a)/o;for(let c=0;c<o;c++)lt(-i/2-.28+c%2*.03,i/2+.28-(c+1)%2*.03,s-.25,s-.08,a+c*l+.012,a+(c+1)*l-.012,h.drift,.015);for(let c of[-1,1])M(c*(i/2+.1),c*(i/2-.12),s-.35,s-.23,0,e-.1,h.drift);lt(-i/2-.16,i/2+.16,s-.04,r+.16,.52,1,h.drift,.02);for(let[c,u]of[[-i/2+.25,s+.3],[i/2-.25,s+.3],[-i/2+.25,r-.2],[i/2-.25,r-.2]])M(c-.11,c+.11,u-.11,u+.11,0,.54,h.drift);po(i,t,{sleep:h.chambray,accent:h.sand}),st(-i/2-.135,i/2+.135,r-2.15,r-.7,1.2,2.13,h.chambray,.08),st(-i/2-.14,i/2+.14,r-2.28,r-2,1.3,2.18,h.chambray,.08)}),n}function mo(i,t,e,n){tt(0,0,i,t,e,h.shade,n,32,{cast:!1}),_e(0,0,(i+t)/2-.05,.16,h.bulb,1,1,1,{cast:!1})}function bx(i){Pe(0,0,i,[[0,0],[.3,0],[.32,.05],[.17,.2],[.27,.62],[.22,1],[.07,1.18],[0,1.18]],h.ceramic),tt(0,0,i+1.18,i+1.5,.03,h.brass,.03,8),mo(i+1.4,i+2.4,.8,.55)}function Mx(i){tt(0,0,i,i+.06,.3,h.rattan,.3,24),tt(0,0,i+.05,i+1.12,.17,h.jute,.17,20);for(let t=0;t<12;t++)Hn(0,0,i+.12+t*.085,.185,.045,h.jute);tt(0,0,i+1.12,i+1.4,.03,h.brass,.03,8),mo(i+1.32,i+2.2,.62,.62)}function Sx(i){Pe(0,0,i,[[0,0],[.27,0],[.31,.05],[.43,.32],[.46,.62],[.4,.96],[.21,1.16],[.19,1.25],[.23,1.3],[0,1.3]],h.ginger),tt(0,0,i+1.3,i+1.58,.03,h.brass,.03,8),mo(i+1.5,i+2.42,.82,.5)}function Ex(i){Pe(0,0,i,[[0,0],[.22,0],[.34,.26],[.37,.56],[.25,.98],[.1,1.28],[.085,1.42],[0,1.42]],h.aqua),tt(0,0,i+1.4,i+1.62,.05,h.brass,.04,10),mo(i+1.56,i+2.34,.6,.52)}var od=(i,t,e)=>{st(-.5,.15,.2,.62,i,i+.08,h.bookCovers[t],.01),st(-.45,.1,.24,.6,i+.08,i+.15,h.bookCovers[e],.01)};function ed(i=2,t=1.5,e=2.3){let n=ht();return ut(n,()=>{M(-i/2+.09,i/2-.09,-t/2+.09,t/2-.12,0,.27,h.paint),lt(-i/2,i/2,-t/2,t/2,.25,e,h.paint,.02),lt(-i/2-.04,i/2+.04,-t/2-.02,t/2+.05,e,e+.08,h.oak,.015);let s=(e-.25-.12)/3;for(let o=0;o<3;o++){let a=.31+o*s,l=a+s-.05;M(-i/2+.07,i/2-.07,t/2,t/2+.035,a,l,h.paint);for(let c of[-.45,.45])_e(c,t/2+.075,(a+l)/2,.05,h.brass)}let r=ht();r.position.set(.15,0,-.12),ut(r,()=>bx(e+.08)),od(e+.08,9,2)}),n}function nd(i=1.6,t=1.4,e=2.1){let n=ht();return ut(n,()=>{for(let[r,o]of[[-i/2+.07,-t/2+.07],[i/2-.07,-t/2+.07],[-i/2+.07,t/2-.07],[i/2-.07,t/2-.07]])tt(r,o,0,e-.02,.06,h.rattan,.06,12);lt(-i/2-.03,i/2+.03,-t/2-.03,t/2+.03,e-.04,e+.05,h.rattan,.02),lt(-i/2+.1,i/2-.1,-t/2+.1,t/2-.08,e-.78,e-.035,h.rattan,.015),M(-i/2+.2,i/2-.2,t/2-.1,t/2-.06,e-.7,e-.1,h.cane),_e(0,t/2-.03,e-.4,.045,h.brass),lt(-i/2+.1,i/2-.1,-t/2+.1,t/2-.1,.45,.53,h.rattan,.015),tt(.05,0,.53,1,.36,h.basket,.3,20);let s=ht();s.position.set(.1,0,-.1),ut(s,()=>Mx(e+.05))}),n}function id(i=1.7,t=1.45,e=2.25){let n=ht();return ut(n,()=>{for(let[o,a]of[[-i/2+.11,-t/2+.11],[i/2-.11,-t/2+.11],[-i/2+.11,t/2-.11],[i/2-.11,t/2-.11]])tt(o,a,0,.8,.045,h.mist,.075,12);lt(-i/2,i/2,-t/2,t/2,.76,e,h.mist,.02),lt(-i/2-.05,i/2+.05,-t/2-.03,t/2+.06,e,e+.08,h.paint,.02);let s=(e-.76-.1)/2;for(let o=0;o<2;o++){let a=.81+o*s,l=a+s-.05;M(-i/2+.07,i/2-.07,t/2,t/2+.035,a,l,h.mist),_e(0,t/2+.075,(a+l)/2,.055,h.brass)}let r=ht();r.position.set(.1,0,-.12),ut(r,()=>Sx(e+.08)),od(e+.08,5,0)}),n}function sd(i=1.7,t=1.4,e=2){let n=ht();return ut(n,()=>{for(let[r,o]of[[-i/2+.1,-t/2+.1],[i/2-.1,-t/2+.1],[-i/2+.1,t/2-.1],[i/2-.1,t/2-.1]])M(r-.07,r+.07,o-.07,o+.07,0,e-.6,h.drift);lt(-i/2,i/2,-t/2,t/2,e-.62,e,h.drift,.02),M(-i/2+.08,i/2-.08,t/2,t/2+.03,e-.54,e-.08,h.drift),_e(0,t/2+.07,e-.31,.05,h.iron),lt(-i/2+.06,i/2-.06,-t/2+.06,t/2-.06,.5,.58,h.drift,.015);let s=ht();s.position.set(.1,0,-.12),ut(s,()=>Ex(e)),_e(-.45,.35,e+.11,.12,h.ceramic,1,.85,1)}),n}function Ka(i,t=1.55,e=h.boucle){let n=ht();return ut(n,()=>{st(-i/2,i/2,-t/2,t/2,.95,1.6,e,.16);let s=Math.round(i/.8);for(let r=1;r<s;r++)M(-i/2+i*r/s-.012,-i/2+i*r/s+.012,-t/2+.1,t/2-.1,1.585,1.605,h.linen,{cast:!1});lt(-i/2+.08,i/2-.08,-t/2+.08,t/2-.08,.86,.96,h.oak,.015);for(let[r,o]of[[-i/2+.2,-t/2+.2],[i/2-.2,-t/2+.2],[-i/2+.2,t/2-.2],[i/2-.2,t/2-.2]])tt(r,o,0,.88,.055,h.oak,.04,10)}),n}function _r(){let i=ht();return ut(i,()=>{st(-.72,.72,-1.15,-.5,1.15,2.55,h.ceramic,.08),st(-.76,.76,-1.19,-.46,2.55,2.65,h.ceramic,.04),tt(0,-.82,2.65,2.69,.09,h.steelPlain,.09,16),st(-.42,.42,-.6,.55,0,1,h.ceramic,.16);let t=_e(0,.25,.98,1,h.ceramic,.62,.95,.42);t.geometry=new Bn(1,24,16),tt(0,.25,1.36,1.44,.6,h.ceramic,.6,32).scale.set(1,1,1.5)}),i}function br(i,t,e,n=1.85){let r=-n+.5,o=-.42,a=Qe+.12,l=Qe-.42,c=t.map(m=>[m-1.5/2,m+1.5/2]);M(0,i,-n,-.005,.33,l-.06,h.cab),M(0,i,-n,-.25,0,.33,h.cabShadow);let u=(m,p,v,x)=>{M(-x,i+x,-n,r,m,p,v),M(-x,i+x,o,x?.1:-.005,m,p,v);let g=-x;for(let[b,_]of c)M(g,b,r,o,m,p,v),g=_;M(g,i+x,r,o,m,p,v)};u(l-.06,Qe,h.cab,0),u(Qe,a,h.marble,.06),M(-.06,i+.06,-n,-n+.06,a,a+.36,h.marble);let f=e.reduce((m,p)=>m+p[1],0),d=0;for(let[m,p]of e){let v=i*p/f;if(m==="d"){let x=Qe;for(let g of[.62,.95,.95])bi(d,d+v,x-g,x,h.cab),Vi(d+v/2,x-g/2,!0,Math.min(.7,v*.4)),x-=g+.01}else{let x=v>2.2?2:1;for(let g=0;g<x;g++){let b=d+v*g/x,_=d+v*(g+1)/x;bi(b,_,.38,Qe-.63,h.cab),bi(b,_,Qe-.62,Qe,h.cab),Vi((b+_)/2,Qe-.31,!0,.45),Vi(x===2?g===0?_-.2:b+.2:_-.2,Qe-1.2,!1,.45)}}d+=v}for(let[m,p]of c){M(m,p,r,o,l-.05,l,h.ceramic),M(m,m+.035,r,o,l,a-.02,h.ceramic),M(p-.035,p,r,o,l,a-.02,h.ceramic),M(m+.035,p-.035,r,r+.035,l,a-.02,h.ceramic),M(m+.035,p-.035,o-.035,o,l,a-.02,h.ceramic),tt((m+p)/2,(r+o)/2,l,l+.012,.07,h.steelPlain,.07,14,{cast:!1});let v=(m+p)/2,x=r-.2;tt(v,x,a,a+.62,.045,h.brass,.04,12),jt([v,x,a+.6],[v,x+.42,a+.52],.035,h.brass),tt(v,x+.42,a+.42,a+.52,.03,h.brass,.035,10);for(let y of[-.34,.34])tt(v+y,x,a,a+.16,.05,h.brass,.045,12),M(v+y-.13,v+y+.13,x-.02,x+.02,a+.16,a+.2,h.brass);let g=a+.85,b=a+4.15,_=1.25;M(v-_-.06,v+_+.06,-n+.005,-n+.06,g-.06,b+.06,h.brass),M(v-_,v+_,-n+.06,-n+.075,g,b,h.mirror,{cast:!1})}}function Mr(i,t,e){M(i-.1,i+.1,t,t+.05,e-.25,e+.25,h.brass),M(i-.03,i+.03,t+.05,t+.3,e-.03,e+.03,h.brass),tt(i,t+.3,e-.42,e+.42,.13,h.shade,.13,16,{cast:!1})}function Es(i,t,e,n=3){for(let s=0;s<n;s++)st(i-.45,i+.45,t-.32,t+.32,e+s*.17,e+(s+1)*.17-.01,h.towel,.06)}function Mn(i,t,e,n,s=.36,r=7.5,o=0){if(i==="x"){if(M(e,n,t-.018,t+.018,s,r,h.clearGlass,{cast:!1}),M(e,n,t-.03,t+.03,r,r+.05,h.brass),M(e,n,t-.03,t+.03,s-.04,s,h.brass),o)for(let a of[-1,1])jt([o,t+a*.14,3],[o,t+a*.14,4.2],.03,h.brass);o&&(jt([o,t-.14,3.05],[o,t+.14,3.05],.02,h.brass),jt([o,t-.14,4.15],[o,t+.14,4.15],.02,h.brass))}else{if(M(t-.018,t+.018,e,n,s,r,h.clearGlass,{cast:!1}),M(t-.03,t+.03,e,n,r,r+.05,h.brass),M(t-.03,t+.03,e,n,s-.04,s,h.brass),o)for(let a of[-1,1])jt([t+a*.14,o,3],[t+a*.14,o,4.2],.03,h.brass);o&&(jt([t-.14,o,3.05],[t+.14,o,3.05],.02,h.brass),jt([t-.14,o,4.15],[t+.14,o,4.15],.02,h.brass))}}function Ss(i,t,e,n,s=6.3,r=.3,o=.25){let a=(l,c,u)=>i==="x"?[l,c,u]:[c,l,u];jt(a(e,t,s),a(n,t,s),.045,h.brass);for(let l=e+.25;l<n-.2;l+=r*(.75+Ms()*.6)){if(Ms()<.12)continue;let c=Ms()<o?3.4+Ms()*1:2.3+Ms()*.6,u=.62+Ms()*.12,f=h.cloth[Math.floor(Ms()*h.cloth.length)];i==="x"?(M(l-.045,l+.045,t-u,t+u,s-.3-c,s-.3,f),M(l-.012,l+.012,t-u,t+u,s-.3,s-.22,h.oak,{cast:!1})):(M(t-u,t+u,l-.045,l+.045,s-.3-c,s-.3,f),M(t-u,t+u,l-.012,l+.012,s-.3,s-.22,h.oak,{cast:!1}))}}function Wi(i,t,e,n,s,r,o,a){lt(i,t,e,n,s,r,h.oak,.012);let l=.12,c=.012;a==="N"&&M(i+l,t-l,e-c,e+.004,s+l,r-l,o,{cast:!1}),a==="S"&&M(i+l,t-l,n-.004,n+c,s+l,r-l,o,{cast:!1}),a==="W"&&M(i-c,i+.004,e+l,n-l,s+l,r-l,o,{cast:!1}),a==="E"&&M(t-.004,t+c,e+l,n-l,s+l,r-l,o,{cast:!1})}function ad(i){let t=ht(i),e=ht(i),n=[],s=(r,o,a=3.95,l=!1)=>n.push({p:[r,o,a],color:16764822,day:2,eve:22,dist:20,shadow:l});return ut(t,()=>{let r=ct(ht(),40.75,24.16,0,1);ut(r,()=>{br(9.4,[2.25,7.15],[["c",1.1],["d",.8],["c",1.1],["d",.8],["c",1.1]]),Mr(.45,-1.85+.005,5.9),Mr(4.7,-1.85+.005,5.9),Mr(8.95,-1.85+.005,5.9),ct(Kn(.9),4.7,-.95,0,1,Qe+.12),Es(8.9,-.9,Qe+.12,2),tt(.5,-1,Qe+.12,Qe+.55,.11,h.ceramic,.11,16),tt(.5,-1,Qe+.55,Qe+.7,.03,h.brass,.03,8),st(.85,1.25,-1.15,-.85,Qe+.12,Qe+.2,h.stone,.03)}),n.push({p:[45.45,24.6,6],color:16768176,day:1.6,eve:20,dist:18}),ct(_r(),38.85,22.31+1.19,0,1),M(37.6,37.64,24.9,25.5,2.2,2.26,h.brass),tt(37.75,25.2,2.02,2.42,.2,h.paper,.2,18).rotation.z=Math.PI/2;let o=Pe(45.4,28.75,.02,[[0,.06],[.98,.06],[1.14,.2],[1.27,1],[1.33,1.92],[1.31,1.97],[1.24,1.93],[1.14,.66],[.92,.46],[0,.44]],h.ceramic);o.scale.x=2.25,o.material.side=pn,tt(45.4,28.75,.46,.475,.05,h.steelPlain,.05,14,{cast:!1}),tt(48.75,28.2,0,.06,.2,h.brass,.2,20),tt(48.75,28.2,.06,3,.045,h.brass,.045,12),jt([48.75,28.2,2.98],[48.2,28.3,3.05],.04,h.brass),jt([48.2,28.3,3.05],[48.2,28.3,2.82],.035,h.brass),jt([48.75,28.2,2.5],[48.95,28.05,2.5],.025,h.brass),jt([48.98,28.02,2.2],[48.98,28.02,2.9],.03,h.brass),tt(41.6,28.9,1.35,1.45,.55,h.oak,.55,28);for(let f of[.5,2.6,4.7])jt([41.6+Math.cos(f)*.4,28.9+Math.sin(f)*.4,1.36],[41.6+Math.cos(f)*.5,28.9+Math.sin(f)*.5,0],.04,h.oak);Es(41.6,28.9,1.45,3),M(49.4,54.4,30.6,30.7,0,Ft-.43,h.tile,{cast:!1}),M(54.4,54.5,27.05,30.6,0,Ft-.43,h.tile,{cast:!1}),M(49.4,54.4,27.05,30.6,.02,.05,h.marble,{cast:!1}),lt(49.3,49.62,27,30.6,.02,.34,h.marble,.015),lt(49.62,54.4,27,27.32,.02,.34,h.marble,.015),Mn("y",49.46,27.16,30.58,.36,7.5),Mn("x",27.16,49.5,51.1,.36,7.5),Mn("x",27.16,51.14,53.6,.36,7.5,51.5),Mn("x",27.16,53.64,54.38,.36,7.5),jt([54.4,29,7.3],[53.6,29,7.3],.035,h.brass),tt(53.6,29,7.16,7.22,.42,h.brass,.42,28),tt(54.36,29,4.1,4.2,.17,h.brass,.17,20).rotation.z=Math.PI/2,jt([54.3,29,4.15],[54.3,29.35,4.15],.03,h.brass),M(51.5,52.9,30.3,30.6,3.6,3.68,h.marble,{cast:!1}),tt(51.9,30.45,3.68,4.26,.1,h.ceramic,.1,14),tt(52.4,30.45,3.68,4.1,.09,h.amber,.09,14),jt([54.44,26.75,4.2],[54.3,26.75,4.2],.025,h.brass);for(let f of[1.6,3.2,4.8,6.4])M(37.55,40.15,27.15,28.6,f,f+.08,h.cab),Es(38.2,27.85,f+.08,2+(f>3?1:0)),Es(39.4,27.85,f+.08,2);M(37.52,49.6,14.72,16.2,6.75,6.83,h.cab),M(37.52,49.6,20.4,21.88,6.75,6.83,h.cab),Ss("x",15.5,37.7,49.45,6.3,.3,.3),Ss("x",21.1,37.7,39.9,6.3,.3,.6),Ss("x",21.1,42.3,44.2,6.3,.3,0),Ss("x",21.1,46.6,49.45,6.3,.3,.6);for(let f of[40.1,44.4]){let d=ct(ht(),f,20.4,0,-1);ut(d,()=>{M(-2,0,-1.45,-.005,.3,3.3,h.oak),M(-2,0,-1.45,-.2,0,.3,h.kick);for(let[m,p]of[[.36,1.3],[1.34,2.28],[2.32,3.26]])M(-1.97,-.03,0,.04,m,p,h.oak),M(-1.3,-.7,.1,.135,(m+p)/2-.018,(m+p)/2+.018,h.brass);lt(-2.03,.03,-1.47,.06,3.3,3.37,h.oak,.015),st(-1.7,-.9,-1.1,-.4,3.37,3.75,h.basket,.05)})}for(let f=0;f<9;f++){let d=38+f*1.3;f%3===0?st(d-.5,d+.5,14.85,16,6.83,7.5,h.basket,.05):(st(d-.45,d+.45,14.95,15.9,6.83,7,h.cloth[f%7],.03),st(d-.45,d+.45,14.95,15.9,7,7.17,h.cloth[(f+3)%7],.03))}for(let f=0;f<9;f++){let d=38+f*1.3;f%2?st(d-.5,d+.5,20.6,21.75,6.83,7.45,h.basket,.05):(st(d-.45,d+.45,20.7,21.7,6.83,7,h.cloth[(f+1)%7],.03),st(d-.45,d+.45,20.7,21.7,7,7.17,h.cloth[(f+4)%7],.03))}st(39,48.4,17.2,19.4,0,.04,h.rug,.015,{cast:!1}),M(12.4,14.3,5.5,10,6.75,6.83,h.cab),Ss("y",13.35,5.6,9.9,6.3,.32,.3),M(14.8,16.7,5.5,10,6.75,6.83,h.cab),Ss("y",15.75,5.6,9.9,6.3,.32,.3),M(14.55,16.45,19.65,26.05,6.75,6.83,h.cab),Ss("y",15.5,19.8,25.95,6.3,.32,.3),M(12.36,12.4,0,5.04,0,Ft-.01,h.tile,{cast:!1}),M(12.4,15.3,0,.04,0,Ft-.01,h.tile,{cast:!1}),M(12.4,15.3,5,5.04,0,Ft-.01,h.tile,{cast:!1}),M(12.4,15.3,.04,5,.02,.05,h.marble,{cast:!1}),lt(15.14,15.46,.04,5,.02,.34,h.marble,.015),Mn("y",15.3,.06,1.3),Mn("y",15.3,1.34,3.7,.36,7.5,1.7),Mn("y",15.3,3.74,4.98),jt([12.4,2.5,7.3],[13.2,2.5,7.3],.035,h.brass),tt(13.2,2.5,7.16,7.22,.38,h.brass,.38,24),ct(_r(),16.55,1.19,0,1);let a=ct(ht(),18.1,1.85,0,1);ut(a,()=>{br(2.65,[1.32],[["c",1]]),Mr(-.2,-1.85+.005,5.9)}),M(8.05,8.09,14.26,19.19,1.9,7.2,h.tile,{cast:!1}),M(5.25,8.05,14.26,14.3,1.9,7.2,h.tile,{cast:!1}),M(5.25,8.05,19.15,19.19,1.9,7.2,h.tile,{cast:!1}),M(5.25,5.4,14.3,19.15,.02,1.9,h.ceramic),M(7.9,8.05,14.3,19.15,.02,1.9,h.ceramic),M(5.4,7.9,14.3,14.48,.02,1.9,h.ceramic),M(5.4,7.9,18.97,19.15,.02,1.9,h.ceramic),M(5.4,7.9,14.48,18.97,.02,.5,h.ceramic),tt(6.65,14.3,2.5,2.62,.16,h.brass,.16,18).rotation.x=Math.PI/2,jt([6.65,14.3,2.15],[6.65,14.62,2.1],.04,h.brass),jt([6.65,14.3,6.8],[6.65,14.8,6.7],.03,h.brass),tt(6.65,14.85,6.56,6.62,.2,h.brass,.2,18),ct(_r(),1.19,15.5,1,0);let l=ct(ht(),1.85,18.9,1,0);ut(l,()=>{br(2.3,[1.15],[["c",1]])}),M(8.51,8.55,14.26,19.19,0,Ft-.01,h.tile,{cast:!1}),M(8.55,11.3,14.26,14.3,0,Ft-.01,h.tile,{cast:!1}),M(8.55,11.3,19.15,19.19,0,Ft-.01,h.tile,{cast:!1}),M(8.55,11.3,14.3,19.15,.02,.05,h.marble,{cast:!1}),lt(11.14,11.46,14.3,19.15,.02,.34,h.marble,.015),Mn("y",11.3,14.32,15.6),Mn("y",11.3,15.64,18,.36,7.5,16),Mn("y",11.3,18.04,19.13),jt([8.55,16.7,7.3],[9.35,16.7,7.3],.035,h.brass),tt(9.35,16.7,7.16,7.22,.38,h.brass,.38,24);let c=ct(ht(),16.49-1.85,14.4,-1,0);ut(c,()=>{br(2.5,[1.25],[["c",1]])}),ct(_r(),16.49-1.19,18.1,-1,0);let u=ct(ht(),40.39-2.3,10.55,-1,0);ut(u,()=>{let f=(p,v)=>{lt(p+.03,v-.03,-2.25,0,.08,2.95,h.ceramic,.03);let x=tt((p+v)/2,0,0,.09,.78,h.steelPlain,.78,36);x.position.y=1.45,x.rotation.x=Math.PI/2;let g=tt((p+v)/2,0,0,.1,.6,h.ovenGlass,.6,36);g.position.y=1.45,g.rotation.x=Math.PI/2,g.position.z=.02,M(p+.2,v-.2,0,.02,2.55,2.82,h.dark,{cast:!1})};f(-2.3,0),f(-4.6,-2.3);let d=ht();d.position.set(-6.9,0,0),ut(d,()=>Nh(0,2.3,2.25,[["c",1]])),M(-6.95,.02,-2.3,.08,3,3.12,h.marble);let m=ht();m.position.set(-6.9,0,-1.15),ut(m,()=>Qf(0,6.9,4.7,7.9,1.1,4)),st(-6.4,-5.3,-1.6,-.6,3.12,3.75,h.basket,.06),Es(-3.4,-1.1,3.12,3)}),tt(36.6,1.4,.1,5.2,.95,h.steelPlain,.95,28),tt(36.6,1.4,5.2,5.5,.5,h.steelPlain,.9,28),jt([36.6,1.4,5.5],[36.6,1.4,8.9],.09,h.steelPlain),M(34,35,.2,1.6,2.4,5.2,h.ceramic)}),ut(e,()=>{st(43.6,52.9,1.7,13.1,0,.05,h.rug,.02,{cast:!1}),ct(xx(6.4,7),44.68,6.6,1,0),ct(ed(),41.7,2.4,1,0),ct(ed(),41.7,10.8,1,0),s(41.58,2.25,4.2,!0),s(41.58,10.65,4.2),ct(Ka(4.9),49.4,6.6,1,0),ct(si(5.8),52.7,1.7,0,1),Wi(40.805,40.905,4.3,8.9,5.55,8.05,h.coast2[1],"E"),st(2.1,10.2,22,30,0,.05,h.rugJute,.02,{cast:!1}),ct(vx(5.4,6.9),3.82,26,1,0),ct(nd(),.82,22.45,1,0),ct(nd(),.82,29.55,1,0),s(.72,22.35),s(.72,29.45),ct(Gi(),13.3,29.5,0,1),Wi(-.005,.095,24.3,27.7,5.25,7.75,h.coast2[0],"E"),st(1.65,9.7,5.2,12,0,.05,h.rugStripe,.02,{cast:!1}),ct(yx(5.2,6.9),5.35,10.05,0,-1),ct(id(),1.95,13,0,-1),ct(id(),8.75,13,0,-1),s(1.85,13.12,4.2),s(8.65,13.12,4.2),ct(Ka(4.6,1.4,h.navy),.9,8.85,1,0),ct(si(5.4),1.5,1.5,0,1),Wi(3.65,7.05,13.745,13.845,5.25,7.75,h.coast2[2],"N"),st(22.85,31.3,3.9,11.85,0,.05,h.rugBlue,.02,{cast:!1}),ct(_x(5,6.9),29.4,7.4,-1,0),ct(sd(),32.3,4.1,-1,0),ct(sd(),32.3,10.7,-1,0),s(32.42,4.2),s(32.42,10.8),Wi(33.09,33.195,5.7,9.1,5.25,7.75,h.coast2[3],"W"),ct(Gi(),22.1,4,0,1),st(18.6,36,25.2,28.6,0,.04,h.rug,.015,{cast:!1})}),{fixed:t,furn:e,lights:n}}var Mi=.6,$e=7.5,Ei=7.75,ws=8,hn=6.3,Se=8.6,qi=1.6,Sr=13.6,Qa=8.3,Qn=6.85,$a=1.4,Tx=.76,Si=45.8,In=15.85,Yi=21.6,cd=4.33,Ts=i=>$a+Tx*(49.25-i),ld=i=>Qn-(Qn-cd)*i/(Yi-In),Xi=i=>$e+(ws-$e)*(i<=Ei?i/Ei:(13.6-i)/(13.6-Ei)),go=i=>i<=qi?hn+(Se-hn)*(i+5.1)/(qi+5.1):i<=Sr?Se:Se-(Se-hn)*(i-Sr)/(20.3-Sr);function hd(i){let t={floor:ht(i),N:ht(i),S:ht(i),E:ht(i),W:ht(i),inner:ht(i),ceiling:ht(i),outside:ht(i),below:ht(i)},e=t.inner,n=f=>uo({h:$e,crown:!1,capInset:.004,...f}),s=(f,d,m,p,v=$e,x=h.wall)=>ut(t.ceiling,()=>{let g=p.filter(([,_])=>_>v+.001).reverse(),b=[[p[0][0],v],[p[p.length-1][0],v],...g];b.length>=3&&Pn(f==="x"?"y":"x",d-m/2,d+m/2,b,x)}),r=(f,d,m=2.8,p=6.8)=>({a:f,b:d,kind:"win",sill:m,head:p}),o=(f,d,m,p,v=80,x={})=>({a:f,b:d,kind:"door",hinge:m,swing:p,angle:v,head:7,...x});ut(t.floor,()=>{let f=(m,p,v,x)=>{M(m,p,v,x,-.03,0,h.floor,{cast:!1}),M(m,p,v,x,-1,-.03,h.slab)};f(-.6,14.1,-.6,13.3),f(1.4,14.1,13.3,22.6),f(4.9,14.1,-5.7,-.6),f(4.9,9.3,-8.9,-5.7),f(14.1,33.2,-5.7,6.3),f(14.1,18.5,6.3,13.5),f(18.5,26.2,9.6,14.3),f(16.6,18.5,13.5,14.3),f(26.2,30.15,14.15,14.3),f(16.6,30.15,14.3,20.9),f(32.6,33.2,6.3,19.8),f(30.15,32.6,14.15,14.65),M(5.4,13.6,-5.1,-.5,0,.02,h.marbleLight,{cast:!1}),M(5.4,8.8,-8.3,-5.1,0,.02,h.marbleLight,{cast:!1}),M(21,25.7,10.1,13.8,0,.02,h.marbleLight,{cast:!1});let d=(m,p,v,x)=>{M(m,p,v,x,-.14,0,h.deckGrey,{cast:!1}),M(m,p,v,x,-1,-.14,h.trim)};d(33.2,49.9,-5.7,19.8),d(36.2,46.3,-8.1,-5.7),d(35.4,46.3,19.8,22.2)}),n({dir:"y",c:-.3,a:-.6,b:12.8,t:Mi,ext:"W",grp:t.W,open:[r(2.6,10.4,3.3,6.9)]}),n({dir:"x",c:13.05,a:-.6,b:1.4,t:.5,ext:"S",grp:t.W}),s("x",13.05,.5,[[0,$e],[1.4,Xi(1.4)]]),n({dir:"y",c:1.65,a:12.8,b:22,t:.5,ext:"W",grp:t.W}),s("y",1.65,.5,[[12.8,Xi(1.9)],[22,Xi(1.9)]]),n({dir:"x",c:22.3,a:1.4,b:14.1,t:Mi,ext:"S",grp:t.S,open:[r(6.35,9.15,3.3,7.3)]}),s("x",22.3,Mi,[[1.4,Xi(1.4)],[Ei,ws],[13.6,$e]]),n({dir:"x",c:-.25,a:0,b:13.6,t:.5,grp:e,open:[o(7.7,10.1,"b","N",12)]}),s("x",-.25,.5,[[0,$e],[Ei,ws],[13.6,$e]]),n({dir:"y",c:13.85,a:-5.1,b:22,t:.5,grp:e,open:[o(2.3,5,"a","E",6)]}),s("y",13.85,.5,[[-5.1+($e-hn)*(qi+5.1)/(Se-hn),$e],[qi,Se],[13.5,Se]]),n({dir:"y",c:5.15,a:-8.3,b:-.5,t:.5,ext:"W",grp:t.W}),n({dir:"x",c:-8.6,a:4.9,b:9.3,t:Mi,ext:"N",grp:t.N,open:[r(5.9,8.4,3.6,6.6)]}),n({dir:"y",c:9.05,a:-8.3,b:-5.7,t:.5,ext:"E",grp:t.E}),n({dir:"x",c:-5.4,a:8.8,b:14.1,t:Mi,ext:"N",grp:t.N}),n({dir:"x",c:-5.4,a:14.1,b:33.2,t:Mi,ext:"N",grp:t.N,h:hn,open:[r(21.9,24.95,2.6,5.85)]}),n({dir:"y",c:27.85,a:-5.1,b:1.6,t:.5,grp:e,h:hn}),s("y",27.85,.5,[[-5.1,hn],[qi,Se]],hn),n({dir:"x",c:1.35,a:28.1,b:32.6,t:.5,grp:e,h:8.4,open:[o(29,31.5,"b","S",0)]}),s("x",1.35,.5,[[28.1,Se],[32.6,Se]],8.4),n({dir:"y",c:32.9,a:-5.1,b:19.2,t:Mi,grp:e,h:Se,open:[{a:2.1,b:5.1,kind:"door",style:"glass",hinge:"a",swing:"W",angle:0,head:7.9},r(7.9,11.3,2.8,6.8)]}),ut(e,()=>{let f=(d,m,p,v)=>M(33.2,33.235,d,m,p,v,h.shingle,{cast:!1});f(-5.1,1.9,0,Se),f(1.9,5.3,8.25,Se),f(5.3,7.7,0,Se),f(7.7,11.5,0,2.5),f(7.7,11.5,7.15,Se),f(11.5,19.2,0,Se)}),n({dir:"x",c:13.25,a:14.1,b:17.1,t:.5,grp:e,h:Se}),n({dir:"y",c:16.85,a:13.5,b:20.3,t:.5,grp:e,h:hn}),s("y",16.85,.5,[[13.5,Se],[Sr,Se],[20.3,hn]],hn),n({dir:"x",c:20.6,a:16.6,b:30.15,t:Mi,ext:"S",grp:t.S,h:hn,open:[r(19.4,27.4,2.4,5.85)]}),n({dir:"y",c:29.925,a:14.15,b:20.3,t:.45,grp:e,h:hn}),s("y",29.925,.45,[[14.15,go(14.15)],[20.3,hn]],hn),n({dir:"x",c:14.4,a:30.15,b:32.6,t:.5,grp:e,h:8.4}),n({dir:"x",c:9.85,a:20.5,b:26.2,t:.5,grp:e,h:Se}),n({dir:"x",c:14.05,a:20.5,b:26.2,t:.5,grp:e,h:Se,open:[{a:22,b:24.8,kind:"door",style:"steel",hinge:"a",swing:"S",angle:0,head:7}]});for(let f of[20.75,25.95])n({dir:"y",c:f,a:10.1,b:13.8,t:.5,grp:e,h:Se});ut(e,()=>{M(21.1,25.6,10.12,10.18,2.6,2.75,h.steel),M(24.95,25.2,14.3,14.33,3.3,3.95,h.steel,{cast:!1})});let a=f=>n({plain:!0,cap:!1,t:Mi,mat:h.shingle,...f});for(let f of[1,-1]){let d=v=>f>0?v:14.1-v,m=f>0?t.S:t.N,p=(v,x)=>({a:Math.min(d(v),d(x)),b:Math.max(d(v),d(x))});a({dir:"x",c:d(19.5),a:f>0?32.6:33.2,b:f>0?35.4:36.2,grp:m,h:5.3}),a({dir:"y",c:f>0?35.7:36.5,...p(19.2,Yi),grp:m,h:4.9,t:.6}),a({dir:"x",c:d(Yi+.3),a:f>0?35.4:36.2,b:46.3,grp:m,h:cd,open:[r(39.9,42.9,1.55,2.87)]}),a({dir:"y",c:Si+.25,...p(19.2,Yi),grp:m,h:Ts(Si+.25)-.1,t:.5}),ut(m,()=>{let[v,x]=[Math.min(d(19.2),d(19.8)),Math.max(d(19.2),d(19.8))];Pn("y",v,x,[[Si+.5,0],[49.9,0],[49.9,Ts(49.9)-.05],[Si+.5,Ts(Si+.5)-.05]],h.shingle)}),ut(t.ceiling,()=>{let[v,x]=[Math.min(d(17.9),d(19.85)),Math.max(d(17.9),d(19.85))];Pn("y",v,x,[[40.5,Ts(40.5)-.3],[50.15,Ts(50.15)-.3],[50.15,Ts(50.15)+.32],[40.5,Ts(40.5)+.32]],h.trim);let g=[[d(In),Qn],[d(Yi+.6),ld(Yi+.6-In)],[d(Yi+.6),ld(Yi+.6-In)+.4],[d(In),Qn+.4]];Pn("x",33.2,Si-.12,f>0?g:g.slice().reverse(),h.porch),Pn("x",Si-.12,Si+.02,(f>0?g:g.slice().reverse()).map(([A,C],D)=>[A,C+0]),h.trim);let[b,_]=[Math.min(d(In-.45),d(In)),Math.max(d(In-.45),d(In))];M(33.2,47,b,_,Qn,Qa+.2,h.trim);let[y,P]=[Math.min(d(In),d(19.5)),Math.max(d(In),d(19.5))];M(Si+.02,47,y,P,7.55,7.95,h.porch)})}ut(t.E,()=>{M(49.25,49.9,-5.1,19.2,0,$a,h.shingle),lt(49.15,50,-5.15,19.25,$a,$a+.15,h.trim,.02)});let l=.64,c=.81,u=-11*l;return ut(e,()=>{for(let p=1;p<=10;p++){let v=18.5+(p-1)*c,x=-p*l;M(v,v+c,6.3,9.6,x-1,x-.07,h.trim),M(v-.06,v+c,6.3,9.6,x-.07,x,h.oak)}M(26.6,29.1,6.3,9.6,u-.6,u-.07,h.trim),M(26.6,29.1,6.3,9.6,u-.07,u,h.oak);for(let p=1;p<=4;p++){let v=9.6+(p-1)*.9,x=u-p*l;M(26.2,29.1,v,v+.9,x-.8,x-.07,h.trim),M(26.2,29.1,v-.06,v+.9,x-.07,x,h.oak)}let f=3,d=(p,v)=>{M(p-.19,p+.19,v-.19,v+.19,0,3.55,h.trim),lt(p-.24,p+.24,v-.24,v+.24,3.55,3.67,h.trim,.02)},m=(p,v,x,g,b)=>{let _=Math.abs(g-v)<1e-6,y=_?x-p:g-v;_i([p,v,f+.07],[x,g,f+.07],.24,.14,h.oak,e),_?M(p,x,v-.07,v+.07,0,.12,h.trim):M(p-.07,p+.07,v,g,0,.12,h.trim);let P=Math.round(y/.36);for(let A=1;A<P;A++){let C=y*A/P,D=_?p+C:p,T=_?v:v+C;b.some(([S,L])=>Math.hypot(S-D,L-T)<.3)||M(D-.05,D+.05,T-.05,T+.05,.12,f,h.trim)}for(let[A,C]of b)d(A,C)};m(18.3,6.225,32.6,6.225,[[18.3,6.225],[23.1,6.225],[27.9,6.225],[32.38,6.225]]),m(18.3,9.675,20.5,9.675,[[18.3,9.675]]),m(26.2,14.225,29.7,14.225,[[26.42,14.225],[29.48,14.225]])}),ut(t.below,()=>{M(18.3,32.8,5.9,14.4,-10.25-.2,-10.25,h.floor),M(18.3,32.8,5.9,6.1,-10.25,-1,h.wall),M(32.6,32.8,6.1,14.2,-10.25,-1,h.wall),M(26.2,32.8,14.2,14.4,-10.25,-1,h.wall),M(26,26.2,9.8,14.2,-10.25,-1,h.wall),M(18.5,26.2,9.6,9.8,-10.25,-1,h.wall),M(18.3,18.5,6.1,9.8,-10.25,-1,h.wall)}),ut(t.ceiling,()=>{Pn("y",-.25,22.3,[[-.3,Xi(-.3)],[Ei,ws],[Ei,ws+.4],[-.3,Xi(-.3)+.4]],h.ceiling),Pn("y",-.25,22.3,[[Ei,ws],[13.9,Xi(13.9)],[13.9,Xi(13.9)+.4],[Ei,ws+.4]],h.ceiling),M(5,9.15,-8.75,-5.5,$e,$e+.4,h.ceiling),M(5,13.95,-5.5,-.4,$e,$e+.4,h.ceiling),Pn("x",13.85,32.9,[[-5.4,go(-5.4)],[qi,Se],[qi,Se+.4],[-5.4,go(-5.4)+.4]],h.ceiling),M(13.85,32.9,qi,14.4,Se,Se+.4,h.ceiling),Pn("x",16.85,29.925,[[Sr,Se],[20.6,go(20.6)],[20.6,go(20.6)+.4],[Sr,Se+.4]],h.ceiling),M(33.2,47,14.1-In,In,Qa,Qa+.4,h.porch);let p=14.4,v=Qn-.35;M(46.55,47,-7.4,21.5,7.55,Qa+.2,h.trim),Pn("y",14.1-p,p,[[47,7.55],[50.05,Qn],[50.05,Qn+.4],[47,7.95]],h.porchEW),M(49.95,50.1,14.1-p,p,Qn-.25,Qn+.45,h.trim);for(let[x,g]of[[p,21.5],[-7.4,14.1-p]])Pn("y",x,g,[[47,7.55],[50.05,v],[50.05,v+.4],[47,7.95]],h.porchEW),M(49.95,50.1,x,g,v-.25,v+.45,h.trim);for(let x of[p,14.1-p])Pn("y",x-.06,x+.06,[[47,7.55],[50.1,v-.25],[50.1,Qn+.45],[47,7.95]],h.trim)}),t}var xo=ye(311),wx=(i,t,e,n,s,r,o=.7)=>{for(let a of[-1,1])for(let l of[-1,1])tt(a*(i/2-e),l*(t/2-e),0,n,s*o,r,s,10)};function tl(i=h.boucle,t=h.chambray){let e=ht();return ut(e,()=>{st(-1.4,1.4,-1.35,1.25,.06,1.2,i,.14),st(-1.38,1.38,-1.47,-.8,.05,2.75,i,.24),st(-1.45,-.9,-1.37,1.29,.05,2,i,.2),st(.9,1.45,-1.37,1.29,.05,2,i,.2),st(-.88,.88,-.78,1.3,1.18,1.62,i,.17);let n=st(-.6,.6,-.17,.17,0,1,t,.16);n.position.set(.05,1.62,-.62),n.rotation.x=-.28}),e}function ud(i=1,t=1.3,e=h.wicker){let n=ht();return ut(n,()=>{tt(0,0,.04,t-.1,i,e,i*.94,32),tt(0,0,t-.1,t,i*.9,e,i,32),tt(0,0,0,.04,i*.85,e,i*.85,24)}),n}function Ax(){let i=ht();return ut(i,()=>{st(-.55,.55,-.38,.38,0,.045,h.steelPlain,.015),M(-.47,.47,-.2,.28,.045,.05,h.dark,{cast:!1});let t=ht();t.position.set(0,.045,-.38),t.rotation.x=-.32,ut(t,()=>{st(-.55,.55,-.02,.02,0,.74,h.steelPlain,.012),M(-.5,.5,.02,.026,.04,.7,h.dark,{cast:!1})})}),i}function Rx(i=6.6,t=1.6,e=2.5){let n=ht();return ut(n,()=>{wx(i,t,.12,e-.5,.085,h.oak),lt(-i/2+.05,i/2-.05,-t/2+.05,t/2-.05,e-.52,e-.08,h.oak,.02),lt(-i/2,i/2,-t/2,t/2+.03,e-.08,e,h.oak,.02);for(let s of[-1,1])M(s*.12,s*(i/2-.3),t/2-.05,t/2-.02,e-.46,e-.13,h.oak),_e(s*(i/4-.05),t/2+.02,e-.3,.045,h.brass)}),n}function Cx(i=6.8,t=2.7,e=2.5){let n=ht();return ut(n,()=>{for(let s of[-1,1]){let r=s*(i/2-.1),o=s*(i/2-1.75);lt(Math.min(r,o),Math.max(r,o),-t/2+.12,t/2-.12,.34,e-.1,h.paint,.02),M(Math.min(r,o)+.1,Math.max(r,o)-.1,-t/2+.3,t/2-.3,0,.34,h.kick);for(let[a,l]of[[.42,1.06],[1.1,1.74],[1.78,2.34]])for(let c of[-1,1])M(Math.min(r,o)+.06,Math.max(r,o)-.06,c*(t/2-.12),c*(t/2-.085),a,l,h.paint),M((r+o)/2-.3,(r+o)/2+.3,c*(t/2-.07),c*(t/2-.04),(a+l)/2-.016,(a+l)/2+.016,h.brass)}M(-i/2+1.75,i/2-1.75,t/2-.26,t/2-.2,1.5,e-.1,h.paint),lt(-i/2,i/2,-t/2,t/2,e-.1,e+.02,h.oak,.02)}),n}function Px(i=h.linen){let t=ht();return ut(t,()=>{tt(0,.05,1.05,1.5,.98,i,1,32),zi(0,0,1.05,2.75,1.12,.3,Math.PI*1.05,i),tt(0,.1,1.48,1.68,.86,i,.9,32);for(let e of[.6,2.54,3.74,5.68])tt(Math.cos(e)*.78,Math.sin(e)*.78,0,1.06,.045,h.oak,.07,10)}),t}function Ix(i=4.6,t=6.4,e=1.15){let n=ht();return ut(n,()=>{M(-i/2,-i/2+.1,-e,0,0,t,h.paint),M(i/2-.1,i/2,-e,0,0,t,h.paint),M(-.05,.05,-e,-.02,.3,t-.1,h.paint),M(-i/2+.1,i/2-.1,-e,-e+.05,.3,t-.1,h.paint),M(-i/2+.1,i/2-.1,-e+.05,-.05,0,.3,h.paint),lt(-i/2-.05,i/2+.05,-e-.02,.05,t,t+.12,h.paint,.02),[.3,1.5,2.7,3.9,5.1].forEach((r,o)=>{if(o)for(let[a,l]of[[-i/2+.1,-.05],[.05,i/2-.1]])M(a,l,-e+.05,-.03,r-.08,r,h.oak);for(let[a,l,c]of[[-i/2+.16,-.1,0],[.1,i/2-.16,1]]){let u=(o*2+c)%5;if(u===3){st(a+.1,l-.1,-e+.15,-.12,r,r+.72,h.basket,.05);continue}if(u===1){let d=(a+l)/2;Pe(d,-e/2,r,[[0,0],[.2,0],[.3,.3],[.22,.62],[.12,.78],[.14,.86],[0,.86]],c?h.aqua:h.ceramic);for(let m=0;m<4;m++)st(a+.05,a+.75,-e+.2,-.2,r+m*.1,r+(m+1)*.1-.008,h.bookCovers[(o+m*3)%10],.008);continue}let f=a;for(;f<l-.14;){let d=.1+xo()*.1,m=.72+xo()*.28,p=.6+xo()*.2;if(f+d>l)break;st(f,f+d-.008,-.14-p,-.14,r,r+m,h.bookCovers[Math.floor(xo()*10)],.008),f+=d,xo()<.09&&(f+=.3)}}})}),n}function Dx(i=1.05,t=1.95){let e=ht();return ut(e,()=>{tt(0,0,t-.1,t,i,h.oak,i,40),tt(0,0,t-.22,t-.1,i*.9,h.oak,i*.86,40),Pe(0,0,0,[[0,0],[.62,0],[.62,.08],[.2,.2],[.13,.6],[.2,1],[.12,1.4],[.3,t-.22],[0,t-.22]],h.oak)}),e}function Lx(i=9.2,t=3.4){let e=ht();return ut(e,()=>{let n=-t/2;lt(-i/2,i/2,n,t/2,.3,1.05,h.wicker,.03),lt(-i/2,i/2,n,n+.45,1.05,2.6,h.wicker,.03);for(let o of[-1,1])lt(o*(i/2),o*(i/2-.45),n+.45,t/2,1.05,2.05,h.wicker,.03);for(let o of[-1,1])for(let a of[n+.25,t/2-.25])M(o*(i/2-.3),o*(i/2-.12),a-.09,a+.09,0,.3,h.teak);let s=(i-.9)/3;for(let o=0;o<3;o++){let a=-i/2+.45+o*s;st(a+.02,a+s-.02,n+.45,t/2+.05,1.05,1.62,h.boucle,.16),st(a+.05,a+s-.05,n+.45,n+1.15,1.55,2.95,h.boucle,.24)}let r=(o,a,l,c=1.3)=>{let u=st(-c/2,c/2,-.19,.19,0,c*.92,l,.18);u.position.set(o,1.6,n+1.4),u.rotation.set(-.36,a,.04)};r(-i/2+1.25,.3,h.chambray),r(-i/2+2.3,.1,h.ticking,1.1),r(i/2-1.3,-.3,h.chambray),r(i/2-2.35,-.1,h.boucle,1.1)}),e}function Ux(i=2.6,t=3.7,e=1.45){let n=ht();return ut(n,()=>{lt(-i/2,i/2,-t/2,t/2,.3,e-.06,h.wicker,.03),lt(-i/2-.04,i/2+.04,-t/2-.04,t/2+.04,e-.06,e,h.teak,.015);for(let s of[-1,1])for(let r of[-1,1])M(s*(i/2-.25),s*(i/2-.08),r*(t/2-.25),r*(t/2-.08),0,.3,h.teak)}),n}function Nx(i=6.2,t=3.7,e=2.5){let n=ht();return ut(n,()=>{let r=t/7;for(let o=0;o<7;o++)lt(-i/2,i/2,-t/2+o*r+.012,-t/2+(o+1)*r-.012,e-.13,e,h.teak,.012);M(-i/2+.3,i/2-.3,-t/2+.3,t/2-.3,e-.42,e-.13,h.teak);for(let o of[-1,1])for(let a of[-1,1])lt(o*(i/2-.5),o*(i/2-.22),a*(t/2-.5),a*(t/2-.22),0,e-.42,h.teak,.02)}),n}function el(){let i=ht();return ut(i,()=>{st(-.85,.85,-.8,.85,1.4,1.62,h.boucle,.1),lt(-.9,.9,-.85,.9,1.28,1.4,h.paint,.02),zi(0,.05,1.4,2.75,.98,.07,Math.PI*1,h.paint);for(let[t,e]of[[-.78,-.72],[.78,-.72],[-.78,.76],[.78,.76]])tt(t,e,0,1.3,.045,h.paint,.06,10)}),i}function Ox(i=1){let t=ht();return ut(t,()=>{Pe(0,0,0,[[0,0],[.6,0],[.85,1.1],[.9,1.5],[.78,1.5],[0,1.45]],h.pot),ct(Kn(1.9,h.pot),0,0,0,1,.55);for(let e=0;e<9;e++){let n=e*.7;yr(Math.cos(n)*.8,Math.sin(n)*.8,1.6,.2,.45,.03,-n+Math.PI/2,.3,e%2?h.leaf:h.leafDark)}}),t.scale.setScalar(i),t}function fd(i){let t=ht(i),e=ht(i),n=[],s=(r,o,a=4.1,l=!1)=>n.push({p:[r,o,a],color:16764822,day:2,eve:22,dist:20,shadow:l});return ut(t,()=>{ct(_r(),7.1,-8.3+1.19,0,1),M(5.44,5.48,-6.9,-6.3,2.2,2.26,h.brass),tt(5.6,-6.6,2.02,2.42,.2,h.paper,.2,18).rotation.z=Math.PI/2;let r=ct(ht(),5.4+1.85,-.8,1,0);ut(r,()=>{br(2.2,[1.1],[["c",1]]),Mr(-.25,-1.85+.005,5.6),Es(1.7,-.9,3.04,2)}),M(10.4,13.6,-5.1,-5.06,0,$e-.01,h.tile,{cast:!1}),M(13.56,13.6,-5.06,-.54,0,$e-.01,h.tile,{cast:!1}),M(10.4,13.6,-.54,-.5,0,$e-.01,h.tile,{cast:!1}),M(10.5,13.56,-5.06,-.54,.02,.05,h.marble,{cast:!1}),lt(10.3,10.62,-5.06,-.54,.02,.34,h.marble,.015),Mn("y",10.46,-5.04,-3.9,.36,7),Mn("y",10.46,-3.86,-1.5,.36,7,-2),Mn("y",10.46,-1.46,-.56,.36,7),jt([13.56,-2.8,6.8],[12.8,-2.8,6.8],.035,h.brass),tt(12.8,-2.8,6.66,6.72,.38,h.brass,.38,24),M(14.1,27.6,-5.1,-3.05,0,1.5,h.wall),lt(14.1,27.6,-5.1,-3,1.5,1.58,h.trim,.02)}),ut(e,()=>{st(1.3,10.4,1.9,11.1,0,.04,h.chambray,.015,{cast:!1}),st(1.65,10.05,2.25,10.75,.04,.055,h.rugSisal,.01,{cast:!1}),ct(Cx(6.4,2.7),5.6,6.5,1,0),ct(Px(),2.75,6.5,1,0),ct(Ax(),5.5,6.4,-1,0,2.52);let r=ct(ht(),5.75,4.05,0,1);ut(r,()=>vr(2.52)),s(5.75,4.05,4.3,!0),ct(Kn(1,h.ceramic),5.7,8.85,0,1,2.52),st(5,5.8,7.6,8.15,2.52,2.6,h.bookCovers[2],.01),ct(Ix(5.2,6.4),3.6,1.15,0,1),ct(si(4.8),1,11.5,0,1),Wi(13.495,13.605,6.6,11.2,3.6,6.5,h.coast3[0],"W"),st(3.3,12.2,14.9,20.1,0,.045,h.rugJute,.015,{cast:!1}),ct(tl(),4.25,18.95,.707,-.707),ct(tl(),11.25,18.95,-.707,-.707),ct(ud(1.35,1.25),7.75,17.9,0,1),ct(Kn(.95),7.75,17.9,0,1,1.25),Wi(1.895,2,14.9,18.9,3.7,6.5,h.coast3[1],"E"),ct(Rx(5,1.5),7.75,21.15,0,-1);let o=ct(ht(),9.7,21.2,0,1);ut(o,()=>vr(2.5)),s(9.7,21.2,4.3),ct(si(4),5.8,21.25,0,1,2.5).scale.setScalar(.36),st(6.7,7.6,20.8,21.4,2.5,2.58,h.bookCovers[1],.01),st(6.75,7.55,20.85,21.35,2.58,2.65,h.bookCovers[6],.01),st(6.8,7.5,20.9,21.35,2.65,2.71,h.bookCovers[8],.01),tt(8.5,21.15,2.5,2.56,.3,h.ceramic,.24,24),st(15.6,26.6,-2.95,3.3,0,.05,h.rug,.02,{cast:!1}),ct(tl(h.boucle,h.skyBlue),18.2,-1.45,0,1),ct(tl(h.boucle,h.skyBlue),24,-1.45,0,1),ct(Dx(),21.1,-1.6,0,1);let a=ct(ht(),21.1,-1.85,0,1);ut(a,()=>vr(1.95)),s(21.1,-1.85,3.8,!0),st(20.6,21.5,-1.25,-.7,1.95,2.02,h.bookCovers[4],.01),Wi(27.495,27.605,-2.5,.9,3.2,5.6,h.coast3[2],"W");for(let[l,c,u]of[[15.6,h.ticking,.1],[16.9,h.skyBlue,-.08]]){let f=st(-.6,.6,-.17,.17,0,1,c,.16);f.position.set(l,2.1,-4.78),f.rotation.set(-.22,u,0)}ct(si(4),26.5,-4.1,0,1,1.58).scale.setScalar(.4),ct(Ka(5.8,1.5,h.linen),23.4,19.3,0,-1),st(24.4,25.6,18.5,19.9,1.6,1.68,h.skyBlue,.03),st(24.4,25.6,18.46,18.54,.75,1.66,h.skyBlue,.03),ct(Gi(),18.3,18.9,0,1),ct(Gi(),28.5,18.9,0,1),st(36.4,46.8,-3.6,4.3,0,.04,h.rugSisal,.015,{cast:!1}),ct(Nx(6.2,3.7),41.8,.35,0,1),ct(Kn(1.25,h.ceramic),41.8,.35,0,1,2.5);for(let l of[40.3,43.3])ct(el(),l,-2.15,0,1),ct(el(),l,2.85,0,-1);ct(el(),37.85,.35,1,0),ct(el(),45.75,.35,-1,0),ct(Gi(),41.2,-6.3,0,1).scale.setScalar(1.1),st(36.6,46.2,10.6,18,0,.04,h.rugJute,.015,{cast:!1}),ct(Lx(9.2,3.4),41.3,17.1,0,-1),ct(Ux(2.6,3.7),41.3,13.2,1,0),ct(Kn(1,h.ceramic),41.3,13.2,0,1,1.45),ct(ud(.82,1.35),45.2,14.6,0,1),ct(Ox(1),47.6,17.6,0,1)}),{fixed:t,furn:e,lights:n}}var dd={main:i=>({grp:Xf(i),...$f(i)}),second:i=>({grp:td(i),...ad(i)}),third:i=>({grp:hd(i),...fd(i)})};var il={};for(let i of Je.order){let t=Je.levels[i];il[i]={name:t.name,busy:t.busy,CX:t.center[0],CY:t.center[1],over:t.over,cube:t.cube,rooms:t.rooms,foot:t.foot,shots:t.shots.map(e=>({...e,src:"img/"+e.img})),build:dd[i]}}var nl=Je.order[0],Ue=i=>document.querySelector(i),nn=Ue("#stage"),Fx=matchMedia("(prefers-reduced-motion: reduce)").matches;function Bx(){document.title=Je.page_title,Ue("#stage").setAttribute("aria-label","Interactive 3D model of "+Je.address+". Choose a room to see its rendering."),Ue(".plate h1").textContent=Je.address,Ue("#subtitle").textContent=Je.subtitle,Ue(".note").textContent=Je.note;let i=Ue(".levels");i.textContent="";for(let e of Je.order){let n=document.createElement("button");n.type="button",n.dataset.level=e,n.textContent=il[e].name,n.setAttribute("aria-pressed",String(e===nl)),i.appendChild(n)}i.hidden=Je.order.length<2;let t=Ue(".brand");if(Je.logo){let e=t.querySelector("img");e.src=Je.logo.src,e.alt=Je.logo.alt,e.width=Je.logo.w,e.height=Je.logo.h}else t.hidden=!0}function kx(){Bx();let i=new ra({antialias:!0,powerPreference:"high-performance"});i.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),i.shadowMap.enabled=!0,i.shadowMap.type=eh,i.shadowMap.autoUpdate=!1,i.toneMapping=$r,i.outputColorSpace=Ne,nn.appendChild(i.domElement);let t=new rr,e=new ir(i),n=e.fromScene(new Da,.04).texture;t.environment=n;let s=new an(30,1,.25,1200),r=new URLSearchParams(location.search),o=r.get("aa")==="smaa",a=new Ge(4,4,{type:ln,samples:o?0:4}),l=new Na(i,a);l.addPass(new Oa(t,s));let c=new so(t,s,4,4);c.updateGtaoMaterial({radius:1.4,distanceExponent:1.5,thickness:1.2,scale:1.15,samples:24,distanceFallOff:1,screenSpaceRadius:!1}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:14,rings:3,samples:16}),c.blendIntensity=.8;let u=c.overrideVisibility.bind(c);c.overrideVisibility=()=>{u(),t.traverse(N=>{N.isMesh&&N.material&&N.material.transparent&&(N.visible=!1)})},l.addPass(c),r.get("ao")==="0"&&(c.enabled=!1),l.addPass(new ka),o&&l.addPass(new Ha(4,4));let f=new Ia(s,i.domElement);f.enableDamping=!0,f.dampingFactor=.08,Vf(),h.ceiling.emissive=new te(16316145),h.ceiling.emissiveIntensity=.3;let d=null,m={},p=(N,O,J=0)=>new I(N-d.CX,J,O-d.CY);function v(N){let O=il[N],J=new ei;J.position.set(-O.CX,0,-O.CY),t.add(J);let{grp:xt,fixed:kt,furn:Zt,lights:Ae}=O.build(J);for(let Ie of[xt.floor,xt.N,xt.S,xt.E,xt.W,xt.inner,xt.ceiling,xt.outside,kt,Zt])Uh(Ie);xt.below&&(Uh(xt.below),xt.below.visible=!1);let Oe=document.createElement("canvas");Oe.width=Oe.height=512;let un=Oe.getContext("2d"),Zi=512/110,Vn=Ie=>(Ie-O.CX+55)*Zi,ji=Ie=>(Ie-O.CY+55)*Zi;un.shadowColor="rgba(40,36,30,0.55)",un.shadowBlur=26,un.shadowOffsetX=1005,un.shadowOffsetY=-4,un.fillStyle="#000";for(let[Ie,sn,As,yo]of O.foot)un.fillRect(Vn(Ie)-1e3,ji(sn),Vn(As)-Vn(Ie),ji(yo)-ji(sn));let Ji=new Qt(new er(110,110),new xi({map:new On(Oe),transparent:!0,depthWrite:!1,toneMapped:!1}));Ji.rotation.x=-Math.PI/2,Ji.position.y=-1.01,t.add(Ji);let vo=Ae.map(Ie=>{let sn=new hr(Ie.color,Ie.day,Ie.dist,1.6);return sn.position.set(Ie.p[0]-O.CX,Ie.p[2],Ie.p[1]-O.CY),Ie.shadow&&(sn.castShadow=!0,sn.shadow.mapSize.set(512,512),sn.shadow.camera.near=.3,sn.shadow.camera.far=Ie.dist,sn.shadow.bias=-.004,sn.shadow.radius=3),sn.userData=Ie,t.add(sn),sn});return Object.assign({key:N,root:J,grp:xt,fixed:kt,furn:Zt,lightSpecs:Ae,sides:[xt.N,xt.S,xt.E,xt.W],table:Ji,lamps:vo},O)}d=m[nl]=v(nl);let x=Rh(!1),g=Rh(!0),b=new Qt(new Bn(520,32,24),new xi({map:x,side:je,toneMapped:!1,fog:!1}));t.add(b);let _=new ya(15397627,13482393,.6);t.add(_);let y=new Qr(16773339,4.2);y.position.set(-46,62,58),y.castShadow=!0,y.shadow.mapSize.set(4096,4096);let P=y.shadow.camera;P.left=-44,P.right=44,P.top=36,P.bottom=-36,P.near=10,P.far=220,y.shadow.bias=-5e-4,y.shadow.normalBias=.05,y.shadow.radius=2.4,t.add(y),t.add(y.target);let A=new Qr(14674431,.4);A.position.set(40,50,-40),t.add(A);let C=new Wr(256,{type:ln,generateMipmaps:!0,minFilter:fi}),D=new Gr(.2,900,C);t.add(D);let T=null;function S(N){let O=[...d.sides,d.grp.ceiling,b,d.table],J=O.map(kt=>kt.visible),xt=t.background;d.sides.forEach(kt=>{kt.visible=!0}),d.grp.ceiling.visible=!0,b.visible=!0,d.table.visible=!1,t.background=null,N(),O.forEach((kt,Zt)=>{kt.visible=J[Zt]}),t.background=xt}function L(){S(()=>D.update(i,t));let N=e.fromCubemap(C.texture);t.environment=N.texture,T&&T.dispose(),T=N}let H=!1,z={day:new te(15329250),eve:new te(2303532)},G={day:{sun:4.6,fill:.3,boot:.4,bootHemi:.55,env:.9,hemi:.5,expo:1,lamp:.2},eve:{sun:0,fill:.14,boot:.1,bootHemi:.18,env:.8,hemi:.06,expo:1,lamp:.42}};function et(){let N=H,O=N?G.eve:G.day;y.intensity=O.sun,y.castShadow=!N,A.intensity=O.fill,A.color.set(N?9414360:14674431),_.color.set(N?8360900:15397627),_.groundColor.set(N?3814704:14472906),i.toneMappingExposure=O.expo;for(let J of d.lamps)J.intensity=(N?J.userData.eve:J.userData.day)*O.lamp;h.shade.emissiveIntensity=N?1.5:.12,h.bulb.emissiveIntensity=N?3.2:.5,h.can.emissiveIntensity=N?2.6:.4,h.strip.emissiveIntensity=N?3:.6,b.material.map=N?g:x,b.material.needsUpdate=!0,d.table.material.opacity=N?.6:1,document.documentElement.dataset.light=N?"evening":"day",t.environment=n,t.environmentIntensity=O.boot,_.intensity=O.bootHemi,Et(!0),L(),t.environmentIntensity=O.env,_.intensity=O.hemi,L(),Et()}let q={N:new I(0,0,-1),S:new I(0,0,1),E:new I(1,0,0),W:new I(-1,0,0)},nt=null,W=!0;function ft(){let N=nt;nt=s.position.y<Ft-.3,N!==nt&&N!==null&&Et(),d.grp.ceiling.visible=nt,b.visible=nt,d.table.visible=!nt,t.background=nt?null:H?z.eve:z.day;let O=new I(s.position.x-f.target.x,0,s.position.z-f.target.z).normalize(),J=Math.atan2(s.position.y-f.target.y,Math.hypot(s.position.x-f.target.x,s.position.z-f.target.z));for(let xt of["N","S","E","W"])d.grp[xt].visible=nt||J>1.15||q[xt].dot(O)<.42}function Et(N){let O=d.sides.map(xt=>xt.visible),J=d.grp.ceiling.visible;d.sides.forEach(xt=>{xt.visible=!0}),d.grp.ceiling.visible=N||!!nt,i.shadowMap.needsUpdate=!0,i.render(t,s),d.sides.forEach((xt,kt)=>{xt.visible=O[kt]}),d.grp.ceiling.visible=J,W=!0}let vt=null;function qt(){let N=nn.clientWidth/nn.clientHeight,O=Math.max(1,1.25/N),J=p(...d.over.target);return{pos:p(...d.over.from).sub(J).multiplyScalar(O).add(J),target:J,fov:d.over.fov}}f.enableZoom=!0,f.enablePan=!0,f.rotateSpeed=.7,f.minDistance=14,f.maxDistance=240,f.minPolarAngle=.05,f.maxPolarAngle=Math.PI*.46;let se=()=>({fov:d.over.fov,fw:nn.clientWidth,fh:nn.clientHeight,ox:0,oy:0}),j=se();function mt(){s.fov=j.fov,s.aspect=j.fw/j.fh,s.setViewOffset(j.fw,j.fh,j.ox,j.oy,nn.clientWidth,nn.clientHeight)}function Lt(N){let O=nn.clientWidth,J=nn.clientHeight,xt=Ue("#frame").getBoundingClientRect(),kt=nn.getBoundingClientRect(),Zt=xt.left-kt.left+xt.width/2,Ae=xt.top-kt.top+xt.height/2,Oe=2*Math.max(Zt,O-Zt),un=2*Math.max(Ae,J-Ae),Zi=2*Math.atan(Math.tan(xs.degToRad(N.cam.fov)/2)*un/xt.height);return{fov:xs.radToDeg(Zi),fw:Oe,fh:un,ox:Oe/2-Zt,oy:un/2-Ae}}function yt(N){let O=p(...N.cam.eye),J=p(...N.cam.look).sub(O).normalize(),xt=new I(J.x,0,J.z).normalize(),kt=O.clone().addScaledVector(J,8),Zt=Math.max(1,1.15/(nn.clientWidth/nn.clientHeight));return{eye:O,aim:kt,above:kt.clone().addScaledVector(xt,-54*Zt).add(new I(0,44*Zt,0))}}function Ot(N,O,J){if(Fx||!O){s.position.copy(N.pos),f.target.copy(N.target),N.proj&&(j=N.proj,mt()),s.lookAt(f.target),W=!0,J&&J();return}f.enabled=!1,vt={t0:performance.now(),dur:O,p0:s.position.clone(),q0:f.target.clone(),j0:j,to:N,done:J},N.orbit&&(vt.s0=new vi().setFromVector3(vt.p0.clone().sub(vt.q0)),vt.s1=new vi().setFromVector3(N.pos.clone().sub(N.target)),vt.dth=(vt.s1.theta-vt.s0.theta+Math.PI*3)%(Math.PI*2)-Math.PI)}let Wt=N=>N<.5?4*N*N*N:1-Math.pow(-2*N+2,3)/2,Bt=new vi;function ae(N){let O=vt,J=Math.min(1,(N-O.t0)/O.dur),xt=Wt(J);if(f.target.lerpVectors(O.q0,O.to.target,xt),O.to.orbit?(Bt.set(O.s0.radius+(O.s1.radius-O.s0.radius)*xt,O.s0.phi+(O.s1.phi-O.s0.phi)*xt,O.s0.theta+O.dth*xt),s.position.setFromSpherical(Bt).add(f.target)):s.position.lerpVectors(O.p0,O.to.pos,xt),O.to.proj){let kt=O.j0,Zt=O.to.proj,Ae=(Oe,un)=>Oe+(un-Oe)*xt;j={fov:Ae(kt.fov,Zt.fov),fw:Ae(kt.fw,Zt.fw),fh:Ae(kt.fh,Zt.fh),ox:Ae(kt.ox,Zt.ox),oy:Ae(kt.oy,Zt.oy)},mt()}s.lookAt(f.target),J>=1&&(vt=null,O.done&&O.done(),f.enabled=R<0&&!vt),W=!0}let it=Ue("#labels"),gt=[];function U(){it.textContent="",gt=d.rooms.map(N=>{let O=document.createElement("button");return O.type="button",O.className="lbl",O.id="room-"+N.id,O.innerHTML="<b>"+N.name+"</b>"+(N.dim?"<span>"+N.dim+"</span>":"")+"<i>See the room</i>",O.setAttribute("aria-label","See the "+N.name+" rendering"),O.addEventListener("click",()=>It(N)),it.appendChild(O),O})}let Nt=new I;function dt(){let N=nn.clientWidth,O=nn.clientHeight;d.rooms.forEach((J,xt)=>{Nt.copy(p(...J.p)).project(s);let kt=gt[xt];kt.style.transform="translate(-50%,-50%) translate("+((Nt.x*.5+.5)*N).toFixed(1)+"px,"+((-Nt.y*.5+.5)*O).toFixed(1)+"px)",kt.style.visibility=Nt.z<1?"visible":"hidden"})}let Rt=Ue("#viewer"),_t=Ue("#views"),Xt=[Ue("#shotA"),Ue("#shotB")],wt=0,R=-1,E=null,V=N=>d.shots.findIndex(O=>O.room===N);function $(){_t.textContent="";let N=document.createElement("button");N.type="button",N.id="btn-model",N.textContent="3D model",N.setAttribute("aria-pressed","true"),N.addEventListener("click",()=>Tt()),_t.appendChild(N),d.shots.forEach((O,J)=>{let xt=document.createElement("button");xt.type="button",xt.id="btn-"+O.id,xt.setAttribute("aria-pressed","false");let kt=d.shots.filter(Zt=>Zt.room===O.room);xt.textContent=kt.length>1?O.name+" "+(kt.indexOf(O)+1):O.name,xt.addEventListener("click",()=>{R>=0?vt||K(J):It(d.rooms.find(Zt=>Zt.id===O.room),J)}),_t.appendChild(xt)})}function rt(N){for(let O of _t.children)O.setAttribute("aria-pressed",String(O.id==="btn-"+N))}function K(N){let O=d.shots[N],J=Xt[1-wt],xt=Xt[wt];J.src=O.src,J.alt=O.alt,J.classList.remove("hide"),xt.classList.add("hide"),wt=1-wt,Ue("#capName").textContent=O.name,Ue("#capNote").textContent=O.note,R=N,rt(O.id)}function It(N,O){if(!N||vt)return;let J=O===void 0?V(N.id):O;if(R>=0){K(J);return}E={pos:s.position.clone(),target:f.target.clone()},R=J,rt(d.shots[J].id),document.documentElement.dataset.mode="zoom";let xt=new Image;xt.src=d.shots[J].src;let kt=yt(d.shots[J]);Ot({pos:kt.above,target:kt.aim,orbit:!0},1500,()=>{window.__tour.hold!==1&&Ot({pos:kt.eye,target:kt.aim,proj:Lt(d.shots[J])},1900,()=>{document.documentElement.dataset.mode="view",!window.__tour.hold&&Mt(J)})})}function Mt(N){K(N),Rt.classList.add("on"),Ue("#back").focus({preventScroll:!0})}function Tt(){if(R<0||vt)return;let N=d.shots[R].room;Rt.classList.remove("on"),R=-1,rt("model"),document.documentElement.dataset.mode="model",W=!0;let O=E||qt();Ot({pos:O.pos,target:O.target,proj:se()},1700,()=>{let J=Ue("#room-"+N);J&&J.focus({preventScroll:!0})})}let $t=N=>{R>=0&&!vt&&K((R+N+d.shots.length)%d.shots.length)};Ue("#back").addEventListener("click",Tt),Ue("#prev").addEventListener("click",()=>$t(-1)),Ue("#next").addEventListener("click",()=>$t(1)),document.addEventListener("keydown",N=>{R<0||(N.key==="ArrowRight"?$t(1):N.key==="ArrowLeft"?$t(-1):N.key==="Escape"&&Tt())});let pt=new Ma,Ut=new wn(new I(0,1,0),0),Yt=new I;function Jt(N){let O=i.domElement.getBoundingClientRect();if(pt.setFromCamera(new Q((N.clientX-O.left)/O.width*2-1,-((N.clientY-O.top)/O.height)*2+1),s),!pt.ray.intersectPlane(Ut,Yt))return null;let J=Yt.x+d.CX,xt=Yt.z+d.CY;return d.rooms.find(kt=>J>=kt.rect[0]&&J<=kt.rect[2]&&xt>=kt.rect[1]&&xt<=kt.rect[3])||null}let Ct=null;i.domElement.addEventListener("pointerdown",N=>{Ct={x:N.clientX,y:N.clientY,t:performance.now()}}),i.domElement.addEventListener("pointerup",N=>{if(!Ct||R>=0)return;let O=Math.hypot(N.clientX-Ct.x,N.clientY-Ct.y),J=performance.now()-Ct.t;if(Ct=null,O<6&&J<500){let xt=Jt(N);xt&&It(xt)}}),i.domElement.addEventListener("pointermove",N=>{if(N.buttons||R>=0)return;let O=Jt(N);i.domElement.style.cursor=O?"pointer":"",gt.forEach((J,xt)=>J.classList.toggle("hot",d.rooms[xt]===O))});let re=0,Kt=!1,le=0,F=[];f.addEventListener("change",()=>{W=!0,re=performance.now()});function St(){let N=nn.clientWidth,O=nn.clientHeight,J=Math.min(window.devicePixelRatio||1,2);N*O*J*J>34e5&&(J=Math.max(1,Math.sqrt(34e5/(N*O)))),i.setPixelRatio(J),i.setSize(N,O,!1),l.setPixelRatio(J),l.setSize(N,O),R<0&&!vt&&(j=se()),mt(),W=!0}new ResizeObserver(St).observe(nn),St();function Z(N){d&&(d.root.visible=!1,d.table.visible=!1,d.lamps.forEach(J=>{J.visible=!1})),d=m[N]||(m[N]=v(N)),d.root.visible=!0,d.lamps.forEach(J=>{J.visible=!0}),D.position.copy(p(...d.cube)),Rt.classList.remove("on"),R=-1,E=null,vt=null,U(),$(),j=se(),mt();let O=qt();s.position.copy(O.pos),f.target.copy(O.target),f.enabled=!0,f.update(),nt=null,et(),document.documentElement.dataset.mode="model",document.documentElement.dataset.level=N,Ue("#levelName").textContent=d.name,document.querySelectorAll("[data-level]").forEach(J=>J.setAttribute("aria-pressed",String(J.dataset.level===N))),d.shots.forEach(J=>{let xt=new Image;xt.src=J.src}),W=!0}document.querySelectorAll("button[data-level]").forEach(N=>N.addEventListener("click",()=>{let O=N.dataset.level;if(!(vt||O===d.key)){if(m[O]){Z(O);return}Ue("#load p").textContent=il[O].busy,document.documentElement.removeAttribute("data-ready"),setTimeout(()=>{try{Z(O)}catch(J){console.error(J)}document.documentElement.dataset.ready="1"},420)}})),Z(nl);function ot(N){requestAnimationFrame(ot),vt?(ae(N),re=N):R<0&&f.update();let O=N-re<220;if(Kt&&(O&&c.enabled&&(c.enabled=!1),!O&&!c.enabled&&(c.enabled=!0,W=!0)),!W||R>=0&&!vt&&Rt.classList.contains("on")){le=0;return}W=!1,O&&le&&(F.push(N-le),F.length>24&&(F.shift(),!Kt&&F.reduce((J,xt)=>J+xt,0)/F.length>45&&(Kt=!0))),le=N,ft(),l.render(),dt()}requestAnimationFrame(ot),document.documentElement.dataset.ready="1",window.__tour={setLevel:Z,level:()=>d.key,hold:!1,reveal:()=>Mt(R),openShot:N=>{let O=d.shots.findIndex(J=>J.id===N);It(d.rooms.find(J=>J.id===d.shots[O].room),O)},openRoom:N=>It(d.rooms.find(O=>O.id===N)),closeViewer:Tt,state:()=>({shot:R,tweening:!!vt}),camera:s,controls:f,kick:()=>{W=!0}}}setTimeout(()=>{try{kx()}catch(i){console.error(i),document.documentElement.dataset.ready="1",Ue("#fail").hidden=!1}},30);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
